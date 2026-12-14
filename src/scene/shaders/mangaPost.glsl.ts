export const POST_FULLSCREEN_VERT = /* glsl */ `precision highp float;

in vec3 position;
out vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

export const BRIGHT_EXTRACT_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSceneTex;

void main() {
  vec3 col = texture(uSceneTex, vUv).rgb;
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float w = smoothstep(0.72, 1.45, lum);
  fragColor = vec4(col * w, 1.0);
}
`

export const BLUR_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTex;
uniform vec2 uDir;
uniform vec2 uTexelSize;

void main() {
  vec2 stepUv = uDir * uTexelSize * 1.45;
  vec3 sum = texture(uTex, vUv).rgb * 0.227027;
  sum += texture(uTex, vUv + stepUv * 1.3846).rgb * 0.316216;
  sum += texture(uTex, vUv - stepUv * 1.3846).rgb * 0.316216;
  sum += texture(uTex, vUv + stepUv * 3.2307).rgb * 0.070270;
  sum += texture(uTex, vUv - stepUv * 3.2307).rgb * 0.070270;
  fragColor = vec4(sum, 1.0);
}
`

export const MANGA_COMPOSITE_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSceneTex;
uniform sampler2D uBloomTex;
uniform vec2 uResolution;
uniform float uTime;
uniform float uVelocity;
uniform float uSlashPulse;
uniform float uSlashAngle;
uniform float uDomainPulse;
uniform float uInvertFlash;
uniform int uMode; // 0: INK, 1: MANGA, 2: DARK

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

float sampleMono(vec2 uv) {
  return luma(texture(uSceneTex, clamp(uv, 0.001, 0.999)).rgb);
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 texel = 1.0 / max(uResolution, vec2(1.0));
  vec2 p = vUv - 0.5;
  float r = length(p);

  // Domain Expansion radial spacetime shockwave UV ripple
  vec2 uv = vUv;
  if (uDomainPulse > 0.002) {
    float waveFront = 1.0 - uDomainPulse;
    float ring = exp(-abs(r - waveFront * 0.85) * 26.0) * uDomainPulse;
    uv += normalize(p + vec2(1e-5)) * ring * 0.055;
  }

  // Velocity & Dark-Edit RGB split / chromatic shear along slash normal
  float splitAmount = (min(uVelocity, 1.4) * 0.0018 + uSlashPulse * 0.0055 + (uMode == 2 ? 0.0022 : 0.0));
  vec2 splitDir = vec2(cos(uSlashAngle), sin(uSlashAngle));

  vec3 sceneCol;
  if (splitAmount > 0.0005) {
    float rCh = texture(uSceneTex, clamp(uv + splitDir * splitAmount, 0.001, 0.999)).r;
    float gCh = texture(uSceneTex, clamp(uv, 0.001, 0.999)).g;
    float bCh = texture(uSceneTex, clamp(uv - splitDir * splitAmount, 0.001, 0.999)).b;
    sceneCol = vec3(rCh, gCh, bCh);
  } else {
    sceneCol = texture(uSceneTex, clamp(uv, 0.001, 0.999)).rgb;
  }

  vec3 bloom = texture(uBloomTex, clamp(uv, 0.001, 0.999)).rgb;
  vec3 hdr = sceneCol + bloom * (uMode == 2 ? 0.92 : 0.65);

  // ACES tonemapping
  vec3 a = hdr * (hdr + 0.0245786) - 0.000090537;
  vec3 b = hdr * (0.983729 * hdr + 0.4329510) + 0.238081;
  vec3 mapped = clamp(a / b, 0.0, 1.0);
  float val = luma(mapped);

  // Mode 1: MANGA — 45deg rotated screentone halftone + Sobel ink contours
  if (uMode == 1) {
    float tl = sampleMono(uv + vec2(-texel.x, texel.y));
    float tc = sampleMono(uv + vec2(0.0, texel.y));
    float tr = sampleMono(uv + vec2(texel.x, texel.y));
    float ml = sampleMono(uv + vec2(-texel.x, 0.0));
    float mr = sampleMono(uv + vec2(texel.x, 0.0));
    float bl = sampleMono(uv + vec2(-texel.x, -texel.y));
    float bc = sampleMono(uv + vec2(0.0, -texel.y));
    float br = sampleMono(uv + vec2(texel.x, -texel.y));

    float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
    float gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
    float edge = smoothstep(0.11, 0.48, sqrt(gx * gx + gy * gy));

    vec2 rotPx = mat2(0.7071, -0.7071, 0.7071, 0.7071) * (px * 0.24);
    vec2 cell = fract(rotPx) - 0.5;
    float dist = length(cell);
    float tone = smoothstep(0.03, 0.88, val);
    float dots = smoothstep(tone * 0.64 + 0.04, tone * 0.64 - 0.04, dist);

    float paperTone = mix(dots, 1.0, smoothstep(0.68, 0.94, val));
    paperTone = mix(0.0, paperTone, smoothstep(0.02, 0.14, val));
    val = clamp(paperTone + edge * 0.85, 0.0, 1.0);
  } else if (uMode == 2) {
    // Mode 2: DARK — crushed obsidian shadows + razor white specular spikes
    val = smoothstep(0.06, 0.86, val);
    val = pow(val, 0.92);
  }

  // Procedural radial anime speedlines triggered on velocity, slash, or Domain shatter
  float speedAmt = clamp(min(uVelocity, 1.2) * 0.35 + uSlashPulse * 0.75 + uDomainPulse * 1.15, 0.0, 1.0);
  if (speedAmt > 0.01) {
    float ang = atan(p.y, p.x);
    float ray = hash12(vec2(floor(ang * 95.0), floor(uTime * 14.0)));
    float streak = smoothstep(0.84, 0.99, ray) * smoothstep(0.16, 0.62, r);
    val += streak * speedAmt * 0.55;
  }

  // Subtle 45deg print texture in midtones + fine 35mm monochrome grain
  float grain = (hash12(px + vec2(fract(uTime * 0.43) * 173.0, 41.0)) - 0.5) * 0.038;
  val = clamp(val + grain, 0.0, 1.0);

  // Negative invert flash for dark-edit katana & Domain impact frames
  if (uInvertFlash > 0.005) {
    val = mix(val, 1.0 - val, smoothstep(0.0, 0.75, uInvertFlash));
  }

  // Dark vignette framing toward obsidian ink
  float vig = 1.0 - smoothstep(0.45, 1.15, r) * 0.34;
  val *= vig;

  // Tint softly to bone-white paper #F2F1EC over #040405 obsidian void
  vec3 tint = mix(vec3(0.0156, 0.0156, 0.0196), vec3(0.949, 0.945, 0.925), val);

  // Retain tiny chromatic prism flicker on Dark mode impact edges
  if (uMode == 2 && splitAmount > 0.001) {
    tint += (mapped - vec3(luma(mapped))) * 0.55;
  }

  fragColor = vec4(clamp(tint, 0.0, 1.0), 1.0);
}
`

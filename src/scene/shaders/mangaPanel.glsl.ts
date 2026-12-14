export const MANGA_PANEL_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;
in vec3 aShardCenter;
in vec3 aShardVel;
in float aShardSeed;
in float aEdgeGlow;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

uniform float uTime;
uniform float uScrollVel;
uniform float uShatter;
uniform float uOrbitMix;
uniform float uMagnetStrength;
uniform vec2 uPointer;

out vec2 vUv;
out float vEdgeGlow;
out float vShardFlash;

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec3 local = position - aShardCenter;

  // Tumbling spin during shatter / orbital dispersion
  float spin = uShatter * (1.8 + aShardSeed * 3.6);
  local.xy = rot2(spin * 0.72) * local.xy;
  local.xz = rot2(spin * 0.55) * local.xz;

  // Pointer magnetic shard wave when panel is intact
  float dPtr = length((aShardCenter.xy * vec2(0.32, 0.52)) - uPointer * 0.85);
  float mag = exp(-dPtr * dPtr * 2.4) * uMagnetStrength;
  local.xz = rot2(mag * (aShardSeed - 0.5) * 0.55) * local.xz;

  vec3 pos = aShardCenter + local;
  pos += aShardVel * uShatter;
  pos.z += mag * 0.42;

  // Orbital ring transform around Domain Expansion Black Hole in Ch. 04
  if (uOrbitMix > 0.001) {
    float oSpin = uTime * (0.45 + aShardSeed * 0.75);
    vec3 oLocal = local;
    oLocal.xy = rot2(oSpin) * oLocal.xy;
    oLocal.xz = rot2(oSpin * 0.7) * oLocal.xz;

    float ang = aShardSeed * 6.28318 + uTime * (0.14 + 0.08 * fract(aShardSeed * 7.3));
    float rad = 6.4 + fract(aShardSeed * 13.7) * 6.2;
    vec3 orbitPos = vec3(
      cos(ang) * rad,
      sin(aShardSeed * 19.0 + uTime * 0.5) * 1.65 + 0.2,
      sin(ang) * rad - 26.0
    );
    pos = mix(pos, orbitPos + oLocal * 0.9, uOrbitMix);
  }

  // Velocity-reactive jelly curve bend across horizontal & vertical swipe
  float bendX = sin(uv.y * 3.14159) * clamp(uScrollVel, -1.6, 1.6) * 0.16;
  pos.z += bendX * (1.0 - min(uShatter, 1.0));

  vUv = uv;
  vEdgeGlow = aEdgeGlow;
  vShardFlash = mag;

  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(pos, 1.0);
}
`

export const MANGA_PANEL_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
in float vEdgeGlow;
in float vShardFlash;

out vec4 fragColor;

uniform sampler2D uMap;
uniform vec2 uPointer;
uniform float uTime;
uniform float uOpacity;
uniform float uFocus;
uniform float uCrackGlow;
uniform float uBorder;
uniform float uEdgeFade;
uniform float uParallax;
uniform vec2 uSlashOrigin;
uniform vec2 uSlashDir;
uniform float uSlashPulse;
uniform float uSplitBias;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

void main() {
  if (uOpacity <= 0.005) discard;

  vec2 centered = vUv - 0.5;
  vec2 nDir = normalize(uSlashDir + vec2(1e-4, 0.0));
  vec2 perp = vec2(-nDir.y, nDir.x);

  // Live katana cut shear across the panel UV plane
  vec2 relSlash = centered - uSlashOrigin * 0.28;
  float slashSignedDist = dot(relSlash, perp);
  float cutSide = slashSignedDist >= 0.0 ? 1.0 : -1.0;

  vec2 uvCut = vUv + nDir * cutSide * uSlashPulse * 0.042;
  if (abs(uSplitBias) > 0.001) {
    uvCut += perp * uSplitBias * 0.01;
  }

  // Two-pass 2.5D relief parallax: bright ink lines float forward over deep black
  float baseL = luma(texture(uMap, clamp(uvCut, 0.002, 0.998)).rgb);
  vec2 reliefShift = uPointer * (baseL - 0.22) * uParallax;
  vec2 sampleUv = clamp(uvCut + reliefShift, 0.002, 0.998);

  float ink = luma(texture(uMap, sampleUv).rgb);

  // Subtle high-contrast monochrome curve preserving crisp G-pen hatching
  float mono = smoothstep(0.03, 0.96, ink);
  float hdrGain = 1.0 + uFocus * 0.22 + vShardFlash * 0.28;
  float lum = mono * hdrGain;

  // Blinding white katana slash gleam along cut line
  float slashBeam = exp(-abs(slashSignedDist) * 72.0) * uSlashPulse * 2.2;
  lum += slashBeam;

  // White energy fracture cracks along polygon edges
  float crack = vEdgeGlow * uCrackGlow * (0.7 + 0.3 * sin(uTime * 5.0 + vUv.x * 12.0));
  lum += crack;

  // Crisp 1.5px manga panel border
  float borderDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
  float borderLine = (1.0 - smoothstep(0.003, 0.0085, borderDist)) * uBorder;
  lum = mix(lum, 1.25 + uFocus * 0.35, borderLine * 0.92);

  // Optional soft outer void vignette for frameless blending
  float edgeMask = 1.0;
  if (uEdgeFade > 0.001) {
    float dBox = max(abs(centered.x), abs(centered.y)) * 2.0;
    float dRad = length(centered * vec2(1.82, 1.72));
    edgeMask = smoothstep(1.0, 1.0 - uEdgeFade, mix(dBox, dRad, 0.45));
  }

  float alpha = uOpacity * edgeMask;
  if (alpha <= 0.004) discard;

  fragColor = vec4(vec3(lum) * alpha, alpha);
}
`

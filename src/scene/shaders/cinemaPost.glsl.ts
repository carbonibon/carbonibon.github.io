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
  vec3 c = texture(uSceneTex, vUv).rgb;
  float luma = dot(c, vec3(0.299, 0.587, 0.114));
  float soft = smoothstep(0.62, 1.35, luma);
  float bright = max(luma - 0.62, 0.0) * 0.85 + soft * 0.14;
  fragColor = vec4(vec3(bright), 1.0);
}
`

export const BLUR_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTex;
uniform vec2 uTexelStep;

void main() {
  float sum = 0.0;
  sum += texture(uTex, vUv - 4.0 * uTexelStep).r * 0.051;
  sum += texture(uTex, vUv - 3.0 * uTexelStep).r * 0.0918;
  sum += texture(uTex, vUv - 2.0 * uTexelStep).r * 0.12245;
  sum += texture(uTex, vUv - 1.0 * uTexelStep).r * 0.1531;
  sum += texture(uTex, vUv).r * 0.1633;
  sum += texture(uTex, vUv + 1.0 * uTexelStep).r * 0.1531;
  sum += texture(uTex, vUv + 2.0 * uTexelStep).r * 0.12245;
  sum += texture(uTex, vUv + 3.0 * uTexelStep).r * 0.0918;
  sum += texture(uTex, vUv + 4.0 * uTexelStep).r * 0.051;
  fragColor = vec4(vec3(sum), 1.0);
}
`

export const CINEMA_COMPOSITE_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSceneTex;
uniform sampler2D uBloomTex;
uniform vec2 uResolution;
uniform float uTime;
uniform float uScrollVel;
uniform float uImpact;
uniform float uMangaMode;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

float aces(float x) {
  float a = 2.51;
  float b = 0.03;
  float c = 2.43;
  float d = 0.59;
  float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

void main() {
  vec2 uv = vUv;
  vec2 px = 1.0 / max(uResolution, vec2(1.0));
  vec2 centered = uv - 0.5;
  float r2 = dot(centered, centered);

  // Velocity-driven cinema anamorphic stretch & subtle peripheral speed pull
  float velPull = min(uScrollVel * 0.022 + uImpact * 0.018, 0.048);
  vec2 sampleUv = uv - centered * (r2 * velPull * 2.0);

  vec2 shift = normalize(centered + vec2(1e-4)) * velPull * 0.55;
  float c0 = luma(texture(uSceneTex, clamp(sampleUv, 0.0, 1.0)).rgb);
  float cA = luma(texture(uSceneTex, clamp(sampleUv - shift, 0.0, 1.0)).rgb);
  float cB = luma(texture(uSceneTex, clamp(sampleUv + shift, 0.0, 1.0)).rgb);
  float bloom = texture(uBloomTex, clamp(sampleUv, 0.0, 1.0)).r;

  float hdrLum = c0 * 0.86 + (cA + cB) * 0.07 + bloom * 0.56;
  float L = aces(hdrLum * 1.18);

  if (uMangaMode > 0.5) {
    // MANGA MODE: Rotated 45° Japanese screentone halftone dots + crisp Sobel ink contours
    float tl = luma(texture(uSceneTex, clamp(sampleUv + vec2(-px.x,  px.y), 0.0, 1.0)).rgb);
    float tr = luma(texture(uSceneTex, clamp(sampleUv + vec2( px.x,  px.y), 0.0, 1.0)).rgb);
    float bl = luma(texture(uSceneTex, clamp(sampleUv + vec2(-px.x, -px.y), 0.0, 1.0)).rgb);
    float br = luma(texture(uSceneTex, clamp(sampleUv + vec2( px.x, -px.y), 0.0, 1.0)).rgb);
    float gx = (tr + br) - (tl + bl);
    float gy = (tl + tr) - (bl + br);
    float edge = clamp(sqrt(gx * gx + gy * gy) * 2.8, 0.0, 1.0);

    // 45-degree rotated screentone dot pattern
    vec2 fc = gl_FragCoord.xy / 4.8;
    vec2 rotUv = vec2(fc.x * 0.7071 - fc.y * 0.7071, fc.x * 0.7071 + fc.y * 0.7071);
    vec2 cell = fract(rotUv) - 0.5;
    float dotDist = length(cell);

    float tone = pow(clamp(L, 0.0, 1.0), 0.92);
    float dotRadius = sqrt(clamp(tone, 0.0, 1.0)) * 0.64;
    float screenDot = smoothstep(dotRadius + 0.06, dotRadius - 0.06, dotDist);

    // Keep pure black deep shadows and clean white highlights, screentone in midtones
    float manga = mix(0.0, screenDot, smoothstep(0.05, 0.16, tone));
    manga = mix(manga, 1.0, smoothstep(0.76, 0.92, tone));
    manga = max(manga, smoothstep(0.24, 0.62, edge) * 0.94);
    L = manga;
  } else {
    // FILM MODE: Deep chiaroscuro + subtle radial dark-edit grain + framing vignette
    L = pow(L, 0.96);
    float grain = (hash12(gl_FragCoord.xy + fract(uTime * 17.7) * 120.0) - 0.5) * 0.028;
    L += grain;
  }

  // Portal dark-edit impact flash (brief controlled B&W contrast cut)
  float invertMix = smoothstep(0.38, 0.92, uImpact) * 0.88;
  L = mix(L, 1.0 - L, invertMix);

  // Soft cinematic edge vignette
  float vig = 1.0 - smoothstep(0.38, 0.98, length(centered * vec2(1.16, 1.0)));
  L *= mix(0.72, 1.0, vig);

  // Map strictly onto CARBONIBON monochrome palette (#040405 -> #F2F1EC)
  vec3 voidCol = vec3(0.0157, 0.0157, 0.0196);
  vec3 paperCol = vec3(0.949, 0.945, 0.925);
  vec3 col = mix(voidCol, paperCol, clamp(L, 0.0, 1.0));

  // Whisper-thin monochrome velocity echo at extreme frame edges
  float fringe = (cB - cA) * min(uScrollVel * 0.24 + uImpact * 0.2, 0.18);
  col.r = clamp(col.r + fringe * 0.14, 0.0, 1.0);
  col.b = clamp(col.b - fringe * 0.14, 0.0, 1.0);

  fragColor = vec4(col, 1.0);
}
`

/**
 * CARBONIBON v6 Filmic Studio Post-Processing GLSL3 Shaders.
 * Rules enforced:
 * - Used with THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3 }) — NO #version 300 es header!
 * - Single fullscreen triangle (3 vertices), non-premultiplied alpha output.
 * - Zero dead uniforms.
 */

export const STUDIO_FULLSCREEN_VERT = /* glsl */ `
in vec3 position;
out vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

/**
 * Half-res 4-tap anti-firefly downsample + soft-knee luminance threshold (> 0.78)
 * so specular highlights, glowing axons, and photon rim bloom crisply without washing obsidian blacks.
 */
export const STUDIO_BLOOM_EXTRACT_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uSceneTex;
uniform vec2 uSceneTexelSize;

in vec2 vUv;
out vec4 fragColor;

float luminance(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

vec3 sampleClamped(vec2 uv) {
  return min(texture(uSceneTex, uv).rgb, vec3(6.5));
}

void main() {
  vec2 d = uSceneTexelSize * 0.75;
  vec3 c0 = sampleClamped(vUv + vec2(-d.x, -d.y));
  vec3 c1 = sampleClamped(vUv + vec2( d.x, -d.y));
  vec3 c2 = sampleClamped(vUv + vec2(-d.x,  d.y));
  vec3 c3 = sampleClamped(vUv + vec2( d.x,  d.y));
  vec3 col = 0.25 * (c0 + c1 + c2 + c3);

  float luma = luminance(col);
  float threshold = 0.85;
  float knee = 0.18;
  float soft = clamp(luma - threshold + knee, 0.0, 2.0 * knee);
  soft = (soft * soft) / (4.0 * knee + 1e-5);
  float contrib = max(luma - threshold, soft) / max(luma, 1e-4);

  fragColor = vec4(col * clamp(contrib, 0.0, 1.75), 1.0);
}
`

/**
 * 4-Pass Kawase Blur vertex shader (raided from drei-vanilla ConvolutionMaterial, kernels [0, 1, 2, 2]).
 */
export const STUDIO_KAWASE_VERT = /* glsl */ `
in vec3 position;

uniform vec2 uTexelSize;
uniform vec2 uHalfTexelSize;
uniform float uKernel;

out vec2 vUv0;
out vec2 vUv1;
out vec2 vUv2;
out vec2 vUv3;

void main() {
  vec2 uv = position.xy * 0.5 + 0.5;
  vec2 dUv = uTexelSize * uKernel + uHalfTexelSize;

  vUv0 = vec2(uv.x - dUv.x, uv.y + dUv.y);
  vUv1 = vec2(uv.x + dUv.x, uv.y + dUv.y);
  vUv2 = vec2(uv.x + dUv.x, uv.y - dUv.y);
  vUv3 = vec2(uv.x - dUv.x, uv.y - dUv.y);

  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

export const STUDIO_KAWASE_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uInputTex;

in vec2 vUv0;
in vec2 vUv1;
in vec2 vUv2;
in vec2 vUv3;

out vec4 fragColor;

void main() {
  vec3 sum = texture(uInputTex, vUv0).rgb;
  sum += texture(uInputTex, vUv1).rgb;
  sum += texture(uInputTex, vUv2).rgb;
  sum += texture(uInputTex, vUv3).rgb;
  fragColor = vec4(sum * 0.25, 1.0);
}
`

/**
 * Filmic Studio Composite Pass:
 * - Subtle motion/shockwave radial apochromatic aberration (zero when stationary)
 * - Additive 4-pass Kawase bloom (threshold > 0.85, calibrated STUDIO 0.42 weight)
 * - Visual modes: STUDIO (0), NOIR (1), WIRE (2)
 * - ACES Filmic tone mapping + sRGB encoding preserving deep obsidian velvet blacks
 * - Soft studio lens vignette + shadow-respecting 35mm monochrome micro-grain
 */
export const STUDIO_COMPOSITE_FRAG = /* glsl */ `
precision highp float;

uniform sampler2D uSceneTex;
uniform sampler2D uBloomTex;
uniform vec2 uSceneTexelSize;
uniform float uTime;
uniform float uVelocity;
uniform float uShockwave;
uniform int uVisualMode;
uniform float uReducedMotion;

in vec2 vUv;
out vec4 fragColor;

vec3 acesFilm(vec3 x) {
  const float a = 2.51;
  const float b = 0.03;
  const float c = 2.43;
  const float d = 0.59;
  const float e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float luma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

void main() {
  vec2 centered = vUv - 0.5;
  float radial = length(centered);

  // Tasteful studio optical dispersion only on fast scroll velocity or active shockwave
  float motionMask = 1.0 - uReducedMotion;
  float aberration = clamp(abs(uVelocity) * 0.0022 + uShockwave * 0.0046, 0.0, 0.0068) * motionMask;
  vec2 chromaOffset = centered * aberration * (0.4 + radial * 1.4);

  vec3 sceneCol;
  if (aberration > 0.00015) {
    float r = texture(uSceneTex, clamp(vUv + chromaOffset, 0.0, 1.0)).r;
    float g = texture(uSceneTex, vUv).g;
    float b = texture(uSceneTex, clamp(vUv - chromaOffset, 0.0, 1.0)).b;
    vec3 rawAb = vec3(r, g, b);
    // Keep dispersion apochromatic / studio monochrome rather than cheap rainbow RGB split
    vec3 monoAb = vec3(luma(rawAb));
    sceneCol = mix(rawAb, monoAb, 0.42);
  } else {
    sceneCol = texture(uSceneTex, vUv).rgb;
  }

  vec3 bloomCol = texture(uBloomTex, vUv).rgb;

  // Mode-specific bloom weight calibrated so specular ridges, synaptic arcs, & photon ring pop without grey haze
  float bloomWeight = 0.42;
  if (uVisualMode == 1) {
    bloomWeight = 0.48;
  } else if (uVisualMode == 2) {
    bloomWeight = 0.36;
  }
  bloomWeight += uShockwave * 0.13 * motionMask;

  vec3 col = sceneCol + bloomCol * bloomWeight;

  if (uVisualMode == 2) {
    // WIRE: crisp architectural blueprint edge enhancement
    vec2 tx = uSceneTexelSize;
    float lN = luma(texture(uSceneTex, vUv + vec2(0.0, tx.y)).rgb);
    float lS = luma(texture(uSceneTex, vUv - vec2(0.0, tx.y)).rgb);
    float lE = luma(texture(uSceneTex, vUv + vec2(tx.x, 0.0)).rgb);
    float lW = luma(texture(uSceneTex, vUv - vec2(tx.x, 0.0)).rgb);
    float edge = clamp(abs(lE - lW) + abs(lN - lS), 0.0, 1.0);
    float edgeHighlight = smoothstep(0.05, 0.42, edge) * 0.30;
    col = mix(col, vec3(luma(col)) * vec3(0.92, 0.96, 1.03), 0.58);
    col += vec3(0.84, 0.90, 0.99) * edgeHighlight;
  }

  // Calibrated exposure + ACES Filmic tone mapping (never lifts near-black values)
  float exposure = (uVisualMode == 1) ? 1.12 : 1.04;
  col = acesFilm(max(col, vec3(0.0)) * exposure);

  if (uVisualMode == 1) {
    // NOIR: high-contrast silver-gelatin darkroom curve
    float g = luma(col);
    float darkroom = mix(g, smoothstep(0.032, 0.94, pow(g, 1.18)), 0.76);
    col = vec3(darkroom) * vec3(0.99, 0.995, 1.01);
  } else if (uVisualMode == 0) {
    // STUDIO: velvety deep obsidian toe + crisp alabaster silver highlights
    float g = luma(col);
    float toe = mix(0.88, 1.0, smoothstep(0.0, 0.08, g));
    vec3 silverTint = mix(vec3(0.96, 0.97, 1.0), vec3(1.0, 0.996, 0.98), smoothstep(0.18, 0.85, g));
    col *= silverTint * toe;
  }

  // Soft studio lens vignette preserving deep obsidian framing
  float vigDist = length(centered * vec2(1.12, 1.0));
  float vignette = 1.0 - smoothstep(0.46, 1.38, vigDist) * 0.34;
  col *= vignette;

  // sRGB encoding
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

  if (uVisualMode == 2) {
    // Subtle technical micro-scanline in display space
    float scan = 0.985 + 0.015 * sin(gl_FragCoord.y * 1.5707963);
    col *= scan;
  }

  // Subtle 35mm monochrome micro-grain modulated in deep shadows so black floor never lifts grey
  if (uReducedMotion < 0.5) {
    float tSeed = fract(uTime * 17.371);
    vec2 gCoord = floor(gl_FragCoord.xy) + vec2(tSeed * 127.1, tSeed * 311.7);
    float g1 = hash12(gCoord);
    float g2 = hash12(gCoord + vec2(19.19, 47.43));
    float shadowMask = mix(0.35, 1.0, smoothstep(0.02, 0.22, luma(col)));
    float grain = (g1 - g2) * 0.019 * shadowMask;
    col += vec3(grain);
  }

  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`

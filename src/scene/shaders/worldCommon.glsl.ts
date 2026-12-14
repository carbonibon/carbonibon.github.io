export const WORLD_COMMON_GLSL = /* glsl */ `
mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 41.3);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Radial #16171d horizon mist core tapering to #050507 obsidian chamber perimeter
vec3 obsidianMistColor(vec2 screenUv, float horizonLift) {
  vec3 coreMist = vec3(0.086, 0.090, 0.114);
  vec3 perimeter = vec3(0.020, 0.020, 0.027);
  vec2 delta = (screenUv - vec2(0.5, 0.46)) * vec2(1.15, 1.35);
  float radial = exp(-dot(delta, delta) * 2.1) * (0.65 + 0.55 * horizonLift);
  return mix(perimeter, coreMist, clamp(radial, 0.0, 1.0));
}

// Exponential chamber fog + analytical ground-bounce radiance near y = -2.4
vec3 applyChamberAtmosphere(vec3 color, vec3 worldPos, vec3 camPos, vec2 screenUv, float fogDensity) {
  float dist = length(worldPos - camPos);
  float fogAmt = 1.0 - exp(-dist * fogDensity);
  float bounce = exp(-max(worldPos.y + 2.4, 0.0) * 0.72) * 0.048;
  vec3 bounced = color + vec3(bounce * 0.92, bounce * 0.95, bounce * 1.06);
  vec3 mist = obsidianMistColor(screenUv, 0.85);
  return mix(bounced, mist, clamp(fogAmt, 0.0, 0.94));
}

// Compute 3D wet-ink surface normal from fluid dye gradients
vec3 fluidWetNormal(sampler2D dyeTex, vec2 uv, vec2 texel) {
  float l = texture(dyeTex, clamp(uv - vec2(texel.x, 0.0), 0.002, 0.998)).r;
  float r = texture(dyeTex, clamp(uv + vec2(texel.x, 0.0), 0.002, 0.998)).r;
  float d = texture(dyeTex, clamp(uv - vec2(0.0, texel.y), 0.002, 0.998)).r;
  float u = texture(dyeTex, clamp(uv + vec2(0.0, texel.y), 0.002, 0.998)).r;
  return normalize(vec3((l - r) * 3.4, (d - u) * 3.4, 1.0));
}

// Strictly non-premultiplied RGBA output helper
vec4 nonPremult(vec3 color, float alpha) {
  return vec4(max(color, vec3(0.0)), clamp(alpha, 0.0, 1.0));
}
`

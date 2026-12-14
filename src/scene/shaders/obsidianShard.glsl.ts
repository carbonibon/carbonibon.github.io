import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

export const OBSIDIAN_SHARD_VERT = /* glsl */ `precision highp float;

in vec3 position;
in float aEdge;
in mat4 instanceMatrix;

uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec2 vClipUv;
out float vEdge;

void main() {
  vec4 world = instanceMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vEdge = aEdge;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const OBSIDIAN_SHARD_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec2 vClipUv;
in float vEdge;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uBlastGlow;
uniform float uOpacity;

${WORLD_COMMON_GLSL}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);

  // Razor-sharp flat obsidian crystal facets via screen-space derivatives
  vec3 N = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
  if (dot(N, uCamPos - vWorldPos) < 0.0) N = -N;

  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = 0.08 + 0.92 * pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 3.2);

  vec3 keyDir = normalize(vec3(0.45, 0.72, 0.58));
  vec3 rimDir = normalize(vec3(-0.65, -0.25, -0.68));
  vec3 H = normalize(keyDir + V);
  float spec = pow(max(dot(N, H), 0.0), 36.0);
  float ndotl = max(dot(N, keyDir), 0.0);
  float rimLight = pow(max(dot(N, rimDir), 0.0), 2.0);

  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.08, 0.50, dye);

  // Surface obsidian crystal vs Dual-Reality glowing contour ribs
  vec3 obsidian = vec3(0.032, 0.034, 0.044)
    + vec3(ndotl * 0.22 + spec * 0.95 + fresnel * 0.52 + rimLight * 0.16);
  float rib = 1.0 - smoothstep(0.0, 1.6, abs(fract(vWorldPos.y * 2.8 + uTime * 0.25) - 0.5) / max(fwidth(vWorldPos.y * 2.8), 1e-4));
  vec3 skeleton = vec3(0.04, 0.045, 0.06) + vec3(fresnel * 1.15 + rib * 0.75 + vEdge * 0.35);

  vec3 col = mix(obsidian, skeleton, xray);
  col += vec3(uBlastGlow * (0.28 + fresnel * 0.45));

  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.0115);
  fragColor = nonPremult(finalCol, uOpacity);
}
`

export const SHATTER_CORE_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D uShatterMap;
uniform sampler2D uFluidVel;
uniform float uTime;
uniform float uWellStrength;
uniform float uFluidSignedMode;

out vec2 vUv;
out vec3 vWorldPos;
out vec2 vClipUv;
out float vRelief;

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

void main() {
  vUv = uv;
  float lum = dot(texture(uShatterMap, clamp(uv, 0.005, 0.995)).rgb, vec3(0.299, 0.587, 0.114));
  vRelief = lum;

  vec3 pos = position;
  float radial = length(uv - 0.5) * 2.0;
  // Subtle concave chamber bend + relief displacement
  pos.z += lum * 0.36 - radial * radial * 0.45;
  pos.z += sin(uv.x * 12.0 - uTime * 1.5) * 0.03 * (1.0 + uWellStrength);

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;

  vec2 vel = decodeVel(texture(uFluidVel, clamp(vClipUv, 0.01, 0.99)).xy);
  clip.xy += vel * 0.014;
  gl_Position = clip;
}
`

export const SHATTER_CORE_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
in vec3 vWorldPos;
in vec2 vClipUv;
in float vRelief;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uShatterMap;
uniform sampler2D uFluidDye;
uniform sampler2D uFluidVel;
uniform float uTime;
uniform float uOpacity;
uniform float uBlastGlow;
uniform float uFluidSignedMode;

${WORLD_COMMON_GLSL}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec2 vel = decodeVel(texture(uFluidVel, screenUv).xy);
  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.08, 0.48, dye);

  // Fluid refraction of the shattered architectural spread
  vec2 sampleUv = clamp(vUv - vel * 0.016, 0.003, 0.997);
  float lum = dot(texture(uShatterMap, sampleUv).rgb, vec3(0.299, 0.587, 0.114));

  vec3 N = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
  if (dot(N, uCamPos - vWorldPos) < 0.0) N = -N;
  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 3.0);

  // Reality A: Sharp monochrome architectural fracture spread
  vec3 surface = vec3(smoothstep(0.04, 0.94, lum) * 0.92 + fresnel * 0.22 + uBlastGlow * 0.35);

  // Reality B: Vector-field streamlines + topological relief contours
  vec2 flow = rot2(vel.x * 0.65 - vel.y * 0.45 + vRelief * 2.4) * (vUv * 18.0);
  float stream = 1.0 - smoothstep(0.0, 1.4, abs(fract(flow.y + uTime * 0.4) - 0.5) / max(fwidth(flow.y), 1e-4));
  float iso = 1.0 - smoothstep(0.0, 1.4, abs(fract(vRelief * 12.0) - 0.5) / max(fwidth(vRelief * 12.0), 1e-4));
  vec3 skeleton = vec3(0.03, 0.035, 0.045) + vec3(stream * 0.65 + iso * 0.85 + fresnel * 0.35);

  vec3 body = mix(surface, skeleton, xray);

  // Soft spatial radial blending into chamber atmosphere (no hard rectangular frame)
  vec2 edgeD = abs(vUv - 0.5) * 2.0;
  float feather = smoothstep(1.0, 0.84, max(edgeD.x, edgeD.y));
  vec3 finalCol = applyChamberAtmosphere(body, vWorldPos, uCamPos, screenUv, 0.010);

  fragColor = nonPremult(finalCol, feather * uOpacity);
}
`

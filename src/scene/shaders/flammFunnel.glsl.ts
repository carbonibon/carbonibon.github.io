import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

export const FLAMM_FUNNEL_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uEclipseCalm;

out vec3 vWorldPos;
out vec2 vClipUv;
out float vRadius;

void main() {
  vec3 pos = position;
  float r = length(pos.xz);
  vRadius = r;

  // Analytical Flamm's Paraboloid embedding z = 2*sqrt(rs*(r - rs)) inverted downward as a gravity funnel
  float rs = 3.8;
  float safeR = max(r, rs);
  float flammHeight = 2.0 * sqrt(rs * (safeR - rs));
  float ripple = sin(r * 1.4 - uTime * 1.2) * 0.09 * (1.0 - uEclipseCalm * 0.75) * exp(-r * 0.06);
  pos.y = -4.8 + flammHeight * 0.38 + ripple;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const FLAMM_FUNNEL_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec2 vClipUv;
in float vRadius;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uFluidDye;
uniform float uOpacity;
uniform float uEclipseCalm;

${WORLD_COMMON_GLSL}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  float dye = texture(uFluidDye, screenUv).r;

  // Hairline relativistic geodesic contours without any Cartesian box grid
  float radialContours = 1.0 - smoothstep(0.0, 1.4, abs(fract(vRadius * 0.55) - 0.5) / max(fwidth(vRadius * 0.55), 1e-4));
  float spokeAngle = atan(vWorldPos.z + 28.0, vWorldPos.x) * 3.8197; // 24 spokes / 2pi
  float spokes = 1.0 - smoothstep(0.0, 1.4, abs(fract(spokeAngle) - 0.5) / max(fwidth(spokeAngle), 1e-4));

  float radialFade = smoothstep(3.8, 6.2, vRadius) * smoothstep(39.0, 14.0, vRadius);
  float innerGlow = exp(-max(vRadius - 4.2, 0.0) * 0.35) * 0.42;

  float lineLum = (radialContours * 0.36 + spokes * 0.14 + innerGlow * 0.32) * (1.0 - uEclipseCalm * 0.58);
  vec3 col = vec3(lineLum + dye * 0.18);
  float alpha = clamp((lineLum * 0.85 + innerGlow * 0.25 + dye * 0.16) * radialFade * uOpacity, 0.0, 1.0);

  if (alpha <= 0.004) discard;
  fragColor = nonPremult(col, alpha);
}
`

export const SEAL_MEMBRANE_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;

out vec2 vUv;
out vec3 vWorldPos;
out vec2 vClipUv;

void main() {
  vUv = uv;
  vec3 pos = position;
  float r = length(pos.xy);
  // Curved spherical obsidian seal lens
  pos.z += cos(r * 0.32) * 1.4 - r * r * 0.04;
  pos.z += sin(r * 1.4 - uTime * 1.8) * 0.07;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const SEAL_MEMBRANE_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
in vec3 vWorldPos;
in vec2 vClipUv;

out vec4 fragColor;

uniform sampler2D uMudraMap;
uniform sampler2D uFluidDye;
uniform float uOpacity;
uniform float uDissolve;

${WORLD_COMMON_GLSL}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 centered = vUv - 0.5;
  float r = length(centered) * 2.0;
  float circleMask = smoothstep(1.0, 0.52, r);
  if (circleMask <= 0.005) discard;

  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  float dye = texture(uFluidDye, screenUv).r;

  float lum = dot(texture(uMudraMap, clamp(vUv, 0.01, 0.99)).rgb, vec3(0.299, 0.587, 0.114));
  float dissolveNoise = vnoise(vUv * 11.0) * 0.35 + (1.0 - r) * 0.65;
  float dissolveMask = smoothstep(uDissolve - 0.12, uDissolve + 0.08, dissolveNoise);
  float edgeGlow = smoothstep(0.08, 0.0, abs(dissolveNoise - uDissolve)) * smoothstep(0.02, 0.3, uDissolve);

  float ink = smoothstep(0.06, 0.92, lum) * 0.88 + edgeGlow * 1.25 + dye * 0.25;
  float alpha = clamp(circleMask * dissolveMask * uOpacity * (0.28 + lum * 0.72 + edgeGlow), 0.0, 1.0);
  if (alpha <= 0.01) discard;

  fragColor = nonPremult(vec3(ink), alpha);
}
`

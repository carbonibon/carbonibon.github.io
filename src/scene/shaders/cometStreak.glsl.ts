import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

export const COMET_STREAK_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;
in mat4 instanceMatrix;
in float aCometIntensity;

uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec2 vUv;
out float vIntensity;

void main() {
  vUv = uv;
  vIntensity = aCometIntensity;
  vec4 world = instanceMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

export const COMET_STREAK_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
in float vIntensity;

out vec4 fragColor;

uniform float uOpacity;

${WORLD_COMMON_GLSL}

void main() {
  if (vIntensity <= 0.01 || uOpacity <= 0.01) discard;
  // Bright leading head tapering smoothly to a fine ionized tail along vUv.y
  float core = smoothstep(0.5, 0.0, abs(vUv.x - 0.5));
  float tail = smoothstep(0.0, 0.92, vUv.y);
  float glow = core * (0.28 + tail * 1.45) * vIntensity;
  float alpha = clamp(core * tail * vIntensity * uOpacity, 0.0, 1.0);
  fragColor = nonPremult(vec3(glow), alpha);
}
`

export const AIM_ARC_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec2 vArcUv;

void main() {
  vArcUv = uv;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}
`

export const AIM_ARC_FRAG = /* glsl */ `precision highp float;

in vec2 vArcUv;

out vec4 fragColor;

uniform float uTime;
uniform float uOpacity;

${WORLD_COMMON_GLSL}

void main() {
  if (uOpacity <= 0.01) discard;
  float crossGlow = smoothstep(0.5, 0.05, abs(vArcUv.y - 0.5));
  float dash = smoothstep(0.30, 0.45, fract(vArcUv.x * 16.0 - uTime * 4.2));
  float fade = smoothstep(1.0, 0.08, vArcUv.x);
  float intensity = crossGlow * dash * fade;
  if (intensity <= 0.02) discard;
  fragColor = nonPremult(vec3(1.55), intensity * uOpacity);
}
`

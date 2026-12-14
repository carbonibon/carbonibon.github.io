import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

export const KINETIC_TYPE_VERT = /* glsl */ `precision highp float;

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
  pos.z += sin(uv.x * 6.0 - uTime * 1.4) * 0.14;
  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const KINETIC_TYPE_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
in vec3 vWorldPos;
in vec2 vClipUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uTypeTex;
uniform sampler2D uFluidVel;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uOpacity;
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

  // Fluid shear + subtle wave distortion driving analytical Jacobian caustics
  vec2 waveOff = vec2(
    sin(vUv.y * 14.0 + uTime * 1.4),
    cos(vUv.x * 10.0 - uTime * 1.1)
  ) * (0.0035 + dye * 0.016);

  vec2 warpedUv = clamp(vUv + vel * 0.024 + waveOff, vec2(0.002), vec2(0.998));

  // Resolution-independent analytical Jacobian caustic concentration
  vec2 dU = dFdx(warpedUv);
  vec2 dV = dFdy(warpedUv);
  float warpedArea = abs(dU.x * dV.y - dU.y * dV.x);
  vec2 bU = dFdx(vUv);
  vec2 bV = dFdy(vUv);
  float baseArea = max(abs(bU.x * bV.y - bU.y * bV.x), 1e-8);
  float jacRatio = warpedArea / baseArea;
  float caustic = clamp(1.0 / max(jacRatio, 0.34), 0.75, 2.35);

  // Xerox multi-generation edge toner bleed
  float centerSample = texture(uTypeTex, warpedUv).r;
  float bleedX = texture(uTypeTex, clamp(warpedUv + vec2(0.0032, 0.0), 0.002, 0.998)).r;
  float bleedY = texture(uTypeTex, clamp(warpedUv - vec2(0.0, 0.0045), 0.002, 0.998)).r;
  float grain = vnoise(warpedUv * vec2(140.0, 48.0) + uTime * 0.25);

  float inkCore = smoothstep(0.28, 0.72, centerSample + (grain - 0.5) * 0.22);
  float halo = max(bleedX, bleedY) * 0.45;
  float mask = clamp(inkCore + halo * 0.35, 0.0, 1.0);

  if (mask <= 0.015) discard;

  vec3 col = vec3(inkCore * caustic * 0.92 + halo * 0.35);
  col = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.011);

  fragColor = nonPremult(col, mask * uOpacity);
}
`

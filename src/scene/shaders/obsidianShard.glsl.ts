import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

export const OBSIDIAN_SHARD_VERT = /* glsl */ `precision highp float;

in vec3 position;
in float aEdge;
in mat4 instanceMatrix;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec2 vClipUv;
out float vEdge;

void main() {
  vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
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
  float fresnel = 0.08 + 0.92 * pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 3.0);

  vec3 keyDir = normalize(vec3(0.45, 0.72, 0.58));
  vec3 rimDir = normalize(vec3(-0.65, -0.25, -0.68));
  vec3 H = normalize(keyDir + V);
  float spec = pow(max(dot(N, H), 0.0), 40.0);
  float ndotl = max(dot(N, keyDir), 0.0);
  float rimLight = pow(max(dot(N, rimDir), 0.0), 2.0);

  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.08, 0.48, dye);

  vec3 obsidian = vec3(0.032, 0.034, 0.044)
    + vec3(ndotl * 0.24 + spec * 1.05 + fresnel * 0.58 + rimLight * 0.22);
  float rib = 1.0 - smoothstep(0.0, 1.5, abs(fract(vWorldPos.y * 2.8 + uTime * 0.25) - 0.5) / max(fwidth(vWorldPos.y * 2.8), 1e-4));
  vec3 skeleton = vec3(0.04, 0.045, 0.06) + vec3(fresnel * 1.2 + rib * 0.75 + vEdge * 0.35);

  vec3 col = mix(obsidian, skeleton, xray);
  col += vec3(uBlastGlow * (0.28 + fresnel * 0.45));

  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.016);
  fragColor = nonPremult(finalCol, uOpacity);
}
`

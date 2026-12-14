import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

export const HORIZON_FLOOR_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uScroll;
uniform vec3 uWellPos;
uniform float uWellStrength;
uniform vec3 uHoleCenter;

out vec3 vWorldPos;
out vec2 vClipUv;
out float vFunnelDepth;
out float vWellDepth;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);

  // Act II metric grid undulation & 3D Gravity Well dent
  float act2W = smoothstep(0.16, 0.26, uScroll) * (1.0 - smoothstep(0.41, 0.50, uScroll));
  float act4W = smoothstep(0.68, 0.78, uScroll) * (1.0 - smoothstep(0.91, 0.99, uScroll));

  float ripple = sin(world.x * 0.34 + uTime * 0.85) * cos(world.z * 0.28 - uTime * 0.65)
    * (0.032 + act2W * 0.095);

  vec2 dWell = world.xz - uWellPos.xz;
  float wellDent = -uWellStrength * 2.55 * exp(-dot(dWell, dWell) * 0.068);

  // Act IV 3D Flamm's Paraboloid gravity funnel feeding Schwarzschild singularity at z = -84
  float rHole = length(world.xz - uHoleCenter.xz);
  float flamm = -act4W * (9.5 / (rHole + 1.4) - 0.14);
  flamm = max(flamm, -6.4);

  world.y += ripple + wellDent + flamm;
  vWorldPos = world.xyz;
  vFunnelDepth = -flamm;
  vWellDepth = -wellDent;

  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const HORIZON_FLOOR_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec2 vClipUv;
in float vFunnelDepth;
in float vWellDepth;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform vec3 uHoleCenter;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uScroll;

${WORLD_COMMON_GLSL}

float metricGrid(vec2 coord, float scale, float thickness) {
  vec2 p = coord * scale;
  vec2 g = abs(fract(p - 0.5) - 0.5) / max(fwidth(p), vec2(1e-4));
  float line = min(g.x, g.y);
  return 1.0 - smoothstep(0.0, thickness, line);
}

void main() {
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec3 N = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
  if (N.y < 0.0) N = -N;

  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = 0.05 + 0.95 * pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 4.0);

  // Subtle fluid X-Ray dye mask over floor
  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.08, 0.52, dye);

  float act2W = smoothstep(0.16, 0.25, uScroll) * (1.0 - smoothstep(0.41, 0.50, uScroll));
  float act3W = smoothstep(0.42, 0.48, uScroll) * (1.0 - smoothstep(0.71, 0.77, uScroll));
  float act4W = smoothstep(0.68, 0.78, uScroll);

  // Mirror reflections of central chamber beacons & black hole corona
  vec3 R = reflect(-V, N);
  float horizonGlint = pow(max(0.0, R.y * 0.4 + 0.65), 6.0) * 0.14;
  float axialGlow = exp(-abs(vWorldPos.x) * 0.16) * 0.085;
  float holeDist = length(vWorldPos.xz - uHoleCenter.xz);
  float holeRefl = exp(-abs(holeDist - 7.5) * 0.35) * act4W * 0.48;

  // Crisp fwidth() Cartesian metric grid (Act II & X-Ray peel)
  float majorGrid = metricGrid(vWorldPos.xz, 0.35, 1.45);
  float minorGrid = metricGrid(vWorldPos.xz, 1.4, 1.15) * 0.35;
  float cartesianStrength = clamp(act2W * 0.95 + xray * 0.85 + 0.14, 0.0, 1.0);

  // Flamm's Paraboloid polar geodesic grid spiraling into z = -84
  vec2 relHole = vWorldPos.xz - uHoleCenter.xz;
  float rPolar = length(relHole);
  float ringCoord = log(max(rPolar, 0.6)) * 3.8 - uTime * 0.22;
  float ringDeriv = max(fwidth(ringCoord), 1e-4);
  float radialRings = 1.0 - smoothstep(0.0, 1.5, abs(fract(ringCoord - 0.5) - 0.5) / ringDeriv);

  // Seam-free Cartesian spoke lines rotated smoothly over rPolar
  vec2 rotRel = rot2(-uTime * 0.08) * relHole;
  float spokeField = abs(sin(rotRel.x * 0.45) * cos(rotRel.y * 0.45));
  float spokeGlow = (1.0 - smoothstep(0.0, 0.14, spokeField)) * 0.35;

  vec3 obsidianBase = vec3(0.022, 0.023, 0.030);
  vec3 col = obsidianBase + vec3(horizonGlint * fresnel + axialGlow + holeRefl);

  // Act III subtle pool highlights beneath S-curve prisms
  float prismPool = (
    exp(-dot(vWorldPos.xz - vec2(-1.65, -18.0), vWorldPos.xz - vec2(-1.65, -18.0)) * 0.18) +
    exp(-dot(vWorldPos.xz - vec2(1.65, -30.0), vWorldPos.xz - vec2(1.65, -30.0)) * 0.18) +
    exp(-dot(vWorldPos.xz - vec2(-1.65, -42.0), vWorldPos.xz - vec2(-1.65, -42.0)) * 0.18)
  ) * act3W * 0.24;
  col += vec3(prismPool);

  // Blend metric & Flamm geodesic lines
  float gridVal = (majorGrid + minorGrid) * cartesianStrength * (0.28 + vWellDepth * 0.55);
  col += vec3(gridVal * 0.82);

  float funnelLines = (radialRings * 0.72 + spokeGlow * 0.28) * smoothstep(0.02, 0.65, act4W) * (0.35 + vFunnelDepth * 0.25);
  col += vec3(funnelLines);

  // Wet-ink specular highlight along fluid dye trails
  col += vec3(smoothstep(0.06, 0.75, dye) * (0.14 + 0.16 * fresnel));

  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.0145);
  fragColor = nonPremult(finalCol, 1.0);
}
`

export const HORIZON_PILLARS_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in mat4 instanceMatrix;
in float aSeed;

uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uScroll;

out vec3 vWorldPos;
out vec3 vWorldNormal;
out vec2 vClipUv;
out float vSeed;

void main() {
  vec4 world = instanceMatrix * vec4(position, 1.0);
  // Subtle cathedral breathing & progressive recession into Flamm's Abyss in Act IV-V
  float sink = smoothstep(0.68, 0.86, uScroll) * (1.2 + aSeed * 1.4);
  world.y -= sink;
  world.y += sin(uTime * 0.4 + aSeed * 6.28) * 0.06;

  vWorldPos = world.xyz;
  vWorldNormal = normalize(mat3(instanceMatrix) * normal);
  vSeed = aSeed;

  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const HORIZON_PILLARS_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec3 vWorldNormal;
in vec2 vClipUv;
in float vSeed;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uFluidDye;

${WORLD_COMMON_GLSL}

void main() {
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 3.4);

  vec3 keyDir = normalize(vec3(0.0, 0.55, 0.82));
  float ndotl = max(dot(N, keyDir), 0.0);

  // Subtle architectural horizontal rib incisions
  float rib = 1.0 - smoothstep(0.0, 1.6, abs(fract(vWorldPos.y * 0.45) - 0.5) / max(fwidth(vWorldPos.y * 0.45), 1e-4));

  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.10, 0.55, dye);

  vec3 col = vec3(0.032, 0.034, 0.042) * (0.7 + ndotl * 1.4) + vec3(fresnel * 0.26);
  col += vec3(rib * (0.045 + xray * 0.32));

  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.0165);
  fragColor = nonPremult(finalCol, 1.0);
}
`

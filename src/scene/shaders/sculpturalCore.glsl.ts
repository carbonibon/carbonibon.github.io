import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

export const CORE_DOME_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec2 vClipUv;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const CORE_DOME_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec2 vClipUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uDiveGlow;

${WORLD_COMMON_GLSL}

void main() {
  vec3 dir = normalize(vWorldPos - uCamPos);
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  float dye = texture(uFluidDye, screenUv).r;

  // Radial obsidian studio horizon lift + overhead silver zenith haze (zero flat #000 void)
  float horizonBand = exp(-pow((dir.y + 0.08) * 3.1, 2.0));
  float overheadRim = smoothstep(0.15, 0.92, dir.y) * 0.055;
  float radialGlow = pow(max(0.0, dot(normalize(vec3(0.0, 0.12, -1.0)), dir)), 4.0) * (0.09 + uDiveGlow * 0.28);

  float hazeNoise = vnoise(dir.xy * 3.8 + vec2(uTime * 0.03, -uTime * 0.02));
  vec3 col = vec3(0.016, 0.017, 0.024)
    + vec3(0.068, 0.072, 0.092) * horizonBand * (0.72 + 0.28 * hazeNoise)
    + vec3(0.055, 0.058, 0.072) * (overheadRim + radialGlow)
    + vec3(0.085, 0.090, 0.112) * smoothstep(0.05, 0.48, dye);

  fragColor = nonPremult(col, 1.0);
}
`

export const SCULPTURAL_CORE_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D uFluidVel;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uCleave;
uniform vec2 uSlashDir;
uniform float uFluidSignedMode;

out vec3 vWorldPos;
out vec3 vNormal;
out vec3 vLocalPos;
out vec2 vUv;
out vec2 vClipUv;
out float vSeamGlow;
out float vDispVal;

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

// Analytical harmonic surface deformation D(p) for GPU finite-difference normal re-derivation
vec3 deformPoint(vec3 p, vec3 n, float t, float cleaveSep, out float dispOut) {
  float h1 = sin(p.x * 2.15 + t * 0.85) * cos(p.y * 2.45 - t * 0.62) * sin(p.z * 2.05 + t * 0.48);
  float h2 = sin((p.x + p.y) * 4.6 - t * 1.15) * cos((p.y - p.z) * 4.2 + t * 0.9);
  float disp = h1 * 0.16 + h2 * 0.045;
  dispOut = disp;

  vec2 rotS = normalize(uSlashDir + vec2(0.001, 0.001));
  vec2 perp = vec2(-rotS.y, rotS.x);
  float dCut = dot(p.xy, perp);
  float halfSign = sign(dCut + 0.0001);
  vec3 shifted = p + n * disp;
  shifted.xy += (perp * halfSign * 0.34 + rotS * halfSign * 0.14) * cleaveSep;
  shifted.z += halfSign * 0.12 * cleaveSep;
  return shifted;
}

void main() {
  vUv = uv;
  vLocalPos = position;

  vec3 N = normalize(normal);
  vec3 upRef = abs(N.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, N));
  vec3 B = normalize(cross(N, T));

  float cleaveSep = clamp(uCleave, 0.0, 1.0);
  float dispCenter = 0.0;
  float dispT = 0.0;
  float dispB = 0.0;
  float eps = 0.032;

  vec3 p0 = deformPoint(position, N, uTime, cleaveSep, dispCenter);
  vec3 pt = deformPoint(position + T * eps, N, uTime, cleaveSep, dispT);
  vec3 pb = deformPoint(position + B * eps, N, uTime, cleaveSep, dispB);

  vec3 dNormal = normalize(cross(pt - p0, pb - p0));
  if (dot(dNormal, N) < 0.0) dNormal = -dNormal;

  vec2 rotS = normalize(uSlashDir + vec2(0.001, 0.001));
  vec2 perp = vec2(-rotS.y, rotS.x);
  float dCut = abs(dot(position.xy, perp));
  vSeamGlow = exp(-dCut * 24.0) * smoothstep(0.02, 0.35, cleaveSep);
  vDispVal = dispCenter;

  vec4 world = modelMatrix * vec4(p0, 1.0);
  vWorldPos = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * dNormal);

  vec4 clip = projectionMatrix * viewMatrix * world;
  vec2 cUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  vec2 vel = decodeVel(texture(uFluidVel, clamp(cUv, 0.01, 0.99)).xy);
  clip.xy += vel * 0.014;

  vClipUv = cUv;
  gl_Position = clip;
}
`

export const SCULPTURAL_CORE_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec3 vNormal;
in vec3 vLocalPos;
in vec2 vUv;
in vec2 vClipUv;
in float vSeamGlow;
in float vDispVal;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uCoverMap;
uniform sampler2D uFluidDye;
uniform sampler2D uFluidVel;
uniform float uTime;
uniform float uDiveGlow;
uniform float uCleave;
uniform float uFluidSignedMode;

${WORLD_COMMON_GLSL}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

// Lusion smooth spectral curve desaturated into silver-pearl chromatic edge sheen
vec3 pearlescentDispersion(float h) {
  vec3 rgb = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  vec3 smoothC = rgb * rgb * (3.0 - 2.0 * rgb);
  float l = dot(smoothC, vec3(0.299, 0.587, 0.114));
  return mix(vec3(l), smoothC, 0.16);
}

void main() {
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec2 vel = decodeVel(texture(uFluidVel, screenUv).xy);
  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.06, 0.44, dye);

  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  if (dot(N, V) < 0.0) N = -N;

  // Perturb normal slightly with fluid wet-ink ripples (zero faceted noise!)
  vec3 wetN = fluidWetNormal(uFluidDye, screenUv, vec2(1.0 / 320.0));
  N = normalize(N + wetN * (0.28 * dye));

  float ndotv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = 0.05 + 0.95 * pow(1.0 - ndotv, 3.8);

  // Studio directional + rim illumination for sculpted mercury-obsidian form
  vec3 keyDir = normalize(vec3(0.54, 0.72, 0.44));
  vec3 fillDir = normalize(vec3(-0.68, 0.25, -0.58));
  vec3 rimDir = normalize(vec3(0.08, -0.55, -0.82));

  vec3 H = normalize(keyDir + V);
  float specKey = pow(max(dot(N, H), 0.0), 58.0) * 1.38;
  float specFill = pow(max(dot(N, normalize(fillDir + V)), 0.0), 22.0) * 0.34;
  float ndotl = max(dot(N, keyDir), 0.0);
  float rim = pow(1.0 - ndotv, 2.2) * max(dot(N, rimDir) * 0.5 + 0.5, 0.0);

  // Diegetic internal refraction of cover_architect.webp inside translucent obsidian depth
  vec3 R = refract(-V, N, 0.68);
  vec2 interiorUv = clamp(
    vLocalPos.xy * 0.145 + 0.5 + R.xy * 0.26 - vel * 0.025,
    vec2(0.015),
    vec2(0.985)
  );
  float coverLum = dot(texture(uCoverMap, interiorUv).rgb, vec3(0.299, 0.587, 0.114));
  float beerLambert = exp(-clamp(1.0 - ndotv, 0.0, 1.0) * 2.1);

  // Reality A: Molten obsidian + subtle deep monochrome manga ink suspended inside
  float causticVeins = pow(max(0.0, 1.0 - abs(sin((vLocalPos.x * 2.2 + vLocalPos.y * 1.9 + vDispVal * 10.0) * 3.2 - uTime * 0.7))), 6.0);
  vec3 obsidianCol = vec3(0.022, 0.024, 0.032)
    + vec3(ndotl * 0.14 + specKey + specFill)
    + vec3(fresnel * 0.72 + rim * 0.28)
    + pearlescentDispersion(ndotv * 1.4 + vDispVal * 2.0) * fresnel * 0.22
    + vec3(coverLum * beerLambert * (0.28 + xray * 0.78))
    + vec3(causticVeins * 0.12);

  // Reality B (when fluid sweeps / X-Rays the core): Exposed silver wireframe & streamlines
  vec2 curlCoord = rot2(vel.x * 0.5 - vel.y * 0.4) * (vLocalPos.xy * 3.8);
  float topo = 1.0 - smoothstep(0.0, 1.5, abs(fract(vLocalPos.y * 2.6 + vDispVal * 8.0) - 0.5) / max(fwidth(vLocalPos.y * 2.6), 1e-4));
  float stream = 1.0 - smoothstep(0.0, 1.5, abs(fract(curlCoord.y + uTime * 0.45) - 0.5) / max(fwidth(curlCoord.y), 1e-4));
  vec3 xrayCol = vec3(0.03, 0.035, 0.048)
    + vec3(coverLum * 0.92 + fresnel * 0.85 + topo * 0.45 + stream * 0.35);

  vec3 col = mix(obsidianCol, xrayCol, xray);

  // Crisp Katana Cleave razor rim light (no wide blurry white patch)
  col += vec3(vSeamGlow * (0.75 + 0.35 * uCleave) * (0.4 + 0.6 * fresnel));
  float centerAperture = exp(-dot(vWorldPos.xy, vWorldPos.xy) * 0.35) * uDiveGlow;
  col += vec3(centerAperture * 1.15);

  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.012);
  fragColor = nonPremult(finalCol, 1.0);
}
`

export const CURL_PARTICLES_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 aSeedVec;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uCleave;
uniform float uPointScale;

out float vAlpha;
out float vTwinkle;

vec3 simplexCurl3(vec3 p) {
  float s = sin(p.y * 1.7 + p.z * 1.3);
  float c = cos(p.x * 1.6 - p.z * 1.4);
  float k = sin(p.x * 1.2 + p.y * 1.9);
  return vec3(c - s, k - c, s - k);
}

void main() {
  // Organize particles along 3 cohesive intertwined flowing orbital ribbons instead of scatter confetti
  float strand = floor(aSeedVec.x * 3.0);
  float phase = aSeedVec.y * 6.28318 + strand * 2.094 + uTime * (0.14 + strand * 0.03);
  float tilt = (strand - 1.0) * 0.62;
  float tubeOffset = (aSeedVec.z - 0.5) * 0.42;
  float baseR = 3.25 + strand * 0.48 + tubeOffset + uCleave * 1.2;

  vec3 orbit = vec3(
    cos(phase) * baseR,
    sin(phase * 2.0 + strand) * 0.85 + sin(phase + tilt) * baseR * 0.36 + tubeOffset,
    sin(phase) * baseR
  );
  vec3 curlOffset = simplexCurl3(orbit * 0.55 + vec3(uTime * 0.25)) * (0.34 + uCleave * 0.35);
  vec3 pos = orbit + curlOffset;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;

  float dist = max(-mv.z, 1.2);
  gl_PointSize = clamp((uPointScale * (0.85 + (1.0 - abs(aSeedVec.z - 0.5) * 2.0) * 0.85)) / dist, 1.2, 6.2);
  vAlpha = 0.22 + 0.46 * (1.0 - abs(aSeedVec.z - 0.5) * 1.6);
  vTwinkle = 0.70 + 0.30 * sin(uTime * 2.4 + aSeedVec.y * 31.0);
}
`

export const CURL_PARTICLES_FRAG = /* glsl */ `precision highp float;

in float vAlpha;
in float vTwinkle;

out vec4 fragColor;

${WORLD_COMMON_GLSL}

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;

  float core = smoothstep(0.5, 0.04, r);
  float lum = core * vTwinkle * 0.92;
  fragColor = nonPremult(vec3(lum, lum * 0.99, lum * 1.02), core * vAlpha);
}
`

export const CORE_GYRO_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in mat4 instanceMatrix;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec3 vWorldNorm;

void main() {
  vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vWorldNorm = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

export const CORE_GYRO_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec3 vWorldNorm;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform float uCleave;

${WORLD_COMMON_GLSL}

void main() {
  vec3 N = normalize(vWorldNorm);
  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = pow(clamp(1.0 - abs(dot(N, V)), 0.0, 1.0), 2.4);
  vec3 col = vec3(0.08 + fresnel * 0.88 + uCleave * 0.25);
  fragColor = nonPremult(col, 0.72 + fresnel * 0.25);
}
`

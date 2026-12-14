import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

export const RELIEF_MONOLITH_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in vec2 uv;
in float aHalf;
in float aSeam;
in float aFaceMask;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D uCoverMap;
uniform sampler2D uFluidVel;
uniform float uTime;
uniform float uCleave;
uniform float uFluidSignedMode;

out vec2 vUv;
out vec3 vWorldPos;
out vec3 vLocalNormal;
out vec2 vClipUv;
out float vRelief;
out float vSeam;
out float vFaceMask;
out float vHalf;

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

// Smooth 5-tap luminance sampling avoids spiky high-frequency stipple displacement facets
float sampleSmoothLum(sampler2D tex, vec2 uv) {
  vec2 d = vec2(0.0085, 0.0064);
  float c = dot(texture(tex, clamp(uv, 0.005, 0.995)).rgb, vec3(0.299, 0.587, 0.114));
  float l = dot(texture(tex, clamp(uv - vec2(d.x, 0.0), 0.005, 0.995)).rgb, vec3(0.299, 0.587, 0.114));
  float r = dot(texture(tex, clamp(uv + vec2(d.x, 0.0), 0.005, 0.995)).rgb, vec3(0.299, 0.587, 0.114));
  float u = dot(texture(tex, clamp(uv + vec2(0.0, d.y), 0.005, 0.995)).rgb, vec3(0.299, 0.587, 0.114));
  float b = dot(texture(tex, clamp(uv - vec2(0.0, d.y), 0.005, 0.995)).rgb, vec3(0.299, 0.587, 0.114));
  return (c * 2.0 + l + r + u + b) / 6.0;
}

void main() {
  vUv = uv;
  vSeam = aSeam;
  vFaceMask = aFaceMask;
  vHalf = aHalf;
  vLocalNormal = normal;

  vec3 pos = position;
  float lum = sampleSmoothLum(uCoverMap, uv);
  vRelief = lum;

  if (aFaceMask > 0.5) {
    float edgeSoft = smoothstep(0.0, 0.09, uv.x) * smoothstep(1.0, 0.91, uv.x)
      * smoothstep(0.0, 0.07, uv.y) * smoothstep(1.0, 0.93, uv.y);
    float wave = sin(uv.x * 5.0 + uTime * 0.95) * cos(uv.y * 4.5 - uTime * 0.7) * 0.018;
    pos.z += (lum * 0.24 + wave) * edgeSoft;
  }

  // Diagonal Katana Vorticity Cleave splitting upper/lower halves with 3D shear & tilt
  float cleave = clamp(uCleave, 0.0, 1.4);
  if (cleave > 0.001) {
    float angle = 0.72;
    vec2 tangent = vec2(cos(angle), sin(angle));
    vec2 perp = vec2(-tangent.y, tangent.x);

    float c = cos(aHalf * cleave * 0.15);
    float s = sin(aHalf * cleave * 0.15);
    pos.xy = mat2(c, -s, s, c) * pos.xy;

    pos.xy += perp * (aHalf * cleave * 1.18) + tangent * (aHalf * cleave * 0.45);
    pos.z += aHalf * cleave * 0.78;
  }

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;

  vec2 vel = decodeVel(texture(uFluidVel, clamp(vClipUv, 0.01, 0.99)).xy);
  clip.xy += vel * 0.008 * aFaceMask;

  gl_Position = clip;
}
`

export const RELIEF_MONOLITH_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
in vec3 vWorldPos;
in vec3 vLocalNormal;
in vec2 vClipUv;
in float vRelief;
in float vSeam;
in float vFaceMask;
in float vHalf;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uCoverMap;
uniform sampler2D uFluidDye;
uniform vec2 uPointer;
uniform float uTime;
uniform float uCleave;
uniform float uOpacity;
uniform float uSlashPulse;

${WORLD_COMMON_GLSL}

// Per-pixel smooth finite-difference bump normal (eliminates faceted triangle shading)
vec3 coverReliefNormal(vec2 uv) {
  vec2 eps = vec2(0.0045, 0.0034);
  float l = dot(texture(uCoverMap, clamp(uv - vec2(eps.x, 0.0), 0.003, 0.997)).rgb, vec3(0.299, 0.587, 0.114));
  float r = dot(texture(uCoverMap, clamp(uv + vec2(eps.x, 0.0), 0.003, 0.997)).rgb, vec3(0.299, 0.587, 0.114));
  float d = dot(texture(uCoverMap, clamp(uv - vec2(0.0, eps.y), 0.003, 0.997)).rgb, vec3(0.299, 0.587, 0.114));
  float u = dot(texture(uCoverMap, clamp(uv + vec2(0.0, eps.y), 0.003, 0.997)).rgb, vec3(0.299, 0.587, 0.114));
  return normalize(vec3((l - r) * 0.95, (d - u) * 0.95, 1.0));
}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);

  vec3 N = vFaceMask > 0.5 ? coverReliefNormal(vUv) : normalize(vLocalNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = 0.05 + 0.95 * pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 4.0);

  vec3 keyDir = normalize(vec3(uPointer.x * 0.55 + 0.22, uPointer.y * 0.45 + 0.62, 0.84));
  vec3 halfVec = normalize(keyDir + V);
  float spec = pow(max(dot(N, halfVec), 0.0), 32.0);
  float ndotl = max(dot(N, keyDir), 0.0);

  // Dual-Reality X-Ray Mask driven by fluid dye + crisp localized pointer spotlight
  float dye = texture(uFluidDye, screenUv).r;
  float pointerSpot = exp(-dot(vUv - (uPointer * 0.5 + 0.5), vUv - (uPointer * 0.5 + 0.5)) * 22.0) * 0.28;
  float xray = smoothstep(0.10, 0.50, dye + pointerSpot);

  // Reality A: Smooth carved monochrome manga obsidian stele
  float plateLum = dot(texture(uCoverMap, clamp(vUv, 0.003, 0.997)).rgb, vec3(0.299, 0.587, 0.114));
  float contrastInk = smoothstep(0.04, 0.95, plateLum);
  vec3 surfaceCol = mix(
    vec3(0.036, 0.038, 0.048) + vec3(spec * 0.48 + fresnel * 0.32),
    vec3(contrastInk * (0.80 + 0.28 * ndotl) + spec * 0.34 + fresnel * 0.16),
    step(0.25, vFaceMask)
  );

  // Architectural carved chamfer line around front slab perimeter
  float edgeMin = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
  float rimLine = (1.0 - smoothstep(0.008, 0.016, edgeMin)) * step(0.5, vFaceMask);
  surfaceCol += vec3(rimLine * 0.24);

  // Reality B: Mathematical Topographic Elevation Isolines & Coordinate Blueprint
  float isoCoord = vRelief * 15.0 + uTime * 0.14 * vHalf;
  float isoLine = 1.0 - smoothstep(0.0, 1.35, abs(fract(isoCoord - 0.5) - 0.5) / max(fwidth(isoCoord), 1e-4));
  vec2 gridUv = vUv * vec2(12.0, 16.0);
  vec2 gridD = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(1e-4));
  float gridLines = (1.0 - smoothstep(0.0, 1.35, min(gridD.x, gridD.y))) * 0.36;
  vec3 skeletonCol = vec3(0.024, 0.028, 0.038) + vec3(isoLine * 1.05 + gridLines + fresnel * 0.42);

  vec3 bodyCol = mix(surfaceCol, skeletonCol, xray);

  // Blazing white katana fracture seam glow
  float cleaveGlow = clamp(uCleave * 1.45 + uSlashPulse * 1.6, 0.0, 1.8) * pow(vSeam, 1.35);
  bodyCol += vec3(cleaveGlow * 1.35);

  vec3 finalCol = applyChamberAtmosphere(bodyCol, vWorldPos, uCamPos, screenUv, 0.0085);
  fragColor = nonPremult(finalCol, uOpacity);
}
`

export const GYRO_RING_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in mat4 instanceMatrix;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec3 vWorldNormal;
out vec2 vClipUv;

void main() {
  vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const GYRO_RING_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec3 vWorldNormal;
in vec2 vClipUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uFluidDye;
uniform float uOpacity;
uniform float uSlashPulse;

${WORLD_COMMON_GLSL}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = 0.08 + 0.92 * pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 2.8);
  vec3 H = normalize(normalize(vec3(0.4, 0.7, 0.6)) + V);
  float spec = pow(max(dot(N, H), 0.0), 26.0);

  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.08, 0.45, dye);
  float lum = 0.032 + fresnel * 0.78 + spec * 1.15 + xray * 0.48 + uSlashPulse * 0.85;

  vec3 col = applyChamberAtmosphere(vec3(lum), vWorldPos, uCamPos, screenUv, 0.0085);
  fragColor = nonPremult(col, uOpacity);
}
`

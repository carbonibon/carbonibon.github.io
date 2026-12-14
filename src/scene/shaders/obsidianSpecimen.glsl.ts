import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

export const SANCTUARY_DOME_VERT = /* glsl */ `precision highp float;

in vec3 position;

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

export const SANCTUARY_DOME_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec2 vClipUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uFluidDye;
uniform float uTime;

${WORLD_COMMON_GLSL}

void main() {
  vec3 dir = normalize(vWorldPos - uCamPos);
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  float dye = texture(uFluidDye, screenUv).r;

  // Serene Active-Theory mist-lit obsidian light-field + sweeping diagonal light shafts (zero grid floor)
  float horizonMist = exp(-pow((dir.y + 0.14) * 2.4, 2.0)) * 0.095;
  float upperHaze = smoothstep(0.05, 0.85, dir.y) * 0.048;

  // Volumetric monochrome light shafts streaming downward at 28 degrees
  float shaftCoord = dir.x * 4.5 + dir.y * 2.1 + dir.z * 3.2;
  float shaftA = pow(max(0.0, sin(shaftCoord * 1.4 + uTime * 0.11)), 6.0);
  float shaftB = pow(max(0.0, cos(shaftCoord * 2.3 - uTime * 0.08)), 8.0);
  float shaftMask = smoothstep(-0.35, 0.65, dir.y) * (shaftA * 0.055 + shaftB * 0.032);

  vec3 col = vec3(0.018, 0.019, 0.026)
    + vec3(horizonMist + upperHaze + shaftMask)
    + vec3(0.06, 0.065, 0.082) * smoothstep(0.06, 0.45, dye);

  fragColor = nonPremult(col, 1.0);
}
`

export const ASH_DUST_VERT = /* glsl */ `precision highp float;

in vec3 position;
in float aSeed;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uPointScale;

out float vAlpha;

void main() {
  vec3 pos = position;
  pos.x += sin(uTime * 0.25 + aSeed * 19.0) * 0.55;
  pos.y += mod(uTime * (0.14 + aSeed * 0.18) + aSeed * 12.0, 10.0) - 5.0;
  pos.z += cos(uTime * 0.21 + aSeed * 23.0) * 0.55;

  vec4 mv = viewMatrix * modelMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  float dist = max(-mv.z, 1.0);
  gl_PointSize = clamp((uPointScale * (0.75 + aSeed * 1.1)) / dist, 1.4, 7.5);
  vAlpha = 0.22 + 0.45 * (0.5 + 0.5 * sin(uTime * 1.4 + aSeed * 41.0));
}
`

export const ASH_DUST_FRAG = /* glsl */ `precision highp float;

in float vAlpha;
out vec4 fragColor;

${WORLD_COMMON_GLSL}

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float fade = smoothstep(0.5, 0.05, r);
  fragColor = nonPremult(vec3(0.86, 0.87, 0.90) * fade, fade * vAlpha);
}
`

export const SPECIMEN_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in vec3 aSmoothNormal;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vLocalPos;
out vec3 vWorldPos;
out vec3 vFacetNorm;
out vec3 vSmoothNorm;
out vec2 vClipUv;

void main() {
  vLocalPos = position;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  mat3 nMat = mat3(modelMatrix);
  vFacetNorm = normalize(nMat * normal);
  vSmoothNorm = normalize(nMat * aSmoothNormal);
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const SPECIMEN_FRAG = /* glsl */ `precision highp float;

in vec3 vLocalPos;
in vec3 vWorldPos;
in vec3 vFacetNorm;
in vec3 vSmoothNorm;
in vec2 vClipUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform mat4 uModelMatrixInv;
uniform sampler2D uPlateTex;
uniform sampler2D uFluidVel;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uFocus;
uniform float uFluidSignedMode;

${WORLD_COMMON_GLSL}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

// Lusion Liquid Glass chromatic curve muted cleanly into monochrome pearl highlight
vec3 chromePearlDispersion(float t) {
  vec3 rgb = clamp(abs(mod(t * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  vec3 sc = rgb * rgb * (3.0 - 2.0 * rgb);
  float l = dot(sc, vec3(0.299, 0.587, 0.114));
  return mix(vec3(l), sc, 0.14);
}

void main() {
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec2 vel = decodeVel(texture(uFluidVel, screenUv).xy);
  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.06, 0.44, dye);

  vec3 V = normalize(uCamPos - vWorldPos);
  vec3 N_facet = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
  if (dot(N_facet, V) < 0.0) N_facet = -N_facet;
  vec3 N_smooth = normalize(vSmoothNorm);
  if (dot(N_smooth, V) < 0.0) N_smooth = -N_smooth;

  // Lusion N_avg = normalize(N_facet + N_smooth) fuses crisp crystal facets with silky grazing fresnel
  vec3 N = normalize(N_facet * 0.72 + N_smooth * 0.58);

  float ndotv = clamp(dot(N, V), 0.0, 1.0);
  float thickness = clamp(1.0 - ndotv, 0.08, 1.0);
  float fresnel = (0.08 + 0.92 * pow(thickness, 3.2)) * (0.78 + 0.45 * uFocus);

  // Transform world-space refracted ray into crystal local coordinates for true 3D interior parallax
  vec3 refrWorld = refract(-V, N, 0.66);
  vec3 refrLocal = normalize((uModelMatrixInv * vec4(refrWorld, 0.0)).xyz + vec3(1e-5));
  float depthScale = 0.72;
  vec3 interiorPt = vLocalPos + refrLocal * depthScale;

  // Sample embedded monochrome artwork on virtual interior focal plane inside the crystal stone
  vec2 plateUv = clamp(
    vec2(interiorPt.x * 0.34 + 0.5, interiorPt.y * 0.25 + 0.5) - vel * 0.015,
    vec2(0.02),
    vec2(0.98)
  );
  vec2 plateR = clamp(plateUv + vec2(0.004 * thickness, 0.0), vec2(0.02), vec2(0.98));
  vec2 plateB = clamp(plateUv - vec2(0.004 * thickness, 0.0), vec2(0.02), vec2(0.98));

  float lumC = dot(texture(uPlateTex, plateUv).rgb, vec3(0.299, 0.587, 0.114));
  float lumR = dot(texture(uPlateTex, plateR).rgb, vec3(0.299, 0.587, 0.114));
  float lumB = dot(texture(uPlateTex, plateB).rgb, vec3(0.299, 0.587, 0.114));
  vec3 refractedArt = mix(vec3(lumC), vec3(lumR, lumC, lumB), 0.24);

  // Soft elliptical window vignette inside crystal core so art looks suspended deep in stone
  float coreMask = smoothstep(0.95, 0.18, length(interiorPt.xy * vec2(0.55, 0.38)));
  float beerLambert = exp(-thickness * 1.45) * (0.48 + 0.52 * uFocus);

  // Crisp studio speculars across faceted crystal edges (subdued when unfocused)
  vec3 keyDir = normalize(vec3(0.45, 0.78, 0.52));
  vec3 rimDir = normalize(vec3(-0.62, -0.25, -0.74));
  float ndotl = max(dot(N_facet, keyDir), 0.0);
  float specKey = pow(max(dot(N_facet, normalize(keyDir + V)), 0.0), 48.0) * 1.28 * (0.35 + 0.65 * uFocus);
  float rimLight = pow(max(dot(N_facet, rimDir), 0.0), 2.5) * 0.28;

  // Facet-crease edge detection without hard box border
  float facetCrease = clamp(length(N_facet - N_smooth) * 1.65, 0.0, 1.0);
  float contourRing = 1.0 - smoothstep(0.0, 1.5, abs(fract(vLocalPos.y * 3.8 + uTime * 0.18) - 0.5) / max(fwidth(vLocalPos.y * 3.8), 1e-4));

  vec3 obsidianStone = vec3(0.028, 0.030, 0.040)
    + vec3(ndotl * 0.12 + specKey + rimLight)
    + refractedArt * coreMask * beerLambert * 0.88
    + vec3(fresnel * (0.68 + 0.34 * uFocus))
    + chromePearlDispersion(ndotv + facetCrease * 0.5) * fresnel * 0.22
    + vec3(facetCrease * (0.14 + 0.22 * uFocus));

  vec3 xrayCore = vec3(0.035, 0.04, 0.055)
    + refractedArt * 0.95
    + vec3(contourRing * 0.45 + fresnel * 0.85 + facetCrease * 0.38);

  vec3 col = mix(obsidianStone, xrayCore, xray) * mix(0.48, 1.0, uFocus);
  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.014);

  fragColor = nonPremult(finalCol, 0.96);
}
`

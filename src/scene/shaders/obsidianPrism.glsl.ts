import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

export const PRISM_GLASS_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in vec2 uv;
in float aBevelMask;
in mat4 instanceMatrix;

uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec3 vWorldNormal;
out vec2 vUv;
out vec2 vClipUv;
out float vBevel;

void main() {
  vUv = uv;
  vBevel = aBevelMask;
  vec4 world = instanceMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vWorldNormal = normalize(mat3(instanceMatrix) * normal);
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const PRISM_GLASS_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec3 vWorldNormal;
in vec2 vUv;
in vec2 vClipUv;
in float vBevel;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uOpacity;

${WORLD_COMMON_GLSL}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);

  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  float ndotv = clamp(max(dot(N, V), 0.0), 0.0, 1.0);

  // Schlick-Fresnel grazing edge highlight (IOR 1.48 smoked obsidian glass)
  float f0 = 0.045;
  float fresnel = f0 + (1.0 - f0) * pow(1.0 - ndotv, 4.8);

  // Snell refraction sampling crisp monochrome studio rim bands
  vec3 refr = refract(-V, N, 1.0 / 1.48);
  vec3 refl = reflect(-V, N);
  float studioBand = pow(max(0.0, sin(refr.y * 6.4 + refr.x * 2.8 + uTime * 0.25)), 10.0);
  float reflSpec = pow(max(0.0, dot(refl, normalize(vec3(0.48, 0.72, 0.52)))), 38.0);
  float bevelEdge = vBevel * (0.14 + reflSpec * 1.15 + fresnel * 0.95);

  // Beer-Lambert optical absorption across bevel & grazing thickness
  float opticalPath = 0.28 + (1.0 - ndotv) * 1.25 + vBevel * 0.85;
  float absorption = exp(-opticalPath * 1.65);

  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.08, 0.50, dye);

  // Architectural blueprint wire lines revealed inside glass under fluid X-Ray
  vec2 gridUv = vUv * vec2(8.0, 11.0);
  vec2 gd = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), vec2(1e-4));
  float gridLine = 1.0 - smoothstep(0.0, 1.4, min(gd.x, gd.y));

  vec3 glassCol = vec3(0.016, 0.018, 0.025) * (1.0 - absorption * 0.45)
    + vec3(studioBand * 0.20 + reflSpec * 0.95 + fresnel * 0.78 + bevelEdge);
  glassCol += vec3(gridLine * xray * 0.78);

  // Keep front crystal pane deep smoked & clear while bevel ridges catch razor-sharp highlights
  float alpha = clamp((0.08 + fresnel * 0.78 + vBevel * 0.46 + xray * 0.16) * uOpacity, 0.0, 0.90);
  vec3 finalCol = applyChamberAtmosphere(glassCol, vWorldPos, uCamPos, screenUv, 0.010);

  fragColor = nonPremult(finalCol, alpha);
}
`

export const PRISM_CORE_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D uCoreMap;
uniform sampler2D uFluidVel;
uniform float uTime;
uniform float uFocus;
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
  float lum = dot(texture(uCoreMap, clamp(uv, 0.005, 0.995)).rgb, vec3(0.299, 0.587, 0.114));
  vRelief = lum;

  vec3 pos = position;
  float edgeMask = smoothstep(0.0, 0.08, uv.x) * smoothstep(1.0, 0.92, uv.x)
    * smoothstep(0.0, 0.06, uv.y) * smoothstep(1.0, 0.94, uv.y);
  pos.z += (lum * 0.28 + sin(uv.y * 8.0 + uTime * 1.2) * 0.015 * uFocus) * edgeMask;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;

  vec2 vel = decodeVel(texture(uFluidVel, clamp(vClipUv, 0.01, 0.99)).xy);
  clip.xy += vel * 0.009;
  gl_Position = clip;
}
`

export const PRISM_CORE_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
in vec3 vWorldPos;
in vec2 vClipUv;
in float vRelief;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uCoreMap;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uFocus;
uniform float uOpacity;

${WORLD_COMMON_GLSL}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);

  vec3 N = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
  if (dot(N, uCamPos - vWorldPos) < 0.0) N = -N;
  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 3.0);

  vec3 keyDir = normalize(vec3(0.35, 0.65, 0.72));
  float ndotl = max(dot(N, keyDir), 0.0);

  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.08, 0.48, dye);

  vec3 surfaceCol;
  if (gl_FrontFacing) {
    float plateLum = dot(texture(uCoreMap, clamp(vUv, 0.003, 0.997)).rgb, vec3(0.299, 0.587, 0.114));
    float crisp = smoothstep(0.04, 0.94, plateLum);
    surfaceCol = vec3(crisp * (0.72 + ndotl * 0.34) * (0.55 + uFocus * 0.52) + fresnel * 0.25);
  } else {
    // Sculpted technical obsidian backplate visible during 360-degree turntable spin
    vec2 centered = (vUv - 0.5) * vec2(1.0, 1.33);
    float r = length(centered);
    float ring1 = 1.0 - smoothstep(0.0, 1.5, abs(fract(r * 10.0) - 0.5) / max(fwidth(r * 10.0), 1e-4));
    float crossHair = (1.0 - smoothstep(0.0, 0.012, min(abs(centered.x), abs(centered.y)))) * 0.45;
    surfaceCol = vec3(0.032, 0.034, 0.042) + vec3(ring1 * 0.32 + crossHair + fresnel * 0.38);
  }

  // Dual-Reality X-Ray blueprint isolines
  float iso = 1.0 - smoothstep(0.0, 1.4, abs(fract(vRelief * 14.0 + uTime * 0.1) - 0.5) / max(fwidth(vRelief * 14.0), 1e-4));
  vec3 skeletonCol = vec3(0.03, 0.034, 0.045) + vec3(iso * 0.98 + fresnel * 0.42);

  vec3 col = mix(surfaceCol, skeletonCol, xray);
  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.010);

  fragColor = nonPremult(finalCol, uOpacity);
}
`

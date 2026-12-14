import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

/**
 * Exact Lusion §5.5 Non-Euclidean 4D Hypersphere Conformal Möbius Warp:
 * Inverse Stereographic Projection (R³ -> S³ ⊂ R⁴) -> Isoclinic Double Rotation -> Forward Projection (S³ -> R³),
 * safely clamped near the hypersphere north pole so vertices never explode behind the camera.
 */
export const MOBIUS_ABYSS_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uWarpPhase;
uniform float uWellStrength;
uniform vec3 uWellWorld;

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec2 vClipUv;
out float vWarpMetric;

vec3 mobiusTransform(vec3 rawPos, float tPhase, out float metricOut) {
  vec3 pos = rawPos;
  float zWeight = pos.z * 0.022;
  float angle = tPhase * zWeight * zWeight * sign(zWeight);
  float sa = sin(angle);
  float ca = cos(angle);

  mat2 m2 = mat2(ca, -sa, sa, ca);
  pos.xy = m2 * pos.xy;
  pos.z += sin(tPhase) * 1.4;
  pos = pos.xzy;

  float rad = 22.0;
  pos /= rad;

  // 1. Inverse Stereographic Projection: R³ -> Unit Hypersphere S³ ⊂ R⁴
  vec3 a = pos;
  vec2 pq = vec2(-1.0, 0.5) * (tPhase * 0.42);
  float ada = dot(a, a);
  vec4 b = vec4(2.0 * a, ada - 1.0) / (1.0 + ada);

  // 2. 4D Isoclinic Double Rotation across XY and ZW planes
  vec4 pq_cs = vec4(cos(pq), sin(pq)).xzyw;
  vec2 np1 = vec2(-1.0, 1.0);
  vec4 c = (b.xxyy * np1.yxyy * pq_cs + b.zzww * np1.yyxy * pq_cs.yxwz).xzyw;

  // 3. Forward Stereographic Back-Projection S³ -> R³ (safe pole denominator)
  float denom = max(0.32, 1.0 - c.w);
  metricOut = clamp(1.0 / denom, 0.5, 3.2);
  pos = c.xyz / denom;
  pos = pos.xzy;

  return pos * rad;
}

void main() {
  vUv = uv;
  float metric = 1.0;
  vec3 warped = mobiusTransform(position, uWarpPhase + uTime * 0.12, metric);

  // Tangent-space finite-difference normal re-derivation on the conformal manifold
  vec3 N = normalize(normal);
  vec3 upRef = abs(N.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 T = normalize(cross(upRef, N));
  vec3 B = normalize(cross(N, T));
  float eps = 0.08;
  float mDummy = 0.0;
  vec3 wt = mobiusTransform(position + T * eps, uWarpPhase + uTime * 0.12, mDummy);
  vec3 wb = mobiusTransform(position + B * eps, uWarpPhase + uTime * 0.12, mDummy);
  vec3 dNormal = normalize(cross(wt - warped, wb - warped));
  if (dot(dNormal, -N) < 0.0) dNormal = -dNormal;

  vec4 world = modelMatrix * vec4(warped, 1.0);

  // Subtle 3D Gravity Well local curvature pull on the surrounding manifold
  if (uWellStrength > 0.01) {
    vec3 toWell = uWellWorld - world.xyz;
    float dWell = length(toWell) + 0.5;
    world.xyz += normalize(toWell) * exp(-dWell * 0.12) * uWellStrength * 1.85;
  }

  vWorldPos = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * dNormal);
  vWarpMetric = metric;

  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const MOBIUS_ABYSS_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec2 vClipUv;
in float vWarpMetric;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uShatterMap;
uniform sampler2D uFluidVel;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uWellStrength;
uniform vec3 uWellWorld;
uniform float uFluidSignedMode;

${WORLD_COMMON_GLSL}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

void main() {
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec2 vel = decodeVel(texture(uFluidVel, screenUv).xy);
  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.06, 0.45, dye);

  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  if (dot(N, V) < 0.0) N = -N;

  float ndotv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(1.0 - ndotv, 2.8);

  // Seamless conformal UV tiling along the twisted hypersphere manifold
  vec2 ringUv = vec2(fract(vUv.x * 3.0), vUv.y * 4.0 - uTime * 0.03);
  vec2 distortedUv = fract(ringUv - vel * 0.014);
  float inkPlate = dot(texture(uShatterMap, distortedUv).rgb, vec3(0.299, 0.587, 0.114));

  // Fine architectural structural ribs & conformal geodesic meridians
  float ribLong = 1.0 - smoothstep(0.0, 1.35, abs(fract(vUv.y * 48.0) - 0.5) / max(fwidth(vUv.y * 48.0), 1e-4));
  float ribCirc = 1.0 - smoothstep(0.0, 1.4, abs(fract(vUv.x * 24.0) - 0.5) / max(fwidth(vUv.x * 24.0), 1e-4));
  float lattice = max(ribLong * 0.85, ribCirc * 0.32);

  // 3D Gravity Well shockwave halo around cursor target
  float wellDist = length(vWorldPos - uWellWorld);
  float wellGlow = exp(-wellDist * 0.22) * uWellStrength * (0.45 + 0.55 * sin(wellDist * 3.5 - uTime * 6.0));

  vec3 baseCol = vec3(0.022, 0.023, 0.030)
    + vec3(inkPlate * (0.22 + 0.18 * fresnel))
    + vec3(lattice * (0.14 + 0.36 * fresnel + 0.18 * vWarpMetric))
    + vec3(wellGlow * 0.72);

  vec3 xrayStream = vec3(0.032, 0.036, 0.048)
    + vec3(lattice * 0.65 + inkPlate * 0.45 + fresnel * 0.55);

  vec3 col = mix(baseCol, xrayStream, xray);
  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.015);

  fragColor = nonPremult(finalCol, 1.0);
}
`

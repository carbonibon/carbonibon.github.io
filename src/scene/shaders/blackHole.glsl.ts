import { WORLD_COMMON_GLSL } from './worldCommon.glsl'

export const BLACK_HOLE_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec2 vUv;
out vec2 vClipUv;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vUv = uv;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

export const BLACK_HOLE_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec2 vUv;
in vec2 vClipUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform vec3 uHoleCenter;
uniform sampler2D uFluidDye;
uniform sampler2D uFluidVel;
uniform float uTime;
uniform float uOpacity;
uniform vec2 uTilt;
uniform float uFluidSignedMode;
uniform int uMaxSteps;

${WORLD_COMMON_GLSL}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p *= 2.07;
    a *= 0.5;
  }
  return v;
}

vec3 toLocal(vec3 v) {
  v.yz = rot2(0.18 + uTilt.y * 0.24) * v.yz;
  v.xz = rot2(uTilt.x * 0.24) * v.xz;
  return v;
}

// 100% seamless Cartesian Keplerian accretion shear + relativistic Doppler beaming
float sampleDisk(vec3 pt, vec3 rayDir, float Rs) {
  float r = length(pt.xz);
  float innerR = Rs * 1.48;
  float outerR = Rs * 5.2;
  if (r < innerR || r > outerR) return 0.0;

  float radialNorm = (r - innerR) / (outerR - innerR);
  float innerEdge = smoothstep(0.0, 0.09, radialNorm);
  float outerEdge = smoothstep(1.0, 0.20, radialNorm);
  float envelope = innerEdge * outerEdge;

  float omega = 1.6 / pow(max(r / Rs, 1.1), 1.35);
  float cycle = 16.0;
  float t = uTime / cycle;
  float offA = (fract(t) - 0.5) * cycle;
  float offB = (fract(t + 0.5) - 0.5) * cycle;
  float wB = abs(2.0 * fract(t) - 1.0);

  vec2 pA = rot2(-omega * offA * 0.42 - radialNorm * 1.65) * pt.xz;
  vec2 pB = rot2(-omega * offB * 0.42 - radialNorm * 1.65) * pt.xz;

  float streakA = fbm(pA * 0.68 + vec2(radialNorm * 4.5, -uTime * 0.16));
  float streakB = fbm(pB * 0.68 + vec2(radialNorm * 4.5, -uTime * 0.16));
  float filaments = mix(streakA, streakB, wB);
  float fineShear = fbm(pA * 1.85 - vec2(radialNorm * 8.0, uTime * 0.25));
  float density = envelope * (0.24 + 0.92 * pow(filaments, 1.45) * (0.65 + 0.55 * fineShear));

  float beta = clamp(sqrt(Rs / (2.0 * max(r, Rs * 1.1))) * 0.86, 0.0, 0.64);
  vec3 tangent = normalize(vec3(-pt.z, 0.0, pt.x) + vec3(1e-5));
  float cosTheta = dot(tangent, -rayDir);
  float doppler = 1.0 / max(1.0 - beta * cosTheta, 0.38);
  float beaming = clamp(pow(doppler, 2.0), 0.28, 2.15);

  return density * beaming * (0.75 + (1.0 - radialNorm) * 0.65);
}

void main() {
  if (uOpacity <= 0.005) discard;

  float planeR = length(vUv - 0.5) * 2.0;
  float edgeFeather = smoothstep(1.0, 0.68, planeR);
  if (edgeFeather <= 0.002) discard;

  float Rs = 2.6;
  vec3 ro = toLocal(uCamPos - uHoleCenter);
  vec3 rd = normalize(toLocal(vWorldPos - uCamPos));

  vec3 pos = ro;
  vec3 dir = rd;
  float bDot = dot(pos, dir);
  if (bDot < 0.0) {
    float rStart = 18.5;
    float c = dot(pos, pos) - rStart * rStart;
    if (c > 0.0) {
      float disc = bDot * bDot - c;
      if (disc <= 0.0) discard;
      pos += dir * (-bDot - sqrt(disc));
    }
  }

  float accumLum = 0.0;
  float transmittance = 1.0;
  float minRadius = 100.0;
  bool absorbed = false;

  for (int i = 0; i < 88; i++) {
    if (i >= uMaxSteps) break;

    float r = length(pos);
    minRadius = min(minRadius, r);

    if (r < Rs * 0.99) {
      absorbed = true;
      break;
    }
    if (r > 26.0 && dot(pos, dir) > 0.0) {
      break;
    }

    vec3 L = cross(pos, dir);
    float h2 = dot(L, L);
    float r2 = max(r * r, 0.05);
    vec3 acc = -1.5 * Rs * 0.5 * h2 * pos / (r2 * r2 * r);

    float stepLen = clamp(r * 0.138, 0.12, 1.05);
    vec3 prevPos = pos;
    dir = normalize(dir + acc * stepLen);
    pos += dir * stepLen;

    if ((prevPos.y > 0.0 && pos.y <= 0.0) || (prevPos.y < 0.0 && pos.y >= 0.0)) {
      float frac = abs(prevPos.y) / max(abs(prevPos.y - pos.y), 1e-5);
      vec3 hitPt = mix(prevPos, pos, frac);
      float diskEmit = sampleDisk(hitPt, dir, Rs);
      if (diskEmit > 0.001) {
        accumLum += transmittance * diskEmit * 0.94;
        transmittance *= exp(-diskEmit * 0.44);
      }
    }
  }

  float escapeMask = absorbed ? 0.0 : 1.0;
  float photonRing = escapeMask * exp(-abs(minRadius - Rs * 1.18) * 5.0) * 1.72;
  float coronaGlow = escapeMask * exp(-max(minRadius - Rs, 0.0) * 0.85) * 0.46;

  // Live gravitational lensing of uFluidDye ink vortices around photon ring
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);
  vec2 radialOffset = vUv - 0.5;
  float bendStrength = escapeMask * exp(-max(minRadius - Rs * 1.06, 0.0) * 0.55) * 0.24;
  vec2 vel = decodeVel(texture(uFluidVel, screenUv).xy);
  vec2 lensedUv = clamp(screenUv + radialOffset * bendStrength - vel * 0.015, 0.005, 0.995);
  float lensedDye = texture(uFluidDye, lensedUv).r * escapeMask * smoothstep(0.06, 0.52, bendStrength * 3.2);

  float finalLum = accumLum + photonRing + coronaGlow + lensedDye * 0.65;
  vec3 finalCol = absorbed ? vec3(0.014, 0.015, 0.020) : vec3(finalLum);
  float alpha = clamp((absorbed ? 1.0 : smoothstep(0.012, 0.26, finalLum)) * edgeFeather * uOpacity, 0.0, 1.0);

  // Strictly non-premultiplied RGBA output (fixes v3 outline darkening)
  fragColor = nonPremult(finalCol, alpha);
}
`

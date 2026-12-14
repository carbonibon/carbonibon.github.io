export const BLACK_HOLE_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec2 vUv;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

export const BLACK_HOLE_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec2 vUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform vec3 uHoleCenter;
uniform float uTime;
uniform float uOpacity;
uniform vec2 uTilt;
uniform int uMaxSteps;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 41.3);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i + vec2(0.0, 0.0)), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * valueNoise(p);
    p *= 2.07;
    a *= 0.5;
  }
  return v;
}

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

vec3 toLocal(vec3 v) {
  v.yz = rot2(0.18 + uTilt.y * 0.24) * v.yz;
  v.xz = rot2(uTilt.x * 0.24) * v.xz;
  return v;
}

// 100% seamless Cartesian Keplerian shear (zero atan branch cut seam)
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

  float streakA = fbm(pA * 0.55 + vec2(radialNorm * 3.0, -uTime * 0.14));
  float streakB = fbm(pB * 0.55 + vec2(radialNorm * 3.0, -uTime * 0.14));
  float filaments = mix(streakA, streakB, wB);
  float rings = 0.58 + 0.42 * sin(radialNorm * 38.0 - filaments * 4.2 - uTime * 0.85);

  float density = envelope * (0.38 + 1.42 * pow(filaments, 1.3)) * rings;

  // Relativistic Doppler beaming
  float beta = clamp(sqrt(Rs / (2.0 * max(r, Rs * 1.1))) * 0.86, 0.0, 0.64);
  vec3 tangent = normalize(vec3(-pt.z, 0.0, pt.x) + vec3(1e-5));
  float cosTheta = dot(tangent, -rayDir);
  float doppler = 1.0 / max(1.0 - beta * cosTheta, 0.35);
  float beaming = clamp(pow(doppler, 2.3), 0.24, 2.85);

  return density * beaming * (1.0 + (1.0 - radialNorm) * 0.8);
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
      if (disc <= 0.0) {
        fragColor = vec4(0.0);
        return;
      }
      pos += dir * (-bDot - sqrt(disc));
    }
  }

  float accumLum = 0.0;
  float transmittance = 1.0;
  float minRadius = 100.0;
  bool absorbed = false;

  for (int i = 0; i < 96; i++) {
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

    // Smooth adaptive geodesic step; linear crossing interpolation below handles equatorial disk cleanly
    float stepLen = clamp(r * 0.135, 0.12, 1.05);

    vec3 prevPos = pos;
    dir = normalize(dir + acc * stepLen);
    pos += dir * stepLen;

    if ((prevPos.y > 0.0 && pos.y <= 0.0) || (prevPos.y < 0.0 && pos.y >= 0.0)) {
      float frac = abs(prevPos.y) / max(abs(prevPos.y - pos.y), 1e-5);
      vec3 hitPt = mix(prevPos, pos, frac);
      float diskEmit = sampleDisk(hitPt, dir, Rs);
      if (diskEmit > 0.001) {
        accumLum += transmittance * diskEmit * 0.92;
        transmittance *= exp(-diskEmit * 0.44);
      }
    }
  }

  // Strictly outside the pitch-black Event Horizon shadow (!absorbed):
  // Einstein photon ring + soft relativistic corona
  float escapeMask = absorbed ? 0.0 : 1.0;
  float photonRing = escapeMask * exp(-abs(minRadius - Rs * 1.18) * 5.0) * 1.68;
  float coronaGlow = escapeMask * exp(-max(minRadius - Rs, 0.0) * 0.85) * 0.44;

  float finalLum = accumLum + photonRing + coronaGlow;
  float alpha = clamp((absorbed ? 1.0 : smoothstep(0.015, 0.28, finalLum)) * edgeFeather * uOpacity, 0.0, 1.0);

  fragColor = vec4(vec3(finalLum) * uOpacity * edgeFeather, alpha);
}
`

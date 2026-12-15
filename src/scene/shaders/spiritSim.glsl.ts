export const SPIRIT_SIM_VERT = /* glsl */ `
precision highp float;

in vec3 position;
out vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

export const SPIRIT_INIT_FRAG = /* glsl */ `
precision highp float;

in vec2 vUv;

uniform sampler2D uTexForm0;

out vec4 fragColor;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec4 base = texture(uTexForm0, vUv);
  float life = 0.12 + hash12(vUv * 513.7 + base.w * 19.31) * 0.88;
  fragColor = vec4(base.xyz, life);
}
`

export const SPIRIT_SIM_FRAG = /* glsl */ `
precision highp float;

in vec2 vUv;

uniform sampler2D uTexPosition;
uniform sampler2D uTexForm0;
uniform sampler2D uTexForm1;
uniform sampler2D uTexForm2;
uniform sampler2D uTexForm3;
uniform float uDt;
uniform float uTime;
uniform float uScroll;
uniform vec3 uMouse3d;
uniform float uAttractStrength;
uniform float uShockwavePulse;
uniform vec2 uShockwaveOrigin;

out vec4 fragColor;

// -----------------------------------------------------------------------------
// Analytical 4D Simplex Noise Derivatives + 3-Octave Curl (edankwan/The-Spirit)
// -----------------------------------------------------------------------------
vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

float mod289(float x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

float permute(float x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float taylorInvSqrt(float r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec4 grad4(float j, vec4 ip) {
  const vec4 ones = vec4(1.0, 1.0, 1.0, -1.0);
  vec4 p;
  vec4 s;

  p.xyz = floor(fract(vec3(j) * ip.xyz) * 7.0) * ip.z - 1.0;
  p.w = 1.5 - dot(abs(p.xyz), ones.xyz);
  s = vec4(lessThan(p, vec4(0.0)));
  p.xyz = p.xyz + (s.xyz * 2.0 - 1.0) * s.www;

  return p;
}

#define F4 0.309016994374947451

vec4 simplexNoiseDerivatives(vec4 v) {
  const vec4 C = vec4(
    0.138196601125011,
    0.276393202250021,
    0.414589803375032,
    -0.447213595499958
  );

  vec4 i = floor(v + dot(v, vec4(F4)));
  vec4 x0 = v - i + dot(i, C.xxxx);

  vec4 i0;
  vec3 isX = step(x0.yzw, x0.xxx);
  vec3 isYZ = step(x0.zww, x0.yyz);
  i0.x = isX.x + isX.y + isX.z;
  i0.yzw = 1.0 - isX;
  i0.y += isYZ.x + isYZ.y;
  i0.zw += 1.0 - isYZ.xy;
  i0.z += isYZ.z;
  i0.w += 1.0 - isYZ.z;

  vec4 i3 = clamp(i0, 0.0, 1.0);
  vec4 i2 = clamp(i0 - 1.0, 0.0, 1.0);
  vec4 i1 = clamp(i0 - 2.0, 0.0, 1.0);

  vec4 x1 = x0 - i1 + C.xxxx;
  vec4 x2 = x0 - i2 + C.yyyy;
  vec4 x3 = x0 - i3 + C.zzzz;
  vec4 x4 = x0 + C.wwww;

  i = mod289(i);
  float j0 = permute(permute(permute(permute(i.w) + i.z) + i.y) + i.x);
  vec4 j1 = permute(permute(permute(permute(
    i.w + vec4(i1.w, i2.w, i3.w, 1.0))
    + i.z + vec4(i1.z, i2.z, i3.z, 1.0))
    + i.y + vec4(i1.y, i2.y, i3.y, 1.0))
    + i.x + vec4(i1.x, i2.x, i3.x, 1.0));

  vec4 ip = vec4(1.0 / 294.0, 1.0 / 49.0, 1.0 / 7.0, 0.0);

  vec4 p0 = grad4(j0, ip);
  vec4 p1 = grad4(j1.x, ip);
  vec4 p2 = grad4(j1.y, ip);
  vec4 p3 = grad4(j1.z, ip);
  vec4 p4 = grad4(j1.w, ip);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  p4 *= taylorInvSqrt(dot(p4, p4));

  vec3 values0 = vec3(dot(p0, x0), dot(p1, x1), dot(p2, x2));
  vec2 values1 = vec2(dot(p3, x3), dot(p4, x4));

  vec3 m0 = max(0.5 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2)), 0.0);
  vec2 m1 = max(0.5 - vec2(dot(x3, x3), dot(x4, x4)), 0.0);

  vec3 temp0 = -6.0 * m0 * m0 * values0;
  vec2 temp1 = -6.0 * m1 * m1 * values1;

  vec3 mmm0 = m0 * m0 * m0;
  vec2 mmm1 = m1 * m1 * m1;

  float dx = temp0[0] * x0.x + temp0[1] * x1.x + temp0[2] * x2.x + temp1[0] * x3.x + temp1[1] * x4.x
           + mmm0[0] * p0.x + mmm0[1] * p1.x + mmm0[2] * p2.x + mmm1[0] * p3.x + mmm1[1] * p4.x;
  float dy = temp0[0] * x0.y + temp0[1] * x1.y + temp0[2] * x2.y + temp1[0] * x3.y + temp1[1] * x4.y
           + mmm0[0] * p0.y + mmm0[1] * p1.y + mmm0[2] * p2.y + mmm1[0] * p3.y + mmm1[1] * p4.y;
  float dz = temp0[0] * x0.z + temp0[1] * x1.z + temp0[2] * x2.z + temp1[0] * x3.z + temp1[1] * x4.z
           + mmm0[0] * p0.z + mmm0[1] * p1.z + mmm0[2] * p2.z + mmm1[0] * p3.z + mmm1[1] * p4.z;
  float dw = temp0[0] * x0.w + temp0[1] * x1.w + temp0[2] * x2.w + temp1[0] * x3.w + temp1[1] * x4.w
           + mmm0[0] * p0.w + mmm0[1] * p1.w + mmm0[2] * p2.w + mmm1[0] * p3.w + mmm1[1] * p4.w;

  return vec4(dx, dy, dz, dw) * 49.0;
}

vec3 curl(in vec3 p, in float noiseTime, in float persistence) {
  vec4 xNoisePotentialDerivatives = vec4(0.0);
  vec4 yNoisePotentialDerivatives = vec4(0.0);
  vec4 zNoisePotentialDerivatives = vec4(0.0);

  float twoPowI = 1.0;
  float persPowI = 1.0;

  for (int i = 0; i < 3; ++i) {
    float scale = 0.5 * twoPowI * persPowI;

    xNoisePotentialDerivatives += simplexNoiseDerivatives(vec4(p * twoPowI, noiseTime)) * scale;
    yNoisePotentialDerivatives += simplexNoiseDerivatives(vec4((p + vec3(123.4, 129845.6, -1239.1)) * twoPowI, noiseTime)) * scale;
    zNoisePotentialDerivatives += simplexNoiseDerivatives(vec4((p + vec3(-9519.0, 9051.0, -123.0)) * twoPowI, noiseTime)) * scale;

    twoPowI *= 2.0;
    persPowI *= persistence;
  }

  return vec3(
    zNoisePotentialDerivatives[1] - yNoisePotentialDerivatives[2],
    xNoisePotentialDerivatives[2] - zNoisePotentialDerivatives[0],
    yNoisePotentialDerivatives[0] - xNoisePotentialDerivatives[1]
  );
}

mat2 rot2(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec4 posInfo = texture(uTexPosition, vUv);
  vec3 pos = posInfo.xyz;

  // Scroll-keyframed morph transitions across the 4 procedural sculptural forms
  float t01 = smoothstep(0.21, 0.30, uScroll);
  float t12 = smoothstep(0.45, 0.53, uScroll);
  float t23 = smoothstep(0.74, 0.83, uScroll);

  float w1 = t01 * (1.0 - t12);
  float w2 = t12 * (1.0 - t23);
  float w3 = t23;

  vec4 f0 = texture(uTexForm0, vUv);
  vec4 f1 = texture(uTexForm1, vUv);
  vec4 f2 = texture(uTexForm2, vUv);
  vec4 f3 = texture(uTexForm3, vUv);

  // Subtle continuous kinetic motion baked into each form's sculptural target
  vec3 p0 = f0.xyz;
  p0.xz = rot2(uTime * 0.16) * p0.xz;
  p0.y += sin(uTime * 0.72 + f0.w * 6.28318) * 0.045;

  vec3 p1 = f1.xyz;
  p1.y += sin(uTime * 0.52 + p1.z * 0.55) * 0.04;

  vec3 p2 = f2.xyz;
  p2.xz = rot2(uTime * 0.05) * p2.xz;

  // Form 3: 13-deg tilted Gargantua accretion disk + tight Einstein gravitational lensing halo
  vec3 horizonCenter = vec3(0.0, 2.65, 0.0);
  vec3 rel3 = f3.xyz - horizonCenter;
  vec3 spinAxis = normalize(vec3(0.070, 0.974, 0.215));
  float r3 = max(length(rel3), 2.15);
  float isLensingArch = 1.0 - step(0.5, f3.w);
  vec3 orbitAxis = normalize(mix(spinAxis, vec3(0.0, 0.0, 1.0), isLensingArch));
  float spinPhase = (uTime * (0.62 + uAttractStrength * 0.52)) / pow(max(r3 * 0.44, 0.6), 0.78);
  float cosA = cos(spinPhase);
  float sinA = sin(spinPhase);
  vec3 p3 = horizonCenter + rel3 * cosA + cross(orbitAxis, rel3) * sinA + orbitAxis * dot(orbitAxis, rel3) * (1.0 - cosA);

  vec3 targetPos = mix(p0, p1, t01);
  targetPos = mix(targetPos, p2, t12);
  targetPos = mix(targetPos, p3, t23);

  float morphFlux =
    4.0 * t01 * (1.0 - t01) +
    4.0 * t12 * (1.0 - t12) +
    4.0 * t23 * (1.0 - t23);

  float dt = clamp(uDt, 0.001, 0.05);
  float stepScale = dt * 60.0;

  float seed = hash12(vUv * 419.3 + vec2(f0.w, f1.w) * 17.13);
  float dieSpeed = (0.0034 + morphFlux * 0.0042 + seed * 0.0018) * stepScale;
  float life = posInfo.w - dieSpeed;

  // Guard against uninitialized / NaN state or completed lifecycle
  bool invalid = !(pos.x == pos.x) || !(pos.y == pos.y) || !(pos.z == pos.z);
  if (life <= 0.0 || invalid) {
    vec3 jitter = vec3(
      hash12(vUv * 73.1 + uTime * 0.13) - 0.5,
      hash12(vUv * 191.7 + uTime * 0.17) - 0.5,
      hash12(vUv * 313.9 + uTime * 0.23) - 0.5
    ) * 0.028;
    pos = targetPos + jitter;
    life = 0.55 + fract(f0.w * 21.4131 + seed * 13.7 + uTime * 0.29) * 0.45;
  } else {
    // 3D pointer distance (evaluated early so cursor dynamically energizes local curl filaments)
    float sculptWeight = 1.0 - w2 * 0.85;
    vec3 toMouse = uMouse3d - pos;
    float mouseDist = length(toMouse);
    float hoverFalloff = exp(-mouseDist * mouseDist * 0.24) * sculptWeight;
    float cursorCurlBoost = hoverFalloff * (1.0 + uAttractStrength * 1.4);

    // Frame-rate-invariant exponential spring attraction (tight sculptural cohesion in Forms 0/1/3)
    float springRate = mix(8.4, 11.4, w1) + morphFlux * 4.2 + w3 * 1.4;
    springRate *= mix(1.0, 0.42, clamp(cursorCurlBoost * 0.85, 0.0, 0.75));
    float springAlpha = 1.0 - exp(-springRate * dt);
    pos += (targetPos - pos) * springAlpha;

    // 4D analytical curl-noise: taut laminar flow at rest, blooming into silk filaments on interaction/morph
    float curlFreq = mix(0.42, 0.26, w2);
    float baseCurl = mix(0.0086, 0.0054, w1);
    baseCurl = mix(baseCurl, 0.0072, w3);
    float curlAmp = (baseCurl + morphFlux * 0.022 + cursorCurlBoost * 0.018 + (1.0 - life) * 0.0065) * stepScale;
    vec3 curlVel = curl(pos * curlFreq, uTime * 0.28, 0.14 + (1.0 - life) * 0.14);
    // Keep accretion disk razor-thin vertically while preserving rich in-plane relativistic curl turbulence
    vec3 curlAniso = mix(vec3(1.0), vec3(1.0, 0.24, 1.0), w3 * (1.0 - isLensingArch));
    pos += (curlVel * curlAniso) * curlAmp;

    // Relativistic orbital tangential swirl in Movement IV (Form 3)
    if (w3 > 0.01) {
      vec3 relH = pos - horizonCenter;
      float rH = max(length(relH), 0.35);
      vec3 tangRaw = cross(orbitAxis, relH);
      float tangLen = length(tangRaw);
      vec3 tang = tangLen > 0.001 ? tangRaw / tangLen : vec3(1.0, 0.0, 0.0);
      float spinBoost = 1.0 + uAttractStrength * 1.95;
      float keplerVel = (0.092 / pow(max(rH * 0.46, 0.55), 0.85)) * spinBoost * w3 * stepScale;
      pos += tang * keplerVel;
    }

    // 3D pointer sculpting & hold-to-attract vortex
    vec3 mouseDir = toMouse / max(mouseDist, 0.001);
    vec3 wakeSwirl = cross(vec3(0.0, 1.0, 0.0), mouseDir);
    pos += (-mouseDir * 0.036 + wakeSwirl * 0.034) * hoverFalloff * (1.0 - uAttractStrength * 0.85) * stepScale;

    if (uAttractStrength > 0.001) {
      float attractFalloff = exp(-mouseDist * mouseDist * 0.06) * uAttractStrength * sculptWeight;
      float standoff = smoothstep(0.42, 1.35, mouseDist);
      vec3 attractPull = mouseDir * (0.115 * standoff - 0.04 * (1.0 - standoff)) + wakeSwirl * 0.098;
      pos += attractPull * attractFalloff * (1.0 - w3 * 0.65) * stepScale;
    }

    // Click / tap expanding radial shockwave ripple
    if (uShockwavePulse > 0.002) {
      vec3 waveCenter = vec3(uShockwaveOrigin.x, 2.35, uShockwaveOrigin.y);
      vec3 fromWave = pos - waveCenter;
      float waveDist = length(fromWave);
      float waveFront = (1.4 - min(uShockwavePulse, 1.4)) * 7.8;
      float waveBand = exp(-pow(waveDist - waveFront, 2.0) * 0.55) * uShockwavePulse;
      vec3 waveDir = fromWave / max(waveDist, 0.001);
      pos += (waveDir * 0.14 + vec3(0.0, 0.048, 0.0)) * waveBand * stepScale;
    }
  }

  // Keep central gallery stage (r >= 12.2) & upper header completely clear during Movement III (Artifacts)
  if (w2 > 0.01) {
    float rXZ = length(pos.xz);
    if (rXZ < 12.2) {
      vec2 radialXZ = rXZ > 0.001 ? pos.xz / rXZ : vec2(1.0, 0.0);
      pos.xz = radialXZ * mix(rXZ, 12.5, w2 * 0.68);
    }
    if (pos.y > 2.90) {
      pos.y = mix(pos.y, 2.65, w2 * 0.65);
    }
  }

  // Keep Schwarzschild event horizon silhouette (r < 2.08) razor-crisp & dark
  if (w3 > 0.01) {
    vec3 relE = pos - horizonCenter;
    float dE = length(relE);
    if (dE < 2.13) {
      vec3 dirE = dE > 0.001 ? relE / dE : vec3(1.0, 0.0, 0.0);
      pos = horizonCenter + dirE * mix(dE, 2.15, w3);
    }
  }

  // Guarantee clean clearance above the wet mirror floor at y = 0
  pos.y = max(pos.y, 0.16);
  pos = clamp(pos, vec3(-20.0, 0.16, -20.0), vec3(20.0, 14.0, 20.0));

  fragColor = vec4(pos, life);
}
`

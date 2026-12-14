export const FULLSCREEN_TRIANGLE_VERT = /* glsl */ `precision highp float;

in vec3 position;
out vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

const MATH_COMMON = /* glsl */ `
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// Fast divergence-free 3D curl noise built from smooth trigonometric octaves
vec3 curlField(vec3 p, float t) {
  vec3 q = p * 0.72 + vec3(0.0, t * 0.18, -t * 0.13);
  vec3 a = vec3(
    sin(q.y * 1.7 + cos(q.z * 1.9 + t * 0.35)),
    sin(q.z * 1.7 + cos(q.x * 1.9 - t * 0.31)),
    sin(q.x * 1.7 + cos(q.y * 1.9 + t * 0.27))
  );
  vec3 q2 = p * 1.45 - vec3(t * 0.21, 0.0, t * 0.17);
  vec3 b = vec3(
    cos(q2.z * 1.3 - sin(q2.y * 1.6)),
    cos(q2.x * 1.3 - sin(q2.z * 1.6)),
    cos(q2.y * 1.3 - sin(q2.x * 1.6))
  );
  return a * 0.65 + b * 0.35;
}

// Real ODE vector fields rescaled smoothly into [-3.0, 3.0]^3 world coordinates
vec3 evaluateAttractor(vec3 p, int mode) {
  if (mode == 0) {
    // Lorenz Attractor: sigma=10, rho=28, beta=8/3 scaled cleanly around the singularity
    vec3 l = p * 9.5 + vec3(0.0, 0.0, 24.5);
    vec3 d = vec3(
      10.0 * (l.y - l.x),
      l.x * (28.0 - l.z) - l.y,
      l.x * l.y - 2.6666667 * l.z
    );
    return d * 0.042;
  }
  if (mode == 1) {
    // Thomas Cyclically Symmetric Attractor: b = 0.208186
    vec3 q = p * 1.55;
    float b = 0.208186;
    vec3 d = vec3(
      sin(q.y) - b * q.x,
      sin(q.z) - b * q.y,
      sin(q.x) - b * q.z
    );
    return d * 1.55;
  }
  if (mode == 2) {
    // Aizawa Toroidal Vortex Attractor
    vec3 q = p * 0.64;
    float a = 0.95;
    float b = 0.7;
    float c = 0.6;
    float dd = 3.5;
    float e = 0.25;
    float f = 0.1;
    vec3 d = vec3(
      (q.z - b) * q.x - dd * q.y,
      dd * q.x + (q.z - b) * q.y,
      c + a * q.z - (q.z * q.z * q.z) / 3.0 - (q.x * q.x + q.y * q.y) * (1.0 + e * q.z) + f * q.z * q.x * q.x * q.x
    );
    return d * 1.25;
  }
  // Mode 3: Relativistic Orbital Gravity Well + Kerr Frame-Drag
  float r2 = dot(p, p) + 0.55;
  vec3 pull = -p * (2.6 / (r2 * sqrt(r2)));
  vec3 swirl = normalize(cross(vec3(0.12, 1.0, 0.08), p) + vec3(1e-4)) * (2.2 / (0.6 + length(p)));
  vec3 flatten = vec3(0.0, -p.y * 0.55, 0.0);
  return pull + swirl + flatten;
}
`

export const GPGPU_VELOCITY_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uPosTex;
uniform sampler2D uVelTex;
uniform sampler2D uSeedTex;
uniform float uTime;
uniform float uDt;
uniform int uAttractor;
uniform float uTurbulence;
uniform float uScrollVel;
uniform float uScroll;
uniform vec3 uPointerWorld;
uniform float uPointerActive;
uniform float uPointerPressed;

${MATH_COMMON}

void main() {
  vec4 posData = texture(uPosTex, vUv);
  vec4 velData = texture(uVelTex, vUv);
  vec3 pos = posData.xyz;
  vec3 vel = velData.xyz;
  float life = posData.w;

  // Reset impulse when particle respawns
  if (life <= 0.02) {
    vec4 seed = texture(uSeedTex, vUv);
    vec3 initV = evaluateAttractor(seed.xyz, uAttractor) * 0.35;
    fragColor = vec4(initV, length(initV));
    return;
  }

  vec3 fieldForce = evaluateAttractor(pos, uAttractor);
  vec3 curl = curlField(pos, uTime) * (0.35 + uTurbulence * 1.85 + uScrollVel * 0.95);

  // Tight museum-grade containment so strange attractor orbits stay framed around the Obsidian Core
  float dist = length(pos);
  vec3 homePull = -pos * smoothstep(2.15, 3.85, dist) * 2.4;
  // Soft inner repulsion so shards skim cleanly outside the obsidian event horizon
  float coreR = mix(1.12, 0.78, smoothstep(0.55, 0.82, uScroll));
  vec3 coreRepel = normalize(pos + vec3(1e-4)) * smoothstep(coreR, coreR * 0.45, dist) * 3.8;

  // Interactive cursor/touch gravitational lensing well
  vec3 pointerForce = vec3(0.0);
  if (uPointerActive > 0.01) {
    vec3 toPtr = uPointerWorld - pos;
    float pDist = length(toPtr);
    float falloff = exp(-pDist * pDist * 0.24) * uPointerActive;
    vec3 tangent = cross(vec3(0.0, 0.0, 1.0), toPtr / max(pDist, 0.05));
    float strength = mix(2.2, 5.2, uPointerPressed);
    pointerForce = (toPtr / max(pDist, 0.18)) * falloff * strength + tangent * falloff * (strength * 0.9);
  }

  vec3 targetVel = fieldForce + curl + homePull + coreRepel + pointerForce;
  float damping = mix(0.88, 0.94, uTurbulence);
  vel = mix(vel * damping, targetVel, clamp(uDt * 4.2, 0.02, 0.45));

  float speed = length(vel);
  float maxSpeed = 5.4;
  if (speed > maxSpeed) {
    vel = (vel / speed) * maxSpeed;
    speed = maxSpeed;
  }

  fragColor = vec4(vel, speed);
}
`

export const GPGPU_POSITION_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uPosTex;
uniform sampler2D uVelTex;
uniform sampler2D uSeedTex;
uniform float uTime;
uniform float uDt;
uniform float uScrollVel;

void main() {
  vec4 posData = texture(uPosTex, vUv);
  vec4 velData = texture(uVelTex, vUv);
  vec4 seedData = texture(uSeedTex, vUv);

  vec3 pos = posData.xyz;
  float life = posData.w;

  // Smooth advection
  float timeScale = 0.62 + min(uScrollVel * 0.55, 0.85);
  pos += velData.xyz * (uDt * timeScale);

  // Continuous lifecycle decay with deterministic re-seeding
  life -= uDt * (0.045 + seedData.w * 0.055);
  float r = length(pos);

  if (life <= 0.0 || r > 6.4 || any(isnan(pos)) || any(isinf(pos))) {
    float ang = uTime * 0.35 + seedData.w * 6.2831853;
    mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
    vec3 fresh = seedData.xyz;
    fresh.xz = rot * fresh.xz;
    pos = fresh;
    life = 0.72 + fract(seedData.w * 7.13 + uTime * 0.11) * 0.28;
  }

  fragColor = vec4(pos, life);
}
`

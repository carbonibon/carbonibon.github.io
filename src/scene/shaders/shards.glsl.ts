export const SHARDS_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in vec2 aSimUv;
in vec4 aRand;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D uPosTex;
uniform sampler2D uVelTex;
uniform float uUseFbo;
uniform float uTime;
uniform int uAttractor;
uniform float uScroll;
uniform float uTurbulence;
uniform vec3 uPointerWorld;
uniform float uPointerActive;
uniform float uPointerPressed;

out float vEnergy;
out float vLife;
out float vRim;
out float vDepth;
out float vRand;

// Analytical fallback trajectory for GPUs without HalfFloat FBO render-target support
void evaluateAnalytical(vec4 rand, float t, out vec3 outPos, out vec3 outVel) {
  float phase = rand.x * 6.2831853 + t * (0.28 + rand.y * 0.22);
  float shell = 1.28 + rand.z * 2.15;
  if (uAttractor == 0) {
    // Twin Lorenz-inspired butterfly ribbons
    float side = rand.w > 0.5 ? 1.0 : -1.0;
    float cx = side * 1.12;
    float a = phase;
    outPos = vec3(
      cx + cos(a) * shell * 0.56,
      sin(a * 1.5 + rand.w * 3.1) * shell * 0.62,
      sin(a) * shell * 0.58 + side * cos(a * 0.5) * 0.4
    );
    outVel = vec3(-sin(a), cos(a * 1.5) * 1.2, cos(a));
  } else if (uAttractor == 1) {
    // Thomas-inspired interlocking trigonometric braids
    outPos = vec3(
      sin(phase) + cos(phase * 0.5 + rand.z * 4.0),
      sin(phase * 1.2 + 2.094) + cos(phase * 0.6),
      sin(phase * 0.8 + 4.188) + cos(phase * 0.7)
    ) * (0.85 + rand.z * 0.75);
    outVel = vec3(cos(phase), cos(phase * 1.2 + 2.094), cos(phase * 0.8 + 4.188));
  } else if (uAttractor == 2) {
    // Aizawa toroidal shell
    float u = phase;
    float v = rand.w * 6.2831853 + t * 0.45;
    float R = 1.65;
    float r = 0.62 + rand.z * 0.35;
    outPos = vec3(
      (R + r * cos(v)) * cos(u),
      r * sin(v) * 1.35,
      (R + r * cos(v)) * sin(u)
    );
    outVel = vec3(-sin(u), cos(v), cos(u));
  } else {
    // Orbital gravitational accretion spiral
    float r = 1.25 + rand.z * 2.4;
    float a = phase * (1.8 / sqrt(r));
    outPos = vec3(cos(a) * r, (rand.w - 0.5) * 0.45 * sin(a * 2.0), sin(a) * r);
    outVel = vec3(-sin(a), 0.15 * cos(a * 2.0), cos(a));
  }

  // Curl perturbation & interactive pointer pull in analytical fallback
  outPos += vec3(
    sin(outPos.y * 1.4 + t * 0.8),
    cos(outPos.z * 1.4 - t * 0.7),
    sin(outPos.x * 1.4 + t * 0.6)
  ) * (0.12 + uTurbulence * 0.32);

  if (uPointerActive > 0.01) {
    vec3 toP = uPointerWorld - outPos;
    float d = length(toP);
    float pull = exp(-d * d * 0.25) * uPointerActive * mix(0.45, 1.0, uPointerPressed);
    outPos += toP * pull * 0.45;
  }
}

void main() {
  vec3 simPos;
  vec3 simVel;
  float life;

  if (uUseFbo > 0.5) {
    vec4 posData = texture(uPosTex, aSimUv);
    vec4 velData = texture(uVelTex, aSimUv);
    simPos = posData.xyz;
    simVel = velData.xyz;
    life = posData.w;
  } else {
    evaluateAnalytical(aRand, uTime, simPos, simVel);
    life = 0.55 + 0.45 * sin(uTime * 0.6 + aRand.x * 6.2831);
  }

  // Scroll-act spatial offset so shards sweep harmoniously around typography
  float actShiftX = mix(0.0, 0.58, smoothstep(0.36, 0.52, uScroll)) * (1.0 - smoothstep(0.62, 0.74, uScroll));
  simPos.x += actShiftX;

  // Orthonormal velocity-aligned frame for each 3D octahedral carbon blade
  float speed = length(simVel);
  vec3 forward = speed > 0.001 ? simVel / speed : vec3(0.0, 1.0, 0.0);
  vec3 upRef = abs(forward.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 right = normalize(cross(upRef, forward));
  vec3 up = cross(forward, right);

  float lifeEnv = smoothstep(0.0, 0.16, life) * smoothstep(1.0, 0.82, life);
  // Razor-fine silver carbon needles so dense chaotic trajectories reveal intricate structure without blinding whiteout
  float baseScale = (0.0044 + aRand.y * 0.0068) * (0.48 + 0.52 * lifeEnv);
  float stretch = 1.55 + min(speed * 0.88, 3.1);

  vec3 localP = vec3(position.x * baseScale, position.y * baseScale * stretch, position.z * baseScale);
  vec3 worldOffset = right * localP.x + forward * localP.y + up * localP.z;
  vec3 worldPos = simPos + worldOffset;

  vec3 worldNormal = normalize(right * normal.x + forward * normal.y + up * normal.z);
  vec4 mvPos = modelViewMatrix * vec4(worldPos, 1.0);
  vec3 viewDir = normalize(-mvPos.xyz);
  vec3 viewNormal = normalize(mat3(modelViewMatrix) * worldNormal);

  vEnergy = clamp(speed * 0.30, 0.0, 1.0);
  vLife = lifeEnv;
  vRim = pow(1.0 - abs(dot(viewNormal, viewDir)), 1.5);
  vDepth = clamp((-mvPos.z - 2.2) / 8.5, 0.0, 1.0);
  vRand = aRand.w;

  gl_Position = projectionMatrix * mvPos;
}
`

export const SHARDS_FRAG = /* glsl */ `precision highp float;

in float vEnergy;
in float vLife;
in float vRim;
in float vDepth;
in float vRand;

out vec4 fragColor;

uniform float uImpact;
uniform int uInkMode;

void main() {
  // Fine silver-graphite volumetric accumulation (prevents additive white-out over typography & SDF core)
  float lum = mix(0.18, 0.62, vEnergy * 0.62 + vRim * 0.48);
  lum *= mix(1.0, 0.22, vDepth);

  float spark = smoothstep(0.76, 0.99, vEnergy + vRand * 0.16);
  lum = mix(lum, 0.92, spark * 0.45);

  if (uInkMode == 1) {
    // Crisp high-definition Manga filaments with controlled ink density
    lum = mix(0.16, 0.56, smoothstep(0.18, 0.65, lum));
  } else if (uInkMode == 2) {
    // Architectural X-ray silver thread glow
    lum = mix(0.22, 0.68, vRim);
  }

  float alpha = clamp(vLife * (0.075 + 0.155 * (1.0 - vDepth)), 0.0, 0.28);
  if (alpha < 0.01) discard;

  vec3 col = vec3(lum) * (1.0 + uImpact * 0.24);
  fragColor = vec4(col, alpha);
}
`

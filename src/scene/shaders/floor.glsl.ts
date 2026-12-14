export const FLOOR_VERT = /* glsl */ `precision highp float;

in vec3 position;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

export const FLOOR_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
out vec4 fragColor;

uniform vec3 uCamPos;
uniform float uTime;
uniform float uScroll;
uniform vec2 uPointer;

float waveHeight(vec2 p, float t) {
  float w = 0.0;
  w += sin(p.x * 1.15 + t * 0.55) * cos(p.y * 0.85 - t * 0.42) * 0.35;
  w += sin((p.x + p.y) * 2.1 - t * 0.85) * 0.18;
  w += cos((p.x * 0.7 - p.y * 1.6) * 2.8 + t * 0.65) * 0.10;
  return w;
}

void main() {
  vec3 wp = vWorldPos;
  vec3 toCam = uCamPos - wp;
  float camDist = length(toCam);
  vec3 V = toCam / max(camDist, 1e-4);

  // Micro-rippled dark obsidian liquid normal
  float eps = 0.14;
  float hC = waveHeight(wp.xz, uTime);
  float hX = waveHeight(wp.xz + vec2(eps, 0.0), uTime);
  float hZ = waveHeight(wp.xz + vec2(0.0, eps), uTime);
  float rippleStrength = mix(0.032, 0.018, smoothstep(0.65, 0.95, uScroll));
  vec3 N = normalize(vec3((hC - hX) * rippleStrength / eps, 1.0, (hC - hZ) * rippleStrength / eps));

  vec3 R = reflect(-V, N);
  float fresnel = 0.025 + 0.975 * pow(1.0 - max(dot(N, V), 0.0), 4.2);

  float reflLum = 0.0;

  // Act I: White mist chasm reflection down the canyon corridor (z > 6)
  float canyonMask = smoothstep(-2.0, 14.0, wp.z);
  float chasmCorridor = exp(-pow(wp.x + R.x * 6.5, 2.0) * 0.09);
  float chasmGlow = exp(-max(0.0, 44.0 - wp.z) * 0.028) * 0.48 + 0.35;
  reflLum += canyonMask * chasmCorridor * chasmGlow * (0.45 + 0.55 * smoothstep(0.0, 0.35, R.y));

  // Act II: Rhythmic luminous rib-portal reflections along tunnel (-22 < z < 11)
  float tunnelMask = smoothstep(13.0, 7.0, wp.z) * smoothstep(-24.0, -18.0, wp.z);
  float ribCycle = pow(max(0.0, cos((wp.z + R.z * 2.2) * 2.513)), 18.0);
  float tunnelCenter = exp(-pow(wp.x, 2.0) * 0.14);
  reflLum += tunnelMask * ribCycle * tunnelCenter * 1.15;

  // Act III: Subtle pools beneath the 3 Cathedral Artifact Monoliths
  float p0 = exp(-dot(wp.xz - vec2(-3.2, -29.5), wp.xz - vec2(-3.2, -29.5)) * 0.09);
  float p1 = exp(-dot(wp.xz - vec2(3.2, -40.0), wp.xz - vec2(3.2, -40.0)) * 0.09);
  float p2 = exp(-dot(wp.xz - vec2(-3.0, -50.5), wp.xz - vec2(-3.0, -50.5)) * 0.09);
  reflLum += (p0 + p1 + p2) * 0.42;

  // Act IV: Relativistic Black Hole horizon & accretion arc reflection across dark water
  float bhMask = smoothstep(-48.0, -64.0, wp.z);
  float bhRayX = wp.x + R.x * max(0.0, (-96.0 - wp.z) / min(R.z, -0.15));
  float bhCoreShadow = smoothstep(1.2, 3.8, abs(bhRayX));
  float bhRimBand = exp(-pow(abs(bhRayX) - 3.6, 2.0) * 0.16) + exp(-pow(bhRayX, 2.0) * 0.025) * 0.45;
  float horizonGlint = pow(max(0.0, -R.z), 4.0) * smoothstep(0.0, 0.45, R.y + 0.08);
  reflLum += bhMask * bhRimBand * bhCoreShadow * horizonGlint * 1.35 * (0.85 + 0.25 * abs(uPointer.x));

  // Subtle floor specular sheen from monolith canyon fog + distance fade
  float fogFade = exp(-camDist * 0.0175);
  float lum = mix(0.010, reflLum, fresnel) * fogFade;

  fragColor = vec4(vec3(lum), 1.0);
}
`

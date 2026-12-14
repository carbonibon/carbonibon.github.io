export const ARCH_INSTANCED_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in mat4 instanceMatrix;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec3 vWorldNormal;

void main() {
  mat4 worldMat = modelMatrix * instanceMatrix;
  vec4 worldPos = worldMat * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  vWorldNormal = normalize(mat3(worldMat) * normal);
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`

export const ARCH_CONCRETE_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec3 vWorldNormal;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform float uTime;
uniform float uIsTunnel;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float concreteFbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * vNoise(p);
    p *= 2.13;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  float camDist = length(uCamPos - vWorldPos);

  // Smooth continuous triplanar brutalist concrete seams + fine architectural formwork grain
  vec2 triUv = abs(N.x) > 0.5 ? vWorldPos.zy : (abs(N.y) > 0.5 ? vWorldPos.xz : vWorldPos.xy);
  float smoothGrain = (concreteFbm(triUv * 1.4) - 0.5) * 0.065;
  float seamY = smoothstep(0.032, 0.0, abs(fract(vWorldPos.y * 0.25) - 0.5) - 0.484);
  float seamZ = smoothstep(0.032, 0.0, abs(fract(vWorldPos.z * 0.20) - 0.5) - 0.484);
  float fluting = sin(triUv.x * 3.8) * 0.012;
  float panelBreak = mix(0.76, 1.0, 1.0 - max(seamY, seamZ) * 0.65);

  // High-contrast chiaroscuro overhead & canyon-throat backlighting
  vec3 chasmDir = normalize(vec3(-vWorldPos.x * 0.2, 0.88, -0.32));
  float keyDiff = max(dot(N, chasmDir), 0.0);
  float topLight = max(N.y, 0.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);
  float innerFacing = max(dot(N.xz, normalize(vec2(-vWorldPos.x, 0.01))), 0.0);

  float baseLum = 0.014;
  baseLum += keyDiff * 0.13;
  baseLum += topLight * 0.08;
  baseLum += fresnel * (0.26 + innerFacing * 0.42);
  baseLum += fluting;
  baseLum = baseLum * panelBreak + smoothGrain * 0.45;

  if (uIsTunnel > 0.5) {
    float slitProximity = pow(max(0.0, cos(vWorldPos.z * 2.51327)), 14.0);
    baseLum += slitProximity * (0.22 + innerFacing * 0.50);
  }

  // Eerie white mist haze at the Act I canyon throat fading into abyssal black foreground
  float mistCenter = exp(-pow(vWorldPos.x * 0.08, 2.0)) * exp(-pow((vWorldPos.z - 8.5) * 0.06, 2.0));
  float heightMist = exp(-max(0.0, vWorldPos.y + 3.0) * 0.06);
  float fogAmount = clamp((1.0 - exp(-camDist * 0.021)) * 0.88, 0.0, 0.94);

  vec3 mistCol = vec3(mix(0.014, 0.78, mistCenter * heightMist * (1.0 - uIsTunnel)));
  if (uIsTunnel > 0.5) {
    mistCol = vec3(0.014);
  }

  vec3 col = mix(vec3(max(0.010, baseLum)), mistCol, fogAmount);
  fragColor = vec4(col, 1.0);
}
`

export const ARCH_SLIT_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec3 vWorldNormal;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform float uTime;

void main() {
  float camDist = length(uCamPos - vWorldPos);
  float pulse = 0.88 + 0.12 * sin(uTime * 1.4 + vWorldPos.z * 0.4);
  float fade = exp(-camDist * 0.016);
  float lum = 2.15 * pulse * fade;
  fragColor = vec4(vec3(lum), 1.0);
}
`

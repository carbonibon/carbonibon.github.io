export const MONOLITH_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in vec2 uv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec3 vWorldNormal;
out vec2 vUv;

void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPos = world.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

export const MONOLITH_SLAB_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec3 vWorldNormal;
in vec2 vUv;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform float uTime;
uniform float uFocused;
uniform sampler2D uPlateTex;
uniform float uHasPlate;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(uCamPos - vWorldPos);

  vec3 keyDir = normalize(vec3(0.35, 0.9, 0.45));
  vec3 rimDir = normalize(vec3(-0.6, 0.35, -0.7));
  vec3 H = normalize(keyDir + V);

  float diff = max(dot(N, keyDir), 0.0);
  float spec = pow(max(dot(N, H), 0.0), 42.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  float rim = max(dot(N, rimDir), 0.0) * fresnel;

  float bodyLum = 0.024 + diff * 0.14 + spec * 0.42 + fresnel * (0.28 + uFocused * 0.28) + rim * 0.35;

  // Etched crisp technical plate on the front face
  if (uHasPlate > 0.5) {
    float ink = texture(uPlateTex, vUv).r;
    float edgeSweep = smoothstep(0.92, 0.99, abs(vUv.x * 2.0 - 1.0)) + smoothstep(0.95, 0.995, abs(vUv.y * 2.0 - 1.0));
    float border = clamp(edgeSweep, 0.0, 1.0) * (0.18 + uFocused * 0.45);
    bodyLum += ink * (0.58 + uFocused * 0.55) + border;
  }

  fragColor = vec4(vec3(bodyLum), 1.0);
}
`

export const MONOLITH_ACCENT_FRAG = /* glsl */ `precision highp float;

in vec3 vWorldPos;
in vec3 vWorldNormal;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform float uFocused;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.0);
  float lum = mix(0.45, 1.45, fresnel) * (0.75 + uFocused * 0.55);
  fragColor = vec4(vec3(lum), 1.0);
}
`

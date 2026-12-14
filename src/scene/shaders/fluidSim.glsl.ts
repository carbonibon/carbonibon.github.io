export const FLUID_BASE_VERT = /* glsl */ `precision highp float;

in vec3 position;
out vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

const FLUID_CODEC = /* glsl */ `
vec4 decodeFluid(vec4 raw, float signedMode) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, signedMode);
}
vec4 encodeFluid(vec4 val, float signedMode) {
  return mix(val, clamp(val * 0.125 + 0.5, 0.0, 1.0), signedMode);
}
`

export const FLUID_SPLAT_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTarget;
uniform vec2 uPoint;
uniform vec2 uImpulse;
uniform float uRadius;
uniform float uAspect;
uniform float uIsVelocity;
uniform float uInkAmount;
uniform float uSignedMode;

${FLUID_CODEC}

void main() {
  vec4 base = decodeFluid(texture(uTarget, vUv), uSignedMode * uIsVelocity);
  vec2 p = vUv - uPoint;
  p.x *= uAspect;
  float d2 = dot(p, p);
  float splat = exp(-d2 / max(uRadius, 1e-5));

  if (uIsVelocity > 0.5) {
    vec2 vel = base.xy + uImpulse * splat;
    vel = clamp(vel, vec2(-3.8), vec2(3.8));
    fragColor = encodeFluid(vec4(vel, 0.0, 1.0), uSignedMode);
  } else {
    float ink = clamp(base.r + uInkAmount * splat, 0.0, 2.0);
    float edgeHighlight = clamp(base.g + uInkAmount * splat * 0.85, 0.0, 2.0);
    fragColor = vec4(ink, edgeHighlight, clamp(base.b + splat * uInkAmount * 0.5, 0.0, 1.5), 1.0);
  }
}
`

export const FLUID_FORCES_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uVelocity;
uniform float uDt;
uniform float uVortexStrength;
uniform float uWellActive;
uniform vec2 uWellUv;
uniform float uSignedMode;

${FLUID_CODEC}

void main() {
  vec2 vel = decodeFluid(texture(uVelocity, vUv), uSignedMode).xy;

  // Act IV-V Radial Gravity Sink + Frame-Drag Vortex around singularity center
  if (uVortexStrength > 0.001) {
    vec2 toCenter = vec2(0.5, 0.52) - vUv;
    float dist = length(toCenter) + 0.04;
    vec2 radial = toCenter / dist;
    vec2 tangent = vec2(-radial.y, radial.x);
    vec2 pull = (radial * 0.42 + tangent * 1.15) * uVortexStrength / (dist * 3.5 + 0.25);
    vel += pull * uDt * 1.65;
  }

  // Act II Pointer/Touch Hold 3D Gravity Well Fluid Pull
  if (uWellActive > 0.01) {
    vec2 toWell = uWellUv - vUv;
    float wDist = length(toWell) + 0.035;
    vec2 wDir = toWell / wDist;
    vec2 wTan = vec2(-wDir.y, wDir.x);
    float wellFalloff = exp(-wDist * wDist * 14.0);
    vel += (wDir * 1.35 + wTan * 0.65) * uWellActive * wellFalloff * uDt * 4.0;
  }

  vel = clamp(vel, vec2(-3.8), vec2(3.8));
  fragColor = encodeFluid(vec4(vel, 0.0, 1.0), uSignedMode);
}
`

export const FLUID_CURL_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uVelocity;
uniform vec2 uTexelSize;
uniform float uSignedMode;

${FLUID_CODEC}

void main() {
  float L = decodeFluid(texture(uVelocity, vUv - vec2(uTexelSize.x, 0.0)), uSignedMode).y;
  float R = decodeFluid(texture(uVelocity, vUv + vec2(uTexelSize.x, 0.0)), uSignedMode).y;
  float T = decodeFluid(texture(uVelocity, vUv + vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float B = decodeFluid(texture(uVelocity, vUv - vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float vorticity = 0.5 * ((R - L) - (T - B));
  fragColor = encodeFluid(vec4(vorticity, 0.0, 0.0, 1.0), uSignedMode);
}
`

export const FLUID_VORTICITY_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform vec2 uTexelSize;
uniform float uCurlStrength;
uniform float uDt;
uniform float uSignedMode;

${FLUID_CODEC}

void main() {
  float L = decodeFluid(texture(uCurl, vUv - vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float R = decodeFluid(texture(uCurl, vUv + vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float T = decodeFluid(texture(uCurl, vUv + vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float B = decodeFluid(texture(uCurl, vUv - vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float C = decodeFluid(texture(uCurl, vUv), uSignedMode).x;

  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 1e-4;
  force *= uCurlStrength * C;

  vec2 vel = decodeFluid(texture(uVelocity, vUv), uSignedMode).xy;
  vel = clamp(vel + force * uDt, vec2(-3.8), vec2(3.8));
  fragColor = encodeFluid(vec4(vel, 0.0, 1.0), uSignedMode);
}
`

export const FLUID_DIVERGENCE_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uVelocity;
uniform vec2 uTexelSize;
uniform float uSignedMode;

${FLUID_CODEC}

void main() {
  float L = decodeFluid(texture(uVelocity, vUv - vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float R = decodeFluid(texture(uVelocity, vUv + vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float T = decodeFluid(texture(uVelocity, vUv + vec2(0.0, uTexelSize.y)), uSignedMode).y;
  float B = decodeFluid(texture(uVelocity, vUv - vec2(0.0, uTexelSize.y)), uSignedMode).y;
  float div = 0.5 * (R - L + T - B);
  fragColor = encodeFluid(vec4(div, 0.0, 0.0, 1.0), uSignedMode);
}
`

export const FLUID_PRESSURE_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uPressure;
uniform sampler2D uDivergence;
uniform vec2 uTexelSize;
uniform float uSignedMode;

${FLUID_CODEC}

void main() {
  float L = decodeFluid(texture(uPressure, vUv - vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float R = decodeFluid(texture(uPressure, vUv + vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float T = decodeFluid(texture(uPressure, vUv + vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float B = decodeFluid(texture(uPressure, vUv - vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float div = decodeFluid(texture(uDivergence, vUv), uSignedMode).x;
  float pressure = (L + R + B + T - div) * 0.25;
  fragColor = encodeFluid(vec4(pressure, 0.0, 0.0, 1.0), uSignedMode);
}
`

export const FLUID_GRAD_SUB_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uPressure;
uniform sampler2D uVelocity;
uniform vec2 uTexelSize;
uniform float uSignedMode;

${FLUID_CODEC}

void main() {
  float L = decodeFluid(texture(uPressure, vUv - vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float R = decodeFluid(texture(uPressure, vUv + vec2(uTexelSize.x, 0.0)), uSignedMode).x;
  float T = decodeFluid(texture(uPressure, vUv + vec2(0.0, uTexelSize.y)), uSignedMode).x;
  float B = decodeFluid(texture(uPressure, vUv - vec2(0.0, uTexelSize.y)), uSignedMode).x;

  vec2 vel = decodeFluid(texture(uVelocity, vUv), uSignedMode).xy;
  vel -= 0.5 * vec2(R - L, T - B);
  vel = clamp(vel, vec2(-3.8), vec2(3.8));
  fragColor = encodeFluid(vec4(vel, 0.0, 1.0), uSignedMode);
}
`

export const FLUID_ADVECT_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uTexelSize;
uniform float uDt;
uniform float uDissipation;
uniform float uIsVelocity;
uniform float uSignedMode;

${FLUID_CODEC}

void main() {
  vec2 vel = decodeFluid(texture(uVelocity, vUv), uSignedMode).xy;
  vec2 coord = clamp(vUv - vel * uDt * 0.22, uTexelSize, 1.0 - uTexelSize);
  vec4 sampled = decodeFluid(texture(uSource, coord), uSignedMode * uIsVelocity);
  vec4 decayed = sampled * exp(-uDissipation * uDt);
  if (uIsVelocity > 0.5) {
    decayed.xy = clamp(decayed.xy, vec2(-3.8), vec2(3.8));
    fragColor = encodeFluid(vec4(decayed.xy, 0.0, 1.0), uSignedMode);
  } else {
    fragColor = vec4(max(decayed.rgb, vec3(0.0)), 1.0);
  }
}
`

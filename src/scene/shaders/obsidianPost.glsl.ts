export const OBSIDIAN_POST_VERT = /* glsl */ `precision highp float;

in vec3 position;
out vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

export const BRIGHT_EXTRACT_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSceneTex;

void main() {
  vec3 col = texture(uSceneTex, vUv).rgb;
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float soft = smoothstep(0.68, 1.38, lum);
  fragColor = vec4(col * soft, 1.0);
}
`

export const BLUR_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTex;
uniform vec2 uDir;
uniform vec2 uTexelSize;

void main() {
  vec2 stepUv = uDir * uTexelSize;
  vec3 acc = texture(uTex, vUv).rgb * 0.227027;
  acc += texture(uTex, vUv + stepUv * 1.3846).rgb * 0.316216;
  acc += texture(uTex, vUv - stepUv * 1.3846).rgb * 0.316216;
  acc += texture(uTex, vUv + stepUv * 3.2308).rgb * 0.070270;
  acc += texture(uTex, vUv - stepUv * 3.2308).rgb * 0.070270;
  fragColor = vec4(acc, 1.0);
}
`

export const OBSIDIAN_COMPOSITE_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSceneTex;
uniform sampler2D uBloomTex;
uniform sampler2D uFluidVel;
uniform sampler2D uFluidDye;
uniform vec2 uResolution;
uniform float uTime;
uniform float uVelocity;
uniform float uSlashPulse;
uniform float uSlashAngle;
uniform vec2 uSlashStart;
uniform vec2 uSlashEnd;
uniform float uDomainPulse;
uniform float uInvertFlash;
uniform float uSeamPulse;
uniform float uFluidSignedMode;
uniform int uMode;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float bayer4x4(vec2 px) {
  int x = int(mod(px.x, 4.0));
  int y = int(mod(px.y, 4.0));
  int idx = x + y * 4;
  float m = 0.0;
  if (idx == 0) m = 0.0; else if (idx == 1) m = 8.0; else if (idx == 2) m = 2.0; else if (idx == 3) m = 10.0;
  else if (idx == 4) m = 12.0; else if (idx == 5) m = 4.0; else if (idx == 6) m = 14.0; else if (idx == 7) m = 6.0;
  else if (idx == 8) m = 3.0; else if (idx == 9) m = 11.0; else if (idx == 10) m = 1.0; else if (idx == 11) m = 9.0;
  else if (idx == 12) m = 15.0; else if (idx == 13) m = 7.0; else if (idx == 14) m = 13.0; else m = 5.0;
  return (m + 0.5) / 16.0;
}

vec2 decodeVel(vec2 raw) {
  return mix(raw, (raw * 2.0 - 1.0) * 4.0, uFluidSignedMode);
}

float luma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

float segmentDist(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0);
  return length(pa - ba * h);
}

void main() {
  vec2 vel = decodeVel(texture(uFluidVel, vUv).xy);
  float velMag = length(vel);
  float dye = texture(uFluidDye, vUv).r;

  // Fluid velocity optical refraction across the chamber post-buffer (gated so sharp edges stay crisp)
  float refractAmt = 0.0042 * smoothstep(0.04, 0.65, velMag) * (1.0 + uSeamPulse * 1.1);
  vec2 refractedUv = clamp(vUv - normalize(vel + vec2(1e-5)) * refractAmt, vec2(0.001), vec2(0.999));
  vec3 sceneCol = texture(uSceneTex, refractedUv).rgb;
  vec3 bloomCol = texture(uBloomTex, refractedUv).rgb;

  // Wet-ink specular rim computed from dye finite-difference gradient
  vec2 dyeTexel = vec2(1.0 / 320.0);
  float dL = texture(uFluidDye, vUv - vec2(dyeTexel.x, 0.0)).r;
  float dR = texture(uFluidDye, vUv + vec2(dyeTexel.x, 0.0)).r;
  float dD = texture(uFluidDye, vUv - vec2(0.0, dyeTexel.y)).r;
  float dU = texture(uFluidDye, vUv + vec2(0.0, dyeTexel.y)).r;
  vec3 wetN = normalize(vec3((dL - dR) * 4.2, (dD - dU) * 4.2, 1.0));
  vec3 keyDir = normalize(vec3(0.52, 0.68, 0.52));
  float wetSpec = pow(max(dot(wetN, keyDir), 0.0), 18.0) * smoothstep(0.06, 0.45, dye) * 0.24;

  vec3 hdr = sceneCol + bloomCol * (0.44 + uDomainPulse * 0.38) + vec3(wetSpec);

  // Subtle velocity-coupled radial speedlines during high scroll or Domain Expansion
  vec2 centered = vUv - 0.5;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 aspC = vec2(centered.x * aspect, centered.y);
  float rDist = length(aspC);
  float lineAngle = atan(aspC.y, aspC.x) * 48.0 + uSlashAngle * 2.0;
  float speedMask = smoothstep(0.32, 0.85, rDist) * clamp(uVelocity * 0.42 + uDomainPulse * 0.72 + uSlashPulse * 0.45, 0.0, 0.9);
  float streak = pow(max(0.0, sin(lineAngle + uTime * 3.5)), 12.0) * speedMask * 0.26;
  hdr += vec3(streak);

  // Incandescent diagonal katana flash trace
  if (uSlashPulse > 0.01) {
    vec2 pAsp = vec2(vUv.x * aspect, vUv.y);
    vec2 aAsp = vec2((uSlashStart.x * 0.5 + 0.5) * aspect, uSlashStart.y * 0.5 + 0.5);
    vec2 bAsp = vec2((uSlashEnd.x * 0.5 + 0.5) * aspect, uSlashEnd.y * 0.5 + 0.5);
    float dCut = segmentDist(pAsp, aAsp, bAsp);
    float bladeCore = exp(-dCut * 110.0) * uSlashPulse * 1.45;
    float bladeHalo = exp(-dCut * 16.0) * uSlashPulse * 0.35;
    hdr += vec3(bladeCore + bladeHalo);
  }

  // ACES monochrome tone curve
  float lum = luma(hdr);
  float mapped = (lum * (2.51 * lum + 0.03)) / (lum * (2.43 * lum + 0.59) + 0.14);
  mapped = clamp(mapped, 0.0, 1.0);

  // Multi-scale 4x4 Bayer dither + velocity-coupled ink-bleed seam across act transitions
  float seamEnergy = clamp(uSeamPulse * 0.85 + velMag * 0.12 + uVelocity * 0.16, 0.0, 1.0);
  float bayerFine = bayer4x4(gl_FragCoord.xy);
  float bayerCoarse = bayer4x4(floor(gl_FragCoord.xy * 0.35));
  float bayerMix = mix(bayerFine, bayerCoarse, 0.45);
  float ditherStep = step(bayerMix, mapped + (dye - 0.15) * 0.18);
  mapped = mix(mapped, mix(mapped, ditherStep, 0.28), smoothstep(0.15, 0.85, seamEnergy));

  // Mode grading: 0 = INK (Filmic Obsidian), 1 = MANGA (45 deg Halftone + Sobel Edge), 2 = DARK (High-Contrast Nocturne)
  if (uMode == 1) {
    vec2 px = vec2(1.2) / max(uResolution, vec2(1.0));
    float tl = luma(texture(uSceneTex, refractedUv + vec2(-px.x, px.y)).rgb);
    float tc = luma(texture(uSceneTex, refractedUv + vec2(0.0, px.y)).rgb);
    float tr = luma(texture(uSceneTex, refractedUv + vec2(px.x, px.y)).rgb);
    float ml = luma(texture(uSceneTex, refractedUv + vec2(-px.x, 0.0)).rgb);
    float mr = luma(texture(uSceneTex, refractedUv + vec2(px.x, 0.0)).rgb);
    float bl = luma(texture(uSceneTex, refractedUv + vec2(-px.x, -px.y)).rgb);
    float bc = luma(texture(uSceneTex, refractedUv + vec2(0.0, -px.y)).rgb);
    float br = luma(texture(uSceneTex, refractedUv + vec2(px.x, -px.y)).rgb);
    float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
    float gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
    float edge = smoothstep(0.11, 0.42, length(vec2(gx, gy)));

    // 45-degree rotated Ben-Day halftone screentone gated cleanly out of deep sumi shadows
    float ang = 0.785398;
    mat2 rot45 = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
    vec2 htGrid = fract((rot45 * gl_FragCoord.xy) / 5.4) - 0.5;
    float dotDist = length(htGrid);
    float shadowGate = smoothstep(0.055, 0.16, mapped);
    float dotRadius = smoothstep(0.05, 0.74, mapped) * 0.56;
    float toneDot = (1.0 - smoothstep(dotRadius - 0.08, dotRadius + 0.08, dotDist)) * shadowGate;
    float mangaVal = mix(toneDot * 0.85, 1.0, smoothstep(0.68, 0.90, mapped));
    mangaVal = mix(mangaVal, 0.98, edge * 0.78);
    mapped = clamp(mangaVal, 0.015, 0.98);
  } else if (uMode == 2) {
    // Nocturnal obsidian contrast + boosted specular edge & fluid X-Ray luminance
    mapped = pow(mapped, 1.24) * 1.12;
    mapped += smoothstep(0.18, 0.65, dye) * 0.09;
    mapped = clamp(mapped, 0.012, 1.0);
  }

  // Soft chamber vignette + micro silver-halide grain
  float vig = smoothstep(1.34, 0.25, rDist);
  mapped *= mix(0.68, 1.0, vig);
  float grain = (hash12(gl_FragCoord.xy + fract(uTime * 19.3) * 100.0) - 0.5) * 0.024;
  mapped = clamp(mapped + grain, 0.0, 1.0);

  // Brief dark-edit invert flash on Katana Cleave / Domain Expansion
  float inv = 1.0 - mapped;
  mapped = mix(mapped, inv, clamp(uInvertFlash * 0.82, 0.0, 0.82));

  // Cool silver-obsidian tint (#050507 -> #f2f1ec)
  vec3 tint = mix(vec3(0.020, 0.020, 0.027), vec3(0.949, 0.945, 0.925), mapped);
  fragColor = vec4(tint, 1.0);
}
`

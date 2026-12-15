export const SPIRIT_RENDER_VERT = /* glsl */ `
precision highp float;

in vec3 position;
in vec3 positionFlip;
in vec2 aFboUv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

uniform sampler2D uTexPosition;
uniform sampler2D uTexPrevPosition;
uniform float uFlipRatio;
uniform float uParticleSize;
uniform float uIsMirror;

out vec3 vWorldPos;
out vec3 vVelDir;
out vec2 vTriLocal;
out float vLife;
out float vSpeed;
out float vViewDepth;

void main() {
  vec4 posInfo = texture(uTexPosition, aFboUv);
  vec4 prevInfo = texture(uTexPrevPosition, aFboUv);

  vec3 pos = posInfo.xyz;
  float life = posInfo.w;

  // Instantaneous velocity vector (ignore teleport jump on respawn)
  vec3 delta = pos - prevInfo.xyz;
  float rawSpeed = length(delta);
  float validDelta = step(rawSpeed, 0.72);
  vec3 velDir = (validDelta > 0.5 && rawSpeed > 0.00025)
    ? (delta / rawSpeed)
    : vec3(0.0, 1.0, 0.0);
  float speedEnergy = clamp(rawSpeed * 18.5 * validDelta, 0.0, 1.0);

  // Smooth fade-in and fade-out envelope so particles spawn/expire seamlessly
  float lifeScale = smoothstep(0.0, 0.18, life) * smoothstep(1.0, 0.82, life);
  float mirrorBoost = mix(1.0, 1.18, uIsMirror);

  vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
  vec4 mvPosition = viewMatrix * worldPosition;
  float viewDist = max(-mvPosition.z, 0.0);

  // Near-camera proximity fade prevents any particle from blowing up into giant foreground triangles
  float nearFade = smoothstep(2.4, 4.8, -mvPosition.z);
  float nearRefine = clamp(viewDist / 8.5, 0.62, 1.05);
  float triScale = uParticleSize * lifeScale * (0.82 + 0.30 * speedEnergy) * mirrorBoost * nearFade * nearRefine;

  vec3 localTri = mix(position, positionFlip, uFlipRatio);
  mvPosition.xyz += localTri * triScale;

  vWorldPos = worldPosition.xyz;
  vVelDir = velDir;
  vTriLocal = localTri.xy;
  vLife = life;
  vSpeed = speedEnergy;
  vViewDepth = viewDist;

  gl_Position = projectionMatrix * mvPosition;
}
`

export const SPIRIT_RENDER_FRAG = /* glsl */ `
precision highp float;

in vec3 vWorldPos;
in vec3 vVelDir;
in vec2 vTriLocal;
in float vLife;
in float vSpeed;
in float vViewDepth;

uniform vec3 cameraPosition;
uniform float uTime;
uniform float uScroll;
uniform int uVisualMode;

out vec4 fragColor;

void main() {
  // Form blend weights synced with simulation transitions
  float t01 = smoothstep(0.21, 0.30, uScroll);
  float t12 = smoothstep(0.45, 0.53, uScroll);
  float t23 = smoothstep(0.74, 0.83, uScroll);

  float w1 = t01 * (1.0 - t12);
  float w2 = t12 * (1.0 - t23);
  float w3 = t23;

  // Dynamic core anchor per sculptural movement
  vec3 coreCenter = mix(vec3(0.0, 2.55, 0.0), vec3(0.0, 2.70, -0.60), t01);
  coreCenter = mix(coreCenter, vec3(0.0, 1.35, 0.0), t12);
  coreCenter = mix(coreCenter, vec3(0.0, 2.65, 0.0), t23);

  float coreRadius = mix(2.35, 3.35, w1);
  coreRadius = mix(coreRadius, 14.8, w2);
  coreRadius = mix(coreRadius, 4.35, w3);

  vec3 relCore = vWorldPos - coreCenter;
  float coreDist = length(relCore);
  vec3 radialDir = relCore / max(coreDist, 0.001);

  // Micro-faceted sculptural normal combining radial shell, laminar curl flow, and triangle bevel
  vec3 flowBinormal = cross(vVelDir, radialDir);
  vec3 normal = normalize(
    radialDir
    + flowBinormal * 0.24
    + vec3(vTriLocal.x, vTriLocal.y, 0.15) * 0.20
  );

  // Studio 3-point monochrome lighting
  vec3 keyDir = normalize(vec3(0.55, 0.82, 0.42));
  vec3 rimDir = normalize(vec3(-0.60, 0.45, -0.65));

  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  vec3 halfKey = normalize(keyDir + viewDir);

  // Analytical volumetric self-occlusion from core depth & key-light penetration
  float radialAO = smoothstep(0.16, 1.05, coreDist / max(coreRadius, 0.8));
  float keyDepth = dot(relCore, keyDir) / max(coreRadius * 0.76, 0.8);
  float selfShadow = mix(0.18, 1.0, smoothstep(-0.85, 0.78, keyDepth)) * mix(0.38, 1.0, radialAO);

  float nDotKey = clamp(dot(normal, keyDir) * 0.64 + 0.36, 0.0, 1.0);
  float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.45);
  float rimTerm = pow(clamp(dot(normal, rimDir) * 0.5 + 0.5, 0.0, 1.0), 1.85) * (0.34 + 0.92 * fresnel);
  float specKey = pow(max(dot(normal, halfKey), 0.0), 30.0) * (0.25 + 0.75 * selfShadow);

  // Wet-obsidian mirror floor bounce kissing the underside of floating sculptures
  float floorBounce = exp(-max(vWorldPos.y, 0.0) * 0.65) * 0.28;

  // High-energy laminar curl filaments + tight Schwarzschild ISCO photon accretion glow
  float filament = smoothstep(0.34, 0.94, vSpeed) * smoothstep(0.15, 0.78, vLife);
  float innerPhoton = w3 * exp(-max(coreDist - 2.16, 0.0) * 2.15);
  float doppler = w3 * clamp(-relCore.x * 0.14 + 0.06, -0.24, 0.30) * (0.35 + innerPhoton);
  // Dark logarithmic spiral dust modulation across outer accretion arms
  float diskDust = 1.0 - w3 * 0.48 * smoothstep(2.55, 6.2, coreDist) * (0.5 + 0.5 * sin(coreDist * 4.4 - uTime * 0.85));

  float litScalar = clamp(
    (selfShadow * (0.20 + 0.74 * nDotKey) + rimTerm * 0.38 + floorBounce) * diskDust
    + innerPhoton * 0.48
    + doppler,
    0.0,
    1.25
  );

  vec3 color;

  if (uVisualMode == 1) {
    // NOIR: Stark ink-black core -> razor-white grazing edges & laminar ridges
    vec3 noirCore = vec3(0.003, 0.003, 0.005);
    vec3 noirMid = vec3(0.11, 0.115, 0.13);
    vec3 noirPeak = vec3(1.18, 1.18, 1.20);

    float contrast = smoothstep(0.32, 0.88, litScalar);
    float razorRim = smoothstep(0.54, 0.96, fresnel * 0.88 + rimTerm * 0.50 + filament * 0.56 + innerPhoton * 0.72);
    color = mix(noirCore, noirMid, contrast * 0.68);
    color = mix(color, noirPeak, clamp(razorRim + specKey * 0.88, 0.0, 1.0));
  } else if (uVisualMode == 2) {
    // WIRE: Precision technical telemetry monochrome (cool silver contours + coordinate scanlines)
    vec3 wireBase = vec3(0.011, 0.015, 0.023);
    vec3 wireMid = vec3(0.19, 0.23, 0.30);
    vec3 wireBright = vec3(0.84, 0.92, 1.05);

    float elevContour = smoothstep(0.84, 0.985, abs(sin(vWorldPos.y * 13.5 - uTime * 0.9)));
    float gridScan = smoothstep(0.91, 0.992, abs(sin(vWorldPos.x * 8.0)) * abs(sin(vWorldPos.z * 8.0)));
    float edgeMask = smoothstep(0.56, 0.94, length(vTriLocal));

    float telemetry = clamp(elevContour * 0.72 + gridScan * 0.55 + edgeMask * 0.28 + filament * 0.42 + innerPhoton * 0.58, 0.0, 1.0);
    color = mix(wireBase, wireMid, clamp(litScalar * 0.74, 0.0, 1.0));
    color = mix(color, wireBright, telemetry);
  } else {
    // STUDIO (default): Deep obsidian velvet core -> brushed graphite midtone -> luminous silver-alabaster ONLY on ridges & curl edges
    vec3 obsidianCore = vec3(0.012, 0.013, 0.017);
    vec3 brushedGraphite = vec3(0.18, 0.195, 0.225);
    vec3 alabasterRidge = vec3(1.15, 1.14, 1.10);

    float midMix = smoothstep(0.08, 0.64, litScalar);
    float ridgeMask = smoothstep(0.66, 1.10, litScalar + specKey * 0.58 + filament * 0.42 + fresnel * 0.22);
    color = mix(obsidianCore, brushedGraphite, midMix);
    color = mix(color, alabasterRidge, clamp(ridgeMask, 0.0, 1.0));

    // Subtle HDR specular accent (>0.85 Kawase bloom threshold) strictly on peak ridges & ISCO photon rim
    color += vec3(0.22, 0.215, 0.205) * (specKey * 0.65 + filament * 0.24 + innerPhoton * 0.56);
  }

  // Silence Form 2 distant floor-mist luminance so foreground PBR artifacts own the stage
  color *= mix(1.0, 0.36, w2);

  // Match StudioEnvironment true-linear deep obsidian FogExp2(0.0018, 0.0020, 0.0028; density 0.025)
  float fogFactor = 1.0 - exp(-pow(vViewDepth * 0.025, 2.0));
  vec3 fogColor = vec3(0.0018, 0.0020, 0.0028);
  color = mix(color, fogColor, clamp(fogFactor, 0.0, 0.94));

  // Non-premultiplied opaque output
  fragColor = vec4(color, 1.0);
}
`

export const SPIRIT_DEPTH_VERT = /* glsl */ `
precision highp float;

in vec3 position;
in vec3 positionFlip;
in vec2 aFboUv;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;

uniform sampler2D uTexPosition;
uniform float uFlipRatio;
uniform float uParticleSize;

out vec2 vHighPrecisionZW;

void main() {
  vec4 posInfo = texture(uTexPosition, aFboUv);
  float life = posInfo.w;
  float lifeScale = smoothstep(0.0, 0.18, life) * smoothstep(1.0, 0.82, life);

  vec3 localTri = mix(position, positionFlip, uFlipRatio);
  vec4 worldPosition = modelMatrix * vec4(posInfo.xyz, 1.0);
  vec4 mvPosition = viewMatrix * worldPosition;
  mvPosition.xyz += localTri * (uParticleSize * lifeScale);

  gl_Position = projectionMatrix * mvPosition;
  vHighPrecisionZW = gl_Position.zw;
}
`

export const SPIRIT_DEPTH_FRAG = /* glsl */ `
precision highp float;

in vec2 vHighPrecisionZW;

out vec4 fragColor;

// Exact Three.js 0.175 THREE.RGBADepthPacking encoder for PCFSoftShadowMap
const float PackUpscale = 256.0 / 255.0;
const float ShiftRight8 = 1.0 / 256.0;
const float Inv255 = 1.0 / 255.0;
const vec4 PackFactors = vec4(1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0);

vec4 packDepthToRGBA(const in float v) {
  if (v <= 0.0) {
    return vec4(0.0, 0.0, 0.0, 0.0);
  }
  if (v >= 1.0) {
    return vec4(1.0, 1.0, 1.0, 1.0);
  }
  float vuf;
  float af = modf(v * PackFactors.a, vuf);
  float bf = modf(vuf * ShiftRight8, vuf);
  float gf = modf(vuf * ShiftRight8, vuf);
  return vec4(vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af);
}

void main() {
  float fragCoordZ = 0.5 * vHighPrecisionZW.x / vHighPrecisionZW.y + 0.5;
  fragColor = packDepthToRGBA(fragCoordZ);
}
`

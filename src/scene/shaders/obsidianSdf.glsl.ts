export const OBSIDIAN_SDF_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform float uTime;
uniform float uScroll;
uniform float uScrollVel;
uniform float uImpact;
uniform float uTurbulence;
uniform int uAttractor;
uniform int uInkMode;
uniform vec2 uResolution;
uniform vec3 uCamPos;
uniform mat4 uInvProjView;
uniform mat4 uProjView;
uniform vec3 uPointerWorld;
uniform float uPointerActive;

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdTorus(vec3 p, vec2 t) {
  vec2 q = vec2(length(p.xz) - t.x, p.y);
  return length(q) - t.y;
}

float sdOctahedron(vec3 p, float s) {
  p = abs(p);
  return (p.x + p.y + p.z - s) * 0.57735027;
}

// Analytical Gyroid minimal surface carving
float sdGyroid(vec3 p, float scale, float thickness) {
  p *= scale;
  float g = dot(sin(p), cos(p.yzx));
  return (abs(g) - thickness) / scale;
}

// Act-driven morphing obsidian mathematical sculpture
float mapScene(vec3 p) {
  // Subtle spatial choreography matching editorial layout across the 5 acts
  float worksShift = smoothstep(0.36, 0.50, uScroll) * (1.0 - smoothstep(0.62, 0.74, uScroll));
  p.x -= worksShift * 0.85;

  // Gently lean toward pointer gravity
  if (uPointerActive > 0.01) {
    p.xy -= uPointerWorld.xy * (0.045 * uPointerActive);
  }

  // Slow cinematic rotation + scroll twist
  float t = uTime * 0.24 + uScroll * 4.2;
  vec3 q = p;
  q.xz = rot2(t * 0.65) * q.xz;
  q.xy = rot2(sin(t * 0.45) * 0.35 + uScrollVel * 0.14) * q.xy;

  // Scale shrinks elegantly in Act IV (Field Lab) so the attractor manifold dominates
  float labShrink = 1.0 - smoothstep(0.62, 0.78, uScroll) * 0.34;
  float finaleScale = 1.0 + smoothstep(0.86, 1.0, uScroll) * 0.18;
  float coreScale = labShrink * finaleScale;
  vec3 qs = q / coreScale;

  // Base carbon singularity sphere + crystalline C-06 octahedral facet blend
  float sphere = length(qs) - 0.96;
  float crystal = sdOctahedron(qs, 1.38) - 0.06;
  float crystalMix = smoothstep(0.16, 0.38, uScroll) * (1.0 - smoothstep(0.60, 0.78, uScroll));
  float body = mix(sphere, crystal, crystalMix * 0.52);

  // Carve subtle analytical Gyroid minimal-surface channels into the obsidian core
  float gyroidScale = mix(3.4, 5.2, clamp(uTurbulence, 0.0, 1.0));
  float gyroid = sdGyroid(qs + vec3(0.0, uTime * 0.09, 0.0), gyroidScale, 0.22);
  float carved = max(body, -gyroid * 0.42);
  // Keep inner liquid-obsidian core solid so light never leaks cleanly through
  float innerCore = length(qs) - 0.76;
  float core = smin(carved, innerCore, 0.16) * coreScale;

  // Orbiting razor-thin relativistic accretion ring
  vec3 rp = p;
  rp.x -= worksShift * 0.85;
  rp.yz = rot2(1.18 + sin(uTime * 0.22) * 0.12 + uScroll * 1.4) * rp.yz;
  rp.xz = rot2(-0.32 + uTime * 0.18) * rp.xz;
  float ringRadius = mix(1.48, 1.18, smoothstep(0.62, 0.78, uScroll));
  float ring = sdTorus(rp, vec2(ringRadius, 0.016 + uScrollVel * 0.008));

  // Secondary perpendicular mathematical meridian ring in Act II & IV
  vec3 rp2 = p;
  rp2.x -= worksShift * 0.85;
  rp2.xy = rot2(0.85 - uTime * 0.15) * rp2.xy;
  rp2.yz = rot2(0.42 + uScroll * 2.1) * rp2.yz;
  float ring2 = sdTorus(rp2, vec2(ringRadius * 1.18, 0.009));

  float d = smin(core, ring, 0.09);
  d = min(d, ring2);
  return d;
}

vec3 calcNormal(vec3 p) {
  const float e = 0.0022;
  const vec2 k = vec2(1.0, -1.0);
  return normalize(
    k.xyy * mapScene(p + k.xyy * e) +
    k.yyx * mapScene(p + k.yyx * e) +
    k.yxy * mapScene(p + k.yxy * e) +
    k.xxx * mapScene(p + k.xxx * e)
  );
}

float calcAO(vec3 p, vec3 n) {
  float occ = 0.0;
  float sca = 1.0;
  for (int i = 0; i < 4; i++) {
    float h = 0.04 + 0.14 * float(i);
    float d = mapScene(p + h * n);
    occ += (h - d) * sca;
    sca *= 0.65;
  }
  return clamp(1.0 - 1.9 * occ, 0.08, 1.0);
}

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec4 nearPt = uInvProjView * vec4(ndc, -1.0, 1.0);
  vec4 farPt = uInvProjView * vec4(ndc, 1.0, 1.0);
  vec3 ro = uCamPos;
  vec3 rd = normalize(farPt.xyz / farPt.w - nearPt.xyz / nearPt.w);

  // Subtle architectural obsidian void backdrop with soft singularity eclipse aura
  float radial = length(vec2((vUv.x - 0.5) * (uResolution.x / max(uResolution.y, 1.0)), vUv.y - 0.5));
  float eclipseHalo = exp(-abs(radial - 0.24) * 11.5) * 0.075 + exp(-radial * 2.6) * 0.055;
  vec3 bgCol = vec3(0.0196, 0.0196, 0.0235) + vec3(eclipseHalo);

  // Fast bounding-sphere cull for rays far outside the sculpture
  float bDot = dot(ro, rd);
  float cSph = dot(ro, ro) - 3.6 * 3.6;
  float disc = bDot * bDot - cSph;

  float t = 0.0;
  bool hit = false;
  float minEdge = 1.0;

  if (disc > 0.0) {
    float tStart = max(0.0, -bDot - sqrt(disc));
    float tEnd = min(14.0, -bDot + sqrt(disc));
    t = tStart;

    for (int i = 0; i < 64; i++) {
      vec3 p = ro + rd * t;
      float d = mapScene(p);
      minEdge = min(minEdge, d / max(t * 0.045, 0.01));
      if (d < 0.0018) {
        hit = true;
        break;
      }
      t += d * 0.92;
      if (t > tEnd) break;
    }
  }

  if (!hit) {
    // Thin silver corona right outside the obsidian silhouette
    float corona = exp(-max(minEdge, 0.0) * 5.2) * (0.28 + uImpact * 0.45);
    fragColor = vec4(bgCol + vec3(corona), 1.0);
    gl_FragDepth = 0.99998;
    return;
  }

  vec3 pos = ro + rd * t;
  vec3 N = calcNormal(pos);
  vec3 V = -rd;
  float ao = calcAO(pos, N);

  // Studio dark-cinema monochrome lighting (key + sharp silver rim + bottom bounce)
  vec3 keyDir = normalize(vec3(0.68, 0.82, 0.56));
  vec3 rimDir = normalize(vec3(-0.78, 0.35, -0.62));
  vec3 halfVec = normalize(keyDir + V);

  float diff = max(dot(N, keyDir), 0.0);
  float spec = pow(max(dot(N, halfVec), 0.0), 48.0);
  float rimBack = max(dot(N, rimDir), 0.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);

  // Subtle carved gyroid contour banding for mathematical precision
  float contour = smoothstep(0.82, 0.98, abs(sin(dot(pos, vec3(9.0, 11.0, 7.0)))));

  float lum = 0.025;
  lum += diff * 0.24 * ao;
  lum += spec * 0.92;
  lum += fresnel * (0.88 + rimBack * 0.45);
  lum += contour * fresnel * 0.24;

  // Razor-thin manga ink outline right at grazing angle
  float inkRim = smoothstep(0.08, 0.26, max(dot(N, V), 0.0));
  if (uInkMode == 1) {
    // Cel-quantized dark manga obsidian
    lum = floor(lum * 4.5) / 4.5 + fresnel * 0.72;
    lum *= mix(1.35, 1.0, inkRim);
  } else if (uInkMode == 2) {
    // X-ray pure geometric Fresnel & contour lines
    lum = fresnel * 1.15 + contour * 0.28;
  }

  vec3 col = vec3(lum) * (1.0 + uImpact * 0.28);

  // Write exact projected clip depth so GPGPU shards genuinely orbit in front of & behind the SDF core!
  vec4 clipPos = uProjView * vec4(pos, 1.0);
  float ndcZ = clipPos.z / clipPos.w;
  gl_FragDepth = clamp(ndcZ * 0.5 + 0.5, 0.0, 0.99997);

  fragColor = vec4(col, 1.0);
}
`

export const POST_DARK_EDIT_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uSceneTex;
uniform vec2 uResolution;
uniform float uTime;
uniform float uScrollVel;
uniform float uImpact;
uniform int uInkMode;

// 4x4 Ordered Bayer matrix for crisp monochrome print dithering
float bayer4(vec2 fragCoord) {
  int x = int(mod(fragCoord.x, 4.0));
  int y = int(mod(fragCoord.y, 4.0));
  int idx = y * 4 + x;
  const float m[16] = float[16](
     0.0,  8.0,  2.0, 10.0,
    12.0,  4.0, 14.0,  6.0,
     3.0, 11.0,  1.0,  9.0,
    15.0,  7.0, 13.0,  5.0
  );
  return (m[idx] + 0.5) / 16.0;
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

void main() {
  vec2 uv = vUv;
  vec2 px = 1.0 / max(uResolution, vec2(1.0));

  // Scroll-velocity subtle anamorphic dark-edit lens pull
  vec2 centered = uv - 0.5;
  float r2 = dot(centered, centered);
  float velPull = min(uScrollVel * 0.018 + uImpact * 0.016, 0.045);
  vec2 sampleUv = uv - centered * (r2 * velPull * 2.2);

  // Tiny monochrome velocity echo split (no rainbow neon — pure graphite/silver film smear)
  vec2 shift = vec2(velPull * 0.38, velPull * 0.12);
  float c0 = luma(texture(uSceneTex, clamp(sampleUv, 0.0, 1.0)).rgb);
  float cL = luma(texture(uSceneTex, clamp(sampleUv - shift, 0.0, 1.0)).rgb);
  float cR = luma(texture(uSceneTex, clamp(sampleUv + shift, 0.0, 1.0)).rgb);

  // Subtle Sobel edge detection for crisp dark-anime contours
  float tl = luma(texture(uSceneTex, clamp(sampleUv + vec2(-px.x,  px.y), 0.0, 1.0)).rgb);
  float tr = luma(texture(uSceneTex, clamp(sampleUv + vec2( px.x,  px.y), 0.0, 1.0)).rgb);
  float bl = luma(texture(uSceneTex, clamp(sampleUv + vec2(-px.x, -px.y), 0.0, 1.0)).rgb);
  float br = luma(texture(uSceneTex, clamp(sampleUv + vec2( px.x, -px.y), 0.0, 1.0)).rgb);
  float gx = (tr + br) - (tl + bl);
  float gy = (tl + tr) - (bl + br);
  float edge = clamp(sqrt(gx * gx + gy * gy) * 2.4, 0.0, 1.0);

  // Base luminance with tiny velocity ghosting
  float L = c0 * 0.84 + (cL + cR) * 0.08;

  // Filmic S-curve contrast tuned for obsidian #050506 -> manga paper #F4F4F0
  L = L / (L + 0.78) * 1.38;
  L = clamp(L, 0.0, 1.0);

  float dither = bayer4(gl_FragCoord.xy);

  if (uInkMode == 0) {
    // 01 CINEMA: Rich obsidian shadows + subtle Bayer micro-dither + crisp edge highlight
    L += (dither - 0.5) * (0.044 + uScrollVel * 0.035);
    L += edge * 0.16;
  } else if (uInkMode == 1) {
    // 02 MANGA INK: Stark halftone Bayer printmaking + crisp ink contour lines with preserved obsidian depth
    float halftone = step(dither * 0.95 + 0.06, pow(L, 1.18));
    L = mix(halftone * 0.86, 1.0, smoothstep(0.32, 0.78, edge));
  } else {
    // 03 X-RAY: High-precision architectural contour scan
    L = clamp(edge * 1.12 + L * 0.24 + (dither - 0.5) * 0.045, 0.0, 1.0);
  }

  // Dark anime edit impact-frame inversion beat (brief & controlled on hard scroll cuts / trigger)
  float invertMix = smoothstep(0.46, 0.92, uImpact) * 0.86;
  L = mix(L, 1.0 - L, invertMix);

  // Subtle fine monochrome cinema grain
  float grain = (hash12(gl_FragCoord.xy + fract(uTime * 19.3) * 100.0) - 0.5) * 0.036;
  L += grain;

  // Gentle vignette framing the obsidian stage
  float vig = 1.0 - smoothstep(0.32, 0.95, length(centered * vec2(1.18, 1.0)));
  L *= mix(0.68, 1.0, vig);

  // Map scalar luminance strictly onto the CARBONIBON monochrome ink spectrum (#050506 -> #F4F4F0)
  vec3 obsidian = vec3(0.0196, 0.0196, 0.0235);
  vec3 paper = vec3(0.9569, 0.9569, 0.9412);
  vec3 col = mix(obsidian, paper, clamp(L, 0.0, 1.0));

  // Ultra-subtle cold-silver micro-fringe strictly along fastest velocity ghost edges
  float fringe = (cR - cL) * min(uScrollVel * 0.28 + uImpact * 0.22, 0.25);
  col.r = clamp(col.r + fringe * 0.18, 0.0, 1.0);
  col.b = clamp(col.b - fringe * 0.18, 0.0, 1.0);

  fragColor = vec4(col, 1.0);
}
`

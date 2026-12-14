import * as THREE from 'three'
import { WORLD_COMMON_GLSL } from '../shaders/worldCommon.glsl'
import { BLACK_HOLE_CENTER } from './BlackHoleSingularity'
import { createThickFractureGeometry } from './fractureGeometry'

const DOMAIN_PORTAL_VERT = /* glsl */ `precision highp float;

in vec3 position;
in vec3 normal;
in vec2 uv;
in vec3 aShardCenter;
in vec3 aShardVel;
in float aShardSeed;
in float aEdgeGlow;
in float aIsSide;

uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uShatter;
uniform float uOrbitMix;
uniform float uTremble;
uniform vec3 uHoleLocal;

out vec2 vUv;
out vec3 vWorldPos;
out vec2 vClipUv;
out float vEdge;
out float vSide;

${WORLD_COMMON_GLSL}

void main() {
  vUv = uv;
  vEdge = aEdgeGlow;
  vSide = aIsSide;

  vec3 local = position - aShardCenter;
  vec3 center = aShardCenter;

  // Seismic pre-shatter fracture tremble
  float shake = uTremble * (0.045 + aShardSeed * 0.055);
  center.x += sin(uTime * 34.0 + aShardSeed * 19.0) * shake;
  center.y += cos(uTime * 29.0 + aShardSeed * 23.0) * shake;
  center.z += sin(uTime * 41.0 + aShardSeed * 13.0) * shake * 1.4;

  // Tumble each thick beveled 3D shard around its own local centroid
  float spin = (uShatter * 1.8 + uOrbitMix * 2.4) * (0.7 + aShardSeed * 1.5);
  local.xy = rot2(spin * (aShardSeed > 0.5 ? 1.0 : -1.0)) * local.xy;
  local.xz = rot2(spin * 0.85) * local.xz;

  // Burst outward radially, then enter wide XY-tilted Keplerian halo strictly outside Event Horizon shadow
  vec3 burstPos = center + aShardVel * (uShatter * 1.45);
  float orbitR = 10.8 + aShardSeed * 10.6;
  float omega = 1.45 / pow(orbitR * 0.22, 1.15);
  float ang = aShardSeed * 6.28318 + uTime * omega * 0.42;
  vec3 orbitPos = uHoleLocal + vec3(
    cos(ang) * orbitR,
    sin(ang) * (orbitR * 0.56) - 0.15,
    sin(ang * 2.0) * 2.8 - 2.4
  );

  vec3 finalCenter = mix(burstPos, orbitPos, clamp(uOrbitMix, 0.0, 1.0));
  vec3 pos = local + finalCenter;

  vec4 world = modelMatrix * vec4(pos, 1.0);
  vWorldPos = world.xyz;
  vec4 clip = projectionMatrix * viewMatrix * world;
  vClipUv = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
  gl_Position = clip;
}
`

const DOMAIN_PORTAL_FRAG = /* glsl */ `precision highp float;

in vec2 vUv;
in vec3 vWorldPos;
in vec2 vClipUv;
in float vEdge;
in float vSide;

out vec4 fragColor;

uniform vec3 uCamPos;
uniform sampler2D uMudraMap;
uniform sampler2D uFluidDye;
uniform float uTime;
uniform float uOpacity;
uniform float uCrackGlow;
uniform float uShatteredMode;

${WORLD_COMMON_GLSL}

void main() {
  if (uOpacity <= 0.01) discard;
  vec2 screenUv = clamp(vClipUv, 0.002, 0.998);

  vec3 N = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
  if (dot(N, uCamPos - vWorldPos) < 0.0) N = -N;
  vec3 V = normalize(uCamPos - vWorldPos);
  float fresnel = pow(clamp(1.0 - max(dot(N, V), 0.0), 0.0, 1.0), 3.0);

  float lum = dot(texture(uMudraMap, clamp(vUv, 0.003, 0.997)).rgb, vec3(0.299, 0.587, 0.114));
  float dye = texture(uFluidDye, screenUv).r;
  float xray = smoothstep(0.08, 0.48, dye);

  // Once exploded, darken flat white manga plate faces into glossy obsidian shards with glowing rim edges
  float plateTone = mix(smoothstep(0.04, 0.94, lum) * 0.90, 0.06 + lum * 0.18, uShatteredMode);
  vec3 frontCol = vec3(plateTone + fresnel * 0.42);
  vec3 sideCol = vec3(0.04, 0.045, 0.058) + vec3(fresnel * 0.72 + uCrackGlow * 0.34);
  vec3 baseCol = mix(frontCol, sideCol, step(0.4, vSide));

  float ringField = length(vUv - 0.5) * 18.0 - uTime * 2.2;
  float shockRing = 1.0 - smoothstep(0.0, 1.4, abs(fract(ringField) - 0.5) / max(fwidth(ringField), 1e-4));
  vec3 skeletonCol = vec3(0.035, 0.04, 0.055) + vec3(shockRing * 0.95 + fresnel * 0.45);

  vec3 col = mix(baseCol, skeletonCol, xray);
  col += vec3(pow(vEdge, 1.6) * uCrackGlow * 0.24);

  vec2 edgeD = abs(vUv - 0.5) * 2.0;
  float feather = smoothstep(1.0, 0.78, max(edgeD.x, edgeD.y));
  float alpha = mix(feather, 0.92, clamp(uShatteredMode, 0.0, 1.0)) * uOpacity;

  vec3 finalCol = applyChamberAtmosphere(col, vWorldPos, uCamPos, screenUv, 0.0095);
  fragColor = nonPremult(finalCol, alpha);
}
`

export class DomainPortal {
  readonly mesh: THREE.Mesh
  private readonly geometry: THREE.BufferGeometry
  private readonly material: THREE.RawShaderMaterial
  private shatterProgress = 0

  constructor(mudraTexture: THREE.Texture, fluidDyeTex: THREE.Texture) {
    // 48 closed 3D beveled obsidian shards (8x3x2) matching domain_hand 16:9 ratio
    this.geometry = createThickFractureGeometry(6.6, 3.71, 8, 3, 0.18, 41)
    const holeLocal = new THREE.Vector3(
      BLACK_HOLE_CENTER.x,
      BLACK_HOLE_CENTER.y - 0.35,
      BLACK_HOLE_CENTER.z - -58.0,
    )

    this.material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: DOMAIN_PORTAL_VERT,
      fragmentShader: DOMAIN_PORTAL_FRAG,
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uMudraMap: { value: mudraTexture },
        uFluidDye: { value: fluidDyeTex },
        uTime: { value: 0 },
        uShatter: { value: 0 },
        uOrbitMix: { value: 0 },
        uTremble: { value: 0 },
        uHoleLocal: { value: holeLocal },
        uOpacity: { value: 0 },
        uCrackGlow: { value: 0.3 },
        uShatteredMode: { value: 0 },
      },
    })

    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.mesh.position.set(0, 0.35, -58.0)
    this.mesh.visible = false
    this.mesh.frustumCulled = false
  }

  setMudraTexture(tex: THREE.Texture): void {
    this.material.uniforms.uMudraMap!.value = tex
  }

  update(
    camera: THREE.PerspectiveCamera,
    fluidDyeTex: THREE.Texture,
    scroll: number,
    pointerX: number,
    pointerY: number,
    timeSec: number,
    dtSec: number,
    domainTriggered: boolean,
    isPortrait: boolean,
  ): void {
    const enter = Math.max(0, Math.min(1, (scroll - 0.68) / 0.06))
    const calmExit = 1.0 - Math.max(0, Math.min(1, (scroll - 0.93) / 0.06))
    const vis = enter * calmExit

    this.mesh.visible = vis > 0.01
    if (!this.mesh.visible) return

    const targetShatter = domainTriggered ? 1.0 : 0.0
    const damp = 1 - Math.pow(1 - 0.075, Math.min(dtSec, 0.05) * 60)
    this.shatterProgress += (targetShatter - this.shatterProgress) * damp

    const orbitMix = Math.min(1.0, this.shatterProgress * 1.15)
    const burst = Math.sin(Math.min(1.0, this.shatterProgress) * Math.PI) * 1.25

    this.mesh.scale.setScalar(isPortrait && orbitMix < 0.3 ? 0.66 : 1.0)
    this.mesh.position.y = (isPortrait && orbitMix < 0.3 ? 0.65 : 0.35) + Math.sin(timeSec * 0.7) * 0.04
    this.mesh.rotation.y = (1 - orbitMix) * pointerX * 0.08
    this.mesh.rotation.x = (1 - orbitMix) * -pointerY * 0.05

    const u = this.material.uniforms
    ;(u.uCamPos!.value as THREE.Vector3).copy(camera.position)
    u.uFluidDye!.value = fluidDyeTex
    u.uTime!.value = timeSec
    u.uShatter!.value = burst
    u.uOrbitMix!.value = orbitMix
    u.uTremble!.value = domainTriggered ? 0.0 : Math.max(0, (scroll - 0.70) * 6.0)
    u.uOpacity!.value = domainTriggered ? vis * 0.92 : vis
    u.uCrackGlow!.value = domainTriggered ? 1.35 : 0.32 + Math.max(0, Math.sin(timeSec * 3.4)) * 0.45
    u.uShatteredMode!.value = orbitMix
  }

  dispose(): void {
    this.geometry.dispose()
    this.material.dispose()
  }
}

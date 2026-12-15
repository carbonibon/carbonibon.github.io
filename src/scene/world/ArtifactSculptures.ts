import * as THREE from 'three'
import type { ArtifactIndex, VisualMode } from '../../engine/store'

export const ARTIFACT_POSITIONS: ReadonlyArray<readonly [number, number, number]> = [
  [-5.2, 2.25, -1.6], // 0: AXON-01
  [5.2, 2.25, -1.6], // 1: CARBON ENGINE
  [0.0, 2.25, -6.2], // 2: AI x PHYSICS
]

const AXON_LINES_VERT = /* glsl */ `
precision highp float;

in vec3 position;
in float aProgress;
in float aPhase;
in float aEdge;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

out float vProgress;
out float vPhase;
out float vEdge;

void main() {
  vProgress = aProgress;
  vPhase = aPhase;
  vEdge = aEdge;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const AXON_LINES_FRAG = /* glsl */ `
precision highp float;

in float vProgress;
in float vPhase;
in float vEdge;

uniform float uTime;
uniform float uHighlight;
uniform float uVisualMode;

out vec4 fragColor;

void main() {
  float speed = mix(0.28, 0.62, uHighlight) * (0.72 + 0.56 * fract(vPhase * 7.31));
  float travel = fract(uTime * speed + vPhase);
  float dist = abs(vProgress - travel);
  dist = min(dist, 1.0 - dist);

  // Crisp traveling synaptic action-potential spike + trailing depolarization tail
  float pulse = exp(-pow(dist * 12.0, 2.0));
  float trail = exp(-pow(dist * 4.4, 2.0)) * 0.28;

  float baseLine = mix(0.15, 0.30, uHighlight);
  float intensity = (baseLine + (pulse * 1.85 + trail) * mix(0.90, 1.50, uHighlight)) * (0.32 + 0.68 * vEdge);

  vec3 baseCol = vec3(0.66, 0.74, 0.88);
  vec3 pulseCol = vec3(1.62, 1.68, 1.82);
  if (uVisualMode > 0.5 && uVisualMode < 1.5) {
    baseCol = vec3(0.56, 0.60, 0.66);
    pulseCol = vec3(1.88, 1.90, 1.96);
  } else if (uVisualMode >= 1.5) {
    baseCol = vec3(0.48, 0.70, 0.98);
    pulseCol = vec3(1.38, 1.64, 2.02);
  }

  vec3 col = mix(baseCol, pulseCol, clamp(pulse, 0.0, 1.0));
  float alpha = clamp(intensity, 0.0, 1.0);
  fragColor = vec4(col, alpha);
}
`

const SYNAPSE_NODES_VERT = /* glsl */ `
precision highp float;

in vec3 position;
in float aPhase;
in float aSize;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uHighlight;

out float vGlow;

void main() {
  float speed = mix(0.28, 0.62, uHighlight) * (0.72 + 0.56 * fract(aPhase * 7.31));
  float cycle = fract(uTime * speed + aPhase);
  float fire = exp(-pow(min(cycle, 1.0 - cycle) * 9.5, 2.0));
  vGlow = 0.28 + fire * 0.92;

  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  float depth = max(-mvPos.z, 1.4);
  float ptSize = aSize * (0.85 + 0.45 * fire) * (22.0 / depth);
  gl_PointSize = clamp(ptSize, 2.0, 13.0);
  gl_Position = projectionMatrix * mvPos;
}
`

const SYNAPSE_NODES_FRAG = /* glsl */ `
precision highp float;

in float vGlow;

uniform float uHighlight;
uniform float uVisualMode;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  if (r2 > 1.0) discard;

  float core = exp(-r2 * 7.5);
  float halo = exp(-r2 * 2.6) * 0.45;
  float intensity = (core + halo) * vGlow * mix(0.85, 1.42, uHighlight);

  vec3 col = vec3(1.42, 1.48, 1.64);
  if (uVisualMode > 0.5 && uVisualMode < 1.5) {
    col = vec3(1.75, 1.78, 1.85);
  } else if (uVisualMode >= 1.5) {
    col = vec3(1.12, 1.46, 1.95);
  }

  float alpha = clamp(intensity, 0.0, 1.0);
  fragColor = vec4(col, alpha);
}
`

const CRYSTAL_LATTICE_VERT = /* glsl */ `
precision highp float;

in vec3 position;
in float aLayer;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

out float vLayer;
out vec3 vLocalPos;

void main() {
  vLayer = aLayer;
  vLocalPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const CRYSTAL_LATTICE_FRAG = /* glsl */ `
precision highp float;

in float vLayer;
in vec3 vLocalPos;

uniform float uTime;
uniform float uHighlight;
uniform float uVisualMode;

out vec4 fragColor;

void main() {
  float wave = 0.5 + 0.5 * sin(vLocalPos.y * 7.5 - uTime * 2.4 + vLayer * 2.1);
  float shimmer = mix(0.62, 1.42, wave) * mix(0.95, 1.55, uHighlight);

  vec3 col = mix(vec3(0.84, 0.90, 1.02), vec3(1.65, 1.72, 1.86), vLayer * 0.6 + wave * 0.4);
  if (uVisualMode >= 1.5) {
    col = mix(vec3(0.62, 0.80, 1.04), vec3(1.48, 1.70, 2.04), wave);
  } else if (uVisualMode > 0.5) {
    col = mix(vec3(0.74, 0.76, 0.82), vec3(1.85, 1.88, 1.94), wave);
  }

  float alpha = clamp(mix(0.42, 0.95, vLayer) * shimmer, 0.0, 1.0);
  fragColor = vec4(col, alpha);
}
`

const FLAMM_LINES_VERT = /* glsl */ `
precision highp float;

in vec3 position;
in float aRadialT;
in float aKind;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

out float vRadialT;
out float vKind;
out vec3 vLocalPos;

void main() {
  vRadialT = aRadialT;
  vKind = aKind;
  vLocalPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const FLAMM_LINES_FRAG = /* glsl */ `
precision highp float;

in float vRadialT;
in float vKind;
in vec3 vLocalPos;

uniform float uTime;
uniform float uHighlight;
uniform float uVisualMode;

out vec4 fragColor;

void main() {
  vec3 col;
  float alpha;

  if (vKind > 0.5) {
    // Tilted relativistic photon ring with subtle orbital Doppler asymmetry
    float ang = atan(vLocalPos.z, vLocalPos.x);
    float doppler = 0.70 + 0.30 * sin(ang - uTime * 1.45);
    float boost = mix(1.05, 1.60, uHighlight);
    col = vec3(1.44, 1.50, 1.64) * doppler * boost;
    if (uVisualMode >= 1.5) {
      col = vec3(0.98, 1.28, 1.78) * doppler * boost;
    }
    alpha = clamp(0.72 + 0.28 * doppler, 0.0, 1.0);
  } else {
    // Flamm's paraboloid spacetime gravity well contour curves
    float throatGlow = pow(1.0 - clamp(vRadialT, 0.0, 1.0), 1.45);
    float gravWave = 0.5 + 0.5 * sin(vRadialT * 14.0 - uTime * 2.2);
    float rimFade = smoothstep(1.0, 0.82, vRadialT);
    float energy = (0.18 + throatGlow * 0.74 + gravWave * 0.18 * throatGlow) * mix(0.95, 1.42, uHighlight);

    vec3 outerCol = vec3(0.46, 0.50, 0.62);
    vec3 innerCol = vec3(1.32, 1.38, 1.52);
    if (uVisualMode >= 1.5) {
      outerCol = vec3(0.38, 0.54, 0.76);
      innerCol = vec3(1.08, 1.36, 1.80);
    } else if (uVisualMode > 0.5) {
      outerCol = vec3(0.34, 0.36, 0.42);
      innerCol = vec3(1.56, 1.60, 1.68);
    }

    col = mix(outerCol, innerCol, throatGlow);
    alpha = clamp(energy * (0.28 + 0.72 * rimFade), 0.0, 1.0);
  }

  fragColor = vec4(col, alpha);
}
`

const PHOTON_CORONA_VERT = /* glsl */ `
precision highp float;

in vec3 position;
in vec3 normal;

uniform mat4 modelMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

out vec3 vWorldPos;
out vec3 vWorldNormal;
out vec3 vLocalPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vLocalPos = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const PHOTON_CORONA_FRAG = /* glsl */ `
precision highp float;

in vec3 vWorldPos;
in vec3 vWorldNormal;
in vec3 vLocalPos;

uniform vec3 cameraPosition;
uniform float uTime;
uniform float uVisibility;
uniform float uAttract;
uniform float uVisualMode;

out vec4 fragColor;

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);
  float ndotv = clamp(dot(N, V), 0.0, 1.0);
  float rim = 1.0 - ndotv;

  // Inner black sphere r = 1.92 inside r = 2.09 corona -> exact tangent limb at sqrt(1 - (1.92/2.09)^2) = 0.395
  float photonRing = exp(-pow((ndotv - 0.395) * 23.0, 2.0));
  // Tight, clean Fresnel corona (pow(rim, 3.2)) that vanishes cleanly before the outer accretion disk
  float outerHalo = pow(rim, 3.2) * smoothstep(0.0, 0.26, ndotv) * smoothstep(0.55, 0.35, ndotv);

  // Subtle azimuthal relativistic lensing plasma shimmer (Cartesian rot, no polar seam)
  float spin = uTime * (0.55 + uAttract * 1.65);
  float cs = cos(spin);
  float sn = sin(spin);
  vec2 rotXZ = vec2(vLocalPos.x * cs - vLocalPos.z * sn, vLocalPos.x * sn + vLocalPos.z * cs);
  float shimmer = 0.86 + 0.14 * sin(rotXZ.x * 5.0 + vLocalPos.y * 4.0) * cos(rotXZ.y * 5.0 - uTime * 0.9);
  float doppler = 0.88 + 0.22 * rotXZ.x;

  float energy = (photonRing * 1.85 + outerHalo * 0.62) * shimmer * doppler * (1.0 + uAttract * 0.50) * uVisibility;

  vec3 col = mix(vec3(0.76, 0.82, 0.94), vec3(1.52, 1.56, 1.66), clamp(photonRing, 0.0, 1.0));
  if (uVisualMode > 0.5 && uVisualMode < 1.5) {
    col = mix(vec3(0.68, 0.70, 0.76), vec3(1.82, 1.84, 1.90), clamp(photonRing, 0.0, 1.0));
  } else if (uVisualMode >= 1.5) {
    col = mix(vec3(0.48, 0.72, 1.05), vec3(1.36, 1.64, 2.02), clamp(photonRing, 0.0, 1.0));
  }

  float alpha = clamp(energy, 0.0, 1.0);
  fragColor = vec4(col, alpha);
}
`

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

function modeToFloat(mode: VisualMode): number {
  if (mode === 'noir') return 1
  if (mode === 'wire') return 2
  return 0
}

/** Deterministic PRNG (Mulberry32) so all procedural geometry is 100% reproducible. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Welds a non-indexed BufferGeometry (like Three.js IcosahedronGeometry) into an indexed
 * geometry with shared vertices so computeVertexNormals() yields silky smooth shading.
 */
function weldIndexedGeometry(src: THREE.BufferGeometry, tolerance = 1e-4): THREE.BufferGeometry {
  const pos = src.getAttribute('position') as THREE.BufferAttribute
  const invTol = 1 / tolerance
  const map = new Map<string, number>()
  const uniquePositions: number[] = []
  const indices = new Uint32Array(pos.count)

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    const key = `${Math.round(x * invTol)}_${Math.round(y * invTol)}_${Math.round(z * invTol)}`
    let idx = map.get(key)
    if (idx === undefined) {
      idx = uniquePositions.length / 3
      uniquePositions.push(x, y, z)
      map.set(key, idx)
    }
    indices[i] = idx
  }

  const out = new THREE.BufferGeometry()
  out.setAttribute('position', new THREE.Float32BufferAttribute(uniquePositions, 3))
  out.setIndex(new THREE.BufferAttribute(indices, 1))
  return out
}

/**
 * Merges multiple indexed BufferGeometries (position + normal + color) preserving shared
 * vertex indices so smooth cortical normals remain unbroken across the combined mesh.
 */
function mergeIndexedGeometries(geos: readonly THREE.BufferGeometry[]): THREE.BufferGeometry {
  let totalVerts = 0
  let totalIndices = 0
  for (let i = 0; i < geos.length; i++) {
    const g = geos[i]!
    totalVerts += g.getAttribute('position').count
    totalIndices += g.index ? g.index.count : g.getAttribute('position').count
  }

  const mergedPos = new Float32Array(totalVerts * 3)
  const mergedNorm = new Float32Array(totalVerts * 3)
  const mergedColor = new Float32Array(totalVerts * 3)
  const mergedIdx = new Uint32Array(totalIndices)

  let vOffset = 0
  let iOffset = 0

  for (let i = 0; i < geos.length; i++) {
    const g = geos[i]!
    const pos = g.getAttribute('position') as THREE.BufferAttribute
    const norm = g.getAttribute('normal') as THREE.BufferAttribute
    const col = g.getAttribute('color') as THREE.BufferAttribute
    const idx = g.index

    mergedPos.set(pos.array as Float32Array, vOffset * 3)
    mergedNorm.set(norm.array as Float32Array, vOffset * 3)
    mergedColor.set(col.array as Float32Array, vOffset * 3)

    if (idx) {
      for (let k = 0; k < idx.count; k++) {
        mergedIdx[iOffset + k] = idx.getX(k) + vOffset
      }
      iOffset += idx.count
    } else {
      for (let k = 0; k < pos.count; k++) {
        mergedIdx[iOffset + k] = vOffset + k
      }
      iOffset += pos.count
    }
    vOffset += pos.count
  }

  const out = new THREE.BufferGeometry()
  out.setAttribute('position', new THREE.BufferAttribute(mergedPos, 3))
  out.setAttribute('normal', new THREE.BufferAttribute(mergedNorm, 3))
  out.setAttribute('color', new THREE.BufferAttribute(mergedColor, 3))
  out.setIndex(new THREE.BufferAttribute(mergedIdx, 1))
  out.computeBoundingSphere()
  return out
}

/**
 * Computes organic cortical surface point + normalized ridge height [0..1] on either
 * cerebral hemisphere (side = -1 left, +1 right) from unit sphere direction (ux, uy, uz).
 */
function sampleCortexPoint(
  ux: number,
  uy: number,
  uz: number,
  side: -1 | 1,
  out: THREE.Vector3,
): number {
  const r = 0.98
  let px = ux * r
  let py = uy * r
  let pz = uz * r

  // Anatomical lobe proportions: laterally compact, elongated frontal-occipital, arched crown
  px *= 0.66
  py *= 0.88
  pz *= 1.18

  // Subtle frontal taper (+Z), occipital rounding (-Z), and temporal lobe swell
  const frontalTaper = 1.0 - 0.13 * Math.max(0, uz)
  px *= frontalTaper
  const temporalBulge = Math.exp(-Math.pow((uy + 0.30) * 2.5, 2) - Math.pow((uz - 0.06) * 2.1, 2))
  px += side * temporalBulge * 0.13
  // Subtle underside cerebellar tuck toward rear-inferior
  const underTuck = Math.exp(-Math.pow((uy + 0.65) * 2.4, 2) - Math.pow((uz + 0.48) * 2.0, 2))
  py += underTuck * 0.08

  // Flatten medial wall facing the longitudinal interhemispheric fissure
  const medialSign = px * side
  let outerMask = 1.0
  if (medialSign < 0) {
    px *= 0.22
    outerMask = 0.24
  } else {
    outerMask = smoothstep(0.0, 0.26, medialSign)
  }

  // Smooth multi-frequency domain-warped cortical gyri & sulci folding
  const wx = px * 3.15 + 0.44 * Math.sin(py * 3.9 + pz * 2.4 + side * 0.35)
  const wy = py * 3.15 + 0.44 * Math.cos(pz * 3.5 - px * 2.7)
  const wz = pz * 3.15 + 0.44 * Math.sin(px * 3.6 + py * 2.9 - side * 0.25)

  const f1 = Math.sin(wx * 1.42 + Math.cos(wy * 1.72 + wz * 1.32))
  const f2 = Math.cos(wy * 2.08 - Math.sin(wz * 1.88 - wx * 1.58))
  const f3 = Math.sin(wz * 2.95 + wx * 2.18) * 0.38
  const raw = Math.abs(f1 * 0.54 + f2 * 0.34 + f3 * 0.22)

  // Smooth rounded gyri crowns with crisp recessed sulci valleys (C1-smooth sqrt avoids sharp kinks)
  const smoothAbs = Math.sqrt(raw * raw + 0.018)
  const ridge = THREE.MathUtils.clamp(1.0 - Math.pow(smoothAbs, 0.78), 0, 1)
  const disp = (ridge - 0.50) * 0.125 * outerMask

  px += ux * disp + side * 0.355
  py += uy * disp + 0.02
  pz += uz * disp

  out.set(px, py, pz)
  return ridge * outerMask + (1 - outerMask) * 0.38
}

/**
 * Builds high-resolution smooth-shaded indexed bilateral cerebral hemispheres (NO plinth disc!)
 * with vertex-color sulcus cavity darkening for rich sculptural cortical depth.
 */
function buildAxonHemispheresGeometry(): THREE.BufferGeometry {
  // IcosahedronGeometry(0.96, 14) -> 2,252 welded vertices / 4,500 smooth triangles per hemisphere
  const baseSphereRaw = new THREE.IcosahedronGeometry(0.96, 14)
  const baseSphereIndexed = weldIndexedGeometry(baseSphereRaw)
  baseSphereRaw.dispose()

  const parts: THREE.BufferGeometry[] = []
  const tmp = new THREE.Vector3()

  for (const side of [-1, 1] as const) {
    const hemi = baseSphereIndexed.clone()
    const pos = hemi.getAttribute('position') as THREE.BufferAttribute
    const colors = new Float32Array(pos.count * 3)

    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i)
      const vy = pos.getY(i)
      const vz = pos.getZ(i)
      const len = Math.hypot(vx, vy, vz) || 1
      const ridge = sampleCortexPoint(vx / len, vy / len, vz / len, side, tmp)
      pos.setXYZ(i, tmp.x, tmp.y, tmp.z)

      // Darken recessed sulci grooves, brighten brushed titanium gyri crowns
      const ao = THREE.MathUtils.lerp(0.24, 1.05, smoothstep(0.14, 0.78, ridge))
      colors[i * 3] = ao * 0.96
      colors[i * 3 + 1] = ao * 0.99
      colors[i * 3 + 2] = ao * 1.05
    }

    pos.needsUpdate = true
    hemi.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    hemi.computeVertexNormals()
    parts.push(hemi)
  }

  baseSphereIndexed.dispose()
  const merged = mergeIndexedGeometries(parts)
  for (let i = 0; i < parts.length; i++) {
    parts[i]?.dispose()
  }
  return merged
}

/**
 * Builds 280 ultra-fine luminous geodesic synaptic axon curves AND 240 cortical synaptic node
 * points anchored at their cortical terminals so fibers and nodes fire in visual lockstep.
 */
function buildAxonConnectomeGeometries(): {
  linesGeometry: THREE.BufferGeometry
  nodesGeometry: THREE.BufferGeometry
} {
  const rand = mulberry32(0x41584f4e) // "AXON"
  const arcCount = 280
  const segsPerArc = 12
  const totalVerts = arcCount * segsPerArc * 2

  const positions = new Float32Array(totalVerts * 3)
  const progresses = new Float32Array(totalVerts)
  const phases = new Float32Array(totalVerts)
  const edges = new Float32Array(totalVerts)

  const nodeCount = 240
  const nodePositions = new Float32Array(nodeCount * 3)
  const nodePhases = new Float32Array(nodeCount)
  const nodeSizes = new Float32Array(nodeCount)
  let nodeCursor = 0

  const p0 = new THREE.Vector3()
  const p1 = new THREE.Vector3()
  const mid = new THREE.Vector3()
  const cur = new THREE.Vector3()
  const prev = new THREE.Vector3()
  const center = new THREE.Vector3(0, 0.02, 0)
  const dirA = new THREE.Vector3()
  const dirB = new THREE.Vector3()
  const liftDir = new THREE.Vector3()

  const randomUnitDir = (target: THREE.Vector3, side: -1 | 1): void => {
    const u = rand() * 2 - 1
    const phi = rand() * Math.PI * 2
    const r = Math.sqrt(Math.max(0, 1 - u * u))
    let ux = r * Math.cos(phi)
    const uy = u * 0.88 + 0.06
    const uz = r * Math.sin(phi)
    if (ux * side < -0.12) ux = -ux
    target.set(ux, uy, uz).normalize()
  }

  let vIdx = 0
  for (let a = 0; a < arcCount; a++) {
    const isBridge = a % 3 === 0
    const sideA: -1 | 1 = a % 2 === 0 ? -1 : 1
    const sideB: -1 | 1 = isBridge ? (sideA === -1 ? 1 : -1) : sideA

    randomUnitDir(dirA, sideA)
    if (isBridge) {
      // Trans-callosal inter-hemispheric arch connecting mirrored cortical lobes
      dirB.set(-dirA.x, dirA.y + (rand() - 0.5) * 0.34, dirA.z + (rand() - 0.5) * 0.44).normalize()
    } else {
      // Intra-hemispheric cortical association tract
      dirB
        .set(
          dirA.x + (rand() - 0.5) * 0.72,
          dirA.y + (rand() - 0.5) * 0.82,
          dirA.z + (rand() - 0.5) * 1.12,
        )
        .normalize()
    }

    sampleCortexPoint(dirA.x, dirA.y, dirA.z, sideA, p0)
    sampleCortexPoint(dirB.x, dirB.y, dirB.z, sideB, p1)

    // Lift terminal slightly off the cortical surface so filaments & nodes never z-fight the cortex
    liftDir.subVectors(p0, center).normalize()
    p0.addScaledVector(liftDir, 0.018)
    liftDir.subVectors(p1, center).normalize()
    p1.addScaledVector(liftDir, 0.018)

    mid.addVectors(p0, p1).multiplyScalar(0.5)
    const lift = isBridge ? 0.20 + rand() * 0.19 : 0.09 + rand() * 0.13
    liftDir.subVectors(mid, center)
    if (liftDir.lengthSq() < 1e-4) liftDir.set(0, 1, 0)
    liftDir.normalize()
    mid.addScaledVector(liftDir, lift)

    const phase = rand()

    // Register cortical synaptic terminal nodes in lockstep with axon phases
    if (nodeCursor < nodeCount) {
      const anchor = a % 2 === 0 ? p0 : p1
      nodePositions[nodeCursor * 3] = anchor.x
      nodePositions[nodeCursor * 3 + 1] = anchor.y
      nodePositions[nodeCursor * 3 + 2] = anchor.z
      nodePhases[nodeCursor] = phase
      nodeSizes[nodeCursor] = 1.6 + rand() * 1.8
      nodeCursor++
    }

    for (let s = 0; s <= segsPerArc; s++) {
      const t = s / segsPerArc
      const inv = 1 - t
      cur.set(
        inv * inv * p0.x + 2 * inv * t * mid.x + t * t * p1.x,
        inv * inv * p0.y + 2 * inv * t * mid.y + t * t * p1.y,
        inv * inv * p0.z + 2 * inv * t * mid.z + t * t * p1.z,
      )

      if (s > 0) {
        const t0 = (s - 1) / segsPerArc
        const t1 = t

        positions[vIdx * 3] = prev.x
        positions[vIdx * 3 + 1] = prev.y
        positions[vIdx * 3 + 2] = prev.z
        progresses[vIdx] = t0
        phases[vIdx] = phase
        edges[vIdx] = Math.sin(t0 * Math.PI)
        vIdx++

        positions[vIdx * 3] = cur.x
        positions[vIdx * 3 + 1] = cur.y
        positions[vIdx * 3 + 2] = cur.z
        progresses[vIdx] = t1
        phases[vIdx] = phase
        edges[vIdx] = Math.sin(t1 * Math.PI)
        vIdx++
      }

      prev.copy(cur)
    }
  }

  const linesGeometry = new THREE.BufferGeometry()
  linesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  linesGeometry.setAttribute('aProgress', new THREE.BufferAttribute(progresses, 1))
  linesGeometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1))
  linesGeometry.setAttribute('aEdge', new THREE.BufferAttribute(edges, 1))
  linesGeometry.computeBoundingSphere()

  const nodesGeometry = new THREE.BufferGeometry()
  nodesGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3))
  nodesGeometry.setAttribute('aPhase', new THREE.BufferAttribute(nodePhases, 1))
  nodesGeometry.setAttribute('aSize', new THREE.BufferAttribute(nodeSizes, 1))
  nodesGeometry.computeBoundingSphere()

  return { linesGeometry, nodesGeometry }
}

/**
 * Builds a precision CNC-chamfered octagonal-band gimbal torus of unit major radius.
 * Hard-faceted profile normals across the 8 bevel faces + smooth angular interpolation around the ring.
 */
function buildChamferedGimbalRingGeometry(): THREE.BufferGeometry {
  const majorR = 1.0
  const radialSegs = 84
  const dr = 0.068
  const dz = 0.036
  const ch = 0.015

  const profile: ReadonlyArray<readonly [number, number]> = [
    [dr, -dz + ch],
    [dr, dz - ch],
    [dr - ch, dz],
    [-dr + ch, dz],
    [-dr, dz - ch],
    [-dr, -dz + ch],
    [-dr + ch, -dz],
    [dr - ch, -dz],
  ]

  const faceCount = profile.length
  const positions: number[] = []
  const normals: number[] = []

  for (let f = 0; f < faceCount; f++) {
    const p0 = profile[f]!
    const p1 = profile[(f + 1) % faceCount]!

    const segR = p1[0] - p0[0]
    const segZ = p1[1] - p0[1]
    const nLen = Math.hypot(segZ, -segR) || 1
    const nr = segZ / nLen
    const nz = -segR / nLen

    for (let s = 0; s < radialSegs; s++) {
      const u0 = (s / radialSegs) * Math.PI * 2
      const u1 = ((s + 1) / radialSegs) * Math.PI * 2

      const c0 = Math.cos(u0)
      const s0 = Math.sin(u0)
      const c1 = Math.cos(u1)
      const s1 = Math.sin(u1)

      const r0 = majorR + p0[0]
      const r1 = majorR + p1[0]
      const z0 = p0[1]
      const z1 = p1[1]

      const ax = r0 * c0
      const ay = r0 * s0
      const az = z0

      const bx = r0 * c1
      const by = r0 * s1
      const bz = z0

      const cx = r1 * c1
      const cy = r1 * s1
      const cz = z1

      const dx = r1 * c0
      const dy = r1 * s0
      const dzPos = z1

      const n0x = nr * c0
      const n0y = nr * s0
      const n0z = nz

      const n1x = nr * c1
      const n1y = nr * s1
      const n1z = nz

      positions.push(ax, ay, az, bx, by, bz, cx, cy, cz)
      normals.push(n0x, n0y, n0z, n1x, n1y, n1z, n1x, n1y, n1z)

      positions.push(ax, ay, az, cx, cy, cz, dx, dy, dzPos)
      normals.push(n0x, n0y, n0z, n1x, n1y, n1z, n0x, n0y, n0z)
    }
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1.8)
  return geo
}

function buildCrystalCoreGeometry(): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(0.55, 0)
  geo.scale(0.92, 1.24, 0.92)
  const out = geo.index ? geo.toNonIndexed() : geo
  if (out !== geo) {
    geo.dispose()
  }
  out.computeVertexNormals()
  out.computeBoundingSphere()
  return out
}

function buildCrystalLatticeGeometry(crystalGeo: THREE.BufferGeometry): THREE.BufferGeometry {
  const positions: number[] = []
  const layers: number[] = []

  // Outer crystal facet highlight wireframe (scaled 1.035x so crisp silver bevels trace every cut facet)
  const outerEdges = new THREE.EdgesGeometry(crystalGeo, 1)
  const outerPos = outerEdges.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < outerPos.count; i++) {
    positions.push(outerPos.getX(i) * 1.035, outerPos.getY(i) * 1.035, outerPos.getZ(i) * 1.035)
    layers.push(0.68)
  }
  outerEdges.dispose()

  // Suspended inner dual octahedron optical cage + axial struts
  const innerOct = new THREE.OctahedronGeometry(0.38, 0)
  innerOct.scale(0.88, 1.24, 0.88)
  const innerEdges = new THREE.EdgesGeometry(innerOct, 1)
  const innerPos = innerEdges.getAttribute('position') as THREE.BufferAttribute
  for (let i = 0; i < innerPos.count; i++) {
    positions.push(innerPos.getX(i), innerPos.getY(i), innerPos.getZ(i))
    layers.push(1.0)
  }
  innerEdges.dispose()
  innerOct.dispose()

  const axes: ReadonlyArray<readonly [number, number, number]> = [
    [0, 0.72, 0],
    [0, -0.72, 0],
    [0.52, 0, 0],
    [-0.52, 0, 0],
    [0, 0, 0.52],
    [0, 0, -0.52],
  ]
  for (let i = 0; i < axes.length; i += 2) {
    const a = axes[i]!
    const b = axes[i + 1]!
    positions.push(a[0], a[1], a[2], b[0], b[1], b[2])
    layers.push(1.0, 1.0)
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('aLayer', new THREE.Float32BufferAttribute(layers, 1))
  geo.computeBoundingSphere()
  return geo
}

/**
 * Builds Flamm's Paraboloid Spacetime Gravity Well (r = 0.56 .. 2.55) + tilted double photon ring
 * in ONE merged LineSegments BufferGeometry.
 */
function buildFlammParaboloidGeometry(): THREE.BufferGeometry {
  const rs = 0.56
  const rMax = 2.55
  const yThroat = -1.28
  const ySpan = 1.78

  const flammY = (r: number): number => {
    const t = Math.max(0, (r - rs) / (rMax - rs))
    return yThroat + ySpan * Math.sqrt(t)
  }

  const positions: number[] = []
  const radialTs: number[] = []
  const kinds: number[] = []

  const pushSeg = (
    ax: number,
    ay: number,
    az: number,
    ta: number,
    bx: number,
    by: number,
    bz: number,
    tb: number,
    kind: number,
  ): void => {
    positions.push(ax, ay, az, bx, by, bz)
    radialTs.push(ta, tb)
    kinds.push(kind, kind)
  }

  // 16 concentric gravitational contour rings
  const ringCount = 16
  const ringSegs = 64
  for (let ri = 0; ri < ringCount; ri++) {
    const u = ri / (ringCount - 1)
    const radialT = u * u
    const r = rs + (rMax - rs) * radialT
    const y = flammY(r)

    for (let s = 0; s < ringSegs; s++) {
      const a0 = (s / ringSegs) * Math.PI * 2
      const a1 = ((s + 1) / ringSegs) * Math.PI * 2
      pushSeg(
        Math.cos(a0) * r,
        y,
        Math.sin(a0) * r,
        radialT,
        Math.cos(a1) * r,
        y,
        Math.sin(a1) * r,
        radialT,
        0,
      )
    }
  }

  // 24 radial meridian geodesics with relativistic Kerr frame-dragging spiral twist
  const meridianCount = 24
  const meridianSteps = 22
  for (let m = 0; m < meridianCount; m++) {
    const baseTheta = (m / meridianCount) * Math.PI * 2
    for (let st = 0; st < meridianSteps; st++) {
      const u0 = st / meridianSteps
      const u1 = (st + 1) / meridianSteps
      const t0 = u0 * u0
      const t1 = u1 * u1
      const r0 = rs + (rMax - rs) * t0
      const r1 = rs + (rMax - rs) * t1
      const y0 = flammY(r0)
      const y1 = flammY(r1)
      const twist0 = baseTheta + 0.36 * (1 - u0) * (1 - u0)
      const twist1 = baseTheta + 0.36 * (1 - u1) * (1 - u1)

      pushSeg(
        Math.cos(twist0) * r0,
        y0,
        Math.sin(twist0) * r0,
        t0,
        Math.cos(twist1) * r1,
        y1,
        Math.sin(twist1) * r1,
        t1,
        0,
      )
    }
  }

  // Tilted luminous relativistic photon ring encircling central gravitational mass at (0, 0.26, 0)
  const tiltQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.42, 0.15, -0.28))
  const v0 = new THREE.Vector3()
  const v1 = new THREE.Vector3()
  const photonSegs = 72
  const photonRadii = [0.92, 1.02] as const

  for (let pr = 0; pr < photonRadii.length; pr++) {
    const rad = photonRadii[pr]!
    for (let s = 0; s < photonSegs; s++) {
      const a0 = (s / photonSegs) * Math.PI * 2
      const a1 = ((s + 1) / photonSegs) * Math.PI * 2
      v0.set(Math.cos(a0) * rad, 0, Math.sin(a0) * rad).applyQuaternion(tiltQuat)
      v1.set(Math.cos(a1) * rad, 0, Math.sin(a1) * rad).applyQuaternion(tiltQuat)
      pushSeg(v0.x, v0.y + 0.26, v0.z, 0, v1.x, v1.y + 0.26, v1.z, 0, 1)
    }
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('aRadialT', new THREE.Float32BufferAttribute(radialTs, 1))
  geo.setAttribute('aKind', new THREE.Float32BufferAttribute(kinds, 1))
  geo.computeBoundingSphere()
  return geo
}

export class ArtifactSculptures {
  readonly group = new THREE.Group()
  readonly hitMeshes: THREE.Mesh[] = []

  // Per-artifact scene roots and spin turntable groups
  private readonly artifactRoots: THREE.Group[] = []
  private readonly spinGroups: THREE.Group[] = []

  // Artifact 0: AXON-01
  private readonly axonBrainGeo: THREE.BufferGeometry
  private readonly axonBrainMat: THREE.MeshPhysicalMaterial
  private readonly axonLinesGeo: THREE.BufferGeometry
  private readonly axonLinesMat: THREE.RawShaderMaterial
  private readonly axonNodesGeo: THREE.BufferGeometry
  private readonly axonNodesMat: THREE.RawShaderMaterial

  // Artifact 1: CARBON ENGINE
  private readonly gimbalGeo: THREE.BufferGeometry
  private readonly gimbalMat: THREE.MeshPhysicalMaterial
  private readonly gimbalInstanced: THREE.InstancedMesh
  private readonly crystalGeo: THREE.BufferGeometry
  private readonly crystalMat: THREE.MeshPhysicalMaterial
  private readonly crystalMesh: THREE.Mesh
  private readonly crystalLatticeGeo: THREE.BufferGeometry
  private readonly crystalLatticeMat: THREE.RawShaderMaterial
  private readonly crystalGroup: THREE.Group

  // Artifact 2: AI x PHYSICS
  private readonly flammGeo: THREE.BufferGeometry
  private readonly flammMat: THREE.RawShaderMaterial
  private readonly gravitySphereGeo: THREE.SphereGeometry
  private readonly gravitySphereMat: THREE.MeshPhysicalMaterial
  private readonly gravityInstanced: THREE.InstancedMesh

  // Movement IV Central Event Horizon Singularity
  private readonly horizonGroup = new THREE.Group()
  private readonly horizonCoreGeo: THREE.SphereGeometry
  private readonly horizonCoreMat: THREE.MeshBasicMaterial
  private readonly horizonCoronaGeo: THREE.SphereGeometry
  private readonly horizonCoronaMat: THREE.RawShaderMaterial

  // Shared detached raycast bounding hit geometry & material (0 draw calls!)
  private readonly hitGeo: THREE.SphereGeometry
  private readonly hitMat: THREE.MeshBasicMaterial

  // Preallocated zero-GC animation state & scratch math
  private readonly dummy = new THREE.Object3D()
  private readonly idleAngles = new Float32Array(3)
  private readonly highlight = new Float32Array(3)
  private readonly inspectOverride = new Float32Array(3)
  private lastMode: VisualMode | null = null

  constructor() {
    this.group.name = 'artifact_sculptures_root'

    // Shared invisible raycast hit volumes (detached from scene = 0 draw calls!)
    this.hitGeo = new THREE.SphereGeometry(2.1, 12, 10)
    this.hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 })

    for (let i = 0; i < 3; i++) {
      const pos = ARTIFACT_POSITIONS[i]!
      const root = new THREE.Group()
      root.name = `artifact_root_${i}`
      root.position.set(pos[0], pos[1], pos[2])
      root.visible = false

      const spin = new THREE.Group()
      spin.name = `artifact_spin_${i}`
      root.add(spin)

      this.group.add(root)
      this.artifactRoots.push(root)
      this.spinGroups.push(spin)

      const hit = new THREE.Mesh(this.hitGeo, this.hitMat)
      hit.name = `artifact_hit_${i}`
      hit.userData.artifactIndex = i
      hit.position.set(pos[0], pos[1], pos[2])
      hit.visible = false
      hit.layers.disableAll()
      hit.updateMatrixWorld(true)
      this.hitMeshes.push(hit)
    }

    // -------------------------------------------------------------------------
    // Artifact 0: AXON-01 (Smooth Bilateral Cortex + 280 Axons + 240 Synapse Nodes)
    // -------------------------------------------------------------------------
    this.axonBrainGeo = buildAxonHemispheresGeometry()
    this.axonBrainMat = new THREE.MeshPhysicalMaterial({
      color: 0x222632,
      vertexColors: true,
      metalness: 0.72,
      roughness: 0.24,
      clearcoat: 0.9,
      clearcoatRoughness: 0.11,
      envMapIntensity: 1.9,
    })
    const axonBrainMesh = new THREE.Mesh(this.axonBrainGeo, this.axonBrainMat)
    axonBrainMesh.castShadow = true
    axonBrainMesh.receiveShadow = true
    this.spinGroups[0]!.add(axonBrainMesh)

    const connectome = buildAxonConnectomeGeometries()
    this.axonLinesGeo = connectome.linesGeometry
    this.axonLinesMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: AXON_LINES_VERT,
      fragmentShader: AXON_LINES_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uHighlight: { value: 0 },
        uVisualMode: { value: 0 },
      },
    })
    const axonLines = new THREE.LineSegments(this.axonLinesGeo, this.axonLinesMat)
    this.spinGroups[0]!.add(axonLines)

    this.axonNodesGeo = connectome.nodesGeometry
    this.axonNodesMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: SYNAPSE_NODES_VERT,
      fragmentShader: SYNAPSE_NODES_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uHighlight: { value: 0 },
        uVisualMode: { value: 0 },
      },
    })
    const axonNodes = new THREE.Points(this.axonNodesGeo, this.axonNodesMat)
    this.spinGroups[0]!.add(axonNodes)

    // -------------------------------------------------------------------------
    // Artifact 1: CARBON ENGINE (3 Instanced Gimbal Rings + Smoked Obsidian Core)
    // -------------------------------------------------------------------------
    this.gimbalGeo = buildChamferedGimbalRingGeometry()
    this.gimbalMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a1d26,
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.95,
    })
    this.gimbalInstanced = new THREE.InstancedMesh(this.gimbalGeo, this.gimbalMat, 3)
    this.gimbalInstanced.castShadow = true
    this.gimbalInstanced.receiveShadow = true
    this.gimbalInstanced.frustumCulled = false
    this.spinGroups[1]!.add(this.gimbalInstanced)

    this.crystalGroup = new THREE.Group()
    this.crystalGeo = buildCrystalCoreGeometry()
    this.crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x161922,
      metalness: 0.94,
      roughness: 0.07,
      ior: 1.52,
      reflectivity: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2.2,
      flatShading: true,
      emissive: 0x0c0f16,
      emissiveIntensity: 0.18,
    })
    this.crystalMesh = new THREE.Mesh(this.crystalGeo, this.crystalMat)
    this.crystalMesh.castShadow = true
    this.crystalGroup.add(this.crystalMesh)

    this.crystalLatticeGeo = buildCrystalLatticeGeometry(this.crystalGeo)
    this.crystalLatticeMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: CRYSTAL_LATTICE_VERT,
      fragmentShader: CRYSTAL_LATTICE_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uHighlight: { value: 0 },
        uVisualMode: { value: 0 },
      },
    })
    const crystalLattice = new THREE.LineSegments(this.crystalLatticeGeo, this.crystalLatticeMat)
    this.crystalGroup.add(crystalLattice)
    this.spinGroups[1]!.add(this.crystalGroup)

    // -------------------------------------------------------------------------
    // Artifact 2: AI x PHYSICS (Flamm's Paraboloid + Obsidian Core & 3 Orbits)
    // -------------------------------------------------------------------------
    this.flammGeo = buildFlammParaboloidGeometry()
    this.flammMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLAMM_LINES_VERT,
      fragmentShader: FLAMM_LINES_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uHighlight: { value: 0 },
        uVisualMode: { value: 0 },
      },
    })
    const flammLines = new THREE.LineSegments(this.flammGeo, this.flammMat)
    this.spinGroups[2]!.add(flammLines)

    this.gravitySphereGeo = new THREE.SphereGeometry(1.0, 28, 22)
    this.gravitySphereGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.25, 0), 2.5)
    this.gravitySphereMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.92,
      roughness: 0.13,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 2.15,
    })
    this.gravityInstanced = new THREE.InstancedMesh(this.gravitySphereGeo, this.gravitySphereMat, 4)
    this.gravityInstanced.castShadow = true
    this.gravityInstanced.receiveShadow = true
    this.gravityInstanced.frustumCulled = false

    const obsidianCol = new THREE.Color(0x0c0d12)
    const silverCol = new THREE.Color(0xebeef6)
    this.gravityInstanced.setColorAt(0, obsidianCol)
    this.gravityInstanced.setColorAt(1, silverCol)
    this.gravityInstanced.setColorAt(2, silverCol)
    this.gravityInstanced.setColorAt(3, silverCol)
    if (this.gravityInstanced.instanceColor) {
      this.gravityInstanced.instanceColor.needsUpdate = true
    }
    this.spinGroups[2]!.add(this.gravityInstanced)

    // -------------------------------------------------------------------------
    // Movement IV Central Event Horizon Singularity at (0, 2.65, 0)
    // -------------------------------------------------------------------------
    this.horizonGroup.name = 'event_horizon_singularity'
    this.horizonGroup.position.set(0, 2.65, 0)
    this.horizonGroup.visible = false

    this.horizonCoreGeo = new THREE.SphereGeometry(1.92, 48, 36)
    this.horizonCoreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color().setRGB(0.0005, 0.0005, 0.0008),
      fog: false,
    })
    const horizonCore = new THREE.Mesh(this.horizonCoreGeo, this.horizonCoreMat)
    this.horizonGroup.add(horizonCore)

    this.horizonCoronaGeo = new THREE.SphereGeometry(2.09, 56, 42)
    this.horizonCoronaMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: PHOTON_CORONA_VERT,
      fragmentShader: PHOTON_CORONA_FRAG,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.FrontSide,
      uniforms: {
        uTime: { value: 0 },
        uVisibility: { value: 0 },
        uAttract: { value: 0 },
        uVisualMode: { value: 0 },
      },
    })
    const horizonCorona = new THREE.Mesh(this.horizonCoronaGeo, this.horizonCoronaMat)
    this.horizonGroup.add(horizonCorona)
    this.group.add(this.horizonGroup)

    // Initialize instanced matrices cleanly before first draw
    this.updateGimbals(0, 0)
    this.updateGravitySpheres(0, 0)
  }

  private applyVisualMode(visualMode: VisualMode): void {
    const isWire = visualMode === 'wire'
    const isNoir = visualMode === 'noir'

    this.axonBrainMat.wireframe = isWire
    this.gimbalMat.wireframe = isWire
    this.crystalMat.wireframe = isWire
    this.gravitySphereMat.wireframe = isWire

    if (isWire) {
      this.axonBrainMat.color.setHex(0x889ab6)
      this.axonBrainMat.envMapIntensity = 1.35
      this.gimbalMat.color.setHex(0x9aa8c0)
      this.gimbalMat.envMapIntensity = 1.5
      this.crystalMat.color.setHex(0x6e84aa)
      this.crystalMat.emissiveIntensity = 0.42
    } else if (isNoir) {
      this.axonBrainMat.color.setHex(0x161820)
      this.axonBrainMat.envMapIntensity = 2.25
      this.gimbalMat.color.setHex(0x101218)
      this.gimbalMat.envMapIntensity = 2.35
      this.crystalMat.color.setHex(0x0f1118)
      this.crystalMat.emissiveIntensity = 0.14
    } else {
      this.axonBrainMat.color.setHex(0x222632)
      this.axonBrainMat.envMapIntensity = 1.9
      this.gimbalMat.color.setHex(0x1a1d26)
      this.gimbalMat.envMapIntensity = 1.95
      this.crystalMat.color.setHex(0x161922)
      this.crystalMat.emissiveIntensity = 0.18
    }
  }

  private updateGimbals(timeSec: number, energy: number): void {
    const speed = 1.0 + energy * 1.15

    this.dummy.position.set(0, 0, 0)
    this.dummy.rotation.set(timeSec * 0.26 * speed + 0.35, timeSec * 0.42 * speed, 0.18)
    this.dummy.scale.set(1.48, 1.48, 1.12)
    this.dummy.updateMatrix()
    this.gimbalInstanced.setMatrixAt(0, this.dummy.matrix)

    this.dummy.rotation.set(-timeSec * 0.54 * speed + 0.92, 0.45, timeSec * 0.36 * speed)
    this.dummy.scale.set(1.18, 1.18, 1.04)
    this.dummy.updateMatrix()
    this.gimbalInstanced.setMatrixAt(1, this.dummy.matrix)

    this.dummy.rotation.set(0.75, -timeSec * 0.72 * speed, -timeSec * 0.48 * speed)
    this.dummy.scale.set(0.89, 0.89, 0.94)
    this.dummy.updateMatrix()
    this.gimbalInstanced.setMatrixAt(2, this.dummy.matrix)

    this.gimbalInstanced.instanceMatrix.needsUpdate = true
  }

  private updateGravitySpheres(timeSec: number, energy: number): void {
    const speed = 1.0 + energy * 1.45

    this.dummy.position.set(0, 0.26, 0)
    this.dummy.rotation.set(0, timeSec * 0.2, 0)
    this.dummy.scale.setScalar(0.49)
    this.dummy.updateMatrix()
    this.gravityInstanced.setMatrixAt(0, this.dummy.matrix)

    const a1 = timeSec * 1.18 * speed + 0.4
    this.dummy.position.set(
      Math.cos(a1) * 1.16,
      0.26 + Math.sin(a1) * 0.38,
      Math.sin(a1) * 1.08,
    )
    this.dummy.scale.setScalar(0.145)
    this.dummy.updateMatrix()
    this.gravityInstanced.setMatrixAt(1, this.dummy.matrix)

    const a2 = -timeSec * 0.84 * speed + 2.35
    this.dummy.position.set(
      Math.cos(a2) * 1.56,
      0.26 + Math.cos(a2 * 1.15) * 0.46,
      Math.sin(a2) * 1.48,
    )
    this.dummy.scale.setScalar(0.12)
    this.dummy.updateMatrix()
    this.gravityInstanced.setMatrixAt(2, this.dummy.matrix)

    const a3 = timeSec * 0.62 * speed + 4.4
    this.dummy.position.set(
      Math.cos(a3) * 1.94,
      0.26 - Math.sin(a3 * 0.9) * 0.34,
      Math.sin(a3) * 1.86,
    )
    this.dummy.scale.setScalar(0.105)
    this.dummy.updateMatrix()
    this.gravityInstanced.setMatrixAt(3, this.dummy.matrix)

    this.gravityInstanced.instanceMatrix.needsUpdate = true
  }

  update(
    dtSec: number,
    timeSec: number,
    scroll: number,
    focusedArtifact: ArtifactIndex,
    inspectedArtifact: ArtifactIndex,
    hoveredArtifact: ArtifactIndex,
    inspectRotY: readonly [number, number, number],
    inspectRotX: readonly [number, number, number],
    attractStrength: number,
    visualMode: VisualMode,
  ): void {
    const dt = Math.min(Math.max(dtSec, 0), 0.05)
    const modeF = modeToFloat(visualMode)

    if (visualMode !== this.lastMode) {
      this.lastMode = visualMode
      this.applyVisualMode(visualMode)
    }

    const dampFactor = 1 - Math.exp(-dt * 8.0)

    // -------------------------------------------------------------------------
    // Update the 3 procedural sculptural artifacts (Movement III: 0.45..0.82)
    // -------------------------------------------------------------------------
    for (let i = 0; i < 3; i++) {
      const basePos = ARTIFACT_POSITIONS[i]!
      const root = this.artifactRoots[i]!
      const spin = this.spinGroups[i]!
      const hit = this.hitMeshes[i]!

      const isInspected = inspectedArtifact === i
      const isFocused = focusedArtifact === i
      const isHovered = hoveredArtifact === i

      // Smooth staggered emergence (0.45..0.52) and descent (0.76..0.82)
      const emergeStart = 0.45 + i * 0.012
      const emergeEnd = 0.496 + i * 0.012
      const descendStart = 0.76 + i * 0.008
      const descendEnd = 0.796 + i * 0.012

      const emerge = smoothstep(emergeStart, emergeEnd, scroll)
      const remain = 1 - smoothstep(descendStart, descendEnd, scroll)
      const scrollVis = emerge * remain

      const targetOverride = isInspected ? 1 : 0
      let curOverride = (this.inspectOverride[i] ?? 0) + (targetOverride - (this.inspectOverride[i] ?? 0)) * dampFactor
      if (targetOverride === 0 && curOverride < 0.005) curOverride = 0
      this.inspectOverride[i] = curOverride

      const vis = Math.max(scrollVis, curOverride)
      const visible = vis > 0.01
      const pickable = vis > 0.25
      root.visible = visible
      hit.visible = pickable
      if (pickable) {
        hit.layers.set(0)
      } else {
        hit.layers.disableAll()
      }

      const targetHi = isInspected ? 1.0 : isHovered ? 0.88 : isFocused ? 0.45 : 0.0
      const curHi = (this.highlight[i] ?? 0) + (targetHi - (this.highlight[i] ?? 0)) * dampFactor
      this.highlight[i] = curHi

      if (!visible) continue

      const easedVis = 1 - Math.pow(1 - vis, 3)
      const bobAmp = isInspected ? 0.035 : 0.085
      const bob = Math.sin(timeSec * 0.95 + i * 2.1) * bobAmp * easedVis
      const posY = THREE.MathUtils.lerp(-1.95, basePos[1], easedVis) + bob
      const hoverBoost = 1.0 + (isHovered && !isInspected ? 0.038 : 0.0) * curHi
      const scale = THREE.MathUtils.lerp(0.24, 1.0, easedVis) * hoverBoost

      root.position.set(basePos[0], posY, basePos[2])
      root.scale.setScalar(scale)

      const spinRate = isInspected ? 0.08 : 0.24 + curHi * 0.12
      const idleAngle = (this.idleAngles[i] ?? 0) + dt * spinRate
      this.idleAngles[i] = idleAngle

      const userY = inspectRotY[i] ?? 0
      const maxPitch = i === 2 ? 0.82 : 1.12
      const userX = THREE.MathUtils.clamp(inspectRotX[i] ?? 0, -maxPitch, maxPitch)
      spin.rotation.set(userX, idleAngle + userY, 0)

      hit.position.copy(root.position)
      hit.scale.setScalar(scale)
      hit.updateMatrixWorld(true)
    }

    // Update per-artifact shader uniforms & internal kinetic sub-assemblies
    const hi0 = Math.min(1, (this.highlight[0] ?? 0) + attractStrength * 0.45)
    const axonU = this.axonLinesMat.uniforms
    if (axonU.uTime) axonU.uTime.value = timeSec
    if (axonU.uHighlight) axonU.uHighlight.value = hi0
    if (axonU.uVisualMode) axonU.uVisualMode.value = modeF

    const nodesU = this.axonNodesMat.uniforms
    if (nodesU.uTime) nodesU.uTime.value = timeSec
    if (nodesU.uHighlight) nodesU.uHighlight.value = hi0
    if (nodesU.uVisualMode) nodesU.uVisualMode.value = modeF

    if (this.artifactRoots[1]?.visible) {
      const hi1 = Math.min(1, (this.highlight[1] ?? 0) + attractStrength * 0.55)
      this.updateGimbals(timeSec, hi1)
      this.crystalGroup.rotation.set(
        Math.sin(timeSec * 0.55) * 0.28,
        -timeSec * (0.45 + hi1 * 0.5),
        Math.cos(timeSec * 0.42) * 0.22,
      )
      const latticeU = this.crystalLatticeMat.uniforms
      if (latticeU.uTime) latticeU.uTime.value = timeSec
      if (latticeU.uHighlight) latticeU.uHighlight.value = hi1
      if (latticeU.uVisualMode) latticeU.uVisualMode.value = modeF
    }

    if (this.artifactRoots[2]?.visible) {
      const hi2 = Math.min(1, (this.highlight[2] ?? 0) + attractStrength * 0.65)
      this.updateGravitySpheres(timeSec, hi2)
      const flammU = this.flammMat.uniforms
      if (flammU.uTime) flammU.uTime.value = timeSec
      if (flammU.uHighlight) flammU.uHighlight.value = hi2
      if (flammU.uVisualMode) flammU.uVisualMode.value = modeF
    }

    // -------------------------------------------------------------------------
    // Update Movement IV Central Event Horizon Singularity (scroll 0.76..0.86)
    // -------------------------------------------------------------------------
    const horizonVis = smoothstep(0.76, 0.86, scroll)
    const showHorizon = horizonVis > 0.002 && inspectedArtifact === -1
    this.horizonGroup.visible = showHorizon

    if (showHorizon) {
      const easedScale = Math.max(0.01, horizonVis * (0.85 + 0.15 * horizonVis))
      const eclipseCalm = 1.0 - smoothstep(0.93, 1.0, scroll) * 0.18
      this.horizonGroup.scale.setScalar(easedScale)

      const coronaU = this.horizonCoronaMat.uniforms
      if (coronaU.uTime) coronaU.uTime.value = timeSec
      if (coronaU.uVisibility) coronaU.uVisibility.value = horizonVis * eclipseCalm
      if (coronaU.uAttract) coronaU.uAttract.value = attractStrength
      if (coronaU.uVisualMode) coronaU.uVisualMode.value = modeF
    }
  }

  dispose(): void {
    this.axonBrainGeo.dispose()
    this.axonBrainMat.dispose()
    this.axonLinesGeo.dispose()
    this.axonLinesMat.dispose()
    this.axonNodesGeo.dispose()
    this.axonNodesMat.dispose()

    this.gimbalInstanced.dispose()
    this.gimbalGeo.dispose()
    this.gimbalMat.dispose()
    this.crystalGeo.dispose()
    this.crystalMat.dispose()
    this.crystalLatticeGeo.dispose()
    this.crystalLatticeMat.dispose()

    this.flammGeo.dispose()
    this.flammMat.dispose()
    this.gravityInstanced.dispose()
    this.gravitySphereGeo.dispose()
    this.gravitySphereMat.dispose()

    this.horizonCoreGeo.dispose()
    this.horizonCoreMat.dispose()
    this.horizonCoronaGeo.dispose()
    this.horizonCoronaMat.dispose()

    this.hitGeo.dispose()
    this.hitMat.dispose()
  }
}

import * as THREE from 'three'
import type { VisualMode } from '../../engine/store'

const BLADE_COUNT = 64

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

function shortestAngleDiff(a: number, b: number): number {
  let d = a - b
  while (d > Math.PI) d -= Math.PI * 2
  while (d < -Math.PI) d += Math.PI * 2
  return d
}

/**
 * Builds a sleek tapered architectural obsidian fin resting strictly on y = 0..1.
 * Slightly slimmer profile with soft-blended chamfer edge normals so studio softbox
 * reflections graduate smoothly across adjacent blades instead of snapping binary black/white.
 */
function buildSleekArchitecturalFinGeometry(): THREE.BufferGeometry {
  const hwFront = 0.115
  const hwBack = 0.148
  const hd = 0.35
  const c = 0.046
  const inset = 0.036
  const bevelY = 0.955

  // 8-point slightly tapered chamfered fin profile in XZ, ordered CCW viewed from +Y
  const baseProfile: ReadonlyArray<readonly [number, number]> = [
    [-hwFront + c, hd],
    [hwFront - c, hd],
    [hwFront, hd - c],
    [hwBack, -hd + c],
    [hwBack - c, -hd],
    [-hwBack + c, -hd],
    [-hwBack, -hd + c],
    [-hwFront, hd - c],
  ]

  const topProfile: ReadonlyArray<readonly [number, number]> = baseProfile.map(([x, z]) => {
    const sx = x === 0 ? 0 : Math.sign(x) * Math.max(0.015, Math.abs(x) - inset)
    const sz = z === 0 ? 0 : Math.sign(z) * Math.max(0.015, Math.abs(z) - inset)
    return [sx, sz] as const
  })

  // Compute per-edge outward horizontal normals, then slightly blend corner normals across
  // adjacent edges (0.78 face + 0.22 neighbor) for subtle architectural micro-fillet sheen
  const count = baseProfile.length
  const edgeNormals: THREE.Vector3[] = []
  for (let i = 0; i < count; i++) {
    const j = (i + 1) % count
    const b0 = baseProfile[i]!
    const b1 = baseProfile[j]!
    const ex = b1[0] - b0[0]
    const ez = b1[1] - b0[1]
    // Outward normal for CCW edge (ex, 0, ez) crossed with +Y -> (-ez, 0, ex)
    edgeNormals.push(new THREE.Vector3(-ez, 0, ex).normalize())
  }

  const vertNormals: THREE.Vector3[] = []
  for (let i = 0; i < count; i++) {
    const prev = edgeNormals[(i - 1 + count) % count]!
    const curr = edgeNormals[i]!
    vertNormals.push(new THREE.Vector3().addVectors(prev, curr).normalize())
  }

  const positions: number[] = []
  const normals: number[] = []
  const n0 = new THREE.Vector3()
  const n1 = new THREE.Vector3()
  const vA = new THREE.Vector3()
  const vB = new THREE.Vector3()
  const vC = new THREE.Vector3()
  const e1 = new THREE.Vector3()
  const e2 = new THREE.Vector3()
  const flatN = new THREE.Vector3()

  const pushTriSmooth = (
    ax: number,
    ay: number,
    az: number,
    nax: number,
    nay: number,
    naz: number,
    bx: number,
    by: number,
    bz: number,
    nbx: number,
    nby: number,
    nbz: number,
    cx: number,
    cy: number,
    cz: number,
    ncx: number,
    ncy: number,
    ncz: number,
  ): void => {
    positions.push(ax, ay, az, bx, by, bz, cx, cy, cz)
    normals.push(nax, nay, naz, nbx, nby, nbz, ncx, ncy, ncz)
  }

  const pushTriFlat = (
    ax: number,
    ay: number,
    az: number,
    bx: number,
    by: number,
    bz: number,
    cx: number,
    cy: number,
    cz: number,
  ): void => {
    vA.set(ax, ay, az)
    vB.set(bx, by, bz)
    vC.set(cx, cy, cz)
    e1.subVectors(vB, vA)
    e2.subVectors(vC, vA)
    flatN.crossVectors(e1, e2).normalize()
    pushTriSmooth(
      ax,
      ay,
      az,
      flatN.x,
      flatN.y,
      flatN.z,
      bx,
      by,
      bz,
      flatN.x,
      flatN.y,
      flatN.z,
      cx,
      cy,
      cz,
      flatN.x,
      flatN.y,
      flatN.z,
    )
  }

  for (let i = 0; i < count; i++) {
    const j = (i + 1) % count
    const b0 = baseProfile[i]!
    const b1 = baseProfile[j]!
    const t0 = topProfile[i]!
    const t1 = topProfile[j]!
    const fn = edgeNormals[i]!

    // Gently fillet vertical wall normals toward adjacent vertices so highlights roll smoothly
    n0.copy(fn).lerp(vertNormals[i]!, 0.34).normalize()
    n1.copy(fn).lerp(vertNormals[j]!, 0.34).normalize()

    // Vertical fin wall (y = 0 .. bevelY)
    pushTriSmooth(
      b0[0],
      0,
      b0[1],
      n0.x,
      n0.y,
      n0.z,
      b1[0],
      0,
      b1[1],
      n1.x,
      n1.y,
      n1.z,
      b1[0],
      bevelY,
      b1[1],
      n1.x,
      n1.y,
      n1.z,
    )
    pushTriSmooth(
      b0[0],
      0,
      b0[1],
      n0.x,
      n0.y,
      n0.z,
      b1[0],
      bevelY,
      b1[1],
      n1.x,
      n1.y,
      n1.z,
      b0[0],
      bevelY,
      b0[1],
      n0.x,
      n0.y,
      n0.z,
    )

    // Top chamfered crown bevel (y = bevelY .. 1.0)
    pushTriFlat(b0[0], bevelY, b0[1], b1[0], bevelY, b1[1], t1[0], 1.0, t1[1])
    pushTriFlat(b0[0], bevelY, b0[1], t1[0], 1.0, t1[1], t0[0], 1.0, t0[1])

    // Top cap (y = 1.0)
    pushTriFlat(0, 1.0, 0, t0[0], 1.0, t0[1], t1[0], 1.0, t1[1])

    // Bottom cap (y = 0.0)
    pushTriFlat(0, 0, 0, b1[0], 0, b1[1], b0[0], 0, b0[1])
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 3.5, 0), 22)
  return geometry
}

export class KineticMonolithRing {
  readonly mesh: THREE.InstancedMesh

  private readonly geometry: THREE.BufferGeometry
  private readonly material: THREE.MeshPhysicalMaterial
  private readonly dummy = new THREE.Object3D()
  private readonly baseAngles = new Float32Array(BLADE_COUNT)
  private readonly strikeAge = new Float32Array(BLADE_COUNT)
  private readonly strikePower = new Float32Array(BLADE_COUNT)
  private lastMode: VisualMode | null = null

  constructor() {
    this.geometry = buildSleekArchitecturalFinGeometry()
    this.material = new THREE.MeshPhysicalMaterial({
      color: 0x111218,
      metalness: 0.88,
      roughness: 0.30,
      clearcoat: 1.0,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.55,
    })

    this.mesh = new THREE.InstancedMesh(this.geometry, this.material, BLADE_COUNT)
    this.mesh.name = 'kinetic_monolith_ring'
    this.mesh.castShadow = true
    this.mesh.receiveShadow = true
    this.mesh.frustumCulled = false

    for (let i = 0; i < BLADE_COUNT; i++) {
      this.baseAngles[i] = (i / BLADE_COUNT) * Math.PI * 2
      this.strikeAge[i] = 999
      this.strikePower[i] = 0
    }

    // Initialize matrices immediately so frame 0 / prewarm renders valid colonnade
    this.update(0, 0, 0, 0, 0, 0, 'studio')
  }

  pulseAngle(angleRad: number, strength: number): void {
    const clampedStrength = THREE.MathUtils.clamp(strength, 0.1, 1.5)
    for (let i = 0; i < BLADE_COUNT; i++) {
      const theta = this.baseAngles[i] ?? 0
      const dist = Math.abs(shortestAngleDiff(theta, angleRad))
      const power = clampedStrength * Math.exp(-dist * 0.52)
      const age = this.strikeAge[i] ?? 999
      const currentEnv = age > 0 && age < 4.0 ? Math.exp(-age * 3.0) * (this.strikePower[i] ?? 0) : 0

      if (power > currentEnv * 0.65) {
        // Negative age encodes cascading wave propagation delay around the ring
        this.strikeAge[i] = -dist * 0.16
        this.strikePower[i] = power
      }
    }
  }

  update(
    dtSec: number,
    timeSec: number,
    scroll: number,
    smoothVelocity: number,
    pointerX: number,
    shockwavePulse: number,
    visualMode: VisualMode,
  ): void {
    const dt = Math.min(Math.max(dtSec, 0), 0.05)

    if (visualMode !== this.lastMode) {
      this.lastMode = visualMode
      if (visualMode === 'wire') {
        this.material.wireframe = true
        this.material.color.setHex(0x8896ad)
        this.material.roughness = 0.32
        this.material.envMapIntensity = 1.35
        this.material.emissive.setHex(0x1b2230)
        this.material.emissiveIntensity = 0.48
      } else if (visualMode === 'noir') {
        this.material.wireframe = false
        this.material.color.setHex(0x090a0e)
        this.material.roughness = 0.24
        this.material.envMapIntensity = 1.85
        this.material.emissive.setHex(0x000000)
        this.material.emissiveIntensity = 0
      } else {
        this.material.wireframe = false
        this.material.color.setHex(0x111218)
        this.material.roughness = 0.30
        this.material.envMapIntensity = 1.55
        this.material.emissive.setHex(0x000000)
        this.material.emissiveIntensity = 0
      }
    }

    // Smooth movement weights across the 4 scroll acts
    const m2In = smoothstep(0.20, 0.30, scroll)
    const m3In = smoothstep(0.45, 0.55, scroll)
    const m4In = smoothstep(0.75, 0.85, scroll)

    const w1 = 1 - m2In
    const w2 = m2In * (1 - m3In)
    const w3 = m3In * (1 - m4In)
    const w4 = m4In

    // Expanded ring radius: 12.2 (M1/M2) -> 14.6 (M3/M4) so pulled-back cameras stay unobstructed inside the ring
    const baseRadius = 12.2 * (w1 + w2) + 14.6 * (w3 + w4)
    const velClamped = THREE.MathUtils.clamp(smoothVelocity, -1.6, 1.6)
    const pointerAngle = Math.PI * 0.5 + pointerX * 1.15

    // Front +Z camera portal opens smoothly in Movement I (scroll < 0.22) and Movement IV (scroll > 0.72)
    // so front monoliths NEVER stand in front of the desktop or mobile camera lens
    const portalM1 = 1 - smoothstep(0.16, 0.24, scroll)
    const portalM4 = smoothstep(0.70, 0.78, scroll)
    const portalActive = Math.max(portalM1, portalM4)

    for (let i = 0; i < BLADE_COUNT; i++) {
      const theta = this.baseAngles[i] ?? 0

      // Angular distance from +Z axis (theta = +PI/2 where Movement I & IV cameras sit)
      const frontAngle = Math.abs(shortestAngleDiff(theta, Math.PI * 0.5))
      const portalMask = (1 - smoothstep(0.32, 0.58, frontAngle)) * portalActive

      // Advance damped-pendulum strike timer (raided from xylophone physics)
      let age = (this.strikeAge[i] ?? 999) + dt
      if (age > 10) age = 10
      this.strikeAge[i] = age

      let pendulum = 0
      if (age > 0 && age < 4.5) {
        const env = Math.exp(-age * 3.1) * (this.strikePower[i] ?? 0)
        pendulum = env * 0.50 * Math.sin(age * 13.5)
      }

      // Pointer proximity subtle sympathetic wave
      const ptrDist = Math.abs(shortestAngleDiff(theta, pointerAngle))
      const ptrInfluence = Math.exp(-ptrDist * ptrDist * 1.6)

      // Smoothly graduated architectural height choreography (low spatial frequencies prevent jagged domino stripes)
      // Movement I (0.00..0.24): Low rhythmic amphitheater frame (2.35 .. 3.55)
      const h1 = 2.95 + 0.42 * Math.cos(theta * 2 + timeSec * 0.26) + 0.18 * Math.sin(theta * 4 - timeSec * 0.18)

      // Movement II (0.24..0.48): Heroic architectural rise (4.3 .. 6.6) with smooth helical wave
      const helixPhase = theta * 2 + scroll * 13.0 + timeSec * 0.52
      const h2 = 5.45 + 0.98 * Math.sin(helixPhase) + 0.22 * Math.cos(theta * 4 - timeSec * 0.32)

      // Movement III (0.48..0.78): Calm open architectural colonnade backing the 3 artifacts
      const h3 = 4.05 + 0.48 * Math.cos(theta * 2 - timeSec * 0.22) + 0.16 * Math.sin(theta * 4 + timeSec * 0.16)

      // Movement IV (0.78..1.00): Serene synchronized obsidian eclipse ring
      const h4 = 1.95 + 0.20 * Math.sin(theta * 2 - timeSec * 0.30)

      let height = h1 * w1 + h2 * w2 + h3 * w3 + h4 * w4
      const shockWave = shockwavePulse * 0.48 * Math.sin(theta * 3 - timeSec * 10.5)
      height += Math.abs(pendulum) * 0.78 + shockWave * 0.42 + ptrInfluence * (0.20 + 0.34 * w2)
      height = Math.max(1.1, height)

      // Smooth helical twist so studio reflections sweep fluidly across adjacent monolith fins
      const twist1 = Math.sin(theta * 2 + timeSec * 0.22) * 0.12 + ptrInfluence * pointerX * 0.22
      const twist2 =
        Math.sin(theta * 2 + scroll * 15.0 + pointerX * 1.35) * 0.48 +
        velClamped * 0.28 +
        ptrInfluence * pointerX * 0.36
      const twist3 = Math.sin(theta * 2 + timeSec * 0.16) * 0.14 + ptrInfluence * pointerX * 0.16
      const twist4 = 0.05 * Math.sin(timeSec * 0.35)
      const twist = twist1 * w1 + twist2 * w2 + twist3 * w3 + twist4 * w4 + pendulum * 0.75

      const radialLean =
        (0.03 * w1 + 0.065 * w2 * Math.cos(helixPhase) + 0.018 * w3 - 0.04 * w4) +
        pendulum * 0.22 +
        velClamped * 0.05 +
        shockwavePulse * 0.06

      const radius = baseRadius + shockwavePulse * 0.24 + Math.sin(theta * 4 + timeSec * 0.26) * (0.10 * w2)

      // Apply ceremonial front-camera portal sink cleanly in M1 & M4
      const collapseScale = 1 - 0.999 * smoothstep(0.65, 0.96, portalMask)
      const posY = -3.1 * portalMask * portalMask
      const finalHeight = Math.max(0.001, height * (1 - 0.85 * portalMask) * collapseScale)
      const scaleXZ = Math.max(0.001, (1.0 + 0.05 * w2 - 0.05 * w4) * collapseScale)

      this.dummy.position.set(Math.cos(theta) * radius, posY, Math.sin(theta) * radius)
      this.dummy.rotation.order = 'YXZ'
      this.dummy.rotation.set(radialLean, Math.PI * 0.5 - theta + twist, 0)
      this.dummy.scale.set(scaleXZ, finalHeight, scaleXZ)
      this.dummy.updateMatrix()

      this.mesh.setMatrixAt(i, this.dummy.matrix)
    }

    this.mesh.instanceMatrix.needsUpdate = true
  }

  dispose(): void {
    this.mesh.dispose()
    this.geometry.dispose()
    this.material.dispose()
  }
}

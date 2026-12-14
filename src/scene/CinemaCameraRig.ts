import * as THREE from 'three'
import type { ArchiveIndex, WorldIndex } from '../engine/store'

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(edge1 - edge0, 1e-5)))
  return t * t * (3 - 2 * t)
}

function remapClamp(x: number, inMin: number, inMax: number): number {
  return Math.max(0, Math.min(1, (x - inMin) / Math.max(inMax - inMin, 1e-5)))
}

function catmullScalar(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const t2 = t * t
  const t3 = t2 * t
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  )
}

function sampleCatmullSpline(
  u: number,
  times: readonly number[],
  pts: ReadonlyArray<readonly [number, number, number]>,
  out: THREE.Vector3,
): void {
  const n = pts.length
  if (u <= times[0]!) {
    const p = pts[0]!
    out.set(p[0], p[1], p[2])
    return
  }
  if (u >= times[n - 1]!) {
    const p = pts[n - 1]!
    out.set(p[0], p[1], p[2])
    return
  }

  let idx = 0
  for (let i = 0; i < n - 1; i++) {
    if (u >= times[i]! && u <= times[i + 1]!) {
      idx = i
      break
    }
  }

  const t0 = times[idx]!
  const t1 = times[idx + 1]!
  const f = (u - t0) / Math.max(t1 - t0, 1e-5)

  const p0 = pts[Math.max(0, idx - 1)]!
  const p1 = pts[idx]!
  const p2 = pts[idx + 1]!
  const p3 = pts[Math.min(n - 1, idx + 2)]!

  if (p1[0] === p2[0] && p1[1] === p2[1] && p1[2] === p2[2]) {
    out.set(p1[0], p1[1], p1[2])
    return
  }

  out.set(
    catmullScalar(p0[0], p1[0], p2[0], p3[0], f),
    catmullScalar(p0[1], p1[1], p2[1], p3[1], f),
    catmullScalar(p0[2], p1[2], p2[2], p3[2], f),
  )
}

/**
 * 1D Gradient noise + 3-octave Fractal Brownian Motion matching Lusion's
 * BrownianMotion 6-channel steadicam rig (zero heap allocations per tick).
 */
function grad1(hash: number, x: number): number {
  const h = hash & 15
  const grad = 1 + (h & 7)
  return (h & 8) !== 0 ? -grad * x : grad * x
}

function hash1(n: number): number {
  let x = (n | 0) * 1664525 + 1013904223
  x = ((x >> 13) ^ x) * 1274126177
  return (x ^ (x >> 16)) & 255
}

function perlin1D(x: number): number {
  const xi = Math.floor(x)
  const xf = x - xi
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10)
  const a = grad1(hash1(xi), xf)
  const b = grad1(hash1(xi + 1), xf - 1)
  return (a + (b - a) * u) * 0.25
}

class BrownianMotion6DOF {
  private readonly times = new Float32Array([11.3, 47.9, 89.1, 131.7, 179.4, 223.8])
  private readonly outPos = new THREE.Vector3()
  private readonly outRot = new THREE.Vector3()

  private fbm3(t: number): number {
    let val = 0
    let amp = 0.5
    let freq = 1.0
    for (let o = 0; o < 3; o++) {
      val += amp * perlin1D(t * freq)
      freq *= 2.02
      amp *= 0.5
    }
    return val * 2.16
  }

  sample(
    dtSec: number,
    posAmp: number,
    rotAmp: number,
  ): { pos: THREE.Vector3; rot: THREE.Vector3 } {
    for (let i = 0; i < 3; i++) {
      this.times[i]! += dtSec * 0.24
      this.times[i + 3]! += dtSec * 0.22
    }
    this.outPos.set(
      this.fbm3(this.times[0]!) * posAmp,
      this.fbm3(this.times[1]!) * posAmp * 0.72,
      this.fbm3(this.times[2]!) * posAmp * 0.85,
    )
    this.outRot.set(
      this.fbm3(this.times[3]!) * rotAmp,
      this.fbm3(this.times[4]!) * rotAmp,
      this.fbm3(this.times[5]!) * rotAmp * 1.35,
    )
    return { pos: this.outPos, rot: this.outRot }
  }
}

interface SpringState {
  pos: THREE.Vector3
  vel: THREE.Vector3
  look: THREE.Vector3
  lookVel: THREE.Vector3
  fov: number
  fovVel: number
  roll: number
  rollVel: number
  initialized: boolean
}

function createSpringState(): SpringState {
  return {
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    look: new THREE.Vector3(),
    lookVel: new THREE.Vector3(),
    fov: 46,
    fovVel: 0,
    roll: 0,
    rollVel: 0,
    initialized: false,
  }
}

function stepScalarSpring(
  val: number,
  vel: number,
  target: number,
  stiffness: number,
  damping: number,
  dt: number,
): [number, number] {
  const force = (target - val) * stiffness
  const nextVel = vel + (force - vel * damping) * dt
  return [val + nextVel * dt, nextVel]
}

export const SPECIMEN_POSITIONS: ReadonlyArray<readonly [number, number, number]> = [
  [-8.0, 0.45, 4.6],
  [8.0, 0.30, 4.6],
  [0.0, 0.65, -9.2],
]

export const SPECIMEN_ANCHORS = [0.545, 0.635, 0.725] as const

// World 2 sweeping orbital sanctuary spline: 10-knot dwell plateaus paired with wide clearance arcs
const W2_TIMES = [0.47, 0.52, 0.56, 0.585, 0.612, 0.658, 0.685, 0.708, 0.752, 0.80] as const

const W2_POS_DESKTOP: ReadonlyArray<readonly [number, number, number]> = [
  [-10.6, 1.4, 11.4],   // Enter Sanctuary
  [-12.2, 0.72, 10.2],  // Specimen 0 (AXON-01) plateau start -> crystal left-center
  [-12.2, 0.72, 10.2],  // Specimen 0 (AXON-01) plateau end
  [-1.2, 1.35, 13.8],   // Outer front arc swing (clear of crystals)
  [12.2, 0.58, 10.2],   // Specimen 1 (CARBON V5) plateau start -> crystal right-center
  [12.2, 0.58, 10.2],   // Specimen 1 (CARBON V5) plateau end
  [10.8, 1.25, -4.6],   // Outer east arc swing (prevents clipping Specimen 1)
  [-2.6, 0.95, -16.2],  // Specimen 2 (AI x PHYSICS) plateau start -> crystal left-center
  [-2.6, 0.95, -16.2],  // Specimen 2 (AI x PHYSICS) plateau end
  [-4.4, 1.35, -18.5],  // Exit toward Horizon
]

const W2_LOOK_DESKTOP: ReadonlyArray<readonly [number, number, number]> = [
  [-5.5, 0.4, 3.6],
  [-5.9, 0.35, 3.8],
  [-5.9, 0.35, 3.8],
  [0.0, 0.35, 1.5],
  [5.9, 0.25, 3.8],
  [5.9, 0.25, 3.8],
  [4.0, 0.45, -3.5],
  [1.6, 0.55, -8.8],
  [1.6, 0.55, -8.8],
  [0.0, 0.35, -9.2],
]

const W2_POS_MOBILE: ReadonlyArray<readonly [number, number, number]> = [
  [-12.4, 1.3, 12.2],
  [-13.8, 0.85, 9.6],
  [-13.8, 0.85, 9.6],
  [-0.8, 1.35, 14.6],
  [13.8, 0.75, 9.6],
  [13.8, 0.75, 9.6],
  [12.2, 1.25, -4.4],
  [0.0, 1.15, -16.8],
  [0.0, 1.15, -16.8],
  [-2.0, 1.3, -18.5],
]

const W2_LOOK_MOBILE: ReadonlyArray<readonly [number, number, number]> = [
  [-8.0, -0.35, 4.6],
  [-8.0, -0.45, 4.6],
  [-8.0, -0.45, 4.6],
  [0.0, -0.3, 1.2],
  [8.0, -0.5, 4.6],
  [8.0, -0.5, 4.6],
  [3.6, -0.2, -4.0],
  [0.0, -0.4, -9.2],
  [0.0, -0.4, -9.2],
  [0.0, -0.35, -9.2],
]

export class CinemaCameraRig {
  private readonly brownian = new BrownianMotion6DOF()
  private readonly springs: [SpringState, SpringState, SpringState, SpringState] = [
    createSpringState(),
    createSpringState(),
    createSpringState(),
    createSpringState(),
  ]

  // Zero-GC scratch vectors
  private readonly targetPos = new THREE.Vector3()
  private readonly targetLook = new THREE.Vector3()
  private readonly forwardVec = new THREE.Vector3()
  private readonly rightVec = new THREE.Vector3()
  private readonly upVec = new THREE.Vector3(0, 1, 0)
  private readonly fbmEuler = new THREE.Euler(0, 0, 0, 'YXZ')
  private readonly fbmQuat = new THREE.Quaternion()

  updateWorldCamera(
    worldIndex: WorldIndex,
    camera: THREE.PerspectiveCamera,
    scroll: number,
    smoothVelocity: number,
    pointerX: number,
    pointerY: number,
    inspectedArchive: ArchiveIndex,
    shakeIntensity: number,
    timeSec: number,
    reducedMotion: boolean,
    dtSec: number,
    immediate = false,
  ): void {
    const isPortrait = camera.aspect < 0.85
    const s = Math.max(0, Math.min(1, scroll))
    const spring = this.springs[worldIndex]!

    let targetFov = isPortrait ? 54 : 45
    let targetRoll = 0
    let parallaxScale = 0.34

    if (worldIndex === 0) {
      // WORLD 0: Full sculptural silhouette framed cleanly above CARBONIBON headline -> overhead plunge
      const uOrbit = smoothstep(0.0, 0.22, s)
      const uDive = smoothstep(0.175, 0.295, s)

      const baseRadius = isPortrait ? 13.0 : 10.8
      const radius = baseRadius * (1.0 - 0.30 * uOrbit) * (1.0 - 0.72 * uDive)
      const azimuth = -0.36 + uOrbit * 1.48 + uDive * 0.42
      const elevation = -0.02 + uOrbit * 0.78 + uDive * 0.62

      const cosEl = Math.cos(elevation)
      this.targetPos.set(
        Math.sin(azimuth) * cosEl * radius,
        Math.sin(elevation) * radius + uDive * 0.85 + 0.15,
        Math.cos(azimuth) * cosEl * radius,
      )
      this.targetLook.set(
        Math.sin(uOrbit * 1.2) * 0.18 * (1.0 - uDive),
        (isPortrait ? -0.52 : -0.18) * (1.0 - uDive) - uDive * 0.35,
        0,
      )
      targetFov = (isPortrait ? 55 : 44) + uDive * 16.0
      targetRoll = uOrbit * 0.04 + uDive * 0.14 + pointerX * -0.018
    } else if (worldIndex === 1) {
      // WORLD 1: Helical 3D S-Curve Flight with Dynamic Dutch Bank through 4D Möbius Abyss
      const u = remapClamp(s, 0.21, 0.54)
      const smoothU = u * u * (3 - 2 * u)

      const x = -Math.sin(smoothU * Math.PI * 1.35) * (isPortrait ? 2.1 : 3.2)
      const y = Math.cos(smoothU * Math.PI * 1.15) * (isPortrait ? 1.1 : 1.75) + 0.35
      const z = 18.2 - smoothU * 15.6

      this.targetPos.set(x, y, z)
      const lookU = Math.min(1.0, smoothU + 0.18)
      this.targetLook.set(
        -Math.sin(lookU * Math.PI * 1.35) * (isPortrait ? 1.0 : 1.7),
        Math.cos(lookU * Math.PI * 1.15) * 0.75 + 0.25,
        18.2 - lookU * 15.6 - 7.5,
      )
      targetFov = (isPortrait ? 58 : 52) - Math.sin(smoothU * Math.PI) * 8.0
      targetRoll = Math.sin(smoothU * Math.PI * 1.65) * 0.175 + pointerX * -0.024
      parallaxScale = 0.40
    } else if (worldIndex === 2) {
      // WORLD 2: Sweeping 220° Orbital Sanctuary Spline placing active carved crystal on clean golden third
      sampleCatmullSpline(s, W2_TIMES, isPortrait ? W2_POS_MOBILE : W2_POS_DESKTOP, this.targetPos)
      sampleCatmullSpline(s, W2_TIMES, isPortrait ? W2_LOOK_MOBILE : W2_LOOK_DESKTOP, this.targetLook)
      targetFov = isPortrait ? 54 : 44
      const u = remapClamp(s, 0.47, 0.8)
      targetRoll = Math.cos(u * Math.PI * 2.0) * 0.022 + pointerX * -0.014
      parallaxScale = 0.25

      if (inspectedArchive >= 0) {
        const sp = SPECIMEN_POSITIONS[inspectedArchive]!
        const spX = sp[0]
        const spY = sp[1]
        const spZ = sp[2]
        const radLen = Math.hypot(spX, spZ) || 1
        const outX = spX / radLen
        const outZ = spZ / radLen
        const tanX = outZ
        const tanZ = -outX

        const focusDist = isPortrait ? 7.2 : 5.7
        const sideShift = isPortrait ? 0 : 1.15
        this.targetPos.set(
          spX + outX * focusDist + tanX * 0.38,
          spY + (isPortrait ? 0.35 : 0.18),
          spZ + outZ * focusDist + tanZ * 0.38,
        )
        this.targetLook.set(
          spX + tanX * sideShift,
          spY - (isPortrait ? 0.42 : 0.04),
          spZ + tanZ * sideShift,
        )
        targetFov = isPortrait ? 52 : 42
        targetRoll = 0
        parallaxScale = 0.08
      }
    } else {
      // WORLD 3: Low-Angle Panoramic Crane around Schwarzschild Event Horizon -> Silent Eclipse
      const uHorizon = smoothstep(0.74, 0.91, s)
      const uEclipse = smoothstep(0.90, 0.99, s)

      const sweepAng = -0.68 + uHorizon * 0.68
      const sweepR = isPortrait ? 20.8 : 18.2
      const craneY = -1.6 + uHorizon * 3.45 - uEclipse * 1.55

      const hx = Math.sin(sweepAng) * sweepR * (1.0 - uEclipse * 0.96)
      const hz = -28.0 + Math.cos(sweepAng) * sweepR * (1.0 - uEclipse * 0.16)

      this.targetPos.set(hx, craneY, hz)
      this.targetLook.set(0, 0.4 - uEclipse * 0.35, -28.0)
      targetFov = (isPortrait ? 56 : 47) - uEclipse * 5.0
      targetRoll = (1.0 - uEclipse) * (-0.045 + uHorizon * 0.065)
      parallaxScale = 0.32 * (1.0 - uEclipse * 0.65)
    }

    this.forwardVec.subVectors(this.targetLook, this.targetPos).normalize()
    this.rightVec.crossVectors(this.forwardVec, this.upVec).normalize()
    this.targetPos.addScaledVector(this.rightVec, pointerX * parallaxScale)
    this.targetPos.y += pointerY * (parallaxScale * 0.52)

    const velStretch = reducedMotion ? 0 : Math.min(smoothVelocity, 1.4) * 5.0
    const finalTargetFov = targetFov + velStretch

    if (immediate || reducedMotion || !spring.initialized) {
      spring.pos.copy(this.targetPos)
      spring.look.copy(this.targetLook)
      spring.vel.set(0, 0, 0)
      spring.lookVel.set(0, 0, 0)
      spring.fov = finalTargetFov
      spring.fovVel = 0
      spring.roll = targetRoll
      spring.rollVel = 0
      spring.initialized = true
    } else {
      const k = 72.0
      const c = 2.0 * Math.sqrt(k)
      const totalDt = Math.min(Math.max(dtSec, 0.001), 0.16)
      const subSteps = Math.max(1, Math.ceil(totalDt / 0.016))
      const dt = totalDt / subSteps

      for (let step = 0; step < subSteps; step++) {
        const fx = (this.targetPos.x - spring.pos.x) * k
        const fy = (this.targetPos.y - spring.pos.y) * k
        const fz = (this.targetPos.z - spring.pos.z) * k
        spring.vel.x += (fx - spring.vel.x * c) * dt
        spring.vel.y += (fy - spring.vel.y * c) * dt
        spring.vel.z += (fz - spring.vel.z * c) * dt
        spring.pos.addScaledVector(spring.vel, dt)

        const lfx = (this.targetLook.x - spring.look.x) * k
        const lfy = (this.targetLook.y - spring.look.y) * k
        const lfz = (this.targetLook.z - spring.look.z) * k
        spring.lookVel.x += (lfx - spring.lookVel.x * c) * dt
        spring.lookVel.y += (lfy - spring.lookVel.y * c) * dt
        spring.lookVel.z += (lfz - spring.lookVel.z * c) * dt
        spring.look.addScaledVector(spring.lookVel, dt)

        const [nextFov, nextFovVel] = stepScalarSpring(spring.fov, spring.fovVel, finalTargetFov, 56.0, 2 * Math.sqrt(56.0), dt)
        spring.fov = nextFov
        spring.fovVel = nextFovVel

        const [nextRoll, nextRollVel] = stepScalarSpring(spring.roll, spring.rollVel, targetRoll, 56.0, 2 * Math.sqrt(56.0), dt)
        spring.roll = nextRoll
        spring.rollVel = nextRollVel
      }
    }

    if (Math.abs(camera.fov - spring.fov) > 0.02) {
      camera.fov = spring.fov
      camera.updateProjectionMatrix()
    }

    camera.position.copy(spring.pos)

    if (!reducedMotion && !immediate) {
      const fbmScale = inspectedArchive >= 0 ? 0.22 : 1.0
      const { pos: fbmPos, rot: fbmRot } = this.brownian.sample(
        worldIndex === 0 ? dtSec : 0,
        0.15 * fbmScale,
        0.0034 * fbmScale,
      )
      camera.position.add(fbmPos)
      camera.lookAt(spring.look)
      camera.rotateZ(spring.roll)
      this.fbmEuler.set(fbmRot.x, fbmRot.y, fbmRot.z)
      this.fbmQuat.setFromEuler(this.fbmEuler)
      camera.quaternion.multiply(this.fbmQuat)
    } else {
      camera.lookAt(spring.look)
      camera.rotateZ(spring.roll)
    }

    if (!reducedMotion && shakeIntensity > 0.005) {
      camera.position.x += Math.sin(timeSec * 68.0) * shakeIntensity * 0.16
      camera.position.y += Math.cos(timeSec * 82.0) * shakeIntensity * 0.13
    }
  }
}

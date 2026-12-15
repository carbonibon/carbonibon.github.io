import * as THREE from 'three'
import type { ArtifactIndex } from '../engine/store'
import { ARTIFACT_POSITIONS } from './world/ArtifactSculptures'

interface CameraKeyframe {
  readonly scroll: number
  readonly pos: readonly [number, number, number]
  readonly target: readonly [number, number, number]
  readonly mobilePos?: readonly [number, number, number]
  readonly mobileTarget?: readonly [number, number, number]
  /** Symmetric plateau dwell on this segment (0..0.42), raided from dayinji/sen-3d-resume. */
  readonly dwell: number
  readonly fovDesktop: number
  readonly fovMobile: number
}

interface InspectPreset {
  readonly dir: readonly [number, number, number]
  readonly desktopDist: number
  readonly mobileDist: number
}

/**
 * Continuous architectural camera spine over the y = 0 wet-obsidian mirror floor.
 * Explicitly scroll-keyframed (no arc-length LUT drift) with symmetric dwell plateaus
 * so Movement I hero, Movement III artifact showcases, and Movement IV eclipse lock cleanly.
 */
const CAMERA_KEYFRAMES: readonly CameraKeyframe[] = [
  // Movement I (0.00..0.24): Matter — low-angle hero framing floating Möbius + wet reflection
  {
    scroll: 0.0,
    pos: [-0.4, 2.35, 9.2],
    target: [0.0, 2.35, 0.0],
    mobilePos: [-0.25, 2.35, 8.8],
    mobileTarget: [0.0, 2.15, 0.0],
    dwell: 0.14,
    fovDesktop: 42,
    fovMobile: 52,
  },
  {
    scroll: 0.15,
    pos: [1.65, 2.85, 9.05],
    target: [0.1, 2.45, -0.15],
    mobilePos: [1.3, 2.75, 8.85],
    mobileTarget: [0.05, 2.2, -0.15],
    dwell: 0.08,
    fovDesktop: 42,
    fovMobile: 52,
  },
  // Movement II (0.24..0.48): Architecture — elevated crane sweep across 64-blade colonnade + vault
  {
    scroll: 0.27,
    pos: [5.4, 4.6, 8.2],
    target: [0.4, 2.55, -0.5],
    mobilePos: [4.6, 4.2, 7.9],
    mobileTarget: [0.0, 2.25, -0.5],
    dwell: 0.1,
    fovDesktop: 44,
    fovMobile: 53,
  },
  {
    scroll: 0.36,
    pos: [0.55, 4.35, 8.45],
    target: [0.4, 2.55, -0.5],
    mobilePos: [0.4, 4.05, 8.2],
    mobileTarget: [0.0, 2.2, -0.5],
    dwell: 0.08,
    fovDesktop: 44,
    fovMobile: 53,
  },
  {
    scroll: 0.45,
    pos: [-4.8, 3.8, 7.6],
    target: [0.4, 2.55, -0.5],
    mobilePos: [-4.2, 3.5, 7.4],
    mobileTarget: [0.0, 2.1, -0.5],
    dwell: 0.1,
    fovDesktop: 43,
    fovMobile: 52,
  },
  // Movement III (0.48..0.78): Artifacts — 3 rock-steady orbital showcase plateaus
  // Desktop: golden-third framing opposite side caption.
  // Mobile (aspect < 0.85): centered directly on ARTIFACT_POSITIONS[i] (x,z) with lookY = sp.y - 0.62 (~1.63)
  // so sculptures sit 100% centered & unclipped in upper-middle above bottom title + index.
  // Artifact 0: AXON-01 at [-5.2, 2.25, -1.6]
  {
    scroll: 0.54,
    pos: [-7.8, 2.65, 4.2],
    target: [-3.9, 2.15, -1.6],
    mobilePos: [-7.3, 2.45, 4.35],
    mobileTarget: [-5.2, 1.63, -1.6],
    dwell: 0.24,
    fovDesktop: 41,
    fovMobile: 52,
  },
  // Artifact 1: CARBON ENGINE at [5.2, 2.25, -1.6]
  {
    scroll: 0.64,
    pos: [7.8, 2.65, 4.2],
    target: [3.9, 2.15, -1.6],
    mobilePos: [7.3, 2.45, 4.35],
    mobileTarget: [5.2, 1.63, -1.6],
    dwell: 0.24,
    fovDesktop: 41,
    fovMobile: 52,
  },
  // Artifact 2: AI x PHYSICS at [0.0, 2.25, -6.2]
  {
    scroll: 0.74,
    pos: [-2.8, 3.1, 0.2],
    target: [0.9, 2.1, -6.2],
    mobilePos: [-1.45, 3.05, 1.15],
    mobileTarget: [0.0, 1.63, -6.2],
    dwell: 0.24,
    fovDesktop: 42,
    fovMobile: 52,
  },
  // Movement IV (0.78..1.00): Horizon & Silent Eclipse — monumental axial symmetry
  // Desktop: lookY = 2.02, cameraZ = 10.6 framing Event Horizon + accretion disk + mirror reflection
  // Mobile: lookY = 1.82, mobilePos.z = 10.16 * 1.22 pullback => final cameraZ = 12.40 (cleanly inside r=14.6 ring!)
  {
    scroll: 0.85,
    pos: [0.0, 2.95, 10.45],
    target: [0.0, 2.02, 0.0],
    mobilePos: [0.0, 2.88, 9.95],
    mobileTarget: [0.0, 1.82, 0.0],
    dwell: 0.14,
    fovDesktop: 42,
    fovMobile: 52,
  },
  {
    scroll: 1.0,
    pos: [0.0, 2.85, 10.6],
    target: [0.0, 2.02, 0.0],
    mobilePos: [0.0, 2.78, 10.16],
    mobileTarget: [0.0, 1.82, 0.0],
    dwell: 0.16,
    fovDesktop: 42,
    fovMobile: 52,
  },
]

const INSPECT_PRESETS: readonly InspectPreset[] = [
  // 0: AXON-01
  { dir: [-0.24, 0.09, 0.966], desktopDist: 5.15, mobileDist: 5.45 },
  // 1: CARBON ENGINE
  { dir: [0.24, 0.09, 0.966], desktopDist: 5.15, mobileDist: 5.45 },
  // 2: AI x PHYSICS (Flamm's paraboloid has wider 2.6 radius)
  { dir: [-0.15, 0.14, 0.979], desktopDist: 5.75, mobileDist: 6.05 },
]

// Frame-rate-invariant critically damped spring constants (k = 72, c = 2*sqrt(k))
const SPRING_K = 72
const SPRING_C = 2 * Math.sqrt(SPRING_K)
const MAX_TOTAL_DT = 0.16
const MAX_SUBSTEP = 0.016
const MOBILE_ASPECT_THRESHOLD = 0.85
const MOBILE_PULLBACK = 1.22
const CARDINAL_TENSION = 0.35
const WORLD_UP = new THREE.Vector3(0, 1, 0)

/**
 * Symmetric plateau dwell remapping from dayinji/sen-3d-resume.
 * Holds t=0 for rawT <= d, t=1 for rawT >= 1-d, and C1-smoothstep transitions in between.
 */
function symmetricDwell(rawT: number, d: number): number {
  const t = THREE.MathUtils.clamp(rawT, 0, 1)
  const dc = THREE.MathUtils.clamp(d, 0, 0.45)
  if (dc <= 0) return t
  if (t <= dc) return 0
  if (t >= 1 - dc) return 1
  const u = (t - dc) / (1 - 2 * dc)
  return u * u * (3 - 2 * u)
}

/**
 * Cardinal cubic Hermite interpolation (exact keyframe lock at u=0 and u=1, zero overshoot).
 */
function cardinalInterp(p0: number, p1: number, p2: number, p3: number, u: number): number {
  const u2 = u * u
  const u3 = u2 * u
  const m1 = CARDINAL_TENSION * (p2 - p0)
  const m2 = CARDINAL_TENSION * (p3 - p1)
  const h00 = 2 * u3 - 3 * u2 + 1
  const h10 = u3 - 2 * u2 + u
  const h01 = -2 * u3 + 3 * u2
  const h11 = u3 - u2
  return h00 * p1 + h10 * m1 + h01 * p2 + h11 * m2
}

function stepSpringVec3(
  value: THREE.Vector3,
  velocity: THREE.Vector3,
  target: THREE.Vector3,
  totalDt: number,
): void {
  let remaining = Math.min(Math.max(totalDt, 0), MAX_TOTAL_DT)
  while (remaining > 1e-6) {
    const h = remaining > MAX_SUBSTEP ? MAX_SUBSTEP : remaining
    const ax = (target.x - value.x) * SPRING_K - velocity.x * SPRING_C
    const ay = (target.y - value.y) * SPRING_K - velocity.y * SPRING_C
    const az = (target.z - value.z) * SPRING_K - velocity.z * SPRING_C
    velocity.x += ax * h
    velocity.y += ay * h
    velocity.z += az * h
    value.x += velocity.x * h
    value.y += velocity.y * h
    value.z += velocity.z * h
    remaining -= h
  }
}

function stepSpringScalar(
  state: { value: number; velocity: number },
  target: number,
  totalDt: number,
): void {
  let remaining = Math.min(Math.max(totalDt, 0), MAX_TOTAL_DT)
  while (remaining > 1e-6) {
    const h = remaining > MAX_SUBSTEP ? MAX_SUBSTEP : remaining
    const a = (target - state.value) * SPRING_K - state.velocity * SPRING_C
    state.velocity += a * h
    state.value += state.velocity * h
    remaining -= h
  }
}

export class StudioCameraRig {
  readonly camera: THREE.PerspectiveCamera
  readonly focusPoint = new THREE.Vector3(0, 2.35, 0)

  // Spring-smoothed base camera state (zero-GC preallocated)
  private readonly springPos = new THREE.Vector3(-0.4, 2.35, 9.2)
  private readonly springPosVel = new THREE.Vector3()
  private readonly springTarget = new THREE.Vector3(0, 2.35, 0)
  private readonly springTargetVel = new THREE.Vector3()
  private readonly springFocus = new THREE.Vector3(0, 2.35, 0)
  private readonly springFocusVel = new THREE.Vector3()
  private readonly springFov = { value: 42, velocity: 0 }

  // Scratch vectors / matrices / quaternions (never allocated inside update)
  private readonly desiredPos = new THREE.Vector3()
  private readonly desiredTarget = new THREE.Vector3()
  private readonly desiredFocus = new THREE.Vector3()
  private readonly tmpDir = new THREE.Vector3()
  private readonly tmpForward = new THREE.Vector3()
  private readonly tmpRight = new THREE.Vector3()
  private readonly tmpOffset = new THREE.Vector3()
  private readonly lookMatrix = new THREE.Matrix4()
  private readonly baseQuat = new THREE.Quaternion()
  private readonly paraEuler = new THREE.Euler(0, 0, 0, 'YXZ')
  private readonly paraQuat = new THREE.Quaternion()

  private desiredFov = 42

  constructor(aspect: number) {
    const safeAspect = Number.isFinite(aspect) && aspect > 0 ? aspect : 16 / 9
    const initFov = safeAspect < MOBILE_ASPECT_THRESHOLD ? 52 : 42
    this.camera = new THREE.PerspectiveCamera(initFov, safeAspect, 0.12, 120)
    this.springFov.value = initFov
    this.desiredFov = initFov
    this.snap(0, -1)
  }

  setAspect(aspect: number): void {
    const safeAspect = Number.isFinite(aspect) && aspect > 0 ? aspect : 16 / 9
    if (Math.abs(this.camera.aspect - safeAspect) > 1e-4) {
      this.camera.aspect = safeAspect
      this.camera.updateProjectionMatrix()
    }
  }

  snap(scroll: number, inspectedArtifact: ArtifactIndex): void {
    this.evaluateDesiredPose(scroll, inspectedArtifact)
    this.springPos.copy(this.desiredPos)
    this.springPosVel.set(0, 0, 0)
    this.springTarget.copy(this.desiredTarget)
    this.springTargetVel.set(0, 0, 0)
    this.springFocus.copy(this.desiredFocus)
    this.springFocusVel.set(0, 0, 0)
    this.springFov.value = this.desiredFov
    this.springFov.velocity = 0
    this.applyCameraTransform(0, 0, inspectedArtifact, true)
  }

  update(
    dtSec: number,
    scroll: number,
    pointerX: number,
    pointerY: number,
    inspectedArtifact: ArtifactIndex,
    reducedMotion: boolean,
  ): void {
    this.evaluateDesiredPose(scroll, inspectedArtifact)

    if (reducedMotion) {
      // Crisp non-oscillating convergence for prefers-reduced-motion
      const alpha = 1 - Math.exp(-Math.min(Math.max(dtSec, 0), MAX_TOTAL_DT) * 18)
      this.springPos.lerp(this.desiredPos, alpha)
      this.springTarget.lerp(this.desiredTarget, alpha)
      this.springFocus.lerp(this.desiredFocus, alpha)
      this.springFov.value = THREE.MathUtils.lerp(this.springFov.value, this.desiredFov, alpha)
      this.springPosVel.set(0, 0, 0)
      this.springTargetVel.set(0, 0, 0)
      this.springFocusVel.set(0, 0, 0)
      this.springFov.velocity = 0
    } else {
      stepSpringVec3(this.springPos, this.springPosVel, this.desiredPos, dtSec)
      stepSpringVec3(this.springTarget, this.springTargetVel, this.desiredTarget, dtSec)
      stepSpringVec3(this.springFocus, this.springFocusVel, this.desiredFocus, dtSec)
      stepSpringScalar(this.springFov, this.desiredFov, dtSec)
    }

    this.applyCameraTransform(pointerX, pointerY, inspectedArtifact, reducedMotion)
  }

  private evaluateDesiredPose(scroll: number, inspectedArtifact: ArtifactIndex): void {
    const isPortrait = this.camera.aspect < MOBILE_ASPECT_THRESHOLD

    // Live 3D Inspection Macro Mode (Basement InspectableViewer split-grid framing)
    if (inspectedArtifact >= 0) {
      const artifactPos = ARTIFACT_POSITIONS[inspectedArtifact]
      const preset = INSPECT_PRESETS[inspectedArtifact]
      if (artifactPos && preset) {
        const ax = artifactPos[0]
        const ay = artifactPos[1]
        const az = artifactPos[2]

        this.tmpDir.set(preset.dir[0], preset.dir[1], preset.dir[2]).normalize()
        this.tmpForward.copy(this.tmpDir).negate()
        this.tmpRight.crossVectors(this.tmpForward, WORLD_UP).normalize()

        const fov = isPortrait ? 52 : 40
        const dist = isPortrait ? preset.mobileDist : preset.desktopDist
        const halfTan = Math.tan(THREE.MathUtils.degToRad(fov * 0.5))

        if (isPortrait) {
          // Mobile (< 900px): top 48% is transparent draggable 3D viewport, bottom 52% is spec ledger.
          // Aim slightly below artifact center so sculpture frames cleanly in upper half above panel.
          const effectiveDist = dist * MOBILE_PULLBACK
          const halfHeight = effectiveDist * halfTan
          const targetOffsetDown = halfHeight * 0.42

          this.desiredPos.set(
            ax + this.tmpDir.x * dist,
            Math.max(1.85, ay + this.tmpDir.y * dist - targetOffsetDown * 0.18),
            az + this.tmpDir.z * dist,
          )
          this.desiredTarget.set(ax, Math.max(0.75, ay - targetOffsetDown), az)
        } else {
          // Desktop (>= 900px): cols 1-8 (left 66.67%) live 3D stage, cols 9-12 solid spec ledger.
          // Truck parallel along +right by 0.333 * halfWidth so artifact locks dead-center in cols 1-8.
          const halfWidth = dist * halfTan * this.camera.aspect
          const shiftRight = halfWidth * 0.333

          this.desiredPos.set(
            ax + this.tmpDir.x * dist + this.tmpRight.x * shiftRight,
            ay + this.tmpDir.y * dist,
            az + this.tmpDir.z * dist + this.tmpRight.z * shiftRight,
          )
          this.desiredTarget.set(
            ax + this.tmpRight.x * shiftRight,
            ay,
            az + this.tmpRight.z * shiftRight,
          )
        }

        // Pin orbital parallax & pullback around the actual 3D sculpture center
        this.desiredFocus.set(ax, ay, az)
        this.desiredFov = fov
        return
      }
    }

    // Continuous scroll-keyframed architectural spline with symmetric dwell plateaus
    const s = THREE.MathUtils.clamp(scroll, 0, 1)
    const count = CAMERA_KEYFRAMES.length
    let segIdx = count - 2
    for (let i = 0; i < count - 1; i++) {
      const next = CAMERA_KEYFRAMES[i + 1]
      if (next && s <= next.scroll) {
        segIdx = i
        break
      }
    }

    const k0 = CAMERA_KEYFRAMES[Math.max(0, segIdx - 1)]!
    const k1 = CAMERA_KEYFRAMES[segIdx]!
    const k2 = CAMERA_KEYFRAMES[Math.min(count - 1, segIdx + 1)]!
    const k3 = CAMERA_KEYFRAMES[Math.min(count - 1, segIdx + 2)]!

    const span = Math.max(1e-5, k2.scroll - k1.scroll)
    const rawT = (s - k1.scroll) / span
    const segDwell = Math.max(k1.dwell, k2.dwell)
    const u = symmetricDwell(rawT, segDwell)

    const p0 = isPortrait ? (k0.mobilePos ?? k0.pos) : k0.pos
    const p1 = isPortrait ? (k1.mobilePos ?? k1.pos) : k1.pos
    const p2 = isPortrait ? (k2.mobilePos ?? k2.pos) : k2.pos
    const p3 = isPortrait ? (k3.mobilePos ?? k3.pos) : k3.pos

    const t0 = isPortrait ? (k0.mobileTarget ?? k0.target) : k0.target
    const t1 = isPortrait ? (k1.mobileTarget ?? k1.target) : k1.target
    const t2 = isPortrait ? (k2.mobileTarget ?? k2.target) : k2.target
    const t3 = isPortrait ? (k3.mobileTarget ?? k3.target) : k3.target

    const px = cardinalInterp(p0[0], p1[0], p2[0], p3[0], u)
    const py = Math.max(1.15, cardinalInterp(p0[1], p1[1], p2[1], p3[1], u))
    const pz = cardinalInterp(p0[2], p1[2], p2[2], p3[2], u)

    const tx = cardinalInterp(t0[0], t1[0], t2[0], t3[0], u)
    const ty = cardinalInterp(t0[1], t1[1], t2[1], t3[1], u)
    const tz = cardinalInterp(t0[2], t1[2], t2[2], t3[2], u)

    const fov1 = isPortrait ? k1.fovMobile : k1.fovDesktop
    const fov2 = isPortrait ? k2.fovMobile : k2.fovDesktop

    this.desiredPos.set(px, py, pz)
    this.desiredTarget.set(tx, ty, tz)
    this.desiredFocus.set(tx, ty, tz)
    this.desiredFov = THREE.MathUtils.lerp(fov1, fov2, u)
  }

  private applyCameraTransform(
    pointerX: number,
    pointerY: number,
    inspectedArtifact: ArtifactIndex,
    reducedMotion: boolean,
  ): void {
    // Base orientation from springPos looking at springTarget
    this.lookMatrix.lookAt(this.springPos, this.springTarget, WORLD_UP)
    this.baseQuat.setFromRotationMatrix(this.lookMatrix)

    // Orbital-around-focus pointer parallax (sen-3d-resume):
    // Rotating (camPos - focus) AND premultiplying baseQuat by paraQuat pins focus to its exact screen pixel!
    const maxAngleDeg = reducedMotion ? 0 : inspectedArtifact >= 0 ? 1.5 : 4.2
    const maxRad = THREE.MathUtils.degToRad(maxAngleDeg)
    const clampedX = THREE.MathUtils.clamp(pointerX, -1, 1)
    const clampedY = THREE.MathUtils.clamp(pointerY, -1, 1)

    this.paraEuler.set(-clampedY * maxRad * 0.72, -clampedX * maxRad, 0, 'YXZ')
    this.paraQuat.setFromEuler(this.paraEuler)

    this.tmpOffset.copy(this.springPos).sub(this.springFocus).applyQuaternion(this.paraQuat)

    // Mobile portrait ray pullback (1.22x along focus -> camera ray leaves focus screen coordinate invariant)
    if (this.camera.aspect < MOBILE_ASPECT_THRESHOLD) {
      this.tmpOffset.multiplyScalar(MOBILE_PULLBACK)
    }

    this.camera.position.copy(this.springFocus).add(this.tmpOffset)
    // Never dip below y = 0 mirror floor plane
    if (this.camera.position.y < 0.85) {
      this.camera.position.y = 0.85
    }
    this.camera.quaternion.multiplyQuaternions(this.paraQuat, this.baseQuat)
    this.camera.updateMatrixWorld()

    this.focusPoint.copy(this.springFocus)

    if (Math.abs(this.camera.fov - this.springFov.value) > 0.005) {
      this.camera.fov = this.springFov.value
      this.camera.updateProjectionMatrix()
    }
  }
}

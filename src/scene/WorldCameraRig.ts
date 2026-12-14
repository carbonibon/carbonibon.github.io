import * as THREE from 'three'
import type { ArchiveIndex } from '../engine/store'
import { ARCHIVE_POSITIONS } from './world/ArtifactPrisms'

const KEYFRAMES = [0.0, 0.14, 0.22, 0.33, 0.49, 0.59, 0.69, 0.78, 0.86, 0.96, 1.0] as const

function catmullChannel(p0: number, p1: number, p2: number, p3: number, t: number): number {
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

function sampleKeyframed(
  scroll: number,
  times: readonly number[],
  pts: readonly THREE.Vector3[],
  out: THREE.Vector3,
): void {
  const n = pts.length
  if (scroll <= times[0]!) {
    out.copy(pts[0]!)
    return
  }
  if (scroll >= times[n - 1]!) {
    out.copy(pts[n - 1]!)
    return
  }

  let idx = 0
  for (let i = 0; i < n - 1; i++) {
    if (scroll >= times[i]! && scroll <= times[i + 1]!) {
      idx = i
      break
    }
  }

  const t0 = times[idx]!
  const t1 = times[idx + 1]!
  const u = (scroll - t0) / Math.max(t1 - t0, 1e-5)

  const p0 = pts[Math.max(0, idx - 1)]!
  const p1 = pts[idx]!
  const p2 = pts[idx + 1]!
  const p3 = pts[Math.min(n - 1, idx + 2)]!

  out.set(
    catmullChannel(p0.x, p1.x, p2.x, p3.x, u),
    catmullChannel(p0.y, p1.y, p2.y, p3.y, u),
    catmullChannel(p0.z, p1.z, p2.z, p3.z, u),
  )
}

export class WorldCameraRig {
  private readonly desktopPos: THREE.Vector3[]
  private readonly desktopLook: THREE.Vector3[]
  private readonly mobilePos: THREE.Vector3[]
  private readonly mobileLook: THREE.Vector3[]

  private readonly targetPos = new THREE.Vector3()
  private readonly targetLook = new THREE.Vector3()
  private readonly currentPos = new THREE.Vector3(0, 0.35, 44.5)
  private readonly currentLook = new THREE.Vector3(0, 0.25, 34.8)
  private readonly forwardVec = new THREE.Vector3()
  private readonly rightVec = new THREE.Vector3()
  private readonly upVec = new THREE.Vector3(0, 1, 0)

  private currentFov = 46
  private currentRoll = 0

  constructor() {
    this.desktopPos = [
      new THREE.Vector3(0.0, 0.35, 44.5),   // 0.00 Act I The Inkwell
      new THREE.Vector3(0.0, 0.38, 39.8),   // 0.14 Act I Cleave poise
      new THREE.Vector3(0.0, 0.48, 28.5),   // 0.22 Act I -> II Fracture crossing
      new THREE.Vector3(0.0, 0.62, 19.4),   // 0.33 Act II Fracture Engine + Gravity Well
      new THREE.Vector3(-0.25, 0.42, -10.2), // 0.49 Act III Prism 01
      new THREE.Vector3(0.25, 0.44, -22.2),  // 0.59 Act III Prism 02
      new THREE.Vector3(-0.25, 0.40, -34.2), // 0.69 Act III Prism 03
      new THREE.Vector3(0.0, 0.45, -48.2),   // 0.78 Act IV Domain Portal
      new THREE.Vector3(0.0, 1.35, -60.2),   // 0.86 Act IV Flamm's Funnel + Slingshot
      new THREE.Vector3(0.0, 0.42, -63.6),   // 0.96 Act V Eclipse Horizon
      new THREE.Vector3(0.0, 0.32, -64.4),   // 1.00 Act V Equilibrium
    ]

    this.desktopLook = [
      new THREE.Vector3(0.0, 0.25, 34.8),
      new THREE.Vector3(0.0, 0.25, 34.8),
      new THREE.Vector3(0.0, 0.30, 14.0),
      new THREE.Vector3(0.0, 0.35, 9.5),
      new THREE.Vector3(-0.45, 0.30, -18.0),
      new THREE.Vector3(0.45, 0.32, -30.0),
      new THREE.Vector3(-0.45, 0.30, -42.0),
      new THREE.Vector3(0.0, 0.25, -58.0),
      new THREE.Vector3(0.0, 0.15, -84.0),
      new THREE.Vector3(0.0, -0.25, -84.0),
      new THREE.Vector3(0.0, -0.35, -84.0),
    ]

    this.mobilePos = [
      new THREE.Vector3(0.0, 0.55, 45.8),
      new THREE.Vector3(0.0, 0.55, 40.6),
      new THREE.Vector3(0.0, 0.62, 29.0),
      new THREE.Vector3(0.0, 0.72, 20.6),
      new THREE.Vector3(0.32, 0.45, -8.4),
      new THREE.Vector3(-0.32, 0.45, -20.4),
      new THREE.Vector3(0.32, 0.45, -32.4),
      new THREE.Vector3(0.0, 0.48, -47.2),
      new THREE.Vector3(0.0, 1.25, -53.8),
      new THREE.Vector3(0.0, 0.52, -56.4),
      new THREE.Vector3(0.0, 0.44, -57.2),
    ]

    this.mobileLook = [
      new THREE.Vector3(0.0, 0.12, 34.8),
      new THREE.Vector3(0.0, 0.12, 34.8),
      new THREE.Vector3(0.0, 0.18, 14.0),
      new THREE.Vector3(0.0, 0.18, 9.5),
      new THREE.Vector3(-0.35, 0.05, -18.0),
      new THREE.Vector3(0.35, 0.05, -30.0),
      new THREE.Vector3(-0.35, 0.05, -42.0),
      new THREE.Vector3(0.0, 0.15, -58.0),
      new THREE.Vector3(0.0, 0.05, -84.0),
      new THREE.Vector3(0.0, -0.22, -84.0),
      new THREE.Vector3(0.0, -0.28, -84.0),
    ]
  }

  update(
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
    const t = Math.max(0, Math.min(1, scroll))

    const posKeys = isPortrait ? this.mobilePos : this.desktopPos
    const lookKeys = isPortrait ? this.mobileLook : this.desktopLook

    sampleKeyframed(t, KEYFRAMES, posKeys, this.targetPos)
    sampleKeyframed(t, KEYFRAMES, lookKeys, this.targetLook)

    if (inspectedArchive >= 0) {
      const aPos = ARCHIVE_POSITIONS[inspectedArchive]!
      const ax = isPortrait ? Math.sign(aPos[0]) * 0.42 : aPos[0]
      const ay = isPortrait ? 0.62 : 0.35
      const zOff = isPortrait ? 8.8 : 6.4
      // Shift look slightly right on desktop so prism frames cleanly to the left of the solid right dossier
      const lookOffX = isPortrait ? 0 : 0.72
      this.targetPos.set(ax * 0.88 - lookOffX * 0.25, ay + 0.08, aPos[2] + zOff)
      this.targetLook.set(ax + lookOffX, ay - (isPortrait ? 0.25 : 0), aPos[2])
    }

    this.forwardVec.subVectors(this.targetLook, this.targetPos).normalize()
    this.rightVec.crossVectors(this.forwardVec, this.upVec).normalize()
    const parallaxScale = inspectedArchive >= 0 ? 0.10 : 0.32
    this.targetPos.addScaledVector(this.rightVec, pointerX * parallaxScale)
    this.targetPos.y += pointerY * (parallaxScale * 0.55)

    const damp = immediate || reducedMotion ? 1 : 1 - Math.pow(1 - 0.12, Math.min(dtSec, 0.05) * 60)
    this.currentPos.lerp(this.targetPos, damp)
    this.currentLook.lerp(this.targetLook, damp)

    const baseFov = isPortrait ? 56 : 46
    const velStretch = reducedMotion ? 0 : Math.min(smoothVelocity, 1.4) * 6.0
    const targetFov = baseFov + velStretch
    this.currentFov += (targetFov - this.currentFov) * damp

    if (Math.abs(camera.fov - this.currentFov) > 0.02) {
      camera.fov = this.currentFov
      camera.updateProjectionMatrix()
    }

    const targetRoll = reducedMotion || inspectedArchive >= 0 ? 0 : pointerX * -0.018
    this.currentRoll += (targetRoll - this.currentRoll) * damp

    camera.position.copy(this.currentPos)
    if (!reducedMotion && shakeIntensity > 0.005) {
      camera.position.x += Math.sin(timeSec * 68.0) * shakeIntensity * 0.18
      camera.position.y += Math.cos(timeSec * 82.0) * shakeIntensity * 0.14
    }

    camera.lookAt(this.currentLook)
    camera.rotateZ(this.currentRoll)
  }
}

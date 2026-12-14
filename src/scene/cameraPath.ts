import * as THREE from 'three'
import type { MonolithIndex } from '../engine/store'

export const MONOLITH_POSITIONS: ReadonlyArray<[number, number, number]> = [
  [-3.2, 1.3, -29.5],
  [3.2, 1.5, -40.0],
  [-3.0, 1.3, -50.5],
]

export class CameraRig {
  private readonly positionCurve: THREE.CatmullRomCurve3
  private readonly lookAtCurve: THREE.CatmullRomCurve3
  private readonly mobilePositionCurve: THREE.CatmullRomCurve3
  private readonly mobileLookAtCurve: THREE.CatmullRomCurve3

  private readonly targetPos = new THREE.Vector3()
  private readonly targetLook = new THREE.Vector3()
  private readonly currentPos = new THREE.Vector3(0, 1.4, 46)
  private readonly currentLook = new THREE.Vector3(0, 4.4, 8)
  private readonly forwardVec = new THREE.Vector3()
  private readonly rightVec = new THREE.Vector3()
  private readonly upVec = new THREE.Vector3(0, 1, 0)

  private currentFov = 46
  private currentRoll = 0

  constructor() {
    this.positionCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0.0, 1.4, 46.0),
        new THREE.Vector3(0.7, 1.7, 29.0),
        new THREE.Vector3(-0.4, 2.1, 11.0),
        new THREE.Vector3(0.5, 1.9, -12.0),
        new THREE.Vector3(2.1, 1.4, -22.2),
        new THREE.Vector3(-2.1, 1.5, -32.2),
        new THREE.Vector3(1.9, 1.2, -42.8),
        new THREE.Vector3(0.0, 1.7, -61.5),
        new THREE.Vector3(0.0, 1.4, -72.5),
        new THREE.Vector3(0.0, 0.7, -77.0),
      ],
      false,
      'catmullrom',
      0.5,
    )

    this.lookAtCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0.0, 4.4, 8.0),
        new THREE.Vector3(0.0, 3.3, -4.0),
        new THREE.Vector3(0.0, 2.0, -18.0),
        new THREE.Vector3(0.0, 1.8, -31.0),
        new THREE.Vector3(-3.2, 1.3, -29.5),
        new THREE.Vector3(3.2, 1.5, -40.0),
        new THREE.Vector3(-3.0, 1.3, -50.5),
        new THREE.Vector3(0.0, 2.8, -96.0),
        new THREE.Vector3(0.0, 2.5, -96.0),
        new THREE.Vector3(0.0, 3.6, -96.0),
      ],
      false,
      'catmullrom',
      0.5,
    )

    // Portrait framing keeps flanking monoliths & Black Hole well inside vertical screen edges
    this.mobilePositionCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0.0, 1.5, 46.0),
        new THREE.Vector3(0.45, 1.7, 29.0),
        new THREE.Vector3(-0.3, 2.0, 11.0),
        new THREE.Vector3(0.35, 1.8, -12.0),
        new THREE.Vector3(0.75, 1.55, -20.0),
        new THREE.Vector3(-0.75, 1.65, -30.2),
        new THREE.Vector3(0.75, 1.45, -40.8),
        new THREE.Vector3(0.0, 1.75, -57.5),
        new THREE.Vector3(0.0, 1.45, -64.5),
        new THREE.Vector3(0.0, 0.9, -69.0),
      ],
      false,
      'catmullrom',
      0.5,
    )

    this.mobileLookAtCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0.0, 4.5, 8.0),
        new THREE.Vector3(0.0, 3.3, -4.0),
        new THREE.Vector3(0.0, 2.0, -18.0),
        new THREE.Vector3(0.0, 1.8, -31.0),
        new THREE.Vector3(-1.65, 0.72, -29.5),
        new THREE.Vector3(1.65, 0.85, -40.0),
        new THREE.Vector3(-1.65, 0.72, -50.5),
        new THREE.Vector3(0.0, 2.8, -96.0),
        new THREE.Vector3(0.0, 2.6, -96.0),
        new THREE.Vector3(0.0, 3.6, -96.0),
      ],
      false,
      'catmullrom',
      0.5,
    )
  }

  update(
    camera: THREE.PerspectiveCamera,
    scroll: number,
    smoothVelocity: number,
    pointerX: number,
    pointerY: number,
    inspectedMonolith: MonolithIndex,
    reducedMotion: boolean,
    dtSec: number,
    immediate = false,
  ): void {
    const isPortrait = camera.aspect < 0.85
    const t = Math.max(0, Math.min(1, scroll))

    const posCurve = isPortrait ? this.mobilePositionCurve : this.positionCurve
    const lookCurve = isPortrait ? this.mobileLookAtCurve : this.lookAtCurve

    posCurve.getPointAt(t, this.targetPos)
    lookCurve.getPointAt(t, this.targetLook)

    // Close-up inspect framing when user opens a monolith dossier
    if (inspectedMonolith >= 0) {
      const mPos = MONOLITH_POSITIONS[inspectedMonolith]!
      const mx = isPortrait ? Math.sign(mPos[0]) * 1.65 : mPos[0]
      const zOffset = isPortrait ? 8.2 : 5.4
      this.targetPos.set(mx * 0.72, mPos[1] + 0.15, mPos[2] + zOffset)
      this.targetLook.set(mx, mPos[1], mPos[2])
    }

    // Subtle pointer parallax along camera right/up plane
    this.forwardVec.subVectors(this.targetLook, this.targetPos).normalize()
    this.rightVec.crossVectors(this.forwardVec, this.upVec).normalize()
    const parallaxScale = inspectedMonolith >= 0 ? 0.18 : 0.44
    this.targetPos.addScaledVector(this.rightVec, pointerX * parallaxScale)
    this.targetPos.y += pointerY * (parallaxScale * 0.65)

    // Frame-rate independent damping
    const damp = immediate || reducedMotion ? 1 : 1 - Math.pow(1 - 0.1, dtSec * 60)
    this.currentPos.lerp(this.targetPos, damp)
    this.currentLook.lerp(this.targetLook, damp)

    // Tunnel speed FOV stretch + gentle cinema banking in Act II (0.27 -> 0.48)
    const inTunnel =
      Math.max(0, Math.min(1, (t - 0.25) / 0.08)) *
      (1 - Math.max(0, Math.min(1, (t - 0.44) / 0.08)))
    const baseFov = isPortrait ? 58 : 46
    const velStretch = reducedMotion ? 0 : Math.min(smoothVelocity, 1.2) * 12 * inTunnel + smoothVelocity * 5
    const targetFov = baseFov + velStretch
    this.currentFov += (targetFov - this.currentFov) * damp

    if (Math.abs(camera.fov - this.currentFov) > 0.02) {
      camera.fov = this.currentFov
      camera.updateProjectionMatrix()
    }

    const targetRoll =
      reducedMotion || inspectedMonolith >= 0
        ? 0
        : Math.sin((t - 0.27) * Math.PI * 2.2) * 0.12 * inTunnel + pointerX * -0.022
    this.currentRoll += (targetRoll - this.currentRoll) * damp

    camera.position.copy(this.currentPos)
    camera.lookAt(this.currentLook)
    camera.rotateZ(this.currentRoll)
  }
}

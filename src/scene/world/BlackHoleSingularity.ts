import * as THREE from 'three'
import { BLACK_HOLE_FRAG, BLACK_HOLE_VERT } from '../shaders/blackHole.glsl'

export const BLACK_HOLE_CENTER = new THREE.Vector3(0, 0.4, -84.0)

export class BlackHoleSingularity {
  readonly mesh: THREE.Mesh
  private readonly geometry: THREE.PlaneGeometry
  private readonly material: THREE.RawShaderMaterial
  private currentFade = 0

  constructor(isMobile: boolean) {
    this.geometry = new THREE.PlaneGeometry(54, 54, 1, 1)
    this.material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: BLACK_HOLE_VERT,
      fragmentShader: BLACK_HOLE_FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uHoleCenter: { value: BLACK_HOLE_CENTER },
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uTilt: { value: new THREE.Vector2() },
        uMaxSteps: { value: isMobile ? 64 : 92 },
      },
    })

    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.mesh.position.copy(BLACK_HOLE_CENTER)
    this.mesh.frustumCulled = false
    this.mesh.visible = false
    this.mesh.renderOrder = 3
  }

  update(
    camera: THREE.PerspectiveCamera,
    timeSec: number,
    scroll: number,
    domainTriggered: boolean,
    pointerX: number,
    pointerY: number,
    dtSec: number,
  ): void {
    const zoneVisibility = Math.max(0, Math.min(1, (scroll - 0.65) / 0.08))
    const targetFade = domainTriggered ? zoneVisibility : zoneVisibility * 0.22
    const damp = 1 - Math.pow(1 - 0.14, dtSec * 60)
    this.currentFade += (targetFade - this.currentFade) * damp

    this.mesh.visible = this.currentFade > 0.005
    if (!this.mesh.visible) return

    this.mesh.quaternion.copy(camera.quaternion)

    const u = this.material.uniforms
    ;(u.uCamPos!.value as THREE.Vector3).copy(camera.position)
    u.uTime!.value = timeSec
    u.uOpacity!.value = this.currentFade
    ;(u.uTilt!.value as THREE.Vector2).set(pointerX, pointerY)
  }

  dispose(): void {
    this.geometry.dispose()
    this.material.dispose()
  }
}

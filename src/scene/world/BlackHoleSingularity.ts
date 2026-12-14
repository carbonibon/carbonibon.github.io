import * as THREE from 'three'
import { BLACK_HOLE_FRAG, BLACK_HOLE_VERT } from '../shaders/blackHole.glsl'

export class BlackHoleSingularity {
  readonly mesh: THREE.Mesh
  private readonly geometry: THREE.PlaneGeometry
  private readonly material: THREE.RawShaderMaterial
  private readonly center = new THREE.Vector3(0, 3.0, -96.0)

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
        uHoleCenter: { value: this.center },
        uTime: { value: 0 },
        uOpacity: { value: 0 },
        uTilt: { value: new THREE.Vector2() },
        uMaxSteps: { value: isMobile ? 64 : 92 },
      },
    })

    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.mesh.position.copy(this.center)
    this.mesh.frustumCulled = false
    this.mesh.visible = false
    this.mesh.renderOrder = 3
  }

  update(
    camera: THREE.PerspectiveCamera,
    timeSec: number,
    scroll: number,
    pointerX: number,
    pointerY: number,
  ): void {
    const fade = Math.max(0, Math.min(1, (scroll - 0.62) / 0.16))
    this.mesh.visible = fade > 0.005
    if (!this.mesh.visible) return

    // Face billboard cleanly toward the camera plane so rays cover the full lensing field
    this.mesh.quaternion.copy(camera.quaternion)

    const u = this.material.uniforms
    ;(u.uCamPos!.value as THREE.Vector3).copy(camera.position)
    u.uTime!.value = timeSec
    u.uOpacity!.value = fade
    ;(u.uTilt!.value as THREE.Vector2).set(pointerX, pointerY)
  }

  dispose(): void {
    this.geometry.dispose()
    this.material.dispose()
  }
}

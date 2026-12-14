import * as THREE from 'three'
import { FLOOR_FRAG, FLOOR_VERT } from '../shaders/floor.glsl'

export class ObsidianFloor {
  readonly mesh: THREE.Mesh
  private readonly geometry: THREE.PlaneGeometry
  private readonly material: THREE.RawShaderMaterial

  constructor() {
    this.geometry = new THREE.PlaneGeometry(160, 200, 1, 1)
    this.material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLOOR_VERT,
      fragmentShader: FLOOR_FRAG,
      uniforms: {
        uCamPos: { value: new THREE.Vector3() },
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPointer: { value: new THREE.Vector2() },
      },
    })

    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.mesh.rotation.x = -Math.PI / 2
    this.mesh.position.set(0, -3.6, -24)
    this.mesh.frustumCulled = false
  }

  update(cameraPos: THREE.Vector3, timeSec: number, scroll: number, px: number, py: number): void {
    const u = this.material.uniforms
    ;(u.uCamPos!.value as THREE.Vector3).copy(cameraPos)
    u.uTime!.value = timeSec
    u.uScroll!.value = scroll
    ;(u.uPointer!.value as THREE.Vector2).set(px, py)
  }

  dispose(): void {
    this.geometry.dispose()
    this.material.dispose()
  }
}

import * as THREE from 'three'
import { createFullscreenTriangleGeometry } from './GpgpuField'
import { FULLSCREEN_TRIANGLE_VERT } from './shaders/gpgpuSim.glsl'
import { OBSIDIAN_SDF_FRAG } from './shaders/obsidianSdf.glsl'

export class ObsidianCore {
  readonly mesh: THREE.Mesh
  private readonly geometry: THREE.BufferGeometry
  private readonly material: THREE.RawShaderMaterial
  private readonly projView = new THREE.Matrix4()
  private readonly invProjView = new THREE.Matrix4()

  constructor() {
    this.geometry = createFullscreenTriangleGeometry()
    this.material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FULLSCREEN_TRIANGLE_VERT,
      fragmentShader: OBSIDIAN_SDF_FRAG,
      depthTest: false,
      depthWrite: true,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uScrollVel: { value: 0 },
        uImpact: { value: 0 },
        uTurbulence: { value: 0.42 },
        uAttractor: { value: 0 },
        uInkMode: { value: 0 },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uCamPos: { value: new THREE.Vector3() },
        uProjView: { value: this.projView },
        uInvProjView: { value: this.invProjView },
        uPointerWorld: { value: new THREE.Vector3() },
        uPointerActive: { value: 0 },
      },
    })

    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 1
  }

  update(
    camera: THREE.PerspectiveCamera,
    widthPx: number,
    heightPx: number,
    timeSec: number,
    scroll: number,
    scrollVel: number,
    impact: number,
    turbulence: number,
    attractorIndex: number,
    inkModeIndex: number,
    pointerWorld: THREE.Vector3,
    pointerActive: number,
  ): void {
    camera.updateMatrixWorld()
    this.projView.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    this.invProjView.copy(this.projView).invert()

    const u = this.material.uniforms
    u.uTime!.value = timeSec
    u.uScroll!.value = scroll
    u.uScrollVel!.value = scrollVel
    u.uImpact!.value = impact
    u.uTurbulence!.value = turbulence
    u.uAttractor!.value = attractorIndex
    u.uInkMode!.value = inkModeIndex
    ;(u.uResolution!.value as THREE.Vector2).set(widthPx, heightPx)
    ;(u.uCamPos!.value as THREE.Vector3).copy(camera.position)
    ;(u.uPointerWorld!.value as THREE.Vector3).copy(pointerWorld)
    u.uPointerActive!.value = pointerActive
  }

  dispose(): void {
    this.geometry.dispose()
    this.material.dispose()
  }
}

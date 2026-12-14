import * as THREE from 'three'
import { createFullscreenTriangleGeometry } from './GpgpuField'
import { FULLSCREEN_TRIANGLE_VERT } from './shaders/gpgpuSim.glsl'
import { POST_DARK_EDIT_FRAG } from './shaders/postDarkEdit.glsl'

export class MonochromePostPass {
  readonly sceneTarget: THREE.WebGLRenderTarget
  private readonly postScene: THREE.Scene
  private readonly postCamera: THREE.OrthographicCamera
  private readonly geometry: THREE.BufferGeometry
  private readonly material: THREE.RawShaderMaterial

  constructor(widthPx: number, heightPx: number) {
    this.sceneTarget = new THREE.WebGLRenderTarget(
      Math.max(1, widthPx),
      Math.max(1, heightPx),
      {
        type: THREE.UnsignedByteType,
        format: THREE.RGBAFormat,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: true,
        stencilBuffer: false,
      },
    )

    this.postScene = new THREE.Scene()
    this.postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    this.geometry = createFullscreenTriangleGeometry()
    this.material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FULLSCREEN_TRIANGLE_VERT,
      fragmentShader: POST_DARK_EDIT_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSceneTex: { value: this.sceneTarget.texture },
        uResolution: { value: new THREE.Vector2(widthPx, heightPx) },
        uTime: { value: 0 },
        uScrollVel: { value: 0 },
        uImpact: { value: 0 },
        uInkMode: { value: 0 },
      },
    })

    const quad = new THREE.Mesh(this.geometry, this.material)
    quad.frustumCulled = false
    this.postScene.add(quad)
  }

  resize(widthPx: number, heightPx: number): void {
    const w = Math.max(1, Math.floor(widthPx))
    const h = Math.max(1, Math.floor(heightPx))
    this.sceneTarget.setSize(w, h)
    ;(this.material.uniforms.uResolution!.value as THREE.Vector2).set(w, h)
  }

  render(
    renderer: THREE.WebGLRenderer,
    timeSec: number,
    scrollVel: number,
    impact: number,
    inkModeIndex: number,
  ): void {
    const u = this.material.uniforms
    u.uTime!.value = timeSec
    u.uScrollVel!.value = scrollVel
    u.uImpact!.value = impact
    u.uInkMode!.value = inkModeIndex

    renderer.setRenderTarget(null)
    renderer.render(this.postScene, this.postCamera)
  }

  dispose(): void {
    this.sceneTarget.dispose()
    this.geometry.dispose()
    this.material.dispose()
  }
}

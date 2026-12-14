import * as THREE from 'three'
import type { VisualMode } from '../engine/store'
import {
  BLUR_FRAG,
  BRIGHT_EXTRACT_FRAG,
  MANGA_COMPOSITE_FRAG,
  POST_FULLSCREEN_VERT,
} from './shaders/mangaPost.glsl'

function createFullscreenTriangle(): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry()
  const verts = new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0])
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3))
  return geo
}

export class MangaPostPass {
  readonly sceneTarget: THREE.WebGLRenderTarget
  private readonly bloomA: THREE.WebGLRenderTarget
  private readonly bloomB: THREE.WebGLRenderTarget

  private readonly postScene: THREE.Scene
  private readonly postCamera: THREE.OrthographicCamera
  private readonly quadGeo: THREE.BufferGeometry
  private readonly quadMesh: THREE.Mesh

  private readonly brightMat: THREE.RawShaderMaterial
  private readonly blurMat: THREE.RawShaderMaterial
  private readonly compositeMat: THREE.RawShaderMaterial

  private bloomW = 1
  private bloomH = 1

  constructor(renderer: THREE.WebGLRenderer, widthPx: number, heightPx: number) {
    const gl = renderer.getContext()
    const extFloat = gl.getExtension('EXT_color_buffer_float')
    const extHalf = gl.getExtension('EXT_color_buffer_half_float')
    let texType: THREE.TextureDataType =
      renderer.capabilities.isWebGL2 && (extFloat || extHalf)
        ? THREE.HalfFloatType
        : THREE.UnsignedByteType

    const w = Math.max(1, Math.floor(widthPx))
    const h = Math.max(1, Math.floor(heightPx))
    this.bloomW = Math.max(1, Math.floor(w * 0.25))
    this.bloomH = Math.max(1, Math.floor(h * 0.25))

    let testTarget = new THREE.WebGLRenderTarget(w, h, {
      type: texType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
    })

    if (texType === THREE.HalfFloatType) {
      renderer.setRenderTarget(testTarget)
      const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER)
      renderer.setRenderTarget(null)
      if (status !== gl.FRAMEBUFFER_COMPLETE) {
        testTarget.dispose()
        texType = THREE.UnsignedByteType
        testTarget = new THREE.WebGLRenderTarget(w, h, {
          type: texType,
          format: THREE.RGBAFormat,
          minFilter: THREE.LinearFilter,
          magFilter: THREE.LinearFilter,
          depthBuffer: true,
          stencilBuffer: false,
        })
      }
    }

    this.sceneTarget = testTarget
    const bloomOpts: THREE.RenderTargetOptions = {
      type: texType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    }
    this.bloomA = new THREE.WebGLRenderTarget(this.bloomW, this.bloomH, bloomOpts)
    this.bloomB = new THREE.WebGLRenderTarget(this.bloomW, this.bloomH, bloomOpts)

    this.postScene = new THREE.Scene()
    this.postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    this.quadGeo = createFullscreenTriangle()

    this.brightMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: POST_FULLSCREEN_VERT,
      fragmentShader: BRIGHT_EXTRACT_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSceneTex: { value: this.sceneTarget.texture },
      },
    })

    this.blurMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: POST_FULLSCREEN_VERT,
      fragmentShader: BLUR_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTex: { value: this.bloomA.texture },
        uDir: { value: new THREE.Vector2(1, 0) },
        uTexelSize: { value: new THREE.Vector2(1 / this.bloomW, 1 / this.bloomH) },
      },
    })

    this.compositeMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: POST_FULLSCREEN_VERT,
      fragmentShader: MANGA_COMPOSITE_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSceneTex: { value: this.sceneTarget.texture },
        uBloomTex: { value: this.bloomA.texture },
        uResolution: { value: new THREE.Vector2(w, h) },
        uTime: { value: 0 },
        uVelocity: { value: 0 },
        uSlashPulse: { value: 0 },
        uSlashAngle: { value: 0.72 },
        uDomainPulse: { value: 0 },
        uInvertFlash: { value: 0 },
        uMode: { value: 0 },
      },
    })

    this.quadMesh = new THREE.Mesh(this.quadGeo, this.compositeMat)
    this.quadMesh.frustumCulled = false
    this.postScene.add(this.quadMesh)
  }

  resize(widthPx: number, heightPx: number): void {
    const w = Math.max(1, Math.floor(widthPx))
    const h = Math.max(1, Math.floor(heightPx))
    this.bloomW = Math.max(1, Math.floor(w * 0.25))
    this.bloomH = Math.max(1, Math.floor(h * 0.25))

    this.sceneTarget.setSize(w, h)
    this.bloomA.setSize(this.bloomW, this.bloomH)
    this.bloomB.setSize(this.bloomW, this.bloomH)
    ;(this.blurMat.uniforms.uTexelSize!.value as THREE.Vector2).set(1 / this.bloomW, 1 / this.bloomH)
    ;(this.compositeMat.uniforms.uResolution!.value as THREE.Vector2).set(w, h)
  }

  render(
    renderer: THREE.WebGLRenderer,
    timeSec: number,
    velocity: number,
    slashPulse: number,
    slashAngle: number,
    domainPulse: number,
    invertFlash: number,
    mode: VisualMode,
  ): void {
    this.quadMesh.material = this.brightMat
    renderer.setRenderTarget(this.bloomA)
    renderer.render(this.postScene, this.postCamera)

    this.quadMesh.material = this.blurMat
    this.blurMat.uniforms.uTex!.value = this.bloomA.texture
    ;(this.blurMat.uniforms.uDir!.value as THREE.Vector2).set(1, 0)
    renderer.setRenderTarget(this.bloomB)
    renderer.render(this.postScene, this.postCamera)

    this.blurMat.uniforms.uTex!.value = this.bloomB.texture
    ;(this.blurMat.uniforms.uDir!.value as THREE.Vector2).set(0, 1)
    renderer.setRenderTarget(this.bloomA)
    renderer.render(this.postScene, this.postCamera)

    this.quadMesh.material = this.compositeMat
    const u = this.compositeMat.uniforms
    u.uTime!.value = timeSec
    u.uVelocity!.value = velocity
    u.uSlashPulse!.value = slashPulse
    u.uSlashAngle!.value = slashAngle
    u.uDomainPulse!.value = domainPulse
    u.uInvertFlash!.value = invertFlash
    u.uMode!.value = mode === 'ink' ? 0 : mode === 'manga' ? 1 : 2

    renderer.setRenderTarget(null)
    renderer.render(this.postScene, this.postCamera)
  }

  dispose(): void {
    this.sceneTarget.dispose()
    this.bloomA.dispose()
    this.bloomB.dispose()
    this.quadGeo.dispose()
    this.brightMat.dispose()
    this.blurMat.dispose()
    this.compositeMat.dispose()
  }
}

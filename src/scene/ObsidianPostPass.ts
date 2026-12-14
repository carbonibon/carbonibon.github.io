import * as THREE from 'three'
import type { VisualMode } from '../engine/store'
import { probeHalfFloatSupport } from './InkFluidSim'
import {
  BLUR_FRAG,
  BRIGHT_EXTRACT_FRAG,
  OBSIDIAN_COMPOSITE_FRAG,
  OBSIDIAN_POST_VERT,
  PORTAL_BLEND_FRAG,
} from './shaders/obsidianPost.glsl'

function createFullscreenTriangle(): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry()
  const verts = new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0])
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3))
  return geo
}

export class ObsidianPostPass {
  readonly isFloat: boolean
  readonly worldTargetA: THREE.WebGLRenderTarget
  readonly worldTargetB: THREE.WebGLRenderTarget
  private readonly compositeSceneTarget: THREE.WebGLRenderTarget
  private readonly bloomA: THREE.WebGLRenderTarget
  private readonly bloomB: THREE.WebGLRenderTarget

  private readonly postScene = new THREE.Scene()
  private readonly postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private readonly triGeo: THREE.BufferGeometry
  private readonly triMesh: THREE.Mesh

  private readonly portalBlendMat: THREE.RawShaderMaterial
  private readonly brightMat: THREE.RawShaderMaterial
  private readonly blurMat: THREE.RawShaderMaterial
  private readonly compositeMat: THREE.RawShaderMaterial

  private bloomW = 1
  private bloomH = 1

  constructor(
    renderer: THREE.WebGLRenderer,
    widthPx: number,
    heightPx: number,
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    fluidSignedMode: number,
  ) {
    this.isFloat = probeHalfFloatSupport(renderer)
    const texType = this.isFloat ? THREE.HalfFloatType : THREE.UnsignedByteType

    const w = Math.max(1, Math.floor(widthPx))
    const h = Math.max(1, Math.floor(heightPx))
    this.bloomW = Math.max(1, Math.floor(w * 0.25))
    this.bloomH = Math.max(1, Math.floor(h * 0.25))

    const worldOpts: THREE.RenderTargetOptions = {
      type: texType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
      generateMipmaps: false,
    }
    this.worldTargetA = new THREE.WebGLRenderTarget(w, h, worldOpts)
    this.worldTargetB = new THREE.WebGLRenderTarget(w, h, worldOpts)

    const flatOpts: THREE.RenderTargetOptions = {
      type: texType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    }
    this.compositeSceneTarget = new THREE.WebGLRenderTarget(w, h, flatOpts)

    const bloomOpts: THREE.RenderTargetOptions = {
      type: texType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    }
    this.bloomA = new THREE.WebGLRenderTarget(this.bloomW, this.bloomH, bloomOpts)
    this.bloomB = new THREE.WebGLRenderTarget(this.bloomW, this.bloomH, bloomOpts)

    this.triGeo = createFullscreenTriangle()

    this.portalBlendMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: OBSIDIAN_POST_VERT,
      fragmentShader: PORTAL_BLEND_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uWorldA: { value: this.worldTargetA.texture },
        uWorldB: { value: this.worldTargetB.texture },
        uFluidVel: { value: fluidVelTex },
        uFluidDye: { value: fluidDyeTex },
        uResolution: { value: new THREE.Vector2(w, h) },
        uProgress: { value: 0 },
        uType: { value: 0 },
        uTime: { value: 0 },
        uFluidSignedMode: { value: fluidSignedMode },
      },
    })

    this.brightMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: OBSIDIAN_POST_VERT,
      fragmentShader: BRIGHT_EXTRACT_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSceneTex: { value: this.worldTargetA.texture },
      },
    })

    this.blurMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: OBSIDIAN_POST_VERT,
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
      vertexShader: OBSIDIAN_POST_VERT,
      fragmentShader: OBSIDIAN_COMPOSITE_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSceneTex: { value: this.worldTargetA.texture },
        uBloomTex: { value: this.bloomA.texture },
        uFluidVel: { value: fluidVelTex },
        uFluidDye: { value: fluidDyeTex },
        uResolution: { value: new THREE.Vector2(w, h) },
        uTime: { value: 0 },
        uVelocity: { value: 0 },
        uSlashPulse: { value: 0 },
        uSlashAngle: { value: 0.7 },
        uSlashStart: { value: new THREE.Vector2(-0.78, -0.66) },
        uSlashEnd: { value: new THREE.Vector2(0.78, 0.66) },
        uDomainPulse: { value: 0 },
        uInvertFlash: { value: 0 },
        uSeamPulse: { value: 0 },
        uFluidSignedMode: { value: fluidSignedMode },
        uMode: { value: 0 },
      },
    })

    this.triMesh = new THREE.Mesh(this.triGeo, this.compositeMat)
    this.triMesh.frustumCulled = false
    this.postScene.add(this.triMesh)
  }

  prewarm(renderer: THREE.WebGLRenderer, scratchTarget: THREE.WebGLRenderTarget): void {
    const mats = [this.portalBlendMat, this.brightMat, this.blurMat, this.compositeMat]
    for (let i = 0; i < mats.length; i++) {
      this.triMesh.material = mats[i]!
      renderer.setRenderTarget(scratchTarget)
      renderer.render(this.postScene, this.postCamera)
    }
    renderer.setRenderTarget(null)
  }

  resize(widthPx: number, heightPx: number): void {
    const w = Math.max(1, Math.floor(widthPx))
    const h = Math.max(1, Math.floor(heightPx))
    this.bloomW = Math.max(1, Math.floor(w * 0.25))
    this.bloomH = Math.max(1, Math.floor(h * 0.25))

    this.worldTargetA.setSize(w, h)
    this.worldTargetB.setSize(w, h)
    this.compositeSceneTarget.setSize(w, h)
    this.bloomA.setSize(this.bloomW, this.bloomH)
    this.bloomB.setSize(this.bloomW, this.bloomH)

    ;(this.portalBlendMat.uniforms.uResolution!.value as THREE.Vector2).set(w, h)
    ;(this.blurMat.uniforms.uTexelSize!.value as THREE.Vector2).set(1 / this.bloomW, 1 / this.bloomH)
    ;(this.compositeMat.uniforms.uResolution!.value as THREE.Vector2).set(w, h)
  }

  render(
    renderer: THREE.WebGLRenderer,
    transitionProgress: number,
    transitionType: 0 | 1 | 2,
    timeSec: number,
    velocity: number,
    slashPulse: number,
    slashAngle: number,
    slashStartX: number,
    slashStartY: number,
    slashEndX: number,
    slashEndY: number,
    domainPulse: number,
    invertFlash: number,
    seamPulse: number,
    fluidVelTex: THREE.Texture,
    fluidDyeTex: THREE.Texture,
    mode: VisualMode,
  ): void {
    let activeTex = this.worldTargetA.texture

    if (transitionProgress > 0.001) {
      const pu = this.portalBlendMat.uniforms
      pu.uFluidVel!.value = fluidVelTex
      pu.uFluidDye!.value = fluidDyeTex
      pu.uProgress!.value = transitionProgress
      pu.uType!.value = transitionType
      pu.uTime!.value = timeSec

      this.triMesh.material = this.portalBlendMat
      renderer.setRenderTarget(this.compositeSceneTarget)
      renderer.render(this.postScene, this.postCamera)
      activeTex = this.compositeSceneTarget.texture
    }

    this.brightMat.uniforms.uSceneTex!.value = activeTex
    this.triMesh.material = this.brightMat
    renderer.setRenderTarget(this.bloomA)
    renderer.render(this.postScene, this.postCamera)

    this.triMesh.material = this.blurMat
    this.blurMat.uniforms.uTex!.value = this.bloomA.texture
    ;(this.blurMat.uniforms.uDir!.value as THREE.Vector2).set(1, 0)
    renderer.setRenderTarget(this.bloomB)
    renderer.render(this.postScene, this.postCamera)

    this.blurMat.uniforms.uTex!.value = this.bloomB.texture
    ;(this.blurMat.uniforms.uDir!.value as THREE.Vector2).set(0, 1)
    renderer.setRenderTarget(this.bloomA)
    renderer.render(this.postScene, this.postCamera)

    this.triMesh.material = this.compositeMat
    const u = this.compositeMat.uniforms
    u.uSceneTex!.value = activeTex
    u.uFluidVel!.value = fluidVelTex
    u.uFluidDye!.value = fluidDyeTex
    u.uTime!.value = timeSec
    u.uVelocity!.value = velocity
    u.uSlashPulse!.value = slashPulse
    u.uSlashAngle!.value = slashAngle
    ;(u.uSlashStart!.value as THREE.Vector2).set(slashStartX, slashStartY)
    ;(u.uSlashEnd!.value as THREE.Vector2).set(slashEndX, slashEndY)
    u.uDomainPulse!.value = domainPulse
    u.uInvertFlash!.value = invertFlash
    u.uSeamPulse!.value = seamPulse
    u.uMode!.value = mode === 'ink' ? 0 : mode === 'manga' ? 1 : 2

    renderer.setRenderTarget(null)
    renderer.render(this.postScene, this.postCamera)
  }

  dispose(): void {
    this.worldTargetA.dispose()
    this.worldTargetB.dispose()
    this.compositeSceneTarget.dispose()
    this.bloomA.dispose()
    this.bloomB.dispose()
    this.triGeo.dispose()
    this.portalBlendMat.dispose()
    this.brightMat.dispose()
    this.blurMat.dispose()
    this.compositeMat.dispose()
  }
}

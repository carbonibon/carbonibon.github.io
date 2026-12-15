import * as THREE from 'three'
import type { VisualMode } from '../engine/store'
import {
  STUDIO_BLOOM_EXTRACT_FRAG,
  STUDIO_COMPOSITE_FRAG,
  STUDIO_FULLSCREEN_VERT,
  STUDIO_KAWASE_FRAG,
  STUDIO_KAWASE_VERT,
} from './shaders/studioPost.glsl'

const KAWASE_KERNELS = [0.0, 1.0, 2.0, 2.0] as const

function visualModeToInt(mode: VisualMode): number {
  if (mode === 'noir') return 1
  if (mode === 'wire') return 2
  return 0
}

/**
 * Probes WebGL2 framebuffer completeness for RGBA16F (HalfFloatType) with LinearFilter.
 * Enables EXT_color_buffer_float / EXT_color_buffer_half_float before probing so both
 * hardware GPUs and SwiftShader WebGL2 pass reliably when supported.
 */
function probeHalfFloatFbo(renderer: THREE.WebGLRenderer): boolean {
  const gl = renderer.getContext()
  if (!(gl instanceof WebGL2RenderingContext)) return false

  gl.getExtension('EXT_color_buffer_float')
  gl.getExtension('EXT_color_buffer_half_float')

  const tex = gl.createTexture()
  const fbo = gl.createFramebuffer()
  if (!tex || !fbo) {
    if (tex) gl.deleteTexture(tex)
    if (fbo) gl.deleteFramebuffer(fbo)
    return false
  }

  const prevFbo = gl.getParameter(gl.FRAMEBUFFER_BINDING) as WebGLFramebuffer | null
  const prevTex = gl.getParameter(gl.TEXTURE_BINDING_2D) as WebGLTexture | null

  let supported = false
  try {
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, 2, 2, 0, gl.RGBA, gl.HALF_FLOAT, null)

    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
    supported = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE
  } catch {
    supported = false
  } finally {
    gl.bindFramebuffer(gl.FRAMEBUFFER, prevFbo)
    gl.bindTexture(gl.TEXTURE_2D, prevTex)
    gl.deleteFramebuffer(fbo)
    gl.deleteTexture(tex)
  }

  return supported
}

export class StudioPostPass {
  readonly sceneTarget: THREE.WebGLRenderTarget
  readonly isFloat: boolean

  private readonly bloomA: THREE.WebGLRenderTarget
  private readonly bloomB: THREE.WebGLRenderTarget
  private readonly quadGeometry: THREE.BufferGeometry
  private readonly quadCamera: THREE.OrthographicCamera
  private readonly quadScene: THREE.Scene
  private readonly quadMesh: THREE.Mesh

  private readonly extractMat: THREE.RawShaderMaterial
  private readonly kawaseMat: THREE.RawShaderMaterial
  private readonly compositeMat: THREE.RawShaderMaterial

  private width = 1
  private height = 1

  constructor(renderer: THREE.WebGLRenderer, width: number, height: number) {
    this.isFloat = probeHalfFloatFbo(renderer)
    const targetType = this.isFloat ? THREE.HalfFloatType : THREE.UnsignedByteType

    const safeW = Math.max(1, Math.floor(width))
    const safeH = Math.max(1, Math.floor(height))
    const halfW = Math.max(1, Math.floor(safeW * 0.5))
    const halfH = Math.max(1, Math.floor(safeH * 0.5))

    this.width = safeW
    this.height = safeH

    this.sceneTarget = new THREE.WebGLRenderTarget(safeW, safeH, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: targetType,
      depthBuffer: true,
      stencilBuffer: false,
      generateMipmaps: false,
    })

    const bloomOpts: THREE.RenderTargetOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: targetType,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    }
    this.bloomA = new THREE.WebGLRenderTarget(halfW, halfH, bloomOpts)
    this.bloomB = new THREE.WebGLRenderTarget(halfW, halfH, bloomOpts)

    // Single fullscreen triangle (3 vertices) — GPU guardrail #8
    this.quadGeometry = new THREE.BufferGeometry()
    this.quadGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3),
    )

    this.extractMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: STUDIO_FULLSCREEN_VERT,
      fragmentShader: STUDIO_BLOOM_EXTRACT_FRAG,
      uniforms: {
        uSceneTex: { value: this.sceneTarget.texture },
        uSceneTexelSize: { value: new THREE.Vector2(1 / safeW, 1 / safeH) },
      },
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
      toneMapped: false,
    })

    this.kawaseMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: STUDIO_KAWASE_VERT,
      fragmentShader: STUDIO_KAWASE_FRAG,
      uniforms: {
        uInputTex: { value: this.bloomB.texture },
        uTexelSize: { value: new THREE.Vector2(1 / halfW, 1 / halfH) },
        uHalfTexelSize: { value: new THREE.Vector2(0.5 / halfW, 0.5 / halfH) },
        uKernel: { value: 0.0 },
      },
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
      toneMapped: false,
    })

    this.compositeMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: STUDIO_FULLSCREEN_VERT,
      fragmentShader: STUDIO_COMPOSITE_FRAG,
      uniforms: {
        uSceneTex: { value: this.sceneTarget.texture },
        uBloomTex: { value: this.bloomB.texture },
        uSceneTexelSize: { value: new THREE.Vector2(1 / safeW, 1 / safeH) },
        uTime: { value: 0 },
        uVelocity: { value: 0 },
        uShockwave: { value: 0 },
        uVisualMode: { value: 0 },
        uReducedMotion: { value: 0 },
      },
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
      toneMapped: false,
    })

    this.quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    this.quadMesh = new THREE.Mesh(this.quadGeometry, this.compositeMat)
    this.quadMesh.frustumCulled = false
    this.quadScene = new THREE.Scene()
    this.quadScene.add(this.quadMesh)
  }

  setSize(width: number, height: number): void {
    const safeW = Math.max(1, Math.floor(width))
    const safeH = Math.max(1, Math.floor(height))
    if (safeW === this.width && safeH === this.height) return

    this.width = safeW
    this.height = safeH

    const halfW = Math.max(1, Math.floor(safeW * 0.5))
    const halfH = Math.max(1, Math.floor(safeH * 0.5))

    this.sceneTarget.setSize(safeW, safeH)
    this.bloomA.setSize(halfW, halfH)
    this.bloomB.setSize(halfW, halfH)

    const invW = 1 / safeW
    const invH = 1 / safeH
    const invHalfW = 1 / halfW
    const invHalfH = 1 / halfH

    ;(this.extractMat.uniforms.uSceneTexelSize!.value as THREE.Vector2).set(invW, invH)
    ;(this.compositeMat.uniforms.uSceneTexelSize!.value as THREE.Vector2).set(invW, invH)
    ;(this.kawaseMat.uniforms.uTexelSize!.value as THREE.Vector2).set(invHalfW, invHalfH)
    ;(this.kawaseMat.uniforms.uHalfTexelSize!.value as THREE.Vector2).set(
      invHalfW * 0.5,
      invHalfH * 0.5,
    )
  }

  /**
   * Pre-warms all 3 GLSL3 post-processing shader PSOs against a 1x1 scratch FBO.
   */
  prewarm(renderer: THREE.WebGLRenderer, scratchTarget: THREE.WebGLRenderTarget): void {
    const prevAutoClear = renderer.autoClear
    renderer.autoClear = false

    this.quadMesh.material = this.extractMat
    this.extractMat.uniforms.uSceneTex!.value = this.sceneTarget.texture
    renderer.setRenderTarget(scratchTarget)
    renderer.render(this.quadScene, this.quadCamera)

    this.quadMesh.material = this.kawaseMat
    this.kawaseMat.uniforms.uInputTex!.value = this.bloomB.texture
    this.kawaseMat.uniforms.uKernel!.value = 0.0
    renderer.setRenderTarget(scratchTarget)
    renderer.render(this.quadScene, this.quadCamera)

    this.quadMesh.material = this.compositeMat
    this.compositeMat.uniforms.uSceneTex!.value = this.sceneTarget.texture
    this.compositeMat.uniforms.uBloomTex!.value = this.bloomB.texture
    renderer.setRenderTarget(scratchTarget)
    renderer.render(this.quadScene, this.quadCamera)

    renderer.setRenderTarget(null)
    renderer.autoClear = prevAutoClear
  }

  /**
   * Executes bright-pass extract -> 4-pass Kawase blur [0, 1, 2, 2] -> ACES filmic composite to screen.
   */
  render(
    renderer: THREE.WebGLRenderer,
    timeSec: number,
    smoothVelocity: number,
    shockwavePulse: number,
    visualMode: VisualMode,
    reducedMotion: boolean,
  ): void {
    const prevAutoClear = renderer.autoClear
    renderer.autoClear = false

    // 1. Bright-pass extraction (sceneTarget -> bloomB at 1/2 resolution)
    this.quadMesh.material = this.extractMat
    this.extractMat.uniforms.uSceneTex!.value = this.sceneTarget.texture
    renderer.setRenderTarget(this.bloomB)
    renderer.render(this.quadScene, this.quadCamera)

    // 2. 4-pass Kawase Bloom ping-pong (bloomB <-> bloomA, kernels [0, 1, 2, 2] -> ends in bloomB)
    this.quadMesh.material = this.kawaseMat
    let readTarget = this.bloomB
    let writeTarget = this.bloomA

    for (let i = 0; i < KAWASE_KERNELS.length; i++) {
      this.kawaseMat.uniforms.uInputTex!.value = readTarget.texture
      this.kawaseMat.uniforms.uKernel!.value = KAWASE_KERNELS[i]!
      renderer.setRenderTarget(writeTarget)
      renderer.render(this.quadScene, this.quadCamera)

      const tmp = readTarget
      readTarget = writeTarget
      writeTarget = tmp
    }

    // 3. Final ACES Filmic + sRGB + grain + vignette studio composite directly to screen
    this.quadMesh.material = this.compositeMat
    const compUniforms = this.compositeMat.uniforms
    compUniforms.uSceneTex!.value = this.sceneTarget.texture
    compUniforms.uBloomTex!.value = readTarget.texture
    compUniforms.uTime!.value = timeSec
    compUniforms.uVelocity!.value = smoothVelocity
    compUniforms.uShockwave!.value = shockwavePulse
    compUniforms.uVisualMode!.value = visualModeToInt(visualMode)
    compUniforms.uReducedMotion!.value = reducedMotion ? 1.0 : 0.0

    renderer.setRenderTarget(null)
    renderer.render(this.quadScene, this.quadCamera)

    renderer.autoClear = prevAutoClear
  }

  dispose(): void {
    this.sceneTarget.dispose()
    this.bloomA.dispose()
    this.bloomB.dispose()
    this.quadGeometry.dispose()
    this.extractMat.dispose()
    this.kawaseMat.dispose()
    this.compositeMat.dispose()
  }
}

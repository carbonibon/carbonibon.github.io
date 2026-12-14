import * as THREE from 'three'
import {
  FLUID_ADVECT_FRAG,
  FLUID_BASE_VERT,
  FLUID_CURL_FRAG,
  FLUID_DIVERGENCE_FRAG,
  FLUID_FORCES_FRAG,
  FLUID_GRAD_SUB_FRAG,
  FLUID_PRESSURE_FRAG,
  FLUID_SPLAT_FRAG,
  FLUID_VORTICITY_FRAG,
} from './shaders/fluidSim.glsl'

interface DoubleFBO {
  read: THREE.WebGLRenderTarget
  write: THREE.WebGLRenderTarget
  swap: () => void
  dispose: () => void
}

const SIM_RES = 128
const MAX_SPLATS = 16

function createDoubleFBO(
  w: number,
  h: number,
  type: THREE.TextureDataType,
  filter: THREE.MagnificationTextureFilter,
): DoubleFBO {
  const opts: THREE.RenderTargetOptions = {
    type,
    format: THREE.RGBAFormat,
    minFilter: filter,
    magFilter: filter,
    depthBuffer: false,
    stencilBuffer: false,
    generateMipmaps: false,
  }
  let read = new THREE.WebGLRenderTarget(w, h, opts)
  let write = new THREE.WebGLRenderTarget(w, h, opts)
  return {
    get read() {
      return read
    },
    get write() {
      return write
    },
    swap() {
      const tmp = read
      read = write
      write = tmp
    },
    dispose() {
      read.dispose()
      write.dispose()
    },
  }
}

function createSingleFBO(
  w: number,
  h: number,
  type: THREE.TextureDataType,
  filter: THREE.MagnificationTextureFilter,
): THREE.WebGLRenderTarget {
  return new THREE.WebGLRenderTarget(w, h, {
    type,
    format: THREE.RGBAFormat,
    minFilter: filter,
    magFilter: filter,
    depthBuffer: false,
    stencilBuffer: false,
    generateMipmaps: false,
  })
}

export function probeHalfFloatSupport(renderer: THREE.WebGLRenderer): boolean {
  const gl = renderer.getContext()
  const extFloat = gl.getExtension('EXT_color_buffer_float')
  const extHalf = gl.getExtension('EXT_color_buffer_half_float')
  if (!renderer.capabilities.isWebGL2 || (!extFloat && !extHalf)) {
    return false
  }
  const probe = new THREE.WebGLRenderTarget(4, 4, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    stencilBuffer: false,
    generateMipmaps: false,
  })
  renderer.setRenderTarget(probe)
  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER)
  renderer.setRenderTarget(null)
  probe.dispose()
  return status === gl.FRAMEBUFFER_COMPLETE
}

export class InkFluidSim {
  readonly isFloat: boolean
  readonly dyeRes: number
  readonly jacobiIters: number
  readonly signedMode: number

  private readonly velocity: DoubleFBO
  private readonly pressure: DoubleFBO
  private readonly dye: DoubleFBO
  private readonly divergence: THREE.WebGLRenderTarget
  private readonly curl: THREE.WebGLRenderTarget

  private readonly simScene = new THREE.Scene()
  private readonly simCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private readonly triGeo: THREE.BufferGeometry
  private readonly triMesh: THREE.Mesh

  private readonly splatMat: THREE.RawShaderMaterial
  private readonly forcesMat: THREE.RawShaderMaterial
  private readonly curlMat: THREE.RawShaderMaterial
  private readonly vorticityMat: THREE.RawShaderMaterial
  private readonly divergenceMat: THREE.RawShaderMaterial
  private readonly pressureMat: THREE.RawShaderMaterial
  private readonly gradSubMat: THREE.RawShaderMaterial
  private readonly advectMat: THREE.RawShaderMaterial

  // Pre-allocated zero-GC splat ring buffer (maxSplats = 16)
  private readonly sU = new Float32Array(MAX_SPLATS)
  private readonly sV = new Float32Array(MAX_SPLATS)
  private readonly sDx = new Float32Array(MAX_SPLATS)
  private readonly sDy = new Float32Array(MAX_SPLATS)
  private readonly sRad = new Float32Array(MAX_SPLATS)
  private readonly sInk = new Float32Array(MAX_SPLATS)
  private splatHead = 0
  private splatCount = 0
  private aspect = 1.6
  private ambientTimer = 0
  private readonly clearColorScratch = new THREE.Color(0x000000)

  constructor(renderer: THREE.WebGLRenderer, isMobile: boolean) {
    this.isFloat = probeHalfFloatSupport(renderer)
    const fboType = this.isFloat ? THREE.HalfFloatType : THREE.UnsignedByteType
    this.signedMode = this.isFloat ? 0.0 : 1.0
    this.dyeRes = isMobile ? 256 : 384
    this.jacobiIters = isMobile ? 6 : 10

    const simFilter = this.isFloat ? THREE.LinearFilter : THREE.NearestFilter
    this.velocity = createDoubleFBO(SIM_RES, SIM_RES, fboType, simFilter)
    this.pressure = createDoubleFBO(SIM_RES, SIM_RES, fboType, THREE.NearestFilter)
    this.divergence = createSingleFBO(SIM_RES, SIM_RES, fboType, THREE.NearestFilter)
    this.curl = createSingleFBO(SIM_RES, SIM_RES, fboType, THREE.NearestFilter)
    this.dye = createDoubleFBO(this.dyeRes, this.dyeRes, fboType, THREE.LinearFilter)

    // Initialize FBOs cleanly (zero velocity in signed byte mode = 0.5)
    this.clearSignedTargets(renderer)

    this.triGeo = new THREE.BufferGeometry()
    this.triGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3),
    )

    const simTexel = new THREE.Vector2(1 / SIM_RES, 1 / SIM_RES)
    const dyeTexel = new THREE.Vector2(1 / this.dyeRes, 1 / this.dyeRes)

    this.splatMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLUID_BASE_VERT,
      fragmentShader: FLUID_SPLAT_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTarget: { value: this.velocity.read.texture },
        uPoint: { value: new THREE.Vector2(0.5, 0.5) },
        uImpulse: { value: new THREE.Vector2(0, 0) },
        uRadius: { value: 0.004 },
        uAspect: { value: 1.6 },
        uIsVelocity: { value: 1.0 },
        uInkAmount: { value: 0.85 },
        uSignedMode: { value: this.signedMode },
      },
    })

    this.forcesMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLUID_BASE_VERT,
      fragmentShader: FLUID_FORCES_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uVelocity: { value: this.velocity.read.texture },
        uDt: { value: 0.016 },
        uVortexStrength: { value: 0 },
        uWellActive: { value: 0 },
        uWellUv: { value: new THREE.Vector2(0.5, 0.5) },
        uSignedMode: { value: this.signedMode },
      },
    })

    this.curlMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLUID_BASE_VERT,
      fragmentShader: FLUID_CURL_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uVelocity: { value: this.velocity.read.texture },
        uTexelSize: { value: simTexel.clone() },
        uSignedMode: { value: this.signedMode },
      },
    })

    this.vorticityMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLUID_BASE_VERT,
      fragmentShader: FLUID_VORTICITY_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uVelocity: { value: this.velocity.read.texture },
        uCurl: { value: this.curl.texture },
        uTexelSize: { value: simTexel.clone() },
        uCurlStrength: { value: 26.0 },
        uDt: { value: 0.016 },
        uSignedMode: { value: this.signedMode },
      },
    })

    this.divergenceMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLUID_BASE_VERT,
      fragmentShader: FLUID_DIVERGENCE_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uVelocity: { value: this.velocity.read.texture },
        uTexelSize: { value: simTexel.clone() },
        uSignedMode: { value: this.signedMode },
      },
    })

    this.pressureMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLUID_BASE_VERT,
      fragmentShader: FLUID_PRESSURE_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uPressure: { value: this.pressure.read.texture },
        uDivergence: { value: this.divergence.texture },
        uTexelSize: { value: simTexel.clone() },
        uSignedMode: { value: this.signedMode },
      },
    })

    this.gradSubMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLUID_BASE_VERT,
      fragmentShader: FLUID_GRAD_SUB_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uPressure: { value: this.pressure.read.texture },
        uVelocity: { value: this.velocity.read.texture },
        uTexelSize: { value: simTexel.clone() },
        uSignedMode: { value: this.signedMode },
      },
    })

    this.advectMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: FLUID_BASE_VERT,
      fragmentShader: FLUID_ADVECT_FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uVelocity: { value: this.velocity.read.texture },
        uSource: { value: this.velocity.read.texture },
        uTexelSize: { value: dyeTexel },
        uDt: { value: 0.016 },
        uDissipation: { value: 1.1 },
        uIsVelocity: { value: 1.0 },
        uSignedMode: { value: this.signedMode },
      },
    })

    this.triMesh = new THREE.Mesh(this.triGeo, this.splatMat)
    this.triMesh.frustumCulled = false
    this.simScene.add(this.triMesh)
  }

  get dyeTexture(): THREE.Texture {
    return this.dye.read.texture
  }

  get velocityTexture(): THREE.Texture {
    return this.velocity.read.texture
  }

  setAspect(aspect: number): void {
    this.aspect = Math.max(aspect, 0.35)
  }

  enqueueSplat(u: number, v: number, dx: number, dy: number, radius = 0.0038, ink = 0.92): void {
    const idx = (this.splatHead + this.splatCount) % MAX_SPLATS
    this.sU[idx] = u
    this.sV[idx] = v
    this.sDx[idx] = dx
    this.sDy[idx] = dy
    this.sRad[idx] = radius
    this.sInk[idx] = ink
    if (this.splatCount < MAX_SPLATS) {
      this.splatCount += 1
    } else {
      this.splatHead = (this.splatHead + 1) % MAX_SPLATS
    }
  }

  enqueueSlashSplats(x0Ndc: number, y0Ndc: number, x1Ndc: number, y1Ndc: number): void {
    const dx = x1Ndc - x0Ndc
    const dy = y1Ndc - y0Ndc
    const len = Math.hypot(dx, dy) || 1
    const nx = -dy / len
    const ny = dx / len
    for (let i = 0; i < 6; i++) {
      const t = i / 5
      const u = (x0Ndc + dx * t) * 0.5 + 0.5
      const v = (y0Ndc + dy * t) * 0.5 + 0.5
      const sign = i % 2 === 0 ? 1 : -1
      this.enqueueSplat(
        u,
        v,
        (dx / len) * 2.1 + nx * sign * 0.85,
        (dy / len) * 2.1 + ny * sign * 0.85,
        0.0046,
        1.25,
      )
    }
  }

  private clearSignedTargets(renderer: THREE.WebGLRenderer): void {
    const prevAuto = renderer.autoClear
    renderer.getClearColor(this.clearColorScratch)
    const prevAlpha = renderer.getClearAlpha()
    renderer.autoClear = false

    const zeroVal = this.isFloat ? 0.0 : 0.5
    const targets = [
      this.velocity.read,
      this.velocity.write,
      this.pressure.read,
      this.pressure.write,
      this.divergence,
      this.curl,
    ]
    renderer.setClearColor(new THREE.Color(zeroVal, zeroVal, zeroVal), 1)
    for (let i = 0; i < targets.length; i++) {
      renderer.setRenderTarget(targets[i]!)
      renderer.clear(true, false, false)
    }
    renderer.setClearColor(0x000000, 1)
    renderer.setRenderTarget(this.dye.read)
    renderer.clear(true, false, false)
    renderer.setRenderTarget(this.dye.write)
    renderer.clear(true, false, false)

    renderer.setRenderTarget(null)
    renderer.setClearColor(this.clearColorScratch, prevAlpha)
    renderer.autoClear = prevAuto
  }

  private blit(renderer: THREE.WebGLRenderer, mat: THREE.RawShaderMaterial, target: THREE.WebGLRenderTarget): void {
    this.triMesh.material = mat
    renderer.setRenderTarget(target)
    renderer.render(this.simScene, this.simCamera)
  }

  prewarm(renderer: THREE.WebGLRenderer, scratchTarget: THREE.WebGLRenderTarget): void {
    const mats = [
      this.splatMat,
      this.forcesMat,
      this.curlMat,
      this.vorticityMat,
      this.divergenceMat,
      this.pressureMat,
      this.gradSubMat,
      this.advectMat,
    ]
    for (let i = 0; i < mats.length; i++) {
      this.blit(renderer, mats[i]!, scratchTarget)
    }
    renderer.setRenderTarget(null)
    // Seed initial delicate obsidian ink curl so chamber feels tactile immediately at t=0
    this.enqueueSplat(0.46, 0.52, 0.9, 0.45, 0.0055, 0.65)
    this.enqueueSplat(0.55, 0.48, -0.75, -0.35, 0.0052, 0.55)
  }

  step(
    renderer: THREE.WebGLRenderer,
    dtSec: number,
    timeSec: number,
    vortexStrength: number,
    wellStrength: number,
    wellU: number,
    wellV: number,
  ): void {
    const dt = Math.min(dtSec, 0.033)

    // Subtle idle obsidian fluid breath every ~2.2s so chamber ink stays alive
    this.ambientTimer += dt
    if (this.ambientTimer > 2.2) {
      this.ambientTimer = 0
      const u = 0.5 + Math.cos(timeSec * 0.47) * 0.14
      const v = 0.52 + Math.sin(timeSec * 0.63) * 0.12
      this.enqueueSplat(u, v, Math.cos(timeSec) * 0.48, Math.sin(timeSec * 1.3) * 0.48, 0.004, 0.34)
    }

    // 1. Drain fixed-capacity splat ring buffer (zero-GC)
    this.splatMat.uniforms.uAspect!.value = this.aspect
    while (this.splatCount > 0) {
      const idx = this.splatHead
      this.splatHead = (this.splatHead + 1) % MAX_SPLATS
      this.splatCount -= 1

      const su = this.sU[idx]!
      const sv = this.sV[idx]!
      const sdx = this.sDx[idx]!
      const sdy = this.sDy[idx]!
      const rad = this.sRad[idx]!
      const ink = this.sInk[idx]!

      ;(this.splatMat.uniforms.uPoint!.value as THREE.Vector2).set(su, sv)
      ;(this.splatMat.uniforms.uImpulse!.value as THREE.Vector2).set(sdx, sdy)
      this.splatMat.uniforms.uRadius!.value = rad
      this.splatMat.uniforms.uInkAmount!.value = ink

      this.splatMat.uniforms.uIsVelocity!.value = 1.0
      this.splatMat.uniforms.uTarget!.value = this.velocity.read.texture
      this.blit(renderer, this.splatMat, this.velocity.write)
      this.velocity.swap()

      this.splatMat.uniforms.uIsVelocity!.value = 0.0
      this.splatMat.uniforms.uTarget!.value = this.dye.read.texture
      this.blit(renderer, this.splatMat, this.dye.write)
      this.dye.swap()
    }

    // 2. External forces (Act IV-V Radial Gravity Sink + Frame-Drag Vortex, Act II Gravity Well)
    if (vortexStrength > 0.001 || wellStrength > 0.01) {
      this.forcesMat.uniforms.uVelocity!.value = this.velocity.read.texture
      this.forcesMat.uniforms.uDt!.value = dt
      this.forcesMat.uniforms.uVortexStrength!.value = vortexStrength
      this.forcesMat.uniforms.uWellActive!.value = wellStrength
      ;(this.forcesMat.uniforms.uWellUv!.value as THREE.Vector2).set(wellU, wellV)
      this.blit(renderer, this.forcesMat, this.velocity.write)
      this.velocity.swap()
    }

    // 3. Curl & Vorticity Confinement
    this.curlMat.uniforms.uVelocity!.value = this.velocity.read.texture
    this.blit(renderer, this.curlMat, this.curl)

    this.vorticityMat.uniforms.uVelocity!.value = this.velocity.read.texture
    this.vorticityMat.uniforms.uCurl!.value = this.curl.texture
    this.vorticityMat.uniforms.uDt!.value = dt
    this.blit(renderer, this.vorticityMat, this.velocity.write)
    this.velocity.swap()

    // 4. Divergence & Jacobi Pressure Projection
    this.divergenceMat.uniforms.uVelocity!.value = this.velocity.read.texture
    this.blit(renderer, this.divergenceMat, this.divergence)

    this.pressureMat.uniforms.uDivergence!.value = this.divergence.texture
    for (let i = 0; i < this.jacobiIters; i++) {
      this.pressureMat.uniforms.uPressure!.value = this.pressure.read.texture
      this.blit(renderer, this.pressureMat, this.pressure.write)
      this.pressure.swap()
    }

    this.gradSubMat.uniforms.uPressure!.value = this.pressure.read.texture
    this.gradSubMat.uniforms.uVelocity!.value = this.velocity.read.texture
    this.blit(renderer, this.gradSubMat, this.velocity.write)
    this.velocity.swap()

    // 5. Advect Velocity & Dye
    this.advectMat.uniforms.uVelocity!.value = this.velocity.read.texture
    this.advectMat.uniforms.uSource!.value = this.velocity.read.texture
    ;(this.advectMat.uniforms.uTexelSize!.value as THREE.Vector2).set(1 / SIM_RES, 1 / SIM_RES)
    this.advectMat.uniforms.uDt!.value = dt
    this.advectMat.uniforms.uDissipation!.value = 1.05
    this.advectMat.uniforms.uIsVelocity!.value = 1.0
    this.blit(renderer, this.advectMat, this.velocity.write)
    this.velocity.swap()

    this.advectMat.uniforms.uVelocity!.value = this.velocity.read.texture
    this.advectMat.uniforms.uSource!.value = this.dye.read.texture
    ;(this.advectMat.uniforms.uTexelSize!.value as THREE.Vector2).set(1 / this.dyeRes, 1 / this.dyeRes)
    this.advectMat.uniforms.uDissipation!.value = 0.85
    this.advectMat.uniforms.uIsVelocity!.value = 0.0
    this.blit(renderer, this.advectMat, this.dye.write)
    this.dye.swap()

    renderer.setRenderTarget(null)
  }

  dispose(): void {
    this.velocity.dispose()
    this.pressure.dispose()
    this.dye.dispose()
    this.divergence.dispose()
    this.curl.dispose()
    this.triGeo.dispose()
    this.splatMat.dispose()
    this.forcesMat.dispose()
    this.curlMat.dispose()
    this.vorticityMat.dispose()
    this.divergenceMat.dispose()
    this.pressureMat.dispose()
    this.gradSubMat.dispose()
    this.advectMat.dispose()
  }
}

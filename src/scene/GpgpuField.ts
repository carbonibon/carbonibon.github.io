import * as THREE from 'three'
import {
  FULLSCREEN_TRIANGLE_VERT,
  GPGPU_POSITION_FRAG,
  GPGPU_VELOCITY_FRAG,
} from './shaders/gpgpuSim.glsl'
import { SHARDS_FRAG, SHARDS_VERT } from './shaders/shards.glsl'

const COPY_SEED_FRAG = /* glsl */ `precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uSeedTex;
void main() {
  fragColor = texture(uSeedTex, vUv);
}
`

const ZERO_VEL_FRAG = /* glsl */ `precision highp float;
in vec2 vUv;
out vec4 fragColor;
void main() {
  fragColor = vec4(0.0, 0.0, 0.0, 0.0);
}
`

export function createFullscreenTriangleGeometry(): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry()
  const verts = new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0])
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3))
  return geo
}

/**
 * Builds a sleek 8-triangle octahedral carbon blade for hardware instancing.
 */
function createShardBaseGeometry(): THREE.BufferGeometry {
  const geo = new THREE.OctahedronGeometry(1, 0)
  // Stretch along Y so each shard reads like a sharp calligraphic ink blade
  const pos = geo.getAttribute('position')
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) * 0.42
    const y = pos.getY(i) * 1.45
    const z = pos.getZ(i) * 0.42
    pos.setXYZ(i, x, y, z)
  }
  geo.computeVertexNormals()
  return geo
}

function deterministicRand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453123
  return x - Math.floor(x)
}

export interface GpgpuUpdateParams {
  timeSec: number
  dtSec: number
  attractorIndex: number
  inkModeIndex: number
  turbulence: number
  scrollProgress: number
  scrollVel: number
  impact: number
  pointerWorld: THREE.Vector3
  pointerActive: number
  pointerPressed: number
}

export class GpgpuField {
  readonly mesh: THREE.Mesh
  readonly particleCount: number
  readonly usesFbo: boolean

  private readonly simSize: number
  private readonly simScene: THREE.Scene
  private readonly simCamera: THREE.OrthographicCamera
  private readonly simQuad: THREE.Mesh
  private readonly triangleGeo: THREE.BufferGeometry

  private readonly seedTex: THREE.DataTexture
  private readonly posTargets: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget] | null
  private readonly velTargets: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget] | null
  private readonly velMat: THREE.RawShaderMaterial | null
  private readonly posMat: THREE.RawShaderMaterial | null
  private readonly shardMat: THREE.RawShaderMaterial
  private readonly instancedGeo: THREE.InstancedBufferGeometry
  private pingIndex = 0

  constructor(renderer: THREE.WebGLRenderer, isMobile: boolean) {
    this.simSize = isMobile ? 96 : 168
    this.particleCount = this.simSize * this.simSize
    this.simScene = new THREE.Scene()
    this.simCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    this.triangleGeo = createFullscreenTriangleGeometry()
    this.simQuad = new THREE.Mesh(this.triangleGeo)
    this.simQuad.frustumCulled = false
    this.simScene.add(this.simQuad)

    // Seed initial particle coordinates cleanly on a carbon shell around the singularity
    const seedData = new Float32Array(this.particleCount * 4)
    const simUvs = new Float32Array(this.particleCount * 2)
    const rands = new Float32Array(this.particleCount * 4)

    for (let y = 0; y < this.simSize; y++) {
      for (let x = 0; x < this.simSize; x++) {
        const i = y * this.simSize + x
        const r1 = deterministicRand(i * 1.13 + 0.17)
        const r2 = deterministicRand(i * 2.41 + 1.91)
        const r3 = deterministicRand(i * 3.77 + 4.33)
        const r4 = deterministicRand(i * 5.09 + 7.13)

        const theta = r1 * Math.PI * 2
        const phi = Math.acos(2 * r2 - 1)
        const radius = 1.25 + r3 * 2.1

        seedData[i * 4 + 0] = radius * Math.sin(phi) * Math.cos(theta)
        seedData[i * 4 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.85
        seedData[i * 4 + 2] = radius * Math.cos(phi)
        seedData[i * 4 + 3] = 0.1 + r4 * 0.9

        simUvs[i * 2 + 0] = (x + 0.5) / this.simSize
        simUvs[i * 2 + 1] = (y + 0.5) / this.simSize

        rands[i * 4 + 0] = r1
        rands[i * 4 + 1] = r2
        rands[i * 4 + 2] = r3
        rands[i * 4 + 3] = r4
      }
    }

    this.seedTex = new THREE.DataTexture(
      seedData,
      this.simSize,
      this.simSize,
      THREE.RGBAFormat,
      THREE.FloatType,
    )
    this.seedTex.minFilter = THREE.NearestFilter
    this.seedTex.magFilter = THREE.NearestFilter
    this.seedTex.generateMipmaps = false
    this.seedTex.needsUpdate = true

    // Probe real hardware HalfFloat FBO write support
    const gl = renderer.getContext()
    const extFloat = gl.getExtension('EXT_color_buffer_float')
    const extHalf = gl.getExtension('EXT_color_buffer_half_float')
    let canUseFbo = Boolean(renderer.capabilities.isWebGL2 && (extFloat || extHalf))

    let posTargets: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget] | null = null
    let velTargets: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget] | null = null
    let velMat: THREE.RawShaderMaterial | null = null
    let posMat: THREE.RawShaderMaterial | null = null

    if (canUseFbo) {
      const rtOpts: THREE.RenderTargetOptions = {
        type: THREE.HalfFloatType,
        format: THREE.RGBAFormat,
        minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter,
        depthBuffer: false,
        stencilBuffer: false,
        generateMipmaps: false,
      }
      const p0 = new THREE.WebGLRenderTarget(this.simSize, this.simSize, rtOpts)
      const p1 = new THREE.WebGLRenderTarget(this.simSize, this.simSize, rtOpts)
      const v0 = new THREE.WebGLRenderTarget(this.simSize, this.simSize, rtOpts)
      const v1 = new THREE.WebGLRenderTarget(this.simSize, this.simSize, rtOpts)

      // Verify framebuffer completeness on this GPU/driver
      renderer.setRenderTarget(p0)
      const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER)
      renderer.setRenderTarget(null)

      if (status === gl.FRAMEBUFFER_COMPLETE) {
        posTargets = [p0, p1]
        velTargets = [v0, v1]

        const copyMat = new THREE.RawShaderMaterial({
          glslVersion: THREE.GLSL3,
          vertexShader: FULLSCREEN_TRIANGLE_VERT,
          fragmentShader: COPY_SEED_FRAG,
          uniforms: { uSeedTex: { value: this.seedTex } },
          depthTest: false,
          depthWrite: false,
        })
        const zeroMat = new THREE.RawShaderMaterial({
          glslVersion: THREE.GLSL3,
          vertexShader: FULLSCREEN_TRIANGLE_VERT,
          fragmentShader: ZERO_VEL_FRAG,
          depthTest: false,
          depthWrite: false,
        })

        this.simQuad.material = copyMat
        renderer.setRenderTarget(p0)
        renderer.render(this.simScene, this.simCamera)
        renderer.setRenderTarget(p1)
        renderer.render(this.simScene, this.simCamera)

        this.simQuad.material = zeroMat
        renderer.setRenderTarget(v0)
        renderer.render(this.simScene, this.simCamera)
        renderer.setRenderTarget(v1)
        renderer.render(this.simScene, this.simCamera)
        renderer.setRenderTarget(null)

        copyMat.dispose()
        zeroMat.dispose()

        velMat = new THREE.RawShaderMaterial({
          glslVersion: THREE.GLSL3,
          vertexShader: FULLSCREEN_TRIANGLE_VERT,
          fragmentShader: GPGPU_VELOCITY_FRAG,
          depthTest: false,
          depthWrite: false,
          uniforms: {
            uPosTex: { value: p0.texture },
            uVelTex: { value: v0.texture },
            uSeedTex: { value: this.seedTex },
            uTime: { value: 0 },
            uDt: { value: 0.016 },
            uAttractor: { value: 0 },
            uTurbulence: { value: 0.42 },
            uScrollVel: { value: 0 },
            uScroll: { value: 0 },
            uPointerWorld: { value: new THREE.Vector3() },
            uPointerActive: { value: 0 },
            uPointerPressed: { value: 0 },
          },
        })

        posMat = new THREE.RawShaderMaterial({
          glslVersion: THREE.GLSL3,
          vertexShader: FULLSCREEN_TRIANGLE_VERT,
          fragmentShader: GPGPU_POSITION_FRAG,
          depthTest: false,
          depthWrite: false,
          uniforms: {
            uPosTex: { value: p0.texture },
            uVelTex: { value: v1.texture },
            uSeedTex: { value: this.seedTex },
            uTime: { value: 0 },
            uDt: { value: 0.016 },
            uScrollVel: { value: 0 },
          },
        })
      } else {
        p0.dispose()
        p1.dispose()
        v0.dispose()
        v1.dispose()
        canUseFbo = false
      }
    }

    this.usesFbo = canUseFbo
    this.posTargets = posTargets
    this.velTargets = velTargets
    this.velMat = velMat
    this.posMat = posMat

    // Build hardware-instanced carbon shards geometry
    const baseGeo = createShardBaseGeometry()
    this.instancedGeo = new THREE.InstancedBufferGeometry()
    this.instancedGeo.setAttribute('position', baseGeo.getAttribute('position'))
    this.instancedGeo.setAttribute('normal', baseGeo.getAttribute('normal'))
    this.instancedGeo.setAttribute('aSimUv', new THREE.InstancedBufferAttribute(simUvs, 2))
    this.instancedGeo.setAttribute('aRand', new THREE.InstancedBufferAttribute(rands, 4))
    this.instancedGeo.instanceCount = this.particleCount
    baseGeo.dispose()

    this.shardMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: SHARDS_VERT,
      fragmentShader: SHARDS_FRAG,
      transparent: true,
      depthTest: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPosTex: { value: posTargets ? posTargets[0].texture : this.seedTex },
        uVelTex: { value: velTargets ? velTargets[0].texture : this.seedTex },
        uUseFbo: { value: this.usesFbo ? 1 : 0 },
        uTime: { value: 0 },
        uAttractor: { value: 0 },
        uScroll: { value: 0 },
        uTurbulence: { value: 0.42 },
        uImpact: { value: 0 },
        uInkMode: { value: 0 },
        uPointerWorld: { value: new THREE.Vector3() },
        uPointerActive: { value: 0 },
        uPointerPressed: { value: 0 },
      },
    })

    this.mesh = new THREE.Mesh(this.instancedGeo, this.shardMat)
    this.mesh.frustumCulled = false
    this.mesh.renderOrder = 2

    // Pre-warm 28 GPGPU steps on startup so Frame 1 already displays the mature Lorenz manifold!
    if (this.usesFbo) {
      const warmPtr = new THREE.Vector3()
      for (let step = 0; step < 28; step++) {
        this.stepSimulation(renderer, {
          timeSec: step * 0.025,
          dtSec: 0.025,
          attractorIndex: 0,
          inkModeIndex: 0,
          turbulence: 0.42,
          scrollProgress: 0,
          scrollVel: 0,
          impact: 0,
          pointerWorld: warmPtr,
          pointerActive: 0,
          pointerPressed: 0,
        })
      }
    }
  }

  stepSimulation(renderer: THREE.WebGLRenderer, p: GpgpuUpdateParams): void {
    const clampedDt = Math.min(p.dtSec, 0.033)

    if (this.usesFbo && this.posTargets && this.velTargets && this.velMat && this.posMat) {
      const readIdx = this.pingIndex
      const writeIdx = 1 - this.pingIndex

      // Pass 1: Velocity Integration
      const vu = this.velMat.uniforms
      vu.uPosTex!.value = this.posTargets[readIdx]!.texture
      vu.uVelTex!.value = this.velTargets[readIdx]!.texture
      vu.uTime!.value = p.timeSec
      vu.uDt!.value = clampedDt
      vu.uAttractor!.value = p.attractorIndex
      vu.uTurbulence!.value = p.turbulence
      vu.uScrollVel!.value = p.scrollVel
      vu.uScroll!.value = p.scrollProgress
      ;(vu.uPointerWorld!.value as THREE.Vector3).copy(p.pointerWorld)
      vu.uPointerActive!.value = p.pointerActive
      vu.uPointerPressed!.value = p.pointerPressed

      this.simQuad.material = this.velMat
      renderer.setRenderTarget(this.velTargets[writeIdx]!)
      renderer.render(this.simScene, this.simCamera)

      // Pass 2: Position Advection
      const pu = this.posMat.uniforms
      pu.uPosTex!.value = this.posTargets[readIdx]!.texture
      pu.uVelTex!.value = this.velTargets[writeIdx]!.texture
      pu.uTime!.value = p.timeSec
      pu.uDt!.value = clampedDt
      pu.uScrollVel!.value = p.scrollVel

      this.simQuad.material = this.posMat
      renderer.setRenderTarget(this.posTargets[writeIdx]!)
      renderer.render(this.simScene, this.simCamera)
      renderer.setRenderTarget(null)

      this.pingIndex = writeIdx
      this.shardMat.uniforms.uPosTex!.value = this.posTargets[writeIdx]!.texture
      this.shardMat.uniforms.uVelTex!.value = this.velTargets[writeIdx]!.texture
    }

    // Update render shader uniforms (zero allocations)
    const su = this.shardMat.uniforms
    su.uTime!.value = p.timeSec
    su.uAttractor!.value = p.attractorIndex
    su.uScroll!.value = p.scrollProgress
    su.uTurbulence!.value = p.turbulence
    su.uImpact!.value = p.impact
    su.uInkMode!.value = p.inkModeIndex
    ;(su.uPointerWorld!.value as THREE.Vector3).copy(p.pointerWorld)
    su.uPointerActive!.value = p.pointerActive
    su.uPointerPressed!.value = p.pointerPressed
  }

  dispose(): void {
    this.instancedGeo.dispose()
    this.shardMat.dispose()
    this.triangleGeo.dispose()
    this.seedTex.dispose()
    this.velMat?.dispose()
    this.posMat?.dispose()
    if (this.posTargets) {
      this.posTargets[0].dispose()
      this.posTargets[1].dispose()
    }
    if (this.velTargets) {
      this.velTargets[0].dispose()
      this.velTargets[1].dispose()
    }
  }
}

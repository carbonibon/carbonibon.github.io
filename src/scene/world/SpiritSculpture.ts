import * as THREE from 'three'
import type { VisualMode } from '../../engine/store'
import {
  SPIRIT_DEPTH_FRAG,
  SPIRIT_DEPTH_VERT,
  SPIRIT_RENDER_FRAG,
  SPIRIT_RENDER_VERT,
} from '../shaders/spiritRender.glsl'
import {
  SPIRIT_INIT_FRAG,
  SPIRIT_SIM_FRAG,
  SPIRIT_SIM_VERT,
} from '../shaders/spiritSim.glsl'

const TWO_PI = Math.PI * 2
const BASELINE_FOV_TAN = Math.tan(THREE.MathUtils.degToRad(42 * 0.5))

function fract(x: number): number {
  return x - Math.floor(x)
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

function createRng(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Form 0 (scroll 0.00..0.24, Matter):
 * Taut sculptural 3-half-twist Mobius Ribbon Toroid centered at (0, 2.55, 0)
 * hovering above the y = 0 wet mirror floor.
 */
function generateForm0Mobius(count: number): Float32Array {
  const data = new Float32Array(count * 4)
  const rand = createRng(0xca7b0001)

  const tiltX = 0.42
  const tiltZ = -0.22
  const cosX = Math.cos(tiltX)
  const sinX = Math.sin(tiltX)
  const cosZ = Math.cos(tiltZ)
  const sinZ = Math.sin(tiltZ)

  for (let i = 0; i < count; i++) {
    const i4 = i * 4
    const u = (i + rand()) / count
    const theta = u * TWO_PI
    const phi = fract(i * 0.61803398875 + rand() * 0.04) * TWO_PI

    // 3-lobed organic toroid spine (radius ~2.30)
    const rLoop = 2.30 + 0.28 * Math.cos(3 * theta)
    const yLoop = 0.42 * Math.sin(3 * theta)
    const cosT = Math.cos(theta)
    const sinT = Math.sin(theta)

    const cx = rLoop * cosT
    const cy = yLoop
    const cz = rLoop * sinT

    // Analytical spine tangent dC/dtheta
    const drLoop = -0.84 * Math.sin(3 * theta)
    let tx = drLoop * cosT - rLoop * sinT
    let ty = 1.26 * Math.cos(3 * theta)
    let tz = drLoop * sinT + rLoop * cosT
    const tLen = Math.hypot(tx, ty, tz) || 1
    tx /= tLen
    ty /= tLen
    tz /= tLen

    // Orthonormal frame (N, B) around spine
    let nx = -tz
    let ny = 0
    let nz = tx
    const nLen = Math.hypot(nx, ny, nz) || 1
    nx /= nLen
    ny /= nLen
    nz /= nLen

    const bx = ty * nz - tz * ny
    const by = tz * nx - tx * nz
    const bz = tx * ny - ty * nx

    // 3 half-twist Mobius rotation along loop
    const twist = 1.5 * theta
    const cosTw = Math.cos(twist)
    const sinTw = Math.sin(twist)

    const rx = nx * cosTw + bx * sinTw
    const ry = ny * cosTw + by * sinTw
    const rz = nz * cosTw + bz * sinTw

    const ux = -nx * sinTw + bx * cosTw
    const uy = -ny * sinTw + by * cosTw
    const uz = -nz * sinTw + bz * cosTw

    // Dense surface-concentrated fluted architectural ribbon for silky solid cohesion
    const shellPick = rand()
    const radialFill = shellPick < 0.88
      ? 0.90 + rand() * 0.10
      : 0.42 + Math.sqrt(rand()) * 0.48
    const fluting = 1 + 0.07 * Math.cos(6 * phi)
    const halfWidth = 0.78 * radialFill * fluting
    const halfThick = 0.24 * radialFill * (1 + 0.10 * Math.sin(3 * phi))

    const crossU = Math.cos(phi) * halfWidth
    const crossV = Math.sin(phi) * halfThick

    let x = cx + rx * crossU + ux * crossV
    let y = cy + ry * crossU + uy * crossV
    let z = cz + rz * crossU + uz * crossV

    // Sculptural tilt around X then Z
    const y1 = y * cosX - z * sinX
    const z1 = y * sinX + z * cosX
    const x2 = x * cosZ - y1 * sinZ
    const y2 = x * sinZ + y1 * cosZ

    x = x2
    y = Math.max(0.38, y2 + 2.55)
    z = z1

    data[i4 + 0] = x
    data[i4 + 1] = y
    data[i4 + 2] = z
    data[i4 + 3] = fract(theta / TWO_PI + radialFill * 0.37)
  }

  return data
}

/**
 * Form 1 (scroll 0.24..0.48, Architecture):
 * Razor-defined Brutalist Hyperbolic Arch Lattice centered at (0, 2.7, -0.6)
 * spanning x: -3.8..3.8, y: 0.75..4.9, z: -3.2..2.2.
 */
function generateForm1ArchLattice(count: number): Float32Array {
  const data = new Float32Array(count * 4)
  const rand = createRng(0xca7b0002)

  const ribCount = 11
  const purlinCount = 7

  for (let i = 0; i < count; i++) {
    const i4 = i * 4
    const p = (i + 0.5) / count

    let x = 0
    let y = 2.7
    let z = -0.6
    let weight = 0.5

    if (p < 0.54) {
      // Layer A: 11 crisp parabolic-hyperbolic brutalist ribs
      const localP = p / 0.54
      const ribIdx = Math.min(ribCount - 1, Math.floor(localP * ribCount))
      const zNorm = (ribIdx / (ribCount - 1)) * 2 - 1
      const xNorm = rand() * 2 - 1

      const archBase = 0.84
      const crownHeight = 3.20 + 0.74 * Math.cos(zNorm * Math.PI * 0.68)
      const archY = archBase + crownHeight * (1 - xNorm * xNorm * 0.96)

      // Tight architectural rib section
      const finDepth = (rand() - 0.5) * 0.13
      const finHeight = (rand() - 0.5) * 0.20
      const finSpread = (rand() - 0.5) * 0.09

      x = xNorm * 3.66 + finSpread
      y = archY + finHeight
      z = -0.6 + zNorm * 2.50 + finDepth + xNorm * zNorm * 0.16
      weight = 0.35 + (1 - Math.abs(xNorm)) * 0.65
    } else if (p < 0.82) {
      // Layer B: 7 taut cross-vault hyperbolic-paraboloid saddle purlins
      const localP = (p - 0.54) / 0.28
      const purlinIdx = Math.min(purlinCount - 1, Math.floor(localP * purlinCount))
      const xNorm = ((purlinIdx / (purlinCount - 1)) * 2 - 1) * 0.86
      const zNorm = rand() * 2 - 1

      const saddleY = 2.75 + 1.22 * (0.65 * zNorm * zNorm - xNorm * xNorm) + 0.76 * (1 - xNorm * xNorm)
      const beamThick = (rand() - 0.5) * 0.12
      const beamHeight = (rand() - 0.5) * 0.14

      x = xNorm * 3.70 + beamThick
      y = saddleY + beamHeight
      z = -0.6 + zNorm * 2.54 + (rand() - 0.5) * 0.08
      weight = 0.5 + 0.5 * Math.abs(zNorm)
    } else if (p < 0.93) {
      // Layer C1: Intersecting diagonal groin-vault X-buttresses
      const diagSign = i % 2 === 0 ? 1 : -1
      const s = rand() * 2 - 1
      const archY = 0.92 + 3.78 * (1 - s * s * 0.92)

      x = s * 3.50 + (rand() - 0.5) * 0.14
      y = archY + (rand() - 0.5) * 0.16
      z = -0.6 + diagSign * s * 2.40 + (rand() - 0.5) * 0.14
      weight = 0.85
    } else {
      // Layer C2: Central suspended architectural tension oculus ring
      const angle = rand() * TWO_PI
      const ringR = 1.30 + (rand() - 0.5) * 0.16
      const ringThick = (rand() - 0.5) * 0.14
      x = Math.cos(angle) * ringR
      y = 2.95 + Math.sin(angle) * 0.28 + ringThick
      z = -0.6 + Math.sin(angle) * ringR * 0.88
      weight = 1.0
    }

    data[i4 + 0] = clamp(x, -3.8, 3.8)
    data[i4 + 1] = clamp(y, 0.78, 4.88)
    data[i4 + 2] = clamp(z, -3.18, 2.18)
    data[i4 + 3] = weight
  }

  return data
}

/**
 * Form 2 (scroll 0.48..0.78, Artifacts):
 * Low, distant atmospheric floor-mist ring (r = 13.0..16.5, y = 0.25..2.85)
 * keeping the central gallery stage AND upper header completely clear for the 3 PBR artifacts.
 */
function generateForm2SanctuaryHalo(count: number): Float32Array {
  const data = new Float32Array(count * 4)
  const rand = createRng(0xca7b0003)

  for (let i = 0; i < count; i++) {
    const i4 = i * 4
    const theta = ((i + rand()) / count) * TWO_PI
    const band = i % 3
    const bandPhase = (band * TWO_PI) / 3

    // Distant perimeter mist strictly within r = 13.0..16.5
    const rBase = 13.1 + Math.pow(rand(), 0.9) * 3.35
    const rWave = 0.22 * Math.sin(3 * theta + bandPhase)
    const r = clamp(rBase + rWave, 13.0, 16.5)

    // Low floor-hugging mist concentrated near y = 0.35..2.1, capped strictly <= 2.85
    const yBase = 0.32 + Math.pow(rand(), 1.55) * 2.15
    const yUndul = 0.32 * Math.sin(2 * theta + bandPhase) + 0.14 * Math.cos(5 * theta - bandPhase)
    const y = clamp(yBase + yUndul, 0.25, 2.85)

    data[i4 + 0] = Math.cos(theta) * r
    data[i4 + 1] = y
    data[i4 + 2] = Math.sin(theta) * r
    data[i4 + 3] = (y - 0.25) / 2.6
  }

  return data
}

/**
 * Form 3 (scroll 0.78..1.00, Horizon & Eclipse):
 * 100% Interstellar/Gargantua-style razor-thin relativistic accretion disk (tilted 13 deg,
 * r = 2.16..6.4, vertical thickness +/-0.18 thickening subtly along outer spiral arms)
 * + tight gravitational Einstein lensing halo hugging r = 2.18..2.65 above & below the sphere.
 * Zero polar jet chimney; central event horizon void (r < 2.08) stays pitch-black.
 */
function generateForm3AccretionDisk(count: number): Float32Array {
  const data = new Float32Array(count * 4)
  const rand = createRng(0xca7b0004)

  const cx = 0
  const cy = 2.65
  const cz = 0

  // Exact 13-degree tilted spinAxis matched to SPIRIT_SIM_FRAG: normalize(0.070, 0.974, 0.215)
  const upLen = Math.hypot(0.070, 0.974, 0.215)
  const ux = 0.070 / upLen
  const uy = 0.974 / upLen
  const uz = 0.215 / upLen

  // Right vector = normalize(cross((0, 0, 1), up)) = normalize(-uy, ux, 0)
  const rLen = Math.hypot(-uy, ux, 0) || 1
  const rx = -uy / rLen
  const ry = ux / rLen
  const rz = 0

  // Forward vector = cross(up, right)
  const fx = uy * rz - uz * ry
  const fy = uz * rx - ux * rz
  const fz = ux * ry - uy * rx

  for (let i = 0; i < count; i++) {
    const i4 = i * 4
    const p = (i + 0.5) / count

    let lx = 0
    let ly = 0
    let lz = 0
    let tagW = 1.0

    if (p < 0.84) {
      // 84%: Razor-thin Relativistic Accretion Disk (r = 2.16..6.40) with logarithmic spiral density waves
      const uRad = rand()
      const r = 2.16 + Math.pow(uRad, 1.55) * 4.24
      const radNorm = (r - 2.16) / 4.24

      // Slight 2-arm logarithmic spiral angular clustering
      const baseTheta = fract(i * 0.61803398875 + rand() * 0.04) * TWO_PI
      const spiralPull = 0.14 * Math.sin(2 * baseTheta - r * 1.15) * radNorm
      const theta = baseTheta + spiralPull

      // Smooth photographic relativistic profile (+/-0.055 inner ISCO -> +/-0.21 outer spiral arms)
      const g = (rand() + rand() + rand() - 1.5) * 0.78
      const spiralFlare = 1.0 + 0.24 * Math.sin(2 * theta - r * 1.15)
      const halfThick = clamp((0.055 + 0.155 * radNorm) * spiralFlare, 0.045, 0.21)
      const relWarp = 0.065 * Math.sin(2 * theta - r * 0.85) * radNorm

      const px = Math.cos(theta) * r
      const pz = Math.sin(theta) * r
      const py = clamp(g * halfThick + relWarp, -0.22, 0.22)

      lx = rx * px + ux * py + fx * pz
      ly = ry * px + uy * py + fy * pz
      lz = rz * px + uz * py + fz * pz
      tagW = 1.0 // Disk orbit around spinAxis
    } else {
      // 16%: Tight Gravitational Einstein Lensing Halo hugging r = 2.18..2.65 above & below the sphere
      const angle = rand() * TWO_PI
      const r = 2.18 + Math.pow(rand(), 2.2) * 0.47
      // Positioned cleanly behind the event horizon sphere to frame its upper & lower gravitational lensing arch
      const depthSpread = -0.24 + (rand() - 0.5) * 0.26

      lx = Math.cos(angle) * r
      ly = Math.sin(angle) * r
      lz = depthSpread
      tagW = 0.1 // Lensing arch flow around optical Z axis
    }

    // Strict event horizon keep-out sphere (r >= 2.15)
    const distFromCenter = Math.hypot(lx, ly, lz)
    if (distFromCenter < 2.15) {
      const inv = 2.16 / (distFromCenter || 1)
      lx *= inv
      ly *= inv
      lz *= inv
    }

    data[i4 + 0] = cx + lx
    data[i4 + 1] = Math.max(0.24, cy + ly)
    data[i4 + 2] = cz + lz
    data[i4 + 3] = tagW
  }

  return data
}

function createFormTexture(data: Float32Array, size: number): THREE.DataTexture {
  const texture = new THREE.DataTexture(
    data,
    size,
    size,
    THREE.RGBAFormat,
    THREE.FloatType,
  )
  texture.minFilter = THREE.NearestFilter
  texture.magFilter = THREE.NearestFilter
  texture.wrapS = THREE.ClampToEdgeWrapping
  texture.wrapT = THREE.ClampToEdgeWrapping
  texture.generateMipmaps = false
  texture.flipY = false
  texture.needsUpdate = true
  return texture
}

function probeFloatRenderTargetType(renderer: THREE.WebGLRenderer): THREE.TextureDataType | null {
  const gl = renderer.getContext() as WebGL2RenderingContext
  if (!gl || typeof gl.checkFramebufferStatus !== 'function') {
    return null
  }

  // Explicitly enable WebGL2 float/half-float color buffer extensions before probing
  gl.getExtension('EXT_color_buffer_float')
  gl.getExtension('EXT_color_buffer_half_float')

  const prevFb = gl.getParameter(gl.FRAMEBUFFER_BINDING) as WebGLFramebuffer | null
  const prevTex = gl.getParameter(gl.TEXTURE_BINDING_2D) as WebGLTexture | null

  const testFormat = (internalFormat: number, glType: number): boolean => {
    while (gl.getError() !== gl.NO_ERROR) {
      // Drain stale WebGL errors before probe
    }
    const tex = gl.createTexture()
    const fb = gl.createFramebuffer()
    if (!tex || !fb) {
      if (tex) gl.deleteTexture(tex)
      if (fb) gl.deleteFramebuffer(fb)
      return false
    }

    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 2, 2, 0, gl.RGBA, glType, null)

    gl.bindFramebuffer(gl.FRAMEBUFFER, fb)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)

    const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER)
    const err = gl.getError()

    gl.bindFramebuffer(gl.FRAMEBUFFER, prevFb)
    gl.bindTexture(gl.TEXTURE_2D, prevTex)
    gl.deleteFramebuffer(fb)
    gl.deleteTexture(tex)

    return status === gl.FRAMEBUFFER_COMPLETE && err === gl.NO_ERROR
  }

  // Probe FloatType first for crisp world-space precision in [-20..20], then HalfFloatType
  let chosen: THREE.TextureDataType | null = null
  if (testFormat(gl.RGBA32F, gl.FLOAT)) {
    chosen = THREE.FloatType
  } else if (testFormat(gl.RGBA16F, gl.HALF_FLOAT)) {
    chosen = THREE.HalfFloatType
  }

  renderer.state.reset()
  return chosen
}

function createFullscreenTriangleGeometry(): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry()
  const verts = new Float32Array([
    -1, -1, 0,
     3, -1, 0,
    -1,  3, 0,
  ])
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3))
  return geo
}

/**
 * Exact edankwan/The-Spirit alternating equilateral micro-triangle geometry
 * with pixel-center FBO UV coordinates for temporal anti-aliasing.
 */
function createMicroTriangleGeometry(texSize: number): THREE.BufferGeometry {
  const amount = texSize * texSize
  const position = new Float32Array(amount * 9)
  const positionFlip = new Float32Array(amount * 9)
  const fboUv = new Float32Array(amount * 6)

  const angleStep = TWO_PI / 3
  const angles = [
    Math.sin(angleStep * 2 + Math.PI), Math.cos(angleStep * 2 + Math.PI),
    Math.sin(angleStep * 1 + Math.PI), Math.cos(angleStep * 1 + Math.PI),
    Math.sin(angleStep * 3 + Math.PI), Math.cos(angleStep * 3 + Math.PI),
    Math.sin(angleStep * 2), Math.cos(angleStep * 2),
    Math.sin(angleStep * 1), Math.cos(angleStep * 1),
    Math.sin(angleStep * 3), Math.cos(angleStep * 3),
  ] as const

  for (let i = 0; i < amount; i++) {
    const i6 = i * 6
    const i9 = i * 9

    if ((i & 1) === 1) {
      position[i9 + 0] = angles[0]
      position[i9 + 1] = angles[1]
      position[i9 + 3] = angles[2]
      position[i9 + 4] = angles[3]
      position[i9 + 6] = angles[4]
      position[i9 + 7] = angles[5]

      positionFlip[i9 + 0] = angles[6]
      positionFlip[i9 + 1] = angles[7]
      positionFlip[i9 + 3] = angles[8]
      positionFlip[i9 + 4] = angles[9]
      positionFlip[i9 + 6] = angles[10]
      positionFlip[i9 + 7] = angles[11]
    } else {
      positionFlip[i9 + 0] = angles[0]
      positionFlip[i9 + 1] = angles[1]
      positionFlip[i9 + 3] = angles[2]
      positionFlip[i9 + 4] = angles[3]
      positionFlip[i9 + 6] = angles[4]
      positionFlip[i9 + 7] = angles[5]

      position[i9 + 0] = angles[6]
      position[i9 + 1] = angles[7]
      position[i9 + 3] = angles[8]
      position[i9 + 4] = angles[9]
      position[i9 + 6] = angles[10]
      position[i9 + 7] = angles[11]
    }

    const u = ((i % texSize) + 0.5) / texSize
    const v = (Math.floor(i / texSize) + 0.5) / texSize

    fboUv[i6 + 0] = u
    fboUv[i6 + 1] = v
    fboUv[i6 + 2] = u
    fboUv[i6 + 3] = v
    fboUv[i6 + 4] = u
    fboUv[i6 + 5] = v
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(position, 3))
  geo.setAttribute('positionFlip', new THREE.BufferAttribute(positionFlip, 3))
  geo.setAttribute('aFboUv', new THREE.BufferAttribute(fboUv, 2))
  return geo
}

export class SpiritSculpture {
  readonly mesh: THREE.Mesh
  readonly particleCount: number
  readonly isFloat: boolean

  private readonly texSize: number
  private readonly baseParticleSize: number
  private readonly formData: readonly [Float32Array, Float32Array, Float32Array, Float32Array]
  private readonly formTextures: readonly [
    THREE.DataTexture,
    THREE.DataTexture,
    THREE.DataTexture,
    THREE.DataTexture,
  ]

  // GPU GPGPU ping-pong state (null only in rare CPU fallback mode)
  private readonly simScene: THREE.Scene
  private readonly simCamera: THREE.OrthographicCamera
  private readonly simGeo: THREE.BufferGeometry
  private readonly simMesh: THREE.Mesh
  private readonly initMat: THREE.RawShaderMaterial
  private readonly simMat: THREE.RawShaderMaterial
  private rtRead: THREE.WebGLRenderTarget | null = null
  private rtWrite: THREE.WebGLRenderTarget | null = null

  // Optional CPU fallback textures (allocated only if float/half-float FBOs are unsupported)
  private cpuPosData: Float32Array | null = null
  private cpuPrevData: Float32Array | null = null
  private cpuPosTex: THREE.DataTexture | null = null
  private cpuPrevTex: THREE.DataTexture | null = null

  // Render + shadow depth materials
  private readonly renderGeo: THREE.BufferGeometry
  private readonly renderMat: THREE.RawShaderMaterial
  private readonly depthMat: THREE.RawShaderMaterial

  // Temporal AA flip state (toggled once per main frame, frozen during mirror pass)
  private flipState = 0

  constructor(renderer: THREE.WebGLRenderer, isMobile: boolean) {
    this.texSize = isMobile ? 128 : 192
    this.particleCount = this.texSize * this.texSize
    // Silky fine micro-triangle scale (The-Spirit velvet smoke & silver cloth density)
    this.baseParticleSize = isMobile ? 0.0155 : 0.0155

    const f0 = generateForm0Mobius(this.particleCount)
    const f1 = generateForm1ArchLattice(this.particleCount)
    const f2 = generateForm2SanctuaryHalo(this.particleCount)
    const f3 = generateForm3AccretionDisk(this.particleCount)
    this.formData = [f0, f1, f2, f3]

    const t0 = createFormTexture(f0, this.texSize)
    const t1 = createFormTexture(f1, this.texSize)
    const t2 = createFormTexture(f2, this.texSize)
    const t3 = createFormTexture(f3, this.texSize)
    this.formTextures = [t0, t1, t2, t3]

    const fboType = probeFloatRenderTargetType(renderer)
    this.isFloat = fboType !== null

    // Fullscreen triangle GPGPU simulation harness
    this.simScene = new THREE.Scene()
    this.simCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    this.simGeo = createFullscreenTriangleGeometry()

    this.initMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: {
        uTexForm0: { value: t0 },
      },
      vertexShader: SPIRIT_SIM_VERT,
      fragmentShader: SPIRIT_INIT_FRAG,
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false,
    })

    this.simMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: {
        uTexPosition: { value: t0 },
        uTexForm0: { value: t0 },
        uTexForm1: { value: t1 },
        uTexForm2: { value: t2 },
        uTexForm3: { value: t3 },
        uDt: { value: 1 / 60 },
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uMouse3d: { value: new THREE.Vector3(0, 2.55, 0) },
        uAttractStrength: { value: 0 },
        uShockwavePulse: { value: 0 },
        uShockwaveOrigin: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader: SPIRIT_SIM_VERT,
      fragmentShader: SPIRIT_SIM_FRAG,
      blending: THREE.NoBlending,
      depthTest: false,
      depthWrite: false,
    })

    this.simMesh = new THREE.Mesh(this.simGeo, this.initMat)
    this.simMesh.frustumCulled = false
    this.simScene.add(this.simMesh)

    let initialPosTex: THREE.Texture = t0
    let initialPrevTex: THREE.Texture = t0

    if (fboType !== null) {
      const rtOpts: THREE.RenderTargetOptions = {
        type: fboType,
        format: THREE.RGBAFormat,
        minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter,
        wrapS: THREE.ClampToEdgeWrapping,
        wrapT: THREE.ClampToEdgeWrapping,
        depthBuffer: false,
        stencilBuffer: false,
        generateMipmaps: false,
      }
      this.rtRead = new THREE.WebGLRenderTarget(this.texSize, this.texSize, rtOpts)
      this.rtWrite = new THREE.WebGLRenderTarget(this.texSize, this.texSize, rtOpts)

      this.seedPingPongTargets(renderer)
      initialPosTex = this.rtWrite.texture
      initialPrevTex = this.rtRead.texture
    } else {
      // Safe zero-GC CPU fallback if WebGL2 float/half-float FBO rendering is unavailable
      this.cpuPosData = new Float32Array(this.particleCount * 4)
      this.cpuPrevData = new Float32Array(this.particleCount * 4)
      const rand = createRng(0xca7b00ff)
      for (let i = 0; i < this.particleCount; i++) {
        const i4 = i * 4
        const x = f0[i4 + 0] ?? 0
        const y = f0[i4 + 1] ?? 2.55
        const z = f0[i4 + 2] ?? 0
        const life = 0.12 + rand() * 0.88
        this.cpuPosData[i4 + 0] = x
        this.cpuPosData[i4 + 1] = y
        this.cpuPosData[i4 + 2] = z
        this.cpuPosData[i4 + 3] = life
        this.cpuPrevData[i4 + 0] = x
        this.cpuPrevData[i4 + 1] = y
        this.cpuPrevData[i4 + 2] = z
        this.cpuPrevData[i4 + 3] = life
      }
      this.cpuPosTex = createFormTexture(this.cpuPosData, this.texSize)
      this.cpuPrevTex = createFormTexture(this.cpuPrevData, this.texSize)
      initialPosTex = this.cpuPosTex
      initialPrevTex = this.cpuPrevTex
    }

    // Alternating micro-triangle mesh + studio self-shadowing material + RGBADepthPacking shadow caster
    this.renderGeo = createMicroTriangleGeometry(this.texSize)

    this.renderMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: {
        uTexPosition: { value: initialPosTex },
        uTexPrevPosition: { value: initialPrevTex },
        uFlipRatio: { value: 0 },
        uParticleSize: { value: this.baseParticleSize },
        uIsMirror: { value: 0 },
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uVisualMode: { value: 0 },
      },
      vertexShader: SPIRIT_RENDER_VERT,
      fragmentShader: SPIRIT_RENDER_FRAG,
      blending: THREE.NoBlending,
      depthTest: true,
      depthWrite: true,
      side: THREE.DoubleSide,
    })

    this.depthMat = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      uniforms: {
        uTexPosition: { value: initialPosTex },
        uFlipRatio: { value: 0 },
        uParticleSize: { value: this.baseParticleSize * 1.45 },
      },
      vertexShader: SPIRIT_DEPTH_VERT,
      fragmentShader: SPIRIT_DEPTH_FRAG,
      blending: THREE.NoBlending,
      depthTest: true,
      depthWrite: true,
      side: THREE.DoubleSide,
    })

    this.mesh = new THREE.Mesh(this.renderGeo, this.renderMat)
    this.mesh.name = 'SpiritSculpture'
    this.mesh.frustumCulled = false
    this.mesh.castShadow = true
    this.mesh.receiveShadow = false
    this.mesh.customDepthMaterial = this.depthMat
  }

  private seedPingPongTargets(renderer: THREE.WebGLRenderer): void {
    if (!this.rtRead || !this.rtWrite) return

    const prevTarget = renderer.getRenderTarget()
    const prevAutoClear = renderer.autoClear
    renderer.autoClear = false

    this.simMesh.material = this.initMat

    renderer.setRenderTarget(this.rtRead)
    renderer.render(this.simScene, this.simCamera)

    renderer.setRenderTarget(this.rtWrite)
    renderer.render(this.simScene, this.simCamera)

    renderer.setRenderTarget(prevTarget)
    renderer.autoClear = prevAutoClear
  }

  prewarm(renderer: THREE.WebGLRenderer, scratchTarget: THREE.WebGLRenderTarget): void {
    const prevTarget = renderer.getRenderTarget()
    const prevAutoClear = renderer.autoClear
    renderer.autoClear = false

    // 1. Warm both simulation shader programs into 1x1 scratch FBO without mutating live ping-pong state
    renderer.setRenderTarget(scratchTarget)
    this.simMesh.material = this.initMat
    renderer.render(this.simScene, this.simCamera)

    if (this.rtWrite) {
      this.simMat.uniforms['uTexPosition']!.value = this.rtWrite.texture
    }
    this.simMesh.material = this.simMat
    renderer.render(this.simScene, this.simCamera)

    // 2. Warm renderMat & depthMat using a disposable 1-triangle proxy so this.mesh.parent is never disturbed
    const proxyGeo = new THREE.BufferGeometry()
    proxyGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([0, 0.5, 0, -0.5, -0.5, 0, 0.5, -0.5, 0]), 3),
    )
    proxyGeo.setAttribute(
      'positionFlip',
      new THREE.BufferAttribute(new Float32Array([0, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3),
    )
    proxyGeo.setAttribute(
      'aFboUv',
      new THREE.BufferAttribute(new Float32Array([0.5, 0.5, 0.5, 0.5, 0.5, 0.5]), 2),
    )

    const proxyScene = new THREE.Scene()
    const proxyCamera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    proxyCamera.position.set(0, 2.55, 9.2)
    proxyCamera.lookAt(0, 2.55, 0)
    proxyCamera.updateMatrixWorld()

    const proxyMesh = new THREE.Mesh(proxyGeo, this.renderMat)
    proxyMesh.frustumCulled = false
    proxyScene.add(proxyMesh)

    renderer.setRenderTarget(scratchTarget)
    renderer.render(proxyScene, proxyCamera)

    proxyMesh.material = this.depthMat
    renderer.render(proxyScene, proxyCamera)

    proxyGeo.dispose()

    renderer.setRenderTarget(prevTarget)
    renderer.autoClear = prevAutoClear
  }

  step(
    renderer: THREE.WebGLRenderer,
    dtSec: number,
    timeSec: number,
    scroll: number,
    mouseWorld: THREE.Vector3,
    attractStrength: number,
    shockwavePulse: number,
    shockwaveOriginX: number,
    shockwaveOriginZ: number,
  ): void {
    const dt = clamp(dtSec, 0.001, 0.05)

    if (this.rtRead && this.rtWrite) {
      // Swap ping-pong targets (previous write becomes current read)
      const prevWrite = this.rtWrite
      this.rtWrite = this.rtRead
      this.rtRead = prevWrite

      const u = this.simMat.uniforms
      u['uTexPosition']!.value = this.rtRead.texture
      u['uDt']!.value = dt
      u['uTime']!.value = timeSec
      u['uScroll']!.value = scroll
      ;(u['uMouse3d']!.value as THREE.Vector3).copy(mouseWorld)
      u['uAttractStrength']!.value = attractStrength
      u['uShockwavePulse']!.value = shockwavePulse
      ;(u['uShockwaveOrigin']!.value as THREE.Vector2).set(shockwaveOriginX, shockwaveOriginZ)

      const prevTarget = renderer.getRenderTarget()
      const prevAutoClear = renderer.autoClear
      renderer.autoClear = false

      this.simMesh.material = this.simMat
      renderer.setRenderTarget(this.rtWrite)
      renderer.render(this.simScene, this.simCamera)

      renderer.setRenderTarget(prevTarget)
      renderer.autoClear = prevAutoClear

      this.renderMat.uniforms['uTexPosition']!.value = this.rtWrite.texture
      this.renderMat.uniforms['uTexPrevPosition']!.value = this.rtRead.texture
      this.depthMat.uniforms['uTexPosition']!.value = this.rtWrite.texture
      return
    }

    // Zero-GC CPU fallback simulation step
    this.stepCpuFallback(
      dt,
      timeSec,
      scroll,
      mouseWorld,
      attractStrength,
      shockwavePulse,
      shockwaveOriginX,
      shockwaveOriginZ,
    )
  }

  private stepCpuFallback(
    dt: number,
    timeSec: number,
    scroll: number,
    mouseWorld: THREE.Vector3,
    attractStrength: number,
    shockwavePulse: number,
    shockwaveOriginX: number,
    shockwaveOriginZ: number,
  ): void {
    const pos = this.cpuPosData
    const prev = this.cpuPrevData
    const posTex = this.cpuPosTex
    const prevTex = this.cpuPrevTex
    if (!pos || !prev || !posTex || !prevTex) return

    prev.set(pos)

    const t01 = smoothstep(0.21, 0.30, scroll)
    const t12 = smoothstep(0.45, 0.53, scroll)
    const t23 = smoothstep(0.74, 0.83, scroll)
    const w2 = t12 * (1 - t23)
    const w3 = t23

    const [f0, f1, f2, f3] = this.formData
    const springAlpha = 1 - Math.exp(-8.6 * dt)
    const stepScale = dt * 60
    const cos0 = Math.cos(timeSec * 0.16)
    const sin0 = Math.sin(timeSec * 0.16)
    const mx = mouseWorld.x
    const my = mouseWorld.y
    const mz = mouseWorld.z
    const waveFront = (1.4 - Math.min(shockwavePulse, 1.4)) * 7.8

    for (let i = 0; i < this.particleCount; i++) {
      const i4 = i * 4
      const f0x = f0[i4 + 0] ?? 0
      const f0y = f0[i4 + 1] ?? 2.55
      const f0z = f0[i4 + 2] ?? 0
      const p0x = f0x * cos0 - f0z * sin0
      const p0z = f0x * sin0 + f0z * cos0

      let tx = p0x + ((f1[i4 + 0] ?? 0) - p0x) * t01
      let ty = f0y + ((f1[i4 + 1] ?? 2.7) - f0y) * t01
      let tz = p0z + ((f1[i4 + 2] ?? -0.6) - p0z) * t01

      tx += ((f2[i4 + 0] ?? 0) - tx) * t12
      ty += ((f2[i4 + 1] ?? 1.2) - ty) * t12
      tz += ((f2[i4 + 2] ?? 0) - tz) * t12

      tx += ((f3[i4 + 0] ?? 0) - tx) * t23
      ty += ((f3[i4 + 1] ?? 2.65) - ty) * t23
      tz += ((f3[i4 + 2] ?? 0) - tz) * t23

      let px = pos[i4 + 0] ?? tx
      let py = pos[i4 + 1] ?? ty
      let pz = pos[i4 + 2] ?? tz
      let life = (pos[i4 + 3] ?? 0.5) - 0.0038 * stepScale

      if (life <= 0) {
        px = tx
        py = ty
        pz = tz
        life = 0.55 + fract(i * 0.318309 + timeSec * 0.29) * 0.45
      } else {
        px += (tx - px) * springAlpha + Math.sin(py * 1.4 + timeSec * 0.9) * 0.008 * stepScale
        py += (ty - py) * springAlpha + Math.cos(pz * 1.4 - timeSec * 0.8) * 0.008 * stepScale
        pz += (tz - pz) * springAlpha + Math.sin(px * 1.4 + timeSec * 0.7) * 0.008 * stepScale

        const dx = mx - px
        const dy = my - py
        const dz = mz - pz
        const d2 = dx * dx + dy * dy + dz * dz
        if (d2 < 14) {
          const d = Math.sqrt(d2) + 0.001
          const fall = Math.exp(-d2 * 0.24) * (1 - w2 * 0.85) * stepScale
          const sign = attractStrength > 0.1 ? 0.05 * attractStrength : -0.025
          px += (dx / d) * sign * fall
          py += (dy / d) * sign * fall
          pz += (dz / d) * sign * fall
        }

        if (shockwavePulse > 0.002) {
          const wx = px - shockwaveOriginX
          const wy = py - 2.35
          const wz = pz - shockwaveOriginZ
          const wd = Math.hypot(wx, wy, wz) + 0.001
          const band = Math.exp(-Math.pow(wd - waveFront, 2) * 0.55) * shockwavePulse * 0.12 * stepScale
          px += (wx / wd) * band
          py += (wy / wd + 0.3) * band
          pz += (wz / wd) * band
        }

        if (w2 > 0.01) {
          const rXZ = Math.hypot(px, pz)
          if (rXZ < 12.2) {
            const scale = 12.5 / (rXZ || 1)
            px *= scale
            pz *= scale
          }
          if (py > 2.9) {
            py = 2.65
          }
        }

        if (w3 > 0.01) {
          const rx = px
          const ry = py - 2.65
          const rz = pz
          const rd = Math.hypot(rx, ry, rz)
          if (rd < 2.13) {
            const scale = 2.15 / (rd || 1)
            px = rx * scale
            py = 2.65 + ry * scale
            pz = rz * scale
          }
        }
      }

      pos[i4 + 0] = clamp(px, -20, 20)
      pos[i4 + 1] = clamp(Math.max(py, 0.16), 0.16, 14)
      pos[i4 + 2] = clamp(pz, -20, 20)
      pos[i4 + 3] = life
    }

    posTex.needsUpdate = true
    prevTex.needsUpdate = true
  }

  updateVisuals(
    camera: THREE.PerspectiveCamera,
    visualMode: VisualMode,
    timeSec: number,
    scroll: number,
    isMirrorPass: boolean,
  ): void {
    // Toggle alternating equilateral triangle orientation once per main frame for temporal AA
    if (!isMirrorPass) {
      this.flipState = this.flipState === 0 ? 1 : 0
    }

    const fovScale = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) / BASELINE_FOV_TAN
    const scaledSize = this.baseParticleSize * clamp(fovScale, 0.85, 1.38)
    const modeInt = visualMode === 'noir' ? 1 : visualMode === 'wire' ? 2 : 0

    const ru = this.renderMat.uniforms
    ru['uFlipRatio']!.value = this.flipState
    ru['uParticleSize']!.value = scaledSize
    ru['uIsMirror']!.value = isMirrorPass ? 1 : 0
    ru['uTime']!.value = timeSec
    ru['uScroll']!.value = scroll
    ru['uVisualMode']!.value = modeInt

    const du = this.depthMat.uniforms
    du['uFlipRatio']!.value = this.flipState
    du['uParticleSize']!.value = scaledSize * 1.45
  }

  dispose(): void {
    this.renderGeo.dispose()
    this.renderMat.dispose()
    this.depthMat.dispose()

    this.simGeo.dispose()
    this.simMat.dispose()
    this.initMat.dispose()

    for (let i = 0; i < this.formTextures.length; i++) {
      this.formTextures[i]?.dispose()
    }

    this.rtRead?.dispose()
    this.rtWrite?.dispose()
    this.cpuPosTex?.dispose()
    this.cpuPrevTex?.dispose()
  }
}

import * as THREE from 'three'
import type { Lang } from '../content/copy'
import { triggerImpact, triggerSlash, worldState } from '../engine/store'
import type { ArchiveIndex, CarbonDebugSnapshot } from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'
import { InkFluidSim } from './InkFluidSim'
import { ObsidianPostPass } from './ObsidianPostPass'
import { WorldCameraRig } from './WorldCameraRig'
import { ArtifactPrisms } from './world/ArtifactPrisms'
import { BlackHoleSingularity } from './world/BlackHoleSingularity'
import { CarbonHorizon } from './world/CarbonHorizon'
import { DomainPortal } from './world/DomainPortal'
import { InkReliefMonolith } from './world/InkReliefMonolith'
import { KineticTypography } from './world/KineticTypography'
import { ShardSwarm } from './world/ShardSwarm'
import { SlingshotComets } from './world/SlingshotComets'

export interface CarbonEngineCallbacks {
  onLoadProgress?: (progress: number) => void
  onReady?: () => void
  onSelectArchive?: (index: ArchiveIndex) => void
  onSlash?: () => void
  onMatterLaunch?: () => void
  onAimLockChange?: (locked: boolean) => void
}

const STREAM_URLS = [
  '/manga/spread_shatter.webp',
  '/manga/panel_axon.webp',
  '/manga/panel_engine.webp',
  '/manga/panel_physics.webp',
  '/manga/domain_hand.webp',
] as const

export class CarbonWorldEngine {
  private readonly canvas: HTMLCanvasElement
  private readonly renderer: THREE.WebGLRenderer
  private readonly scene = new THREE.Scene()
  private readonly camera: THREE.PerspectiveCamera
  private readonly cameraRig = new WorldCameraRig()

  private readonly fluidSim: InkFluidSim
  private readonly post: ObsidianPostPass
  private readonly horizon: CarbonHorizon
  private readonly monolith: InkReliefMonolith
  private readonly shardSwarm: ShardSwarm
  private readonly kineticType: KineticTypography
  private readonly prisms: ArtifactPrisms
  private readonly domainPortal: DomainPortal
  private readonly blackHole: BlackHoleSingularity
  private readonly comets: SlingshotComets

  private readonly placeholderTex: THREE.DataTexture
  private readonly loadedTextures: THREE.Texture[] = []
  private readonly callbacks: CarbonEngineCallbacks
  private readonly isMobile: boolean

  // Zero-GC scratch objects
  private readonly raycaster = new THREE.Raycaster()
  private readonly pointerNdc = new THREE.Vector2()
  private readonly scratchVec = new THREE.Vector3()
  private readonly scratchDir = new THREE.Vector3()
  private readonly scratchWellScreen = new THREE.Vector3()
  private readonly debugSnapshot: CarbonDebugSnapshot

  private readonly unsubCam: () => void
  private readonly unsubRender: () => void

  private widthCss = 1
  private heightCss = 1
  private dpr = 1
  private downX = 0
  private downY = 0
  private prevX = 0
  private prevY = 0
  private downTime = 0
  private downInsideUi = false
  private contextLost = false
  private disposed = false

  constructor(canvas: HTMLCanvasElement, callbacks: CarbonEngineCallbacks = {}) {
    this.canvas = canvas
    this.callbacks = callbacks
    this.isMobile =
      /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 768

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
      premultipliedAlpha: false,
    })
    this.renderer.autoClear = true
    this.renderer.setClearColor(0x050507, 1)

    this.camera = new THREE.PerspectiveCamera(46, 1, 0.2, 230)

    this.fluidSim = new InkFluidSim(this.renderer, this.isMobile)

    const initW = Math.max(window.innerWidth, 1)
    const initH = Math.max(window.innerHeight, 1)
    const initDpr = Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.35 : 1.75)

    this.post = new ObsidianPostPass(
      this.renderer,
      Math.floor(initW * initDpr),
      Math.floor(initH * initDpr),
      this.fluidSim.velocityTexture,
      this.fluidSim.dyeTexture,
      this.fluidSim.signedMode,
    )

    // 1x1 obsidian placeholder keeps all shader samplers valid during streaming boot
    this.placeholderTex = new THREE.DataTexture(new Uint8Array([12, 12, 16, 255]), 1, 1, THREE.RGBAFormat)
    this.placeholderTex.needsUpdate = true

    this.horizon = new CarbonHorizon(this.fluidSim.dyeTexture)
    this.monolith = new InkReliefMonolith(
      this.placeholderTex,
      this.fluidSim.velocityTexture,
      this.fluidSim.dyeTexture,
      this.fluidSim.signedMode,
    )
    this.shardSwarm = new ShardSwarm(
      this.placeholderTex,
      this.fluidSim.velocityTexture,
      this.fluidSim.dyeTexture,
      this.fluidSim.signedMode,
      this.isMobile,
    )
    this.kineticType = new KineticTypography(
      this.fluidSim.velocityTexture,
      this.fluidSim.dyeTexture,
      this.fluidSim.signedMode,
    )
    this.prisms = new ArtifactPrisms(
      [this.placeholderTex, this.placeholderTex, this.placeholderTex],
      this.fluidSim.velocityTexture,
      this.fluidSim.dyeTexture,
      this.fluidSim.signedMode,
    )
    this.domainPortal = new DomainPortal(this.placeholderTex, this.fluidSim.dyeTexture)
    this.blackHole = new BlackHoleSingularity(
      this.isMobile,
      this.fluidSim.dyeTexture,
      this.fluidSim.velocityTexture,
      this.fluidSim.signedMode,
    )
    this.comets = new SlingshotComets()

    this.scene.add(
      this.horizon.group,
      this.monolith.group,
      this.shardSwarm.group,
      this.kineticType.mesh,
      this.prisms.group,
      this.domainPortal.mesh,
      this.blackHole.mesh,
      this.comets.group,
    )

    this.debugSnapshot = {
      drawCalls: 0,
      canvasWidth: 0,
      canvasHeight: 0,
      cssWidth: initW,
      cssHeight: initH,
      dpr: initDpr,
      scroll: 0,
      activeAct: 0,
      visualMode: worldState.visualMode,
      lang: worldState.lang,
      ready: false,
      fluidFloat: this.fluidSim.isFloat,
      postFloat: this.post.isFloat,
      cometsActive: 0,
      aimLock: false,
      cleaveAmount: 0,
      domainTriggered: false,
    }
    window.__CARBON_DEBUG__ = this.debugSnapshot

    // Forced resize at end of constructor ensures canvas never initializes at 300x150
    this.resize(true)
    this.cameraRig.update(
      this.camera,
      0,
      0,
      0,
      0,
      -1,
      0,
      0,
      worldState.reducedMotion,
      0.016,
      true,
    )

    // Priority Boot: wait ONLY on cover_architect.webp + 1x1 scratch FBO PSO pre-warm
    this.bootAssetsAndPrewarm()

    window.addEventListener('resize', this.handleResize, { passive: true })
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', this.handlePointerDown, { passive: true })
    window.addEventListener('pointerup', this.handlePointerUp, { passive: true })
    window.addEventListener('pointercancel', this.handlePointerCancel, { passive: true })
    canvas.addEventListener('webglcontextlost', this.handleContextLost, false)
    canvas.addEventListener('webglcontextrestored', this.handleContextRestored, false)

    this.unsubCam = onFrame((timeMs, deltaMs) => {
      if (this.disposed || this.contextLost) return
      const dtSec = Math.min(deltaMs * 0.001, 0.05)
      const timeSec = timeMs * 0.001

      const pDamp = 1 - Math.pow(1 - 0.14, dtSec * 60)
      worldState.smoothPointerX += (worldState.pointerX - worldState.smoothPointerX) * pDamp
      worldState.smoothPointerY += (worldState.pointerY - worldState.smoothPointerY) * pDamp

      // Act II Hold 3D Gravity Well detection (zero-GC ray-plane intersection)
      if (
        worldState.pointerDown &&
        !this.downInsideUi &&
        !worldState.aimLock &&
        worldState.activeChapter === 1
      ) {
        worldState.pointerHoldTime += dtSec
        const drift = Math.hypot(
          (worldState.pointerX - (this.downX / Math.max(this.widthCss, 1)) * 2 + 1) * this.widthCss * 0.5,
          (worldState.pointerY + (this.downY / Math.max(this.heightCss, 1)) * 2 - 1) * this.heightCss * 0.5,
        )
        if (worldState.pointerHoldTime > 0.11 && drift < 38) {
          worldState.gravityWellActive = true
          this.updateGravityWellPosition(worldState.pointerX, worldState.pointerY)
          worldState.gravityWellStrength = Math.min(1.0, worldState.gravityWellStrength + dtSec * 4.5)
        }
      } else {
        worldState.pointerHoldTime = 0
        worldState.gravityWellActive = false
        worldState.gravityWellStrength =
          worldState.gravityWellStrength > 0.005
            ? worldState.gravityWellStrength * Math.exp(-dtSec * 6.5)
            : 0
      }

      this.cameraRig.update(
        this.camera,
        worldState.smoothScroll,
        worldState.smoothVelocity,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
        worldState.inspectedArchive,
        worldState.shakeIntensity,
        timeSec,
        worldState.reducedMotion,
        dtSec,
      )
    }, ORDER.CAMERA)

    this.unsubRender = onFrame((timeMs, deltaMs) => {
      if (this.disposed || this.contextLost) return
      const dtSec = Math.min(deltaMs * 0.001, 0.05)
      const timeSec = timeMs * 0.001
      const isPortrait = this.camera.aspect < 0.85

      // 1. Step Navier-Stokes Fluid Engine
      const vortexStrength = Math.max(0, Math.min(1, (worldState.smoothScroll - 0.70) / 0.14))
      let wellU = 0.5
      let wellV = 0.5
      if (worldState.gravityWellStrength > 0.01) {
        this.scratchWellScreen
          .set(worldState.gravityWellX, worldState.gravityWellY, worldState.gravityWellZ)
          .project(this.camera)
        wellU = Math.min(0.95, Math.max(0.05, this.scratchWellScreen.x * 0.5 + 0.5))
        wellV = Math.min(0.95, Math.max(0.05, this.scratchWellScreen.y * 0.5 + 0.5))
      }

      this.fluidSim.step(
        this.renderer,
        dtSec,
        timeSec,
        vortexStrength,
        worldState.gravityWellStrength,
        wellU,
        wellV,
      )

      const dyeTex = this.fluidSim.dyeTexture
      const velTex = this.fluidSim.velocityTexture

      // 2. Update 5 Continuous World Acts
      this.horizon.update(
        this.camera,
        dyeTex,
        timeSec,
        worldState.smoothScroll,
        worldState.gravityWellX,
        worldState.gravityWellY,
        worldState.gravityWellZ,
        worldState.gravityWellStrength,
      )

      this.monolith.update(
        this.camera,
        velTex,
        dyeTex,
        worldState.smoothScroll,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
        timeSec,
        worldState.cleaveAmount,
        worldState.slashPulse,
        isPortrait,
      )

      this.shardSwarm.update(
        this.camera,
        velTex,
        dyeTex,
        worldState.smoothScroll,
        timeSec,
        dtSec,
        worldState.cleaveAmount,
        worldState.gravityWellActive,
        worldState.gravityWellX,
        worldState.gravityWellY,
        worldState.gravityWellZ,
        worldState.gravityWellStrength,
        isPortrait,
      )

      this.kineticType.update(
        this.camera,
        velTex,
        dyeTex,
        worldState.smoothScroll,
        timeSec,
        isPortrait,
      )

      const focusIdx: ArchiveIndex =
        worldState.inspectedArchive >= 0 ? worldState.inspectedArchive : worldState.focusedArchive
      this.prisms.update(
        this.camera,
        velTex,
        dyeTex,
        worldState.smoothScroll,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
        timeSec,
        focusIdx,
        worldState.prismAngles,
        isPortrait,
      )

      this.domainPortal.update(
        this.camera,
        dyeTex,
        worldState.smoothScroll,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
        timeSec,
        dtSec,
        worldState.domainTriggered,
        isPortrait,
      )

      this.blackHole.update(
        this.camera,
        dyeTex,
        velTex,
        timeSec,
        worldState.smoothScroll,
        worldState.domainTriggered,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
        dtSec,
      )

      this.comets.update(
        worldState.smoothScroll,
        timeSec,
        dtSec,
        worldState.domainTriggered,
        worldState.aimStrength,
      )

      // 3. Render 3D Chamber -> Obsidian Post-Pass
      this.renderer.setRenderTarget(this.post.sceneTarget)
      this.renderer.render(this.scene, this.camera)
      const sceneDrawCalls = this.renderer.info.render.calls

      this.post.render(
        this.renderer,
        timeSec,
        worldState.smoothVelocity,
        worldState.slashPulse,
        worldState.slashAngle,
        worldState.slashStartX,
        worldState.slashStartY,
        worldState.slashEndX,
        worldState.slashEndY,
        worldState.domainPulse,
        worldState.invertFlash,
        worldState.seamPulse,
        velTex,
        dyeTex,
        worldState.visualMode,
      )

      // 4. Update read-only debug snapshot (zero allocations)
      this.debugSnapshot.drawCalls = sceneDrawCalls
      this.debugSnapshot.canvasWidth = this.canvas.width
      this.debugSnapshot.canvasHeight = this.canvas.height
      this.debugSnapshot.cssWidth = this.widthCss
      this.debugSnapshot.cssHeight = this.heightCss
      this.debugSnapshot.dpr = this.dpr
      this.debugSnapshot.scroll = worldState.smoothScroll
      this.debugSnapshot.activeAct = worldState.activeChapter
      this.debugSnapshot.visualMode = worldState.visualMode
      this.debugSnapshot.lang = worldState.lang
      this.debugSnapshot.ready = worldState.ready
      this.debugSnapshot.cometsActive = this.comets.activeCount
      this.debugSnapshot.aimLock = worldState.aimLock
      this.debugSnapshot.cleaveAmount = worldState.cleaveAmount
      this.debugSnapshot.domainTriggered = worldState.domainTriggered
    }, ORDER.RENDER)
  }

  setLang(lang: Lang): void {
    this.kineticType.setLang(lang)
  }

  private bootAssetsAndPrewarm(): void {
    const maxAniso = Math.min(4, this.renderer.capabilities.getMaxAnisotropy())
    const loader = new THREE.TextureLoader()

    const configureTex = (tex: THREE.Texture) => {
      tex.colorSpace = THREE.NoColorSpace
      tex.anisotropy = maxAniso
      tex.wrapS = THREE.ClampToEdgeWrapping
      tex.wrapT = THREE.ClampToEdgeWrapping
      this.loadedTextures.push(tex)
    }

    const runWarmup = () => {
      if (this.disposed) return
      const scratch = new THREE.WebGLRenderTarget(1, 1, {
        depthBuffer: true,
        stencilBuffer: false,
        generateMipmaps: false,
      })

      this.fluidSim.prewarm(this.renderer, scratch)
      this.post.prewarm(this.renderer, scratch)

      const prevState = [
        this.monolith.slabMesh.visible,
        this.monolith.gyroMesh.visible,
        this.shardSwarm.coreMesh.visible,
        this.shardSwarm.shardMesh.visible,
        this.kineticType.mesh.visible,
        this.prisms.prismGlassMesh.visible,
        this.prisms.coreMeshes[0].visible,
        this.prisms.coreMeshes[1].visible,
        this.prisms.coreMeshes[2].visible,
        this.domainPortal.mesh.visible,
        this.blackHole.mesh.visible,
        this.comets.cometsMesh.visible,
        this.comets.aimLine.visible,
      ] as const

      this.monolith.slabMesh.visible = true
      this.monolith.gyroMesh.visible = true
      this.shardSwarm.coreMesh.visible = true
      this.shardSwarm.shardMesh.visible = true
      this.kineticType.mesh.visible = true
      this.prisms.prismGlassMesh.visible = true
      this.prisms.coreMeshes[0].visible = true
      this.prisms.coreMeshes[1].visible = true
      this.prisms.coreMeshes[2].visible = true
      this.domainPortal.mesh.visible = true
      this.blackHole.mesh.visible = true
      this.comets.cometsMesh.visible = true
      this.comets.aimLine.visible = true

      this.renderer.compile(this.scene, this.camera)
      this.renderer.setRenderTarget(scratch)
      this.renderer.render(this.scene, this.camera)
      this.renderer.setRenderTarget(null)

      this.monolith.slabMesh.visible = prevState[0]
      this.monolith.gyroMesh.visible = prevState[1]
      this.shardSwarm.coreMesh.visible = prevState[2]
      this.shardSwarm.shardMesh.visible = prevState[3]
      this.kineticType.mesh.visible = prevState[4]
      this.prisms.prismGlassMesh.visible = prevState[5]
      this.prisms.coreMeshes[0].visible = prevState[6]
      this.prisms.coreMeshes[1].visible = prevState[7]
      this.prisms.coreMeshes[2].visible = prevState[8]
      this.domainPortal.mesh.visible = prevState[9]
      this.blackHole.mesh.visible = prevState[10]
      this.comets.cometsMesh.visible = prevState[11]
      this.comets.aimLine.visible = prevState[12]

      scratch.dispose()

      worldState.ready = true
      this.callbacks.onLoadProgress?.(1)
      this.callbacks.onReady?.()
    }

    this.callbacks.onLoadProgress?.(0.25)

    // Load cover_architect.webp with priority, warm PSOs immediately, stream remaining 5 asynchronously
    const coverTex = loader.load(
      '/manga/cover_architect.webp',
      () => {
        if (this.disposed) return
        this.monolith.setCoverTexture(coverTex)
        this.callbacks.onLoadProgress?.(0.75)
        runWarmup()
        streamRemaining()
      },
      undefined,
      () => {
        if (this.disposed) return
        runWarmup()
        streamRemaining()
      },
    )
    configureTex(coverTex)

    const streamRemaining = () => {
      if (this.disposed) return
      STREAM_URLS.forEach((url, idx) => {
        const tex = loader.load(url, () => {
          if (this.disposed) return
          if (idx === 0) this.shardSwarm.setShatterTexture(tex)
          else if (idx === 1) this.prisms.setPanelTexture(0, tex)
          else if (idx === 2) this.prisms.setPanelTexture(1, tex)
          else if (idx === 3) this.prisms.setPanelTexture(2, tex)
          else if (idx === 4) this.domainPortal.setMudraTexture(tex)
        })
        configureTex(tex)
      })
    }
  }

  private updateGravityWellPosition(ndcX: number, ndcY: number): void {
    this.scratchVec.set(ndcX, ndcY, 0.5).unproject(this.camera)
    this.scratchDir.subVectors(this.scratchVec, this.camera.position).normalize()
    const denom = Math.abs(this.scratchDir.y) > 0.08 ? this.scratchDir.y : -0.25
    const tFloor = (-2.4 - this.camera.position.y) / denom
    const dist = Math.max(4.0, Math.min(22.0, tFloor))
    worldState.gravityWellX = Math.max(-8.0, Math.min(8.0, this.camera.position.x + this.scratchDir.x * dist))
    worldState.gravityWellY = -2.4
    worldState.gravityWellZ = Math.max(2.0, Math.min(18.0, this.camera.position.z + this.scratchDir.z * dist))
  }

  private readonly handleResize = (): void => {
    this.resize(false)
  }

  private resize(force: boolean): void {
    const nextW = Math.max(window.innerWidth, 1)
    const nextH = Math.max(window.innerHeight, 1)

    if (!force && this.isMobile && nextW === this.widthCss && Math.abs(nextH - this.heightCss) < 96) {
      return
    }

    this.widthCss = nextW
    this.heightCss = nextH
    const mobileLike = this.isMobile || nextW < 768
    this.dpr = Math.min(window.devicePixelRatio || 1, mobileLike ? 1.35 : 1.75)

    this.renderer.setPixelRatio(this.dpr)
    this.renderer.setSize(this.widthCss, this.heightCss, false)
    this.camera.aspect = this.widthCss / this.heightCss
    this.camera.updateProjectionMatrix()

    this.fluidSim.setAspect(this.camera.aspect)
    this.post.resize(Math.floor(this.widthCss * this.dpr), Math.floor(this.heightCss * this.dpr))
  }

  private readonly handlePointerMove = (e: PointerEvent): void => {
    const w = Math.max(this.widthCss, 1)
    const h = Math.max(this.heightCss, 1)
    const ndcX = (e.clientX / w) * 2 - 1
    const ndcY = -((e.clientY / h) * 2 - 1)

    const dxPx = e.clientX - this.prevX
    const dyPx = e.clientY - this.prevY
    this.prevX = e.clientX
    this.prevY = e.clientY

    worldState.pointerX = ndcX
    worldState.pointerY = ndcY

    // Enqueue Navier-Stokes ink fluid splat on motion (works on hover & touch drag)
    const speed = Math.hypot(dxPx, dyPx)
    if (speed > 0.5 && speed < 240) {
      const u = Math.min(0.99, Math.max(0.01, e.clientX / w))
      const v = Math.min(0.99, Math.max(0.01, 1 - e.clientY / h))
      const mult = worldState.pointerDown ? 1.65 : 0.82
      this.fluidSim.enqueueSplat(
        u,
        v,
        (dxPx / w) * 22.0 * mult,
        (-dyPx / h) * 22.0 * mult,
        worldState.pointerDown ? 0.0044 : 0.0032,
        worldState.pointerDown ? 1.05 : 0.55,
      )
    }

    // Act IV Central Aim Arc Drag
    if (worldState.aimLock) {
      worldState.aimCurrX = ndcX
      worldState.aimCurrY = ndcY
      const pull = Math.hypot(ndcX - worldState.aimStartX, ndcY - worldState.aimStartY)
      worldState.aimStrength = Math.min(1.0, Math.max(0.25, pull * 2.5))
      this.comets.updateAimArc(
        worldState.aimStartX,
        worldState.aimStartY,
        ndcX,
        ndcY,
        this.camera,
        true,
      )
      return
    }

    // Act III Prism Turntable Drag with exp(-lambda * dt) angular inertia
    if (worldState.pointerDown && !this.downInsideUi && worldState.activeChapter === 2 && worldState.inspectedArchive < 0) {
      const fa = worldState.focusedArchive
      const targetIdx: 0 | 1 | 2 = fa === 0 || fa === 1 || fa === 2 ? fa : 0
      worldState.prismVels[targetIdx] = worldState.prismVels[targetIdx]! + (dxPx / w) * 32.0
    }
  }

  private readonly handlePointerDown = (e: PointerEvent): void => {
    const target = e.target
    this.downInsideUi =
      target instanceof Element && Boolean(target.closest('button, a, .dossier, .chrome'))
    worldState.pointerDown = !this.downInsideUi
    this.downX = e.clientX
    this.downY = e.clientY
    this.prevX = e.clientX
    this.prevY = e.clientY
    this.downTime = performance.now()
    worldState.pointerHoldTime = 0

    const w = Math.max(this.widthCss, 1)
    const h = Math.max(this.heightCss, 1)
    const ndcX = (e.clientX / w) * 2 - 1
    const ndcY = -((e.clientY / h) * 2 - 1)
    worldState.pointerX = ndcX
    worldState.pointerY = ndcY

    if (this.downInsideUi || worldState.inspectedArchive >= 0) return

    // Seed an immediate ink impulse on press
    this.fluidSim.enqueueSplat(
      Math.min(0.99, Math.max(0.01, e.clientX / w)),
      Math.min(0.99, Math.max(0.01, 1 - e.clientY / h)),
      0,
      0.35,
      0.0046,
      0.85,
    )

    // Act IV Central Reticle Aim Lock (r < 0.38): temporarily locks Lenis until release
    if (worldState.activeChapter === 3 && worldState.domainTriggered && Math.hypot(ndcX, ndcY) < 0.38) {
      worldState.aimLock = true
      worldState.aimStartX = ndcX
      worldState.aimStartY = ndcY
      worldState.aimCurrX = ndcX
      worldState.aimCurrY = ndcY
      worldState.aimStrength = 0.45
      this.comets.updateAimArc(ndcX, ndcY, ndcX, ndcY, this.camera, true)
      this.callbacks.onAimLockChange?.(true)
    }
  }

  private readonly handlePointerUp = (e: PointerEvent): void => {
    const heldMs = performance.now() - this.downTime
    worldState.pointerDown = false
    worldState.pointerHoldTime = 0
    worldState.gravityWellActive = false

    if (worldState.aimLock) {
      const pull = Math.hypot(worldState.aimCurrX - worldState.aimStartX, worldState.aimCurrY - worldState.aimStartY)
      if (pull > 0.04) {
        this.comets.fireAimedVolley()
      } else {
        this.comets.updateAimArc(0, 0, 0, 0, this.camera, false)
        this.comets.launchCometBurst(worldState.aimCurrX, worldState.aimCurrY, this.camera, 28)
      }
      worldState.aimLock = false
      worldState.aimStrength = 0
      worldState.cometsLaunched += 1
      triggerImpact(0.32, 0)
      this.callbacks.onAimLockChange?.(false)
      this.callbacks.onMatterLaunch?.()
      return
    }

    if (this.downInsideUi || worldState.inspectedArchive >= 0) return

    const dx = e.clientX - this.downX
    const dy = e.clientY - this.downY
    const dist = Math.hypot(dx, dy)

    // Fast swipe gesture (horizontal/diagonal preserves vertical touch scroll)
    if (dist > 54 && heldMs < 850 && Math.abs(dx) > Math.abs(dy) * 0.55) {
      const w = Math.max(this.widthCss, 1)
      const h = Math.max(this.heightCss, 1)
      const x0 = (this.downX / w) * 2 - 1
      const y0 = -((this.downY / h) * 2 - 1)
      const x1 = (e.clientX / w) * 2 - 1
      const y1 = -((e.clientY / h) * 2 - 1)

      this.fluidSim.enqueueSlashSplats(x0, y0, x1, y1)

      if (worldState.activeChapter === 0) {
        triggerSlash(x0, y0, x1, y1)
        this.callbacks.onSlash?.()
      } else if (worldState.activeChapter === 1) {
        this.shardSwarm.triggerBlast(dx, -dy)
        triggerImpact(0.48, 0.14)
      }
      return
    }

    // Crisp tap / click
    if (dist < 14 && heldMs < 320) {
      const ndcX = (e.clientX / Math.max(this.widthCss, 1)) * 2 - 1
      const ndcY = -((e.clientY / Math.max(this.heightCss, 1)) * 2 - 1)

      if (worldState.smoothScroll >= 0.38 && worldState.smoothScroll <= 0.74) {
        this.pointerNdc.set(ndcX, ndcY)
        this.raycaster.setFromCamera(this.pointerNdc, this.camera)
        const hits = this.raycaster.intersectObjects(this.prisms.hitMeshes, false)
        const first = hits[0]
        if (first && typeof first.object.userData.archiveIndex === 'number') {
          this.callbacks.onSelectArchive?.(first.object.userData.archiveIndex as ArchiveIndex)
          return
        }
      }

      if (worldState.smoothScroll >= 0.72) {
        if (worldState.domainTriggered) {
          this.comets.launchCometBurst(ndcX, ndcY, this.camera, 28)
          worldState.cometsLaunched += 1
          triggerImpact(0.28, 0)
          this.callbacks.onMatterLaunch?.()
        } else {
          triggerImpact(0.55, 0.22)
        }
      }
    }
  }

  private readonly handlePointerCancel = (): void => {
    worldState.pointerDown = false
    worldState.pointerHoldTime = 0
    worldState.gravityWellActive = false
    this.downInsideUi = false
    if (worldState.aimLock) {
      worldState.aimLock = false
      worldState.aimStrength = 0
      this.comets.updateAimArc(0, 0, 0, 0, this.camera, false)
      this.callbacks.onAimLockChange?.(false)
    }
  }

  private readonly handleContextLost = (e: Event): void => {
    e.preventDefault()
    this.contextLost = true
  }

  private readonly handleContextRestored = (): void => {
    this.contextLost = false
    this.resize(true)
  }

  dispose(): void {
    if (this.disposed) return
    this.disposed = true

    this.unsubCam()
    this.unsubRender()

    window.removeEventListener('resize', this.handleResize)
    window.removeEventListener('pointermove', this.handlePointerMove)
    window.removeEventListener('pointerdown', this.handlePointerDown)
    window.removeEventListener('pointerup', this.handlePointerUp)
    window.removeEventListener('pointercancel', this.handlePointerCancel)
    this.canvas.removeEventListener('webglcontextlost', this.handleContextLost)
    this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestored)

    this.horizon.dispose()
    this.monolith.dispose()
    this.shardSwarm.dispose()
    this.kineticType.dispose()
    this.prisms.dispose()
    this.domainPortal.dispose()
    this.blackHole.dispose()
    this.comets.dispose()
    this.fluidSim.dispose()
    this.post.dispose()
    this.placeholderTex.dispose()
    for (const tex of this.loadedTextures) {
      tex.dispose()
    }
    this.renderer.dispose()
  }
}

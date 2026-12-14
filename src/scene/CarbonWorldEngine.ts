import * as THREE from 'three'
import type { Lang } from '../content/copy'
import { triggerImpact, triggerSlash, worldState } from '../engine/store'
import type { ArchiveIndex, CarbonDebugSnapshot, WorldIndex } from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'
import { CinemaCameraRig } from './CinemaCameraRig'
import { InkFluidSim } from './InkFluidSim'
import { ObsidianPostPass } from './ObsidianPostPass'
import { EventHorizonWorld } from './world/EventHorizonWorld'
import { MobiusAbyssWorld } from './world/MobiusAbyssWorld'
import { SculpturalCoreWorld } from './world/SculpturalCoreWorld'
import { SpecimenSanctuaryWorld } from './world/SpecimenSanctuaryWorld'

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

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(edge1 - edge0, 1e-5)))
  return t * t * (3 - 2 * t)
}

export class CarbonWorldEngine {
  private readonly canvas: HTMLCanvasElement
  private readonly renderer: THREE.WebGLRenderer
  private readonly cameraRig = new CinemaCameraRig()

  private readonly fluidSim: InkFluidSim
  private readonly post: ObsidianPostPass
  private readonly world0: SculpturalCoreWorld
  private readonly world1: MobiusAbyssWorld
  private readonly world2: SpecimenSanctuaryWorld
  private readonly world3: EventHorizonWorld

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
  private readonly anchorScratch = { x: 0, y: 0 }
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
    this.renderer.setClearColor(0x040406, 1)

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

    this.world0 = new SculpturalCoreWorld(
      this.placeholderTex,
      this.fluidSim.velocityTexture,
      this.fluidSim.dyeTexture,
      this.fluidSim.signedMode,
      this.isMobile,
    )
    this.world1 = new MobiusAbyssWorld(
      this.placeholderTex,
      this.fluidSim.velocityTexture,
      this.fluidSim.dyeTexture,
      this.fluidSim.signedMode,
      this.isMobile,
    )
    this.world2 = new SpecimenSanctuaryWorld(
      [this.placeholderTex, this.placeholderTex, this.placeholderTex],
      this.fluidSim.velocityTexture,
      this.fluidSim.dyeTexture,
      this.fluidSim.signedMode,
      this.isMobile,
    )
    this.world3 = new EventHorizonWorld(
      this.placeholderTex,
      this.fluidSim.velocityTexture,
      this.fluidSim.dyeTexture,
      this.fluidSim.signedMode,
      this.isMobile,
    )

    this.debugSnapshot = {
      drawCalls: 0,
      activeWorld: 0,
      transitionProgress: 0,
      cameraFov: 44,
      cameraX: 0,
      cameraY: 0,
      cameraZ: 8.6,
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

    // Forced resize at end of constructor guarantees full-res framebuffer allocation
    this.resize(true)
    this.updateAllWorldCameras(0.016, 0, true)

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
      const camDtSec = Math.min(deltaMs * 0.001, 0.16)
      const timeSec = timeMs * 0.001

      const pDamp = 1 - Math.pow(1 - 0.14, dtSec * 60)
      worldState.smoothPointerX += (worldState.pointerX - worldState.smoothPointerX) * pDamp
      worldState.smoothPointerY += (worldState.pointerY - worldState.smoothPointerY) * pDamp

      // World 1 Hold 3D Gravity Well detection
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

      this.updateAllWorldCameras(camDtSec, timeSec, false)
    }, ORDER.CAMERA)

    this.unsubRender = onFrame((timeMs, deltaMs) => {
      if (this.disposed || this.contextLost) return
      const dtSec = Math.min(deltaMs * 0.001, 0.05)
      const timeSec = timeMs * 0.001
      const s = worldState.smoothScroll
      const isPortrait = this.world0.camera.aspect < 0.85

      // 1. Determine active world pair & Dual-FBO optical transition factor
      let worldAIdx: WorldIndex = 0
      let worldBIdx: WorldIndex | null = null
      let transP = 0
      let transType: 0 | 1 | 2 = 0

      if (s < 0.21) {
        worldAIdx = 0
      } else if (s < 0.29) {
        worldAIdx = 0
        worldBIdx = 1
        transP = smoothstep(0.21, 0.29, s)
        transType = 0
      } else if (s < 0.445) {
        worldAIdx = 1
      } else if (s < 0.515) {
        worldAIdx = 1
        worldBIdx = 2
        transP = smoothstep(0.445, 0.515, s)
        transType = 1
      } else if (s < 0.745) {
        worldAIdx = 2
      } else if (s < 0.815) {
        worldAIdx = 2
        worldBIdx = 3
        transP = smoothstep(0.745, 0.815, s)
        transType = 2
      } else {
        worldAIdx = 3
      }
      worldState.transitionProgress = transP

      // 2. Step Navier-Stokes Fluid Engine
      const vortexStrength = Math.max(0, Math.min(1, (s - 0.74) / 0.14))
      let wellU = 0.5
      let wellV = 0.5
      if (worldState.gravityWellStrength > 0.01) {
        this.scratchWellScreen
          .set(worldState.gravityWellX, worldState.gravityWellY, worldState.gravityWellZ)
          .project(this.world1.camera)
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

      // 3. Update active worlds & render into Dual-FBO targets (1 world settled, 2 worlds in seams)
      const renderWorld = (idx: WorldIndex, target: THREE.WebGLRenderTarget): number => {
        if (idx === 0) {
          this.world0.update(
            velTex,
            dyeTex,
            s,
            worldState.smoothPointerX,
            worldState.smoothPointerY,
            timeSec,
            worldState.cleaveAmount,
            worldState.slashAngle,
            isPortrait,
          )
          this.renderer.setRenderTarget(target)
          this.renderer.render(this.world0.scene, this.world0.camera)
          return this.renderer.info.render.calls
        }
        if (idx === 1) {
          this.world1.update(
            velTex,
            dyeTex,
            s,
            timeSec,
            dtSec,
            worldState.gravityWellActive,
            worldState.gravityWellX,
            worldState.gravityWellY,
            worldState.gravityWellZ,
            worldState.gravityWellStrength,
            isPortrait,
          )
          this.renderer.setRenderTarget(target)
          this.renderer.render(this.world1.scene, this.world1.camera)
          return this.renderer.info.render.calls
        }
        if (idx === 2) {
          const focusIdx: ArchiveIndex =
            worldState.inspectedArchive >= 0 ? worldState.inspectedArchive : worldState.focusedArchive
          this.world2.update(
            velTex,
            dyeTex,
            worldState.smoothPointerX,
            worldState.smoothPointerY,
            timeSec,
            focusIdx,
            worldState.prismAngles,
            isPortrait,
          )
          this.renderer.setRenderTarget(target)
          this.renderer.render(this.world2.scene, this.world2.camera)
          return this.renderer.info.render.calls
        }
        this.world3.update(
          velTex,
          dyeTex,
          s,
          worldState.smoothPointerX,
          worldState.smoothPointerY,
          timeSec,
          dtSec,
          worldState.domainTriggered,
          worldState.aimStrength,
          isPortrait,
        )
        this.renderer.setRenderTarget(target)
        this.renderer.render(this.world3.scene, this.world3.camera)
        return this.renderer.info.render.calls
      }

      let sceneDrawCalls = renderWorld(worldAIdx, this.post.worldTargetA)
      if (worldBIdx !== null && transP > 0.001) {
        sceneDrawCalls += renderWorld(worldBIdx, this.post.worldTargetB)
      }

      // 4. Project Igloo-style 3D Specimen Anchor into CSS coords when in World 2
      const activeSpecIdx = worldState.focusedArchive
      if (
        !isPortrait &&
        worldAIdx === 2 &&
        worldState.activeChapter === 2 &&
        worldState.inspectedArchive < 0 &&
        activeSpecIdx >= 0 &&
        transP < 0.35
      ) {
        const side: 'left' | 'right' = activeSpecIdx === 1 ? 'left' : 'right'
        const ok = this.world2.getSpecimenScreenAnchor(
          activeSpecIdx,
          this.widthCss,
          this.heightCss,
          side,
          this.anchorScratch,
        )
        worldState.specimenAnchor.visible = ok
        worldState.specimenAnchor.index = activeSpecIdx
        worldState.specimenAnchor.side = side
        if (ok) {
          worldState.specimenAnchor.x = this.anchorScratch.x
          worldState.specimenAnchor.y = this.anchorScratch.y
        }
      } else {
        worldState.specimenAnchor.visible = false
        worldState.specimenAnchor.index = -1
      }

      // 5. Dual-FBO Optical Portal + Bloom + Film Composite
      this.post.render(
        this.renderer,
        transP,
        transType,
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

      // 6. Update read-only debug telemetry (zero allocations)
      const camRef = this.getCameraForWorld(worldState.activeWorld)
      this.debugSnapshot.drawCalls = sceneDrawCalls
      this.debugSnapshot.activeWorld = worldState.activeWorld
      this.debugSnapshot.transitionProgress = transP
      this.debugSnapshot.cameraFov = camRef.fov
      this.debugSnapshot.cameraX = camRef.position.x
      this.debugSnapshot.cameraY = camRef.position.y
      this.debugSnapshot.cameraZ = camRef.position.z
      this.debugSnapshot.canvasWidth = this.canvas.width
      this.debugSnapshot.canvasHeight = this.canvas.height
      this.debugSnapshot.cssWidth = this.widthCss
      this.debugSnapshot.cssHeight = this.heightCss
      this.debugSnapshot.dpr = this.dpr
      this.debugSnapshot.scroll = s
      this.debugSnapshot.activeAct = worldState.activeChapter
      this.debugSnapshot.visualMode = worldState.visualMode
      this.debugSnapshot.lang = worldState.lang
      this.debugSnapshot.ready = worldState.ready
      this.debugSnapshot.cometsActive = this.world3.comets.activeCount
      this.debugSnapshot.aimLock = worldState.aimLock
      this.debugSnapshot.cleaveAmount = worldState.cleaveAmount
      this.debugSnapshot.domainTriggered = worldState.domainTriggered
    }, ORDER.RENDER)
  }

  private getCameraForWorld(idx: WorldIndex): THREE.PerspectiveCamera {
    if (idx === 0) return this.world0.camera
    if (idx === 1) return this.world1.camera
    if (idx === 2) return this.world2.camera
    return this.world3.camera
  }

  private updateAllWorldCameras(dtSec: number, timeSec: number, immediate: boolean): void {
    const s = worldState.smoothScroll
    const vel = worldState.smoothVelocity
    const px = worldState.smoothPointerX
    const py = worldState.smoothPointerY
    const inspected = worldState.inspectedArchive
    const shake = worldState.shakeIntensity
    const reduced = worldState.reducedMotion

    this.cameraRig.updateWorldCamera(0, this.world0.camera, s, vel, px, py, inspected, shake, timeSec, reduced, dtSec, immediate)
    this.cameraRig.updateWorldCamera(1, this.world1.camera, s, vel, px, py, inspected, shake, timeSec, reduced, dtSec, immediate)
    this.cameraRig.updateWorldCamera(2, this.world2.camera, s, vel, px, py, inspected, shake, timeSec, reduced, dtSec, immediate)
    this.cameraRig.updateWorldCamera(3, this.world3.camera, s, vel, px, py, inspected, shake, timeSec, reduced, dtSec, immediate)
  }

  setLang(lang: Lang): void {
    this.world1.setLang(lang)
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
      this.world0.prewarm(this.renderer, scratch)
      this.world1.prewarm(this.renderer, scratch)
      this.world2.prewarm(this.renderer, scratch)
      this.world3.prewarm(this.renderer, scratch)

      scratch.dispose()

      worldState.ready = true
      this.callbacks.onLoadProgress?.(1)
      this.callbacks.onReady?.()
    }

    this.callbacks.onLoadProgress?.(0.25)

    const coverTex = loader.load(
      '/manga/cover_architect.webp',
      () => {
        if (this.disposed) return
        this.world0.setCoverTexture(coverTex)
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
          if (idx === 0) this.world1.setShatterTexture(tex)
          else if (idx === 1) this.world2.setPanelTexture(0, tex)
          else if (idx === 2) this.world2.setPanelTexture(1, tex)
          else if (idx === 3) this.world2.setPanelTexture(2, tex)
          else if (idx === 4) this.world3.setMudraTexture(tex)
        })
        configureTex(tex)
      })
    }
  }

  private updateGravityWellPosition(ndcX: number, ndcY: number): void {
    const cam = this.world1.camera
    this.scratchVec.set(ndcX, ndcY, 0.5).unproject(cam)
    this.scratchDir.subVectors(this.scratchVec, cam.position).normalize()
    const targetZ = Math.max(2.0, cam.position.z - 8.5)
    const denom = Math.abs(this.scratchDir.z) > 0.08 ? this.scratchDir.z : -0.8
    const dist = Math.max(4.0, Math.min(20.0, (targetZ - cam.position.z) / denom))
    worldState.gravityWellX = Math.max(-7.5, Math.min(7.5, cam.position.x + this.scratchDir.x * dist))
    worldState.gravityWellY = Math.max(-4.5, Math.min(4.5, cam.position.y + this.scratchDir.y * dist))
    worldState.gravityWellZ = targetZ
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
    const aspect = this.widthCss / this.heightCss

    this.world0.setAspect(aspect)
    this.world1.setAspect(aspect)
    this.world2.setAspect(aspect)
    this.world3.setAspect(aspect)

    this.fluidSim.setAspect(aspect)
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

    // World 3 Central Aim Arc Drag
    if (worldState.aimLock) {
      worldState.aimCurrX = ndcX
      worldState.aimCurrY = ndcY
      const pull = Math.hypot(ndcX - worldState.aimStartX, ndcY - worldState.aimStartY)
      worldState.aimStrength = Math.min(1.0, Math.max(0.25, pull * 2.5))
      this.world3.comets.updateAimArc(
        worldState.aimStartX,
        worldState.aimStartY,
        ndcX,
        ndcY,
        this.world3.camera,
        true,
      )
      return
    }

    // World 2 Carved Specimen Turntable Drag with exp(-lambda * dt) angular inertia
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

    this.fluidSim.enqueueSplat(
      Math.min(0.99, Math.max(0.01, e.clientX / w)),
      Math.min(0.99, Math.max(0.01, 1 - e.clientY / h)),
      0,
      0.35,
      0.0046,
      0.85,
    )

    // World 3 Central Reticle Aim Lock (r < 0.38): temporarily locks Lenis until release
    if (worldState.activeChapter === 3 && worldState.domainTriggered && Math.hypot(ndcX, ndcY) < 0.38) {
      worldState.aimLock = true
      worldState.aimStartX = ndcX
      worldState.aimStartY = ndcY
      worldState.aimCurrX = ndcX
      worldState.aimCurrY = ndcY
      worldState.aimStrength = 0.45
      this.world3.comets.updateAimArc(ndcX, ndcY, ndcX, ndcY, this.world3.camera, true)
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
        this.world3.comets.fireAimedVolley()
      } else {
        this.world3.comets.updateAimArc(0, 0, 0, 0, this.world3.camera, false)
        this.world3.comets.launchCometBurst(worldState.aimCurrX, worldState.aimCurrY, this.world3.camera, 28)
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
        this.world1.shardSwarm.triggerBlast(dx, -dy)
        triggerImpact(0.48, 0.14)
      }
      return
    }

    // Crisp tap / click
    if (dist < 14 && heldMs < 320) {
      const ndcX = (e.clientX / Math.max(this.widthCss, 1)) * 2 - 1
      const ndcY = -((e.clientY / Math.max(this.heightCss, 1)) * 2 - 1)

      if (worldState.smoothScroll >= 0.48 && worldState.smoothScroll <= 0.78) {
        this.pointerNdc.set(ndcX, ndcY)
        this.raycaster.setFromCamera(this.pointerNdc, this.world2.camera)
        const hits = this.raycaster.intersectObjects(this.world2.hitMeshes, false)
        const first = hits[0]
        if (first && typeof first.object.userData.archiveIndex === 'number') {
          this.callbacks.onSelectArchive?.(first.object.userData.archiveIndex as ArchiveIndex)
          return
        }
      }

      if (worldState.smoothScroll >= 0.76) {
        if (worldState.domainTriggered) {
          this.world3.comets.launchCometBurst(ndcX, ndcY, this.world3.camera, 28)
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
      this.world3.comets.updateAimArc(0, 0, 0, 0, this.world3.camera, false)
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

    this.world0.dispose()
    this.world1.dispose()
    this.world2.dispose()
    this.world3.dispose()
    this.fluidSim.dispose()
    this.post.dispose()
    this.placeholderTex.dispose()
    for (const tex of this.loadedTextures) {
      tex.dispose()
    }
    this.renderer.dispose()
  }
}

import * as THREE from 'three'
import { triggerImpact, triggerSlash, worldState } from '../engine/store'
import type { ArchiveIndex } from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'
import { MangaCameraRig } from './MangaCameraRig'
import { MangaPostPass } from './MangaPostPass'
import { ArchiveGallery } from './world/ArchiveGallery'
import { BlackHoleSingularity } from './world/BlackHoleSingularity'
import { CoverPanel } from './world/CoverPanel'
import { DomainExpansion } from './world/DomainExpansion'
import { InkAtmosphere } from './world/InkAtmosphere'
import { ShatteredSpread } from './world/ShatteredSpread'

export interface MangaEngineCallbacks {
  onLoadProgress?: (progress: number) => void
  onReady?: () => void
  onSelectArchive?: (index: ArchiveIndex) => void
  onSlash?: () => void
  onMatterLaunch?: () => void
}

const PLATE_URLS = [
  '/manga/cover_architect.webp',
  '/manga/spread_shatter.webp',
  '/manga/panel_axon.webp',
  '/manga/panel_engine.webp',
  '/manga/panel_physics.webp',
  '/manga/domain_hand.webp',
] as const

export class MangaEngine {
  private readonly canvas: HTMLCanvasElement
  private readonly renderer: THREE.WebGLRenderer
  private readonly scene: THREE.Scene
  private readonly camera: THREE.PerspectiveCamera
  private readonly cameraRig: MangaCameraRig
  private readonly post: MangaPostPass

  private readonly cover: CoverPanel
  private readonly shatterSpread: ShatteredSpread
  private readonly archives: ArchiveGallery
  private readonly domain: DomainExpansion
  private readonly blackHole: BlackHoleSingularity
  private readonly atmosphere: InkAtmosphere
  private readonly textures: THREE.Texture[]

  private readonly raycaster = new THREE.Raycaster()
  private readonly pointerNdc = new THREE.Vector2()
  private readonly callbacks: MangaEngineCallbacks
  private readonly isMobile: boolean
  private readonly unsubCam: () => void
  private readonly unsubRender: () => void

  private widthCss = 1
  private heightCss = 1
  private dpr = 1
  private downX = 0
  private downY = 0
  private downTime = 0
  private downInsideUi = false
  private contextLost = false
  private disposed = false

  constructor(canvas: HTMLCanvasElement, callbacks: MangaEngineCallbacks = {}) {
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
    })
    this.renderer.autoClear = true
    this.renderer.setClearColor(0x040405, 1)

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(46, 1, 0.2, 220)
    this.cameraRig = new MangaCameraRig()

    const maxAniso = Math.min(4, this.renderer.capabilities.getMaxAnisotropy())
    const loader = new THREE.TextureLoader()
    let loadedCount = 0

    const finishAsset = () => {
      if (this.disposed) return
      loadedCount += 1
      const progress = Math.min(1, loadedCount / PLATE_URLS.length)
      this.callbacks.onLoadProgress?.(progress)

      if (loadedCount >= PLATE_URLS.length) {
        this.blackHole.mesh.visible = true
        this.shatterSpread.mesh.visible = true
        this.domain.mudraMesh.visible = true
        this.renderer.compile(this.scene, this.camera)
        this.blackHole.mesh.visible = false
        this.shatterSpread.mesh.visible = false
        this.domain.mudraMesh.visible = false

        worldState.ready = true
        this.callbacks.onReady?.()
      }
    }

    this.textures = PLATE_URLS.map((url) => {
      const tex = loader.load(
        url,
        () => finishAsset(),
        undefined,
        () => finishAsset(),
      )
      tex.colorSpace = THREE.NoColorSpace
      tex.anisotropy = maxAniso
      tex.wrapS = THREE.ClampToEdgeWrapping
      tex.wrapT = THREE.ClampToEdgeWrapping
      return tex
    })

    this.cover = new CoverPanel(this.textures[0]!)
    this.shatterSpread = new ShatteredSpread(this.textures[1]!)
    this.archives = new ArchiveGallery([this.textures[2]!, this.textures[3]!, this.textures[4]!])
    this.domain = new DomainExpansion(this.textures[5]!, this.isMobile)
    this.blackHole = new BlackHoleSingularity(this.isMobile)
    this.atmosphere = new InkAtmosphere(this.isMobile)

    this.scene.add(
      this.cover.group,
      this.shatterSpread.mesh,
      this.archives.group,
      this.domain.group,
      this.blackHole.mesh,
      this.atmosphere.inkPoints,
      this.atmosphere.slashMesh,
    )

    const initW = Math.max(window.innerWidth, 1)
    const initH = Math.max(window.innerHeight, 1)
    const initDpr = Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.35 : 1.75)

    this.post = new MangaPostPass(
      this.renderer,
      Math.floor(initW * initDpr),
      Math.floor(initH * initDpr),
    )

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

    window.addEventListener('resize', this.handleResize, { passive: true })
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', this.handlePointerDown, { passive: true })
    window.addEventListener('pointerup', this.handlePointerUp, { passive: true })
    window.addEventListener('pointercancel', this.handlePointerCancel, { passive: true })
    canvas.addEventListener('webglcontextlost', this.handleContextLost, false)
    canvas.addEventListener('webglcontextrestored', this.handleContextRestored, false)

    this.unsubCam = onFrame((timeMs, deltaMs) => {
      if (this.disposed || this.contextLost) return
      const dtSec = deltaMs * 0.001
      const timeSec = timeMs * 0.001

      const pDamp = 1 - Math.pow(1 - 0.12, dtSec * 60)
      worldState.smoothPointerX += (worldState.pointerX - worldState.smoothPointerX) * pDamp
      worldState.smoothPointerY += (worldState.pointerY - worldState.smoothPointerY) * pDamp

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
      const timeSec = timeMs * 0.001
      const dtSec = deltaMs * 0.001
      const isPortrait = this.camera.aspect < 0.85

      this.cover.update(
        worldState.smoothScroll,
        worldState.smoothVelocity,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
        timeSec,
        worldState.slashAngle,
        worldState.slashPulse,
        isPortrait,
      )

      this.shatterSpread.update(
        worldState.smoothScroll,
        worldState.smoothVelocity,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
        timeSec,
        worldState.slashAngle,
        worldState.slashPulse,
        isPortrait,
      )

      const focusIdx: ArchiveIndex =
        worldState.inspectedArchive >= 0 ? worldState.inspectedArchive : worldState.focusedArchive
      this.archives.update(
        worldState.smoothScroll,
        worldState.smoothVelocity,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
        timeSec,
        focusIdx,
        worldState.slashAngle,
        worldState.slashPulse,
        isPortrait,
      )

      this.domain.update(
        worldState.smoothScroll,
        worldState.smoothVelocity,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
        timeSec,
        dtSec,
        worldState.domainTriggered,
        worldState.slashAngle,
        worldState.slashPulse,
        this.dpr,
        isPortrait,
      )

      this.blackHole.update(
        this.camera,
        timeSec,
        worldState.smoothScroll,
        worldState.domainTriggered,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
        dtSec,
      )

      this.atmosphere.update(
        timeSec,
        this.dpr,
        this.camera.aspect,
        worldState.slashStartX,
        worldState.slashStartY,
        worldState.slashEndX,
        worldState.slashEndY,
        worldState.slashPulse,
      )

      this.renderer.setRenderTarget(this.post.sceneTarget)
      this.renderer.render(this.scene, this.camera)

      this.post.render(
        this.renderer,
        timeSec,
        worldState.smoothVelocity,
        worldState.slashPulse,
        worldState.slashAngle,
        worldState.domainPulse,
        worldState.invertFlash,
        worldState.visualMode,
      )
    }, ORDER.RENDER)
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

    this.post.resize(Math.floor(this.widthCss * this.dpr), Math.floor(this.heightCss * this.dpr))
  }

  private readonly handlePointerMove = (e: PointerEvent): void => {
    worldState.pointerX = (e.clientX / Math.max(this.widthCss, 1)) * 2 - 1
    worldState.pointerY = -((e.clientY / Math.max(this.heightCss, 1)) * 2 - 1)
  }

  private readonly handlePointerDown = (e: PointerEvent): void => {
    const target = e.target as HTMLElement | null
    this.downInsideUi = Boolean(target?.closest('button, a, .dossier, .chrome'))
    worldState.pointerDown = !this.downInsideUi
    this.downX = e.clientX
    this.downY = e.clientY
    this.downTime = performance.now()
    this.handlePointerMove(e)
  }

  private readonly handlePointerUp = (e: PointerEvent): void => {
    const heldMs = performance.now() - this.downTime
    worldState.pointerDown = false
    if (this.downInsideUi || worldState.inspectedArchive >= 0) return

    const dx = e.clientX - this.downX
    const dy = e.clientY - this.downY
    const dist = Math.hypot(dx, dy)

    // Quick katana swipe: predominantly horizontal/diagonal swipe preserves native vertical scrolling
    if (dist > 64 && heldMs < 420 && Math.abs(dx) > Math.abs(dy) * 0.65) {
      const x0 = (this.downX / Math.max(this.widthCss, 1)) * 2 - 1
      const y0 = -((this.downY / Math.max(this.heightCss, 1)) * 2 - 1)
      const x1 = (e.clientX / Math.max(this.widthCss, 1)) * 2 - 1
      const y1 = -((e.clientY / Math.max(this.heightCss, 1)) * 2 - 1)
      triggerSlash(x0, y0, x1, y1)
      this.callbacks.onSlash?.()
      return
    }

    // Crisp tap/click
    if (dist < 14 && heldMs < 320) {
      const ndcX = (e.clientX / Math.max(this.widthCss, 1)) * 2 - 1
      const ndcY = -((e.clientY / Math.max(this.heightCss, 1)) * 2 - 1)

      if (worldState.smoothScroll >= 0.36 && worldState.smoothScroll <= 0.72) {
        this.pointerNdc.set(ndcX, ndcY)
        this.raycaster.setFromCamera(this.pointerNdc, this.camera)
        const hits = this.raycaster.intersectObjects(this.archives.hitMeshes, false)
        const firstHit = hits[0]
        if (firstHit && typeof firstHit.object.userData.archiveIndex === 'number') {
          this.callbacks.onSelectArchive?.(firstHit.object.userData.archiveIndex as ArchiveIndex)
          return
        }
      }

      if (worldState.smoothScroll >= 0.72) {
        if (worldState.domainTriggered) {
          this.domain.launchMatter(ndcX, ndcY, this.camera, 36)
          worldState.matterLaunches += 1
          triggerImpact(0.28, 0)
          this.callbacks.onMatterLaunch?.()
        } else {
          // Clicking before Domain Expansion sends a seismic crack pulse through the Mudra panel
          triggerImpact(0.55, 0.25)
        }
      }
    }
  }

  private readonly handlePointerCancel = (): void => {
    worldState.pointerDown = false
    this.downInsideUi = false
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

    this.cover.dispose()
    this.shatterSpread.dispose()
    this.archives.dispose()
    this.domain.dispose()
    this.blackHole.dispose()
    this.atmosphere.dispose()
    this.post.dispose()
    for (const tex of this.textures) {
      tex.dispose()
    }
    this.renderer.dispose()
  }
}

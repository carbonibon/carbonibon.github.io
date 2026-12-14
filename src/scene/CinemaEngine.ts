import * as THREE from 'three'
import { triggerImpactPulse, worldState } from '../engine/store'
import type { MonolithIndex } from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'
import { CameraRig } from './cameraPath'
import { CinemaPostPass } from './CinemaPostPass'
import { ArtifactMonoliths } from './world/ArtifactMonoliths'
import { BlackHoleSingularity } from './world/BlackHoleSingularity'
import { GodRays } from './world/GodRays'
import { Megastructure } from './world/Megastructure'
import { ObsidianFloor } from './world/ObsidianFloor'

export interface CinemaEngineCallbacks {
  onReady?: () => void
  onSelectMonolith?: (index: MonolithIndex) => void
  onHorizonInteract?: () => void
}

export class CinemaEngine {
  private readonly canvas: HTMLCanvasElement
  private readonly renderer: THREE.WebGLRenderer
  private readonly scene: THREE.Scene
  private readonly camera: THREE.PerspectiveCamera
  private readonly cameraRig: CameraRig
  private readonly post: CinemaPostPass

  private readonly floor: ObsidianFloor
  private readonly megastructure: Megastructure
  private readonly godRays: GodRays
  private readonly monoliths: ArtifactMonoliths
  private readonly blackHole: BlackHoleSingularity

  private readonly raycaster = new THREE.Raycaster()
  private readonly pointerNdc = new THREE.Vector2()
  private readonly callbacks: CinemaEngineCallbacks

  private readonly isMobile: boolean
  private readonly unsubCam: () => void
  private readonly unsubRender: () => void

  private widthCss = 1
  private heightCss = 1
  private dpr = 1
  private downX = 0
  private downY = 0
  private downTime = 0
  private contextLost = false
  private disposed = false

  constructor(canvas: HTMLCanvasElement, callbacks: CinemaEngineCallbacks = {}) {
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
    this.cameraRig = new CameraRig()

    this.floor = new ObsidianFloor()
    this.megastructure = new Megastructure()
    this.godRays = new GodRays(this.isMobile)
    this.monoliths = new ArtifactMonoliths()
    this.blackHole = new BlackHoleSingularity(this.isMobile)

    this.scene.add(
      this.floor.mesh,
      this.megastructure.group,
      this.godRays.group,
      this.monoliths.group,
      this.blackHole.mesh,
    )

    this.widthCss = Math.max(window.innerWidth, 1)
    this.heightCss = Math.max(window.innerHeight, 1)
    this.dpr = Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.35 : 1.75)

    this.post = new CinemaPostPass(
      this.renderer,
      Math.floor(this.widthCss * this.dpr),
      Math.floor(this.heightCss * this.dpr),
    )

    this.resize(true)
    this.cameraRig.update(
      this.camera,
      0,
      0,
      0,
      0,
      -1,
      worldState.reducedMotion,
      0.016,
      true,
    )

    // Pre-compile all world shaders cleanly before curtain lift
    this.blackHole.mesh.visible = true
    this.renderer.compile(this.scene, this.camera)
    this.blackHole.mesh.visible = false

    worldState.ready = true

    window.addEventListener('resize', this.handleResize, { passive: true })
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', this.handlePointerDown, { passive: true })
    window.addEventListener('pointerup', this.handlePointerUp, { passive: true })
    window.addEventListener('pointercancel', this.handlePointerCancel, { passive: true })
    canvas.addEventListener('webglcontextlost', this.handleContextLost, false)
    canvas.addEventListener('webglcontextrestored', this.handleContextRestored, false)

    this.unsubCam = onFrame((_, deltaMs) => {
      if (this.disposed || this.contextLost) return
      const dtSec = deltaMs * 0.001

      const pDamp = 1 - Math.pow(1 - 0.12, dtSec * 60)
      worldState.smoothPointerX += (worldState.pointerX - worldState.smoothPointerX) * pDamp
      worldState.smoothPointerY += (worldState.pointerY - worldState.smoothPointerY) * pDamp

      this.cameraRig.update(
        this.camera,
        worldState.smoothScroll,
        worldState.smoothVelocity,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
        worldState.inspectedMonolith,
        worldState.reducedMotion,
        dtSec,
      )
    }, ORDER.CAMERA)

    this.unsubRender = onFrame((timeMs) => {
      if (this.disposed || this.contextLost) return
      const timeSec = timeMs * 0.001
      const isPortrait = this.camera.aspect < 0.85

      this.floor.update(
        this.camera.position,
        timeSec,
        worldState.smoothScroll,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
      )
      this.megastructure.update(this.camera.position, timeSec)
      this.godRays.update(this.camera.position, timeSec)
      this.monoliths.update(
        this.camera.position,
        timeSec,
        worldState.inspectedMonolith >= 0 ? worldState.inspectedMonolith : worldState.focusedMonolith,
        isPortrait,
      )
      this.blackHole.update(
        this.camera,
        timeSec,
        worldState.smoothScroll,
        worldState.smoothPointerX,
        worldState.smoothPointerY,
      )

      this.renderer.setRenderTarget(this.post.sceneTarget)
      this.renderer.render(this.scene, this.camera)

      this.post.render(
        this.renderer,
        timeSec,
        worldState.smoothVelocity,
        worldState.impactPulse,
        worldState.mangaMode,
      )
    }, ORDER.RENDER)

    this.callbacks.onReady?.()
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

    if (worldState.pointerDown && worldState.activeAct === 3 && !worldState.horizonTouched) {
      worldState.horizonTouched = true
      this.callbacks.onHorizonInteract?.()
    }
  }

  private readonly handlePointerDown = (e: PointerEvent): void => {
    worldState.pointerDown = true
    this.downX = e.clientX
    this.downY = e.clientY
    this.downTime = performance.now()
    this.handlePointerMove(e)
  }

  private readonly handlePointerUp = (e: PointerEvent): void => {
    const heldMs = performance.now() - this.downTime
    worldState.pointerDown = false

    const targetEl = e.target as HTMLElement | null
    if (targetEl?.closest('button, a, [role="dialog"]')) {
      return
    }

    const travel = Math.hypot(e.clientX - this.downX, e.clientY - this.downY)

    // Brief subtle gravitational pulse when long-pressing the Black Hole horizon
    if (worldState.activeAct === 3 && heldMs > 380 && travel < 16) {
      triggerImpactPulse(0.7)
      return
    }

    // Raycast tap/click directly onto Act III 3D Artifact Monoliths
    if (travel < 10 && worldState.activeAct === 2 && worldState.inspectedMonolith < 0) {
      this.pointerNdc.set(
        (e.clientX / Math.max(this.widthCss, 1)) * 2 - 1,
        -((e.clientY / Math.max(this.heightCss, 1)) * 2 - 1),
      )
      this.raycaster.setFromCamera(this.pointerNdc, this.camera)
      const hits = this.raycaster.intersectObjects(this.monoliths.hitMeshes, false)
      const hitIdx = hits[0]?.object.userData.monolithIndex
      if (typeof hitIdx === 'number') {
        this.callbacks.onSelectMonolith?.(hitIdx as MonolithIndex)
      }
    }
  }

  private readonly handlePointerCancel = (): void => {
    worldState.pointerDown = false
  }

  private readonly handleContextLost = (e: Event): void => {
    e.preventDefault()
    this.contextLost = true
  }

  private readonly handleContextRestored = (): void => {
    this.contextLost = false
    this.handleResize()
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

    this.floor.dispose()
    this.megastructure.dispose()
    this.godRays.dispose()
    this.monoliths.dispose()
    this.blackHole.dispose()
    this.post.dispose()
    this.renderer.dispose()
  }
}

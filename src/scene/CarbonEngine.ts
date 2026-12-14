import * as THREE from 'three'
import { engineState } from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'
import { GpgpuField } from './GpgpuField'
import { MonochromePostPass } from './MonochromePostPass'
import { ObsidianCore } from './ObsidianCore'

export class CarbonEngine {
  private readonly canvas: HTMLCanvasElement
  private readonly renderer: THREE.WebGLRenderer
  private readonly scene: THREE.Scene
  private readonly camera: THREE.PerspectiveCamera
  private readonly gpgpu: GpgpuField
  private readonly obsidian: ObsidianCore
  private readonly post: MonochromePostPass

  private readonly isMobile: boolean
  private readonly pointerWorld = new THREE.Vector3()
  private readonly camTarget = new THREE.Vector3()
  private readonly camLookAt = new THREE.Vector3()
  private readonly unsubSim: () => void
  private readonly unsubRender: () => void

  private widthCss = 1
  private heightCss = 1
  private dpr = 1
  private contextLost = false
  private disposed = false
  private frameCounter = 0
  private fpsAccum = 0

  constructor(canvas: HTMLCanvasElement, onReady?: () => void) {
    this.canvas = canvas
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
    this.renderer.setClearColor(0x050506, 1)

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 45)
    this.camera.position.set(0, 0.15, 5.9)

    this.gpgpu = new GpgpuField(this.renderer, this.isMobile)
    this.obsidian = new ObsidianCore()
    this.scene.add(this.obsidian.mesh)
    this.scene.add(this.gpgpu.mesh)

    this.widthCss = Math.max(window.innerWidth, 1)
    this.heightCss = Math.max(window.innerHeight, 1)
    this.dpr = Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.35 : 1.75)

    this.post = new MonochromePostPass(
      Math.floor(this.widthCss * this.dpr),
      Math.floor(this.heightCss * this.dpr),
    )

    this.handleResize()

    // Pre-compile shaders upfront so Frame 1 renders cleanly without shader hitching
    this.renderer.compile(this.scene, this.camera)

    engineState.telemetry.particles = this.gpgpu.particleCount
    engineState.telemetry.dpr = this.dpr
    engineState.telemetry.backend = this.gpgpu.usesFbo ? 'GPGPU-FBO' : 'GPU-ANALYTICAL'
    engineState.ready = true

    window.addEventListener('resize', this.handleResize, { passive: true })
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', this.handlePointerDown, { passive: true })
    window.addEventListener('pointerup', this.handlePointerUp, { passive: true })
    window.addEventListener('pointercancel', this.handlePointerUp, { passive: true })
    canvas.addEventListener('webglcontextlost', this.handleContextLost, false)
    canvas.addEventListener('webglcontextrestored', this.handleContextRestored, false)

    this.unsubSim = onFrame((timeMs, deltaMs) => {
      if (this.disposed || this.contextLost) return
      const dtSec = deltaMs * 0.001
      const timeSec = timeMs * 0.001

      // Smooth pointer interpolation (zero allocations)
      const pLerp = Math.min(1, dtSec * 7.5)
      engineState.smoothPointerX += (engineState.pointerX - engineState.smoothPointerX) * pLerp
      engineState.smoothPointerY += (engineState.pointerY - engineState.smoothPointerY) * pLerp
      engineState.pointerActive *= Math.exp(-dtSec * 0.45)

      // Project normalized pointer onto z = 0 orbital plane
      const aspect = this.widthCss / Math.max(this.heightCss, 1)
      this.pointerWorld.set(
        engineState.smoothPointerX * 2.85 * Math.min(aspect, 1.65),
        engineState.smoothPointerY * 2.25,
        0.2,
      )

      // Step GPGPU strange attractor & curl field (slowed cleanly if reducedMotion is enabled)
      const simScale = engineState.reducedMotion ? 0.15 : 1.0
      this.gpgpu.stepSimulation(this.renderer, {
        timeSec,
        dtSec: dtSec * simScale,
        attractorIndex: engineState.attractorIndex,
        inkModeIndex: engineState.inkModeIndex,
        turbulence: engineState.turbulence,
        scrollProgress: engineState.scrollProgress,
        scrollVel: engineState.smoothVelocity,
        impact: engineState.impactPulse,
        pointerWorld: this.pointerWorld,
        pointerActive: engineState.pointerActive,
        pointerPressed: engineState.pointerPressed,
      })
    }, ORDER.SIM)

    this.unsubRender = onFrame((timeMs, deltaMs) => {
      if (this.disposed || this.contextLost) return
      const dtSec = deltaMs * 0.001
      const timeSec = timeMs * 0.001

      this.updateCamera(timeSec, dtSec)

      const wPx = Math.floor(this.widthCss * this.dpr)
      const hPx = Math.floor(this.heightCss * this.dpr)

      this.obsidian.update(
        this.camera,
        wPx,
        hPx,
        timeSec,
        engineState.scrollProgress,
        engineState.smoothVelocity,
        engineState.impactPulse,
        engineState.turbulence,
        engineState.attractorIndex,
        engineState.inkModeIndex,
        this.pointerWorld,
        engineState.pointerActive,
      )

      // Render 3D scene (SDF Core + Instanced GPGPU Shards) into offscreen buffer
      this.renderer.info.reset()
      this.renderer.setRenderTarget(this.post.sceneTarget)
      this.renderer.render(this.scene, this.camera)
      const sceneCalls = this.renderer.info.render.calls

      // Single-triangle Dark-Edit Monochrome Post-Processing pass
      this.post.render(
        this.renderer,
        timeSec,
        engineState.smoothVelocity,
        engineState.impactPulse,
        engineState.inkModeIndex,
      )

      // Update live telemetry snapshot smoothly without triggering React renders
      this.frameCounter++
      this.fpsAccum += deltaMs
      if (this.fpsAccum >= 250) {
        engineState.telemetry.fps = Math.round((this.frameCounter * 1000) / this.fpsAccum)
        engineState.telemetry.drawCalls = sceneCalls + 1 + (this.gpgpu.usesFbo ? 2 : 0)
        this.frameCounter = 0
        this.fpsAccum = 0
      }
    }, ORDER.RENDER)

    onReady?.()
  }

  private updateCamera(timeSec: number, dtSec: number): void {
    const s = engineState.scrollProgress
    const mobilePullback = this.isMobile ? 1.45 : 0

    // 5-Act cinematic camera orbit choreography
    const angle = s * Math.PI * 1.45 + Math.sin(timeSec * 0.14) * 0.09
    const radius =
      5.85 +
      mobilePullback -
      Math.sin(s * Math.PI) * 0.72 +
      (s > 0.65 ? (s - 0.65) * 1.35 : 0)

    const camX = Math.sin(angle) * radius * 0.42 + engineState.smoothPointerX * 0.48
    const camY = Math.cos(s * Math.PI * 2.0) * 0.55 + engineState.smoothPointerY * 0.36
    const camZ = Math.cos(angle * 0.65) * radius

    this.camTarget.set(camX, camY, Math.max(camZ, 4.1 + mobilePullback * 0.6))
    this.camera.position.lerp(this.camTarget, Math.min(1, dtSec * 5.2))

    this.camLookAt.set(
      engineState.smoothPointerX * 0.14,
      engineState.smoothPointerY * 0.1,
      0,
    )
    this.camera.lookAt(this.camLookAt)
  }

  private readonly handleResize = (): void => {
    const nextW = Math.max(window.innerWidth, 1)
    const nextH = Math.max(window.innerHeight, 1)

    // Ignore minor mobile browser URL-bar height shifts while scrolling to prevent frame hitches
    if (this.isMobile && nextW === this.widthCss && Math.abs(nextH - this.heightCss) < 96) {
      return
    }

    this.widthCss = nextW
    this.heightCss = nextH
    this.dpr = Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.35 : 1.75)

    this.renderer.setPixelRatio(this.dpr)
    this.renderer.setSize(this.widthCss, this.heightCss, false)
    this.camera.aspect = this.widthCss / this.heightCss
    this.camera.updateProjectionMatrix()

    this.post.resize(this.widthCss * this.dpr, this.heightCss * this.dpr)
    engineState.telemetry.dpr = this.dpr
  }

  private readonly handlePointerMove = (e: PointerEvent): void => {
    const nx = (e.clientX / Math.max(this.widthCss, 1)) * 2 - 1
    const ny = -((e.clientY / Math.max(this.heightCss, 1)) * 2 - 1)
    engineState.pointerX = nx
    engineState.pointerY = ny
    engineState.pointerActive = 1
  }

  private readonly handlePointerDown = (e: PointerEvent): void => {
    this.handlePointerMove(e)
    engineState.pointerPressed = 1
  }

  private readonly handlePointerUp = (): void => {
    engineState.pointerPressed = 0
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

    this.unsubSim()
    this.unsubRender()

    window.removeEventListener('resize', this.handleResize)
    window.removeEventListener('pointermove', this.handlePointerMove)
    window.removeEventListener('pointerdown', this.handlePointerDown)
    window.removeEventListener('pointerup', this.handlePointerUp)
    window.removeEventListener('pointercancel', this.handlePointerUp)
    this.canvas.removeEventListener('webglcontextlost', this.handleContextLost)
    this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestored)

    this.gpgpu.dispose()
    this.obsidian.dispose()
    this.post.dispose()
    this.renderer.dispose()
  }
}

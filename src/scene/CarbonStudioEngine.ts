import * as THREE from 'three'
import {
  studioState,
  triggerShockwave,
  type ArtifactIndex,
  type CarbonDebugSnapshot,
  type CursorHintKey,
  type MovementIndex,
} from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'
import { studioSound } from '../engine/sound'
import { StudioCameraRig } from './StudioCameraRig'
import { StudioPostPass } from './StudioPostPass'
import { SpiritSculpture } from './world/SpiritSculpture'
import { StudioEnvironment } from './world/StudioEnvironment'
import { ObsidianMirrorFloor } from './world/ObsidianMirrorFloor'
import { KineticMonolithRing } from './world/KineticMonolithRing'
import { ARTIFACT_POSITIONS, ArtifactSculptures } from './world/ArtifactSculptures'

export interface StudioEngineCallbacks {
  onLoadProgress?: (progress: number) => void
  onReady?: () => void
  onSelectArtifact?: (index: ArtifactIndex) => void
}

// Basement InspectableDragger critically damped turntable spring constants (zeta = 1.0)
const INSPECT_STIFFNESS = 64
const INSPECT_DAMPING = 16
const MAX_DT_SEC = 0.05
const MAX_SPRING_SUBSTEP = 0.016

// Satus-pattern AdaptiveDpr limits
const MAX_DPR_REVERSALS = 3
const DPR_STEP = 0.25
const DPR_WINDOW_FRAMES = 28

const SCULPT_PLANE_Y = 2.4
const WARMUP_STEPS = 4
const WARMUP_DT = 0.055

function isMobileViewport(): boolean {
  if (typeof window === 'undefined') return false
  return window.innerWidth < 820 || navigator.maxTouchPoints > 1
}

function isValidArtifactIndex(idx: ArtifactIndex): idx is 0 | 1 | 2 {
  return idx === 0 || idx === 1 || idx === 2
}

function isInteractiveUiTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false
  return (
    target.closest(
      'button, a, input, select, textarea, nav, header, footer, .inspector__ledger, [role="button"], [role="scrollbar"], [data-interactive="true"]',
    ) !== null
  )
}

export class CarbonStudioEngine {
  private readonly canvas: HTMLCanvasElement
  private readonly callbacks: StudioEngineCallbacks
  private readonly renderer: THREE.WebGLRenderer
  private readonly scene: THREE.Scene
  private readonly cameraRig: StudioCameraRig
  private readonly environment: StudioEnvironment
  private readonly mirrorFloor: ObsidianMirrorFloor
  private readonly monolithRing: KineticMonolithRing
  private readonly artifacts: ArtifactSculptures
  private readonly spirit: SpiritSculpture
  private readonly postPass: StudioPostPass

  private readonly isMobile: boolean
  private resizeObserver: ResizeObserver | null = null
  private readonly unsubscribers: Array<() => void> = []

  // Viewport & AdaptiveDpr state
  private cssWidth = 1
  private cssHeight = 1
  private canvasWidth = 1
  private canvasHeight = 1
  private dpr = 1
  private dprFactor = 1
  private dprLastDir = 0
  private dprReversals = 0
  private dprFrameCount = 0
  private dprFrameAccumMs = 0
  private bootTimestampMs = 0

  // Engine lifecycle
  private disposed = false
  private contextLost = false
  private currentFrameTimeSec = 0
  private sceneDrawCalls = 0
  private prevMovement: MovementIndex = 0
  private prevInspected: ArtifactIndex = -1

  // Pointer, raycast & turntable drag state (zero-GC preallocated)
  private readonly raycaster = new THREE.Raycaster()
  private readonly ndcPointer = new THREE.Vector2(0, 0)
  private readonly sculptPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -SCULPT_PLANE_Y)
  private readonly fallbackPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
  private readonly camForward = new THREE.Vector3()
  private readonly mouseWorld = new THREE.Vector3(0, SCULPT_PLANE_Y, 0)
  private readonly clickHitPoint = new THREE.Vector3()
  private readonly hitResults: THREE.Intersection[] = []

  private readonly inspectTargetY: [number, number, number] = [0, 0, 0]
  private readonly inspectTargetX: [number, number, number] = [0, 0, 0]
  private isInspectDragging = false
  private downClientX = 0
  private downClientY = 0
  private lastClientX = 0
  private lastClientY = 0

  // Zero-GC mutated debug snapshot exposed as window.__CARBON_DEBUG__
  private readonly debugSnapshot: CarbonDebugSnapshot = {
    drawCalls: 0,
    activeMovement: 0,
    focusedArtifact: -1,
    inspectedArtifact: -1,
    particleCount: 0,
    cameraFov: 42,
    cameraX: 0,
    cameraY: 0,
    cameraZ: 0,
    canvasWidth: 0,
    canvasHeight: 0,
    cssWidth: 0,
    cssHeight: 0,
    dpr: 1,
    scroll: 0,
    visualMode: 'studio',
    lang: 'en',
    ready: false,
    gpgpuFloat: false,
    mirrorActive: false,
    postFloat: false,
    soundEnabled: false,
    shockwavePulse: 0,
  }

  constructor(canvas: HTMLCanvasElement, callbacks: StudioEngineCallbacks = {}) {
    this.canvas = canvas
    this.callbacks = callbacks
    this.isMobile = isMobileViewport()
    this.bootTimestampMs = typeof performance !== 'undefined' ? performance.now() : 0

    // Renderer: ACES tone mapping & sRGB encoding handled inside StudioPostPass
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    })
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.shadowMap.autoUpdate = false
    this.renderer.toneMapping = THREE.NoToneMapping
    this.renderer.setClearColor(0x050507, 1)

    const initialRect = canvas.getBoundingClientRect()
    const initW = initialRect.width >= 2 ? initialRect.width : window.innerWidth || 1280
    const initH = initialRect.height >= 2 ? initialRect.height : window.innerHeight || 720

    this.scene = new THREE.Scene()
    this.cameraRig = new StudioCameraRig(initW / Math.max(1, initH))

    this.environment = new StudioEnvironment(this.renderer, this.scene)
    this.mirrorFloor = new ObsidianMirrorFloor(this.renderer, this.isMobile)
    this.scene.add(this.mirrorFloor.mesh)
    this.callbacks.onLoadProgress?.(0.25)

    this.monolithRing = new KineticMonolithRing()
    this.scene.add(this.monolithRing.mesh)

    this.artifacts = new ArtifactSculptures()
    this.scene.add(this.artifacts.group)

    this.spirit = new SpiritSculpture(this.renderer, this.isMobile)
    this.scene.add(this.spirit.mesh)
    this.callbacks.onLoadProgress?.(0.55)

    this.postPass = new StudioPostPass(this.renderer, initW, initH)
    this.callbacks.onLoadProgress?.(0.75)

    // Forced resize before PSO prewarm so canvas never initializes at 300x150
    this.resize(true)
    this.bootAndPrewarm()

    // Subscribe to unified single-RAF Tempus loop in deterministic ORDER
    this.unsubscribers.push(onFrame(this.onCameraFrame, ORDER.CAMERA))
    this.unsubscribers.push(onFrame(this.onSimFrame, ORDER.SIM))
    this.unsubscribers.push(onFrame(this.onRenderFrame, ORDER.RENDER))

    // Bind window / canvas events & ResizeObserver
    window.addEventListener('resize', this.handleWindowResize, { passive: true })
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', this.handlePointerDown, { passive: true })
    window.addEventListener('pointerup', this.handlePointerUp, { passive: true })
    window.addEventListener('pointercancel', this.handlePointerCancel, { passive: true })
    this.canvas.addEventListener('webglcontextlost', this.handleContextLost, false)
    this.canvas.addEventListener('webglcontextrestored', this.handleContextRestored, false)

    if (typeof ResizeObserver !== 'undefined') {
      const target = this.canvas.parentElement ?? this.canvas
      this.resizeObserver = new ResizeObserver(this.handleWindowResize)
      this.resizeObserver.observe(target)
    }

    // Final forced resize guarantee at end of constructor (GPU guardrail #3)
    this.resize(true)
    this.syncDebugSnapshot()
  }

  /**
   * 1x1 scratch FBO PSO pre-warm + 12 silent SpiritSculpture warmup ticks
   * so Movement I opens already sculpted in rich 4D curl-noise motion with zero first-scroll stall.
   */
  private bootAndPrewarm(): void {
    const scroll = studioState.smoothScroll
    const mode = studioState.visualMode

    this.cameraRig.snap(scroll, studioState.inspectedArtifact)
    this.environment.update(this.scene, scroll, 0, mode, 0)
    this.monolithRing.update(WARMUP_DT, 0, scroll, 0, 0, 0, mode)
    this.artifacts.update(
      WARMUP_DT,
      0,
      scroll,
      studioState.focusedArtifact,
      studioState.inspectedArtifact,
      -1,
      studioState.inspectRotY,
      studioState.inspectRotX,
      0,
      mode,
    )
    this.mirrorFloor.update(0, mode, 0, 0, 0, this.cameraRig.camera.position)

    const scratchTarget = new THREE.WebGLRenderTarget(1, 1, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthBuffer: true,
      stencilBuffer: false,
      generateMipmaps: false,
    })

    try {
      // 1. Pre-warm GPGPU simulation & render pipelines + 4-pass Kawase post pipelines into 1x1 scratch FBO
      this.spirit.prewarm(this.renderer, scratchTarget)
      this.postPass.prewarm(this.renderer, scratchTarget)

      // 2. Compile all main world PBR & custom shader PSOs against 1x1 scratch FBO
      this.spirit.updateVisuals(this.cameraRig.camera, mode, 0, scroll, false)
      this.renderer.shadowMap.needsUpdate = true
      this.renderer.setRenderTarget(scratchTarget)
      this.renderer.clear(true, true, false)
      this.renderer.render(this.scene, this.cameraRig.camera)

      // 3. Step SpiritSculpture 6 silent warmup ticks (dt = 0.04s) so Movement I opens fully sculpted in half the boot time
      this.mouseWorld.set(0, SCULPT_PLANE_Y, 0)
      for (let i = 0; i < WARMUP_STEPS; i++) {
        const t = (i + 1) * WARMUP_DT
        this.spirit.step(this.renderer, WARMUP_DT, t, scroll, this.mouseWorld, 0, 0, 0, 0)
      }
      this.currentFrameTimeSec = WARMUP_STEPS * WARMUP_DT
    } finally {
      this.renderer.setRenderTarget(null)
      scratchTarget.dispose()
    }

    // Render one immediate hero frame (also warms planar mirror + Kawase floor blur PSOs) before Preloader dismisses
    this.renderFrame(this.currentFrameTimeSec)

    studioState.ready = true
    this.prevMovement = studioState.activeMovement
    this.callbacks.onLoadProgress?.(1)
    this.syncDebugSnapshot()
    this.callbacks.onReady?.()
  }

  private computeTargetDpr(cssWidth: number): number {
    const rawDpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1
    // Satus AdaptiveDpr ceiling: <= 1.0 above 2048px, <= 1.35 mobile/touch, <= 1.75 desktop
    const ceiling = cssWidth > 2048 ? 1.0 : this.isMobile ? 1.35 : 1.75
    const adaptiveCap = 1.0 + (ceiling - 1.0) * this.dprFactor
    return Math.max(1.0, Math.min(rawDpr, adaptiveCap))
  }

  private resize(force = false): void {
    if (this.disposed) return

    const rect = this.canvas.getBoundingClientRect()
    const rawW = rect.width >= 2 ? rect.width : window.innerWidth
    const rawH = rect.height >= 2 ? rect.height : window.innerHeight
    const cssW = Math.max(1, Math.round(rawW))
    const cssH = Math.max(1, Math.round(rawH))
    const nextDpr = this.computeTargetDpr(cssW)

    if (
      !force &&
      cssW === this.cssWidth &&
      cssH === this.cssHeight &&
      Math.abs(nextDpr - this.dpr) < 0.002
    ) {
      return
    }

    this.cssWidth = cssW
    this.cssHeight = cssH
    this.dpr = nextDpr
    this.canvasWidth = Math.max(1, Math.round(cssW * nextDpr))
    this.canvasHeight = Math.max(1, Math.round(cssH * nextDpr))

    this.renderer.setPixelRatio(nextDpr)
    this.renderer.setSize(cssW, cssH, false)
    this.cameraRig.setAspect(cssW / cssH)
    this.postPass.setSize(this.canvasWidth, this.canvasHeight)
  }

  private readonly handleWindowResize = (): void => {
    this.resize(false)
  }

  private readonly handleContextLost = (event: Event): void => {
    event.preventDefault()
    this.contextLost = true
  }

  private readonly handleContextRestored = (): void => {
    this.contextLost = false
    this.resize(true)
    this.bootAndPrewarm()
  }

  private isInsideInspectViewport(clientX: number, clientY: number): boolean {
    if (this.cssWidth >= 900) {
      // Desktop cols 1-8 live 3D viewport (left 66.67%)
      return clientX <= this.cssWidth * 0.67
    }
    // Mobile top 48% live 3D viewport
    return clientY <= this.cssHeight * 0.5
  }

  private updateNormalizedPointer(clientX: number, clientY: number): void {
    studioState.pointerClientX = clientX
    studioState.pointerClientY = clientY
    studioState.pointerX = (clientX / Math.max(1, this.cssWidth)) * 2 - 1
    studioState.pointerY = -(clientY / Math.max(1, this.cssHeight)) * 2 + 1
  }

  private readonly handlePointerMove = (e: PointerEvent): void => {
    if (this.disposed) return
    this.updateNormalizedPointer(e.clientX, e.clientY)

    const idx = studioState.inspectedArtifact
    if (this.isInspectDragging && isValidArtifactIndex(idx)) {
      const dx = e.clientX - this.lastClientX
      const dy = e.clientY - this.lastClientY
      this.lastClientX = e.clientX
      this.lastClientY = e.clientY

      const sensX = (Math.PI * 2.15) / Math.max(320, this.cssWidth)
      const sensY = (Math.PI * 1.35) / Math.max(320, this.cssHeight)
      this.inspectTargetY[idx] += dx * sensX
      this.inspectTargetX[idx] = THREE.MathUtils.clamp(
        this.inspectTargetX[idx] + dy * sensY,
        -0.78,
        0.78,
      )
    }
  }

  private readonly handlePointerDown = (e: PointerEvent): void => {
    if (this.disposed) return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (isInteractiveUiTarget(e.target)) return

    this.updateNormalizedPointer(e.clientX, e.clientY)
    this.downClientX = e.clientX
    this.downClientY = e.clientY
    this.lastClientX = e.clientX
    this.lastClientY = e.clientY

    if (studioState.inspectedArtifact >= 0) {
      if (this.isInsideInspectViewport(e.clientX, e.clientY)) {
        this.isInspectDragging = true
        studioState.inspectDragActive = true
        studioState.pointerDown = true
      }
      return
    }

    studioState.pointerDown = true
    studioState.pointerHoldTime = 0
  }

  private readonly handlePointerUp = (e: PointerEvent): void => {
    if (this.disposed) return
    const wasDown = studioState.pointerDown
    const wasInspectDrag = this.isInspectDragging

    this.updateNormalizedPointer(e.clientX, e.clientY)

    studioState.pointerDown = false
    studioState.pointerHoldTime = 0
    studioState.inspectDragActive = false
    this.isInspectDragging = false

    if (!wasDown || wasInspectDrag || isInteractiveUiTarget(e.target)) return

    const moveDist = Math.hypot(e.clientX - this.downClientX, e.clientY - this.downClientY)
    if (moveDist > 12) return

    // Clean click / tap on the 3D stage
    if (studioState.inspectedArtifact >= 0) return

    // Check artifact click inside Movement III showcase band
    if (studioState.smoothScroll >= 0.45 && studioState.smoothScroll <= 0.8) {
      const hitIdx = this.raycastArtifact(studioState.pointerX, studioState.pointerY)
      if (hitIdx >= 0) {
        studioSound.playTick()
        this.callbacks.onSelectArtifact?.(hitIdx)
        return
      }
    }

    // Empty canvas click/tap -> physical shockwave ripple + kinetic monolith wave + sub-bass pulse
    this.raycastSculptPoint(studioState.pointerX, studioState.pointerY, this.clickHitPoint)
    triggerShockwave(this.clickHitPoint.x, this.clickHitPoint.z, 1.0)
    this.monolithRing.pulseAngle(Math.atan2(this.clickHitPoint.z, this.clickHitPoint.x), 1.0)
    studioSound.playPulse()
  }

  private readonly handlePointerCancel = (): void => {
    studioState.pointerDown = false
    studioState.pointerHoldTime = 0
    studioState.inspectDragActive = false
    this.isInspectDragging = false
  }

  private raycastArtifact(ndcX: number, ndcY: number): ArtifactIndex {
    this.ndcPointer.set(ndcX, ndcY)
    this.raycaster.setFromCamera(this.ndcPointer, this.cameraRig.camera)
    this.hitResults.length = 0
    this.raycaster.intersectObjects(this.artifacts.hitMeshes, false, this.hitResults)

    const first = this.hitResults[0]
    if (!first) return -1
    const rawIdx = first.object.userData.artifactIndex
    if (rawIdx === 0 || rawIdx === 1 || rawIdx === 2) return rawIdx
    return -1
  }

  private raycastSculptPoint(ndcX: number, ndcY: number, out: THREE.Vector3): void {
    this.ndcPointer.set(ndcX, ndcY)
    this.raycaster.setFromCamera(this.ndcPointer, this.cameraRig.camera)

    // Primary raycast against horizontal y = 2.4 sculpting plane
    const hit = this.raycaster.ray.intersectPlane(this.sculptPlane, out)
    const camDist = hit ? out.distanceTo(this.cameraRig.camera.position) : Infinity

    // Fallback to camera-facing plane through focusPoint when grazing horizon / aiming upward
    if (!hit || camDist > 22) {
      this.cameraRig.camera.getWorldDirection(this.camForward)
      this.fallbackPlane.setFromNormalAndCoplanarPoint(this.camForward, this.cameraRig.focusPoint)
      if (!this.raycaster.ray.intersectPlane(this.fallbackPlane, out)) {
        out.copy(this.cameraRig.focusPoint)
      }
    }

    // Keep sculpting coordinates safely inside the studio amphitheater above y = 0 mirror floor
    const radialSq = out.x * out.x + out.z * out.z
    if (radialSq > 144) {
      const inv = 12 / Math.sqrt(radialSq)
      out.x *= inv
      out.z *= inv
    }
    out.y = THREE.MathUtils.clamp(out.y, 0.45, 5.4)
  }

  private stepTurntableSprings(dtSec: number): void {
    const inspected = studioState.inspectedArtifact
    if (inspected !== this.prevInspected) {
      // Sync target to current rotation on entering inspection so there is zero jump
      if (isValidArtifactIndex(inspected)) {
        this.inspectTargetY[inspected] = studioState.inspectRotY[inspected]
        this.inspectTargetX[inspected] = studioState.inspectRotX[inspected]
      }
      this.prevInspected = inspected
    }

    const pitchRelax = Math.exp(-dtSec * 2.4)
    for (let i = 0; i < 3; i++) {
      if (inspected !== i) {
        this.inspectTargetX[i] = this.inspectTargetX[i]! * pitchRelax
      }

      let remaining = Math.min(Math.max(dtSec, 0), MAX_DT_SEC)
      let rotY = studioState.inspectRotY[i]!
      let velY = studioState.inspectVelY[i]!
      let rotX = studioState.inspectRotX[i]!
      let velX = studioState.inspectVelX[i]!
      const targetY = this.inspectTargetY[i]!
      const targetX = this.inspectTargetX[i]!

      while (remaining > 1e-6) {
        const h = remaining > MAX_SPRING_SUBSTEP ? MAX_SPRING_SUBSTEP : remaining
        const accY = (targetY - rotY) * INSPECT_STIFFNESS - velY * INSPECT_DAMPING
        const accX = (targetX - rotX) * INSPECT_STIFFNESS - velX * INSPECT_DAMPING
        velY += accY * h
        velX += accX * h
        rotY += velY * h
        rotX += velX * h
        remaining -= h
      }

      studioState.inspectRotY[i] = rotY
      studioState.inspectVelY[i] = velY
      studioState.inspectRotX[i] = rotX
      studioState.inspectVelX[i] = velX
    }
  }

  private resolveCursorHint(): CursorHintKey {
    if (studioState.inspectedArtifact >= 0) return 'orbit'
    if (studioState.hoveredArtifact >= 0) return 'inspect'
    if (studioState.pointerDown && studioState.attractStrength > 0.14) return 'attract'
    if (studioState.activeMovement === 3) return 'horizon'
    if (studioState.activeMovement === 2) return 'none'
    return 'sculpt'
  }

  private updateAdaptiveDpr(deltaMs: number, nowMs: number): void {
    if (this.dprReversals >= MAX_DPR_REVERSALS) return
    // Wait 2s after boot and ignore huge background-tab jumps or single software stall frames
    if (nowMs - this.bootTimestampMs < 2000 || deltaMs <= 0 || deltaMs > 120) return

    this.dprFrameCount++
    this.dprFrameAccumMs += deltaMs
    if (this.dprFrameCount < DPR_WINDOW_FRAMES) return

    const avgMs = this.dprFrameAccumMs / this.dprFrameCount
    this.dprFrameCount = 0
    this.dprFrameAccumMs = 0

    let dir = 0
    if (avgMs > 28 && this.dprFactor > 0) {
      dir = -1
    } else if (avgMs < 15 && this.dprFactor < 1) {
      dir = 1
    }
    if (dir === 0) return

    if (this.dprLastDir !== 0 && dir !== this.dprLastDir) {
      this.dprReversals++
    }
    this.dprLastDir = dir

    if (this.dprReversals < MAX_DPR_REVERSALS || dir < 0) {
      this.dprFactor = THREE.MathUtils.clamp(this.dprFactor + dir * DPR_STEP, 0, 1)
      this.resize(false)
    }
  }

  private readonly onCameraFrame = (_timeMs: number, deltaMs: number): void => {
    if (this.disposed || this.contextLost) return

    const dtSec = Math.min(Math.max(deltaMs * 0.001, 0), MAX_DT_SEC)

    // Smooth pointer coordinates exponentially
    const ptrAlpha = 1 - Math.exp(-dtSec * 12)
    studioState.smoothPointerX += (studioState.pointerX - studioState.smoothPointerX) * ptrAlpha
    studioState.smoothPointerY += (studioState.pointerY - studioState.smoothPointerY) * ptrAlpha

    // Hold-to-attract ramp in Movements I, II, IV
    if (
      studioState.pointerDown &&
      studioState.inspectedArtifact === -1 &&
      studioState.activeMovement !== 2
    ) {
      studioState.pointerHoldTime += dtSec
      const ramp = 1 - Math.exp(-dtSec * 6.5)
      studioState.attractStrength += (1 - studioState.attractStrength) * ramp
    } else {
      studioState.attractStrength *= Math.exp(-dtSec * 5.0)
      if (studioState.attractStrength < 0.0005) {
        studioState.attractStrength = 0
      }
    }

    // Step Basement turntable inspection springs
    this.stepTurntableSprings(dtSec)

    // Update orbital-around-focus camera rig
    this.cameraRig.update(
      dtSec,
      studioState.smoothScroll,
      studioState.smoothPointerX,
      studioState.smoothPointerY,
      studioState.inspectedArtifact,
      studioState.reducedMotion,
    )

    // Zero-GC raycast for GPGPU 3D sculpting + Movement III artifact hover detection
    this.raycastSculptPoint(studioState.smoothPointerX, studioState.smoothPointerY, this.mouseWorld)

    if (
      studioState.inspectedArtifact === -1 &&
      studioState.smoothScroll >= 0.45 &&
      studioState.smoothScroll <= 0.8
    ) {
      studioState.hoveredArtifact = this.raycastArtifact(studioState.pointerX, studioState.pointerY)
    } else {
      studioState.hoveredArtifact = -1
    }

    studioState.cursorHint = this.resolveCursorHint()

    // Subtle harmonic pulse on movement transitions when user opted into audio
    if (studioState.activeMovement !== this.prevMovement) {
      this.prevMovement = studioState.activeMovement
      studioSound.playPulse()
    }
  }

  private readonly onSimFrame = (timeMs: number, deltaMs: number): void => {
    if (this.disposed || this.contextLost) return

    const dtSec = Math.min(Math.max(deltaMs * 0.001, 0), MAX_DT_SEC)
    const timeSec = timeMs * 0.001
    const scroll = studioState.smoothScroll
    const mode = studioState.visualMode

    // Keep mouseWorld parked near focused artifact during inspection for serene ambient curl motion
    if (studioState.inspectedArtifact >= 0) {
      const pos = ARTIFACT_POSITIONS[studioState.inspectedArtifact]
      if (pos) {
        this.mouseWorld.set(pos[0], pos[1], pos[2])
      }
    }

    this.environment.update(this.scene, scroll, studioState.smoothPointerX, mode, timeSec)
    this.monolithRing.update(
      dtSec,
      timeSec,
      scroll,
      studioState.smoothVelocity,
      studioState.smoothPointerX,
      studioState.shockwavePulse,
      mode,
    )
    this.artifacts.update(
      dtSec,
      timeSec,
      scroll,
      studioState.focusedArtifact,
      studioState.inspectedArtifact,
      studioState.hoveredArtifact,
      studioState.inspectRotY,
      studioState.inspectRotX,
      studioState.attractStrength,
      mode,
    )
    this.spirit.step(
      this.renderer,
      dtSec,
      timeSec,
      scroll,
      this.mouseWorld,
      studioState.attractStrength,
      studioState.shockwavePulse,
      studioState.shockwaveOriginX,
      studioState.shockwaveOriginZ,
    )
    this.mirrorFloor.update(
      timeSec,
      mode,
      studioState.shockwavePulse,
      studioState.shockwaveOriginX,
      studioState.shockwaveOriginZ,
      this.cameraRig.camera.position,
    )
  }

  private readonly handleBeforeMirrorRender = (): void => {
    this.spirit.updateVisuals(
      this.cameraRig.camera,
      studioState.visualMode,
      this.currentFrameTimeSec,
      studioState.smoothScroll,
      true,
    )
  }

  private readonly handleAfterMirrorRender = (): void => {
    this.spirit.updateVisuals(
      this.cameraRig.camera,
      studioState.visualMode,
      this.currentFrameTimeSec,
      studioState.smoothScroll,
      false,
    )
  }

  private renderFrame(timeSec: number): void {
    this.currentFrameTimeSec = timeSec
    const mode = studioState.visualMode
    const scroll = studioState.smoothScroll

    // 1. Update GPGPU render visuals for main pass
    this.spirit.updateVisuals(this.cameraRig.camera, mode, timeSec, scroll, false)

    // 2. Render wet-obsidian planar mirror reflection pass (no duplicate shadow map work)
    if (this.mirrorFloor.isActive) {
      this.renderer.shadowMap.needsUpdate = false
      this.mirrorFloor.renderReflection(
        this.renderer,
        this.scene,
        this.cameraRig.camera,
        this.handleBeforeMirrorRender,
        this.handleAfterMirrorRender,
      )
    }

    // 3. Render main HDR studio scene into postPass.sceneTarget (updating shadow map once per frame)
    this.renderer.shadowMap.needsUpdate = true
    this.renderer.setRenderTarget(this.postPass.sceneTarget)
    this.renderer.clear(true, true, false)
    this.renderer.render(this.scene, this.cameraRig.camera)
    this.sceneDrawCalls = this.renderer.info.render.calls

    // 4. Execute 4-pass Kawase Bloom + ACES Filmic studio composite directly to screen
    this.postPass.render(
      this.renderer,
      timeSec,
      studioState.smoothVelocity,
      studioState.shockwavePulse,
      mode,
      studioState.reducedMotion,
    )
  }

  private readonly onRenderFrame = (timeMs: number, deltaMs: number): void => {
    if (this.disposed || this.contextLost) return

    this.updateAdaptiveDpr(deltaMs, timeMs)
    this.renderFrame(timeMs * 0.001)
    this.syncDebugSnapshot()
  }

  private syncDebugSnapshot(): void {
    const cam = this.cameraRig.camera
    const d = this.debugSnapshot

    d.drawCalls = this.sceneDrawCalls
    d.activeMovement = studioState.activeMovement
    d.focusedArtifact = studioState.focusedArtifact
    d.inspectedArtifact = studioState.inspectedArtifact
    d.particleCount = this.spirit.particleCount
    d.cameraFov = Number(cam.fov.toFixed(2))
    d.cameraX = Number(cam.position.x.toFixed(3))
    d.cameraY = Number(cam.position.y.toFixed(3))
    d.cameraZ = Number(cam.position.z.toFixed(3))
    d.canvasWidth = this.canvasWidth
    d.canvasHeight = this.canvasHeight
    d.cssWidth = this.cssWidth
    d.cssHeight = this.cssHeight
    d.dpr = Number(this.dpr.toFixed(3))
    d.scroll = Number(studioState.smoothScroll.toFixed(4))
    d.visualMode = studioState.visualMode
    d.lang = studioState.lang
    d.ready = studioState.ready
    d.gpgpuFloat = this.spirit.isFloat
    d.mirrorActive = this.mirrorFloor.isActive
    d.postFloat = this.postPass.isFloat
    d.soundEnabled = studioState.soundEnabled
    d.shockwavePulse = Number(studioState.shockwavePulse.toFixed(3))

    window.__CARBON_DEBUG__ = d
  }

  dispose(): void {
    if (this.disposed) return
    this.disposed = true

    for (let i = 0; i < this.unsubscribers.length; i++) {
      this.unsubscribers[i]!()
    }
    this.unsubscribers.length = 0

    window.removeEventListener('resize', this.handleWindowResize)
    window.removeEventListener('pointermove', this.handlePointerMove)
    window.removeEventListener('pointerdown', this.handlePointerDown)
    window.removeEventListener('pointerup', this.handlePointerUp)
    window.removeEventListener('pointercancel', this.handlePointerCancel)
    this.canvas.removeEventListener('webglcontextlost', this.handleContextLost)
    this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestored)

    if (this.resizeObserver) {
      this.resizeObserver.disconnect()
      this.resizeObserver = null
    }

    this.spirit.dispose()
    this.artifacts.dispose()
    this.monolithRing.dispose()
    this.mirrorFloor.dispose()
    this.environment.dispose()
    this.postPass.dispose()
    this.scene.clear()
    this.renderer.dispose()

    studioState.ready = false
    studioState.hoveredArtifact = -1
    studioState.pointerDown = false
    studioState.inspectDragActive = false
  }
}

import type { Lang } from '../content/copy'

export type VisualMode = 'studio' | 'noir' | 'wire'
export type MovementIndex = 0 | 1 | 2 | 3
export type ArtifactIndex = -1 | 0 | 1 | 2

export type CursorHintKey =
  | 'none'
  | 'sculpt'
  | 'attract'
  | 'orbit'
  | 'inspect'
  | 'horizon'

export interface CarbonDebugSnapshot {
  drawCalls: number
  activeMovement: MovementIndex
  focusedArtifact: ArtifactIndex
  inspectedArtifact: ArtifactIndex
  particleCount: number
  cameraFov: number
  cameraX: number
  cameraY: number
  cameraZ: number
  canvasWidth: number
  canvasHeight: number
  cssWidth: number
  cssHeight: number
  dpr: number
  scroll: number
  visualMode: VisualMode
  lang: Lang
  ready: boolean
  gpgpuFloat: boolean
  mirrorActive: boolean
  postFloat: boolean
  soundEnabled: boolean
  shockwavePulse: number
}

export interface StudioState {
  scrollProgress: number
  smoothScroll: number
  scrollVelocity: number
  smoothVelocity: number
  pointerX: number
  pointerY: number
  smoothPointerX: number
  smoothPointerY: number
  pointerClientX: number
  pointerClientY: number
  pointerDown: boolean
  pointerHoldTime: number
  activeMovement: MovementIndex
  focusedArtifact: ArtifactIndex
  inspectedArtifact: ArtifactIndex
  hoveredArtifact: ArtifactIndex
  finaleActive: boolean
  visualMode: VisualMode
  lang: Lang
  ready: boolean
  reducedMotion: boolean
  soundEnabled: boolean
  cursorHint: CursorHintKey

  // Interactive physics impulses (zero-GC mutated in place)
  shockwavePulse: number
  shockwaveOriginX: number
  shockwaveOriginZ: number
  attractStrength: number

  // Per-artifact turntable inspection spring state (Basement InspectableDragger style)
  inspectRotY: [number, number, number]
  inspectRotX: [number, number, number]
  inspectVelY: [number, number, number]
  inspectVelX: [number, number, number]
  inspectDragActive: boolean
}

export const studioState: StudioState = {
  scrollProgress: 0,
  smoothScroll: 0,
  scrollVelocity: 0,
  smoothVelocity: 0,
  pointerX: 0,
  pointerY: 0,
  smoothPointerX: 0,
  smoothPointerY: 0,
  pointerClientX: -100,
  pointerClientY: -100,
  pointerDown: false,
  pointerHoldTime: 0,
  activeMovement: 0,
  focusedArtifact: -1,
  inspectedArtifact: -1,
  hoveredArtifact: -1,
  finaleActive: false,
  visualMode: 'studio',
  lang: 'en',
  ready: false,
  reducedMotion: false,
  soundEnabled: false,
  cursorHint: 'sculpt',

  shockwavePulse: 0,
  shockwaveOriginX: 0,
  shockwaveOriginZ: 0,
  attractStrength: 0,

  inspectRotY: [0, 0, 0],
  inspectRotX: [0, 0, 0],
  inspectVelY: [0, 0, 0],
  inspectVelX: [0, 0, 0],
  inspectDragActive: false,
}

export function triggerShockwave(worldX = 0, worldZ = 0, power = 1): void {
  if (studioState.reducedMotion) return
  studioState.shockwaveOriginX = worldX
  studioState.shockwaveOriginZ = worldZ
  studioState.shockwavePulse = Math.max(studioState.shockwavePulse, Math.min(1.4, power))
}

export function resetStudioForReplay(): void {
  studioState.inspectedArtifact = -1
  studioState.hoveredArtifact = -1
  studioState.finaleActive = false
  studioState.attractStrength = 0
  studioState.inspectDragActive = false
  for (let i = 0; i < 3; i++) {
    studioState.inspectVelY[i] = 0
    studioState.inspectVelX[i] = 0
  }
}

declare global {
  interface Window {
    __CARBON_DEBUG__?: CarbonDebugSnapshot
  }
}

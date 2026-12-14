import type { Lang } from '../content/copy'

export type ChapterIndex = 0 | 1 | 2 | 3 | 4
export type WorldIndex = 0 | 1 | 2 | 3
export type ArchiveIndex = -1 | 0 | 1 | 2
export type VisualMode = 'ink' | 'manga' | 'dark'

export interface SpecimenAnchor {
  x: number
  y: number
  visible: boolean
  index: ArchiveIndex
  side: 'left' | 'right'
}

export interface CarbonDebugSnapshot {
  drawCalls: number
  activeWorld: WorldIndex
  transitionProgress: number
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
  activeAct: ChapterIndex
  visualMode: VisualMode
  lang: Lang
  ready: boolean
  fluidFloat: boolean
  postFloat: boolean
  cometsActive: number
  aimLock: boolean
  cleaveAmount: number
  domainTriggered: boolean
}

declare global {
  interface Window {
    __CARBON_DEBUG__?: CarbonDebugSnapshot
  }
}

export const worldState = {
  scrollProgress: 0,
  smoothScroll: 0,
  scrollVelocity: 0,
  smoothVelocity: 0,

  pointerX: 0,
  pointerY: 0,
  smoothPointerX: 0,
  smoothPointerY: 0,
  pointerDown: false,
  pointerHoldTime: 0,

  gravityWellActive: false,
  gravityWellX: 0,
  gravityWellY: 0,
  gravityWellZ: 8.0,
  gravityWellStrength: 0,

  activeChapter: 0 as ChapterIndex,
  activeWorld: 0 as WorldIndex,
  transitionProgress: 0,
  focusedArchive: -1 as ArchiveIndex,
  inspectedArchive: -1 as ArchiveIndex,
  finaleActive: false,
  visualMode: 'ink' as VisualMode,
  lang: 'en' as Lang,

  prismAngles: [0, 0, 0] as [number, number, number],
  prismVels: [0, 0, 0] as [number, number, number],

  specimenAnchor: {
    x: 0,
    y: 0,
    visible: false,
    index: -1 as ArchiveIndex,
    side: 'right' as 'left' | 'right',
  } as SpecimenAnchor,

  aimLock: false,
  aimStartX: 0,
  aimStartY: 0,
  aimCurrX: 0,
  aimCurrY: 0,
  aimStrength: 0,

  slashStartX: -0.78,
  slashStartY: -0.66,
  slashEndX: 0.78,
  slashEndY: 0.66,
  slashAngle: 0.7,
  slashPulse: 0,
  slashCount: 0,
  cleaveAmount: 0,
  seamPulse: 0,

  domainTriggered: false,
  domainPulse: 0,
  invertFlash: 0,
  shakeIntensity: 0,
  cometsLaunched: 0,
  reducedMotion: false,
  ready: false,
}

export function triggerImpact(strength = 0.85, invert = 0): void {
  if (worldState.reducedMotion) return
  worldState.shakeIntensity = Math.max(worldState.shakeIntensity, Math.min(1.5, strength))
  if (invert > 0) {
    worldState.invertFlash = Math.max(worldState.invertFlash, Math.min(1, invert))
  }
}

export function triggerSlash(x0: number, y0: number, x1: number, y1: number): void {
  worldState.slashStartX = x0
  worldState.slashStartY = y0
  worldState.slashEndX = x1
  worldState.slashEndY = y1
  worldState.slashAngle = Math.atan2(y1 - y0, x1 - x0)
  worldState.slashCount += 1

  if (worldState.reducedMotion) return
  worldState.slashPulse = 1.0
  worldState.cleaveAmount = Math.max(worldState.cleaveAmount, 1.0)
  triggerImpact(0.78, 0.55)
}

export function triggerDomainExpansion(): boolean {
  if (worldState.domainTriggered) return false
  worldState.domainTriggered = true
  if (!worldState.reducedMotion) {
    worldState.domainPulse = 1.0
    triggerImpact(1.35, 1.0)
  }
  return true
}

export function resetDomainForReplay(): void {
  worldState.cleaveAmount = 0
  worldState.slashPulse = 0
  worldState.seamPulse = 0.45
  worldState.aimLock = false
  worldState.aimStrength = 0
  worldState.gravityWellActive = false
  worldState.gravityWellStrength = 0
  worldState.domainTriggered = false
  worldState.domainPulse = 0
}

export type ChapterIndex = 0 | 1 | 2 | 3 | 4
export type ArchiveIndex = -1 | 0 | 1 | 2
export type VisualMode = 'ink' | 'manga' | 'dark'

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
  activeChapter: 0 as ChapterIndex,
  focusedArchive: -1 as ArchiveIndex,
  inspectedArchive: -1 as ArchiveIndex,
  finaleActive: false,
  visualMode: 'ink' as VisualMode,
  slashStartX: -0.65,
  slashStartY: -0.55,
  slashEndX: 0.65,
  slashEndY: 0.55,
  slashAngle: 0.72,
  slashPulse: 0,
  slashCount: 0,
  domainTriggered: false,
  domainPulse: 0,
  invertFlash: 0,
  shakeIntensity: 0,
  matterLaunches: 0,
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
  triggerImpact(0.75, 0.55)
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

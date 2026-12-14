export type ActIndex = 0 | 1 | 2 | 3
export type MonolithIndex = -1 | 0 | 1 | 2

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
  activeAct: 0 as ActIndex,
  focusedMonolith: -1 as MonolithIndex,
  inspectedMonolith: -1 as MonolithIndex,
  finaleActive: false,
  mangaMode: false,
  impactPulse: 0,
  reducedMotion: false,
  ready: false,
  horizonTouched: false,
}

export function triggerImpactPulse(strength = 0.85): void {
  if (worldState.reducedMotion) return
  worldState.impactPulse = Math.max(worldState.impactPulse, Math.min(1, strength))
}

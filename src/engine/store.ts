import type { AttractorId, InkMode } from '../content/copy'

export const ATTRACTOR_INDEX: Record<AttractorId, number> = {
  lorenz: 0,
  thomas: 1,
  aizawa: 2,
  gravity: 3,
}

export const INK_MODE_INDEX: Record<InkMode, number> = {
  cinema: 0,
  manga: 1,
  wire: 2,
}

export interface EngineTelemetry {
  fps: number
  drawCalls: number
  particles: number
  dpr: number
  backend: 'GPGPU-FBO' | 'GPU-ANALYTICAL'
}

/**
 * Zero-GC transient state mutated in place every frame.
 * React never subscribes to continuous frame fields here — only WebGL shaders
 * and throttled DOM textContent refs read them.
 */
export const engineState = {
  scrollProgress: 0,
  scrollVelocity: 0,
  smoothVelocity: 0,
  actIndex: 0,
  pointerX: 0,
  pointerY: 0,
  smoothPointerX: 0,
  smoothPointerY: 0,
  pointerActive: 0,
  pointerPressed: 0,
  attractorIndex: 0,
  targetAttractorIndex: 0,
  inkModeIndex: 0,
  turbulence: 0.42,
  impactPulse: 0,
  manualImpact: 0,
  reducedMotion: false,
  ready: false,
  telemetry: {
    fps: 60,
    drawCalls: 0,
    particles: 0,
    dpr: 1,
    backend: 'GPGPU-FBO',
  } as EngineTelemetry,
}

export function setAttractor(id: AttractorId): void {
  engineState.targetAttractorIndex = ATTRACTOR_INDEX[id]
  engineState.attractorIndex = ATTRACTOR_INDEX[id]
}

export function setInkMode(mode: InkMode): void {
  engineState.inkModeIndex = INK_MODE_INDEX[mode]
}

export function setTurbulence(value: number): void {
  engineState.turbulence = Math.max(0, Math.min(1, value))
}

export function triggerImpactPulse(strength = 1): void {
  engineState.manualImpact = Math.max(engineState.manualImpact, Math.min(1, strength))
}

import { studioState } from './store'

/**
 * Pure Web Audio API procedural studio synthesizer (zero external audio files, muted by default).
 * Lazily initializes AudioContext strictly on user opt-in via setEnabled(true) so browsers
 * never emit autoplay policy warnings.
 */
export class StudioSoundEngine {
  private enabled = false
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private noiseBuffer: AudioBuffer | null = null
  private lastTickTime = 0
  private lastPulseTime = 0

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx
    if (typeof window === 'undefined') return null

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return null

    try {
      const ctx = new AudioCtx()
      const master = ctx.createGain()
      master.gain.setValueAtTime(0.0, ctx.currentTime)
      master.connect(ctx.destination)

      // Pre-bake a tiny 40ms sterile impulse noise buffer for crisp filtered mechanical ticks
      const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * 0.04))
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate)
      const data = buffer.getChannelData(0)
      for (let i = 0; i < sampleCount; i++) {
        const decay = Math.exp((-i / sampleCount) * 6.5)
        data[i] = (Math.random() * 2 - 1) * decay
      }

      this.ctx = ctx
      this.masterGain = master
      this.noiseBuffer = buffer
      return ctx
    } catch {
      return null
    }
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled
    studioState.soundEnabled = enabled

    if (!enabled) {
      if (this.ctx && this.masterGain) {
        try {
          const now = this.ctx.currentTime
          this.masterGain.gain.cancelScheduledValues(now)
          this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now)
          this.masterGain.gain.linearRampToValueAtTime(0.0, now + 0.04)
        } catch {
          // Ignore AudioContext scheduling errors on backgrounded tabs
        }
      }
      return
    }

    const ctx = this.ensureContext()
    if (!ctx || !this.masterGain) return

    try {
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {
          // Safe fallback if gesture policy rejects resume
        })
      }
      const now = ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now)
      this.masterGain.gain.linearRampToValueAtTime(0.55, now + 0.04)
      this.playTick()
    } catch {
      // Safe fallback
    }
  }

  /**
   * Crisp 35ms filtered mechanical tick for button hovers, mode switches, and artifact taps.
   */
  playTick(): void {
    if (!this.enabled) return
    const ctx = this.ctx
    const master = this.masterGain
    if (!ctx || !master || ctx.state !== 'running') return

    const nowMs = performance.now()
    if (nowMs - this.lastTickTime < 32) return
    this.lastTickTime = nowMs

    try {
      const t = ctx.currentTime

      // 1. High-Q bandpass filtered transient click
      if (this.noiseBuffer) {
        const src = ctx.createBufferSource()
        src.buffer = this.noiseBuffer

        const filter = ctx.createBiquadFilter()
        filter.type = 'bandpass'
        filter.frequency.setValueAtTime(2450, t)
        filter.Q.setValueAtTime(3.2, t)

        const gain = ctx.createGain()
        gain.gain.setValueAtTime(0.0001, t)
        gain.gain.linearRampToValueAtTime(0.14, t + 0.003)
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.035)

        src.connect(filter)
        filter.connect(gain)
        gain.connect(master)

        src.start(t)
        src.stop(t + 0.04)
      }

      // 2. Micro metallic sine transient (1480Hz -> 620Hz over 28ms)
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(1480, t)
      osc.frequency.exponentialRampToValueAtTime(620, t + 0.028)

      const oscGain = ctx.createGain()
      oscGain.gain.setValueAtTime(0.0001, t)
      oscGain.gain.linearRampToValueAtTime(0.075, t + 0.002)
      oscGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.035)

      osc.connect(oscGain)
      oscGain.connect(master)
      osc.start(t)
      osc.stop(t + 0.038)
    } catch {
      // Non-fatal
    }
  }

  /**
   * Warm sub-bass 68Hz -> 44Hz harmonic swell for click shockwaves and chapter transitions.
   */
  playPulse(): void {
    if (!this.enabled) return
    const ctx = this.ctx
    const master = this.masterGain
    if (!ctx || !master || ctx.state !== 'running') return

    const nowMs = performance.now()
    if (nowMs - this.lastPulseTime < 110) return
    this.lastPulseTime = nowMs

    try {
      const t = ctx.currentTime

      // Fundamental warm sub-bass sweep (68Hz -> 44Hz)
      const subOsc = ctx.createOscillator()
      subOsc.type = 'sine'
      subOsc.frequency.setValueAtTime(68, t)
      subOsc.frequency.exponentialRampToValueAtTime(44, t + 0.48)

      const subGain = ctx.createGain()
      subGain.gain.setValueAtTime(0.0001, t)
      subGain.gain.linearRampToValueAtTime(0.24, t + 0.028)
      subGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.56)

      subOsc.connect(subGain)
      subGain.connect(master)
      subOsc.start(t)
      subOsc.stop(t + 0.6)

      // Gentle 2nd-harmonic overtone (136Hz -> 88Hz, low-passed) so laptop speakers feel the swell
      const overtone = ctx.createOscillator()
      overtone.type = 'triangle'
      overtone.frequency.setValueAtTime(136, t)
      overtone.frequency.exponentialRampToValueAtTime(88, t + 0.42)

      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.setValueAtTime(260, t)

      const overGain = ctx.createGain()
      overGain.gain.setValueAtTime(0.0001, t)
      overGain.gain.linearRampToValueAtTime(0.048, t + 0.024)
      overGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.44)

      overtone.connect(lp)
      lp.connect(overGain)
      overGain.connect(master)
      overtone.start(t)
      overtone.stop(t + 0.48)
    } catch {
      // Non-fatal
    }
  }

  dispose(): void {
    this.enabled = false
    studioState.soundEnabled = false
    if (this.ctx) {
      try {
        void this.ctx.close().catch(() => {
          // Ignore close errors
        })
      } catch {
        // Ignore
      }
      this.ctx = null
    }
    this.masterGain = null
    this.noiseBuffer = null
  }
}

export const studioSound = new StudioSoundEngine()

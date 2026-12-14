import Lenis from 'lenis'
import { triggerDomainExpansion, triggerSlash, worldState } from './store'
import type { ArchiveIndex, ChapterIndex } from './store'
import { ORDER, onFrame } from './ticker'

export interface ScrollCallbacks {
  onChapterChange?: (chapter: ChapterIndex) => void
  onFocusArchive?: (archive: ArchiveIndex) => void
  onDomainChange?: (expanded: boolean) => void
  onFinaleChange?: (active: boolean) => void
}

export interface ScrollController {
  readonly lenis: Lenis
  scrollToProgress: (progress: number) => void
  setPaused: (paused: boolean) => void
  destroy: () => void
}

const ACT_BOUNDARIES = [0.22, 0.44, 0.74, 0.92] as const

function resolveChapter(p: number): ChapterIndex {
  if (p < 0.22) return 0
  if (p < 0.44) return 1
  if (p < 0.74) return 2
  if (p < 0.92) return 3
  return 4
}

function resolveArchiveFocus(p: number): ArchiveIndex {
  if (p >= 0.44 && p < 0.54) return 0
  if (p >= 0.54 && p < 0.64) return 1
  if (p >= 0.64 && p < 0.74) return 2
  return -1
}

export function createScrollController(callbacks: ScrollCallbacks = {}): ScrollController {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual'
  }
  window.scrollTo(0, 0)

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  worldState.reducedMotion = reducedMotion

  const lenis = new Lenis({
    autoRaf: false,
    lerp: reducedMotion ? 1 : 0.085,
    smoothWheel: !reducedMotion,
    touchMultiplier: 1.3,
  })

  let lastProgress = 0
  let lastChapter: ChapterIndex = 0
  let lastFocus: ArchiveIndex = -1
  let lastDomain = false
  let lastFinale = false
  let slashCooldown = 0
  let paused = false
  const rootStyle = document.documentElement.style

  lenis.on('scroll', (instance: Lenis) => {
    const limit = Math.max(instance.limit, 1)
    const p = Math.max(0, Math.min(1, instance.scroll / limit))
    worldState.scrollProgress = p
    worldState.scrollVelocity = instance.velocity
  })

  const offScroll = onFrame((timeMs, deltaMs) => {
    if (!paused) {
      lenis.raf(timeMs)
    }

    const dtSec = Math.min(deltaMs * 0.001, 0.05)
    const damp = reducedMotion ? 1 : 1 - Math.pow(1 - 0.14, dtSec * 60)
    const prevSmooth = worldState.smoothScroll
    worldState.smoothScroll += (worldState.scrollProgress - worldState.smoothScroll) * damp

    const normVel = Math.min(Math.abs(worldState.scrollVelocity) / 40, 1.6)
    worldState.smoothVelocity +=
      (normVel - worldState.smoothVelocity) * (1 - Math.pow(1 - 0.12, dtSec * 60))

    if (slashCooldown > 0) {
      slashCooldown = Math.max(0, slashCooldown - dtSec)
    }

    // Crossing Act I -> II fracture boundary triggers Katana Vorticity Cleave
    if (
      prevSmooth < 0.185 &&
      worldState.smoothScroll >= 0.185 &&
      !reducedMotion &&
      slashCooldown <= 0 &&
      Math.abs(worldState.scrollVelocity) > 1.8 &&
      Math.abs(worldState.smoothScroll - lastProgress) > 0.0002
    ) {
      triggerSlash(-0.78, -0.66, 0.78, 0.66)
      slashCooldown = 0.85
    }

    // Pulse Bayer dither & fluid ink-bleed seam across act transitions
    for (let i = 0; i < ACT_BOUNDARIES.length; i++) {
      const b = ACT_BOUNDARIES[i]!
      if ((prevSmooth < b && worldState.smoothScroll >= b) || (prevSmooth > b && worldState.smoothScroll <= b)) {
        if (!reducedMotion) {
          worldState.seamPulse = Math.max(worldState.seamPulse, 0.92)
        }
      }
    }

    // Entering Act IV singularity triggers Domain Expansion automatically past 0.80
    if (worldState.ready && worldState.smoothScroll >= 0.80 && !worldState.domainTriggered) {
      const fired = triggerDomainExpansion()
      if (fired) {
        lastDomain = true
        callbacks.onDomainChange?.(true)
      }
    } else if (worldState.domainTriggered !== lastDomain) {
      lastDomain = worldState.domainTriggered
      callbacks.onDomainChange?.(lastDomain)
    }

    lastProgress = worldState.smoothScroll

    // Exponential damping for pulses & Act III prism turntable inertia exp(-lambda * dt)
    worldState.slashPulse = worldState.slashPulse > 0.001 ? worldState.slashPulse * Math.exp(-dtSec * 6.5) : 0
    worldState.domainPulse = worldState.domainPulse > 0.001 ? worldState.domainPulse * Math.exp(-dtSec * 3.4) : 0
    worldState.invertFlash = worldState.invertFlash > 0.001 ? worldState.invertFlash * Math.exp(-dtSec * 14.0) : 0
    worldState.shakeIntensity = worldState.shakeIntensity > 0.001 ? worldState.shakeIntensity * Math.exp(-dtSec * 9.5) : 0
    worldState.seamPulse = worldState.seamPulse > 0.001 ? worldState.seamPulse * Math.exp(-dtSec * 4.5) : 0

    // Cleave settles naturally when user scrolls back into Act I cover, stays open past 0.20
    if (worldState.smoothScroll < 0.14 && worldState.slashPulse < 0.05) {
      worldState.cleaveAmount *= Math.exp(-dtSec * 2.2)
    } else if (worldState.smoothScroll >= 0.19) {
      const targetCleave = Math.min(1.0, (worldState.smoothScroll - 0.16) / 0.07)
      worldState.cleaveAmount = Math.max(worldState.cleaveAmount, targetCleave)
    }

    // Prism turntable angular velocity integration + exp(-lambda * dt) decay
    const velDecay = Math.exp(-2.8 * dtSec)
    for (let i = 0; i < 3; i++) {
      worldState.prismAngles[i]! += worldState.prismVels[i]! * dtSec
      worldState.prismVels[i]! *= velDecay
      if (Math.abs(worldState.prismVels[i]!) < 0.0005) {
        worldState.prismVels[i] = 0
      }
    }

    const chapter = resolveChapter(worldState.smoothScroll)
    if (chapter !== lastChapter) {
      lastChapter = chapter
      worldState.activeChapter = chapter
      callbacks.onChapterChange?.(chapter)
    }

    const focus = resolveArchiveFocus(worldState.smoothScroll)
    if (focus !== lastFocus) {
      lastFocus = focus
      worldState.focusedArchive = focus
      callbacks.onFocusArchive?.(focus)
    }

    const finale = worldState.smoothScroll >= 0.92
    if (finale !== lastFinale) {
      lastFinale = finale
      worldState.finaleActive = finale
      callbacks.onFinaleChange?.(finale)
    }
  }, ORDER.SCROLL)

  const offUi = onFrame(() => {
    rootStyle.setProperty('--scroll-progress', worldState.smoothScroll.toFixed(4))
  }, ORDER.UI)

  return {
    lenis,
    scrollToProgress(progress: number) {
      const clamped = Math.max(0, Math.min(1, progress))
      const limit = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
      lenis.scrollTo(clamped * limit, {
        duration: reducedMotion ? 0 : 1.25,
        easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      })
    },
    setPaused(nextPaused: boolean) {
      paused = nextPaused
      if (nextPaused) {
        lenis.stop()
      } else {
        lenis.start()
      }
    },
    destroy() {
      offScroll()
      offUi()
      lenis.destroy()
    },
  }
}

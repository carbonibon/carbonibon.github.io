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

function resolveChapter(p: number): ChapterIndex {
  if (p < 0.18) return 0
  if (p < 0.42) return 1
  if (p < 0.72) return 2
  if (p < 0.91) return 3
  return 4
}

function resolveArchiveFocus(p: number): ArchiveIndex {
  if (p >= 0.43 && p < 0.52) return 0
  if (p >= 0.52 && p < 0.62) return 1
  if (p >= 0.62 && p < 0.72) return 2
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
    lerp: reducedMotion ? 1 : 0.08,
    smoothWheel: !reducedMotion,
    touchMultiplier: 1.35,
  })

  let lastProgress = 0
  let lastChapter: ChapterIndex = 0
  let lastFocus: ArchiveIndex = -1
  let lastDomain = false
  let lastFinale = false
  let slashCooldown = 0
  const rootStyle = document.documentElement.style

  lenis.on('scroll', (instance: Lenis) => {
    const limit = Math.max(instance.limit, 1)
    const p = Math.max(0, Math.min(1, instance.scroll / limit))
    worldState.scrollProgress = p
    worldState.scrollVelocity = instance.velocity
  })

  const offScroll = onFrame((timeMs, deltaMs) => {
    lenis.raf(timeMs)

    const dtSec = deltaMs * 0.001
    const damp = reducedMotion ? 1 : 1 - Math.pow(1 - 0.14, dtSec * 60)
    const prevSmooth = worldState.smoothScroll
    worldState.smoothScroll += (worldState.scrollProgress - worldState.smoothScroll) * damp

    const normVel = Math.min(Math.abs(worldState.scrollVelocity) / 40, 1.6)
    worldState.smoothVelocity +=
      (normVel - worldState.smoothVelocity) * (1 - Math.pow(1 - 0.12, dtSec * 60))

    if (slashCooldown > 0) {
      slashCooldown = Math.max(0, slashCooldown - dtSec)
    }

    // Crossing the cover fracture edge downward launches a clean katana cut
    if (
      prevSmooth < 0.15 &&
      worldState.smoothScroll >= 0.15 &&
      !reducedMotion &&
      slashCooldown <= 0 &&
      Math.abs(worldState.scrollVelocity) > 2.2 &&
      Math.abs(worldState.smoothScroll - lastProgress) > 0.0002
    ) {
      triggerSlash(-0.78, -0.68, 0.78, 0.68)
      slashCooldown = 0.85
    }

    // Entering the Domain singularity zone past 0.79 automatically shatters the Mudra plate
    if (worldState.ready && worldState.smoothScroll >= 0.79 && !worldState.domainTriggered) {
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

    if (worldState.slashPulse > 0.001) {
      worldState.slashPulse *= Math.exp(-dtSec * 6.5)
    } else {
      worldState.slashPulse = 0
    }

    if (worldState.domainPulse > 0.001) {
      worldState.domainPulse *= Math.exp(-dtSec * 3.4)
    } else {
      worldState.domainPulse = 0
    }

    if (worldState.invertFlash > 0.001) {
      worldState.invertFlash *= Math.exp(-dtSec * 14.0)
    } else {
      worldState.invertFlash = 0
    }

    if (worldState.shakeIntensity > 0.001) {
      worldState.shakeIntensity *= Math.exp(-dtSec * 9.5)
    } else {
      worldState.shakeIntensity = 0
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

    const finale = worldState.smoothScroll >= 0.91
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
    setPaused(paused: boolean) {
      if (paused) {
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

import Lenis from 'lenis'
import { studioState } from './store'
import type { ArtifactIndex, MovementIndex } from './store'
import { ORDER, onFrame } from './ticker'

export interface ScrollCallbacks {
  onMovementChange?: (movement: MovementIndex) => void
  onFocusArtifact?: (artifact: ArtifactIndex) => void
  onFinaleChange?: (active: boolean) => void
}

export interface ScrollController {
  readonly lenis: Lenis
  scrollToProgress: (progress: number, lerpOverride?: number) => void
  setPaused: (paused: boolean) => void
  destroy: () => void
}

function resolveMovement(p: number): MovementIndex {
  if (p < 0.24) return 0
  if (p < 0.48) return 1
  if (p < 0.78) return 2
  return 3
}

function resolveFocusedArtifact(p: number): ArtifactIndex {
  if (p >= 0.48 && p < 0.585) return 0
  if (p >= 0.585 && p < 0.69) return 1
  if (p >= 0.69 && p < 0.79) return 2
  return -1
}

export function createScrollController(callbacks: ScrollCallbacks = {}): ScrollController {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual'
  }
  window.scrollTo(0, 0)

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  studioState.reducedMotion = reducedMotion

  const lenis = new Lenis({
    autoRaf: false,
    lerp: reducedMotion ? 1 : 0.09,
    smoothWheel: !reducedMotion,
    touchMultiplier: 1.25,
  })

  let lastMovement: MovementIndex = 0
  let lastFocus: ArtifactIndex = -1
  let lastFinale = false
  let paused = false
  const rootStyle = document.documentElement.style

  studioState.scrollProgress = 0
  studioState.smoothScroll = 0
  studioState.scrollVelocity = 0
  studioState.smoothVelocity = 0
  studioState.activeMovement = 0
  studioState.focusedArtifact = -1
  studioState.finaleActive = false

  lenis.on('scroll', (instance: Lenis) => {
    const limit = Math.max(instance.limit, 1)
    const p = Math.max(0, Math.min(1, instance.scroll / limit))
    studioState.scrollProgress = p
    studioState.scrollVelocity = instance.velocity
  })

  const offScroll = onFrame((timeMs, deltaMs) => {
    if (!paused) {
      lenis.raf(timeMs)
    }

    const dtSec = Math.min(Math.max(deltaMs * 0.001, 0), 0.05)
    const damp = reducedMotion ? 1 : 1 - Math.pow(1 - 0.16, dtSec * 60)
    studioState.smoothScroll += (studioState.scrollProgress - studioState.smoothScroll) * damp

    if (Math.abs(studioState.scrollProgress - studioState.smoothScroll) < 0.00005) {
      studioState.smoothScroll = studioState.scrollProgress
    }

    const normVel = Math.min(Math.abs(studioState.scrollVelocity) / 38, 1.6)
    const velDamp = reducedMotion ? 1 : 1 - Math.pow(1 - 0.12, dtSec * 60)
    studioState.smoothVelocity += (normVel - studioState.smoothVelocity) * velDamp

    studioState.shockwavePulse =
      studioState.shockwavePulse > 0.001
        ? studioState.shockwavePulse * Math.exp(-dtSec * 2.8)
        : 0

    const smooth = studioState.smoothScroll

    const movement = resolveMovement(smooth)
    if (movement !== lastMovement) {
      lastMovement = movement
      studioState.activeMovement = movement
      callbacks.onMovementChange?.(movement)
    }

    const focus = resolveFocusedArtifact(smooth)
    if (focus !== lastFocus) {
      lastFocus = focus
      studioState.focusedArtifact = focus
      callbacks.onFocusArtifact?.(focus)
    }

    const finale = smooth >= 0.92
    if (finale !== lastFinale) {
      lastFinale = finale
      studioState.finaleActive = finale
      callbacks.onFinaleChange?.(finale)
    }
  }, ORDER.SCROLL)

  const offUi = onFrame(() => {
    rootStyle.setProperty('--scroll-progress', studioState.smoothScroll.toFixed(4))
  }, ORDER.UI)

  return {
    lenis,
    scrollToProgress(progress: number, lerpOverride?: number) {
      const clamped = Math.max(0, Math.min(1, progress))
      const limit = Math.max(
        lenis.limit,
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      if (lerpOverride !== undefined) {
        lenis.scrollTo(clamped * limit, {
          lerp: reducedMotion ? 1 : lerpOverride,
        })
        return
      }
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

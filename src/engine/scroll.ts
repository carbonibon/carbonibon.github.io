import Lenis from 'lenis'
import { worldState } from './store'
import type { ActIndex, MonolithIndex } from './store'
import { ORDER, onFrame } from './ticker'

export interface ScrollCallbacks {
  onActChange?: (act: ActIndex) => void
  onFocusMonolith?: (monolith: MonolithIndex) => void
  onFinaleChange?: (active: boolean) => void
}

export interface ScrollController {
  readonly lenis: Lenis
  scrollToProgress: (progress: number) => void
  setPaused: (paused: boolean) => void
  destroy: () => void
}

function resolveAct(p: number): ActIndex {
  if (p < 0.27) return 0
  if (p < 0.48) return 1
  if (p < 0.80) return 2
  return 3
}

function resolveMonolithFocus(p: number): MonolithIndex {
  if (p >= 0.49 && p < 0.59) return 0
  if (p >= 0.59 && p < 0.69) return 1
  if (p >= 0.69 && p < 0.80) return 2
  return -1
}

export function createScrollController(callbacks: ScrollCallbacks = {}): ScrollController {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  worldState.reducedMotion = reducedMotion

  const lenis = new Lenis({
    autoRaf: false,
    lerp: reducedMotion ? 1 : 0.075,
    smoothWheel: !reducedMotion,
    touchMultiplier: 1.35,
  })

  let lastProgress = 0
  let lastAct: ActIndex = 0
  let lastFocus: MonolithIndex = -1
  let lastFinale = false
  let portalCutCooldown = 0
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

    const normVel = Math.min(Math.abs(worldState.scrollVelocity) / 42, 1.5)
    worldState.smoothVelocity +=
      (normVel - worldState.smoothVelocity) * (1 - Math.pow(1 - 0.12, dtSec * 60))

    if (portalCutCooldown > 0) {
      portalCutCooldown = Math.max(0, portalCutCooldown - dtSec)
    }

    const crossedPortal =
      (prevSmooth < 0.36 && worldState.smoothScroll >= 0.36) ||
      (prevSmooth > 0.36 && worldState.smoothScroll <= 0.36)
    if (
      crossedPortal &&
      !reducedMotion &&
      portalCutCooldown <= 0 &&
      Math.abs(worldState.scrollVelocity) > 4.5 &&
      Math.abs(worldState.smoothScroll - lastProgress) > 0.0002
    ) {
      worldState.impactPulse = Math.max(worldState.impactPulse, 0.85)
      portalCutCooldown = 0.75
    }
    lastProgress = worldState.smoothScroll

    if (worldState.impactPulse > 0.001) {
      worldState.impactPulse *= Math.exp(-dtSec * 11.0)
    } else {
      worldState.impactPulse = 0
    }

    const act = resolveAct(worldState.smoothScroll)
    if (act !== lastAct) {
      lastAct = act
      worldState.activeAct = act
      callbacks.onActChange?.(act)
    }

    const focus = resolveMonolithFocus(worldState.smoothScroll)
    if (focus !== lastFocus) {
      lastFocus = focus
      worldState.focusedMonolith = focus
      callbacks.onFocusMonolith?.(focus)
    }

    const finale = worldState.smoothScroll >= 0.935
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
        duration: reducedMotion ? 0 : 1.35,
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

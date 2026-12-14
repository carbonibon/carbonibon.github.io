import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { engineState } from './store'
import { ORDER, onFrame } from './ticker'

gsap.registerPlugin(ScrollTrigger)

export interface ScrollController {
  readonly lenis: Lenis
  scrollTo: (target: string | number) => void
  destroy: () => void
}

/**
 * Connects Lenis smooth scrolling + GSAP ScrollTrigger strictly onto the
 * unified Tempus RAF loop and pipes normalized scroll velocity into engineState
 * and root CSS custom properties with zero React re-renders.
 */
export function createScrollController(onActChange?: (actIndex: number) => void): ScrollController {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  engineState.reducedMotion = reducedMotion

  const lenis = new Lenis({
    autoRaf: false,
    lerp: reducedMotion ? 1 : 0.085,
    smoothWheel: !reducedMotion,
    touchMultiplier: 1.4,
  })

  // Disable GSAP's internal RAF so Tempus owns 100% of frame timing.
  gsap.ticker.sleep()

  let lastAct = 0
  const rootStyle = document.documentElement.style

  lenis.on('scroll', (instance: Lenis) => {
    ScrollTrigger.update()
    const limit = Math.max(instance.limit, 1)
    const progress = Math.max(0, Math.min(1, instance.scroll / limit))
    engineState.scrollProgress = progress
    engineState.scrollVelocity = instance.velocity

    // Five balanced narrative acts
    const act =
      progress < 0.18 ? 0 : progress < 0.37 ? 1 : progress < 0.65 ? 2 : progress < 0.87 ? 3 : 4
    engineState.actIndex = act
    if (act !== lastAct) {
      lastAct = act
      // Subtle impact cut pulse on chapter transitions (muted under reduced-motion)
      if (!engineState.reducedMotion && Math.abs(instance.velocity) > 6) {
        engineState.manualImpact = Math.max(engineState.manualImpact, 0.72)
      }
      onActChange?.(act)
    }
  })

  const offScroll = onFrame((timeMs, deltaMs) => {
    lenis.raf(timeMs)

    const dtSec = deltaMs * 0.001
    // Smooth velocity decay & impact pulse damping
    const normVel = Math.min(Math.abs(engineState.scrollVelocity) / 48, 1.5)
    engineState.smoothVelocity += (normVel - engineState.smoothVelocity) * Math.min(1, dtSec * 8)

    if (engineState.manualImpact > 0.001) {
      engineState.manualImpact *= Math.exp(-dtSec * 9.5)
    } else {
      engineState.manualImpact = 0
    }

    const velImpact = engineState.reducedMotion ? 0 : Math.max(0, engineState.smoothVelocity - 0.58) * 0.9
    engineState.impactPulse = Math.min(1, Math.max(velImpact, engineState.manualImpact))

    rootStyle.setProperty('--scroll-progress', engineState.scrollProgress.toFixed(4))
    rootStyle.setProperty('--scroll-vel', engineState.smoothVelocity.toFixed(3))
    rootStyle.setProperty('--impact', engineState.impactPulse.toFixed(3))
  }, ORDER.SCROLL)

  const offTimeline = onFrame((timeMs) => {
    gsap.updateRoot(timeMs * 0.001)
  }, ORDER.TIMELINE)

  const onResize = () => {
    ScrollTrigger.refresh()
  }
  window.addEventListener('resize', onResize, { passive: true })

  return {
    lenis,
    scrollTo(target: string | number) {
      lenis.scrollTo(target, {
        duration: reducedMotion ? 0 : 1.15,
        easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      })
    },
    destroy() {
      window.removeEventListener('resize', onResize)
      offScroll()
      offTimeline()
      lenis.destroy()
      ScrollTrigger.killAll()
    },
  }
}

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCallback, useEffect, useRef, useState } from 'react'
import { CarbonCanvas } from './components/CarbonCanvas'
import { HudChrome } from './components/HudChrome'
import { Preloader } from './components/Preloader'
import { COPY } from './content/copy'
import type { AttractorId, InkMode, Lang } from './content/copy'
import { createScrollController } from './engine/scroll'
import type { ScrollController } from './engine/scroll'
import { engineState, setAttractor, setInkMode, setTurbulence } from './engine/store'
import { FieldLabAct } from './sections/FieldLabAct'
import { HeroAct } from './sections/HeroAct'
import { SignalAct } from './sections/SignalAct'
import { ThesisAct } from './sections/ThesisAct'
import { WorksAct } from './sections/WorksAct'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [ready, setReady] = useState(false)
  const [activeAct, setActiveAct] = useState(0)
  const [attractor, setAttractorState] = useState<AttractorId>('lorenz')
  const [inkMode, setInkModeState] = useState<InkMode>('cinema')
  const [turbulence, setTurbulenceState] = useState(0.42)

  const scrollRef = useRef<ScrollController | null>(null)
  const copy = COPY[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = COPY[lang].meta.title
  }, [lang])

  useEffect(() => {
    const controller = createScrollController((actIdx) => {
      setActiveAct(actIdx)
    })
    scrollRef.current = controller

    // Crisp dark-edit GSAP ScrollTrigger choreography (skipped automatically under reduced-motion)
    const ctx = gsap.context(() => {
      if (engineState.reducedMotion) return
      const blocks = gsap.utils.toArray<HTMLElement>(
        '.thesis__copy, .pillar, .works__header, .work-card, .reveal-block, .signal__card',
      )
      for (const el of blocks) {
        gsap.fromTo(
          el,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            ease: 'power4.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        )
      }
    })

    return () => {
      ctx.revert()
      controller.destroy()
      scrollRef.current = null
    }
  }, [])

  const handleReady = useCallback(() => {
    setReady(true)
  }, [])

  const handleNavigate = useCallback((target: string | number) => {
    scrollRef.current?.scrollTo(target)
  }, [])

  const handleChangeAttractor = useCallback((id: AttractorId) => {
    setAttractorState(id)
    setAttractor(id)
  }, [])

  const handleChangeInkMode = useCallback((mode: InkMode) => {
    setInkModeState(mode)
    setInkMode(mode)
  }, [])

  const handleChangeTurbulence = useCallback((val: number) => {
    setTurbulenceState(val)
    setTurbulence(val)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy.meta.skipToContent}
      </a>

      <CarbonCanvas onReady={handleReady} />
      <Preloader ready={ready} copy={copy.preloader} />

      <HudChrome
        lang={lang}
        copy={copy}
        activeAct={activeAct}
        onChangeLang={setLang}
        onNavigate={handleNavigate}
      />

      <main id="main-content" className="monograph">
        <HeroAct copy={copy.hero} />
        <ThesisAct copy={copy.thesis} />
        <WorksAct copy={copy.works} onSelectAttractor={handleChangeAttractor} />
        <FieldLabAct
          copy={copy.lab}
          attractor={attractor}
          inkMode={inkMode}
          turbulence={turbulence}
          onChangeAttractor={handleChangeAttractor}
          onChangeInkMode={handleChangeInkMode}
          onChangeTurbulence={handleChangeTurbulence}
        />
        <SignalAct copy={copy.signal} />
      </main>
    </>
  )
}

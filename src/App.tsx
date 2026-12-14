import { useCallback, useEffect, useRef, useState } from 'react'
import { ActOverlays } from './components/ActOverlays'
import { CinemaChrome } from './components/CinemaChrome'
import { CinemaStage } from './components/CinemaStage'
import { MonolithDossier } from './components/MonolithDossier'
import { Preloader } from './components/Preloader'
import { COPY } from './content/copy'
import type { Lang } from './content/copy'
import { createScrollController } from './engine/scroll'
import type { ScrollController } from './engine/scroll'
import { worldState } from './engine/store'
import type { ActIndex, MonolithIndex } from './engine/store'

export function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [ready, setReady] = useState(false)
  const [mangaMode, setMangaMode] = useState(false)
  const [activeAct, setActiveAct] = useState<ActIndex>(0)
  const [focusedMonolith, setFocusedMonolith] = useState<MonolithIndex>(-1)
  const [inspectedMonolith, setInspectedMonolith] = useState<MonolithIndex>(-1)
  const [finaleActive, setFinaleActive] = useState(false)
  const [horizonTouched, setHorizonTouched] = useState(false)

  const scrollRef = useRef<ScrollController | null>(null)
  const copy = COPY[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = COPY[lang].title
  }, [lang])

  useEffect(() => {
    const controller = createScrollController({
      onActChange: (act) => setActiveAct(act),
      onFocusMonolith: (idx) => setFocusedMonolith(idx),
      onFinaleChange: (active) => setFinaleActive(active),
    })
    scrollRef.current = controller
    return () => {
      controller.destroy()
      scrollRef.current = null
    }
  }, [])

  useEffect(() => {
    scrollRef.current?.setPaused(inspectedMonolith >= 0)
  }, [inspectedMonolith])

  const handleReady = useCallback(() => {
    setReady(true)
  }, [])

  const handleToggleManga = useCallback((manga: boolean) => {
    worldState.mangaMode = manga
    setMangaMode(manga)
  }, [])

  const handleSelectMonolith = useCallback((idx: MonolithIndex) => {
    worldState.inspectedMonolith = idx
    setInspectedMonolith(idx)
  }, [])

  const handleCloseDossier = useCallback(() => {
    worldState.inspectedMonolith = -1
    setInspectedMonolith(-1)
  }, [])

  const handleHorizonInteract = useCallback(() => {
    setHorizonTouched(true)
  }, [])

  const handleResetScroll = useCallback(() => {
    worldState.inspectedMonolith = -1
    setInspectedMonolith(-1)
    scrollRef.current?.scrollToProgress(0)
  }, [])

  const inspectedSpec =
    inspectedMonolith === 0 || inspectedMonolith === 1 || inspectedMonolith === 2
      ? copy.act3.monoliths[inspectedMonolith]
      : null

  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy.skip}
      </a>

      <CinemaStage
        onReady={handleReady}
        onSelectMonolith={handleSelectMonolith}
        onHorizonInteract={handleHorizonInteract}
      />

      <Preloader ready={ready} copy={copy.preloader} />

      <CinemaChrome
        lang={lang}
        mangaMode={mangaMode}
        copy={copy.chrome}
        onChangeLang={setLang}
        onToggleManga={handleToggleManga}
        onResetScroll={handleResetScroll}
      />

      <ActOverlays
        copy={copy}
        activeAct={activeAct}
        focusedMonolith={focusedMonolith}
        inspectedMonolith={inspectedMonolith}
        finaleActive={finaleActive}
        horizonTouched={horizonTouched}
        onInspectMonolith={(idx) => handleSelectMonolith(idx)}
        onReturnTop={handleResetScroll}
      />

      <MonolithDossier
        spec={inspectedSpec}
        copy={copy.act3}
        onClose={handleCloseDossier}
      />

      {/* 780vh invisible scroll rail that drives the 120-unit cinema camera spline */}
      <div className="scroll-track" aria-hidden="true" />
    </>
  )
}

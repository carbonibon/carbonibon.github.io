import { useCallback, useEffect, useRef, useState } from 'react'
import { ArchiveDossier } from './components/ArchiveDossier'
import { ChapterOverlays } from './components/ChapterOverlays'
import { MangaChrome } from './components/MangaChrome'
import { MangaStage } from './components/MangaStage'
import { Preloader } from './components/Preloader'
import { COPY } from './content/copy'
import type { Lang } from './content/copy'
import { createScrollController } from './engine/scroll'
import type { ScrollController } from './engine/scroll'
import { triggerDomainExpansion, worldState } from './engine/store'
import type { ArchiveIndex, ChapterIndex, VisualMode } from './engine/store'

export function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [loadProgress, setLoadProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const [visualMode, setVisualMode] = useState<VisualMode>('ink')
  const [activeChapter, setActiveChapter] = useState<ChapterIndex>(0)
  const [focusedArchive, setFocusedArchive] = useState<ArchiveIndex>(-1)
  const [inspectedArchive, setInspectedArchive] = useState<ArchiveIndex>(-1)
  const [domainExpanded, setDomainExpanded] = useState(false)
  const [finaleActive, setFinaleActive] = useState(false)
  const [matterLaunched, setMatterLaunched] = useState(false)

  const scrollRef = useRef<ScrollController | null>(null)
  const copy = COPY[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = COPY[lang].title
  }, [lang])

  useEffect(() => {
    const controller = createScrollController({
      onChapterChange: (chapter) => setActiveChapter(chapter),
      onFocusArchive: (idx) => setFocusedArchive(idx),
      onDomainChange: (expanded) => setDomainExpanded(expanded),
      onFinaleChange: (active) => setFinaleActive(active),
    })
    scrollRef.current = controller
    return () => {
      controller.destroy()
      scrollRef.current = null
    }
  }, [])

  useEffect(() => {
    scrollRef.current?.setPaused(inspectedArchive >= 0)
  }, [inspectedArchive])

  const handleLoadProgress = useCallback((p: number) => {
    setLoadProgress(p)
  }, [])

  const handleReady = useCallback(() => {
    setReady(true)
  }, [])

  const handleChangeMode = useCallback((mode: VisualMode) => {
    worldState.visualMode = mode
    setVisualMode(mode)
  }, [])

  const handleSelectArchive = useCallback((idx: ArchiveIndex) => {
    worldState.inspectedArchive = idx
    setInspectedArchive(idx)
  }, [])

  const handleCloseDossier = useCallback(() => {
    worldState.inspectedArchive = -1
    setInspectedArchive(-1)
  }, [])

  const handleExpandDomain = useCallback(() => {
    triggerDomainExpansion()
    setDomainExpanded(true)
    if (worldState.scrollProgress < 0.82) {
      scrollRef.current?.scrollToProgress(0.85)
    }
  }, [])

  const handleJumpChapter = useCallback((progress: number) => {
    worldState.inspectedArchive = -1
    setInspectedArchive(-1)
    scrollRef.current?.scrollToProgress(progress)
  }, [])

  const handleSlash = useCallback(() => {}, [])

  const handleMatterLaunch = useCallback(() => {
    setMatterLaunched(true)
  }, [])

  const inspectedSpec =
    inspectedArchive === 0 || inspectedArchive === 1 || inspectedArchive === 2
      ? copy.ch3.archives[inspectedArchive]
      : null

  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy.skip}
      </a>

      <MangaStage
        onLoadProgress={handleLoadProgress}
        onReady={handleReady}
        onSelectArchive={handleSelectArchive}
        onSlash={handleSlash}
        onMatterLaunch={handleMatterLaunch}
      />

      <Preloader ready={ready} progress={loadProgress} copy={copy.preloader} />

      <MangaChrome
        lang={lang}
        visualMode={visualMode}
        activeChapter={activeChapter}
        dossierOpen={inspectedArchive >= 0}
        copy={copy.chrome}
        onChangeLang={setLang}
        onChangeMode={handleChangeMode}
        onJumpChapter={handleJumpChapter}
      />

      <ChapterOverlays
        copy={copy}
        activeChapter={activeChapter}
        focusedArchive={focusedArchive}
        inspectedArchive={inspectedArchive}
        domainExpanded={domainExpanded}
        finaleActive={finaleActive}
        matterLaunched={matterLaunched}
        onInspectArchive={(idx) => handleSelectArchive(idx)}
        onExpandDomain={handleExpandDomain}
        onReturnTop={() => handleJumpChapter(0)}
      />

      <ArchiveDossier
        spec={inspectedSpec}
        copy={copy.ch3}
        onClose={handleCloseDossier}
      />

      <div className="scroll-track" aria-hidden="true" />
    </>
  )
}

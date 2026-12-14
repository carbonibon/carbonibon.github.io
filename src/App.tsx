import { useCallback, useEffect, useRef, useState } from 'react'
import { ArchiveDossier } from './components/ArchiveDossier'
import { ChapterOverlays } from './components/ChapterOverlays'
import { EditorialChrome } from './components/EditorialChrome'
import { Preloader } from './components/Preloader'
import { WorldStage } from './components/WorldStage'
import { COPY } from './content/copy'
import type { Lang } from './content/copy'
import { createScrollController } from './engine/scroll'
import type { ScrollController } from './engine/scroll'
import { resetDomainForReplay, triggerDomainExpansion, worldState } from './engine/store'
import type { ArchiveIndex, ChapterIndex, VisualMode } from './engine/store'

const CHAPTER_JUMP = [0, 0.35, 0.545, 0.86, 0.98] as const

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
  const [aimLock, setAimLock] = useState(false)

  const scrollRef = useRef<ScrollController | null>(null)
  const copy = COPY[lang]

  useEffect(() => {
    worldState.lang = lang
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

  // Pause Lenis scrolling when solid dossier is open OR user holds Act IV central RK2 aim lock
  useEffect(() => {
    scrollRef.current?.setPaused(inspectedArchive >= 0 || aimLock)
  }, [inspectedArchive, aimLock])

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
    scrollRef.current?.setPaused(false)
  }, [])

  const handleExpandDomain = useCallback(() => {
    triggerDomainExpansion()
    setDomainExpanded(true)
    if (worldState.scrollProgress < 0.84) {
      scrollRef.current?.scrollToProgress(0.86)
    }
  }, [])

  const handleJumpChapter = useCallback((progress: number) => {
    worldState.inspectedArchive = -1
    setInspectedArchive(-1)
    setAimLock(false)
    worldState.aimLock = false
    scrollRef.current?.setPaused(false)
    if (progress <= 0.01) {
      resetDomainForReplay()
    }
    scrollRef.current?.scrollToProgress(progress)
  }, [])

  // Keyboard shortcuts 1..5 for accessible chapter jump
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      const idx = Number(e.key) - 1
      if (idx >= 0 && idx < CHAPTER_JUMP.length) {
        handleJumpChapter(CHAPTER_JUMP[idx] ?? 0)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleJumpChapter])

  const handleSlash = useCallback(() => {}, [])

  const handleMatterLaunch = useCallback(() => {
    setMatterLaunched(true)
  }, [])

  const handleAimLockChange = useCallback((locked: boolean) => {
    setAimLock(locked)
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

      <WorldStage
        lang={lang}
        copy={copy}
        activeChapter={activeChapter}
        visualMode={visualMode}
        onLoadProgress={handleLoadProgress}
        onReady={handleReady}
        onSelectArchive={handleSelectArchive}
        onSlash={handleSlash}
        onMatterLaunch={handleMatterLaunch}
        onAimLockChange={handleAimLockChange}
      />

      <Preloader ready={ready} progress={loadProgress} copy={copy.preloader} />

      <EditorialChrome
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
        aimLock={aimLock}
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

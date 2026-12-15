import { useCallback, useEffect, useRef, useState } from 'react'
import { ArtifactInspector } from './components/ArtifactInspector'
import { ChapterOverlays } from './components/ChapterOverlays'
import { ContextualCursor } from './components/ContextualCursor'
import { EditorialChrome } from './components/EditorialChrome'
import { Preloader } from './components/Preloader'
import { WorldStage } from './components/WorldStage'
import { COPY } from './content/copy'
import type { Lang } from './content/copy'
import { createScrollController } from './engine/scroll'
import type { ScrollController } from './engine/scroll'
import { studioSound } from './engine/sound'
import { resetStudioForReplay, studioState } from './engine/store'
import type { ArtifactIndex, MovementIndex, VisualMode } from './engine/store'

const MOVEMENT_JUMP = [0, 0.34, 0.54, 0.86] as const

export function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [loadProgress, setLoadProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const [visualMode, setVisualMode] = useState<VisualMode>('studio')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [activeMovement, setActiveMovement] = useState<MovementIndex>(0)
  const [focusedArtifact, setFocusedArtifact] = useState<ArtifactIndex>(-1)
  const [inspectedArtifact, setInspectedArtifact] = useState<ArtifactIndex>(-1)
  const [finaleActive, setFinaleActive] = useState(false)

  const scrollRef = useRef<ScrollController | null>(null)
  const copy = COPY[lang]

  useEffect(() => {
    studioState.lang = lang
    document.documentElement.lang = lang
    document.title = COPY[lang].title
  }, [lang])

  useEffect(() => {
    const controller = createScrollController({
      onMovementChange: (movement) => setActiveMovement(movement),
      onFocusArtifact: (artifact) => setFocusedArtifact(artifact),
      onFinaleChange: (active) => setFinaleActive(active),
    })
    scrollRef.current = controller
    return () => {
      controller.destroy()
      scrollRef.current = null
    }
  }, [])

  // Pause Lenis scroll while Live 3D ArtifactInspector is open
  useEffect(() => {
    scrollRef.current?.setPaused(inspectedArtifact >= 0)
  }, [inspectedArtifact])

  const handleLoadProgress = useCallback((progress: number) => {
    setLoadProgress(progress)
  }, [])

  const handleReady = useCallback(() => {
    setReady(true)
  }, [])

  const handleChangeLang = useCallback((nextLang: Lang) => {
    setLang(nextLang)
    studioSound.playTick()
  }, [])

  const handleChangeMode = useCallback((mode: VisualMode) => {
    studioState.visualMode = mode
    setVisualMode(mode)
    studioSound.playTick()
  }, [])

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      studioState.soundEnabled = next
      studioSound.setEnabled(next)
      if (next) {
        studioSound.playTick()
      }
      return next
    })
  }, [])

  const handleSelectArtifact = useCallback((idx: ArtifactIndex) => {
    studioState.inspectedArtifact = idx
    setInspectedArtifact(idx)
    if (idx >= 0) {
      studioSound.playPulse()
    }
  }, [])

  const handleCloseInspector = useCallback(() => {
    studioState.inspectedArtifact = -1
    setInspectedArtifact(-1)
    scrollRef.current?.setPaused(false)
    studioSound.playTick()
  }, [])

  const handleJumpMovement = useCallback((progress: number) => {
    studioState.inspectedArtifact = -1
    setInspectedArtifact(-1)
    scrollRef.current?.setPaused(false)
    if (progress <= 0.01) {
      resetStudioForReplay()
    }
    studioSound.playTick()
    scrollRef.current?.scrollToProgress(progress)
  }, [])

  const handleScrubProgress = useCallback((progress: number) => {
    scrollRef.current?.scrollToProgress(progress, 0.22)
  }, [])

  // Keyboard shortcuts: 1-4 jump movements, Escape closes inspector, M toggles sound
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        (target instanceof HTMLElement && target.isContentEditable)
      ) {
        return
      }

      if (e.key === 'Escape') {
        if (studioState.inspectedArtifact >= 0) {
          e.preventDefault()
          handleCloseInspector()
        }
        return
      }

      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault()
        handleToggleSound()
        return
      }

      const idx = Number(e.key) - 1
      if (e.key >= '1' && e.key <= '4' && idx >= 0 && idx < MOVEMENT_JUMP.length) {
        e.preventDefault()
        handleJumpMovement(MOVEMENT_JUMP[idx] ?? 0)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleCloseInspector, handleJumpMovement, handleToggleSound])

  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy.skip}
      </a>

      <WorldStage
        copy={copy}
        activeMovement={activeMovement}
        inspectedArtifact={inspectedArtifact}
        visualMode={visualMode}
        onLoadProgress={handleLoadProgress}
        onReady={handleReady}
        onSelectArtifact={handleSelectArtifact}
      />

      <Preloader ready={ready} progress={loadProgress} copy={copy.preloader} />

      <EditorialChrome
        lang={lang}
        visualMode={visualMode}
        soundEnabled={soundEnabled}
        activeMovement={activeMovement}
        inspectorOpen={inspectedArtifact >= 0}
        copy={copy.chrome}
        onChangeLang={handleChangeLang}
        onChangeMode={handleChangeMode}
        onToggleSound={handleToggleSound}
        onJumpMovement={handleJumpMovement}
        onScrubProgress={handleScrubProgress}
      />

      <ChapterOverlays
        lang={lang}
        ready={ready}
        copy={copy}
        activeMovement={activeMovement}
        focusedArtifact={focusedArtifact}
        inspectedArtifact={inspectedArtifact}
        finaleActive={finaleActive}
        onInspectArtifact={handleSelectArtifact}
        onJumpToProgress={handleJumpMovement}
        onReturnTop={() => handleJumpMovement(0)}
      />

      <ArtifactInspector
        inspectedArtifact={inspectedArtifact}
        copy={copy.artifacts}
        onClose={handleCloseInspector}
        onSelectArtifact={handleSelectArtifact}
      />

      <ContextualCursor
        copy={copy.cursor}
        inspectorOpen={inspectedArtifact >= 0}
      />

      <div className="scroll-track" aria-hidden="true" />
    </>
  )
}

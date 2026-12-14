import { useEffect, useRef } from 'react'
import type { Lang, MangaCopy } from '../content/copy'
import type { ArchiveIndex, ChapterIndex, VisualMode } from '../engine/store'
import { CarbonWorldEngine } from '../scene/CarbonWorldEngine'

interface WorldStageProps {
  lang: Lang
  copy: MangaCopy
  activeChapter: ChapterIndex
  visualMode: VisualMode
  onLoadProgress: (progress: number) => void
  onReady: () => void
  onSelectArchive: (index: ArchiveIndex) => void
  onSlash: () => void
  onMatterLaunch: () => void
  onAimLockChange: (locked: boolean) => void
}

export function WorldStage({
  lang,
  copy,
  activeChapter,
  visualMode,
  onLoadProgress,
  onReady,
  onSelectArchive,
  onSlash,
  onMatterLaunch,
  onAimLockChange,
}: WorldStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const engineRef = useRef<CarbonWorldEngine | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const engine = new CarbonWorldEngine(canvas, {
      onLoadProgress,
      onReady,
      onSelectArchive,
      onSlash,
      onMatterLaunch,
      onAimLockChange,
    })
    engineRef.current = engine

    return () => {
      engineRef.current = null
      engine.dispose()
    }
  }, [onLoadProgress, onReady, onSelectArchive, onSlash, onMatterLaunch, onAimLockChange])

  useEffect(() => {
    engineRef.current?.setLang(lang)
  }, [lang])

  const actLabel = copy.chrome.chapters[activeChapter] ?? copy.chrome.chapters[0]

  return (
    <div className="world-stage">
      <canvas ref={canvasRef} aria-hidden="true" />
      {/* Semantic accessible DOM mirror describing live 3D chamber act & state */}
      <div className="GLA11y" role="region" aria-live="polite" aria-label={copy.a11y.regionLabel}>
        <p>{`${copy.title} — ${actLabel} (${visualMode.toUpperCase()})`}</p>
        <p>{copy.a11y.controlsHint}</p>
      </div>
    </div>
  )
}

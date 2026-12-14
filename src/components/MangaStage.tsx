import { useEffect, useRef } from 'react'
import type { ArchiveIndex } from '../engine/store'
import { MangaEngine } from '../scene/MangaEngine'

interface MangaStageProps {
  onLoadProgress: (progress: number) => void
  onReady: () => void
  onSelectArchive: (index: ArchiveIndex) => void
  onSlash: () => void
  onMatterLaunch: () => void
}

export function MangaStage({
  onLoadProgress,
  onReady,
  onSelectArchive,
  onSlash,
  onMatterLaunch,
}: MangaStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const engine = new MangaEngine(canvas, {
      onLoadProgress,
      onReady,
      onSelectArchive,
      onSlash,
      onMatterLaunch,
    })

    return () => {
      engine.dispose()
    }
  }, [onLoadProgress, onReady, onSelectArchive, onSlash, onMatterLaunch])

  return (
    <div className="manga-stage" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}

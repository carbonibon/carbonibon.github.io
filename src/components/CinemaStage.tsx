import { useEffect, useRef } from 'react'
import type { MonolithIndex } from '../engine/store'
import { CinemaEngine } from '../scene/CinemaEngine'

interface CinemaStageProps {
  onReady: () => void
  onSelectMonolith: (index: MonolithIndex) => void
  onHorizonInteract: () => void
}

export function CinemaStage({
  onReady,
  onSelectMonolith,
  onHorizonInteract,
}: CinemaStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const engine = new CinemaEngine(canvas, {
      onReady,
      onSelectMonolith,
      onHorizonInteract,
    })

    return () => {
      engine.dispose()
    }
  }, [onReady, onSelectMonolith, onHorizonInteract])

  return (
    <div className="cinema-stage" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}

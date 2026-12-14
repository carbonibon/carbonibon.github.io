import { useEffect, useRef } from 'react'
import { CarbonEngine } from '../scene/CarbonEngine'

interface CarbonCanvasProps {
  onReady: () => void
}

export function CarbonCanvas({ onReady }: CarbonCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const engine = new CarbonEngine(canvas, onReady)
    return () => {
      engine.dispose()
    }
  }, [onReady])

  return (
    <div className="carbon-stage" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}

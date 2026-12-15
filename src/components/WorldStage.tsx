import { useEffect, useRef } from 'react'
import type { StudioCopy } from '../content/copy'
import type { ArtifactIndex, MovementIndex, VisualMode } from '../engine/store'
import { CarbonStudioEngine } from '../scene/CarbonStudioEngine'

interface WorldStageProps {
  copy: StudioCopy
  activeMovement: MovementIndex
  inspectedArtifact: ArtifactIndex
  visualMode: VisualMode
  onLoadProgress: (progress: number) => void
  onReady: () => void
  onSelectArtifact: (index: ArtifactIndex) => void
}

export function WorldStage({
  copy,
  activeMovement,
  inspectedArtifact,
  visualMode,
  onLoadProgress,
  onReady,
  onSelectArtifact,
}: WorldStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const callbacksRef = useRef({ onLoadProgress, onReady, onSelectArtifact })

  callbacksRef.current.onLoadProgress = onLoadProgress
  callbacksRef.current.onReady = onReady
  callbacksRef.current.onSelectArtifact = onSelectArtifact

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const engine = new CarbonStudioEngine(canvas, {
      onLoadProgress: (p) => callbacksRef.current.onLoadProgress(p),
      onReady: () => callbacksRef.current.onReady(),
      onSelectArtifact: (idx) => callbacksRef.current.onSelectArtifact(idx),
    })

    return () => {
      engine.dispose()
    }
  }, [])

  const movementRoman = copy.chrome.movements[activeMovement]
  const movementTitle = copy.chrome.movementTitles[activeMovement]
  const modeLabel = copy.chrome.modes[visualMode]
  const inspectedTitle =
    inspectedArtifact === 0 || inspectedArtifact === 1 || inspectedArtifact === 2
      ? ` — ${copy.artifacts.items[inspectedArtifact].title}`
      : ''

  return (
    <div className={`world-stage ${inspectedArtifact >= 0 ? 'is-inspecting' : ''}`}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <div
        className="GLA11y"
        role="region"
        aria-live="polite"
        aria-label={copy.a11y.regionLabel}
      >
        <p>{`${copy.title} — ${movementRoman} ${movementTitle}${inspectedTitle} (${modeLabel})`}</p>
        <p>{copy.a11y.controlsHint}</p>
      </div>
    </div>
  )
}

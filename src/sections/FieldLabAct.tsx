import { useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import type { AttractorId, CopyBundle, InkMode } from '../content/copy'
import { engineState, triggerImpactPulse } from '../engine/store'

interface FieldLabActProps {
  copy: CopyBundle['lab']
  attractor: AttractorId
  inkMode: InkMode
  turbulence: number
  onChangeAttractor: (id: AttractorId) => void
  onChangeInkMode: (mode: InkMode) => void
  onChangeTurbulence: (value: number) => void
}

export function FieldLabAct({
  copy,
  attractor,
  inkMode,
  turbulence,
  onChangeAttractor,
  onChangeInkMode,
  onChangeTurbulence,
}: FieldLabActProps) {
  const activeSpec =
    copy.attractors.find((item) => item.id === attractor) ?? copy.attractors[0]!
  const [dragging, setDragging] = useState(false)
  const reticleRef = useRef<HTMLDivElement | null>(null)

  const syncPadPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1
    const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1)
    engineState.pointerX = nx
    engineState.pointerY = ny
    engineState.pointerActive = 1

    const pad = e.currentTarget.getBoundingClientRect()
    if (reticleRef.current) {
      const rx = e.clientX - pad.left
      const ry = e.clientY - pad.top
      reticleRef.current.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`
    }
  }

  const handlePadDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    engineState.pointerPressed = 1
    setDragging(true)
    syncPadPointer(e)
  }

  const handlePadMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging && e.pointerType === 'touch') return
    syncPadPointer(e)
  }

  const handlePadUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    engineState.pointerPressed = 0
    setDragging(false)
  }

  return (
    <section id="act-lab" className="act-lab">
      <div className="container">
        <div className="lab__top reveal-block">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="section-heading">
            {copy.heading}
            <span className="serif-italic">{copy.headingItalic}</span>
          </h2>
          <p className="lab__hint">{copy.hint}</p>
        </div>
      </div>

      {/* Dedicated touch-safe gravity well pad: touch-action: none lets phone users drag GPU physics without accidental scroll */}
      <div className="container">
        <div
          className={`lab__touch-pad ${dragging ? 'is-dragging' : ''}`}
          role="application"
          aria-label="Interactive GPU gravity field touch pad"
          onPointerDown={handlePadDown}
          onPointerMove={handlePadMove}
          onPointerUp={handlePadUp}
          onPointerCancel={handlePadUp}
        >
          <span className="lab__pad-corner lab__pad-corner--tl" aria-hidden="true" />
          <span className="lab__pad-corner lab__pad-corner--tr" aria-hidden="true" />
          <span className="lab__pad-corner lab__pad-corner--bl" aria-hidden="true" />
          <span className="lab__pad-corner lab__pad-corner--br" aria-hidden="true" />
          <span className="lab__pad-badge mono" aria-hidden="true">
            {dragging ? 'GRAVITY WELL LOCKED' : 'TOUCH / DRAG FIELD'}
          </span>
          <div ref={reticleRef} className="lab__reticle" aria-hidden="true" />
        </div>
      </div>

      <div className="container">
        <div className="lab__console reveal-block">
          <div>
            <p className="lab__group-label">{copy.attractorLabel}</p>
            <div className="lab__segmented" role="group" aria-label={copy.attractorLabel}>
              {copy.attractors.map((spec) => (
                <button
                  key={spec.id}
                  id={`attractor-${spec.id}`}
                  type="button"
                  className={`lab__chip ${attractor === spec.id ? 'is-active' : ''}`}
                  aria-pressed={attractor === spec.id}
                  onClick={() => {
                    onChangeAttractor(spec.id)
                    triggerImpactPulse(0.62)
                  }}
                >
                  {spec.name}
                </button>
              ))}
            </div>

            <div className="lab__equation-box">
              <span className="lab__params">
                {activeSpec.code} // {activeSpec.params}
              </span>
              <code className="lab__equation">{activeSpec.equation}</code>
              <p className="lab__note">{activeSpec.note}</p>
            </div>
          </div>

          <div className="lab__right">
            <div>
              <p className="lab__group-label">{copy.shaderLabel}</p>
              <div className="lab__segmented" role="group" aria-label={copy.shaderLabel}>
                {copy.modes.map((m) => (
                  <button
                    key={m.id}
                    id={`ink-${m.id}`}
                    type="button"
                    className={`lab__chip ${inkMode === m.id ? 'is-active' : ''}`}
                    aria-pressed={inkMode === m.id}
                    onClick={() => onChangeInkMode(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="lab__slider-row">
                <label htmlFor="turbulence-slider" className="lab__group-label">
                  {copy.turbulenceLabel}
                </label>
                <span className="mono lab__params">{turbulence.toFixed(2)}</span>
              </div>
              <input
                id="turbulence-slider"
                className="lab__range"
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={turbulence}
                onChange={(e) => onChangeTurbulence(Number(e.target.value))}
              />
            </div>

            <div>
              <button
                id="trigger-impact-btn"
                type="button"
                className="btn btn--ghost"
                onClick={() => triggerImpactPulse(0.95)}
              >
                {copy.pulseAction}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

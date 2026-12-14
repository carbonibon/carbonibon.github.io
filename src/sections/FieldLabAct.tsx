import type { AttractorId, CopyBundle, InkMode } from '../content/copy'
import { triggerImpactPulse } from '../engine/store'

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

  return (
    <section id="act-lab" className="act-lab">
      <div className="container">
        <div className="lab__top">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="section-heading">
            {copy.heading}
            <span className="serif-italic">{copy.headingItalic}</span>
          </h2>
          <p className="lab__hint">{copy.hint}</p>
        </div>
      </div>

      {/* Intentional open negative space so the visitor can directly touch/drag the 3D manifold */}
      <div className="lab__stage-window" aria-hidden="true" />

      <div className="container">
        <div className="lab__console">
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

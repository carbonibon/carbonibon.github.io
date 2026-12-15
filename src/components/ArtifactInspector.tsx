import { useEffect } from 'react'
import type { StudioCopy } from '../content/copy'
import { studioSound } from '../engine/sound'
import type { ArtifactIndex } from '../engine/store'

interface ArtifactInspectorProps {
  inspectedArtifact: ArtifactIndex
  copy: StudioCopy['artifacts']
  onClose: () => void
  onSelectArtifact: (index: 0 | 1 | 2) => void
}

export function ArtifactInspector({
  inspectedArtifact,
  copy,
  onClose,
  onSelectArtifact,
}: ArtifactInspectorProps) {
  const isOpen =
    inspectedArtifact === 0 || inspectedArtifact === 1 || inspectedArtifact === 2

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        const next = (((inspectedArtifact as number) + 1) % 3) as 0 | 1 | 2
        studioSound.playTick()
        onSelectArtifact(next)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        const prev = (((inspectedArtifact as number) + 2) % 3) as 0 | 1 | 2
        studioSound.playTick()
        onSelectArtifact(prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, inspectedArtifact, onSelectArtifact])

  if (!isOpen) {
    return null
  }

  const spec = copy.items[inspectedArtifact]

  return (
    <aside
      className="inspector"
      role="dialog"
      aria-modal="true"
      aria-label={spec.title}
    >
      <div className="inspector__grid">
        {/* Cols 1-8 (Desktop) / Top 48% (Mobile): 100% live transparent WebGL viewport */}
        <div className="inspector__stage">
          <div className="inspector__frame">
            <div className="inspector__dots with-dots" aria-hidden="true" />
            <div className="inspector__stage-bar">
              <span className="inspector__stage-caption">{copy.stageCaption}</span>
              <span className="inspector__stage-hint">{copy.dragHint}</span>
            </div>
          </div>
        </div>

        {/* Cols 9-12 (Desktop) / Bottom 52% (Mobile): Solid #070709 bare hairline spec ledger */}
        <div className="inspector__ledger" data-lenis-prevent>
          <div className="inspector__header">
            <div className="inspector__switcher" role="group" aria-label={copy.heading}>
              {copy.items.map((item, idx) => (
                <span key={item.index} className="inspector__switch-item">
                  {idx > 0 && (
                    <span className="chrome__sep" aria-hidden="true">
                      /
                    </span>
                  )}
                  <button
                    type="button"
                    className={`inspector__switch-btn actionable ${
                      item.index === inspectedArtifact ? 'is-active' : ''
                    }`}
                    aria-current={item.index === inspectedArtifact ? 'true' : undefined}
                    onClick={() => {
                      if (item.index !== inspectedArtifact) {
                        studioSound.playTick()
                        onSelectArtifact(item.index)
                      }
                    }}
                  >
                    {item.code}
                  </button>
                </span>
              ))}
            </div>

            <button
              type="button"
              className="inspector__close actionable"
              onClick={onClose}
            >
              {copy.close}
            </button>
          </div>

          <div className="inspector__body" key={spec.index}>
            <p className="inspector__meta">
              <span>{spec.code}</span>
              <span aria-hidden="true">·</span>
              <span>{spec.category}</span>
              <span aria-hidden="true">·</span>
              <span>{spec.year}</span>
            </p>

            <h2 className="inspector__title">{spec.title}</h2>
            <p className="inspector__subtitle">{spec.subtitle}</p>
            <p className="inspector__summary">{spec.summary}</p>

            <dl className="inspector__specs">
              {spec.specs.map((row) => (
                <div key={row.k} className="inspector__spec-row">
                  <dt className="inspector__spec-key">{row.k}</dt>
                  <dd className="inspector__spec-val">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="inspector__actions">
            {spec.liveUrl && (
              <a
                className="studio-btn studio-btn--solid actionable actionable-no-underline"
                href={spec.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => studioSound.playTick()}
              >
                {copy.live} ↗
              </a>
            )}
            <a
              className="studio-btn actionable actionable-no-underline"
              href={spec.repoUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => studioSound.playTick()}
            >
              {copy.repo} ↗
            </a>
          </div>
        </div>
      </div>
    </aside>
  )
}

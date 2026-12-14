import { useEffect } from 'react'
import type { CinemaCopy, MonolithSpec } from '../content/copy'

interface MonolithDossierProps {
  spec: MonolithSpec | null
  copy: CinemaCopy['act3']
  onClose: () => void
}

export function MonolithDossier({ spec, copy, onClose }: MonolithDossierProps) {
  useEffect(() => {
    if (!spec) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [spec, onClose])

  if (!spec) return null

  return (
    <div
      className="dossier-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="dossier">
        <div className="dossier__top">
          <span className="dossier__code">MONOLITH // {spec.code}</span>
          <button
            id="close-dossier-btn"
            type="button"
            className="dossier__close"
            onClick={onClose}
          >
            {copy.close} ×
          </button>
        </div>

        <div className="dossier__body">
          <h2 id="dossier-title" className="dossier__title">
            {spec.title}
          </h2>
          <p className="dossier__sub">{spec.subtitle}</p>
          <p className="dossier__summary">{spec.summary}</p>

          <div className="dossier__specs">
            {spec.specs.map((row) => (
              <div key={row.k} className="dossier__row">
                <span className="dossier__k">{row.k}</span>
                <span className="dossier__v">{row.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dossier__footer">
          {spec.liveUrl && (
            <a
              className="cinema-action cinema-action--solid"
              href={spec.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              {copy.live} ↗
            </a>
          )}
          <a
            className="cinema-action"
            href={spec.repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            {copy.repo} ↗
          </a>
        </div>
      </div>
    </div>
  )
}

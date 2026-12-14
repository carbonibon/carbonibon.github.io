import { useEffect } from 'react'
import type { ArchiveSpec, MangaCopy } from '../content/copy'

interface ArchiveDossierProps {
  spec: ArchiveSpec | null
  copy: MangaCopy['ch3']
  onClose: () => void
}

export function ArchiveDossier({ spec, copy, onClose }: ArchiveDossierProps) {
  useEffect(() => {
    if (!spec) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [spec, onClose])

  return (
    <aside
      className={`dossier ${spec ? 'is-open' : ''}`}
      aria-hidden={!spec}
      aria-label={spec ? spec.title : 'Archive details'}
    >
      {spec && (
        <>
          <div className="dossier__head">
            <span className="dossier__tag">{spec.code} — {spec.title}</span>
            <button type="button" className="dossier__close" onClick={onClose}>
              {copy.close} ×
            </button>
          </div>

          <div className="dossier__body">
            <img
              className="dossier__plate"
              src={spec.imageUrl}
              alt={`${spec.title} monochrome manga plate`}
            />

            <div>
              <h2 className="dossier__title">{spec.title}</h2>
              <p className="dossier__sub">{spec.subtitle}</p>
            </div>

            <p className="dossier__summary">{spec.summary}</p>

            <dl className="dossier__specs">
              {spec.specs.map((row) => (
                <div key={row.k} className="dossier__row">
                  <dt className="dossier__k">{row.k}</dt>
                  <dd className="dossier__v">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="dossier__footer">
            {spec.liveUrl && (
              <a
                className="manga-btn manga-btn--solid"
                href={spec.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                {copy.live} ↗
              </a>
            )}
            <a
              className="manga-btn"
              href={spec.repoUrl}
              target="_blank"
              rel="noreferrer"
            >
              {copy.repo} ↗
            </a>
          </div>
        </>
      )}
    </aside>
  )
}

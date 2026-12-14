import { useState } from 'react'
import type { AttractorId, CopyBundle } from '../content/copy'
import { triggerImpactPulse } from '../engine/store'

interface WorksActProps {
  copy: CopyBundle['works']
  onSelectAttractor: (id: AttractorId) => void
}

export function WorksAct({ copy, onSelectAttractor }: WorksActProps) {
  const [selectedId, setSelectedId] = useState<string>(copy.items[0]?.id ?? 'axon-01')

  const handleFocus = (itemId: string, attractor: AttractorId) => {
    if (selectedId === itemId) return
    setSelectedId(itemId)
    onSelectAttractor(attractor)
    triggerImpactPulse(0.55)
  }

  return (
    <section id="act-works" className="act-works">
      <div className="container">
        <div className="works__header">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="section-heading">
            {copy.heading}
            <span className="serif-italic">{copy.headingItalic}</span>
          </h2>
          <p className="works__intro">{copy.intro}</p>
          <p className="works__cue">{copy.previewCue}</p>
        </div>

        <div className="works__list">
          {copy.items.map((item) => {
            const isSelected = selectedId === item.id
            return (
              <article
                key={item.id}
                className={`work-card ${isSelected ? 'is-selected' : ''}`}
                onMouseEnter={() => handleFocus(item.id, item.attractorFocus)}
                onClick={() => handleFocus(item.id, item.attractorFocus)}
              >
                <div className="work-card__top">
                  <span>
                    {item.index} // {item.year}
                  </span>
                  <span className="work-card__status">{item.statusLabel}</span>
                </div>

                <h3 className="work-card__title">{item.title}</h3>
                <p className="work-card__tag">{item.tag}</p>
                <p className="work-card__summary">{item.summary}</p>

                <div className="work-card__metrics">
                  {item.metrics.map((metric) => (
                    <span key={metric}>· {metric}</span>
                  ))}
                </div>

                <div className="work-card__footer">
                  <span className="work-card__stack">{item.stack.join(' / ')}</span>

                  <div className="work-card__links">
                    {item.liveUrl && (
                      <a
                        className="btn btn--primary"
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {copy.liveCta} ↗
                      </a>
                    )}
                    {item.repoUrl && (
                      <a
                        className="btn btn--ghost"
                        href={item.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {copy.repoCta}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

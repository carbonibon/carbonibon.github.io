import { useState } from 'react'
import type { CinemaCopy } from '../content/copy'
import type { ActIndex, MonolithIndex } from '../engine/store'

interface ActOverlaysProps {
  copy: CinemaCopy
  activeAct: ActIndex
  focusedMonolith: MonolithIndex
  inspectedMonolith: MonolithIndex
  finaleActive: boolean
  horizonTouched: boolean
  onInspectMonolith: (index: 0 | 1 | 2) => void
  onReturnTop: () => void
}

export function ActOverlays({
  copy,
  activeAct,
  focusedMonolith,
  inspectedMonolith,
  finaleActive,
  horizonTouched,
  onInspectMonolith,
  onReturnTop,
}: ActOverlaysProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('carbonibon')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  const activeSpec =
    focusedMonolith === 0 || focusedMonolith === 1 || focusedMonolith === 2
      ? copy.act3.monoliths[focusedMonolith]
      : null

  // Monolith 0 & 2 sit left -> caption sits right; Monolith 1 sits right -> caption sits left
  const captionSideClass =
    focusedMonolith === 1 ? 'act3__caption--left' : 'act3__caption--right'

  return (
    <div id="main-content" className="overlays">
      {/* ACT I — MONOLITH CANYON HERO */}
      <section
        className={`act-layer act1 ${activeAct === 0 ? 'is-visible' : ''}`}
        aria-hidden={activeAct !== 0}
      >
        <div className="act1__row">
          <div>
            <h1 className="act1__title">{copy.act1.title}</h1>
            <p className="act1__sub">{copy.act1.sub}</p>
          </div>
          <div className="act1__cue" aria-hidden="true">
            <span>{copy.act1.cue}</span>
            <span className="act1__cue-bar" />
          </div>
        </div>
      </section>

      {/* ACT II — BRUTALIST RIB PORTAL INTERTITLE */}
      <section
        className={`act-layer act2 ${activeAct === 1 ? 'is-visible' : ''}`}
        aria-hidden={activeAct !== 1}
      >
        <h2 className="act2__title">{copy.act2.title}</h2>
        <p className="act2__line">{copy.act2.line}</p>
      </section>

      {/* ACT III — CATHEDRAL ARTIFACT MONOLITHS */}
      <section
        className={`act-layer act3 ${
          activeAct === 2 && activeSpec && inspectedMonolith < 0 ? 'is-visible' : ''
        }`}
        aria-hidden={activeAct !== 2 || !activeSpec || inspectedMonolith >= 0}
      >
        {activeSpec && (
          <div className={`act3__caption ${captionSideClass}`}>
            <span className="act3__code">
              {activeSpec.code} / {copy.act3.hint}
            </span>
            <h2 className="act3__title">{activeSpec.title}</h2>
            <p className="act3__sub">{activeSpec.subtitle}</p>

            <div className="act3__actions">
              <button
                id={`inspect-monolith-${activeSpec.index}`}
                type="button"
                className="cinema-action cinema-action--solid"
                onClick={() => onInspectMonolith(activeSpec.index)}
              >
                {copy.act3.inspect}
              </button>
              {activeSpec.liveUrl && (
                <a
                  className="cinema-action"
                  href={activeSpec.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {copy.act3.live} ↗
                </a>
              )}
            </div>
          </div>
        )}
      </section>

      {/* ACT IV — EVENT HORIZON INTERACTION WHISPER */}
      <section
        className={`act-layer act4-whisper ${
          activeAct === 3 && !finaleActive && !horizonTouched ? 'is-visible' : ''
        }`}
        aria-hidden={activeAct !== 3 || finaleActive || horizonTouched}
      >
        <span className="act4-whisper__text">{copy.act4.whisper}</span>
      </section>

      {/* ACT IV FINALE — ECLIPSED HORIZON */}
      <footer
        className={`act-layer act4-finale ${activeAct === 3 && finaleActive ? 'is-visible' : ''}`}
        aria-hidden={activeAct !== 3 || !finaleActive}
      >
        <div className="act4-finale__inner">
          <h2 className="act4-finale__title">{copy.act4.finaleTitle}</h2>
          <div className="act4-finale__links">
            <a
              className="cinema-action cinema-action--solid"
              href="https://github.com/carbonibon"
              target="_blank"
              rel="noreferrer"
            >
              {copy.act4.github} ↗
            </a>
            <button
              id="copy-handle-btn"
              type="button"
              className="cinema-action"
              onClick={handleCopy}
            >
              {copied ? copy.act4.copied : copy.act4.copy}
            </button>
            <button
              id="return-top-btn"
              type="button"
              className="cinema-action"
              onClick={onReturnTop}
            >
              {copy.act4.backTop} ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}

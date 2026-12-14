import { useEffect, useRef } from 'react'
import type { CopyBundle, Lang } from '../content/copy'
import { engineState } from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'

interface HudChromeProps {
  lang: Lang
  copy: CopyBundle
  activeAct: number
  onChangeLang: (lang: Lang) => void
  onNavigate: (target: string | number) => void
}

export function HudChrome({
  lang,
  copy,
  activeAct,
  onChangeLang,
  onNavigate,
}: HudChromeProps) {
  const telemetryRef = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    let elapsed = 0
    return onFrame((_, deltaMs) => {
      elapsed += deltaMs
      if (elapsed < 220) return
      elapsed = 0
      const el = telemetryRef.current
      if (!el) return
      const { fps, drawCalls, backend } = engineState.telemetry
      el.textContent = `${String(fps).padStart(2, '0')} FPS · ${drawCalls} DC · ${backend}`
    }, ORDER.HUD)
  }, [])

  return (
    <>
      <div className="scroll-line" aria-hidden="true">
        <div className="scroll-line__fill" />
      </div>

      <header className="hud-top">
        <button
          type="button"
          className="hud-brand"
          onClick={() => onNavigate(0)}
          aria-label="CARBONIBON Home"
        >
          <span className="hud-brand__mark" aria-hidden="true" />
          <span>CARBONIBON</span>
          <span className="hud-brand__sub">// C-06</span>
        </button>

        <nav className="hud-nav" aria-label="Primary navigation">
          <button type="button" onClick={() => onNavigate('#act-works')}>
            {copy.nav.works}
          </button>
          <button type="button" onClick={() => onNavigate('#act-lab')}>
            {copy.nav.lab}
          </button>
          <button type="button" onClick={() => onNavigate('#act-signal')}>
            {copy.nav.contact}
          </button>
        </nav>

        <div className="hud-right">
          <span ref={telemetryRef} className="hud-telemetry" aria-hidden="true">
            60 FPS · 04 DC · GPGPU-FBO
          </span>

          <div className="lang-toggle" role="group" aria-label="Language switcher">
            <button
              type="button"
              id="lang-en"
              className={lang === 'en' ? 'is-active' : ''}
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              id="lang-tr"
              className={lang === 'tr' ? 'is-active' : ''}
              aria-pressed={lang === 'tr'}
              onClick={() => onChangeLang('tr')}
            >
              TR
            </button>
          </div>
        </div>
      </header>

      <aside className="chapter-rail" aria-label="Chapters">
        {copy.nav.acts.map((act, idx) => (
          <button
            key={act.id}
            type="button"
            className={`chapter-rail__item ${activeAct === idx ? 'is-active' : ''}`}
            onClick={() => onNavigate(`#${act.id}`)}
            aria-current={activeAct === idx ? 'step' : undefined}
          >
            <span>{act.code}</span>
            <span className="chapter-rail__tick" aria-hidden="true" />
          </button>
        ))}
      </aside>

      <nav className="mobile-dock" aria-label="Mobile quick navigation">
        {copy.nav.acts.map((act, idx) => (
          <button
            key={act.id}
            type="button"
            className={`mobile-dock__btn ${activeAct === idx ? 'is-active' : ''}`}
            onClick={() => onNavigate(`#${act.id}`)}
            aria-current={activeAct === idx ? 'step' : undefined}
          >
            <span className="mobile-dock__code">{act.code}</span>
            <span className="mobile-dock__label">{act.label}</span>
          </button>
        ))}
      </nav>
    </>
  )
}

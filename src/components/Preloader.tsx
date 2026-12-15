import { useEffect, useState } from 'react'
import type { StudioCopy } from '../content/copy'

interface PreloaderProps {
  ready: boolean
  progress: number
  copy: StudioCopy['preloader']
}

export function Preloader({ ready, progress, copy }: PreloaderProps) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!ready) return
    const timer = window.setTimeout(() => setDone(true), 60)
    return () => window.clearTimeout(timer)
  }, [ready])

  const clamped = ready ? 1 : Math.min(0.99, Math.max(0.08, progress))
  const pct = ready ? 100 : Math.min(99, Math.max(8, Math.round(clamped * 100)))
  const formatted = `${String(pct).padStart(2, '0')}%`

  return (
    <div
      className={`preloader ${done ? 'is-done' : ''}`}
      role="status"
      aria-live="polite"
      aria-hidden={done}
    >
      <div className="preloader__top">
        <span className="preloader__brand">CARBONIBON</span>
        <span className="preloader__status">{ready ? copy.ready : copy.loading}</span>
      </div>

      <div className="preloader__center">
        <span className="line-reveal preloader__counter-mask">
          <span className="line-reveal__inner preloader__counter">{formatted}</span>
        </span>
      </div>

      <div className="preloader__bottom">
        <span className="preloader__wordmark">CARBONIBON</span>
        <div className="preloader__track" aria-hidden="true">
          <div
            className="preloader__fill"
            style={{ transform: `scaleX(${clamped.toFixed(4)})` }}
          />
        </div>
      </div>
    </div>
  )
}

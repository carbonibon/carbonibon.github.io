import { useEffect, useState } from 'react'
import type { MangaCopy } from '../content/copy'

interface PreloaderProps {
  ready: boolean
  progress: number
  copy: MangaCopy['preloader']
}

export function Preloader({ ready, progress, copy }: PreloaderProps) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!ready) return
    const timer = window.setTimeout(() => setDone(true), 240)
    return () => window.clearTimeout(timer)
  }, [ready])

  const pct = Math.min(100, Math.max(8, Math.round(progress * 100)))

  return (
    <div className={`preloader ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="preloader__meta">
        <span>CARBONIBON</span>
        <span>{ready ? copy.ready : `${copy.loading} · ${String(pct).padStart(2, '0')}%`}</span>
      </div>
      <div className="preloader__word">CARBONIBON</div>
      <div className="preloader__line">
        <div
          className="preloader__fill"
          style={{ transform: `scaleX(${Math.max(0.08, progress)})` }}
        />
      </div>
    </div>
  )
}

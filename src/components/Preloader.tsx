import { useEffect, useState } from 'react'
import type { CinemaCopy } from '../content/copy'

interface PreloaderProps {
  ready: boolean
  copy: CinemaCopy['preloader']
}

export function Preloader({ ready, copy }: PreloaderProps) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!ready) return
    const timer = window.setTimeout(() => setDone(true), 240)
    return () => window.clearTimeout(timer)
  }, [ready])

  return (
    <div className={`preloader ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="preloader__meta">
        <span>CARBONIBON</span>
        <span>{ready ? copy.ready : copy.loading}</span>
      </div>
      <div className="preloader__word">CARBONIBON</div>
      <div className="preloader__line">
        <div
          className="preloader__fill"
          style={{ transform: `scaleX(${ready ? 1 : 0.45})` }}
        />
      </div>
    </div>
  )
}

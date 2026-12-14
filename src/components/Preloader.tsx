import { useEffect, useState } from 'react'
import type { CopyBundle } from '../content/copy'

interface PreloaderProps {
  ready: boolean
  copy: CopyBundle['preloader']
}

export function Preloader({ ready, copy }: PreloaderProps) {
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (!ready) return
    const timer = window.setTimeout(() => setDismissed(true), 360)
    return () => window.clearTimeout(timer)
  }, [ready])

  return (
    <div className={`preloader ${dismissed ? 'is-done' : ''}`} aria-hidden={dismissed}>
      <div className="preloader__meta">
        <span>C-06 // CARBONIBON</span>
        <span>{ready ? copy.ready : copy.compiling}</span>
      </div>

      <div className="preloader__center">
        <div className="preloader__word">CARBONIBON</div>
        <div className="preloader__bar">
          <div
            className="preloader__fill"
            style={{ transform: `scaleX(${ready ? 1 : 0.42})` }}
          />
        </div>
      </div>

      <div className="preloader__meta">
        <span>WEBGL2 · GPGPU · SDF</span>
        <span>{ready ? '100%' : '042%'}</span>
      </div>
    </div>
  )
}

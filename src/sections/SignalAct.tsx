import { useEffect, useRef, useState } from 'react'
import type { CopyBundle } from '../content/copy'
import { engineState } from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'

interface SignalActProps {
  copy: CopyBundle['signal']
}

export function SignalAct({ copy }: SignalActProps) {
  const [copied, setCopied] = useState(false)
  const specRef = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    let elapsed = 0
    return onFrame((_, deltaMs) => {
      elapsed += deltaMs
      if (elapsed < 400) return
      elapsed = 0
      const el = specRef.current
      if (!el) return
      const { particles, drawCalls, dpr, backend } = engineState.telemetry
      el.textContent = `${backend} · ${particles.toLocaleString()} SHARDS · ${drawCalls} DC · DPR ${dpr.toFixed(2)}`
    }, ORDER.HUD)
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('carbonibon')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
  }

  return (
    <footer id="act-signal" className="act-signal">
      <div className="container">
        <div className="signal__card">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="section-heading">
            {copy.heading}
            <span className="serif-italic">{copy.headingItalic}</span>
          </h2>
          <p className="signal__sub">{copy.subcopy}</p>

          <div className="signal__actions">
            <a
              className="btn btn--primary"
              href="https://github.com/carbonibon"
              target="_blank"
              rel="noreferrer"
            >
              {copy.githubCta} ↗
            </a>
            <button
              id="copy-handle-btn"
              type="button"
              className="btn btn--ghost"
              onClick={handleCopy}
            >
              {copied ? copy.copiedHandle : copy.copyHandle}
            </button>
          </div>
        </div>

        <div className="colophon">
          <span>{copy.colophonLeft}</span>
          <span ref={specRef}>GPGPU-FBO · SHARDS · ZERO-GC</span>
          <span>{copy.colophonRight}</span>
        </div>
      </div>
    </footer>
  )
}

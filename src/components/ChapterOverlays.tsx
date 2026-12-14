import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import type { MangaCopy } from '../content/copy'
import { worldState } from '../engine/store'
import type { ArchiveIndex, ChapterIndex } from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'

interface ChapterOverlaysProps {
  copy: MangaCopy
  activeChapter: ChapterIndex
  focusedArchive: ArchiveIndex
  inspectedArchive: ArchiveIndex
  domainExpanded: boolean
  finaleActive: boolean
  matterLaunched: boolean
  aimLock: boolean
  onInspectArchive: (index: 0 | 1 | 2) => void
  onExpandDomain: () => void
  onReturnTop: () => void
}

export function ChapterOverlays({
  copy,
  activeChapter,
  focusedArchive,
  inspectedArchive,
  domainExpanded,
  finaleActive,
  matterLaunched,
  aimLock,
  onInspectArchive,
  onExpandDomain,
  onReturnTop,
}: ChapterOverlaysProps) {
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)
  const stageRef = useRef<HTMLElement | null>(null)
  const leaderSvgRef = useRef<SVGSVGElement | null>(null)
  const leaderLineRef = useRef<SVGPolylineElement | null>(null)
  const leaderDotRef = useRef<SVGRectElement | null>(null)
  const editorialRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  // Zero-GC Tempus RAF update driving the Igloo-style 3D Specimen SVG leader line directly on DOM
  useEffect(() => {
    const offUi = onFrame(() => {
      const svg = leaderSvgRef.current
      const poly = leaderLineRef.current
      const dot = leaderDotRef.current
      const edEl = editorialRef.current
      if (!svg || !poly || !dot) return

      const anchor = worldState.specimenAnchor
      if (!anchor.visible || inspectedArchive >= 0 || !edEl) {
        svg.style.opacity = '0'
        return
      }

      const rect = edEl.getBoundingClientRect()
      if (rect.width <= 10 || rect.height <= 10) {
        svg.style.opacity = '0'
        return
      }

      const w = window.innerWidth
      const h = window.innerHeight
      const ax = Math.max(40, Math.min(w - 40, anchor.x))
      const ay = Math.max(80, Math.min(h - 80, anchor.y))

      const endX = anchor.side === 'right' ? rect.left - 18 : rect.right + 18
      const endY = rect.top + rect.height * 0.36

      if (
        (anchor.side === 'right' && ax >= endX - 24) ||
        (anchor.side === 'left' && ax <= endX + 24)
      ) {
        svg.style.opacity = '0'
        return
      }

      const elbowGap = Math.max(18, Math.min(68, Math.abs(endX - ax) * 0.35))
      const midX = anchor.side === 'right'
        ? Math.min(ax + elbowGap, endX - 18)
        : Math.max(ax - elbowGap, endX + 18)

      poly.setAttribute('points', `${ax.toFixed(1)},${ay.toFixed(1)} ${midX.toFixed(1)},${endY.toFixed(1)} ${endX.toFixed(1)},${endY.toFixed(1)}`)
      dot.setAttribute('x', (ax - 3).toFixed(1))
      dot.setAttribute('y', (ay - 3).toFixed(1))
      svg.style.opacity = '1'
    }, ORDER.UI)

    return offUi
  }, [inspectedArchive])

  // GSAP reveal inside scoped gsap.context
  useEffect(() => {
    const el = stageRef.current
    if (!el || worldState.reducedMotion) return
    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll('.chapter-layer.is-visible [data-reveal]')
      if (targets.length === 0) return
      gsap.fromTo(
        targets,
        { y: 12 },
        {
          y: 0,
          duration: 0.42,
          stagger: 0.04,
          ease: 'power3.out',
          overwrite: 'auto',
          clearProps: 'transform',
        },
      )
    }, stageRef)
    return () => ctx.revert()
  }, [activeChapter, focusedArchive, finaleActive, domainExpanded, inspectedArchive])

  const handleCopy = () => {
    void navigator.clipboard?.writeText('carbonibon')
    setCopied(true)
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800)
  }

  const activeSpec =
    focusedArchive === 0 || focusedArchive === 1 || focusedArchive === 2
      ? copy.ch3.archives[focusedArchive]
      : null

  const hideOverlays = inspectedArchive >= 0
  const showCh1 = activeChapter === 0 && !hideOverlays
  const showCh2 = activeChapter === 1 && !hideOverlays
  const showCh3 = activeChapter === 2 && activeSpec !== null && !hideOverlays
  const showCh4 = activeChapter === 3 && !finaleActive && !hideOverlays
  const showCh5 = finaleActive && !hideOverlays

  return (
    <main ref={stageRef} id="main-content" className="chapter-stage">
      {/* WORLD 0: SCULPTURAL CORE */}
      <section className={`chapter-layer ch1 ${showCh1 ? 'is-visible' : ''}`} aria-hidden={!showCh1}>
        <div className="ch1__row">
          <div>
            <span className="ch1__jp" data-reveal>
              {copy.ch1.jpStamp}
            </span>
            <h1 className="ch1__title" data-reveal>
              {copy.ch1.title}
            </h1>
            <p className="ch1__sub" data-reveal>
              {copy.ch1.sub}
            </p>
          </div>
          <div className="ch1__cue" data-reveal>
            <span>{copy.ch1.cue}</span>
            <span className="ch1__cue-bar" />
          </div>
        </div>
      </section>

      {/* WORLD 1: 4D MÖBIUS ABYSS */}
      <section className={`chapter-layer ch2 ${showCh2 ? 'is-visible' : ''}`} aria-hidden={!showCh2}>
        <p className="ch2__line" data-reveal>
          {copy.ch2.line}
        </p>
        <span className="ch2__hint" data-reveal>
          {copy.ch2.hint}
        </span>
      </section>

      {/* WORLD 2: OBSIDIAN SPECIMEN SANCTUARY + IGLOO-STYLE 3D LEADER LINE */}
      <section className={`chapter-layer ch3 ${showCh3 ? 'is-visible' : ''}`} aria-hidden={!showCh3}>
        <svg ref={leaderSvgRef} className="specimen-leader" aria-hidden="true">
          <polyline ref={leaderLineRef} points="0,0 0,0" className="specimen-leader__line" />
          <rect ref={leaderDotRef} x="0" y="0" width="6" height="6" className="specimen-leader__node" />
        </svg>

        {activeSpec && (
          <div
            ref={editorialRef}
            className={`ch3__editorial ${
              activeSpec.index === 1 ? 'ch3__editorial--left' : 'ch3__editorial--right'
            }`}
          >
            <span className="ch3__code" data-reveal>
              {activeSpec.code} — {copy.ch3.hint}
            </span>
            <h2 className="ch3__title" data-reveal>
              {activeSpec.title}
            </h2>
            <p className="ch3__sub" data-reveal>
              {activeSpec.subtitle}
            </p>
            <div className="ch3__actions" data-reveal>
              <button
                type="button"
                className="manga-btn manga-btn--solid"
                onClick={() => onInspectArchive(activeSpec.index)}
              >
                {copy.ch3.inspect}
              </button>
              {activeSpec.liveUrl && (
                <a
                  className="manga-btn"
                  href={activeSpec.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {copy.ch3.live} ↗
                </a>
              )}
            </div>
          </div>
        )}
      </section>

      {/* WORLD 3: EVENT HORIZON & RK2 SLINGSHOT */}
      <section className={`chapter-layer ${showCh4 ? 'is-visible' : ''}`} aria-hidden={!showCh4}>
        <div className={`ch4-mudra ${domainExpanded ? 'is-hidden' : ''}`}>
          <h2 className="ch4-mudra__title" data-reveal>
            {copy.ch4.title}
          </h2>
          <p className="ch4-mudra__sub" data-reveal>
            {copy.ch4.sub}
          </p>
          <button
            type="button"
            className="manga-btn manga-btn--solid"
            onClick={onExpandDomain}
          >
            {copy.ch4.button}
          </button>
        </div>

        {domainExpanded && (
          <>
            <div className={`ch4__reticle ${aimLock ? 'is-locked' : ''}`} aria-hidden="true" />
            <p className={`ch4__whisper ${matterLaunched ? 'is-dim' : ''}`} data-reveal>
              {copy.ch4.whisper}
            </p>
          </>
        )}
      </section>

      {/* FINALE: SILENT ECLIPSE EQUILIBRIUM */}
      <section className={`chapter-layer ch5 ${showCh5 ? 'is-visible' : ''}`} aria-hidden={!showCh5}>
        <div className="ch5__inner">
          <div>
            <p className="ch5__stamp" data-reveal>
              {copy.ch5.footnote}
            </p>
            <h2 className="ch5__title" data-reveal>
              {copy.ch5.title}
            </h2>
          </div>
          <div className="ch5__actions" data-reveal>
            <a
              className="manga-btn manga-btn--solid"
              href="https://github.com/carbonibon"
              target="_blank"
              rel="noreferrer"
            >
              {copy.ch5.github} ↗
            </a>
            <button type="button" className="manga-btn" onClick={handleCopy}>
              {copied ? copy.ch5.copied : copy.ch5.copy}
            </button>
            <button type="button" className="manga-btn" onClick={onReturnTop}>
              {copy.ch5.replay} ↑
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

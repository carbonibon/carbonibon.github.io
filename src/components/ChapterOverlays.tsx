import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import type { MangaCopy } from '../content/copy'
import { worldState } from '../engine/store'
import type { ArchiveIndex, ChapterIndex } from '../engine/store'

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

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  // GSAP reveal choreographed inside scoped gsap.context (never stalls mid-clip on rapid scroll)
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
      {/* ACT 01: THE INKWELL */}
      <section className={`chapter-layer ch1 ${showCh1 ? 'is-visible' : ''}`} aria-hidden={!showCh1}>
        <div className="ch1__row">
          <div>
            <div className="ch1__stamps" data-reveal>
              <span className="ch1__stamp">{copy.ch1.stamp}</span>
              <span className="ch1__jp">{copy.ch1.jpStamp}</span>
            </div>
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

      {/* ACT 02: FRACTURE ENGINE (3D KineticTypography carries display title above core) */}
      <section className={`chapter-layer ch2 ${showCh2 ? 'is-visible' : ''}`} aria-hidden={!showCh2}>
        <span className="ch2__tag" data-reveal>
          {copy.ch2.chapterTag}
        </span>
        <p className="ch2__line" data-reveal>
          {copy.ch2.line}
        </p>
        <span className="ch2__hint" data-reveal>
          {copy.ch2.hint}
        </span>
      </section>

      {/* ACT 03: FRAMELESS OBELISK ARCHIVE (ZERO BOXED .ch3__caption) */}
      <section className={`chapter-layer ch3 ${showCh3 ? 'is-visible' : ''}`} aria-hidden={!showCh3}>
        {activeSpec && (
          <div
            className={`ch3__editorial ${
              activeSpec.index === 1 ? 'ch3__editorial--left' : 'ch3__editorial--right'
            }`}
          >
            <span className="ch3__code" data-reveal>
              {activeSpec.code} // {copy.ch3.hint}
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

      {/* ACT 04: DOMAIN EXPANSION & RK2 SLINGSHOT */}
      <section className={`chapter-layer ${showCh4 ? 'is-visible' : ''}`} aria-hidden={!showCh4}>
        <div className={`ch4-mudra ${domainExpanded ? 'is-hidden' : ''}`}>
          <span className="ch2__tag" data-reveal>
            {copy.ch4.chapterTag}
          </span>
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

      {/* ACT 05: ECLIPSE MONOLITH */}
      <section className={`chapter-layer ch5 ${showCh5 ? 'is-visible' : ''}`} aria-hidden={!showCh5}>
        <div className="ch5__inner">
          <div>
            <p className="ch5__stamp" data-reveal>
              {copy.ch5.stamp}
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

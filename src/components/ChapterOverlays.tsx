import { useEffect, useRef, useState } from 'react'
import type { MangaCopy } from '../content/copy'
import type { ArchiveIndex, ChapterIndex } from '../engine/store'

interface ChapterOverlaysProps {
  copy: MangaCopy
  activeChapter: ChapterIndex
  focusedArchive: ArchiveIndex
  inspectedArchive: ArchiveIndex
  domainExpanded: boolean
  finaleActive: boolean
  matterLaunched: boolean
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
  onInspectArchive,
  onExpandDomain,
  onReturnTop,
}: ChapterOverlaysProps) {
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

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
    <main id="main-content" className="chapter-stage">
      {/* CH.01 LIVING MANGA COVER */}
      <section className={`chapter-layer ch1 ${showCh1 ? 'is-visible' : ''}`} aria-hidden={!showCh1}>
        <div className="ch1__row">
          <div>
            <div className="ch1__stamps">
              <span className="ch1__stamp">{copy.ch1.stamp}</span>
              <span className="ch1__jp">{copy.ch1.jpStamp}</span>
            </div>
            <h1 className="ch1__title">{copy.ch1.title}</h1>
            <p className="ch1__sub">{copy.ch1.sub}</p>
          </div>
          <div className="ch1__cue">
            <span>{copy.ch1.cue}</span>
            <span className="ch1__cue-bar" />
          </div>
        </div>
      </section>

      {/* CH.02 36-SHARD SHATTERED SPREAD */}
      <section className={`chapter-layer ch2 ${showCh2 ? 'is-visible' : ''}`} aria-hidden={!showCh2}>
        <span className="ch2__tag">{copy.ch2.chapterTag}</span>
        <h2 className="ch2__title">{copy.ch2.title}</h2>
        <p className="ch2__line">{copy.ch2.line}</p>
        <span className="ch2__hint">{copy.ch2.hint}</span>
      </section>

      {/* CH.03 ARCHIVE PANELS */}
      <section className={`chapter-layer ch3 ${showCh3 ? 'is-visible' : ''}`} aria-hidden={!showCh3}>
        {activeSpec && (
          <div
            className={`ch3__caption ${
              activeSpec.index === 1 ? 'ch3__caption--left' : 'ch3__caption--right'
            }`}
          >
            <span className="ch3__code">
              {activeSpec.code} / {copy.ch3.hint}
            </span>
            <h2 className="ch3__title">{activeSpec.title}</h2>
            <p className="ch3__sub">{activeSpec.subtitle}</p>
            <div className="ch3__actions">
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

      {/* CH.04 DOMAIN EXPANSION & PLAYABLE BLACK HOLE SANDBOX */}
      <section className={`chapter-layer ${showCh4 ? 'is-visible' : ''}`} aria-hidden={!showCh4}>
        <div className={`ch4-mudra ${domainExpanded ? 'is-hidden' : ''}`}>
          <span className="ch2__tag">{copy.ch4.chapterTag}</span>
          <h2 className="ch4-mudra__title">{copy.ch4.title}</h2>
          <p className="ch4-mudra__sub">{copy.ch4.sub}</p>
          <button
            type="button"
            className="manga-btn manga-btn--solid"
            onClick={onExpandDomain}
          >
            {copy.ch4.button}
          </button>
        </div>

        {domainExpanded && (
          <p className={`ch4__whisper ${matterLaunched ? 'is-dim' : ''}`}>
            {copy.ch4.whisper}
          </p>
        )}
      </section>

      {/* CH.05 ECLIPSE FINALE */}
      <section className={`chapter-layer ch5 ${showCh5 ? 'is-visible' : ''}`} aria-hidden={!showCh5}>
        <div className="ch5__inner">
          <div>
            <p className="ch5__stamp">{copy.ch5.stamp}</p>
            <h2 className="ch5__title">{copy.ch5.title}</h2>
          </div>
          <div className="ch5__actions">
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

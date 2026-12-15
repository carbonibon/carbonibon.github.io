import gsap from 'gsap'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Lang, StudioCopy } from '../content/copy'
import { studioSound } from '../engine/sound'
import { studioState } from '../engine/store'
import type { ArtifactIndex, MovementIndex } from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'

interface ChapterOverlaysProps {
  lang: Lang
  ready: boolean
  copy: StudioCopy
  activeMovement: MovementIndex
  focusedArtifact: ArtifactIndex
  inspectedArtifact: ArtifactIndex
  finaleActive: boolean
  onInspectArtifact: (index: 0 | 1 | 2) => void
  onJumpToProgress: (progress: number) => void
  onReturnTop: () => void
}

interface LineRevealProps {
  text: string
  className?: string
}

function LineReveal({ text, className }: LineRevealProps) {
  return (
    <span className={`line-reveal ${className ?? ''}`}>
      <span className="line-reveal__inner" data-line-reveal>
        {text}
      </span>
    </span>
  )
}

interface ProgressTextProps {
  text: string
  startProgress: number
  endProgress: number
  dimOpacity?: number
}

function ProgressText({
  text,
  startProgress,
  endProgress,
  dimOpacity = 0.48,
}: ProgressTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null)
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([])
  const lastOpacitiesRef = useRef<Float32Array>(new Float32Array(0))

  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text])

  useEffect(() => {
    wordRefs.current.length = words.length
    lastOpacitiesRef.current = new Float32Array(words.length).fill(-1)
    let wasScrubbing = false

    const offUi = onFrame(() => {
      const container = containerRef.current
      if (!container) return

      const p = studioState.smoothScroll
      const isScrubbing = p >= startProgress - 0.04 && p <= endProgress + 0.04
      if (isScrubbing !== wasScrubbing) {
        wasScrubbing = isScrubbing
        if (isScrubbing) {
          container.setAttribute('data-scrubbing', '')
        } else {
          container.removeAttribute('data-scrubbing')
        }
      }

      const count = words.length
      if (count === 0) return

      const prevCache = lastOpacitiesRef.current
      if (studioState.reducedMotion) {
        for (let i = 0; i < count; i++) {
          if (prevCache[i] !== 1) {
            const el = wordRefs.current[i]
            if (el) {
              el.style.opacity = '1'
              prevCache[i] = 1
            }
          }
        }
        return
      }

      const span = Math.max(0.001, endProgress - startProgress)
      const t = Math.max(0, Math.min(1, (p - startProgress) / span))
      const windowWidth = Math.min(0.28, 2.2 / Math.max(count, 1))
      const denom = Math.max(count - 1, 1)

      for (let i = 0; i < count; i++) {
        const wordStart = (i / denom) * (1 - windowWidth)
        const local = Math.max(0, Math.min(1, (t - wordStart) / windowWidth))
        const opacity = dimOpacity + (1 - dimOpacity) * local
        const prev = prevCache[i] ?? -1
        if (Math.abs(opacity - prev) > 0.004) {
          const el = wordRefs.current[i]
          if (el) {
            el.style.opacity = opacity.toFixed(3)
            prevCache[i] = opacity
          }
        }
      }
    }, ORDER.UI)

    return () => {
      offUi()
      containerRef.current?.removeAttribute('data-scrubbing')
    }
  }, [words, startProgress, endProgress, dimOpacity])

  return (
    <p className="progress-text">
      <span className="sr-only">{text}</span>
      <span ref={containerRef} className="progress-text__visual" aria-hidden="true">
        {words.map((word, idx) => (
          <span key={`${idx}-${word}`} className="progress-text__token">
            <span
              ref={(el) => {
                wordRefs.current[idx] = el
              }}
              className="progress-text__word"
              style={{ opacity: dimOpacity }}
            >
              {word}
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </p>
  )
}

export function ChapterOverlays({
  lang,
  ready,
  copy,
  activeMovement,
  focusedArtifact,
  inspectedArtifact,
  finaleActive,
  onInspectArtifact,
  onJumpToProgress,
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

  // Bruno-Arizio upward overflow-masked line reveals via scoped gsap.context
  useEffect(() => {
    const el = stageRef.current
    if (!el || !ready || studioState.reducedMotion || inspectedArtifact >= 0) return

    const ctx = gsap.context(() => {
      const lineTargets = el.querySelectorAll('.movement-layer.is-visible [data-line-reveal]')
      if (lineTargets.length > 0) {
        gsap.fromTo(
          lineTargets,
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.07,
            ease: 'power4.out',
            overwrite: 'auto',
            clearProps: 'transform',
          },
        )
      }

      const fadeTargets = el.querySelectorAll('.movement-layer.is-visible [data-fade-reveal]')
      if (fadeTargets.length > 0) {
        gsap.fromTo(
          fadeTargets,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            delay: 0.1,
            stagger: 0.05,
            ease: 'power3.out',
            overwrite: 'auto',
            clearProps: 'transform,opacity',
          },
        )
      }
    }, stageRef)

    return () => ctx.revert()
  }, [ready, lang, activeMovement, focusedArtifact, finaleActive, inspectedArtifact])

  const handleCopy = () => {
    void navigator.clipboard?.writeText('carbonibon')
    studioSound.playTick()
    setCopied(true)
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current)
    }
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800)
  }

  const hideOverlays = inspectedArtifact >= 0
  const showHero = activeMovement === 0 && !hideOverlays
  const showArch = activeMovement === 1 && !hideOverlays
  const showArtifacts = activeMovement === 2 && !hideOverlays
  const showHorizon = activeMovement === 3 && !finaleActive && !hideOverlays
  const showFinale = finaleActive && !hideOverlays

  const activeSpec =
    focusedArtifact === 0 || focusedArtifact === 1 || focusedArtifact === 2
      ? copy.artifacts.items[focusedArtifact]
      : copy.artifacts.items[0]

  const captionSideClass =
    activeSpec.index === 1 ? 'artifact-caption--left' : 'artifact-caption--right'

  return (
    <main ref={stageRef} id="main-content" className="movement-stage">
      {/* MOVEMENT I: MATTER (0.00 - 0.24) */}
      <section
        className={`movement-layer mov-hero ${showHero ? 'is-visible' : ''}`}
        aria-hidden={!showHero}
      >
        <div className="mov-hero__row">
          <div className="mov-hero__lockup">
            <p className="mov-hero__index" data-fade-reveal>
              {copy.hero.index}
            </p>
            <h1 className="mov-hero__title" key={`hero-${lang}`}>
              <LineReveal text={copy.hero.title} />
            </h1>
            <p className="mov-hero__lead" data-fade-reveal>
              {copy.hero.lead}
            </p>
          </div>

          <div className="mov-hero__cue" data-fade-reveal>
            <span>{copy.hero.cue}</span>
            <span className="mov-hero__cue-rule" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* MOVEMENT II: ARCHITECTURE (0.24 - 0.48) */}
      <section
        className={`movement-layer mov-arch ${showArch ? 'is-visible' : ''}`}
        aria-hidden={!showArch}
      >
        <div className="mov-arch__row">
          <div className="mov-arch__column">
            <h2 className="mov-arch__heading" key={`arch-${lang}`}>
              <LineReveal text={copy.architecture.heading} />
            </h2>

            <ProgressText
              key={`manifesto-${lang}`}
              text={copy.architecture.manifesto}
              startProgress={0.25}
              endProgress={0.45}
              dimOpacity={0.48}
            />

            <dl className="arch-specs" data-fade-reveal>
              {copy.architecture.metrics.map((metric) => (
                <div key={metric.k} className="arch-specs__row">
                  <dt className="arch-specs__key">{metric.k}</dt>
                  <dd className="arch-specs__val">{metric.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mov-arch__hint" data-fade-reveal>
            {copy.architecture.hint}
          </p>
        </div>
      </section>

      {/* MOVEMENT III: ARTIFACTS (0.48 - 0.78) */}
      <section
        className={`movement-layer mov-artifacts ${showArtifacts ? 'is-visible' : ''}`}
        aria-hidden={!showArtifacts}
      >
        <div
          key={`caption-${lang}-${activeSpec.index}`}
          className={`artifact-caption ${captionSideClass}`}
        >
          <p className="artifact-caption__meta" data-fade-reveal>
            <span>{activeSpec.code}</span>
            <span aria-hidden="true">·</span>
            <span>{activeSpec.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activeSpec.year}</span>
          </p>

          <h2 className="artifact-caption__title">
            <LineReveal text={activeSpec.title} />
          </h2>

          <p className="artifact-caption__sub" data-fade-reveal>
            {activeSpec.subtitle}
          </p>

          <div className="artifact-caption__actions" data-fade-reveal>
            <button
              type="button"
              className="studio-btn studio-btn--solid actionable actionable-no-underline"
              onClick={() => onInspectArtifact(activeSpec.index)}
            >
              {copy.artifacts.inspect}
            </button>
            {activeSpec.liveUrl && (
              <a
                className="studio-btn actionable actionable-no-underline"
                href={activeSpec.liveUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => studioSound.playTick()}
              >
                {copy.artifacts.live} ↗
              </a>
            )}
          </div>
        </div>

        {/* Basement-style Brutalist 3-Row Project Index Strip */}
        <div className="artifact-index" aria-label={copy.artifacts.heading}>
          {copy.artifacts.items.map((item) => {
            const isActive = focusedArtifact === item.index
            return (
              <button
                key={item.index}
                type="button"
                className={`artifact-index__row with-dots ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => {
                  if (isActive) {
                    onInspectArtifact(item.index)
                  } else {
                    studioSound.playTick()
                    onJumpToProgress(item.scrollAnchor)
                  }
                }}
              >
                <span className="artifact-index__hatch with-diagonal-lines" aria-hidden="true" />
                <span className="artifact-index__code">{item.code}</span>
                <span className="artifact-index__title">{item.title}</span>
                <span className="artifact-index__category">{item.category}</span>
                <span className="artifact-index__year">{item.year}</span>
                <span className="artifact-index__cta actionable actionable-no-underline">
                  {isActive ? `${copy.artifacts.inspect} ↗` : '→'}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* MOVEMENT IV: HORIZON (0.78 - 0.92) */}
      <section
        className={`movement-layer mov-horizon ${showHorizon ? 'is-visible' : ''}`}
        aria-hidden={!showHorizon}
      >
        <div className="mov-horizon__lockup">
          <h2 className="mov-horizon__title" key={`horizon-${lang}`}>
            <LineReveal text={copy.horizon.title} />
          </h2>
          <p className="mov-horizon__sub" data-fade-reveal>
            {copy.horizon.subtitle}
          </p>
          <p className="mov-horizon__hint" data-fade-reveal>
            {copy.horizon.hint}
          </p>
        </div>
      </section>

      {/* FINALE: SILENT ECLIPSE (0.92 - 1.00) */}
      <section
        className={`movement-layer mov-finale ${showFinale ? 'is-visible' : ''}`}
        aria-hidden={!showFinale}
      >
        <div className="mov-finale__row">
          <div className="mov-finale__lockup">
            <p className="mov-finale__footnote" data-fade-reveal>
              {copy.finale.footnote}
            </p>
            <h2 className="mov-finale__title" key={`finale-${lang}`}>
              <LineReveal text={copy.finale.title} />
            </h2>
          </div>

          <div className="mov-finale__actions" data-fade-reveal>
            <a
              className="studio-btn studio-btn--solid actionable actionable-no-underline"
              href="https://github.com/carbonibon"
              target="_blank"
              rel="noreferrer"
              onClick={() => studioSound.playTick()}
            >
              {copy.finale.github} ↗
            </a>
            <button
              type="button"
              className="studio-btn actionable actionable-no-underline"
              onClick={handleCopy}
            >
              {copied ? copy.finale.copied : copy.finale.copy}
            </button>
            <button
              type="button"
              className="studio-btn actionable actionable-no-underline"
              onClick={onReturnTop}
            >
              {copy.finale.replay} ↑
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

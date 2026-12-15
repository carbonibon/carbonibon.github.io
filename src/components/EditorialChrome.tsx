import { useCallback, useEffect, useRef } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import type { Lang, StudioCopy } from '../content/copy'
import { studioSound } from '../engine/sound'
import { studioState } from '../engine/store'
import type { MovementIndex, VisualMode } from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'

interface EditorialChromeProps {
  lang: Lang
  visualMode: VisualMode
  soundEnabled: boolean
  activeMovement: MovementIndex
  inspectorOpen: boolean
  copy: StudioCopy['chrome']
  onChangeLang: (lang: Lang) => void
  onChangeMode: (mode: VisualMode) => void
  onToggleSound: () => void
  onJumpMovement: (progress: number) => void
  onScrubProgress: (progress: number) => void
}

const MOVEMENT_ANCHORS = [0, 0.34, 0.54, 0.86] as const
const MODES: readonly VisualMode[] = ['studio', 'noir', 'wire'] as const

export function EditorialChrome({
  lang,
  visualMode,
  soundEnabled,
  activeMovement,
  inspectorOpen,
  copy,
  onChangeLang,
  onChangeMode,
  onToggleSound,
  onJumpMovement,
  onScrubProgress,
}: EditorialChromeProps) {
  const innerRef = useRef<HTMLDivElement | null>(null)
  const thumbRef = useRef<HTMLDivElement | null>(null)
  const innerHeightRef = useRef(0)
  const thumbHeightRef = useRef(72)
  const dragOffsetRef = useRef<number | null>(null)
  const onScrubRef = useRef(onScrubProgress)
  onScrubRef.current = onScrubProgress

  // Measure scrollbar track & thumb dimensions with ResizeObserver (zero React state churn)
  useEffect(() => {
    const inner = innerRef.current
    const thumb = thumbRef.current
    if (!inner || !thumb) return

    const measure = () => {
      innerHeightRef.current = inner.clientHeight
      thumbHeightRef.current = thumb.clientHeight || 72
    }
    measure()

    const ro = new ResizeObserver(measure)
    ro.observe(inner)
    ro.observe(thumb)

    return () => ro.disconnect()
  }, [])

  // Satus-style imperative scrollbar thumb updates on ORDER.UI (zero React re-renders)
  useEffect(() => {
    let lastAriaValue = -1

    return onFrame(() => {
      const thumb = thumbRef.current
      if (!thumb) return

      const progress = Math.max(0, Math.min(1, studioState.smoothScroll))
      const travel = Math.max(0, innerHeightRef.current - thumbHeightRef.current)
      thumb.style.transform = `translate3d(0, ${(progress * travel).toFixed(2)}px, 0)`

      const rounded = Math.round(progress * 100)
      if (rounded !== lastAriaValue) {
        lastAriaValue = rounded
        thumb.setAttribute('aria-valuenow', String(rounded))
      }
    }, ORDER.UI)
  }, [])

  // Window pointer drag handlers for interactive scrollbar (with pointercancel guard)
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const offset = dragOffsetRef.current
      const inner = innerRef.current
      if (offset === null || !inner) return

      e.preventDefault()
      const rect = inner.getBoundingClientRect()
      const travel = Math.max(1, rect.height - thumbHeightRef.current)
      const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top - offset) / travel))
      onScrubRef.current(ratio)
    }

    const endDrag = () => {
      if (dragOffsetRef.current === null) return
      dragOffsetRef.current = null
      document.documentElement.classList.remove('scrollbar-grabbing')
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: false })
    window.addEventListener('pointerup', endDrag)
    window.addEventListener('pointercancel', endDrag)

    return () => {
      endDrag()
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', endDrag)
      window.removeEventListener('pointercancel', endDrag)
    }
  }, [])

  const handleThumbPointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    e.stopPropagation()
    e.preventDefault()
    const thumb = thumbRef.current
    if (!thumb) return
    const rect = thumb.getBoundingClientRect()
    dragOffsetRef.current = e.clientY - rect.top
    document.documentElement.classList.add('scrollbar-grabbing')
    studioSound.playTick()
  }, [])

  const handleTrackPointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const inner = innerRef.current
    if (!inner) return
    if (e.target === thumbRef.current) return

    e.preventDefault()
    const rect = inner.getBoundingClientRect()
    const thumbH = thumbHeightRef.current
    const travel = Math.max(1, rect.height - thumbH)
    const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top - thumbH * 0.5) / travel))

    dragOffsetRef.current = thumbH * 0.5
    document.documentElement.classList.add('scrollbar-grabbing')
    studioSound.playTick()
    onScrubRef.current(ratio)
  }, [])

  const handleThumbKeyDown = useCallback((e: ReactKeyboardEvent<HTMLDivElement>) => {
    let delta = 0
    if (e.key === 'ArrowDown') delta = 0.04
    else if (e.key === 'ArrowUp') delta = -0.04
    else if (e.key === 'PageDown') delta = 0.14
    else if (e.key === 'PageUp') delta = -0.14
    else if (e.key === 'Home') {
      e.preventDefault()
      onScrubRef.current(0)
      return
    } else if (e.key === 'End') {
      e.preventDefault()
      onScrubRef.current(1)
      return
    } else {
      return
    }

    e.preventDefault()
    const next = Math.max(0, Math.min(1, studioState.scrollProgress + delta))
    onScrubRef.current(next)
  }, [])

  return (
    <header className="chrome" aria-label="Site controls">
      <div className="chrome__bar">
        <button
          type="button"
          className="chrome__brand actionable actionable-no-underline"
          onClick={() => onJumpMovement(0)}
        >
          {copy.brand}
        </button>

        <div className="chrome__controls">
          <div className="chrome__switch" role="group" aria-label="Render mode">
            {MODES.map((mode, idx) => (
              <span key={mode} className="chrome__switch-item">
                {idx > 0 && (
                  <span className="chrome__sep" aria-hidden="true">
                    /
                  </span>
                )}
                <button
                  type="button"
                  className={`chrome__btn actionable ${visualMode === mode ? 'is-active' : ''}`}
                  aria-pressed={visualMode === mode}
                  onClick={() => onChangeMode(mode)}
                >
                  {copy.modes[mode]}
                </button>
              </span>
            ))}
          </div>

          <div className="chrome__switch" role="group" aria-label="Language">
            <button
              type="button"
              className={`chrome__btn actionable ${lang === 'en' ? 'is-active' : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
            >
              EN
            </button>
            <span className="chrome__sep" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              className={`chrome__btn actionable ${lang === 'tr' ? 'is-active' : ''}`}
              aria-pressed={lang === 'tr'}
              onClick={() => onChangeLang('tr')}
            >
              TR
            </button>
          </div>

          {/* Basement 5-bar SVG equalizer sound toggle (muted by default) */}
          <button
            type="button"
            className={`chrome__sound actionable actionable-no-underline ${soundEnabled ? 'is-playing' : ''}`}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? copy.soundOn : copy.soundOff}
            title={soundEnabled ? copy.soundOn : copy.soundOff}
            onClick={onToggleSound}
          >
            <svg
              className="chrome__eq"
              width="22"
              height="15"
              viewBox="0 0 22 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect className="chrome__eq-bar chrome__eq-bar--1" x="0" y="1.5" width="2" height="12" fill="currentColor" />
              <rect className="chrome__eq-bar chrome__eq-bar--2" x="5" y="1.5" width="2" height="12" fill="currentColor" />
              <rect className="chrome__eq-bar chrome__eq-bar--3" x="10" y="1.5" width="2" height="12" fill="currentColor" />
              <rect className="chrome__eq-bar chrome__eq-bar--4" x="15" y="1.5" width="2" height="12" fill="currentColor" />
              <rect className="chrome__eq-bar chrome__eq-bar--5" x="20" y="1.5" width="2" height="12" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>

      {/* Subtle architectural corner crop marks */}
      <span className="crop-mark crop-mark--tl" aria-hidden="true">+</span>
      <span className="crop-mark crop-mark--tr" aria-hidden="true">+</span>
      <span className="crop-mark crop-mark--bl" aria-hidden="true">+</span>
      <span className="crop-mark crop-mark--br" aria-hidden="true">+</span>

      {/* Left vertical Roman movement rail */}
      <nav
        className={`chrome__movements ${inspectorOpen ? 'is-hidden' : ''}`}
        aria-label="Movements"
      >
        {copy.movements.map((roman, idx) => (
          <button
            key={roman}
            type="button"
            className={`chrome__mov-btn actionable actionable-no-underline ${activeMovement === idx ? 'is-active' : ''}`}
            aria-current={activeMovement === idx ? 'step' : undefined}
            aria-label={`${roman} ${copy.movementTitles[idx]}`}
            title={copy.movementTitles[idx]}
            onClick={() => onJumpMovement(MOVEMENT_ANCHORS[idx] ?? 0)}
          >
            <span className="chrome__mov-roman">{roman}</span>
            <span className="chrome__mov-label">{copy.movementTitles[idx]}</span>
          </button>
        ))}
      </nav>

      {/* Satus-style Interactive ARIA Draggable Lenis Scrollbar */}
      <div
        className={`studio-scrollbar ${inspectorOpen ? 'is-hidden' : ''}`}
        onPointerDown={handleTrackPointerDown}
      >
        <div ref={innerRef} className="studio-scrollbar__inner">
          <div className="studio-scrollbar__track" aria-hidden="true" />
          <div
            ref={thumbRef}
            className="studio-scrollbar__thumb"
            role="scrollbar"
            aria-label="Page scroll position"
            aria-controls="main-content"
            aria-orientation="vertical"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
            tabIndex={0}
            onPointerDown={handleThumbPointerDown}
            onKeyDown={handleThumbKeyDown}
          />
        </div>
      </div>
    </header>
  )
}

import { useEffect, useRef } from 'react'
import type { StudioCopy } from '../content/copy'
import { studioState } from '../engine/store'
import type { CursorHintKey } from '../engine/store'
import { ORDER, onFrame } from '../engine/ticker'

interface ContextualCursorProps {
  copy: StudioCopy['cursor']
  inspectorOpen: boolean
}

const CURSOR_OFFSET = 16
const EDGE_PADDING = 12
const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, [role="button"], [role="scrollbar"], .inspector__ledger, .chrome__bar, .chrome__movements, .artifact-index'

/**
 * Show the bracketed contextual badge strictly when the user is actively
 * inspecting a live 3D artifact (orbit stage) or actively hovering an artifact
 * hit volume — keeping every resting editorial composition museum-clean.
 */
function resolveHintKey(inspectorOpen: boolean): CursorHintKey {
  if (inspectorOpen || studioState.inspectedArtifact >= 0) {
    return 'orbit'
  }
  if (studioState.finaleActive) {
    return 'none'
  }
  if (studioState.hoveredArtifact >= 0) {
    return 'inspect'
  }
  return 'none'
}

export function ContextualCursor({ copy, inspectorOpen }: ContextualCursorProps) {
  const badgeRef = useRef<HTMLDivElement | null>(null)
  const copyRef = useRef(copy)
  const inspectorRef = useRef(inspectorOpen)

  copyRef.current = copy
  inspectorRef.current = inspectorOpen

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (!finePointer || coarsePointer) return

    let targetX = -200
    let targetY = -200
    let currentX = -200
    let currentY = -200
    let lastClientX = -999
    let lastClientY = -999
    let lastScrollProgress = studioState.scrollProgress
    let hasMoved = false
    let movedSinceScroll = false
    let insideWindow = false
    let overInteractive = false
    let cachedW = 140
    let cachedH = 24
    let lastText = ''
    let lastVisible = false

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      insideWindow = true

      const movedDist = Math.hypot(e.clientX - lastClientX, e.clientY - lastClientY)
      lastClientX = e.clientX
      lastClientY = e.clientY
      targetX = e.clientX
      targetY = e.clientY

      const target = e.target
      overInteractive =
        target instanceof Element && target.closest(INTERACTIVE_SELECTOR) !== null

      if (!hasMoved) {
        hasMoved = true
        movedSinceScroll = true
        currentX = targetX + CURSOR_OFFSET
        currentY = targetY + CURSOR_OFFSET
      } else if (movedDist > 1.5) {
        movedSinceScroll = true
      }
    }

    const handlePointerLeave = () => {
      insideWindow = false
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)
    window.addEventListener('blur', handlePointerLeave)

    const offUi = onFrame((_, deltaMs) => {
      const el = badgeRef.current
      if (!el) return

      const scrollDelta = Math.abs(studioState.scrollProgress - lastScrollProgress)
      if (scrollDelta > 0.002) {
        lastScrollProgress = studioState.scrollProgress
        if (!inspectorRef.current && studioState.inspectedArtifact < 0) {
          movedSinceScroll = false
        }
      }

      const isScrollingFast =
        Math.abs(studioState.scrollVelocity) > 0.35 || studioState.smoothVelocity > 0.05

      const hintKey = resolveHintKey(inspectorRef.current)
      const isInspecting = inspectorRef.current || studioState.inspectedArtifact >= 0
      const shouldShow =
        studioState.ready &&
        hasMoved &&
        insideWindow &&
        !overInteractive &&
        hintKey !== 'none' &&
        (isInspecting || (movedSinceScroll && !isScrollingFast))

      if (shouldShow) {
        const labelText = `[${copyRef.current[hintKey]}]`
        if (labelText !== lastText) {
          lastText = labelText
          el.textContent = labelText
          cachedW = el.offsetWidth || 140
          cachedH = el.offsetHeight || 24
        }

        const vw = window.innerWidth
        const vh = window.innerHeight

        const desiredX = targetX + CURSOR_OFFSET
        const desiredY = targetY + CURSOR_OFFSET
        const flippedX = targetX - CURSOR_OFFSET - cachedW
        const flippedY = targetY - CURSOR_OFFSET - cachedH

        const destX =
          desiredX + cachedW + EDGE_PADDING > vw ? Math.max(EDGE_PADDING, flippedX) : desiredX
        const destY =
          desiredY + cachedH + EDGE_PADDING > vh ? Math.max(EDGE_PADDING, flippedY) : desiredY

        const dtSec = Math.min(Math.max(deltaMs * 0.001, 0), 0.05)
        const lerp = studioState.reducedMotion ? 1 : 1 - Math.exp(-dtSec * 22)

        currentX += (destX - currentX) * lerp
        currentY += (destY - currentY) * lerp

        el.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`
      }

      if (shouldShow !== lastVisible) {
        lastVisible = shouldShow
        el.classList.toggle('is-visible', shouldShow)
      }
    }, ORDER.UI)

    return () => {
      offUi()
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('blur', handlePointerLeave)
    }
  }, [])

  return <div ref={badgeRef} className="contextual-cursor" aria-hidden="true" />
}

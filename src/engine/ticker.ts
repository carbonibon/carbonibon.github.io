import Tempus from 'tempus'

export const ORDER = {
  SCROLL: 0,
  TIMELINE: 1,
  SIM: 2,
  RENDER: 3,
  HUD: 4,
} as const

export type TickerOrder = (typeof ORDER)[keyof typeof ORDER]
export type FrameCallback = (timeMs: number, deltaMs: number) => void

/**
 * Registers a frame callback on the single unified Tempus RAF loop.
 * Returns an unsubscribe function that safely cleans up on unmount.
 */
export function onFrame(callback: FrameCallback, order: TickerOrder): () => void {
  const dispose = Tempus.add(
    ({ time, deltaTime }) => {
      const safeDelta = Number.isFinite(deltaTime) ? Math.min(Math.max(deltaTime, 0.5), 50) : 16.67
      callback(time, safeDelta)
    },
    { order },
  )
  return () => {
    if (typeof dispose === 'function') {
      dispose()
    }
  }
}

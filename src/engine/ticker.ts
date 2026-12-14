import Tempus from 'tempus'

export const ORDER = {
  SCROLL: 0,
  CAMERA: 1,
  RENDER: 2,
  UI: 3,
} as const

export type TickerOrder = (typeof ORDER)[keyof typeof ORDER]
export type FrameCallback = (timeMs: number, deltaMs: number) => void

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

import Tempus from 'tempus'

/**
 * Deterministic single-RAF Tempus priority order (inspired by darkroomengineering/satus):
 * Lenis scroll -> Studio camera -> GPGPU simulation -> Mirror+Scene+Post render -> Imperative DOM UI
 */
export const ORDER = {
  SCROLL: 0,
  CAMERA: 1,
  SIM: 2,
  RENDER: 3,
  UI: 4,
} as const

export type FrameCallback = (timeMs: number, deltaMs: number) => void

export function onFrame(cb: FrameCallback, order: number): () => void {
  const dispose = Tempus.add(
    (state) => {
      cb(state.time, state.deltaTime)
    },
    { order },
  )

  return () => {
    if (typeof dispose === 'function') {
      dispose()
    }
  }
}

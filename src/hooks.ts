import { useSyncExternalStore } from 'react'

const subscribe = (cb: () => void) => {
  window.addEventListener('resize', cb)
  window.addEventListener('orientationchange', cb)
  return () => {
    window.removeEventListener('resize', cb)
    window.removeEventListener('orientationchange', cb)
  }
}

// Phones resize the viewport when the address bar hides; ignore small height changes so
// layouts based on height don't jump while scrolling.
let last = { w: 0, h: 0, key: '' }
const snapshot = () => {
  const w = window.innerWidth
  const h = window.innerHeight
  if (w !== last.w || Math.abs(h - last.h) > 120) last = { w, h, key: `${w}x${h}` }
  return last.key
}

/** Viewport size in px, updated on resize/rotation. */
export function useViewport() {
  const key = useSyncExternalStore(subscribe, snapshot, () => '1440x900')
  const [w, h] = key.split('x').map(Number)
  return { w, h, narrow: w < 760 }
}

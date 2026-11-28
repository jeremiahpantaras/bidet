import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react'
import type { Photo } from '../content'
import { Frame, RevealLines } from './Bits'

const tilt = [-6, 4, -3, 7, -5, 2, -7, 5, -2, 6]
const drift = [-3, 4, -2, 3, -4, 2, -1, 4, -3, 1]

function Polaroid({ photo, i, n, p, list }: { photo: Photo; i: number; n: number; p: MotionValue<number>; list: Photo[] }) {
  const start = (i / n) * 0.92
  const end = start + 0.92 / n
  const y = useTransform(p, [start, end], ['115vh', '0vh'])
  const rotate = useTransform(p, [start, end], [tilt[i % tilt.length] * 4, tilt[i % tilt.length]])
  const x = useTransform(p, [start, end], [`${drift[i % drift.length] * 6}vw`, `${drift[i % drift.length]}vw`])
  return (
    <motion.div className="polaroid" style={{ y, rotate, x, zIndex: i }}>
      <Frame photo={photo} list={list} index={i} />
      <div className="mono">
        <span>№ {String(i + 1).padStart(2, '0')}</span>
        <span>sunday</span>
      </div>
    </motion.div>
  )
}

/** Polaroids land one by one on a pile as you scroll. */
export function Deck({ photos, title, caption }: { photos: Photo[]; title: string[]; caption: string }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [count, setCount] = useState(0)
  const n = photos.length
  useMotionValueEvent(p, 'change', (v) => {
    const c = Math.min(n, Math.max(0, Math.floor((v / 0.92) * n + 0.35)))
    setCount(c)
  })

  return (
    <section ref={ref} className="deck" style={{ height: `${100 + n * 42}vh` }}>
      <div className="deck-stage">
        <div className="deck-copy">
          <div className="count" aria-label={`${count} of ${n}`}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={count}
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                {String(count).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
            <span style={{ color: 'var(--ink-3)', fontSize: '0.35em', alignSelf: 'flex-end', marginLeft: 10, letterSpacing: '-0.03em' }}>
              /{String(n).padStart(2, '0')}
            </span>
          </div>
          <RevealLines lines={title} as="h3" className="deck-title" />
          <p>{caption}</p>
        </div>
        <div className="deck-pile">
          {photos.map((ph, i) => (
            <Polaroid key={ph.id} photo={ph} i={i} n={n} p={p} list={photos} />
          ))}
        </div>
      </div>
    </section>
  )
}

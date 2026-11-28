import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import type { Photo } from '../content'
import { Frame, RevealLines } from './Bits'

/** Two columns sliding past each other in opposite directions. */
export function Pairs({ left, right, kicker, title }: { left: Photo[]; right: Photo[]; kicker: string; title: string[] }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const up = useTransform(p, [0, 1], ['10%', '-62%'])
  const down = useTransform(p, [0, 1], ['-62%', '10%'])
  const all = [...left, ...right]
  return (
    <section ref={ref} className="pairs">
      <div className="pairs-stage">
        <motion.div className="pairs-col" style={{ y: up }}>
          {left.map((ph, i) => (
            <Frame key={ph.id} photo={ph} list={all} index={i} />
          ))}
        </motion.div>
        <div className="pairs-mid">
          <div>
            <span className="mono">Ch. 08 — {kicker}</span>
            <RevealLines lines={title.map((t, i) => (i === 1 ? <span className="rose">{t}</span> : t))} />
          </div>
        </div>
        <motion.div className="pairs-col" style={{ y: down }}>
          {right.map((ph, i) => (
            <Frame key={ph.id} photo={ph} list={all} index={left.length + i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

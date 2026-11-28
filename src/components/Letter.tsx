import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { names } from '../content'
import { DrawnHeart } from './Bits'

function Word({ text, hi, range, p }: { text: string; hi: boolean; range: [number, number]; p: MotionValue<number> }) {
  const opacity = useTransform(p, range, [0.14, 1])
  const y = useTransform(p, range, [6, 0])
  return (
    <motion.span className={`w ${hi ? 'hi' : ''}`} style={{ opacity, y }}>
      {text}
    </motion.span>
  )
}

/** The letter fades in word by word as you scroll. Wrap words in *stars* to tint them pink. */
export function Letter({ text }: { text: string }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const words = text.split(/\s+/).map((w) => {
    const m = w.match(/^\*(.+)\*([.,!?—]*)$/)
    return m ? { text: m[1] + m[2], hi: true } : { text: w, hi: false }
  })
  const n = words.length
  const signOpacity = useTransform(p, [0.86, 0.95], [0, 1])

  return (
    <section ref={ref} className="letter" data-chapter="letter">
      <div className="letter-stage">
        <div className="mono" style={{ marginBottom: '5vh', color: 'var(--rose-deep)' }}>
          A letter — read it slowly
        </div>
        <p className="letter-body">
          {words.map((w, i) => {
            const start = (i / n) * 0.82 + 0.02
            return <Word key={i} text={w.text} hi={w.hi} p={p} range={[start, start + 0.06]} />
          })}
        </p>
        <motion.div className="letter-sign" style={{ opacity: signOpacity }}>
          <DrawnHeart size={44} />
          <span className="mono">
            Always yours — <span className="rose">{names.from}</span>
          </span>
        </motion.div>
      </div>
    </section>
  )
}

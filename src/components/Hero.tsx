import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { heroStack, names, type Photo } from '../content'
import { ease } from './Bits'

const fan = [
  { x: -36, y: -6, r: -14 },
  { x: -18, y: 8, r: -6 },
  { x: 0, y: -2, r: 1.5 },
  { x: 18, y: 9, r: 7 },
  { x: 36, y: -5, r: 13 },
]
const rest = [-7, 4, -2, 6, -4]

function Card({ photo, i, p }: { photo: Photo; i: number; p: MotionValue<number> }) {
  const f = fan[i]
  const x = useTransform(p, [0, 0.55], ['0vw', `${f.x}vw`])
  const y = useTransform(p, [0, 0.55, 1], ['0vh', `${f.y}vh`, `${f.y - 6}vh`])
  const rotate = useTransform(p, [0, 0.55], [rest[i], f.r])
  const scale = useTransform(p, [0, 0.55], [1, 1.04])
  return (
    <motion.div style={{ x, y, rotate, scale, zIndex: i === 2 ? 2 : 1 }}>
      <motion.div
        className="frame hero-card"
        style={{ backgroundColor: photo.tint }}
        initial={{ y: '70vh', rotate: rest[i] * 3, opacity: 0 }}
        animate={{ y: 0, rotate: 0, opacity: 1 }}
        transition={{ duration: 1.5, ease, delay: 0.35 + i * 0.09 }}
      >
        <img src={photo.sm} alt="" loading="eager" />
      </motion.div>
    </motion.div>
  )
}

function Word({ text, delay, className }: { text: string; delay: number; className?: string }) {
  return (
    <span className="line-mask" style={{ display: 'inline-block' }}>
      {text.split('').map((c, i) => (
        <motion.span
          key={i}
          className={`char ${className ?? ''}`}
          initial={{ y: '110%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 1.2, ease, delay: delay + i * 0.035 }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const leftX = useTransform(p, [0, 0.6], ['0vw', '-62vw'])
  const rightX = useTransform(p, [0, 0.6], ['0vw', '62vw'])
  const metaOpacity = useTransform(p, [0, 0.15], [1, 0])
  const endOpacity = useTransform(p, [0.55, 0.75], [0, 1])
  const endY = useTransform(p, [0.55, 0.8], [30, 0])

  return (
    <section className="hero" ref={ref} data-chapter="start">
      <div className="hero-stage">
        <div className="hero-cards">
          {heroStack.map((ph, i) => (
            <Card key={ph.id} photo={ph} i={i} p={p} />
          ))}
        </div>

        <motion.div className="hero-word" style={{ x: leftX, top: '18vh', left: 'var(--gutter)' }}>
          <Word text="Happy" delay={0.1} />
        </motion.div>
        <motion.div
          className="hero-word"
          style={{ x: rightX, bottom: '24vh', right: 'var(--gutter)', textAlign: 'right' }}
        >
          <Word text="Birthday," delay={0.3} className="rose" />
        </motion.div>

        <motion.div
          className="mono"
          style={{
            position: 'absolute',
            top: 'calc(18vh + clamp(64px, 15vw, 260px) * 0.9)',
            left: 'calc(var(--gutter) + 0.4vw)',
            x: leftX,
            zIndex: 3,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          for <span className="rose">{names.to}</span> — my {names.pet}, my {names.nick}
        </motion.div>

        <motion.div
          style={{ position: 'absolute', bottom: '14vh', textAlign: 'center', opacity: endOpacity, y: endY, zIndex: 3 }}
        >
          <div className="mono" style={{ color: 'var(--ink-2)' }}>
            Another year of you. Here are some of my favourite parts.
          </div>
        </motion.div>

        <motion.div className="hero-meta" style={{ opacity: metaOpacity }}>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 1, ease }}>
            A small album of us, made for your birthday. Scroll slowly — some of it moves.
          </motion.p>
          <motion.div
            className="scroll-cue mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
          >
            Scroll <span className="bar" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

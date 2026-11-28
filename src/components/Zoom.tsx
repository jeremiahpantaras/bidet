import { useRef } from 'react'
import { motion, useMotionTemplate, useScroll, useTransform, type MotionValue } from 'motion/react'
import type { Photo } from '../content'

const ring = [
  { x: -34, y: -22, r: -8 },
  { x: -40, y: 16, r: 5 },
  { x: -12, y: 33, r: -3 },
  { x: 16, y: -33, r: 4 },
  { x: 38, y: -10, r: 9 },
  { x: 30, y: 25, r: -6 },
]

function Satellite({ photo, i, p }: { photo: Photo; i: number; p: MotionValue<number> }) {
  const r = ring[i % ring.length]
  const x = useTransform(p, [0, 0.55], [`${r.x}vw`, `${r.x * 2.1}vw`])
  const y = useTransform(p, [0, 0.55], [`${r.y}vh`, `${r.y * 2.1}vh`])
  const rotate = useTransform(p, [0, 0.55], [r.r, r.r * 2.5])
  const opacity = useTransform(p, [0.3, 0.55], [1, 0])
  return (
    <motion.div
      className="frame zoom-around"
      style={{ x, y, rotate, opacity, translate: '-50% -50%', backgroundColor: photo.tint }}
    >
      <img src={photo.sm} alt="" loading="lazy" />
    </motion.div>
  )
}

/** A small photo opens up into a full-screen one while the others drift away. */
export function Zoom({ hero, around, title, caption }: { hero: Photo; around: Photo[]; title: string[]; caption: string }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const narrow = typeof window !== 'undefined' && window.innerWidth < 760

  const v = useTransform(p, [0.05, 0.6], [narrow ? 28 : 30, 0])
  const h = useTransform(p, [0.05, 0.6], [narrow ? 18 : 38, 0])
  const round = useTransform(p, [0.05, 0.6], [8, 0])
  const clipPath = useMotionTemplate`inset(${v}% ${h}% ${v}% ${h}% round ${round}px)`
  const scale = useTransform(p, [0.05, 0.75], [1.35, 1])
  const copyOpacity = useTransform(p, [0.6, 0.72], [0, 1])
  const copyY = useTransform(p, [0.6, 0.78], [40, 0])
  const shade = useTransform(p, [0.5, 0.7], [0, 1])

  return (
    <section ref={ref} className="zoom">
      <div className="zoom-stage">
        {around.map((ph, i) => (
          <Satellite key={ph.id} photo={ph} i={i} p={p} />
        ))}
        <motion.div className="zoom-hero" style={{ clipPath, backgroundColor: hero.tint }}>
          <motion.img src={hero.src} alt="" style={{ scale }} loading="lazy" />
          <motion.div className="zoom-shade" style={{ opacity: shade }} />
        </motion.div>
        <motion.div className="zoom-copy" style={{ opacity: copyOpacity, y: copyY }}>
          <h3>
            {title.map((t, i) => (
              <span key={i} style={{ display: 'block', color: i === title.length - 1 ? 'var(--rose)' : undefined }}>
                {t}
              </span>
            ))}
          </h3>
          <span className="mono" style={{ maxWidth: 220, textAlign: 'right' }}>
            {caption}
          </span>
        </motion.div>
      </div>
    </section>
  )
}

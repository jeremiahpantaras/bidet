import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import type { Photo } from '../content'
import { Frame, RevealLines } from './Bits'

// left %, top (vh within section), width (vw), parallax speed, tilt
const layout = [
  { l: 4, t: 8, w: 22, s: -40, r: -3 },
  { l: 70, t: 2, w: 20, s: -20, r: 4 },
  { l: 34, t: 40, w: 15, s: -70, r: 2 },
  { l: 78, t: 60, w: 17, s: -55, r: -4 },
  { l: 8, t: 82, w: 18, s: -30, r: 5 },
  { l: 52, t: 98, w: 24, s: -45, r: -2 },
  { l: 26, t: 140, w: 19, s: -25, r: 3 },
  { l: 74, t: 135, w: 18, s: -65, r: 6 },
  { l: 44, t: 175, w: 16, s: -35, r: -5 },
]

function Item({ photo, i, p, list }: { photo: Photo; i: number; p: MotionValue<number>; list: Photo[] }) {
  const L = layout[i % layout.length]
  const y = useTransform(p, [0, 1], ['0vh', `${L.s}vh`])
  const rotate = useTransform(p, [0, 1], [L.r, -L.r])
  return (
    <motion.div
      className="collage-item"
      style={{ left: `min(${L.l}%, calc(100% - clamp(130px, ${L.w}vw, 420px) - 12px))`, top: `${L.t}vh`, width: `clamp(130px, ${L.w}vw, 420px)`, y, rotate }}
    >
      <Frame photo={photo} small list={list} index={i} style={{ aspectRatio: `${photo.w} / ${photo.h}`, borderRadius: 4 }} />
    </motion.div>
  )
}

/** Photos floating past at different speeds around a fixed headline. */
export function Collage({ photos, kicker, title }: { photos: Photo[]; kicker: string; title: string[] }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  return (
    <section ref={ref} className="collage">
      <div className="collage-title">
        <div>
          <span className="mono">Ch. 05 — {kicker}</span>
          <RevealLines lines={title.map((t, i) => (i === 1 ? <span className="rose">{t}</span> : t))} />
        </div>
      </div>
      <div style={{ position: 'absolute', inset: 0 }}>
        {photos.map((ph, i) => (
          <Item key={ph.id} photo={ph} i={i} p={p} list={photos} />
        ))}
      </div>
    </section>
  )
}

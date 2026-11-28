import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import { names, photos, type Photo } from '../content'
import { DrawnHeart, Frame, RevealLines } from './Bits'

function Row({ list, base, offset }: { list: Photo[]; base: number; offset: number }) {
  const x = useMotionValue(offset)
  const track = useRef<HTMLDivElement>(null)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 })
  const boost = useTransform(velocity, [-2000, 0, 2000], [-4, 0, 4], { clamp: false })

  useAnimationFrame((_, delta) => {
    const el = track.current
    if (!el) return
    const half = el.scrollWidth / 2
    const dir = base > 0 ? 1 : -1
    let next = x.get() + (base + dir * Math.abs(boost.get()) * Math.abs(base)) * (delta / 1000)
    // loop seamlessly over two copies of the row
    if (next <= -half) next += half
    if (next > 0) next -= half
    x.set(next)
  })

  return (
    <motion.div ref={track} className="marquee" style={{ x }}>
      {[...list, ...list].map((p, i) => (
        <Frame key={`${p.id}-${i}`} photo={p} small style={{ aspectRatio: `${p.w} / ${p.h}` }} />
      ))}
    </motion.div>
  )
}

const every = (k: number, from: number) => photos.filter((_, i) => i % k === from)

export function Finale() {
  return (
    <section className="finale" data-chapter="finale">
      <RevealLines
        lines={[
          'Happy',
          <>
            birthday, <span className="rose">{names.nick}.</span>
          </>,
        ]}
      />
      <Row list={every(3, 0)} base={-40} offset={0} />
      <Row list={every(3, 1)} base={32} offset={-600} />
      <Row list={every(3, 2)} base={-26} offset={-300} />
      <div style={{ display: 'grid', placeItems: 'center', marginTop: '10vh', gap: 14 }}>
        <DrawnHeart size={64} />
        <span className="mono" style={{ color: 'var(--ink-2)' }}>
          {photos.length} frames and counting
        </span>
      </div>
    </section>
  )
}

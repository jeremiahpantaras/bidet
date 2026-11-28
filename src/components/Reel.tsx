import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import type { Photo } from '../content'
import { useViewport } from '../hooks'
import { Frame } from './Bits'

// sized so even the tallest card plus its drift stays clear of the header and progress bar
const heights = ['60vh', '50vh', '56vh', '46vh', '58vh', '52vh']
const shifts = ['-4vh', '6vh', '-6vh', '5vh', '3vh', '-5vh']
// phones: cards about 60–75% of the screen width so you always see the next one coming
const heightsNarrow = ['44vh', '36vh', '41vh', '34vh', '43vh', '38vh']
const shiftsNarrow = ['-3vh', '4vh', '-5vh', '3vh', '1vh', '-3vh']

/**
 * One card. The whole photo is always visible: the card has the photo's exact shape and
 * nothing is scaled or shifted inside it. The motion comes from the cards drifting
 * up and down at slightly different speeds while the strip slides sideways.
 */
function Card({ photo, i, list, height, shift, p }: {
  photo: Photo
  i: number
  list: Photo[]
  height: string
  shift: string
  p: MotionValue<number>
}) {
  const drift = parseFloat(shift)
  const y = useTransform(p, [0, 1], [`${drift}vh`, `${-drift}vh`])
  return (
    <motion.div className="reel-item" style={{ y }}>
      <Frame photo={photo} list={list} index={i} style={{ height, aspectRatio: `${photo.w} / ${photo.h}` }} />
      <div className="label mono">
        <span>
          <span className="rose">{String(i + 1).padStart(2, '0')}</span> / {String(list.length).padStart(2, '0')}
        </span>
        <span>{i === list.length - 1 ? 'fin.' : 'in uniform'}</span>
      </div>
    </motion.div>
  )
}

/** Vertical scroll drives a horizontal strip of photos. */
export function Reel({ photos }: { photos: Photo[] }) {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const { narrow } = useViewport()

  useLayoutEffect(() => {
    const el = track.current
    if (!el) return
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const x = useTransform(smooth, [0, 1], [0, -distance])

  return (
    <section ref={section} className="reel" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="reel-stage">
        <motion.div ref={track} className="reel-track" style={{ x }}>
          {photos.map((p, i) => {
            const h = (narrow ? heightsNarrow : heights)[i % heights.length]
            const shift = (narrow ? shiftsNarrow : shifts)[i % shifts.length]
            return <Card key={p.id} photo={p} i={i} list={photos} height={h} shift={shift} p={smooth} />
          })}
        </motion.div>
      </div>
    </section>
  )
}

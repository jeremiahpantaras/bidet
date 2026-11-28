import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'
import type { Photo } from '../content'
import { useViewport } from '../hooks'
import { Frame } from './Bits'

const heights = ['64vh', '50vh', '58vh', '46vh', '62vh', '54vh']
const shifts = ['-4vh', '8vh', '-10vh', '6vh', '2vh', '-6vh']
// phones: cards about 60–75% of the screen width so you always see the next one coming
const heightsNarrow = ['44vh', '36vh', '41vh', '34vh', '43vh', '38vh']
const shiftsNarrow = ['-3vh', '4vh', '-5vh', '3vh', '1vh', '-3vh']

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
  const imgX = useTransform(smooth, [0, 1], ['3.5%', '-3.5%'])
  // lean the cards a touch in the direction of travel — settles when you stop
  const velocity = useSpring(useVelocity(scrollYProgress), { stiffness: 200, damping: 40 })
  const skew = useTransform(velocity, [-0.4, 0.4], [3, -3], { clamp: true })

  return (
    <section ref={section} className="reel" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="reel-stage">
        <motion.div ref={track} className="reel-track" style={{ x }}>
          {photos.map((p, i) => {
            const h = (narrow ? heightsNarrow : heights)[i % heights.length]
            return (
              <motion.div
                key={p.id}
                className="reel-item"
                style={{ y: (narrow ? shiftsNarrow : shifts)[i % shifts.length], skewX: skew }}
              >
                <Frame
                  photo={p}
                  list={photos}
                  index={i}
                  style={{ height: h, aspectRatio: `${p.w} / ${p.h}` }}
                  imgStyle={{ x: imgX }}
                />
                <div className="label mono">
                  <span>
                    <span className="rose">{String(i + 1).padStart(2, '0')}</span> / {String(photos.length).padStart(2, '0')}
                  </span>
                  <span>{i === photos.length - 1 ? 'fin.' : 'studio'}</span>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

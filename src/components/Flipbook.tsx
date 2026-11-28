import { useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import type { Photo } from '../content'
import { useViewport } from '../hooks'

type Beat = { at: number; text: string }

const pad = (n: number, l = 2) => String(n).padStart(l, '0')
const timecode = (i: number) => `00:00:${pad(Math.floor(i / 8))}:${pad((i % 8) * 3)}`

/** Burst shots played back as stop-motion, scrubbed by the scroll position. */
export function Flipbook({
  frames,
  variant,
  label,
  beats = [],
}: {
  frames: Photo[]
  variant: 'viewfinder' | 'cinema'
  label: string
  beats?: Beat[]
}) {
  const ref = useRef<HTMLElement>(null)
  const near = useInView(ref, { once: true, margin: '150% 0px 150% 0px' })
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [idx, setIdx] = useState(0)
  const [beatIdx, setBeatIdx] = useState(0)
  useMotionValueEvent(p, 'change', (v) => {
    // state only changes when the frame/beat actually changes, so React skips the rest
    setIdx(Math.min(frames.length - 1, Math.max(0, Math.floor(v * frames.length))))
    setBeatIdx(beats.reduce((acc, b, i) => (v >= b.at ? i : acc), 0))
  })
  const { narrow } = useViewport()
  const scale = useTransform(p, [0, 1], narrow ? [1, 1.04] : [1.02, 1.12])
  const beat = beats[beatIdx]

  const images = (
    <motion.div className="frames" style={variant === 'cinema' ? undefined : { scale: 1 }}>
      <motion.div style={{ position: 'absolute', inset: 0, scale }}>
        {near &&
          frames.map((f, i) => (
            <img
              key={f.id}
              src={f.src}
              alt=""
              decoding="async"
              style={{ opacity: i === idx ? 1 : 0 }}
            />
          ))}
      </motion.div>
    </motion.div>
  )

  return (
    <section ref={ref} className="flip" style={{ height: `${100 + frames.length * (variant === 'cinema' ? 11 : 13)}vh` }}>
      <div className="flip-stage">
        {variant === 'viewfinder' ? (
          <div className="viewfinder">
            {images}
            <div className="vf-ui mono">
              <span className="vf-corner tl" />
              <span className="vf-corner tr" />
              <span className="vf-corner bl" />
              <span className="vf-corner br" />
              <div className="vf-row top">
                <span className="rec">Rec</span>
                <span>
                  Frame {pad(idx + 1)} / {pad(frames.length)}
                </span>
              </div>
              <div className="vf-row bottom">
                <span>{timecode(idx)}</span>
                <span>{label}</span>
              </div>
            </div>
            <div className="flip-ticks" aria-hidden>
              {frames.map((f, i) => (
                <span key={f.id} className={i <= idx ? 'on' : ''} />
              ))}
            </div>
          </div>
        ) : (
          <div className="cinema cinema-bars">
            {images}
            <div className="cinema-meta mono">
              <span className="rec">{label}</span>
              <span>
                {timecode(idx)} &nbsp;·&nbsp; {pad(idx + 1)}/{pad(frames.length)}
              </span>
            </div>
            <div className="cinema-sub">
              <AnimatePresence mode="wait">
                {beat && (
                  <motion.div
                    key={beat.text}
                    initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {beat.text}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

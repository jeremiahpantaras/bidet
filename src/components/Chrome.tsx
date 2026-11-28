import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { chapterIndex, names, photos } from '../content'

/** Fixed header + progress line + "which chapter am I in" chip. */
export function Chrome() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [active, setActive] = useState('start')

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.getAttribute('data-chapter')!)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const idx = Math.max(0, chapterIndex.findIndex((c) => c.id === active))
  const current = chapterIndex[idx] ?? { id: active, label: 'Happy birthday' }

  return (
    <>
      <div className="chrome-top mono">
        <span>
          For <span className="rose">{names.to}</span>
        </span>
        <span>{photos.length} frames of us</span>
      </div>
      <div className="chrome-bottom mono">
        <span className="chip">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current.id}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.35 }}
              style={{ display: 'inline-flex', gap: 8 }}
            >
              <span className="num">{String(idx).padStart(2, '0')}</span>
              {current.label}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="track">
          <motion.span className="fill" style={{ scaleX }} />
        </span>
      </div>
    </>
  )
}

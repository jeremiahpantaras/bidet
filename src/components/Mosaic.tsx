import { useRef, type CSSProperties } from 'react'
import { motion, useInView } from 'motion/react'
import type { Photo } from '../content'
import { useLightbox } from './Lightbox'

// [col span, row span] on a 12-col grid (mobile collapses to 6 cols)
const spans: [number, number][] = [
  [5, 4], [4, 3], [3, 3], [3, 4], [4, 3], [5, 3],
  [4, 4], [4, 3], [4, 3], [3, 3], [5, 3], [4, 4],
]

function Tile({ photo, i, list }: { photo: Photo; i: number; list: Photo[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const open = useLightbox()
  const [c, r] = spans[i % spans.length]
  const from = ['inset(100% 0% 0% 0%)', 'inset(0% 100% 0% 0%)', 'inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 100%)'][i % 4]
  return (
    <motion.div
      ref={ref}
      className={`frame clickable ${photo.w > photo.h ? 'land' : 'port'}`}
      style={
        {
          '--c': c,
          '--r': r,
          '--ar': `${photo.w} / ${photo.h}`,
          backgroundColor: photo.tint,
        } as CSSProperties
      }
      initial={{ clipPath: from }}
      animate={inView ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1], delay: (i % 3) * 0.08 }}
      onClick={() => open(list, i)}
    >
      <motion.img
        src={photo.src}
        alt=""
        loading="lazy"
        decoding="async"
        initial={{ scale: 1.3 }}
        animate={inView ? { scale: 1 } : undefined}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
      />
    </motion.div>
  )
}

/** Graduation grid — every tile wipes open from a different side. */
export function Mosaic({ photos }: { photos: Photo[] }) {
  return (
    <div className="mosaic">
      {photos.map((p, i) => (
        <Tile key={p.id} photo={p} i={i} list={photos} />
      ))}
    </div>
  )
}

import { useRef, type CSSProperties, type ReactNode, type Ref } from 'react'
import { motion, useInView, useScroll, useTransform } from 'motion/react'
import type { Photo } from '../content'
import { useLightbox } from './Lightbox'

export const ease = [0.22, 1, 0.36, 1] as const

/** Lines that slide up out of a mask when they enter the viewport. */
export function RevealLines({
  lines,
  delay = 0,
  className,
  as: Tag = 'h2',
}: {
  lines: ReactNode[]
  delay?: number
  className?: string
  as?: 'h2' | 'h3' | 'p'
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span className="line-mask" key={i}>
          <motion.span
            initial={{ y: '105%' }}
            animate={inView ? { y: '0%' } : undefined}
            transition={{ duration: 1.1, ease, delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function ChapterHead({
  no,
  kicker,
  title,
  caption,
}: {
  no: string
  kicker: string
  title: string[]
  caption?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  return (
    <header className="chapter-head" ref={ref}>
      <div className="meta mono">
        <span>
          <span className="rose">Ch. {no}</span> &nbsp;—&nbsp; {kicker}
        </span>
        <span>{no} / 08</span>
        <motion.span
          className="rule"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : undefined}
          transition={{ duration: 1.4, ease }}
        />
      </div>
      <RevealLines
        lines={title.map((t, i) => (i === title.length - 1 ? <span className="rose">{t}</span> : t))}
        delay={0.15}
      />
      {caption && (
        <motion.p
          className="caption"
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1, ease, delay: 0.5 }}
        >
          {caption}
        </motion.p>
      )}
    </header>
  )
}

/** A photo frame. Optional click-to-open in the lightbox. */
export function Frame({
  photo,
  small,
  list,
  index,
  className = '',
  style,
  imgStyle,
  eager,
  ref,
}: {
  ref?: Ref<HTMLDivElement>
  photo: Photo
  small?: boolean
  list?: Photo[]
  index?: number
  className?: string
  style?: CSSProperties
  imgStyle?: CSSProperties | Record<string, unknown>
  eager?: boolean
}) {
  const open = useLightbox()
  const clickable = list && index !== undefined
  return (
    <div
      ref={ref}
      className={`frame ${clickable ? 'clickable' : ''} ${className}`}
      style={{ backgroundColor: photo.tint, ...style }}
      onClick={clickable ? () => open(list, index) : undefined}
    >
      <motion.img
        src={small ? photo.sm : photo.src}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={imgStyle as CSSProperties}
      />
    </div>
  )
}

/** Image drifts inside its frame as the frame scrolls past. */
export function ParallaxFrame(props: Parameters<typeof Frame>[0] & { amount?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${props.amount ?? 8}%`, `${props.amount ?? 8}%`])
  return <Frame {...props} ref={ref} imgStyle={{ y, scale: 1.18 }} />
}

/** One-stroke heart, drawn when it scrolls into view. */
export function DrawnHeart({ size = 56 }: { size?: number }) {
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true })
  return (
    <svg ref={ref} width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
      <motion.path
        d="M32 54 C 10 40, 4 28, 8 18 C 12 8, 26 6, 32 18 C 38 6, 52 8, 56 18 C 60 28, 54 40, 32 54 Z"
        stroke="var(--rose-deep)"
        strokeWidth={1.6}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : undefined}
        transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  )
}

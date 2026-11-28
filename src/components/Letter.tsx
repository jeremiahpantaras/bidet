import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform, type MotionValue } from 'motion/react'
import { letter, names } from '../content'
import { DrawnHeart, ease } from './Bits'

type Token = { text: string; hi: boolean; heart: boolean }

/** "*word*," → pink word; "❤️" → drawn heart; anything else → plain word. */
function tokenize(text: string): Token[] {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => {
      if (/^❤️?$/.test(w)) return { text: '', hi: false, heart: true }
      const m = w.match(/^\*(.+)\*([.,!?—:;]*)$/)
      return m ? { text: m[1] + m[2], hi: true, heart: false } : { text: w, hi: false, heart: false }
    })
}

function InlineHeart() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="0.82em"
      height="0.82em"
      fill="none"
      aria-label="heart"
      style={{ display: 'inline-block', verticalAlign: '-0.08em' }}
    >
      <path
        d="M32 54 C 10 40, 4 28, 8 18 C 12 8, 26 6, 32 18 C 38 6, 52 8, 56 18 C 60 28, 54 40, 32 54 Z"
        stroke="var(--rose-deep)"
        strokeWidth={5}
        strokeLinejoin="round"
        fill="var(--rose)"
        fillOpacity={0.35}
      />
    </svg>
  )
}

function Word({ t, range, p }: { t: Token; range: [number, number]; p: MotionValue<number> }) {
  const opacity = useTransform(p, range, [0.16, 1])
  const y = useTransform(p, range, [5, 0])
  return (
    <motion.span className={`w ${t.hi ? 'hi' : ''}`} style={{ opacity, y }}>
      {t.heart ? <InlineHeart /> : t.text}
    </motion.span>
  )
}

/**
 * A paragraph whose words light up as it passes the middle of the screen —
 * you read it at the speed you scroll.
 */
function Paragraph({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] })
  const tokens = tokenize(text)
  const n = tokens.length
  return (
    <p ref={ref} className={className}>
      {tokens.map((t, i) => {
        const start = (i / n) * 0.85
        return <Word key={i} t={t} p={p} range={[start, start + 0.15]} />
      })}
    </p>
  )
}

export function Letter() {
  const signRef = useRef<HTMLDivElement>(null)
  const signed = useInView(signRef, { once: true, margin: '0px 0px -15% 0px' })

  return (
    <section className="letter" data-chapter="letter">
      <div className="letter-inner">
        <div className="letter-head mono">
          <span className="rose">A letter</span>
          <span>for {names.to}</span>
        </div>

        <Paragraph text={letter.greeting} className="letter-greeting" />

        <div className="letter-body">
          {letter.paragraphs.map((para, i) => (
            <Paragraph key={i} text={para} />
          ))}
        </div>

        <motion.div
          ref={signRef}
          className="letter-sign"
          initial={{ opacity: 0, y: 16 }}
          animate={signed ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.1, ease }}
        >
          <DrawnHeart size={48} />
          <div>
            <div className="letter-signoff">{letter.signoff.replace(/\s*❤️\s*$/, '')}</div>
            <div className="mono" style={{ color: 'var(--ink-2)', marginTop: 8 }}>
              — {names.from}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

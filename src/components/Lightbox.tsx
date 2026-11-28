import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLenis } from 'lenis/react'
import type { Photo } from '../content'

type Open = (list: Photo[], index: number) => void
const Ctx = createContext<Open>(() => {})
export const useLightbox = () => useContext(Ctx)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ list: Photo[]; index: number } | null>(null)
  const lenis = useLenis()

  const open = useCallback<Open>((list, index) => setState({ list, index }), [])
  const close = useCallback(() => setState(null), [])
  const step = useCallback(
    (d: number) =>
      setState((s) => (s ? { ...s, index: (s.index + d + s.list.length) % s.list.length } : s)),
    [],
  )

  useEffect(() => {
    if (!state) return
    lenis?.stop()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lenis?.start()
    }
  }, [state, lenis, close, step])

  const photo = state?.list[state.index]

  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence>
        {state && photo && (
          <motion.div
            className="lightbox"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={photo.id}
                src={photo.src}
                alt=""
                initial={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
              />
            </AnimatePresence>
            <div className="bar" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => step(-1)}>← Prev</button>
              <span className="mono">
                <span className="rose">{String(state.index + 1).padStart(3, '0')}</span> /{' '}
                {String(state.list.length).padStart(3, '0')}
              </span>
              <span style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => step(1)}>Next →</button>
                <button onClick={close}>Close</button>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  )
}

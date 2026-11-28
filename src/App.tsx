import { ReactLenis } from 'lenis/react'
import { MotionConfig } from 'motion/react'
import { chapters as c, letter, names } from './content'
import { LightboxProvider } from './components/Lightbox'
import { Chrome } from './components/Chrome'
import { Hero } from './components/Hero'
import { ChapterHead, DrawnHeart } from './components/Bits'
import { Reel } from './components/Reel'
import { Zoom } from './components/Zoom'
import { Deck } from './components/Deck'
import { Flipbook } from './components/Flipbook'
import { Collage } from './components/Collage'
import { Mosaic } from './components/Mosaic'
import { Pairs } from './components/Pairs'
import { Letter } from './components/Letter'
import { Finale } from './components/Finale'
import { Roll } from './components/Roll'

const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.085, smoothWheel: !reduced }}>
      <MotionConfig reducedMotion="user">
        <LightboxProvider>
          <div className="grain" aria-hidden />
          <Chrome />
          <main>
            <Hero />

            <div data-chapter="studio">
              <ChapterHead no={c.studio.no} kicker={c.studio.kicker} title={c.studio.title} caption={c.studio.caption} />
              <Reel photos={c.studio.photos} />
            </div>

            <div data-chapter="campus">
              <ChapterHead no={c.campus.no} kicker={c.campus.kicker} title={['Lanyards,', 'lunch breaks.']} />
              <Zoom hero={c.campus.hero} around={c.campus.around} title={c.campus.title} caption={c.campus.caption} />
            </div>

            <div data-chapter="park">
              <ChapterHead no={c.park.no} kicker={c.park.kicker} title={['Sun, smoke,', 'Sunday.']} />
              <Deck photos={c.park.photos} title={c.park.title} caption={c.park.caption} />
            </div>

            <div data-chapter="lake">
              <ChapterHead no={c.lake.no} kicker={c.lake.kicker} title={c.lake.title} caption={c.lake.caption} />
              <Flipbook frames={c.lake.frames} variant="viewfinder" label="By the lake" />
            </div>

            <div data-chapter="trees">
              <Collage photos={c.trees.photos} kicker={c.trees.kicker} title={c.trees.title} />
            </div>

            <div data-chapter="field">
              <ChapterHead no={c.field.no} kicker={c.field.kicker} title={c.field.title} />
              <Flipbook frames={c.field.frames} variant="cinema" label="Hand in hand" beats={c.field.beats} />
            </div>

            <div data-chapter="grad">
              <ChapterHead no={c.grad.no} kicker={c.grad.kicker} title={c.grad.title} caption={c.grad.caption} />
              <Mosaic photos={c.grad.photos} />
            </div>

            <div data-chapter="yearbook">
              <Pairs left={c.yearbook.left} right={c.yearbook.right} kicker={c.yearbook.kicker} title={c.yearbook.title} />
            </div>

            <Letter text={letter} />
            <Finale />
            <Roll />

            <footer className="footer">
              <DrawnHeart size={52} />
              <div className="sign">
                Love, <span className="rose">{names.from}.</span>
              </div>
              <span className="mono" style={{ color: 'var(--ink-2)' }}>
                Made by hand, for your birthday
              </span>
            </footer>
          </main>
        </LightboxProvider>
      </MotionConfig>
    </ReactLenis>
  )
}

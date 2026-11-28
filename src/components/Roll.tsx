import { photos } from '../content'
import { Frame } from './Bits'

/** Every photo, as a contact sheet. Click any to view it big. */
export function Roll() {
  return (
    <section className="roll" data-chapter="roll">
      <div className="roll-head">
        <h2>
          The whole <span className="rose">roll.</span>
        </h2>
        <span className="mono" style={{ textAlign: 'right' }}>
          {photos.length} frames · tap to open
        </span>
      </div>
      <div className="roll-grid">
        {photos.map((p, i) => (
          <Frame key={p.id} photo={p} small list={photos} index={i} />
        ))}
      </div>
    </section>
  )
}

import { useState } from 'react'
import Img from './Img'
export default function EscapeFinder({ moods, destinations, onOpen }) {
  const [m, setM] = useState(moods[0])
  const d = destinations.find((x) => x.id === m.dest)
  return (
    <section id="escape" className="escape">
      <div className="esc-l">
        <h2>Your next chapter starts here.</h2>
        <p>How do you want to feel when you arrive?</p>
        <div className="moods" role="radiogroup" aria-label="Travel mood">
          {moods.map((x) => <button key={x.id} role="radio" aria-checked={m.id === x.id} className={m.id === x.id ? 'on' : ''} onClick={() => setM(x)}>{x.label}</button>)}
        </div>
        <div className="rec" key={m.id} aria-live="polite">
          <p>{m.line}</p><h3>{d.name}</h3><p>{d.blurb}</p>
          <button className="btn solid" onClick={() => onOpen(d)}>Explore {d.name.replace('The ', '')}</button>
        </div>
      </div>
      <div className="esc-r"><Img key={m.id} src={m.img} alt={`${m.label} travel`} className="fade" /></div>
    </section>
  )
}

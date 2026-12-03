import { useState } from 'react'
import Img from './Img'
import Modal from './Modal'
import { go } from './Navbar'
export default function DestinationSection({ destinations }) {
  const [sel, setSel] = useState(null)
  return (
    <section id="destinations" className="dest">
      <div id="discover" className="dest-head"><h2>Where will the world take you?</h2><p>Four places we return to, again and again. Pick one and look closer.</p></div>
      <div className="dest-grid">
        {destinations.map((d, i) => (
          <button key={d.id} className={`dcard d${i}`} onClick={() => setSel(d)} aria-label={`Discover ${d.name}`}>
            <Img src={d.img} alt={d.name} pos={d.pos} />
            <span className="dtxt"><em>{d.tag}</em><strong>{d.name}</strong><span>{d.blurb}</span><u>Discover</u></span>
          </button>
        ))}
      </div>
      {sel && (
        <Modal onClose={() => setSel(null)} label={sel.name}>
          <Img src={sel.img} alt={sel.name} pos={sel.pos} className="mimg" />
          <div className="mbody"><em>{sel.tag}</em><h3>{sel.name}</h3><p>{sel.long}</p>
            <ul>{sel.facts.map((f) => <li key={f}>{f}</li>)}</ul>
            <button className="btn solid" onClick={() => { setSel(null); setTimeout(() => go('newsletter'), 50) }}>Get journey ideas</button></div>
        </Modal>
      )}
    </section>
  )
}

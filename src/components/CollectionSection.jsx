import { useState } from 'react'
import Img from './Img'
import Modal from './Modal'
const inr = (n) => '₹' + n.toLocaleString('en-IN')
export default function CollectionSection({ products }) {
  const [p, setP] = useState(null)
  return (
    <section id="collections" className="coll">
      <h2>Made to travel with you.</h2>
      <div className="plist">
        {products.map((x) => (
          <article key={x.id} className="prow">
            <Img src={x.img} alt={x.name} />
            <div><em>{x.cat}</em><h3>{x.name}</h3><p>{x.blurb}</p></div>
            <div className="pr"><b>{inr(x.price)}</b><button className="btn line" onClick={() => setP(x)}>Explore product</button></div>
          </article>
        ))}
      </div>
      {p && (
        <Modal onClose={() => setP(null)} label={p.name}>
          <Img src={p.img} alt={p.name} className="mimg" />
          <div className="mbody"><em>{p.cat}</em><h3>{p.name}</h3><b className="price">{inr(p.price)}</b><p>{p.long}</p>
            <ul>{p.details.map((f) => <li key={f}>{f}</li>)}</ul>
            <p className="note">Campaign preview. Checkout is not available.</p></div>
        </Modal>
      )}
    </section>
  )
}

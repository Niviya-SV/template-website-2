import Img from './Img'
import { go } from './Navbar'
export default function Hero() {
  return (
    <section id="top" className="hero">
      <Img src="hero-destination.jpg" alt="Sunrise over a vast mountain landscape" className="bg" eager />
      <div className="shade" />
      <p className="loc">Filmed in the Dolomites, Italy · Campaign 2026</p>
      <div className="hero-copy">
        <p className="kick">The world is still wild</p>
        <h1>Find your<br />own horizon.</h1>
        <p className="sub">Extraordinary places. Meaningful journeys. A world waiting to be discovered.</p>
        <div className="btns">
          <button className="btn solid" onClick={() => go('destinations')}>Explore destinations</button>
          <button className="btn ghost" onClick={() => go('collections')}>Discover our collection</button>
        </div>
      </div>
      <button className="scroll" onClick={() => go('discover')} aria-label="Scroll down"><i />Scroll</button>
    </section>
  )
}

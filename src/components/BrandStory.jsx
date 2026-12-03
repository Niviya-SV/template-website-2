import { useState } from 'react'
import Img from './Img'
import Modal from './Modal'
export default function BrandStory() {
  const [o, setO] = useState(false)
  return (
    <section id="story" className="story">
      <Img src="brand-story.jpg" alt="Traveller looking out over a valley" />
      <div className="st-t">
        <h2>The journey is the destination.</h2>
        <p>SOLSTICE began with a single question: what if travel gear was built for the moments between arrivals? We design slowly, test on real trails and choose materials that age well.</p>
        <p>Some journeys change the way you see the world. Others remind you how much of it is still waiting.</p>
        <button className="btn solid" onClick={() => setO(true)}>Discover our philosophy</button>
      </div>
      {o && (
        <Modal onClose={() => setO(false)} label="Our philosophy">
          <div className="mbody"><h3>Our philosophy</h3>
            <p><b>Travel with intention.</b> Fewer trips, longer stays, deeper connections.</p>
            <p><b>Build to last.</b> A bag should carry ten years of stories, not one season of trends.</p>
            <p><b>Leave places better.</b> We partner with local guides and craftspeople in every region we feature.</p></div>
        </Modal>
      )}
    </section>
  )
}

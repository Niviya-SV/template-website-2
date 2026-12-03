import Img from './Img'
import { go } from './Navbar'
export default function CampaignBanner() {
  return (
    <section className="banner">
      <Img src="campaign-banner.jpg" alt="A road winding toward distant mountains" />
      <div className="bn-t"><p>Autumn / Winter 2026</p><h2>The long way home.</h2>
        <p className="d">A seasonal collection for slow roads, late trains and the detours that become the trip.</p>
        <button className="btn solid" onClick={() => go('collections')}>Explore the collection</button></div>
    </section>
  )
}

import { useState } from 'react'
import { destinations, moods } from './data/destinations'
import { products } from './data/products'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DestinationSection from './components/DestinationSection'
import EscapeFinder from './components/EscapeFinder'
import CollectionSection from './components/CollectionSection'
import BrandStory from './components/BrandStory'
import CampaignBanner from './components/CampaignBanner'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import Img from './components/Img'
import Modal from './components/Modal'
export default function App() {
  const [rec, setRec] = useState(null)
  return (<>
    <Navbar /><main><Hero />
      <DestinationSection destinations={destinations} />
      <EscapeFinder moods={moods} destinations={destinations} onOpen={setRec} />
      <CollectionSection products={products} /><BrandStory /><CampaignBanner /><Newsletter /></main><Footer />
    {rec && <Modal onClose={() => setRec(null)} label={rec.name}><Img src={rec.img} alt={rec.name} pos={rec.pos} className="mimg" />
      <div className="mbody"><em>{rec.tag}</em><h3>{rec.name}</h3><p>{rec.long}</p><ul>{rec.facts.map((f) => <li key={f}>{f}</li>)}</ul></div></Modal>}
  </>)
}

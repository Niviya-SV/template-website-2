import { go } from './Navbar'
export default function Footer() {
  const soc = ['Instagram', 'YouTube', 'Pinterest']
  return (
    <footer className="foot">
      <div><div className="logo"><span className="sun" />SOLSTICE</div><p>Premium travel experiences and essentials for people who go further.</p></div>
      <nav aria-label="Footer">
        {[['discover','Discover'],['destinations','Destinations'],['collections','Collections'],['story','Our Story'],['newsletter','Newsletter']].map(([i, l]) => <button key={i} onClick={() => go(i)}>{l}</button>)}
      </nav>
      <div className="soc">{soc.map((s) => <a key={s} href={`https://www.${s.toLowerCase()}.com`} target="_blank" rel="noreferrer">{s}</a>)}</div>
      <small>© {new Date().getFullYear()} SOLSTICE. A fictional campaign template for Wander with Food.</small>
    </footer>
  )
}

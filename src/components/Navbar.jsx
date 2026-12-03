import { useEffect, useState } from 'react'
const links = [['discover','Discover'],['destinations','Destinations'],['collections','Collections'],['story','Our Story']]
export const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ;['discover','destinations','escape','collections','story'].forEach((id) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])
  const nav = (id) => (e) => { e.preventDefault(); setOpen(false); go(id) }
  return (
    <header className="nav">
      <a href="#top" className="logo" onClick={nav('top')}><span className="sun" />SOLSTICE</a>
      <nav className={open ? 'open' : ''} aria-label="Primary">
        {links.map(([id, l]) => <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} onClick={nav(id)}>{l}</a>)}
        <a href="#escape" className="plan" onClick={nav('escape')}>Plan your escape</a>
      </nav>
      <button className="burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
    </header>
  )
}

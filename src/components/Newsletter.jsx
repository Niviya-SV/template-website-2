import { useState } from 'react'
export default function Newsletter() {
  const [v, setV] = useState('')
  const [s, setS] = useState('idle')
  const submit = (e) => { e.preventDefault(); setS(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'ok' : 'err') }
  return (
    <section id="newsletter" className="news">
      <h2>Let the world find you.</h2>
      <p>Stories, destinations, and inspiration for the journeys ahead.</p>
      {s === 'ok' ? <p className="msg ok" role="status">Thanks! This is a campaign preview, so your email was not saved or sent.</p> : (
        <form onSubmit={submit} noValidate>
          <label htmlFor="em" className="sr">Email address</label>
          <input id="em" type="email" placeholder="you@example.com" value={v} onChange={(e) => { setV(e.target.value); setS('idle') }} aria-invalid={s === 'err'} />
          <button className="btn solid" type="submit">Subscribe</button>
          {s === 'err' && <p className="msg err" role="alert">Enter a valid email address, like name@example.com.</p>}
        </form>
      )}
    </section>
  )
}

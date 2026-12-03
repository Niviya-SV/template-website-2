import { useState } from 'react'
export const imgUrl = (n) => `${import.meta.env.BASE_URL}images/${n}`
export default function Img({ src, alt = '', pos = 'center', className = '', eager }) {
  const [bad, setBad] = useState(false)
  if (bad) return <div className={`img-fallback ${className}`} role="img" aria-label={alt}><span>{src}</span></div>
  return <img className={className} src={imgUrl(src)} alt={alt} style={{ objectPosition: pos }} loading={eager ? 'eager' : 'lazy'} onError={() => setBad(true)} />
}

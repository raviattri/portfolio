import { useEffect, useState } from 'react'
import { testimonials } from '../data.js'

export default function Quotes() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6000); return () => clearInterval(t) }, [])
  const [text, name, role] = testimonials[i]
  return (
    <div className="quote" aria-live="polite">
      <p key={i}>“{text}”</p><b>{name}</b><small>{role}</small>
      <div className="dots">{testimonials.map((t, k) => <button key={t[1]} aria-label={`Show testimonial from ${t[1]}`} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}</div>
    </div>
  )
}

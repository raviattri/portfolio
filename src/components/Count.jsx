import { useEffect, useState } from 'react'
import { useInView } from '../hooks.js'

export default function Count({ end }) {
  const [n, setN] = useState(0)
  const [ref, seen] = useInView(0.4)
  useEffect(() => {
    if (!seen) return
    const t0 = performance.now(); let raf
    const tick = (t) => { const p = Math.min(1, (t - t0) / 1200); setN(Math.round(end * p)); if (p < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [end, seen])
  return <span className="num" ref={ref}>{n}</span>
}

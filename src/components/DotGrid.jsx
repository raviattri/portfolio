import { useEffect, useRef } from 'react'
const GAP = 30, R = 120
// Subtle dot grid behind the hero. Dots near the cursor scatter, then spring back.
// Stays static on touch screens and when reduced motion is requested.
export default function DotGrid({ host }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, el = host.current, ctx = cv.getContext('2d')
    const still = matchMedia('(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)').matches
    let dots = [], w = 0, h = 0, raf = 0, mx = -1e4, my = -1e4
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of dots) {
        const m = Math.min(1, Math.hypot(p.x - p.ox, p.y - p.oy) / 40)
        ctx.fillStyle = m > 0.02 ? `rgba(254,197,68,${0.25 + m * 0.6})` : 'rgba(255,255,255,.2)'
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.5, 0, 6.283); ctx.fill()
      }
    }
    const build = () => {
      const r = el.getBoundingClientRect(), d = devicePixelRatio || 1
      w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0)
      dots = []
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 })
      draw()
    }
    const step = () => {
      let busy = mx > -1e3
      for (const p of dots) {
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy)
        if (d < R && d > 0.5) { const f = (1 - d / R) ** 2 * 5; p.vx += (dx / d) * f; p.vy += (dy / d) * f }
        p.vx += (p.ox - p.x) * 0.06; p.vy += (p.oy - p.y) * 0.06
        p.vx *= 0.84; p.vy *= 0.84; p.x += p.vx; p.y += p.vy
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.02 || Math.abs(p.ox - p.x) > 0.1 || Math.abs(p.oy - p.y) > 0.1) busy = true
      }
      draw(); raf = busy ? requestAnimationFrame(step) : 0
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(step) }
    const move = (e) => { const r = el.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; kick() }
    const leave = () => { mx = my = -1e4; kick() }
    build()
    const ro = new ResizeObserver(build); ro.observe(el)
    if (!still) { el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave) }
    return () => { cancelAnimationFrame(raf); ro.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [host])
  return <canvas ref={ref} className="dotgrid" aria-hidden="true" />
}

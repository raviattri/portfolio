import { useEffect, useRef } from 'react'

// small yellow dot that follows the mouse on the whole page (skipped on touch screens / reduced motion)
export default function CursorDot() {
  const dot = useRef(null)
  useEffect(() => {
    const d = dot.current
    if (matchMedia('(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)').matches) return
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, shown = false
    const loop = () => {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2
      d.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 ? requestAnimationFrame(loop) : 0
    }
    const move = (e) => {
      tx = e.clientX; ty = e.clientY
      if (!shown) { x = tx; y = ty; shown = true; d.classList.add('on') }
      d.classList.toggle('big', !!e.target.closest('a,button,input,textarea'))
      if (!raf) raf = requestAnimationFrame(loop)
    }
    const leave = () => { shown = false; d.classList.remove('on', 'big') }
    addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave) }
  }, [])
  return <div className="cursor-dot" ref={dot} aria-hidden="true" />
}
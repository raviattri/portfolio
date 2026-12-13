import { useEffect, useState } from 'react'
import { social } from '../data.js'
import { useScrollSpy } from '../hooks.js'

export const links = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['resume', 'Resume'], ['portfolio', 'Portfolio'], ['contact', 'Contact']]
const ids = links.map(([id]) => id)

export function go(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', id === 'home' ? location.pathname + location.search : '#' + id)
}

export default function Header() {
  const active = useScrollSpy(ids)
  const [open, setOpen] = useState(false)
  const [y, setY] = useState(0)

  useEffect(() => {
    const s = () => setY(scrollY), k = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('scroll', s, { passive: true }); addEventListener('keydown', k); s()
    return () => { removeEventListener('scroll', s); removeEventListener('keydown', k) }
  }, [])
  // open a deep link such as /#portfolio
  useEffect(() => {
    const id = location.hash.slice(1)
    if (id && ids.includes(id)) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const click = (id) => (e) => { e.preventDefault(); setOpen(false); go(id) }
  const soc = () => social.map(([k, u]) => <a key={k} href={u} target="_blank" rel="noopener noreferrer" aria-label={k}><i className={'bi bi-' + k}></i></a>)

  return (
    <>
      <header className={'top' + (y > 40 ? ' solid' : '')}>
        <a href="#home" className="logo" aria-label="Ravi Attri home" onClick={click('home')}>RA</a>
        <nav className="menubar" aria-label="Main">
          {links.map(([id, l], i) => (
            <a key={id} href={'#' + id} className={active === id ? 'active' : ''} aria-current={active === id ? 'true' : undefined} onClick={click(id)}>
              <small>0{i}</small><span>{l}</span>
            </a>
          ))}
        </nav>
        <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><span /><span /><span /></button>
      </header>

      <div className={'shade' + (open ? ' on' : '')} onClick={() => setOpen(false)} />
      <aside className={'drawer' + (open ? ' on' : '')} aria-hidden={!open}>
        <button className="x" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}><i className="bi bi-x-lg"></i></button>
        <nav>{links.map(([id, l], i) => <a key={id} href={'#' + id} className={active === id ? 'active' : ''} tabIndex={open ? 0 : -1} onClick={click(id)}><small>0{i}</small>{l}</a>)}</nav>
        <div className="soc">{soc()}</div>
        <p>raraviattri@gmail.com<br />+91 8859 111 515 · Chandigarh, India</p>
      </aside>

      <div className="rail">
        <span className="rail-label">SOCIAL</span>
        <span className="rail-line"></span>
        {soc()}
      </div>

      <footer className="footer">
        <div className="footer-content">
          <a href="#home" className="footer-logo" onClick={click('home')}>RA</a>
          <div className="footer-social">{soc()}</div>
          <p className="footer-copyright">© Copyright {new Date().getFullYear()} Ravi Attri. All rights reserved.</p>
        </div>
      </footer>
      <button className={'totop' + (y > 300 ? ' on' : '')} aria-label="Back to top" onClick={() => go('home')}><i className="bi bi-arrow-up"></i></button>
    </>
  )
}

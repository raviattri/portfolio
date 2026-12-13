import { useRef } from 'react'
import DotGrid from '../components/DotGrid.jsx'
import { go } from '../components/Header.jsx'
import { asset } from '../hooks.js'

export default function Home() {
  const host = useRef(null)
  const to = (id) => (e) => { e.preventDefault(); go(id) }
  return (
    <section className="hero" id="home" ref={host}>
      <DotGrid host={host} />
      <div className="hero-in">
        <div>
          <p className="tag">I am Ravi Attri</p>
          <h1>DESIGN. DEVELOP. DELIVER.</h1>
          <p className="sub">I create modern websites, eCommerce stores, and smart digital solutions using WordPress, Shopify, and modern web technologies.</p>
          <div className="btns"><a className="pill" href="#contact" onClick={to('contact')}>Contact Me</a><a className="pill" href="#portfolio" onClick={to('portfolio')}>View My Work</a></div>
        </div>
        <div className="hero-img"><img src={asset('img/me-home.png')} alt="Ravi Attri" /></div>
      </div>
      <p className="rot">Website Developer</p>
    </section>
  )
}
import { useState } from 'react'
import Head from '../components/Head.jsx'
import { filters, projects } from '../data.js'
import { asset } from '../hooks.js'
const label = (c) => (c === 'ngo' ? 'NGO' : c[0].toUpperCase() + c.slice(1))

export default function Portfolio() {
  const [f, setF] = useState('*'), [count, setCount] = useState(6)
  const list = projects.filter((p) => f === '*' || p[3] === f), shown = list.slice(0, count)
  return (
    <section className="gsec alt" id="portfolio">
      <Head small="My Works">Portfolio</Head>
      <div className="tabs">{filters.map(([k, l]) => <button key={k} className={'pill' + (f === k ? ' on' : '')} onClick={() => { setF(k); setCount(6) }}>{l}</button>)}</div>
      <div className="pgrid">
        {/* {shown.map(([img, name, url, cat], k) => (
          <a className="pitem" key={name} href={url} target="_blank" rel="noreferrer" style={{ animationDelay: (k >= 6 ? ((k - 6) % 3) * 90 : k * 60) + 'ms' }}>
            <div className="pimg"><img src={asset('img/portfolio/' + img)} alt={name} loading="lazy" /><i className="bi bi-arrow-up-right"></i></div>
            <div className="pmeta"><small>{label(cat)}</small><h4>{name}</h4></div>
          </a>
        ))} */}

        {shown.map(([img, name, url, cat], k) => (
          <div className="pitem" key={name} style={{ animationDelay: (k >= 6 ? ((k - 6) % 3) * 90 : k * 60) + 'ms' }}>
            <div className="pimg">
              <img src={asset('img/portfolio/' + img)} alt={name} loading="lazy" />
              <div className="pov">
                <a href={url} target="_blank" rel="noreferrer" className="plus" aria-label={'Open ' + name}><i className="bi bi-plus-lg"></i></a>
              </div>
            </div>
            <div className="pmeta"><small>{label(cat)}</small><h4>{name}</h4></div>
          </div>
        ))}
      </div>
      <div className="more">
        {count < list.length && <button className="pill" onClick={() => setCount((c) => c + 3)}>Load More</button>}
        <p>Showing {shown.length} of {list.length} projects</p>
      </div>
    </section>
  )
}

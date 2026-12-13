import Head from '../components/Head.jsx'
import { education, experience } from '../data.js'

export default function Resume() {
  return (
    <section className="gsec" id="resume">
      <Head small="Check my">Resume</Head>
      <div className="cols">
        <div><h3>Education</h3>{education.map(([d, y, u, t]) => <div className="item" key={d}><h4>{d}</h4><h5>{y}</h5><em>{u}</em><p>{t}</p></div>)}</div>
        <div><h3>Experience</h3>{experience.map(([r, w, o, pts]) => <div className="item" key={w}><h4>{r}</h4><h5>{w}</h5><em>{o}</em><ul>{pts.map((p) => <li key={p}>{p}</li>)}</ul></div>)}</div>
      </div>
    </section>
  )
}

import Head from '../components/Head.jsx'
import Count from '../components/Count.jsx'
import Quotes from '../components/Quotes.jsx'
import { go } from '../components/Header.jsx'
import { counts, strengths } from '../data.js'
import { asset } from '../hooks.js'
const sIcons = ['bi-briefcase', 'bi-bar-chart', 'bi-lightning-charge', 'bi-emoji-smile', 'bi-people', 'bi-person-check', 'bi-diagram-3', 'bi-clock']

export default function About() {
  return (
    <>
      <section className="gsec" id="about">
        <div className="about">
          <div className="frame"><img src={asset('img/me.png')} alt="Ravi Attri" loading="lazy" /></div>
          <div>
            <h2 className="title">About Me</h2>
            <p>I am responsible for turning design concepts into functional and interactive websites, ensuring smooth user experiences and responsiveness across various devices.</p>
            <p>Also collaborate with designers, content creators, and other team members to deliver efficient and visually appealing online solutions for businesses, organizations, or individuals.</p>
            <div className="facts">
              <span><b>Website:</b> <a href="https://raviattri.github.io/portfolio/">raviattri.github.io</a></span><span><b>Phone:</b> <a href="tel:8859111515">+91 8859 111 515</a></span>
              <span><b>City:</b> Chandigarh, India</span><span><b>Degree:</b> MCA</span>
              <span><b>Email:</b> <a href="mailto:raraviattri@gmail.com">raraviattri@gmail.com</a></span><span><b>Freelance:</b> Available</span>
            </div>
            <a className="pill" href="#resume" onClick={(e) => { e.preventDefault(); go('resume') }}>View Resume</a>
          </div>
        </div>
      </section>
      <section className="gsec alt">
        <Head small="Some numbers">Fun Facts</Head>
        <div className="row3">{counts.map(([icon, end, label]) => <div className="card" key={label}><div className="ico"><i className={'bi ' + icon}></i></div><Count end={end} /><h4>{label}</h4></div>)}</div>
        <div className="head" style={{ margin: '80px 0 40px' }}><small>What defines me</small><h2>My Strengths</h2></div>
        <div className="row3">{strengths.map(([, , label], i) => <div className="card" key={label}><div className="ico"><i className={'bi ' + sIcons[i]}></i></div><h4>{label}</h4></div>)}</div>
      </section>
      <section className="gsec"><Head small="Kind words">Testimonials</Head><Quotes /></section>
    </>
  )
}

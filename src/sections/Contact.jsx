import { useState } from 'react'
import Head from '../components/Head.jsx'

export default function Contact() {
  const [st, setSt] = useState({ s: 'idle', m: '' })
  const submit = async (e) => {
    e.preventDefault(); const form = e.currentTarget; setSt({ s: 'load', m: '' })
    try {
      const r = await fetch('forms/contact.php', { method: 'POST', body: new FormData(form) })
      const t = await r.text()
      if (!r.ok || t.trim() !== 'OK') throw new Error(t || `${r.status} ${r.statusText}`)
      form.reset(); setSt({ s: 'ok', m: 'Your message has been sent. Thank you!' })
    } catch (err) { setSt({ s: 'err', m: 'Could not send: ' + (err.message || err).toString().slice(0, 120) + '. You can email me directly.' }) }
  }
  const info = [['bi-geo-alt', 'My Address', 'Chandigarh, India'], ['bi-envelope', 'Email Me', 'raraviattri@gmail.com', 'mailto:raraviattri@gmail.com'], ['bi-telephone', 'Call Me', '+91 8859 111 515', 'tel:8859111515']]
  return (
    <section className="gsec" id="contact">
      <Head small="Get in touch">Contact Me</Head>
      <div className="contact">
        <div>{info.map(([i, t, v, h]) => <div className="card" key={t}><div className="ico"><i className={'bi ' + i}></i></div><div><h4>{t}</h4><p>{h ? <a href={h}>{v}</a> : v}</p></div></div>)}</div>
        <form onSubmit={submit}>
          <input name="name" placeholder="Your Name" required minLength={2} aria-label="Your name" />
          <input name="email" type="email" placeholder="Your Email" required aria-label="Your email" />
          <input name="subject" placeholder="Subject" required aria-label="Subject" />
          <textarea name="message" rows="6" placeholder="Message" required aria-label="Message" />
          <div><button className="pill" type="submit" disabled={st.s === 'load'}>{st.s === 'load' ? 'Sending…' : 'Send Message'}</button></div>
          <p role="status" className={'msg on ' + (st.s === 'ok' ? 'ok' : 'er')} style={{ display: st.m ? 'block' : 'none' }}>{st.m}</p>
        </form>
      </div>
    </section>
  )
}

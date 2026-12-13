import Head from '../components/Head.jsx'
import { skillBars, services } from '../data.js'
import { useInView } from '../hooks.js'

export default function Skills() {
  const [ref, go] = useInView(0.3)
  return (
    <>
      <section className="gsec" id="skills">
        <Head small="What I am Expert In">My Skills</Head>
        <div className="row3">{services.map(([icon, title, text]) => <div className="card" key={title}><div className="ico"><i className={icon}></i></div><h3>{title}</h3><p>{text}</p></div>)}</div>
      </section>
      <section className="gsec alt">
        <Head small="How comfortable I am">Proficiency</Head>
        <div className="bars" ref={ref}>{skillBars.flat().map(([name, label]) => <div className="bar" key={name}><b>{name}<span style={{ all: 'unset' }}>{label}</span></b><div><span style={{ width: go ? label : 0 }} /></div></div>)}</div>
      </section>
    </>
  )
}

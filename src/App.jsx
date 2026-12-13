import Header from './components/Header.jsx'
import CursorDot from './sections/CursorDot.jsx'
import Home from './sections/Home.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Resume from './sections/Resume.jsx'
import Portfolio from './sections/Portfolio.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  return (
    <>
      <div className="lines" aria-hidden="true"><i style={{ left: '8%' }} /><i style={{ left: '50%' }} /><i style={{ left: '92%' }} /></div>
      <main>
        <Home /><About /><Skills /><Resume /><Portfolio /><Contact />
      </main>
      <Header />
      <CursorDot />
    </>
  )
}
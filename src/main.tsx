import { createRoot } from 'react-dom/client'
import './style.css'

const work = [
  ['Knowledge assistants', 'Helping people find guidance relevant to their role and check the source behind an answer.'],
  ['Self-service reporting', 'Helping teams explore education data and understand what a reported figure means.'],
  ['Enterprise and mobile applications', 'Connecting office staff and field teams with software designed around their daily tasks.'],
]

function Portfolio() {
  return <>
    <header><a href="#about">Vikornsak Raknoo</a><nav aria-label="Main navigation"><a href="#work">Work</a><a href="#experience">Experience</a></nav></header>
    <main>
      <section id="about" className="intro">
        <div><p className="label">Digital innovation · Data · AI</p><h1>Vikornsak<br/><i>Raknoo</i></h1>
          <p>I lead the Digital Innovation and Information Data Division at ONESQA. My work brings together software engineering, education data and AI to help people find information and use it in their work.</p>
          <a className="action" href="#work">Explore my work ↓</a></div>
        <img src="./vikornsak-raknoo.jpg" alt="Vikornsak Raknoo" />
      </section>
      <section id="work"><h2>Selected work</h2><div className="grid gap-5 md:grid-cols-3">{work.map(([title, detail]) => <article key={title}><h3>{title}</h3><p>{detail}</p></article>)}</div>
        <p className="practice">My engineering practice includes using AI across the software development lifecycle and managing the cost of language-model applications.</p></section>
      <section id="experience"><h2>Experience</h2>
        <article><p className="label">2026 – Present</p><h3>Head of Digital Innovation and Information Data Division</h3><p>Office for National Education Standards and Quality Assessment (ONESQA)</p></article>
        <article><p className="label">2024 – 2026</p><h3>Computer Specialist</h3><p>Information Technology Unit, Strategy and Resources Management, Faculty of Medical Technology, Mahidol University</p></article>
      </section>
    </main><footer>Vikornsak Raknoo</footer>
  </>
}

createRoot(document.getElementById('root')!).render(<Portfolio />)

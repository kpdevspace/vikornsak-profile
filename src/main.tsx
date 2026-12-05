import { createRoot } from 'react-dom/client'
import './style.css'

import { projectGroups } from './projects'

function Portfolio() {
  return <>
    <header><a href="#about">Vikornsak Raknoo</a><nav aria-label="Main navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav></header>
    <main>
      <section id="about" className="intro">
        <div><p className="label">Digital innovation · Data · AI</p><h1>Vikornsak<br/><i>Raknoo</i></h1>
          <p>I lead the Digital Innovation and Information Data Division at ONESQA. My work brings together software engineering, education data and AI to help people find information and use it in their work.</p>
          <a className="action" href="#work">Explore my work ↓</a></div>
        <img src="./vikornsak-raknoo.jpg" alt="Vikornsak Raknoo" />
      </section>
      <section id="work">
        <h2>Project directory</h2>
        {projectGroups.map(group => (
          <article className="work-group" key={group.title}>
            <h3>{group.title} <small>({group.projects.length})</small></h3>
            <p>{group.description}</p>
            <table className="projects" aria-label={group.title}>
              <thead><tr><th scope="col">Project</th><th scope="col">Technologies</th></tr></thead>
              <tbody>{group.projects.map(([name, technologies]) => (
                <tr key={name}><th scope="row">{name}</th><td>{technologies}</td></tr>
              ))}</tbody>
            </table>
          </article>
        ))}
      </section>
      <section id="experience"><h2>Experience</h2>
        <article><p className="label">2026 – Present</p><h3>Head of Digital Innovation and Information Data Division</h3><p>Office for National Education Standards and Quality Assessment (ONESQA)</p></article>
        <article><p className="label">2024 – 2026</p><h3>Computer Specialist</h3><p>Information Technology Unit, Strategy and Resources Management, Faculty of Medical Technology, Mahidol University</p></article>
      </section>
      <section id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact us</h2>
        <p>For project inquiries or collaborations, email me directly.</p>
        <div className="contact-links">
          <a className="action" href="mailto:vikornsak@gmail.com">vikornsak@gmail.com</a>
          <a className="action" href="https://github.com/kpdevspace">GitHub · kpdevspace</a>
        </div>
        <figure className="activity">
          <figcaption>GitHub contributions</figcaption>
          <div className="calendar-scroll" tabIndex={0} role="region" aria-label="Scrollable activity calendar">
            <img src="./contributions.svg" width="765" height="145" loading="lazy"
              alt="Daily GitHub contributions for kpdevspace over the past year. Brighter squares indicate more activity." />
          </div>
        </figure>
      </section>
    </main><footer>Vikornsak Raknoo</footer>
  </>
}

createRoot(document.getElementById('root')!).render(<Portfolio />)

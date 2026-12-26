import { Showcase } from "./Showcase";
import { createRoot } from "react-dom/client";
import "./style.css";

import { Contributions } from "./Contributions";
import { projectGroups } from "./projects";

function Portfolio() {
  return (
    <>
      <header>
        <a href="#about">Vikornsak Raknoo</a>
        <nav aria-label="Main navigation">
          <a href="#featured-projects">Featured</a>
          <a href="#selected">Selected work</a>
          <a href="#work">Directory</a>
          <a href="#expertise">Expertise</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <section id="about" className="intro">
          <div>
            <p className="label">Digital innovation · Data · AI</p>
            <h1>
              Vikornsak
              <br />
              <i>Raknoo</i>
            </h1>
            <p>
              I lead the Digital Innovation and Information Data Division at
              ONESQA. My work brings together software engineering, education
              data and AI to help people find information and use it in their
              work.
            </p>
            <a className="action" href="#featured-projects">
              Explore my work ↓
            </a>
          </div>
          <img src="./vikornsak-raknoo.jpg" alt="Vikornsak Raknoo" />
        </section>
        <Showcase />
        <section id="expertise">
          <h2>AI &amp; engineering expertise</h2>
          <div className="skills">
            <article>
              <h3>Agentic AI in software development</h3>
              <p>
                I use AI agents to explore requirements, develop software and
                test changes. I review the work with the people who will use it,
                especially when a change affects an established way of working.
              </p>
            </article>
            <article>
              <h3>AI cost optimization</h3>
              <p>
                I assess where language models save staff time and where they
                add expense. I consider the cost of checking and correcting an
                answer alongside the cost of generating it.
              </p>
            </article>
            <article>
              <h3>Data and enterprise software</h3>
              <p>
                I work with teams to agree on what their reports measure and
                design web and mobile tools around the decisions they need to
                make.
              </p>
            </article>
          </div>
        </section>
        <section id="work">
          <h2>Project directory</h2>
          {projectGroups.map((group) => (
            <article className="work-group" key={group.title}>
              <h3>
                {group.title} <small>({group.projects.length})</small>
              </h3>
              <p>{group.description}</p>
              <table className="projects" aria-label={group.title}>
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Technologies</th>
                  </tr>
                </thead>
                <tbody>
                  {group.projects.map(([name, technologies, description]) => (
                    <tr key={name}>
                      <th scope="row">
                        {name}
                        <span className="summary">{description}</span>
                      </th>
                      <td>{technologies}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </article>
          ))}
        </section>
        <section id="experience">
          <h2>Experience</h2>
          <article>
            <p className="label">2026 – Present</p>
            <h3>Head of Digital Innovation and Information Data Division</h3>
            <p>
              Office for National Education Standards and Quality Assessment
              (ONESQA)
            </p>
          </article>
          <article>
            <p className="label">2024 – 2026</p>
            <h3>Computer Specialist</h3>
            <p>
              Information Technology Unit, Strategy and Resources Management,
              Faculty of Medical Technology, Mahidol University
            </p>
          </article>
          <article>
            <p className="label">2018 – 2021</p>
            <h3>Chief Information Officer</h3>
            <p>Ricker Co., Ltd.</p>
            <p>
              Led technology planning, product prototyping, software delivery
              and team training.
            </p>
          </article>
          <article>
            <p className="label">2008 – 2018</p>
            <h3>
              Computer Technical Officer → Acting Head of Information &amp;
              Systems
            </h3>
            <p>Faculty of ICT, Mahidol University</p>
            <p>
              Developed university systems, managed software projects and
              mentored students and staff.
            </p>
          </article>
          <article>
            <p className="label">2005 – 2007</p>
            <h3>Programmer</h3>
            <p>Nexbyte Co., Ltd.</p>
            <p>
              Worked on ERP modernization, web applications and reporting for
              the garment industry.
            </p>
          </article>
        </section>
        <section id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Contact us</h2>
          <p>For project inquiries or collaborations, email me directly.</p>
          <div className="contact-links">
            <a className="action" href="mailto:vikornsak@gmail.com">
              vikornsak@gmail.com
            </a>
            <a className="action" href="https://github.com/kpdevspace">
              GitHub · kpdevspace
            </a>
          </div>
          <Contributions />
        </section>
      </main>
      <footer>Vikornsak Raknoo</footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Portfolio />);

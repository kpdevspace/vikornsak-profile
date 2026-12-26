import { useRef, useState } from "react";
import { projectGroups } from "./projects";

import { DirectoryCover, type Project } from "./DirectoryCover";

type Slide = readonly [string, string];
// Only reviewed public excerpts belong here or in public/work.
const extras: Record<Project[3], [Slide, ...Slide[]]> = {
  akira: [
    ["akira-mobile", "Mobile prototype · Questions for schools"],
  ],
  extractor: [
    ["extractor-dashboard", "Empty dashboard before a report is added"],
  ],
  clinic: [
    ["clinic-mobile", "Mobile design preview · CareOne landing page"],
    ["clinic-network", "Design preview · Clinic network"],
  ],
  weather: [
    ["weather-map", "Thailand map from the demo · © OpenStreetMap contributors"],
    ["weather-glossary", "Demo glossary of space weather terms"],
  ],
  enterprise: [
    ["enterprise-filter", "Report filters · Date range and business unit"],
  ],
  inventory: [
    ["inventory-actions", "Stock controls · Issue, receive and count"],
  ],
  concrete: [
    ["concrete-orders", "Mobile header · Orders in progress"],
  ],
  airport: [
    ["airport-view", "Visual tracking view · Anonymous markers"],
  ],
  university: [
    ["university-publications", "Research project tabs · Publications"],
  ],
  funding: [
    ["funding-search", "Research funding search controls"],
  ],
  registration: [
    ["registration-summary", "Portfolio overview · Registration design skills"],
  ],
  blueprint: [
    ["blueprint-summary", "Portfolio overview · Data architecture skills"],
  ],
  swift: [
    ["swift-intro", "Course introduction from the README"],
  ],
  voice: [
    ["voice-checks", "README excerpt · Automated quality checks"],
  ],
  governance: [
    ["governance-toolbar", "Process viewer · Zoom controls"],
  ],
  gov: [
    ["gov-coverage", "Rendered template · Coverage panel header"],
  ],
  platform: [
    ["platform-access", "Rendered component · Blank sign-in form"],
  ],
  member: [
    ["member-confirm", "Rendered template · Password reset confirmation"],
  ],
  flask: [
    ["flask-invoice", "Rendered template · Blank invoice form"],
  ],
  forms: [
    ["forms-product", "Rendered template · Product fields"],
  ],
  chat: [
    ["chat-results", "Rendered template · Empty results and CSV export"],
  ],
  performance: [
    ["performance-feedback", "Component preview · Feedback inbox before the first review"],
  ],
  survey: [
    ["survey-success", "Component preview · Assessment confirmation"],
  ],
  strategy: [
    ["strategy-search", "Component preview · Search by project or KPI"],
  ],
  prompt: [
    ["prompt-create", "Component preview · New prompt title"],
  ],
  med: [
    ["med-notes", "Component preview · Blank assessment notes"],
  ],
  hearing: [["hearing-start", "Start a hearing test"], ["hearing-end", "Test completion screen"]],
  mobile: [["mobile-scan", "Scanner view in the iOS prototype"]],
  reports: [["reports-ask", "Question workspace header"]],
  courses: [["courses-detail", "Course detail with sample content"]],
  solar: [["solar-options", "Package comparison header"]],
  portfolio: [["portfolio-selected", "Selected work gallery"]],
};

export function Directory() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Project>();
  const [index, setIndex] = useState(0);
  const touch = useRef<React.Touch | null>(null);
  const slides: Slide[] = selected
    ? [[selected[3], selected[4]], ...extras[selected[3]]]
    : [];
  const multiple = slides.length > 1;
  function move(step: number) {
    setIndex(i => (i + step + slides.length) % slides.length);
  }
  return (
    <section id="work">
      <h2>Project directory</h2>
      {projectGroups.map((group) => (
        <article className="work-group" key={group.title}>
          <h3>
            {group.title} <small>({group.projects.length})</small>
          </h3>
          <p>{group.description}</p>
          <ul className="directory-list">
            {group.projects.map((project) => {
              const [name, technologies, summary, image] = project;
              return (
                <li key={name}>
                  <button
                    className="directory-open"
                    aria-haspopup="dialog"
                    aria-label={"View " + name}
                    onClick={() => {
                      setIndex(0);
                      setSelected(project);
                      dialog.current?.showModal();
                      dialog.current?.scrollTo(0, 0);
                    }}
                  >
                    <DirectoryCover slug={image} />
                    <span>
                      <strong>{name}</strong>
                      <span className="summary">{summary}</span>
                    </span>
                    <span className="tools">{technologies}</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </article>
      ))}
      <dialog
        className="directory-dialog"
        ref={dialog}
        onClose={() => setSelected(undefined)}
        onKeyDown={event => {
          if (!multiple) return;
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        aria-labelledby="directory-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="case">
          <button
            className="dismiss"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          {selected && (
            <>
              <h3 id="directory-title">{selected[0]}</h3>
              <figure>
                <div
                  className={multiple ? "slide-frame" : undefined}
                  onTouchStart={event => {
                    touch.current = event.touches.length === 1 ? event.touches[0] : null;
                  }}
                  onTouchEnd={event => {
                    if (!multiple || !touch.current) return;
                    const end = event.changedTouches[0];
                    const dx = end.clientX - touch.current.clientX;
                    const dy = end.clientY - touch.current.clientY;
                    touch.current = null;
                    if (Math.abs(dx) > Math.max(40, Math.abs(dy))) move(dx < 0 ? 1 : -1);
                  }}
                >
                  <img
                    key={slides[index][0]}
                    src={"./work/" + slides[index][0] + ".webp"}
                    alt={selected[0] + " — " + slides[index][1]}
                  />
                </div>
                <figcaption>
                  {multiple && <button aria-label="Previous image" onClick={() => move(-1)}>←</button>}
                  <span aria-live="polite" aria-atomic="true">
                    {multiple && <b>{index + 1} / {slides.length} · </b>}
                    {slides[index][1]}
                  </span>
                  {multiple && <button aria-label="Next image" onClick={() => move(1)}>→</button>}
                </figcaption>
              </figure>
              <p>{selected[5]}</p>
              {selected[1] !== "—" && <p className="stack">{selected[1]}</p>}
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}

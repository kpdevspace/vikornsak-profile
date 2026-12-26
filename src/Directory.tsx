import { useRef, useState } from "react";
import { projectGroups } from "./projects";

type Project = (typeof projectGroups)[number]["projects"][number];

export function Directory() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Project>();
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
                      setSelected(project);
                      dialog.current?.showModal();
                      dialog.current?.scrollTo(0, 0);
                    }}
                  >
                    <img
                      loading="lazy"
                      src={"./work/" + image + ".webp"}
                      alt=""
                    />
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
                <img
                  key={selected[3]}
                  src={"./work/" + selected[3] + ".webp"}
                  alt={selected[0] + " — " + selected[4]}
                />
                <figcaption>{selected[4]}</figcaption>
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

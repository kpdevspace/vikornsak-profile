import { useRef, useState } from "react";
import { projectGroups } from "./projects";
import { ProjectArt } from "./ProjectArt";
import "./art.css";

const features = [
  {
    name: "Akira Chatbot",
    image: "conversation",
    title: "Finding the right guidance",
    text: "A question about an assessment can mean different things to a school and a parent. I designed Akira to help people find guidance relevant to their role, ask follow-up questions and check the original reference.",
    projects: ["Akira Chatbot"],
  },
  {
    name: "SSRI",
    image: "reporting",
    title: "Making sense of education data",
    text: "When a team asks how many schools fall into a particular category, the reporting period matters. My work on Self-Service Report Intelligence helps readers explore the figures, understand what they cover and return to a report later.",
    projects: ["Self-Service Report Intelligence (SSRI)"],
  },
  {
    name: "ERP Enterprise Mobile",
    image: "mobile",
    title: "From the office to the field",
    text: "A service technician on site and a colleague at a desk need different views of the same job. My work on enterprise and mobile applications focuses on making service information and job updates available where people work.",
    projects: ["KP Enterprise ERP", "KP Mobile Suites"],
  },
];

const selected = [
  [
    "University Research Information System",
    "research",
    "Research",
    "Research administrators need to see which publications belong to a project. I developed a web application that brings these records together for university reporting.",
  ],
  [
    "Inventory and After-Sales Management",
    "enterprise",
    "Enterprise",
    "I built web and mobile tools so sales and service staff can review available stock and look up information while assisting customers after a sale.",
  ],
  [
    "Hearing Assessment",
    "hearing",
    "Healthcare",
    "I developed a hearing test for iOS. The design challenge was to keep the interaction simple so a person taking the test could concentrate on what they heard.",
  ],
  [
    "Concrete Production Tracking",
    "logistics",
    "Enterprise",
    "I designed a shared view of production and delivery progress so office and field teams can answer questions about the status of an order.",
  ],
  [
    "Membership Touch Point",
    "membership",
    "Enterprise",
    "I developed a membership service for retail staff who assist customers at different points of contact. The emphasis was on a consistent experience for returning members.",
  ],
  [
    "Airport Screening Management",
    "screening",
    "Healthcare",
    "I developed administrative software for an airport screening project. It gave the team a way to organize screening records and follow up on cases during the COVID-19 response.",
  ],
  [
    "Research Management System (Phase 2)",
    "funding",
    "Research",
    "I worked on the second phase of a research management system. The work helped administrators review who was involved in a study and how its funding was allocated.",
  ],
] as const;

const directory = new Map<string, readonly string[]>();
for (const group of projectGroups) {
  for (const project of group.projects) directory.set(project[0], project);
}

const examples = {
  research: [
    "Research portfolio",
    "Active studies",
    "12",
    "Publications",
    "28",
  ],
  enterprise: [
    "Service desk",
    "Spare parts in stock",
    "46",
    "Service requests",
    "8",
  ],
  hearing: ["Hearing assessment", "Left ear", "Complete", "Right ear", "Ready"],
  logistics: [
    "Order overview",
    "Batch A",
    "In production",
    "Batch B",
    "Delivered",
  ],
  membership: [
    "Digital membership",
    "Member ID",
    "DEMO-01",
    "Status",
    "Active",
  ],
  screening: ["Screening desk", "Waiting", "5", "Completed", "24"],
  funding: ["Research funding", "Grants", "8", "Research teams", "6"],
};

function Preview({ kind }: { kind: keyof typeof examples }) {
  const [title, first, value, second, other] = examples[kind];
  return (
    <figure className="preview">
      <figcaption>Illustration · Sample data</figcaption>
      <div>
        <strong>{title}</strong>
        <dl>
          <dt>{first}</dt>
          <dd>{value}</dd>
          <dt>{second}</dt>
          <dd>{other}</dd>
        </dl>
      </div>
    </figure>
  );
}

export function Showcase() {
  const [feature, choose] = useState(features[0]);
  const [category, filter] = useState("All work");
  const [current, setCurrent] = useState<(typeof selected)[number]>(
    selected[0],
  );
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <section id="featured-projects">
        <p className="label">Featured projects</p>
        <div className="choices">
          {features.map((item) => (
            <button
              key={item.name}
              aria-pressed={feature === item}
              onClick={() => choose(item)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="spotlight" aria-live="polite">
          <div>
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
            <p className="stack">
              {feature.projects
                .map((name) => directory.get(name)?.[1])
                .join(" · ")}
            </p>
            <a href="#work">View project directory ↓</a>
          </div>
          <img
            key={feature.image}
            src={"./" + feature.image + ".webp"}
            alt=""
            width="1536"
            height="1024"
          />
        </div>
      </section>
      <section id="selected">
        <h2>Selected work</h2>
        <div className="choices">
          {["All work", "Enterprise", "Research", "Healthcare"].map((item) => (
            <button
              key={item}
              aria-pressed={category === item}
              onClick={() => filter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="cards">
          {selected
            .filter((item) => category === "All work" || category === item[2])
            .map((item) => (
              <button
                className="project-card"
                key={item[0]}
                onClick={() => {
                  setCurrent(item);
                  dialog.current?.showModal();
                }}
              >
                <ProjectArt kind={item[1]} />
                <strong>{item[0]} ↗</strong>
                <span>{directory.get(item[0])?.[2]}</span>
              </button>
            ))}
        </div>
        <dialog
          ref={dialog}
          aria-labelledby="project-title"
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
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
            <Preview kind={current[1]} />
            <h3 id="project-title">{current[0]}</h3>
            <p>{current[3]}</p>
            <p className="stack">{directory.get(current[0])?.[1]}</p>
          </div>
        </dialog>
      </section>
    </>
  );
}

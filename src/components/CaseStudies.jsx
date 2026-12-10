import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/projects";
import { projectImages } from "../data/images";
import CaseStudyModal from "./CaseStudyModal";

// Card with a restrained pointer tilt (mouse only; CSS does the smoothing, so there is no animation loop).
function Card({ project, cover, onOpen }) {
  const tilt = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
  };
  const reset = (e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); };
  return (
    <button className="pcard" data-cursor="View" onClick={onOpen} onPointerMove={tilt} onPointerLeave={reset} aria-label={`View case study: ${project.title}`}>
      <span className="pcard__media">
        {cover ? <img src={cover.src} alt="" loading="lazy" decoding="async" /> : <span className="pcard__ph">{project.title.split(" ").slice(0, 2).map((w) => w[0]).join("")}</span>}
      </span>
      <span className="pcard__body">
        <span className="label">{project.category}</span>
        <strong>{project.title}</strong>
        <span className="pcard__sum">{project.summary}</span>
        <span className="pcard__cta">View Case Study <ArrowUpRight size={15} aria-hidden="true" /></span>
      </span>
    </button>
  );
}

export default function CaseStudies() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const project = PROJECTS.find((p) => p.slug === open);
  return (
    <div className="cases">
      <h3 className="cases__title reveal">Featured case studies</h3>
      <ul className="cases__grid">
        {PROJECTS.map((p) => (
          <li key={p.slug} className="reveal">
            <Card project={p} cover={projectImages(p.slug)[0]} onOpen={() => setOpen(p.slug)} />
          </li>
        ))}
      </ul>
      {project && <CaseStudyModal project={project} images={projectImages(project.slug)} onClose={close} />}
    </div>
  );
}

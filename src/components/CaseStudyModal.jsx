import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import Lightbox from "./Lightbox";
import { sound } from "../audio/soundEngine";
import { lockScroll } from "../utils/scrollLock";

const SECTIONS = [
  ["role", "My role"], ["responsibilities", "Responsibilities"], ["objectives", "Objectives"], ["strategy", "Strategy"],
  ["process", "Creative process"], ["tools", "Tools"], ["deliverables", "Deliverables"], ["results", "Final results"]
];
const has = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v));

export default function CaseStudyModal({ project, images, onClose }) {
  const panel = useRef(null);
  const closeBtn = useRef(null);
  const [light, setLight] = useState(null);

  // Focus management: move focus in, keep Tab inside, restore focus on close. Esc closes (unless the image viewer is open).
  useEffect(() => {
    const prev = document.activeElement;
    closeBtn.current?.focus();
    sound.play("open");
    const unlock = lockScroll();
    return () => { unlock(); prev?.focus?.(); sound.play("close"); };
  }, []);
  useEffect(() => {
    const onKey = (e) => {
      if (light !== null) return;
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll("button, a[href]");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [light, onClose]);

  const dev = import.meta.env.DEV;
  return (
    <div className="case" onClick={onClose}>
      <article className="case__panel" role="dialog" aria-modal="true" aria-labelledby="case-title" ref={panel} onClick={(e) => e.stopPropagation()}>
        <button className="case__close" ref={closeBtn} onClick={onClose} aria-label="Close case study"><X size={20} /></button>
        <header className="case__head">
          <p className="label">{project.category}{project.period ? ` · ${project.period}` : ""}</p>
          <h2 id="case-title">{project.title}</h2>
          {project.overview && <p className="case__overview">{project.overview}</p>}
        </header>

        {images.length > 0 && (
          <ul className="case__gallery">
            {images.map((im, i) => (
              <li key={im.src} className={i === 0 ? "is-cover" : ""}>
                <button onClick={() => setLight(i)} data-cursor="Zoom" aria-label={`Open image ${i + 1}`}><img src={im.src} alt={im.name || project.title} loading="lazy" /></button>
              </li>
            ))}
          </ul>
        )}

        <div className="case__grid">
          {SECTIONS.map(([key, title]) => {
            const v = project[key];
            if (!has(v)) {
              return dev ? <section className="case__sec case__sec--empty" key={key}><h3 className="label">{title}</h3><p>Add “{key}” in src/data/projects.js (hidden on the live site until filled).</p></section> : null;
            }
            return (
              <section className="case__sec" key={key}>
                <h3 className="label">{title}</h3>
                {Array.isArray(v)
                  ? (key === "tools" || key === "deliverables"
                      ? <ul className="chips">{v.map((x) => <li key={x}>{x}</li>)}</ul>
                      : <ul className="case__list">{v.map((x) => <li key={x}>{x}</li>)}</ul>)
                  : <p>{v}</p>}
              </section>
            );
          })}
        </div>
      </article>
      {light !== null && <Lightbox items={images} index={light} onChange={setLight} onClose={() => setLight(null)} />}
    </div>
  );
}

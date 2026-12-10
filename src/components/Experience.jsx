import { EXPERIENCE, MAJOR_PROJECTS } from "../data/content";

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="exp-title">
      <div className="experience__col">
        <p className="eyebrow reveal">02 / Experience</p>
        <h2 className="reveal" id="exp-title">Experience across industries</h2>
        <ol className="timeline">
          {EXPERIENCE.map((job) => (
            <li className="timeline__item reveal" key={job.title + job.period}>
              <p className="label">{job.period}</p>
              <h3>{job.title}</h3>
              <p className="timeline__org">{job.org}</p>
              <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </li>
          ))}
          {MAJOR_PROJECTS.map((project) => (
            <li className="timeline__item reveal" key={project.title}>
              <p className="label">Major project</p>
              <h3>{project.title}</h3>
              <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

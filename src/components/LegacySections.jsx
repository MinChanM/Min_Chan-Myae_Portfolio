import { ArrowUpRight } from "lucide-react";

// TEMPORARY: the original starter sections, kept working until Milestone 3 rebuilds them.
export default function LegacySections() {
  return (
    <>
      <section className="intro section" id="about">
        <p className="eyebrow reveal">01 / THE PERSON BEHIND THE WORK</p>
        <div className="intro-grid">
          <h2 className="reveal">Creative by nature.<br/><span>Strategic by design.</span></h2>
          <div className="intro-body reveal">
            <p>I work across visual design, branding, marketing and digital experiences — bringing creative thinking and practical problem-solving together.</p>
            <p>This portfolio is a curated view of the work I create, the ideas I explore and the skills I continue to develop.</p>
            <a className="text-link" href="#contact">GET TO KNOW ME <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="profile-placeholder">PROFILE IMAGE / PERSONAL INTRODUCTION</div>
      </section>

      <section className="work section" id="work">
        <div className="section-heading reveal"><p className="eyebrow">02 / CREATIVE UNIVERSE</p><h2>Selected work<span>.</span></h2><p>A selection across visual communication and digital design.</p></div>
        <div className="project-grid">
          {[
            ["01", "Graphic Design", "Posters, advertising, social media and packaging"],
            ["02", "Branding & Visual Identity", "Logo systems, brand guidelines and identity design"],
            ["03", "UI/UX & Digital Products", "Websites, dashboards, applications and interfaces"]
          ].map(([n, title, desc]) => <article className="project-card reveal" key={n}>
            <div className={`project-visual visual-${n}`}><span>{n}</span><div className="visual-mark">{n === "01" ? "FORM" : n === "02" ? "IDENTITY" : "INTERFACE"}</div></div>
            <div className="project-meta"><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={18}/></div>
          </article>)}
        </div>
      </section>

      <section className="statement section" id="strategy">
        <p className="eyebrow reveal">03 / BEYOND THE CANVAS</p>
        <h2 className="reveal">Design with intent.<br/><span>Think in systems.</span></h2>
        <p className="statement-copy reveal">Business & Marketing Strategy · Campaigns · Content · Analysis · Leadership</p>
      </section>

      <section className="lab section" id="lab">
        <p className="eyebrow reveal">04 / EXPERIMENTS & EXPLORATION</p>
        <div className="lab-grid"><h2 className="reveal">The Digital Lab<span>.</span></h2><p className="reveal">A growing collection of development projects, IT experiments, prototypes and things built through curiosity.</p></div>
        <div className="lab-panel reveal"><span>IN PROGRESS</span><strong>BUILD / TEST / LEARN / REPEAT</strong></div>
      </section>

      <footer className="contact section" id="contact">
        <p className="eyebrow reveal">05 / START A CONVERSATION</p>
        <h2 className="reveal">Have a good<br/><span>idea in mind?</span></h2>
        <a className="contact-link reveal" href="mailto:hello@example.com">LET'S TALK <ArrowUpRight size={18}/></a>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} MIN CHAN MYAE</span><span>DESIGNED TO EVOLVE.</span><a href="#top">BACK TO TOP ↑</a></div>
      </footer>
    </>
  );
}

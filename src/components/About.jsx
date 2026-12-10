import { MapPin, Mail, Phone, Link2 } from "lucide-react";
import { PROFILE, ABOUT_PARAGRAPHS, PILLARS, EDUCATION, QUALIFICATIONS, SKILLS, INDUSTRIES } from "../data/content";
import profile from "../assets/profile.jpg";

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="about__col">
        <p className="eyebrow reveal">01 / About</p>
        <h2 className="reveal" id="about-title">A designer building toward technology and business.</h2>
        {ABOUT_PARAGRAPHS.map((t) => <p className="lead reveal" key={t.slice(0, 20)}>{t}</p>)}
        <ul className="pillars reveal">
          {PILLARS.map(([t, q, d]) => <li key={t}><span className="pillars__q">{q}</span><strong>{t}</strong><span>{d}</span></li>)}
        </ul>
        <div className="profile__grid">
          <figure className="profile__photo reveal"><img src={profile} alt="Portrait of Min Chan Myae" loading="lazy" /></figure>
          <div className="profile__info">
            <ul className="contact-list reveal">
              <li><MapPin size={16} aria-hidden="true" />{PROFILE.location}</li>
              <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
              {PROFILE.phones.map((p) => <li key={p}><Phone size={16} aria-hidden="true" /><a href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>)}
              <li><Link2 size={16} aria-hidden="true" /><a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">{PROFILE.linkedinLabel}</a></li>
            </ul>
            <div className="info-block reveal"><h3 className="label">Education</h3>
              {EDUCATION.map(([a, b]) => <p key={a}><strong>{a}</strong><br />{b}</p>)}</div>
            <div className="info-block reveal"><h3 className="label">Other qualifications</h3>
              <ul className="plain">{QUALIFICATIONS.map((q) => <li key={q}>{q}</li>)}</ul></div>
            <div className="info-block reveal"><h3 className="label">Languages</h3>
              {PROFILE.languages.map(([l, lv]) => <p key={l}><strong>{l}</strong> — {lv}</p>)}</div>
          </div>
        </div>
        <div className="skills reveal">
          {Object.entries(SKILLS).map(([group, items]) => (
            <div key={group}><h3 className="label">{group}</h3><ul className="chips">{items.map((s) => <li key={s}>{s}</li>)}</ul></div>
          ))}
          <div><h3 className="label">Industries worked with</h3><ul className="chips">{INDUSTRIES.map((s) => <li key={s}>{s}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}
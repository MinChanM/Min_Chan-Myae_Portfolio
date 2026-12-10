import { ArrowUpRight, Download } from "lucide-react";
import { PROFILE } from "../data/content";

export default function Contact() {
  return (
    <>
      <section className="section contact" id="contact" aria-labelledby="contact-title">
        <div className="contact__col">
          <p className="eyebrow reveal">05 / Contact</p>
          <h2 className="reveal" id="contact-title">Have a project<br /><span>in mind?</span></h2>
          <a className="contact-link reveal" href={`mailto:${PROFILE.email}`}>{PROFILE.email} <ArrowUpRight size={18} aria-hidden="true" /></a>
          <p className="reveal contact__meta">{PROFILE.phones.join("  ·  ")}<br />{PROFILE.location}</p>
          <a className="button button--solid reveal" href={PROFILE.cv} download>Download CV <Download size={15} aria-hidden="true" /></a>
        </div>
      </section>
      <footer className="footer-bottom">
        <span>© {new Date().getFullYear()} {PROFILE.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}

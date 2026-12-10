import { ArrowDown, Download } from "lucide-react";
import { PROFILE, HERO_FACTS } from "../data/content";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__top">
          <h1 className="hero__title" id="hero-title">{PROFILE.name}</h1>
          <p className="label hero__label">{PROFILE.identity}</p>
        </div>

        {/* Empty slot: keeps the layout open for the fixed 3D statue. */}
        <div className="hero__stage" />

        <h2 className="hero__headline">{PROFILE.headline[0]}<br />{PROFILE.headline[1]}</h2>

        <div className="hero__aside">
          <p className="hero__description">{PROFILE.heroText}</p>
          <div className="hero__actions">
            <a className="button" href="#work">Explore my work <ArrowDown size={15} aria-hidden="true" /></a>
            <a className="button button--solid" href={PROFILE.cv} download>Download CV <Download size={15} aria-hidden="true" /></a>
          </div>
        </div>

        <ul className="hero__facts" aria-label="At a glance">
          {HERO_FACTS.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
        </ul>
      </div>
    </section>
  );
}

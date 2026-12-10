import { Download, Volume2, VolumeX } from "lucide-react";
import { sound } from "../audio/soundEngine";
import { useSoundEnabled } from "../hooks/useSound";
import { PROFILE } from "../data/content";

const links = [["about", "About"], ["experience", "Experience"], ["work", "Work"], ["certificates", "Certificates"], ["contact", "Contact"]];

export default function Header({ active }) {
  const on = useSoundEnabled();
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#top" aria-label="MIN CHAN MYAE — back to top">MIN CHAN MYAE</a>
      <nav className="site-header__nav" aria-label="Primary">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "is-active" : ""} aria-current={active === id ? "location" : undefined}>{label}</a>
        ))}
      </nav>
      <div className="site-header__tools">
        <button className="sound-toggle" onClick={() => sound.setEnabled(!on)} aria-pressed={on} aria-label={on ? "Turn sound off" : "Turn sound on"} title={on ? "Sound on" : "Sound off"}>
          {on ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
        </button>
        <a className="site-header__cv" href={PROFILE.cv} download aria-label="Download CV (PDF)"><Download size={14} aria-hidden="true" /><span>CV</span></a>
      </div>
    </header>
  );
}

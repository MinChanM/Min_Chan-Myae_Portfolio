import { useEffect, useRef, useSyncExternalStore } from "react";
import { sound } from "../audio/soundEngine";

export const useSoundEnabled = () => useSyncExternalStore(sound.subscribe, sound.isEnabled, () => false);

const HOVER = ".site-header__nav a, .site-header__brand, .site-header__cv, .button, .pcard, .tab, .chip, .gallery button, .case__gallery button, .contact-link, .lightbox__btn, .case__close";

// One set of delegated listeners for the whole site — no per-component wiring.
export default function useSiteSounds(activeSection) {
  useEffect(() => {
    let lastEl = null;
    const onOver = (e) => {
      if (e.pointerType !== "mouse") return; // no hover sounds on touch
      const el = e.target instanceof Element ? e.target.closest(HOVER) : null;
      if (el && el !== lastEl) sound.play("tick");
      lastEl = el;
    };
    const onClick = (e) => {
      const t = e.target instanceof Element ? e.target : null;
      if (!t || t.closest(".sound-toggle, .pcard")) return; // toggle plays its own; cards play "open"
      if (t.closest("a[download]")) sound.play("chime");
      else if (t.closest("a[href], button, [role='tab']")) sound.play("click");
    };
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("pointerover", onOver); document.removeEventListener("click", onClick); };
  }, []);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    sound.play("whoosh");
  }, [activeSection]);
}

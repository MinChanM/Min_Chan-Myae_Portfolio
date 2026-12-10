import { useEffect, useRef } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

// A contextual ring that FOLLOWS the normal cursor (the real cursor is never hidden).
// Desktop mouse only. The animation loop runs only while the ring is catching up to the pointer.
export default function CustomCursor() {
  const ring = useRef(null);
  const label = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || reduced) return undefined;
    const el = ring.current;
    const pos = { x: -100, y: -100 }, target = { x: -100, y: -100 };
    let raf = 0;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.22;
      pos.y += (target.y - pos.y) * 0.22;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      raf = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.4 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX; target.y = e.clientY;
      if (!el.classList.contains("is-on")) { pos.x = target.x; pos.y = target.y; el.classList.add("is-on"); }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onOver = (e) => {
      const t = e.target instanceof Element ? e.target : null;
      const ctx = t?.closest("[data-cursor]");
      if (ctx) { label.current.textContent = ctx.dataset.cursor; el.dataset.state = "label"; }
      else if (t?.closest("a, button, [role='tab'], input")) { label.current.textContent = ""; el.dataset.state = "link"; }
      else { label.current.textContent = ""; el.dataset.state = ""; }
    };
    const onLeave = () => el.classList.remove("is-on");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return <div className="cursor" ref={ring} aria-hidden="true"><span ref={label} /></div>;
}

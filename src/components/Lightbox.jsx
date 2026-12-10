import { useCallback, useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize } from "lucide-react";
import { lockScroll } from "../utils/scrollLock";

const MIN = 1, MAX = 5;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** Image viewer: fits the whole image on screen, then zoom (wheel / pinch / double-click / buttons / + − 0) and pan (drag). */
export default function Lightbox({ items, index, onClose, onChange }) {
  const [view, setView] = useState({ z: 1, x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const vref = useRef(view);
  const root = useRef(null);
  const stage = useRef(null);
  const imgRef = useRef(null);
  const pts = useRef(new Map());
  const g = useRef({ downOnImg: false, moved: false, lastDist: 0, start: { x: 0, y: 0 } });

  const apply = useCallback((v) => { vref.current = v; setView(v); }, []);

  // Keep the picture from being dragged out of view.
  const clampPan = useCallback((z, x, y) => {
    const img = imgRef.current, s = stage.current;
    if (!img || !s) return { x, y };
    const mx = Math.max(0, (img.offsetWidth * z - s.clientWidth) / 2);
    const my = Math.max(0, (img.offsetHeight * z - s.clientHeight) / 2);
    return { x: clamp(x, -mx, mx), y: clamp(y, -my, my) };
  }, []);

  // Zoom keeping the point under (cx, cy) fixed.
  const zoomAt = useCallback((nz, cx, cy) => {
    const v = vref.current;
    nz = clamp(nz, MIN, MAX);
    if (nz === v.z) return;
    if (nz === 1) { apply({ z: 1, x: 0, y: 0 }); return; }
    const r = stage.current.getBoundingClientRect();
    const ox = cx - (r.left + r.width / 2), oy = cy - (r.top + r.height / 2);
    const k = nz / v.z;
    apply({ z: nz, ...clampPan(nz, ox - (ox - v.x) * k, oy - (oy - v.y) * k) });
  }, [apply, clampPan]);

  const zoomCentre = useCallback((factor) => {
    const r = stage.current.getBoundingClientRect();
    zoomAt(vref.current.z * factor, r.left + r.width / 2, r.top + r.height / 2);
  }, [zoomAt]);

  useEffect(() => lockScroll(), []);                                  // safe nested scroll lock
  useEffect(() => { apply({ z: 1, x: 0, y: 0 }); }, [index, apply]);  // new image → back to "fit"

  // Wheel / trackpad pinch (needs a non-passive listener so Ctrl+wheel doesn't zoom the whole page).
  useEffect(() => {
    const el = root.current;
    const onWheel = (e) => { e.preventDefault(); zoomAt(vref.current.z * Math.exp(-e.deltaY * 0.0016), e.clientX, e.clientY); };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  useEffect(() => {
    const next = () => onChange((index + 1) % items.length);
    const prev = () => onChange((index - 1 + items.length) % items.length);
    const onKey = (e) => {
      const v = vref.current;
      if (e.key === "Escape") onClose();
      else if (e.key === "+" || e.key === "=") zoomCentre(1.4);
      else if (e.key === "-" || e.key === "_") zoomCentre(1 / 1.4);
      else if (e.key === "0") apply({ z: 1, x: 0, y: 0 });
      else if (e.key === "ArrowRight") { if (v.z > 1) apply({ ...v, ...clampPan(v.z, v.x - 80, v.y) }); else next(); }
      else if (e.key === "ArrowLeft") { if (v.z > 1) apply({ ...v, ...clampPan(v.z, v.x + 80, v.y) }); else prev(); }
      else if (e.key === "ArrowUp" && v.z > 1) apply({ ...v, ...clampPan(v.z, v.x, v.y + 80) });
      else if (e.key === "ArrowDown" && v.z > 1) apply({ ...v, ...clampPan(v.z, v.x, v.y - 80) });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onChange, zoomCentre, apply, clampPan]);

  const dist = () => { const [a, b] = [...pts.current.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };

  const onPointerDown = (e) => {
    if (e.target.closest("button")) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    g.current.downOnImg = e.target === imgRef.current;
    g.current.moved = false;
    g.current.start = { x: e.clientX, y: e.clientY };
    if (pts.current.size === 2) g.current.lastDist = dist();
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    const prev = pts.current.get(e.pointerId);
    if (!prev) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size === 2) {                                   // two fingers: pinch
      const [a, b] = [...pts.current.values()];
      const d = dist();
      if (g.current.lastDist) zoomAt(vref.current.z * (d / g.current.lastDist), (a.x + b.x) / 2, (a.y + b.y) / 2);
      g.current.lastDist = d; g.current.moved = true;
      return;
    }
    if (Math.hypot(e.clientX - g.current.start.x, e.clientY - g.current.start.y) > 5) g.current.moved = true;
    const v = vref.current;
    if (v.z > 1 && g.current.moved) {                               // one pointer, zoomed in: pan
      setDragging(true);
      apply({ ...v, ...clampPan(v.z, v.x + (e.clientX - prev.x), v.y + (e.clientY - prev.y)) });
    }
  };
  const onPointerUp = (e) => {
    pts.current.delete(e.pointerId);
    if (pts.current.size < 2) g.current.lastDist = 0;
    if (pts.current.size === 0) setDragging(false);
  };
  const onClick = (e) => {
    e.stopPropagation();                                            // never let this click reach the case-study modal behind
    if (e.target.closest("button")) return;
    if (!g.current.downOnImg && !g.current.moved) onClose();       // click on the dark area closes
  };
  const onDoubleClick = (e) => {
    if (!g.current.downOnImg) return;
    if (vref.current.z > 1) apply({ z: 1, x: 0, y: 0 }); else zoomAt(2.5, e.clientX, e.clientY);
  };

  const item = items[index];
  if (!item) return null;
  const zoomed = view.z > 1.001;
  const step = (fn) => (e) => { e.stopPropagation(); fn(); };

  return (
    <div className={zoomed ? "lightbox is-zoomed" : "lightbox"} ref={root} role="dialog" aria-modal="true" aria-label="Image viewer"
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
      onClick={onClick} onDoubleClick={onDoubleClick}>
      <button className="lightbox__btn lightbox__close" onClick={step(onClose)} aria-label="Close"><X size={22} /></button>
      {items.length > 1 && <button className="lightbox__btn lightbox__prev" onClick={step(() => onChange((index - 1 + items.length) % items.length))} aria-label="Previous"><ChevronLeft size={26} /></button>}
      <div className="lightbox__stage" ref={stage}>
        <img ref={imgRef} src={item.src} alt={item.name} draggable={false}
          style={{ transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.z})`, transition: dragging ? "none" : "transform .25s ease" }} />
      </div>
      {items.length > 1 && <button className="lightbox__btn lightbox__next" onClick={step(() => onChange((index + 1) % items.length))} aria-label="Next"><ChevronRight size={26} /></button>}

      <div className="lightbox__bar">
        <button className="lightbox__tool" onClick={step(() => zoomCentre(1 / 1.4))} aria-label="Zoom out" disabled={!zoomed}><ZoomOut size={18} /></button>
        <span aria-live="polite">{Math.round(view.z * 100)}%</span>
        <button className="lightbox__tool" onClick={step(() => zoomCentre(1.4))} aria-label="Zoom in" disabled={view.z >= MAX}><ZoomIn size={18} /></button>
        <button className="lightbox__tool" onClick={step(() => apply({ z: 1, x: 0, y: 0 }))} aria-label="Fit to screen" disabled={!zoomed}><Maximize size={16} /></button>
        {items.length > 1 && <span className="lightbox__count">{index + 1} / {items.length}</span>}
      </div>
    </div>
  );
}

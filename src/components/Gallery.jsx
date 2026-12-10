import { useState } from "react";
import Lightbox from "./Lightbox";

// Masonry-style grid of images; shows friendly placeholder tiles until real images are added.
export default function Gallery({ items, emptyHint }) {
  const [open, setOpen] = useState(null);
  if (!items.length) {
    return (
      <div className="gallery gallery--empty" role="note">
        {[0, 1, 2].map((i) => <div className="placeholder" key={i}>{i === 0 ? emptyHint : ""}</div>)}
      </div>
    );
  }
  return (
    <>
      <ul className="gallery">
        {items.map((it, i) => (
          <li key={it.src}>
            <button data-cursor="Zoom" onClick={() => setOpen(i)} aria-label={`Open image: ${it.name || i + 1}`}>
              <img src={it.src} alt={it.name} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}

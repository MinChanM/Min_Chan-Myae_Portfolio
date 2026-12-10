import { useState } from "react";
import { CATEGORIES, folderOf } from "../data/content";
import { imagesIn } from "../data/images";
import Gallery from "./Gallery";
import CaseStudies from "./CaseStudies";

const allFolders = (cat) => cat.subs.map((s) => folderOf(cat, s));

export default function Work() {
  const [catId, setCatId] = useState(CATEGORIES[0].id);
  const [subId, setSubId] = useState("all");
  const cat = CATEGORIES.find((c) => c.id === catId);
  const pickCat = (id) => { setCatId(id); setSubId("all"); };

  const sub = cat.subs.find((s) => s[0] === subId);
  // "All" also includes images placed directly in the category folder.
  const items = imagesIn(sub ? [folderOf(cat, sub)] : [cat.id, ...allFolders(cat)]);
  const folder = `src/assets/portfolio/${sub ? folderOf(cat, sub) : cat.id}/`;

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <p className="eyebrow reveal">03 / Work</p>
      <h2 className="reveal" id="work-title">Work across design, technology and business</h2>

      <CaseStudies />

      <h3 className="cases__title reveal">All work by category</h3>
      <div className="tabs reveal" role="tablist" aria-label="Work categories">
        {CATEGORIES.map((c) => {
          const n = imagesIn([c.id, ...allFolders(c)]).length;
          return (
            <button key={c.id} role="tab" aria-selected={c.id === catId} className={c.id === catId ? "tab is-active" : "tab"} onClick={() => pickCat(c.id)}>
              <span className="tab__no">{c.no}</span>{c.short}{n ? <span className="tab__count">{n}</span> : null}
            </button>
          );
        })}
      </div>

      <div className="work__panel" role="tabpanel">
        <h3 className="work__title">{cat.no} — {cat.label}</h3>
        <p className="work__blurb">{cat.blurb}</p>
        {cat.note && <p className="work__note">{cat.note}</p>}
        <div className="chips chips--filter" aria-label="Filter">
          <button className={!sub ? "chip is-active" : "chip"} onClick={() => setSubId("all")}>All</button>
          {cat.subs.map(([id, label]) => (
            <button key={id} className={subId === id ? "chip is-active" : "chip"} onClick={() => setSubId(id)}>{label}</button>
          ))}
        </div>
        <Gallery key={cat.id + subId} items={items} emptyHint={`Add images to ${folder}`} />
      </div>
    </section>
  );
}

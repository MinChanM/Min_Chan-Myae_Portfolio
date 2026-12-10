import { certificateImages } from "../data/images";
import { QUALIFICATIONS } from "../data/content";
import Gallery from "./Gallery";

export default function Certificates() {
  const items = certificateImages();
  return (
    <section className="section certificates" id="certificates" aria-labelledby="cert-title">
      <p className="eyebrow reveal">04 / Certificates</p>
      <h2 className="reveal" id="cert-title">Certificates &amp; courses</h2>
      <ul className="chips reveal">{QUALIFICATIONS.map((q) => <li key={q}>{q}</li>)}</ul>
      <Gallery items={items} emptyHint="Add certificate images to src/assets/certificates/" />
    </section>
  );
}

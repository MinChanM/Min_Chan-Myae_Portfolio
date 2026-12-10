// Finds every image dropped into src/assets/portfolio/**, src/assets/projects/** and src/assets/certificates/**.
// We load all files, then keep the images by extension (case-insensitive: .jpg .JPG .Jpeg .PNG .webp .jfif …).
const IMG = /\.(jpe?g|png|webp|avif|gif|jfif|bmp)$/i;
const load = (mods) => Object.entries(mods).filter(([p]) => IMG.test(p));

const portfolio = load(import.meta.glob("../assets/portfolio/**/*", { eager: true, query: "?url", import: "default" }));
const projectImgs = load(import.meta.glob("../assets/projects/**/*", { eager: true, query: "?url", import: "default" }));
const certs = load(import.meta.glob("../assets/certificates/**/*", { eager: true, query: "?url", import: "default" }));

const byName = (a, b) => a[0].localeCompare(b[0], undefined, { numeric: true });
const toList = (entries) => [...entries].sort(byName).map(([path, src]) => ({ src, name: path.split("/").pop().replace(/\.[^.]+$/, "").replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ") }));

// folders: array of paths relative to src/assets/portfolio, e.g. ["graphic-design/poster"]. Includes nested sub-folders.
export function imagesIn(folders) {
  const prefixes = folders.map((f) => `../assets/portfolio/${f}/`);
  return toList(portfolio.filter(([p]) => prefixes.some((x) => p.startsWith(x))));
}
export const certificateImages = () => toList(certs);
export const projectImages = (slug) => toList(projectImgs.filter(([p]) => p.startsWith(`../assets/projects/${slug}/`)));

// One-time script: shrinks every image in src/assets, keeping the same file names.
import sharp from "sharp";
import { readdir, stat, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = "src/assets";
const MAX = 2400; // longest side in pixels — sharp enough for retina screens
const EXTS = [".png", ".jpg", ".jpeg", ".jfif"];
let before = 0, after = 0;

async function walk(dir) {
  for (const name of await readdir(dir)) {
    const file = path.join(dir, name);
    if ((await stat(file)).isDirectory()) { await walk(file); continue; }
    const ext = path.extname(name).toLowerCase();
    if (!EXTS.includes(ext)) continue;

    const input = await readFile(file);
    const img = sharp(input, { limitInputPixels: false })
      .rotate()
      .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true });

    const output = ext === ".png"
      ? await img.png({ palette: true, quality: 85, compressionLevel: 9, effort: 8 }).toBuffer()
      : await img.jpeg({ quality: 82, mozjpeg: true }).toBuffer();

    before += input.length;
    if (output.length < input.length) {
      await writeFile(file, output);
      after += output.length;
      console.log(`${name}: ${(input.length / 1e6).toFixed(1)}MB -> ${(output.length / 1e6).toFixed(1)}MB`);
    } else {
      after += input.length;
    }
  }
}

await walk(ROOT);
console.log(`\nDone: ${(before / 1e6).toFixed(0)}MB -> ${(after / 1e6).toFixed(0)}MB`);
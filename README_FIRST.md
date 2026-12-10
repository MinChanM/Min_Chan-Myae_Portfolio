# MIN CHAN MYAE — 3D Portfolio Starter

This is a working React + Vite starter for the full-scroll portfolio. It currently contains:
- A responsive page structure and navigation
- A persistent Three.js canvas in the hero
- A temporary metallic torus-knot placeholder
- GSAP scroll reveals and hero parallax
- Placeholder sections and editable copy

## 1. Install prerequisites
1. Install the current Node.js LTS version from https://nodejs.org/
2. Install Visual Studio Code.
3. Extract this ZIP to a normal folder, e.g. `Documents/min-chan-3d-portfolio`.
4. Open that folder in VS Code (File → Open Folder).
5. Open Terminal → New Terminal.

## 2. Run the website
Run these commands one at a time:

```bash
npm install
npm run dev
```

Vite will print a local address, usually `http://localhost:5173`. Ctrl+click it in the terminal or copy it into your browser.

To stop the server, click the terminal and press `Ctrl+C`.

## 3. While the custom 3D object is being made
Do not change the model integration code yet. Keep working on the model separately.
When ready, export an optimized `.glb` file and put it here:

`public/models/hero-object.glb`

Create the `models` folder if it does not exist. The site is already wired to load this exact path. If the model is missing or fails to load, a temporary metallic placeholder is shown.

## 4. Recommended Blender export checklist
- Apply object transforms (Ctrl+A → Rotation & Scale; apply location only if appropriate to your rig).
- Set the object's origin/pivot intentionally.
- Use real-world scale consistently; tell the developer the approximate dimensions.
- Keep the main mesh clean; remove hidden/internal geometry.
- Apply or pack textures; avoid external file paths.
- Export as glTF Binary (`.glb`).
- Include normals; export materials.
- Use a sensible polygon count; decimate only if visual quality remains acceptable.
- Test the exported GLB in a fresh Blender file or glTF viewer.
- Keep a separate high-quality master file (`.blend`) and a web-optimized `.glb`.
- For polished silver: metallic near 1.0 and low roughness are a starting point, but reflections depend on the website's environment map and lighting. A pure silver material without a good reflection environment can look flat/dark.

## 5. Important project facts
- The model path is `/models/hero-object.glb` (inside `public`).
- The hero model currently uses a scale of `1.7` and position `[0, -0.15, 0]` in `src/App.jsx`; these are temporary and will need tuning to your model.
- The placeholder material is metallic silver, but your actual model's material and environment should be checked after you send it.
- Contact email is currently `hello@example.com`. Replace it with your real public contact email before launch.
- All portfolio copy, projects, profile photo, CV and social links are placeholders / pending content.

## 6. Build for production
```bash
npm run build
npm run preview
```
The production output is created in `dist/`.

## 7. Troubleshooting
- `npm is not recognized`: install Node.js LTS, close and reopen VS Code, then retry.
- Blank page: open browser DevTools Console and copy the first red error.
- Model not visible: confirm exact filename and location; check GLB materials, scale, orientation, and export.
- Slow performance: reduce mesh complexity, texture resolution, shadow quality and device pixel ratio.
- If npm reports dependency issues, share the complete terminal output before changing package versions.

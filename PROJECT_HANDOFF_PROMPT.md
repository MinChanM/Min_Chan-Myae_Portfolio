# MASTER HANDOFF PROMPT — MIN CHAN MYAE 3D PORTFOLIO

You are continuing an existing project. Do not restart from scratch or discard working code.

## Project identity
Build a premium, fully immersive, scroll-driven 3D portfolio for **MIN CHAN MYAE**. The user is creating a custom organic 3D object with a polished silver finish and will provide the final model later. The website must be designed around that exact supplied object; do not invent or replace the user's hero object once supplied.

## Confirmed creative decisions
- Experience: FULL immersive 3D.
- 3D identity: organic abstract sculpture.
- Navigation: scroll-driven, cinematic transitions.
- Main model: user-created custom object, expected as `.glb` / `.gltf`; polished silver.
- Overall tone: premium, artistic, minimal, sophisticated.
- Avoid a generic gaming/tech template, excessive neon, purple/blue gradients, and clutter.
- The model should be the visual centerpiece, not a decorative afterthought.

## Existing implementation
This starter uses:
- React 18 + Vite
- Three.js
- React Three Fiber and Drei
- GSAP + ScrollTrigger
- Lucide React
- Plain CSS

Expected model path: `public/models/hero-object.glb`.

Main files:
- `src/App.jsx`: page sections, navigation, 3D scene and scroll animation
- `src/styles/global.css`: visual system and responsive styles
- `src/main.jsx`: app entry
- `README_FIRST.md`: setup and operating instructions

Current sections:
1. Hero
2. About
3. Creative Universe (Graphic Design, Branding & Visual Identity, UI/UX & Digital Product Design)
4. Business & Marketing Strategy
5. Digital Lab (development / IT projects)
6. Achievements
7. Contact

Note: current code is a starter scaffold. Some copy, profile media, project data, contact details, and the final 3D model are placeholders. Verify the app runs before extending it.

## Non-negotiable workflow rules
1. First inspect the existing project files and run it. Do not overwrite blindly.
2. Preserve the confirmed creative direction and existing working functionality.
3. Ask for or inspect the user's actual GLB before tuning its scale, orientation, material, camera, lighting, and animation.
4. Do not claim the model has been integrated until it has actually been supplied and tested.
5. Work in small, testable milestones. After each milestone, list changed files, commands to run, expected result, and any remaining issue.
6. Give beginner-friendly instructions: exact file names, exact code locations, exact terminal commands, and what the user should see.
7. Do not make broad unrelated changes. Keep a short project changelog.
8. If context or token limits approach, produce an updated handoff note containing current milestone, completed work, modified files, exact next action, known bugs, commands, dependencies, model path, and decisions. Never leave the user with only a vague summary.

## Technical target
Create one persistent WebGL canvas / 3D scene across the scroll experience where practical. Synchronize camera/object transforms and lighting with GSAP ScrollTrigger. Avoid destroying/recreating the WebGL context between sections. Ensure HTML content remains accessible and usable without WebGL.

Desired behavior:
- Hero: full-screen cinematic composition; object is the focal point; polished silver reflections; restrained typography.
- Scroll: object travels/transforms between sections; camera movement and lighting changes are deliberate and smooth.
- Pointer: subtle pointer-reactive movement on desktop; do not make it nauseating.
- Project cards: clear clickable affordances and detailed project pages or modals.
- Mobile: touch-friendly; reduce or simplify expensive 3D effects while retaining visual quality.
- Accessibility: reduced-motion support, keyboard-accessible navigation, semantic headings, adequate contrast.
- Performance: optimize GLB geometry and textures; cap DPR; avoid excessive real-time shadows; lazy-load noncritical assets; test on a mid-range phone.

## Important polished-silver note
A metallic material needs an environment map to reflect. `metalness: 1` and low `roughness` alone do not guarantee a convincing silver look. Tune the environment, studio lighting, exposure, tone mapping, normals, and material roughness using the actual supplied model. Do not overwrite the model's carefully authored materials without checking them first.

## Next actions
1. Confirm starter launches with `npm install` and `npm run dev`.
2. Wait for the user's final `.glb` model.
3. Inspect model dimensions, pivot, orientation, mesh count, materials, textures and file size.
4. Integrate and tune the actual model.
5. Build the scroll choreography and section-by-section experience.
6. Replace placeholder content with the user's real profile, projects, CV and contact links.
7. Test desktop/mobile, accessibility and production build.
8. Deploy only after user approval.

The user values their time and explicitly wants continuity if the assistant's context or usage limits are reached. Be precise, practical, honest, and never pretend unfinished work is complete.

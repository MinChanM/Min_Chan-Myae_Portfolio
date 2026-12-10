// SCROLL CHOREOGRAPHY — one pose per page section, in the order they appear on the page.
// Edit these numbers to change where the statue goes.
//   x    : horizontal centre, -0.5 (left edge) … 0 (centre) … 0.5 (right edge) of screen width
//   feet : where the feet are, 0 (top of screen) … 1 (bottom). Over 1 = feet off-screen (close-up crop)
//   s    : statue height as a fraction of screen height (1.5 = taller than the screen)
//   yaw  : turn in radians (+ turns to the viewer's right)
//   o    : opacity 0…1
export const SECTION_IDS = ["top", "about", "experience", "work", "certificates", "contact"];

export const POSES = [
  { x: 0,     feet: 0.8,  s: 0.52, yaw: 0,     o: 1 },    // hero: centred, full figure (leaves room for the facts strip)
  { x: 0.27,  feet: 1.32, s: 1.55, yaw: -0.5,  o: 1 },    // about: huge close-up on the right
  { x: -0.3,  feet: 1.0,  s: 1.1,  yaw: 0.55,  o: 1 },    // experience: left, turned
  { x: 0.56,  feet: 0.95, s: 0.9,  yaw: -0.9,  o: 0 },    // work: slides off right and fades (gallery needs the space)
  { x: -0.56, feet: 0.95, s: 0.9,  yaw: 0.9,   o: 0 },    // certificates: hidden
  { x: 0.26,  feet: 0.93, s: 0.82, yaw: -0.25, o: 1 }     // contact: returns on the right
];

// Phones / narrow screens: the statue becomes a quiet backdrop behind the text.
export const POSES_NARROW = POSES.map((p, i) => ({ ...p, x: i === 0 ? 0 : 0.08, s: i === 0 ? 0.36 : 0.8, feet: i === 0 ? 0.62 : 1.05, o: p.o ? (i === 0 ? 1 : 0.14) : 0 }));

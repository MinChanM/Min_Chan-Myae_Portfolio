// Single place to tune the hero sculpture.
// Measured from the supplied GLB (Greek Warrior Statue):
//   size   ≈ 0.545 (x) × 1.000 (y) × 0.547 (z) units
//   origin = centred on x/z, feet at y = 0, head at y = 1
//   mesh   = 1 mesh, 462,432 triangles, 1 baseColor JPEG (replaced by the chrome material)

export const MODEL_URL = "/models/hero-object.glb";

// Polished silver. Starting values from the brief — adjust after looking at the render.
export const CHROME = {
  color: "#C7CBD0",
  metalness: 1,
  roughness: 0.16,
  clearcoat: 1,
  clearcoatRoughness: 0.08
};

// three r163+ ignores material.envMapIntensity when the light comes from scene.environment.
// Reflection strength is therefore controlled on the environment itself.
export const ENV_INTENSITY = 1.3;

// How much of the "stage" slot (see Hero.jsx) the statue fills vertically.
export const STAGE_FILL = 0.96;

// Camera
export const CAMERA = { position: [0, 0, 6], fov: 28, near: 0.1, far: 40 };

// Motion (radians). Deliberately small: this is a sculpture, not a product spinner.
export const MOTION = {
  swayAmount: 0.13,
  swaySpeed: 0.2,
  pointerYaw: 0.3,
  pointerPitch: 0.05,
  floatAmount: 0.012,
  floatSpeed: 0.7,
  damping: 3,
  scrollDamping: 3.2 // higher = statue follows the scroll faster
};

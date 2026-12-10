// METALLIC SOUND DESIGN — edit the numbers here to retune every sound on the site.
// Each "metal" sound is a struck-metal tone: several sine partials at inharmonic ratios (like a steel plate or bell)
// that die away at different speeds, plus a tiny noise "strike" at the start.
//   base   : pitch in Hz (higher = smaller/lighter metal)
//   ratios : partial multipliers (1, 2.76, 5.4, 8.93 is a bar/plate-like set)
//   gains  : loudness of each partial     decay : ring time in seconds
//   gain   : overall loudness (keep small!)   strike : loudness of the initial "tap"   glide : tiny pitch drop at the start
export const MASTER = 0.8;

export const SOUNDS = {
  tick:   { type: "metal", base: 3200, ratios: [1, 2.4],           gains: [1, 0.4],       decay: 0.05, gain: 0.02, strike: 0.25 }, // hover
  click:  { type: "metal", base: 1500, ratios: [1, 2.76, 5.4],     gains: [1, 0.5, 0.25],  decay: 0.16, gain: 0.055, strike: 0.6 }, // buttons / links
  open:   { type: "metal", base: 520,  ratios: [1, 2.76, 5.4],     gains: [1, 0.6, 0.3],   decay: 0.7,  gain: 0.06, strike: 0.5, glide: 0.06 }, // case study opens
  close:  { type: "metal", base: 400,  ratios: [1, 2.76],          gains: [1, 0.5],        decay: 0.35, gain: 0.045, strike: 0.3 },
  chime:  { type: "metal", base: 880,  ratios: [1, 2.76, 5.4, 8.93], gains: [1, 0.55, 0.3, 0.15], decay: 1.4, gain: 0.05, strike: 0.3 }, // CV download
  whoosh: { type: "sweep", dur: 0.55, from: 260, to: 2400, gain: 0.05 }                                                              // section change
};

// Minimum milliseconds between two plays of the same sound (stops machine-gun repeats).
export const MIN_GAP = { tick: 70, click: 40, whoosh: 650, open: 200, close: 200, chime: 400 };

// OPTION B — use your own audio files for any sound: put them in public/sounds/ and list them here, e.g.
//   click: "/sounds/click.mp3",
// Anything not listed uses the synthesized metal sound above.
export const FILE_OVERRIDES = {};

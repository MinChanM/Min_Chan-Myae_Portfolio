import { FILE_OVERRIDES, MASTER, MIN_GAP, SOUNDS } from "./soundConfig";

// Tiny Web Audio engine. No libraries, no audio files by default.
// Rules it follows: OFF by default; the audio context only starts after a user gesture; sounds are very short.
const KEY = "mcm-sound";
const listeners = new Set();
let enabled = false;
try { enabled = localStorage.getItem(KEY) === "1"; } catch { /* storage blocked: stay off */ }

let ctx = null, out = null, noise = null, voices = 0;
const last = {};
const buffers = {};

function ensureContext() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  const comp = ctx.createDynamicsCompressor(); // safety: never loud, never clipping
  const master = ctx.createGain();
  master.gain.value = MASTER;
  comp.connect(master).connect(ctx.destination);
  out = comp;
  const len = ctx.sampleRate;
  noise = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return ctx;
}

// Starts a sound at `t`. All nodes are released by the browser when the sources stop.
function track(src) { voices++; src.addEventListener("ended", () => { voices--; }); }

function metal(c, s) {
  const t = c.currentTime;
  const master = c.createGain();
  master.gain.value = s.gain;
  master.connect(out);
  s.ratios.forEach((r, i) => {
    const o = c.createOscillator();
    o.type = "sine";
    const f = s.base * r;
    if (s.glide) { o.frequency.setValueAtTime(f * (1 + s.glide), t); o.frequency.exponentialRampToValueAtTime(f, t + 0.06); }
    else o.frequency.value = f;
    const g = c.createGain();
    const life = s.decay / (1 + i * 0.6); // higher partials fade first, which is what makes it sound like metal
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(s.gains[i] ?? 0.1, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + life);
    o.connect(g).connect(master);
    o.start(t); o.stop(t + life + 0.05);
    track(o);
  });
  if (s.strike) {
    const n = c.createBufferSource();
    n.buffer = noise;
    const hp = c.createBiquadFilter();
    hp.type = "highpass"; hp.frequency.value = Math.min(6000, s.base * 2);
    const g = c.createGain();
    g.gain.setValueAtTime(s.strike, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    n.connect(hp).connect(g).connect(master);
    n.start(t, Math.random() * 0.5); n.stop(t + 0.04);
    track(n);
  }
}

function sweep(c, s) {
  const t = c.currentTime;
  const n = c.createBufferSource();
  n.buffer = noise; n.loop = true;
  const bp = c.createBiquadFilter();
  bp.type = "bandpass"; bp.Q.value = 3;
  bp.frequency.setValueAtTime(s.from, t);
  bp.frequency.exponentialRampToValueAtTime(s.to, t + s.dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(s.gain, t + s.dur * 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t + s.dur);
  n.connect(bp).connect(g).connect(out);
  n.start(t); n.stop(t + s.dur + 0.05);
  track(n);
}

async function playFile(c, url) {
  try {
    if (!buffers[url]) buffers[url] = fetch(url).then((r) => r.arrayBuffer()).then((b) => c.decodeAudioData(b));
    const src = c.createBufferSource();
    src.buffer = await buffers[url];
    src.connect(out); src.start(); track(src);
  } catch { /* missing file: stay silent */ }
}

export const sound = {
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  isEnabled: () => enabled,

  // Must be called from a click/tap handler the first time (browser rule).
  setEnabled(on) {
    enabled = on;
    try { localStorage.setItem(KEY, on ? "1" : "0"); } catch { /* ignore */ }
    listeners.forEach((fn) => fn());
    if (!on) return;
    const c = ensureContext();
    // resume() is asynchronous: play the confirmation click only once the context is actually running.
    Promise.resolve(c?.resume?.()).then(() => sound.play("click", true));
  },

  play(name, force = false) {
    if (!enabled || document.hidden) return;
    const def = SOUNDS[name];
    if (!def) return;
    const now = performance.now();
    if (!force && now - (last[name] || 0) < (MIN_GAP[name] ?? 0)) return;
    const c = ensureContext();
    if (!c) return;
    if (c.state !== "running") { c.resume?.(); return; } // not unlocked yet: skip rather than queue a burst
    if (voices > 12) return;
    last[name] = now;
    if (FILE_OVERRIDES[name]) { playFile(c, FILE_OVERRIDES[name]); return; }
    if (def.type === "sweep") sweep(c, def); else metal(c, def);
  }
};

// If the saved preference is "on", unlock the audio context at the first gesture of the visit.
if (typeof window !== "undefined") {
  const unlock = () => { if (enabled) ensureContext()?.resume?.(); window.removeEventListener("pointerdown", unlock); window.removeEventListener("keydown", unlock); };
  window.addEventListener("pointerdown", unlock, { passive: true });
  window.addEventListener("keydown", unlock);
}

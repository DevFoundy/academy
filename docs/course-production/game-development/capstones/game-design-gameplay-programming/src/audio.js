// Generated sound effects with the Web Audio API: no audio files.
// The AudioContext is created lazily on the first user gesture, as browsers require.
let ctx = null;
let enabled = true;

export function unlockAudio() {
  if (ctx || typeof AudioContext === "undefined") return;
  try {
    ctx = new AudioContext();
  } catch {
    ctx = null;
  }
}

export function setSoundEnabled(v) {
  enabled = !!v;
}

const SOUNDS = {
  "spark:gathered": { type: "sine", from: 880, to: 1320, dur: 0.12, gain: 0.12 },
  "wisp:touched": { type: "triangle", from: 160, to: 70, dur: 0.3, gain: 0.25 },
  "wisp:charge": { type: "sawtooth", from: 220, to: 520, dur: 0.5, gain: 0.05 },
  "lantern:pulse": { type: "sine", from: 300, to: 600, dur: 0.35, gain: 0.15 },
  "lantern:dash": { type: "square", from: 500, to: 250, dur: 0.08, gain: 0.05 },
  "arena:won": { type: "sine", from: 523, to: 1047, dur: 0.6, gain: 0.15 },
  "arena:lost": { type: "triangle", from: 300, to: 90, dur: 0.8, gain: 0.2 },
};

/** Play a named effect; pan is -1 (left) to 1 (right). */
export function playSound(name, pan = 0) {
  const s = SOUNDS[name];
  if (!ctx || !enabled || !s) return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = ctx.createStereoPanner();
  osc.type = s.type;
  osc.frequency.setValueAtTime(s.from, t);
  osc.frequency.exponentialRampToValueAtTime(s.to, t + s.dur);
  gain.gain.setValueAtTime(s.gain, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + s.dur);
  panner.pan.value = Math.max(-1, Math.min(1, pan));
  osc.connect(gain).connect(panner).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + s.dur + 0.02);
}

/** Caption text for sounds that carry information (shown when captions are on). */
export function captionFor(name, side) {
  const where = side < -0.33 ? ", left" : side > 0.33 ? ", right" : "";
  switch (name) {
    case "wisp:charge": return "[wisp gathering to charge" + where + "]";
    case "wisp:touched": return "[wisp strikes the lantern]";
    case "lantern:pulse": return "[light pulse]";
    case "arena:won": return "[bright chime: arena cleared]";
    case "arena:lost": return "[the lantern gutters out]";
    default: return null;
  }
}

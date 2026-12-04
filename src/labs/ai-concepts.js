/*
 * Real (small) implementations behind the AI Concepts Lab. Pure module.
 *  - Byte-pair-encoding tokenizer training and encoding
 *  - Softmax with temperature, top-p (nucleus) filtering, sampling
 *  - Context-window packing
 *  - TF-IDF retrieval with cosine similarity
 *  - A 2-layer neural network trained with gradient descent
 */

/* ------------------------------------------------------------------ BPE */
const EOW = "·"; // end-of-word marker shown in the UI

export function trainBpe(corpus, numMerges) {
  const freq = new Map();
  for (const w of String(corpus).toLowerCase().match(/[a-z']+|[0-9]+|[^\sa-z0-9]/g) || []) freq.set(w, (freq.get(w) || 0) + 1);
  let vocab = [...freq.entries()].map(([w, f]) => ({ symbols: [...w, EOW], f }));
  const merges = [];
  for (let m = 0; m < numMerges; m++) {
    const pairs = new Map();
    for (const { symbols, f } of vocab)
      for (let i = 0; i < symbols.length - 1; i++) {
        const k = symbols[i] + "\u0000" + symbols[i + 1];
        pairs.set(k, (pairs.get(k) || 0) + f);
      }
    let best = null;
    let bestCount = 1; // a merge must occur at least twice to be worth learning
    for (const [k, c] of pairs) if (c > bestCount || (c === bestCount && best !== null && k < best)) (best = k), (bestCount = c);
    if (!best) break;
    const [a, b] = best.split("\u0000");
    merges.push({ a, b, count: bestCount });
    vocab = vocab.map(({ symbols, f }) => ({ symbols: applyMerge(symbols, a, b), f }));
  }
  return merges;
}

function applyMerge(symbols, a, b) {
  const out = [];
  for (let i = 0; i < symbols.length; i++) {
    if (i < symbols.length - 1 && symbols[i] === a && symbols[i + 1] === b) {
      out.push(a + b);
      i++;
    } else out.push(symbols[i]);
  }
  return out;
}

/** Encode text with learned merges. Returns tokens (strings, EOW shown as ·). */
export function encodeBpe(text, merges) {
  const tokens = [];
  for (const w of String(text).toLowerCase().match(/[a-z']+|[0-9]+|[^\sa-z0-9]/g) || []) {
    let symbols = [...w, EOW];
    for (const { a, b } of merges) symbols = applyMerge(symbols, a, b);
    tokens.push(...symbols);
  }
  return tokens;
}

/** Approximate token count for UI estimates (not a real model's tokenizer). */
export const approxTokens = (s) => {
  const parts = String(s || "").match(/[A-Za-z]+|\d+|[^\sA-Za-z\d]/g) || [];
  return parts.reduce((n, p) => n + (/[A-Za-z]/.test(p) ? Math.max(1, Math.ceil(p.length / 5)) : 1), 0);
};

/* ------------------------------------------------------------------ sampling */
export function softmax(logits, temperature = 1) {
  if (temperature <= 0) {
    const max = Math.max(...logits);
    const idx = logits.indexOf(max);
    return logits.map((_, i) => (i === idx ? 1 : 0));
  }
  const scaled = logits.map((l) => l / temperature);
  const max = Math.max(...scaled);
  const exps = scaled.map((s) => Math.exp(s - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

/** Keep the smallest set of top tokens whose probabilities sum to ≥ p; renormalise. */
export function topP(probs, p = 1) {
  if (p >= 1) return probs.slice();
  const order = probs.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]);
  const keep = new Set();
  let cum = 0;
  for (const [x, i] of order) {
    keep.add(i);
    cum += x;
    if (cum >= p) break;
  }
  const kept = probs.map((x, i) => (keep.has(i) ? x : 0));
  const s = kept.reduce((a, b) => a + b, 0);
  return kept.map((x) => x / s);
}

export function sample(probs, rand = Math.random) {
  const r = rand();
  let cum = 0;
  for (let i = 0; i < probs.length; i++) {
    cum += probs[i];
    if (r < cum) return i;
  }
  return probs.length - 1;
}

/* ------------------------------------------------------------------ context window */
/**
 * Fit messages into a token budget. The system message is always kept (if it
 * fits); the newest turns are kept first; older turns are dropped.
 */
export function packContext(messages, budget, count = approxTokens) {
  const withTokens = messages.map((m, i) => ({ ...m, i, tokens: count(m.text) }));
  const system = withTokens.filter((m) => m.role === "system");
  const turns = withTokens.filter((m) => m.role !== "system");
  let used = system.reduce((s, m) => s + m.tokens, 0);
  const kept = new Set(system.filter(() => used <= budget).map((m) => m.i));
  if (used > budget) return { kept: new Set(), used: 0, dropped: withTokens.length, overflow: true, items: withTokens };
  for (let k = turns.length - 1; k >= 0; k--) {
    if (used + turns[k].tokens > budget) break;
    used += turns[k].tokens;
    kept.add(turns[k].i);
  }
  return { kept, used, dropped: withTokens.length - kept.size, overflow: false, items: withTokens };
}

/* ------------------------------------------------------------------ retrieval */
const STOP = new Set("a an and are as at be by can do does for from has have how i if in is it its of on or our the their them they this to was we what when where which who why will with you your".split(" "));
export const terms = (s) => (String(s).toLowerCase().match(/[a-z0-9]+/g) || []).filter((t) => !STOP.has(t) && t.length > 1).map((t) => t.replace(/(ies)$/, "y").replace(/([^s])s$/, "$1"));

export function buildIndex(docs) {
  const tf = docs.map((d) => {
    const m = new Map();
    for (const t of terms(`${d.title} ${d.text}`)) m.set(t, (m.get(t) || 0) + 1);
    return m;
  });
  const df = new Map();
  tf.forEach((m) => m.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1)));
  const idf = (t) => Math.log((docs.length + 1) / ((df.get(t) || 0) + 1)) + 1;
  const vecs = tf.map((m) => {
    const v = new Map();
    m.forEach((c, t) => v.set(t, (1 + Math.log(c)) * idf(t)));
    return v;
  });
  return { docs, vecs, idf };
}

const norm = (v) => Math.sqrt([...v.values()].reduce((s, x) => s + x * x, 0)) || 1;

export function retrieve(index, query, k = 3) {
  const q = new Map();
  for (const t of terms(query)) q.set(t, (q.get(t) || 0) + 1);
  const qv = new Map([...q].map(([t, c]) => [t, (1 + Math.log(c)) * index.idf(t)]));
  const qn = norm(qv);
  return index.docs
    .map((d, i) => {
      let dot = 0;
      const matched = [];
      qv.forEach((w, t) => {
        if (index.vecs[i].has(t)) {
          dot += w * index.vecs[i].get(t);
          matched.push(t);
        }
      });
      return { doc: d, score: dot / (qn * norm(index.vecs[i])), matched };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

/* ------------------------------------------------------------------ neural network */
function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** 2 → H (tanh) → 1 (sigmoid) network trained on binary cross-entropy. */
export function createNet(hidden = 8, seed = 42) {
  const r = seeded(seed);
  const rnd = () => (r() * 2 - 1) * 0.8;
  return { hidden, w1: Array.from({ length: hidden }, () => [rnd(), rnd()]), b1: Array.from({ length: hidden }, () => 0), w2: Array.from({ length: hidden }, rnd), b2: 0 };
}

export function predict(net, x, y) {
  const h = net.w1.map((w, j) => Math.tanh(w[0] * x + w[1] * y + net.b1[j]));
  const z = h.reduce((s, hj, j) => s + hj * net.w2[j], net.b2);
  return { p: 1 / (1 + Math.exp(-z)), h };
}

export function loss(net, data) {
  const eps = 1e-9;
  return data.reduce((s, d) => {
    const { p } = predict(net, d.x, d.y);
    return s - (d.label * Math.log(p + eps) + (1 - d.label) * Math.log(1 - p + eps));
  }, 0) / Math.max(1, data.length);
}

export function accuracy(net, data) {
  return data.filter((d) => predict(net, d.x, d.y).p >= 0.5 === (d.label === 1)).length / Math.max(1, data.length);
}

/** One epoch of full-batch gradient descent. Mutates and returns the net. */
export function trainEpoch(net, data, lr = 0.3) {
  const H = net.hidden;
  const gW1 = Array.from({ length: H }, () => [0, 0]);
  const gB1 = Array(H).fill(0);
  const gW2 = Array(H).fill(0);
  let gB2 = 0;
  for (const d of data) {
    const { p, h } = predict(net, d.x, d.y);
    const dz = p - d.label; // dLoss/dz for sigmoid + BCE
    gB2 += dz;
    for (let j = 0; j < H; j++) {
      gW2[j] += dz * h[j];
      const dh = dz * net.w2[j] * (1 - h[j] * h[j]);
      gW1[j][0] += dh * d.x;
      gW1[j][1] += dh * d.y;
      gB1[j] += dh;
    }
  }
  const n = Math.max(1, data.length);
  for (let j = 0; j < H; j++) {
    net.w2[j] -= (lr * gW2[j]) / n;
    net.w1[j][0] -= (lr * gW1[j][0]) / n;
    net.w1[j][1] -= (lr * gW1[j][1]) / n;
    net.b1[j] -= (lr * gB1[j]) / n;
  }
  net.b2 -= (lr * gB2) / n;
  return net;
}

export function makeDataset(kind, n = 120, seed = 7) {
  const r = seeded(seed);
  const pts = [];
  for (let i = 0; i < n; i++) {
    const x = r() * 2 - 1;
    const y = r() * 2 - 1;
    let label;
    if (kind === "circle") label = x * x + y * y < 0.4 ? 1 : 0;
    else if (kind === "xor") label = x * y > 0 ? 1 : 0;
    else label = y > 0.6 * x + 0.1 ? 1 : 0; // linear
    pts.push({ x, y, label });
  }
  return pts;
}

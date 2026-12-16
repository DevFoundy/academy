/*
 * Vendored from github.com/IntouchKtakizawa/Devfoundy-mascot-assets
 * branch feat/mascot-lab @ 4cafe42, site/js/engine.js. Keep in step with that
 * repository (the official mascot source); Academy-only changes are marked "ACADEMY:".
 */
// DevFoundy Mascot Lab: animation engine.
// Evaluates an action at any time t (seekable), then renders that pose to
// live-DOM SVG, standalone animated SVG, still SVG, or a Lottie document.

import {
  BRAND, SCENE, FPS, EXPRESSIONS, ARM, blendFace, mouthD, solveArm, buildScene, walk, clamp, lerp,
} from './model.js';

/* ---------- easing + sampling ---------- */
export const EASE = {
  lin: (t) => t,
  in: (t) => t * t,
  out: (t) => 1 - (1 - t) * (1 - t),
  io: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  back: (t) => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
  hold: () => 0,
};

export function sample(tr, t) {
  if (typeof tr === 'function') return tr(t);
  const n = tr.length;
  if (t <= tr[0][0]) return tr[0][1];
  if (t >= tr[n - 1][0]) return tr[n - 1][1];
  let i = 0;
  while (i < n - 1 && tr[i + 1][0] <= t) i++;
  const [t0, v0, e] = tr[i];
  const [t1, v1] = tr[i + 1];
  const u = (t - t0) / (t1 - t0);
  return lerp(v0, v1, (EASE[e || 'io'] || EASE.io)(u));
}

const IDENT = () => ({ x: 0, y: 0, sx: 1, sy: 1, rot: 0, op: 1 });
const FADE = 0.14;

function faceAt(act, t, override) {
  let f;
  if (override && EXPRESSIONS[override]) f = { ...EXPRESSIONS[override] };
  else {
    const ex = act.expr || [[0, 'neutral']];
    let i = 0;
    while (i < ex.length - 1 && ex[i + 1][0] <= t) i++;
    const cur = EXPRESSIONS[ex[i][1]];
    if (i > 0 && t < ex[i][0] + FADE) f = blendFace(EXPRESSIONS[ex[i - 1][1]], cur, EASE.io((t - ex[i][0]) / FADE));
    else f = { ...cur };
  }
  const blink = act.tracks['face.blink'] ? clamp(sample(act.tracks['face.blink'], t), 0, 1) : 0;
  f.blink = blink;
  return f;
}

export function evaluate(act, t, opt = {}) {
  const n = {};
  const get = (id) => n[id] || (n[id] = IDENT());
  for (const k in act.tracks) {
    const [id, prop] = k.split('.');
    if (prop === 'hx' || prop === 'hy' || k === 'face.blink') continue;
    get(id)[prop] = sample(act.tracks[k], t);
  }
  for (const side of ['L', 'R']) {
    const hxT = act.tracks[`arm${side}.hx`], hyT = act.tracks[`arm${side}.hy`];
    const rest = ARM['rest' + side];
    const hx = hxT ? sample(hxT, t) : rest[0], hy = hyT ? sample(hyT, t) : rest[1];
    const s = solveArm(side, hx, hy);
    const a = get('arm' + side);
    a.rot = s.rot; a.sy = s.sy;
  }
  const f = faceAt(act, t, opt.expression);
  const lo = Math.max(0.06, f.eLo * (1 - f.blink)), ro = Math.max(0.06, f.eRo * (1 - f.blink));
  Object.assign(get('eyeL'), { sy: lo, op: 1 - f.eLa });
  Object.assign(get('eyeR'), { sy: ro, op: 1 - f.eRa });
  get('eyeLa').op = f.eLa; get('eyeRa').op = f.eRa;
  const bl = get('browL'), br = get('browR');
  bl.y += f.bLy; br.y += f.bRy; bl.rot += f.bLr; br.rot += f.bRr; bl.op = f.bLo; br.op = f.bRo;
  get('blushL').op = f.blush * 0.7; get('blushR').op = f.blush * 0.7;
  return { n, f, t, mouth: mouthD(f) };
}

/* ---------- number / attr helpers ---------- */
const r = (v) => (Math.round(v * 100) / 100).toString();

function pivotOf(n) {
  if (n.pivot && (n.pivot[0] || n.pivot[1])) return n.pivot;
  if (n.t === 'ell') return [n.cx, n.cy];
  return n.pivot || [0, 0];
}

function tfParts(n, p) {
  const [px, py] = pivotOf(n);
  const b = n.base || {};
  const x = p ? p.x : 0, y = p ? p.y : 0, rot = p ? p.rot : 0;
  const sx = (p ? p.sx : 1) * (b.sx || 1), sy = (p ? p.sy : 1) * (b.sy || 1);
  return { px, py, x, y, rot, sx, sy };
}
function tfAttr(n, p) {
  const { px, py, x, y, rot, sx, sy } = tfParts(n, p);
  if (!x && !y && !rot && sx === 1 && sy === 1) return '';
  let s = `translate(${r(px + x)} ${r(py + y)})`;
  if (rot) s += ` rotate(${r(rot)})`;
  if (sx !== 1 || sy !== 1) s += ` scale(${r(sx)} ${r(sy)})`;
  return s + ` translate(${r(-px)} ${r(-py)})`;
}
function tfCss(n, p) {
  const { x, y, rot, sx, sy } = tfParts(n, p);
  return `translate(${r(x)}px,${r(y)}px) rotate(${r(rot)}deg) scale(${r(sx)},${r(sy)})`;
}
const safe = (s) => String(s).replace(/[^a-zA-Z0-9_-]/g, '_');

function styleAttrs(n) {
  let s = '';
  s += n.fill ? ` fill="${n.fill}"` : ` fill="none"`;
  if (n.stroke) s += ` stroke="${n.stroke}" stroke-width="${n.sw || 1}"` + (n.cap ? ` stroke-linecap="${n.cap}"` : '') + (n.join || n.cap ? ` stroke-linejoin="${n.join || 'round'}"` : '');
  if (n.rule) s += ` fill-rule="${n.rule}"`;
  return s;
}

/* ---------- SVG serializer ---------- */
// ctx: { pose, anim } ; anim.dyn = Set of ids animated by CSS keyframes (export only)
function nodeSVG(n, ctx) {
  const id = n.id;
  const p = id && ctx.pose ? ctx.pose.n[id] : null;
  const opv = (n.op !== undefined ? n.op : 1) * (p ? p.op : 1);
  const dyn = !!(ctx.anim && id && ctx.anim.dyn.has(id));
  const idA = id ? ` data-id="${safe(id)}"` : '';
  let trA = '', animA = '', opA = '';
  if (dyn) {
    const [px, py] = pivotOf(n);
    animA = ` class="a_${safe(id)}" style="transform-origin:${r(px)}px ${r(py)}px;transform:${tfCss(n, p)};opacity:${r(opv)}"`;
  } else {
    const t = id || n.base ? tfAttr(n, p) : '';
    trA = t ? ` transform="${t}"` : '';
    opA = opv !== 1 ? ` opacity="${r(opv)}"` : '';
  }
  switch (n.t) {
    case 'g': return `<g${idA}${trA}${animA}${opA}>${n.kids.map((k) => nodeSVG(k, ctx)).join('')}</g>`;
    case 'path': return `<path${idA}${trA}${animA}${opA} d="${n.d}"${styleAttrs(n)}/>`;
    case 'ell': {
      const rotA = !id && n.rot ? ` transform="rotate(${n.rot} ${n.cx} ${n.cy})"` : '';
      return `<ellipse${idA}${trA}${animA}${opA}${rotA} cx="${n.cx}" cy="${n.cy}" rx="${n.rx}" ry="${n.ry}"${styleAttrs(n)}/>`;
    }
    case 'mouth': {
      const d = ctx.pose ? ctx.pose.mouth : mouthD(EXPRESSIONS.neutral);
      if (ctx.anim && ctx.anim.mouthValues) {
        const m = ctx.anim;
        return `<path class="mStatic" d="${d}"${styleAttrs(n)}/><path class="mAnim" d="${d}"${styleAttrs(n)}><animate attributeName="d" dur="${r(m.dur)}s" repeatCount="${m.loop ? 'indefinite' : '1'}" fill="freeze" values="${m.mouthValues.join(';')}"/></path>`;
      }
      return `<path${idA} d="${d}"${styleAttrs(n)}/>`;
    }
    default: return '';
  }
}

export function sceneNodes(costumeId, act) {
  const nodes = (act.nodes || []).filter((a) => !(a.skip && a.skip.includes(costumeId)));
  return buildScene(costumeId, nodes, { hideHeld: !!act.hideHeld });
}

export function stageMarkup(costumeId, act, pose, extra = {}) {
  const nodes = sceneNodes(costumeId, act);
  const ctx = { pose, anim: extra.anim || null };
  return nodes.map((n) => nodeSVG(n, ctx)).join('');
}

export function svgDoc(inner, o = {}) {
  const size = o.size || 512;
  const vb = o.viewBox || `0 0 ${SCENE.viewBox} ${SCENE.viewBox}`;
  const bg = o.bg ? `<rect x="0" y="0" width="512" height="512" fill="${o.bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${size}" height="${size}" role="img" aria-label="${o.label || 'DevFoundy mascot'}">${o.title ? `<title>${o.title}</title>` : ''}${o.style ? `<style>${o.style}</style>` : ''}${bg}${inner}</svg>`;
}

export function stillSVG(costumeId, act, t, opt = {}) {
  const pose = evaluate(act, t, opt);
  return svgDoc(stageMarkup(costumeId, act, pose), { size: opt.size, bg: opt.bg, title: opt.title, label: opt.label, viewBox: opt.viewBox });
}

/* ---------- sampling a whole clip ---------- */
export function frameTimes(act, fps = FPS) {
  const n = Math.max(2, Math.round(act.dur * fps) + 1);
  return Array.from({ length: n }, (_, i) => Math.min(act.dur, i / fps));
}

/* ---------- standalone animated SVG ---------- */
export function animatedSVG(costumeId, act, opt = {}) {
  const fps = opt.fps || 24;
  const times = frameTimes(act, fps);
  const poses = times.map((t) => evaluate(act, t, opt));
  const poster = evaluate(act, act.poster ?? 0, opt);
  const nodes = sceneNodes(costumeId, act);
  const ids = new Map();
  walk(nodes, (n) => { if (n.id && n.t !== 'mouth') ids.set(n.id, n); });
  const dyn = new Set();
  let css = '';
  const N = times.length;
  const dur = act.dur;
  const iter = act.loop ? 'infinite' : '1';
  for (const [id, node] of ids) {
    const series = poses.map((p) => p.n[id]);
    const key = (p) => (p ? [p.x, p.y, p.sx, p.sy, p.rot, p.op].map((v) => r(v)).join(',') : 'x');
    const keys = series.map(key);
    if (keys.every((k) => k === keys[0])) continue;
    dyn.add(id);
    const frames = series.map((p, i) => {
      const pct = r((i / (N - 1)) * 100);
      return `${pct}%{transform:${tfCss(node, p)};opacity:${r(p ? p.op : 1)}}`;
    });
    css += `@keyframes k_${safe(id)}{${frames.join('')}}.a_${safe(id)}{animation:k_${safe(id)} ${r(dur)}s linear ${iter} both}`;
  }
  css += `.mStatic{display:none}@media (prefers-reduced-motion:reduce){[class^="a_"]{animation:none!important}.mAnim{display:none}.mStatic{display:inline}}`;
  const ctx = { pose: poster, anim: { dyn, mouthValues: poses.map((p) => p.mouth), dur, loop: act.loop } };
  const inner = nodes.map((n) => nodeSVG(n, ctx)).join('');
  return svgDoc(inner, { size: opt.size, bg: opt.bg, style: css, title: `${act.id} ${act.name}`, label: `DevFoundy mascot, ${act.name}` });
}

/* ---------- Lottie ---------- */
function hexRGB(h) {
  const v = h.replace('#', '');
  return [parseInt(v.slice(0, 2), 16) / 255, parseInt(v.slice(2, 4), 16) / 255, parseInt(v.slice(4, 6), 16) / 255, 1];
}

function parsePath(d) {
  const tok = d.match(/[MLHVQCZ]|-?\d*\.?\d+(?:e-?\d+)?/gi) || [];
  const subs = [];
  let cur = null, i = 0, cx = 0, cy = 0, sx = 0, sy = 0, cmd = '';
  const num = () => parseFloat(tok[i++]);
  const addVertex = (x, y) => { cur.v.push([x, y]); cur.i.push([0, 0]); cur.o.push([0, 0]); };
  while (i < tok.length) {
    if (/[MLHVQCZ]/i.test(tok[i])) cmd = tok[i++].toUpperCase();
    if (cmd === 'M') { cx = num(); cy = num(); sx = cx; sy = cy; cur = { v: [], i: [], o: [], c: false }; subs.push(cur); addVertex(cx, cy); cmd = 'L'; }
    else if (cmd === 'L') { cx = num(); cy = num(); addVertex(cx, cy); }
    else if (cmd === 'H') { cx = num(); addVertex(cx, cy); }
    else if (cmd === 'V') { cy = num(); addVertex(cx, cy); }
    else if (cmd === 'Q') {
      const qx = num(), qy = num(), x = num(), y = num();
      const k = cur.v.length - 1;
      cur.o[k] = [(2 / 3) * (qx - cx), (2 / 3) * (qy - cy)];
      addVertex(x, y);
      cur.i[cur.v.length - 1] = [(2 / 3) * (qx - x), (2 / 3) * (qy - y)];
      cx = x; cy = y;
    } else if (cmd === 'C') {
      const x1 = num(), y1 = num(), x2 = num(), y2 = num(), x = num(), y = num();
      const k = cur.v.length - 1;
      cur.o[k] = [x1 - cx, y1 - cy];
      addVertex(x, y);
      cur.i[cur.v.length - 1] = [x2 - x, y2 - y];
      cx = x; cy = y;
    } else if (cmd === 'Z') {
      cur.c = true;
      const k = cur.v.length - 1;
      if (k > 0 && Math.abs(cur.v[k][0] - cur.v[0][0]) < 0.01 && Math.abs(cur.v[k][1] - cur.v[0][1]) < 0.01) {
        cur.i[0] = cur.i[k]; cur.v.pop(); cur.i.pop(); cur.o.pop();
      }
      cx = sx; cy = sy;
    }
  }
  return subs;
}

const shapeK = (s) => ({ i: s.i, o: s.o, v: s.v, c: s.c });

export function toLottie(costumeId, act, opt = {}) {
  const fps = FPS;
  const times = frameTimes(act, fps);
  const poses = times.map((t) => evaluate(act, t, opt));
  const N = times.length;
  const nodes = sceneNodes(costumeId, act);

  const EASEK = { i: { x: [1], y: [1] }, o: { x: [0], y: [0] } };
  const EASEM = { i: { x: 1, y: 1 }, o: { x: 0, y: 0 } };
  function prop(vals, multi) {
    const first = JSON.stringify(vals[0]);
    if (vals.every((v) => JSON.stringify(v) === first)) return { a: 0, k: vals[0] };
    return { a: 1, k: vals.map((v, i) => (i < vals.length - 1 ? { t: i, s: multi ? v : [v], ...(multi ? EASEM : EASEK) } : { t: i, s: multi ? v : [v] })) };
  }
  function trNode(n) {
    const id = n.id;
    const [px, py] = pivotOf(n);
    const b = n.base || {};
    const get = (i) => (id && poses[i].n[id]) || null;
    const P = [], S = [], R = [], O = [];
    for (let i = 0; i < N; i++) {
      const p = get(i);
      P.push([r1(px + (p ? p.x : 0)), r1(py + (p ? p.y : 0))]);
      S.push([r1(100 * (p ? p.sx : 1) * (b.sx || 1)), r1(100 * (p ? p.sy : 1) * (b.sy || 1))]);
      R.push(r1((p ? p.rot : 0) + 0));
      O.push(r1(100 * (n.op !== undefined ? n.op : 1) * (p ? p.op : 1)));
    }
    return { ty: 'tr', a: { a: 0, k: [px, py] }, p: prop(P, true), s: prop(S, true), r: prop(R, false), o: prop(O, false), sk: { a: 0, k: 0 }, sa: { a: 0, k: 0 } };
  }
  const r1 = (v) => Math.round(v * 100) / 100;
  function style(n) {
    const out = [];
    if (n.fill) out.push({ ty: 'fl', c: { a: 0, k: hexRGB(n.fill) }, o: { a: 0, k: 100 }, r: n.rule === 'evenodd' ? 2 : 1 });
    if (n.stroke) out.push({ ty: 'st', c: { a: 0, k: hexRGB(n.stroke) }, o: { a: 0, k: 100 }, w: { a: 0, k: n.sw || 1 }, lc: n.cap === 'round' ? 2 : 1, lj: n.cap === 'round' || n.join === 'round' ? 2 : 1, ml: 4 });
    return out;
  }
  function leaf(n) {
    const items = [];
    if (n.t === 'ell') {
      items.push({ ty: 'el', p: { a: 0, k: [n.cx, n.cy] }, s: { a: 0, k: [n.rx * 2, n.ry * 2] } });
    } else if (n.t === 'path') {
      for (const s of parsePath(n.d)) items.push({ ty: 'sh', ks: { a: 0, k: shapeK(s) } });
    } else if (n.t === 'mouth') {
      const frames = poses.map((p) => parsePath(p.mouth)[0]);
      items.push({ ty: 'sh', ks: { a: 1, k: frames.map((s, i) => (i < N - 1 ? { t: i, s: [shapeK(s)], ...EASEM } : { t: i, s: [shapeK(s)] })) } });
    }
    const tr = trNode(n);
    if (n.rot && !n.id) { tr.r = { a: 0, k: n.rot }; tr.a = { a: 0, k: [n.cx, n.cy] }; tr.p = { a: 0, k: [n.cx, n.cy] }; }
    return { ty: 'gr', nm: n.id || n.t, it: [...items, ...style(n), tr] };
  }
  function conv(n) {
    if (n.t === 'g') return { ty: 'gr', nm: n.id, it: [...n.kids.slice().reverse().map(conv), trNode(n)] };
    return leaf(n);
  }
  const shapes = nodes.slice().reverse().map(conv);
  return {
    v: '5.7.0', fr: fps, ip: 0, op: N, w: 512, h: 512,
    nm: `${act.id} ${act.name} (${costumeId})`, ddd: 0, assets: [],
    meta: { g: 'DevFoundy Mascot Lab', a: 'DevFoundy', k: 'mascot' },
    layers: [{ ddd: 0, ind: 1, ty: 4, nm: 'mascot', sr: 1, ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [0, 0, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } }, ao: 0, shapes, ip: 0, op: N, st: 0, bm: 0 }],
  };
}

/* ---------- live DOM helper ---------- */
export function collect(svgEl) {
  const map = new Map();
  svgEl.querySelectorAll('[data-id]').forEach((el) => map.set(el.dataset.id, el));
  return map;
}
// nodes: scene node list for pivots
export function makeApplier(costumeId, act) {
  const nodes = sceneNodes(costumeId, act);
  const byId = new Map();
  walk(nodes, (n) => { if (n.id) byId.set(safe(n.id), n); });
  return (map, pose) => {
    for (const [sid, el] of map) {
      const n = byId.get(sid);
      if (!n) continue;
      if (n.t === 'mouth') { el.setAttribute('d', pose.mouth); continue; }
      const p = pose.n[n.id];
      const t = tfAttr(n, p);
      if (t) el.setAttribute('transform', t); else el.removeAttribute('transform');
      el.setAttribute('opacity', r((n.op !== undefined ? n.op : 1) * (p ? p.op : 1)));
    }
  };
}

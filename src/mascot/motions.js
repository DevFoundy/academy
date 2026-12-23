/*
 * Vendored from github.com/IntouchKtakizawa/Devfoundy-mascot-assets
 * branch feat/mascot-lab @ 4cafe42, site/js/motions.js. Keep in step with that
 * repository (the official mascot source); Academy-only changes are marked "ACADEMY:".
 */
// DevFoundy Mascot Lab: the 20 motions of docs/ANIMATION_LIBRARY.md (DF-01 to DF-20).
// Each motion is keyframe/function tracks on named rig layers, plus any props or
// fx it brings. Durations and loop behaviour follow the library table.

import { BRAND, G, P, EL, ellPath, star4, clamp } from './model.js';
import { sample } from './engine.js';

const TAU = Math.PI * 2;
const { ink, cream, orange, orangeSoft, orangeDeep, night, inkLift } = BRAND;
const mirrorX = (keys) => keys.map(([t, v, e]) => [t, 512 - v, e]);
const frac = (v) => v - Math.floor(v);
const pop = (t, a, b) => clamp((t - a) / (b - a), 0, 1);

// ink + cream dual stroke so decorations read on light, dark and orange stages
const duo = (d, w = 5, o = {}) => [
  P(d, { stroke: cream, sw: w + 5, cap: 'round', join: 'round', ...o }),
  P(d, { stroke: ink, sw: w, cap: 'round', join: 'round', ...o }),
];
const sparkle = (id, r = 13) => G(id, { pivot: [0, 0] }, P(star4(r), { fill: orangeSoft, stroke: ink, sw: 3, join: 'round' }));

/* ---------- shared prop builders ---------- */
function laptop() {
  return G('laptop', { pivot: [256, 448], z: 'mid' },
    P('M182 340H330Q344 340 344 354V432Q344 446 330 446H182Q168 446 168 432V354Q168 340 182 340Z', { fill: ink, stroke: night, sw: 5, join: 'round' }),
    P('M180 352H332', { stroke: inkLift, sw: 4, cap: 'round' }),
    P('M256 372V420M232 396H280M239 379L273 413M273 379L239 413', { stroke: orange, sw: 9, cap: 'round' }),
    P('M154 448H358Q358 460 346 460H166Q154 460 154 448Z', { fill: inkLift, stroke: night, sw: 5, join: 'round' }),
  );
}
function headphones(idp = 'ph') {
  return G(idp, { pivot: [256, 262] },
    P('M110 262C106 70 406 70 402 262', { stroke: ink, sw: 20, cap: 'round' }),
    EL(108, 266, 31, 47, { fill: ink, stroke: night, sw: 4 }),
    EL(404, 266, 31, 47, { fill: ink, stroke: night, sw: 4 }),
    EL(122, 266, 16, 32, { fill: inkLift }), EL(390, 266, 16, 32, { fill: inkLift }),
    P('M108 252V280M94 266H122M98 256L118 276M118 256L98 276', { stroke: orange, sw: 6, cap: 'round' }),
    P('M404 252V280M390 266H418M394 256L414 276M414 256L394 276', { stroke: orange, sw: 6, cap: 'round' }),
  );
}
function bulb(id) {
  return G(id, { pivot: [0, 0] },
    ...[[-34, -22], [0, -42], [34, -22]].map(([x, y]) => P(`M${x * 0.78} ${y * 0.78 - 12}L${x * 1.08} ${y * 1.08 - 14}`, { stroke: orange, sw: 6, cap: 'round' })),
    P('M-16 12Q-30 -6 -26 -24Q-20 -48 0 -48Q20 -48 26 -24Q30 -6 16 12V22H-16Z', { fill: cream, stroke: ink, sw: 5, join: 'round' }),
    P('M-10 30H10', { stroke: ink, sw: 6, cap: 'round' }),
    P('M-6 -2L0 10L6 -2', { stroke: orange, sw: 4, cap: 'round', join: 'round' }),
  );
}

/* ---------- action factory ---------- */
const ACTIONS = [];
function def(o) {
  const a = { loop: false, tracks: {}, nodes: [], expr: [[0, 'neutral']], poster: 0, beats: [], hero: false, hideHeld: false, ...o };
  ACTIONS.push(a);
  return a;
}
const add = (list, z, node, skip) => list.push({ z, node, ...(skip ? { skip } : {}) });

/* DF-01 idle-breathe */
{
  const D = 3.2, w = TAU / D;
  def({
    id: 'DF-01', key: 'idle-breathe', name: 'Idle breathe', event: 'Idle', dur: D, loop: true, hero: true,
    poses: 'Subtle squash, sway, blink', poster: 0.8,
    expr: [[0, 'neutral'], [1.1, 'happy'], [2.7, 'neutral']],
    tracks: {
      'body.sy': (t) => 1 + 0.024 * Math.sin(w * t - 0.4),
      'body.sx': (t) => 1 - 0.013 * Math.sin(w * t - 0.4),
      'root.rot': (t) => 1.3 * Math.sin(w * t + 0.6),
      'armL.hy': (t) => 378 - 3 * Math.sin(w * t - 0.4),
      'armR.hy': (t) => 378 - 3 * Math.sin(w * t - 0.4),
      'face.blink': [[0, 0], [2.18, 0], [2.26, 1], [2.37, 0], [D, 0]],
    },
    beats: [['Inhale', 0.9], ['Blink', 2.26], ['Exhale', 2.5]],
  });
}

/* DF-02 blink */
def({
  id: 'DF-02', key: 'blink', name: 'Blink', event: 'Spontaneous', dur: 0.16, hero: true, poses: 'Eyes close and reopen', poster: 0.07,
  tracks: {
    'face.blink': [[0, 0, 'in'], [0.07, 1, 'out'], [0.16, 0]],
    'body.sy': [[0, 1], [0.07, 0.99], [0.16, 1]],
  },
  beats: [['Close', 0.07]],
});

/* DF-03 wave */
def({
  id: 'DF-03', key: 'wave', name: 'Wave', event: 'Hello', dur: 1.3, hero: true, poses: 'Anticipation, 2-3 waves, settle', poster: 0.58,
  expr: [[0, 'neutral'], [0.16, 'happy'], [0.5, 'delighted'], [1.05, 'happy'], [1.3, 'neutral']],
  tracks: {
    'root.y': [[0, 0], [0.16, 6], [0.36, -6, 'out'], [0.7, -2], [1.1, -3], [1.3, 0]],
    'body.sy': [[0, 1], [0.16, 0.965], [0.36, 1.03], [0.55, 1], [1.3, 1]],
    'root.rot': [[0, 0], [0.16, 2], [0.36, -3], [1.1, -3], [1.3, 0]],
    'armR.hx': [[0, 381], [0.16, 378], [0.36, 396, 'out'], [0.5, 424], [0.64, 390], [0.78, 426], [0.92, 392], [1.04, 412], [1.3, 381]],
    'armR.hy': [[0, 378], [0.16, 386], [0.36, 240, 'out'], [0.5, 244], [0.64, 232], [0.78, 244], [0.92, 234], [1.04, 252], [1.3, 378]],
    'armL.hx': [[0, 131], [0.16, 128], [0.36, 122], [1.1, 122], [1.3, 131]],
    'armL.hy': [[0, 378], [0.16, 384], [0.36, 372], [1.1, 372], [1.3, 378]],
  },
  beats: [['Anticipation', 0.16], ['Raise', 0.36], ['Wave', 0.64], ['Settle', 1.1]],
});

/* DF-04 hello-peek */
def({
  id: 'DF-04', key: 'hello-peek', name: 'Hello peek', event: 'Onboarding', dur: 1.6, poses: 'Peek, eye dart, tiny wave', poster: 1.3,
  expr: [[0, 'neutral'], [0.7, 'surprised'], [0.98, 'happy'], [1.3, 'delighted'], [1.55, 'happy']],
  tracks: {
    'root.y': [[0, 340], [0.12, 340], [0.52, -12, 'out'], [0.7, 5], [0.86, 0], [1.6, 0]],
    'root.rot': [[0, 9], [0.52, -2], [0.86, 0], [1.6, 0]],
    'shadow.op': [[0, 0], [0.4, 0], [0.62, 1]],
    'eyes.x': [[0, 0], [0.86, 0], [0.98, -9], [1.12, 9], [1.26, -3], [1.4, 0]],
    'eyes.y': [[0, 0], [0.98, -3], [1.12, -3], [1.4, 0]],
    'armR.hx': [[0, 381], [1.08, 381], [1.22, 404], [1.32, 424], [1.42, 396], [1.5, 414], [1.6, 381]],
    'armR.hy': [[0, 378], [1.08, 378], [1.22, 276], [1.32, 270], [1.42, 278], [1.5, 272], [1.6, 378]],
  },
  beats: [['Hidden', 0.1], ['Rise', 0.52], ['Eye dart', 1.0], ['Tiny wave', 1.32]],
});

/* DF-05 jump-celebrate */
{
  const ry = [[0, 0], [0.2, 12], [0.32, 0, 'out'], [0.66, -150, 'in'], [1.0, 0, 'out'], [1.14, -22, 'in'], [1.28, 0], [1.5, 0]];
  const hxL = [[0, 131], [0.2, 124], [0.34, 106], [0.66, 98], [1.0, 112], [1.14, 100], [1.5, 131]];
  const hy = [[0, 378], [0.2, 392], [0.34, 250], [0.66, 196], [1.0, 330], [1.14, 262], [1.28, 320], [1.5, 378]];
  def({
    id: 'DF-05', key: 'jump-celebrate', name: 'Jump celebrate', event: 'Lesson complete', dur: 1.5, hero: true, poses: 'Crouch, launch, land, settle', poster: 0.66,
    expr: [[0, 'neutral'], [0.14, 'focused'], [0.32, 'delighted'], [1.0, 'happy'], [1.3, 'delighted'], [1.5, 'happy']],
    tracks: {
      'root.y': ry,
      'root.sy': [[0, 1], [0.2, 0.84], [0.32, 1.12, 'out'], [0.66, 1.06], [0.9, 1.02], [1.0, 0.8, 'out'], [1.14, 1.04], [1.28, 0.94, 'out'], [1.4, 1], [1.5, 1]],
      'root.sx': [[0, 1], [0.2, 1.12], [0.32, 0.92], [0.66, 0.95], [0.9, 0.98], [1.0, 1.18, 'out'], [1.14, 0.97], [1.28, 1.05], [1.4, 1], [1.5, 1]],
      'armL.hx': hxL, 'armR.hx': mirrorX(hxL), 'armL.hy': hy, 'armR.hy': hy,
      'shadow.sx': (t) => 1 - clamp(-sample(ry, t) / 190, 0, 0.55),
      'shadow.op': (t) => 1 - clamp(-sample(ry, t) / 200, 0, 0.6),
    },
    beats: [['Crouch', 0.2], ['Launch', 0.32], ['Apex', 0.66], ['Land', 1.0], ['Settle', 1.4]],
  });
}

/* DF-06 success-confetti */
{
  const nodes = [], tracks = {};
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const cols = [orange, ink, orangeSoft, orangeDeep, night, orange];
  const T0 = 0.28, LIFE = 1.75;
  for (let i = 0; i < 22; i++) {
    const id = 'cf' + i;
    const vx = (rnd(i) - 0.5) * 520, vy = -(300 + rnd(i + 40) * 320), rs = (rnd(i + 80) - 0.5) * 540;
    const w = 7 + rnd(i + 5) * 6, h = w * (0.45 + rnd(i + 9) * 0.3);
    add(nodes, 'fx', P(`M${-w} ${-h}H${w}V${h}H${-w}Z`, { id, fill: cols[i % cols.length], stroke: cream, sw: 1.5, join: 'round' }));
    const o = (t) => t - T0;
    tracks[id + '.x'] = (t) => 256 + vx * 0.85 * Math.max(0, o(t));
    tracks[id + '.y'] = (t) => 150 + vy * Math.max(0, o(t)) + 0.5 * 980 * Math.pow(Math.max(0, o(t)), 2);
    tracks[id + '.rot'] = (t) => rs * Math.max(0, o(t));
    tracks[id + '.op'] = (t) => (o(t) < 0 ? 0 : clamp((LIFE - o(t)) / 0.4, 0, 1));
  }
  [[150, 96], [362, 90], [108, 236], [408, 240]].forEach(([x, y], i) => {
    const id = 'sp' + i;
    add(nodes, 'fx', sparkle(id));
    tracks[id + '.x'] = [[0, x]]; tracks[id + '.y'] = [[0, y]];
    tracks[id + '.sx'] = (t) => pop(t, 0.2 + i * 0.1, 0.45 + i * 0.1) * (1 - pop(t, 1.0 + i * 0.1, 1.5 + i * 0.1)) * (1 + 0.18 * Math.sin(t * 9 + i));
    tracks[id + '.sy'] = tracks[id + '.sx'];
    tracks[id + '.rot'] = (t) => t * 60;
  });
  const hxL = [[0, 131], [0.2, 112], [0.45, 100], [0.7, 114], [0.95, 100], [1.3, 112], [1.7, 100], [2.0, 120], [2.2, 131]];
  const hy = [[0, 378], [0.2, 262], [0.45, 204], [0.7, 238], [0.95, 206], [1.3, 242], [1.7, 212], [2.0, 300], [2.2, 378]];
  def({
    id: 'DF-06', key: 'success-confetti', name: 'Success confetti', event: 'Milestone', dur: 2.2, poses: 'Joyful expression, sparse particles', poster: 0.9,
    expr: [[0, 'neutral'], [0.12, 'delighted'], [1.9, 'happy']],
    nodes,
    tracks: {
      ...tracks,
      'root.y': [[0, 0], [0.12, 8], [0.3, -26, 'out'], [0.5, 0, 'in'], [0.62, -12, 'out'], [0.78, 0, 'in'], [2.2, 0]],
      'root.sy': [[0, 1], [0.12, 0.92], [0.3, 1.08], [0.5, 0.9], [0.62, 1.04], [0.78, 0.97], [0.95, 1], [2.2, 1]],
      'armL.hx': hxL, 'armR.hx': mirrorX(hxL), 'armL.hy': hy, 'armR.hy': hy,
    },
    beats: [['Joy', 0.12], ['Burst', 0.3], ['Fall', 1.2], ['Settle', 2.0]],
  });
}

/* DF-07 thinking */
{
  const D = 2.2, w = TAU / D;
  const nodes = [], tracks = {};
  [[386, 150, 7], [416, 116, 10], [452, 74, 15]].forEach(([x, y, r], i) => {
    const id = 'td' + i;
    add(nodes, 'fx', G(id, { pivot: [x, y] }, EL(x, y, r, r, { fill: cream, stroke: ink, sw: 4 })));
    tracks[id + '.sx'] = (t) => 0.45 + 0.6 * Math.max(0, Math.sin(w * t - i * 0.9 + 1.3));
    tracks[id + '.sy'] = tracks[id + '.sx'];
    tracks[id + '.op'] = (t) => clamp(0.35 + 1.1 * Math.max(0, Math.sin(w * t - i * 0.9 + 1.3)), 0, 1);
  });
  def({
    id: 'DF-07', key: 'thinking', name: 'Thinking', event: 'Quiz processing', dur: D, loop: true, poses: 'Look up, brow tilt, thoughtful pose', poster: 0.8,
    expr: [[0, 'thoughtful']],
    nodes,
    tracks: {
      ...tracks,
      'root.rot': (t) => -3.4 + 1.2 * Math.sin(w * t),
      'eyes.x': (t) => -9 + 2 * Math.sin(w * t + 1),
      'eyes.y': (t) => -9 + 1.5 * Math.sin(w * t),
      'body.sy': (t) => 1 + 0.012 * Math.sin(w * t),
      'armR.hx': (t) => 326 + 2 * Math.sin(w * t), 'armR.hy': (t) => 330 + 2 * Math.sin(w * t + 1),
      'armL.hx': [[0, 128]], 'armL.hy': [[0, 376]],
      'face.blink': [[0, 0], [1.5, 0], [1.58, 1], [1.68, 0], [D, 0]],
    },
    beats: [['Look up', 0.2], ['Hmm', 1.0]],
  });
}

/* DF-08 typing-code */
{
  const D = 1.8, w = TAU / D;
  const nodes = [], tracks = {};
  add(nodes, 'mid', laptop());
  const glyphs = ['M10 -9L-4 0L10 9', 'M6 -11L-6 11', 'M-10 -9L4 0L-10 9'];
  glyphs.forEach((d, i) => {
    const id = 'cg' + i;
    add(nodes, 'fx', G(id, { pivot: [0, 0] }, ...duo(d, 5)));
    const ph = (t) => frac(t / D + i / 3);
    tracks[id + '.x'] = (t) => 214 + i * 42 + 6 * Math.sin(TAU * ph(t));
    tracks[id + '.y'] = (t) => 322 - 56 * ph(t);
    tracks[id + '.op'] = (t) => Math.sin(Math.PI * ph(t));
    tracks[id + '.sx'] = (t) => 0.8 + 0.3 * ph(t); tracks[id + '.sy'] = tracks[id + '.sx'];
  });
  def({
    id: 'DF-08', key: 'typing-code', name: 'Typing code', event: 'Coding section', dur: D, loop: true, poses: 'Fingers type on laptop', poster: 0.2, hideHeld: true,
    expr: [[0, 'focused'], [0.9, 'happy'], [1.5, 'focused']],
    nodes,
    tracks: {
      ...tracks,
      'armL.hx': (t) => 214 + 4 * Math.sin(w * t), 'armR.hx': (t) => 300 - 4 * Math.sin(w * t),
      'armL.hy': (t) => 340 - 7 * Math.abs(Math.sin(3 * Math.PI * t / D)),
      'armR.hy': (t) => 340 - 7 * Math.abs(Math.cos(3 * Math.PI * t / D)),
      'laptop.y': (t) => -1.5 * Math.abs(Math.sin(3 * Math.PI * t / D)),
      'eyes.y': [[0, 7]], 'eyes.x': (t) => 5 * Math.sin(2 * w * t),
      'body.rot': (t) => 1.4 * Math.sin(2 * w * t),
      'face.blink': [[0, 0], [1.0, 0], [1.07, 1], [1.16, 0], [D, 0]],
    },
    beats: [['Keys', 0.3], ['Glyphs', 0.9]],
  });
}

/* DF-09 reading */
{
  const D = 2.8;
  const nodes = [];
  add(nodes, 'mid', G('book', { pivot: [256, 448] },
    P('M164 342Q214 326 256 344Q298 326 348 342V456Q298 442 256 458Q214 442 164 456Z', { fill: ink, stroke: night, sw: 5, join: 'round' }),
    P('M172 348Q214 334 256 350V448Q214 436 172 448Z', { fill: cream, stroke: night, sw: 3, join: 'round' }),
    P('M256 350Q298 334 340 348V448Q298 436 256 448Z', { fill: cream, stroke: night, sw: 3, join: 'round' }),
    P('M188 372Q214 366 240 372M188 392Q214 386 240 392M188 412Q214 406 240 412M272 372Q298 366 324 372M272 392Q298 386 324 392', { stroke: inkLift, sw: 4, cap: 'round' }),
    P('M256 350V448', { stroke: night, sw: 4 }),
  ));
  add(nodes, 'mid', G('flip', { pivot: [256, 400] },
    P('M256 350Q298 334 340 348V448Q298 436 256 448Z', { fill: cream, stroke: night, sw: 3, join: 'round' }),
    P('M272 372Q298 366 324 372M272 392Q298 386 324 392M272 412Q298 406 324 412', { stroke: inkLift, sw: 4, cap: 'round' }),
  ));
  def({
    id: 'DF-09', key: 'reading', name: 'Reading', event: 'Course lesson', dur: D, loop: true, poses: 'Gaze tracks page, page turn', poster: 0.6, hideHeld: true,
    expr: [[0, 'neutral'], [1.0, 'happy'], [2.3, 'neutral']],
    nodes,
    tracks: {
      'eyes.x': [[0, -9, 'lin'], [0.7, 9, 'lin'], [0.8, -9], [1.5, 9, 'lin'], [1.62, 6], [2.1, -6], [2.4, 9, 'lin'], [2.7, 9], [D, -9]],
      'eyes.y': [[0, 8]],
      'body.rot': (t) => 1.2 * Math.sin(TAU * t / D),
      'flip.sx': [[0, 1], [1.6, 1], [1.84, 0, 'io'], [2.1, -1], [D, -1]],
      'flip.y': [[0, 0], [1.6, 0], [1.84, -10, 'out'], [2.1, 0]],
      'flip.op': [[0, 1], [2.1, 1], [2.3, 0], [D, 0]],
      'armL.hx': [[0, 180]], 'armL.hy': (t) => 352 + 2 * Math.sin(TAU * t / D),
      'armR.hx': [[0, 336]], 'armR.hy': (t) => 352 + 2 * Math.sin(TAU * t / D + 1),
      'face.blink': [[0, 0], [1.2, 0], [1.26, 1], [1.36, 0], [D, 0]],
    },
    beats: [['Line 1', 0.2], ['Next line', 0.8], ['Page turn', 1.84]],
  });
}

/* DF-10 mistake-encourage */
def({
  id: 'DF-10', key: 'mistake-encourage', name: 'Mistake encourage', event: 'Wrong answer', dur: 1.3, poses: 'Pause, then reassuring nod', poster: 0.55,
  expr: [[0, 'neutral'], [0.2, 'sad-supportive'], [1.0, 'happy']],
  tracks: {
    'root.y': [[0, 0], [0.25, 0], [0.4, 8], [0.55, 0, 'out'], [0.7, 8], [0.85, 0], [1.3, 0]],
    'body.sy': [[0, 1], [0.25, 1], [0.4, 0.97], [0.55, 1.01], [0.7, 0.97], [0.85, 1], [1.3, 1]],
    'face.y': [[0, 0], [0.25, 0], [0.4, 6], [0.55, 0], [0.7, 6], [0.85, 0], [1.3, 0]],
    'armR.hx': [[0, 381], [0.3, 381], [0.5, 404], [1.0, 404], [1.3, 381]],
    'armR.hy': [[0, 378], [0.3, 378], [0.5, 304], [1.0, 304], [1.3, 378]],
  },
  beats: [['Pause', 0.2], ['Nod', 0.4], ['Nod', 0.7], ['Reassure', 1.0]],
});

/* DF-11 loading-bounce */
{
  const ry = [[0, 0], [0.1, 4], [0.4, -24, 'in'], [0.7, 0, 'out'], [0.8, 5], [1.2, 0]];
  def({
    id: 'DF-11', key: 'loading-bounce', name: 'Loading bounce', event: 'Actual pending load', dur: 1.2, loop: true, poses: 'Gentle low-amplitude bounce', poster: 0.4,
    expr: [[0, 'happy']],
    tracks: {
      'root.y': ry,
      'root.sy': [[0, 1], [0.1, 0.95], [0.4, 1.04], [0.7, 1], [0.8, 0.93], [1.05, 1.01], [1.2, 1]],
      'root.sx': [[0, 1], [0.1, 1.04], [0.4, 0.97], [0.7, 1], [0.8, 1.05], [1.05, 0.995], [1.2, 1]],
      'armL.hy': [[0, 378], [0.4, 368], [0.8, 384], [1.2, 378]], 'armR.hy': [[0, 378], [0.4, 368], [0.8, 384], [1.2, 378]],
      'shadow.sx': (t) => 1 - clamp(-sample(ry, t) / 120, 0, 0.4),
      'shadow.op': (t) => 1 - clamp(-sample(ry, t) / 90, 0, 0.5),
    },
    beats: [['Crouch', 0.1], ['Peak', 0.4], ['Land', 0.8]],
  });
}

/* DF-12 sleepy */
{
  const D = 3.5, w = TAU / D;
  const nodes = [], tracks = {};
  for (let i = 0; i < 3; i++) {
    const id = 'zz' + i;
    add(nodes, 'fx', G(id, { pivot: [0, 0] }, ...duo('M-8 -8H8L-8 8H8', 5)));
    const ph = (t) => frac(t / D + i / 3);
    tracks[id + '.x'] = (t) => 352 + 52 * ph(t) + 8 * Math.sin(TAU * ph(t));
    tracks[id + '.y'] = (t) => 168 - 104 * ph(t);
    tracks[id + '.sx'] = (t) => 0.7 + 0.7 * ph(t); tracks[id + '.sy'] = tracks[id + '.sx'];
    tracks[id + '.op'] = (t) => Math.pow(Math.sin(Math.PI * ph(t)), 0.7);
  }
  def({
    id: 'DF-12', key: 'sleepy', name: 'Sleepy', event: 'Optional inactivity state', dur: D, loop: true, poses: 'Heavy eyelids, slow breath', poster: 1.2,
    expr: [[0, 'sleepy']],
    nodes,
    tracks: {
      ...tracks,
      'root.rot': [[0, 0], [1.4, 5], [1.9, 6], [2.4, -1.5, 'out'], [D, 0]],
      'body.sy': (t) => 1 + 0.03 * Math.sin(w * t - Math.PI / 2),
      'body.sx': (t) => 1 - 0.016 * Math.sin(w * t - Math.PI / 2),
      'armL.hy': (t) => 381 + 3 * Math.sin(w * t), 'armR.hy': (t) => 381 + 3 * Math.sin(w * t),
      'face.blink': [[0, 0], [1.4, 0], [1.8, 0.7], [2.1, 0], [D, 0]],
    },
    beats: [['Droop', 1.4], ['Jerk up', 2.4]],
  });
}

/* DF-13 point-to-CTA */
{
  const nodes = [], tracks = {};
  add(nodes, 'fx', G('cta', { pivot: [424, 330] },
    P('M372 356H476Q494 356 494 338V324Q494 306 476 306H372Q354 306 354 324V338Q354 356 372 356Z', { fill: orange, stroke: ink, sw: 6, join: 'round' }),
    P('M410 318L436 331L410 344Z', { fill: cream, stroke: ink, sw: 3, join: 'round' }),
    P('M452 331H470', { stroke: cream, sw: 6, cap: 'round' }),
  ));
  tracks['cta.sx'] = [[0, 0], [0.3, 0], [0.55, 1.14, 'back'], [0.7, 1], [0.86, 1.07], [1.0, 1], [1.2, 1]];
  tracks['cta.sy'] = tracks['cta.sx'];
  def({
    id: 'DF-13', key: 'point-to-cta', name: 'Point to CTA', event: 'Onboarding cue', dur: 1.2, poses: 'Eye then arm gesture', poster: 1.0,
    expr: [[0, 'neutral'], [0.2, 'happy'], [0.7, 'delighted'], [1.2, 'happy']],
    nodes,
    tracks: {
      ...tracks,
      'root.x': [[0, 0], [0.2, 0], [0.5, -34, 'out'], [1.2, -34]],
      'root.rot': [[0, 0], [0.2, 0], [0.5, 3], [1.2, 3]],
      'eyes.x': [[0, 0], [0.12, 0], [0.3, 10, 'out'], [1.2, 10]],
      'eyes.y': [[0, 0], [0.12, 0], [0.3, 3], [1.2, 3]],
      'armR.hx': [[0, 381], [0.4, 381], [0.62, 424, 'back'], [1.2, 424]],
      'armR.hy': [[0, 378], [0.4, 378], [0.62, 342, 'back'], [1.2, 342]],
    },
    beats: [['Glance', 0.3], ['Button in', 0.55], ['Point', 0.62], ['Hold', 1.0]],
  });
}

/* DF-14 hover-curious */
def({
  id: 'DF-14', key: 'hover-curious', name: 'Hover curious', event: 'Hover / focus', dur: 0.45, poses: 'Lean and eyes look at target', poster: 0.45,
  expr: [[0, 'neutral'], [0.1, 'thoughtful']],
  tracks: {
    'root.x': [[0, 0], [0.18, 14, 'out'], [0.45, 14]],
    'root.rot': [[0, 0], [0.18, 6, 'out'], [0.45, 6]],
    'eyes.x': [[0, 0], [0.14, 10, 'out'], [0.45, 10]],
    'body.sy': [[0, 1], [0.18, 1.03, 'out'], [0.45, 1.03]],
  },
  beats: [['Lean', 0.18]],
});

/* DF-15 music-groove */
{
  const D = 2.4, B = 0.6;
  const nodes = [], tracks = {};
  add(nodes, 'front', headphones(), ['creator']);
  const bounce = (t) => Math.abs(Math.sin(Math.PI * t / B));
  for (let i = 0; i < 3; i++) {
    const id = 'nt' + i;
    add(nodes, 'fx', G(id, { pivot: [0, 0] },
      P('M8 0V-30Q20 -26 22 -14', { stroke: cream, sw: 9, cap: 'round', join: 'round' }),
      P('M8 0V-30Q20 -26 22 -14', { stroke: ink, sw: 4, cap: 'round', join: 'round' }),
      EL(0, 0, 10, 7.5, { fill: ink, stroke: cream, sw: 3, rot: -20 }),
    ));
    const ph = (t) => frac(t / D + i / 3);
    const bx = [352, 396, 306][i];
    tracks[id + '.x'] = (t) => bx + 14 * Math.sin(TAU * ph(t) * 1.5 + i);
    tracks[id + '.y'] = (t) => 214 - 120 * ph(t);
    tracks[id + '.rot'] = (t) => 14 * Math.sin(TAU * ph(t) + i);
    tracks[id + '.op'] = (t) => Math.sin(Math.PI * ph(t));
  }
  def({
    id: 'DF-15', key: 'music-groove', name: 'Music groove', event: 'Music lesson', dur: D, loop: true, poses: 'Head sway with headphones; original rhythm', poster: 0.3,
    expr: [[0, 'delighted']],
    nodes,
    tracks: {
      ...tracks,
      'root.rot': (t) => 5 * Math.sin(TAU * t / (B * 2)),
      'root.y': (t) => -9 * bounce(t),
      'body.sy': (t) => 0.975 + 0.04 * bounce(t),
      'armL.hx': [[0, 124]], 'armL.hy': (t) => 346 - 34 * Math.max(0, Math.sin(TAU * t / (B * 2))),
      'armR.hx': [[0, 392]], 'armR.hy': (t) => 380 - 10 * bounce(t),
      'shadow.sx': (t) => 1 - 0.1 * bounce(t),
    },
    beats: [['Beat', 0], ['Beat', 0.6], ['Beat', 1.2], ['Beat', 1.8]],
  });
}

/* DF-16 chess-think */
{
  const D = 2.5, nodes = [], tracks = {};
  const L = (y) => 196 - 30 * ((y - 362) / 84), Rr = (y) => 316 + 30 * ((y - 362) / 84);
  const ys = [362, 404, 446];
  let dark = '';
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
    if ((r + c) % 2 === 0) continue;
    const y0 = ys[r], y1 = ys[r + 1];
    const x = (y, k) => L(y) + (Rr(y) - L(y)) * (k / 4);
    dark += `M${x(y0, c)} ${y0}L${x(y0, c + 1)} ${y0}L${x(y1, c + 1)} ${y1}L${x(y1, c)} ${y1}Z`;
  }
  const pawn = (id, x, y, fill, stroke) => G(id, { pivot: [x, y + 14] },
    P(`M${x - 12} ${y + 14}H${x + 12}L${x + 6} ${y - 2}H${x - 6}Z`, { fill, stroke, sw: 3, join: 'round' }),
    EL(x, y - 9, 8, 8, { fill, stroke, sw: 3 }));
  add(nodes, 'mid', G('board', { pivot: [256, 448] },
    P('M196 362H316L346 446H166Z', { fill: cream, stroke: night, sw: 5, join: 'round' }),
    P(dark, { fill: ink }),
    pawn('pawnA', 232, 376, orange, ink), pawn('pawnB', 296, 420, ink, cream),
  ));
  add(nodes, 'fx', bulb('bulb'));
  tracks['bulb.x'] = [[0, 342]]; tracks['bulb.y'] = [[0, 96]];
  tracks['bulb.sx'] = [[0, 0], [1.6, 0], [1.82, 1.2, 'back'], [1.98, 1], [2.3, 1], [2.5, 0]];
  tracks['bulb.sy'] = tracks['bulb.sx'];
  def({
    id: 'DF-16', key: 'chess-think', name: 'Chess think', event: 'Chess lesson', dur: D, loop: true, poses: 'Glance at board, idea', poster: 1.9, hideHeld: true,
    expr: [[0, 'thoughtful'], [1.6, 'surprised'], [1.85, 'delighted'], [2.3, 'thoughtful']],
    nodes,
    tracks: {
      ...tracks,
      'eyes.x': [[0, -8], [0.5, 4], [1.0, -4], [1.4, 8], [1.6, 0], [1.9, 5], [D, -8]],
      'eyes.y': [[0, 8], [1.3, 8], [1.7, -8], [2.3, -4], [D, 8]],
      'root.rot': [[0, -2], [1.0, -4], [1.8, 2], [D, -2]],
      'body.sy': [[0, 1], [1.8, 1], [1.95, 1.05, 'out'], [2.2, 1], [D, 1]],
      'armR.hx': [[0, 340], [0.6, 300], [1.0, 262], [1.5, 316], [2.0, 330], [D, 340]],
      'armR.hy': [[0, 352], [0.6, 344], [1.0, 346], [1.5, 346], [2.0, 350], [D, 352]],
      'armL.hx': [[0, 128]], 'armL.hy': [[0, 376]],
      'face.blink': [[0, 0], [1.1, 0], [1.16, 1], [1.26, 0], [D, 0]],
    },
    beats: [['Scan board', 0.5], ['Spot a move', 1.5], ['Idea', 1.82]],
  });
}

/* DF-17 science-eureka */
{
  const nodes = [], tracks = {};
  const hx = [[0, 381], [0.15, 381], [0.55, 356, 'out'], [0.9, 350], [1.1, 346], [1.8, 352]];
  const hy = [[0, 378], [0.15, 378], [0.55, 262, 'out'], [0.9, 258], [1.1, 246], [1.8, 238]];
  add(nodes, 'front', G('flask', { pivot: [0, 0] },
    P('M-10 -38V-16L-32 22Q-38 34 -24 34H24Q38 34 32 22L10 -16V-38Z', { fill: cream, stroke: ink, sw: 5, join: 'round' }),
    P('M-25 10H25L32 22Q38 34 24 34H-24Q-38 34 -32 22Z', { fill: orange }),
    P('M-15 -38H15', { stroke: ink, sw: 6, cap: 'round' }),
    EL(-6, 20, 4, 4, { fill: cream, op: 0.9 }), EL(8, 14, 3, 3, { fill: cream, op: 0.9 }),
  ));
  tracks['flask.x'] = (t) => sample(hx, t) + 4;
  tracks['flask.y'] = (t) => sample(hy, t) - 28;
  tracks['flask.rot'] = [[0, 0], [0.9, 0], [1.0, -9], [1.1, 9], [1.2, -7], [1.3, 6], [1.45, 0]];
  add(nodes, 'fx', bulb('bulb'));
  tracks['bulb.x'] = [[0, 190]]; tracks['bulb.y'] = [[0, 100]];
  tracks['bulb.sx'] = [[0, 0], [1.1, 0], [1.28, 1.2, 'back'], [1.45, 1], [1.8, 1]];
  tracks['bulb.sy'] = tracks['bulb.sx'];
  def({
    id: 'DF-17', key: 'science-eureka', name: 'Science eureka', event: 'Science lesson', dur: 1.8, poses: 'Inspect flask, realization', poster: 1.5,
    expr: [[0, 'neutral'], [0.2, 'focused'], [0.9, 'surprised'], [1.15, 'delighted'], [1.6, 'happy']],
    nodes,
    tracks: {
      ...tracks,
      'armR.hx': hx, 'armR.hy': hy,
      'eyes.x': [[0, 0], [0.2, 0], [0.5, 9, 'out'], [1.1, 9], [1.8, 0]],
      'eyes.y': [[0, 0], [0.5, -3], [1.1, -3], [1.8, 0]],
      'body.sy': [[0, 1], [0.9, 1], [1.1, 1.06, 'out'], [1.3, 0.98], [1.5, 1]],
      'root.y': [[0, 0], [0.9, 0], [1.1, -12, 'out'], [1.3, 0, 'in'], [1.8, 0]],
    },
    beats: [['Inspect', 0.5], ['Bubbling', 1.0], ['Eureka', 1.28]],
  });
}

/* DF-18 bug-fix */
{
  const nodes = [], tracks = {};
  add(nodes, 'mid', G('bug', { pivot: [0, 0] },
    ...[[-14, -4, -26, -12], [-16, 4, -28, 6], [-14, 12, -26, 22], [14, -4, 26, -12], [16, 4, 28, 6], [14, 12, 26, 22]].map(([a, b, c, d]) => P(`M${a} ${b}L${c} ${d}`, { stroke: ink, sw: 4, cap: 'round' })),
    EL(0, 4, 17, 20, { fill: cream, stroke: ink, sw: 5 }),
    P('M0 -14V24', { stroke: ink, sw: 3 }),
    EL(-6, 4, 4, 5, { fill: orange }), EL(6, 8, 4, 5, { fill: orange }),
    EL(0, -20, 8, 7, { fill: ink }),
    P('M-4 -26L-8 -34M4 -26L8 -34', { stroke: ink, sw: 3, cap: 'round' }),
  ));
  tracks['bug.x'] = [[0, 420], [0.3, 410], [0.5, 404], [0.62, 410], [0.8, 404], [1.6, 404]];
  tracks['bug.y'] = [[0, 440]];
  tracks['bug.rot'] = (t) => (t < 0.8 ? 8 * Math.sin(t * 30) : 0);
  tracks['bug.sx'] = [[0, 1], [0.7, 1], [0.8, 1.2, 'out'], [0.95, 0, 'in'], [1.6, 0]];
  tracks['bug.sy'] = tracks['bug.sx'];
  for (let i = 0; i < 6; i++) {
    const id = 'pf' + i, a = (i / 6) * TAU;
    add(nodes, 'fx', P(`M${Math.cos(a) * 12} ${Math.sin(a) * 12}L${Math.cos(a) * 26} ${Math.sin(a) * 26}`, { id, stroke: ink, sw: 4, cap: 'round' }));
    tracks[id + '.x'] = [[0, 404]]; tracks[id + '.y'] = [[0, 436]];
    tracks[id + '.sx'] = (t) => 0.4 + 1.1 * pop(t, 0.8, 1.05); tracks[id + '.sy'] = tracks[id + '.sx'];
    tracks[id + '.op'] = (t) => (t < 0.8 ? 0 : 1 - pop(t, 0.88, 1.1));
  }
  add(nodes, 'fx', G('check', { pivot: [0, 0] },
    EL(0, 0, 28, 28, { fill: orange, stroke: ink, sw: 5 }),
    P('M-12 1L-4 10L13 -9', { stroke: cream, sw: 8, cap: 'round', join: 'round' }),
  ));
  tracks['check.x'] = [[0, 394]]; tracks['check.y'] = [[0, 118]];
  tracks['check.sx'] = [[0, 0], [1.0, 0], [1.18, 1.25, 'back'], [1.34, 1], [1.6, 1]];
  tracks['check.sy'] = tracks['check.sx'];
  def({
    id: 'DF-18', key: 'bug-fix', name: 'Bug fix', event: 'Verified issue resolved', dur: 1.6, poses: 'Concentration to delight', poster: 1.3,
    expr: [[0, 'focused'], [0.75, 'surprised'], [0.95, 'delighted'], [1.4, 'happy']],
    nodes,
    tracks: {
      ...tracks,
      'root.rot': [[0, 0], [0.3, 4], [0.8, 4], [1.0, 0], [1.6, 0]],
      'eyes.x': [[0, 0], [0.25, 9], [0.8, 9], [1.0, 0], [1.6, 0]],
      'eyes.y': [[0, 0], [0.25, 6], [0.8, 6], [1.0, -2], [1.6, 0]],
      'armR.hx': [[0, 381], [0.3, 381], [0.5, 398, 'out'], [0.6, 398], [0.68, 402], [0.9, 381], [1.6, 381]],
      'armR.hy': [[0, 378], [0.3, 378], [0.5, 410, 'out'], [0.6, 418], [0.68, 408], [0.9, 378], [1.6, 378]],
      'root.y': [[0, 0], [0.95, 0], [1.12, -26, 'out'], [1.3, 0, 'in'], [1.6, 0]],
      'root.sy': [[0, 1], [0.95, 1], [1.05, 0.93], [1.12, 1.06], [1.3, 0.92, 'out'], [1.45, 1.02], [1.6, 1]],
    },
    beats: [['Inspect', 0.3], ['Squash bug', 0.62], ['Poof', 0.82], ['Delight', 1.12], ['Verified', 1.2]],
  });
}

/* DF-19 trophy */
{
  const nodes = [], tracks = {};
  add(nodes, 'front', G('trophy', { pivot: [0, 0] },
    P('M-30 -92H30V-62Q30 -34 0 -30Q-30 -34 -30 -62Z', { fill: orangeSoft, stroke: ink, sw: 5, join: 'round' }),
    P('M-30 -82H-44Q-48 -56 -24 -48M30 -82H44Q48 -56 24 -48', { stroke: ink, sw: 5, cap: 'round', join: 'round' }),
    P('M-6 -30V-14H6V-30', { fill: ink }),
    P('M-26 -14H26V0H-26Z', { fill: ink, stroke: night, sw: 3, join: 'round' }),
    P('M0 -78V-48M-14 -63H14M-10 -73L10 -53M10 -73L-10 -53', { stroke: orange, sw: 6, cap: 'round' }),
    P('M-20 -82Q-22 -66 -14 -56', { stroke: cream, sw: 4, cap: 'round', op: 0.8 }),
  ));
  const ty = (t) => (t < 0.2 ? 430 : t < 0.9 ? sample([[0.2, 430], [0.9, 70, 'out']], t) : 70 + 4 * Math.sin((t - 0.9) * 5));
  tracks['trophy.x'] = [[0, 256]];
  tracks['trophy.y'] = ty;
  tracks['trophy.sx'] = [[0, 0], [0.2, 0], [0.6, 1.1, 'back'], [0.9, 1], [1.7, 1]];
  tracks['trophy.sy'] = tracks['trophy.sx'];
  tracks['trophy.rot'] = [[0, 0], [0.9, 0], [1.1, -5], [1.4, 5], [1.7, 0]];
  [[190, 40], [322, 30], [160, 108], [352, 110]].forEach(([x, y], i) => {
    const id = 'ts' + i;
    add(nodes, 'fx', sparkle(id));
    tracks[id + '.x'] = [[0, x]]; tracks[id + '.y'] = [[0, y]];
    tracks[id + '.sx'] = (t) => pop(t, 0.9 + i * 0.08, 1.1 + i * 0.08) * (1 + 0.2 * Math.sin(t * 8 + i * 2));
    tracks[id + '.sy'] = tracks[id + '.sx'];
    tracks[id + '.rot'] = (t) => t * 50;
  });
  const hxL = [[0, 131], [0.15, 124], [0.4, 108], [1.7, 112]];
  const hy = [[0, 378], [0.15, 392], [0.4, 228], [1.7, 236]];
  def({
    id: 'DF-19', key: 'trophy', name: 'Trophy', event: 'Achievement', dur: 1.7, poses: 'Trophy raise', poster: 1.3, hideHeld: true,
    expr: [[0, 'neutral'], [0.2, 'delighted'], [1.0, 'proud']],
    nodes,
    tracks: {
      ...tracks,
      'root.sy': [[0, 1], [0.15, 0.9], [0.4, 1.08, 'out'], [0.7, 1], [1.7, 1]],
      'root.sx': [[0, 1], [0.15, 1.08], [0.4, 0.95], [0.7, 1], [1.7, 1]],
      'armL.hx': hxL, 'armR.hx': mirrorX(hxL), 'armL.hy': hy, 'armR.hy': hy,
    },
    beats: [['Crouch', 0.15], ['Raise', 0.5], ['Reveal', 0.9], ['Shine', 1.2]],
  });
}

/* DF-20 goodbye */
def({
  id: 'DF-20', key: 'goodbye', name: 'Goodbye', event: 'Exit', dur: 1.1, poses: 'Wave and gentle retreat', poster: 0.45,
  expr: [[0, 'happy'], [0.45, 'wink'], [0.8, 'happy']],
  tracks: {
    'root.y': [[0, 0], [0.12, 5], [0.6, 0], [1.1, 62, 'in']],
    'root.sx': [[0, 1], [0.6, 1], [1.1, 0.8, 'in']], 'root.sy': [[0, 1], [0.6, 1], [1.1, 0.8, 'in']],
    'shadow.op': [[0, 1], [0.6, 1], [1.1, 0.35]],
    'armR.hx': [[0, 381], [0.08, 396], [0.18, 420], [0.3, 390], [0.42, 424], [0.54, 392], [0.64, 410], [0.8, 381]],
    'armR.hy': [[0, 378], [0.08, 252], [0.18, 244], [0.3, 236], [0.42, 244], [0.54, 238], [0.64, 262], [0.8, 378]],
    'root.rot': [[0, 0], [0.12, -2], [0.5, -3], [1.1, 0]],
  },
  beats: [['Wave', 0.18], ['Wink', 0.45], ['Retreat', 0.7]],
});

export const MOTIONS = ACTIONS;
export const MOTION_BY_ID = Object.fromEntries(ACTIONS.map((a) => [a.id, a]));

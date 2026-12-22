/*
 * Vendored from github.com/IntouchKtakizawa/Devfoundy-mascot-assets
 * branch feat/mascot-lab @ 4cafe42, site/js/model.js. Keep in step with that
 * repository (the official mascot source); Academy-only changes are marked "ACADEMY:".
 */
// DevFoundy Mascot Lab: rig model.
// Pure data + math, no DOM. The same node tree feeds the live player, the
// animated-SVG exporter, the PNG/GIF frame renderer and the Lottie converter.

export const BRAND = {
  // Official tokens (Devfoundy-content-formula tokens.ts, as cited in devfoundy-thumbnail-studio/docs/BRAND.md)
  orange: '#fb633e',
  night: '#0d0c11',
  ink: '#212023',
  cream: '#f7f2e4',
  paper: '#faf8f1',
  orangeSoft: '#ffb482',
  // Derived from the official orange for volume shading (not brand tokens)
  orangeShade: '#e24d28',
  orangeDeep: '#c93a18',
  orangeLight: '#ff8e69',
  inkLift: '#3a383e',
};

export const SCENE = { scale: 0.78, pivot: [256, 462], viewBox: 512 };
export const FPS = 30;

const r2 = (n) => Math.round(n * 100) / 100;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- node constructors ---------- */
export const G = (id, o = {}, ...kids) => ({ t: 'g', id, pivot: [0, 0], ...o, kids: kids.flat().filter(Boolean) });
export const P = (d, o = {}) => ({ t: 'path', d, ...o });
export const EL = (cx, cy, rx, ry, o = {}) => ({ t: 'ell', cx, cy, rx, ry, ...o });

export function ellPath(cx, cy, rx, ry) {
  const k = 0.5523;
  return `M${cx - rx} ${cy}C${cx - rx} ${cy - ry * k} ${cx - rx * k} ${cy - ry} ${cx} ${cy - ry}C${cx + rx * k} ${cy - ry} ${cx + rx} ${cy - ry * k} ${cx + rx} ${cy}C${cx + rx} ${cy + ry * k} ${cx + rx * k} ${cy + ry} ${cx} ${cy + ry}C${cx - rx * k} ${cy + ry} ${cx - rx} ${cy + ry * k} ${cx - rx} ${cy}Z`;
}
const asterisk = (cx, cy, r) => {
  const d = r * 0.7071;
  return `M${cx} ${cy - r}L${cx} ${cy + r}M${cx - r} ${cy}L${cx + r} ${cy}M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}`;
};
export const star4 = (r) => `M0 ${-r}Q${r * 0.2} ${-r * 0.2} ${r} 0Q${r * 0.2} ${r * 0.2} 0 ${r}Q${-r * 0.2} ${r * 0.2} ${-r} 0Q${-r * 0.2} ${-r * 0.2} 0 ${-r}Z`;

/* ---------- expressions ---------- */
const E = (o) => ({ eLo: 1, eRo: 1, eLa: 0, eRa: 0, bLy: 0, bRy: 0, bLr: 0, bRr: 0, bLo: 0, bRo: 0, mw: 24, mc: 11, mo: 0, blush: 0, ...o });
export const EXPRESSIONS = {
  neutral: E({}),
  happy: E({ eLo: 0.92, eRo: 0.92, mw: 28, mc: 19, blush: 0.4 }),
  delighted: E({ eLo: 0, eRo: 0, eLa: 1, eRa: 1, mw: 30, mc: 20, mo: 24, blush: 0.7 }),
  thoughtful: E({ bLo: 1, bRo: 1, bLy: -12, bLr: -6, bRy: 3, bRr: 8, mw: 14, mc: 2, eLo: 0.95, eRo: 0.95 }),
  confused: E({ bLo: 1, bRo: 1, bLy: -10, bLr: -16, bRy: 4, bRr: -6, mw: 18, mc: -6, eLo: 1, eRo: 0.85 }),
  surprised: E({ eLo: 1.22, eRo: 1.22, bLo: 1, bRo: 1, bLy: -17, bRy: -17, mw: 13, mc: -9, mo: 44 }),
  focused: E({ eLo: 0.74, eRo: 0.74, bLo: 1, bRo: 1, bLy: 5, bRy: 5, bLr: 15, bRr: -15, mw: 16, mc: 3 }),
  sleepy: E({ eLo: 0.28, eRo: 0.28, bLo: 1, bRo: 1, bLy: 13, bRy: 13, bLr: -5, bRr: 5, mw: 12, mc: 3, mo: 8 }),
  proud: E({ eLo: 0, eRo: 0, eLa: 1, eRa: 1, bLo: 1, bRo: 1, bLy: -12, bRy: -12, bLr: -8, bRr: 8, mw: 30, mc: 22, blush: 0.5 }),
  'sad-supportive': E({ eLo: 1, eRo: 1, bLo: 1, bRo: 1, bLy: -5, bRy: -5, bLr: -17, bRr: 17, mw: 17, mc: 7, blush: 0.2 }),
  blink: E({ eLo: 0.06, eRo: 0.06, mc: 13 }),
  wink: E({ eLo: 0, eLa: 1, eRo: 1, bLo: 0, mw: 28, mc: 21, blush: 0.45 }),
};
export const EXPRESSION_NAMES = Object.keys(EXPRESSIONS);
export const EXPRESSION_ORDER = ['neutral', 'happy', 'delighted', 'thoughtful', 'confused', 'surprised', 'focused', 'sleepy', 'proud', 'sad-supportive', 'blink', 'wink'];

export function blendFace(a, b, t) {
  const o = {};
  for (const k in a) o[k] = lerp(a[k], b[k], t);
  return o;
}

export function mouthD(f) {
  const w = Math.max(3, f.mw), c = f.mc, o = Math.max(0, f.mo);
  const y = 290;
  return `M${r2(256 - w)} ${y}Q256 ${r2(y + 2 * c)} ${r2(256 + w)} ${y}Q256 ${r2(y + 2 * (c + o))} ${r2(256 - w)} ${y}Z`;
}

/* ---------- arms ---------- */
export const ARM = { len: 80, L: [150, 300], R: [362, 300], restL: [131, 378], restR: [381, 378] };
export function solveArm(side, hx, hy) {
  const [sx, sy] = ARM[side];
  const dx = hx - sx, dy = hy - sy;
  const d = Math.hypot(dx, dy) || 0.001;
  return { rot: (Math.atan2(-dx, dy) * 180) / Math.PI, sy: clamp(d / ARM.len, 0.45, 1.5) };
}

/* ---------- body ---------- */
const SPOKES = (dx = 0, dy = 0) => `M${256 + dx} ${95 + dy}V${414 + dy}M${97 + dx} ${256 + dy}H${415 + dx}M${143 + dx} ${143 + dy}L${369 + dx} ${369 + dy}M${369 + dx} ${143 + dy}L${143 + dx} ${369 + dy}`;

function bodyNodes(costume) {
  const face = G('face', { pivot: [256, 262] },
    G('eyes', { pivot: [256, 242] },
      G('eyeL', { pivot: [213, 242] }, EL(213, 242, 13, 21, { fill: BRAND.ink }), EL(217, 234, 4.2, 5.4, { fill: BRAND.cream, op: 0.92 })),
      P('M196 252Q213 226 230 252', { id: 'eyeLa', stroke: BRAND.ink, sw: 9, cap: 'round' }),
      G('eyeR', { pivot: [299, 242] }, EL(299, 242, 13, 21, { fill: BRAND.ink }), EL(303, 234, 4.2, 5.4, { fill: BRAND.cream, op: 0.92 })),
      P('M282 252Q299 226 316 252', { id: 'eyeRa', stroke: BRAND.ink, sw: 9, cap: 'round' }),
    ),
    EL(176, 282, 19, 11, { id: 'blushL', fill: BRAND.orangeDeep }),
    EL(336, 282, 19, 11, { id: 'blushR', fill: BRAND.orangeDeep }),
    G('browL', { pivot: [213, 204] }, P('M192 204L234 204', { stroke: BRAND.ink, sw: 9, cap: 'round' })),
    G('browR', { pivot: [299, 204] }, P('M278 204L320 204', { stroke: BRAND.ink, sw: 9, cap: 'round' })),
    { t: 'mouth', id: 'mouth', fill: BRAND.ink, stroke: BRAND.ink, sw: 8, join: 'round' },
  );
  return G('body', { pivot: [256, 440] },
    ...(costume.back || []),
    P(SPOKES(0, 9), { stroke: BRAND.orangeShade, sw: 82, cap: 'round' }),
    P(SPOKES(), { stroke: BRAND.orange, sw: 82, cap: 'round' }),
    EL(256, 255, 60, 60, { fill: BRAND.orange }),
    // soft highlights on the upper-left of each lobe (clay look)
    EL(222, 130, 15, 7, { fill: BRAND.orangeLight, op: 0.55, rot: -8 }),
    EL(158, 186, 14, 7, { fill: BRAND.orangeLight, op: 0.5, rot: -42 }),
    EL(364, 186, 11, 6, { fill: BRAND.orangeLight, op: 0.4, rot: 42 }),
    EL(96, 238, 11, 6, { fill: BRAND.orangeLight, op: 0.4 }),
    face,
    ...(costume.front || []),
  );
}

function armNode(side) {
  const [sx, sy] = ARM[side], L = ARM.len;
  return G('arm' + side, { pivot: [sx, sy] },
    P(`M${sx} ${sy}L${sx} ${sy + L}`, { stroke: BRAND.orangeDeep, sw: 47, cap: 'round' }),
    P(`M${sx} ${sy}L${sx} ${sy + L}`, { stroke: BRAND.orange, sw: 39, cap: 'round' }),
    EL(sx - 6, sy + L - 6, 6, 4, { fill: BRAND.orangeLight, op: 0.5 }),
  );
}

/* ---------- costumes ---------- */
const asteriskMark = (cx, cy, r, sw) => P(asterisk(cx, cy, r), { stroke: BRAND.orange, sw, cap: 'round' });
const outlined = { stroke: BRAND.night, sw: 5, join: 'round' };

export const COSTUMES = {
  core: {
    id: 'core', name: 'Core', blurb: 'Main mascot', back: [], front: [], held: null,
  },
  coder: {
    id: 'coder', name: 'Coder', blurb: 'Hoodie + laptop',
    back: [],
    front: [
      P('M122 256C114 140 176 72 256 72C336 72 398 140 390 256C386 298 370 334 338 344L174 344C142 334 126 298 122 256Z' + ellPath(256, 254, 92, 84), { fill: BRAND.ink, rule: 'evenodd' }),
      P(ellPath(256, 254, 92, 84), { stroke: BRAND.inkLift, sw: 5 }),
      P('M256 72V108', { stroke: BRAND.inkLift, sw: 5, cap: 'round' }),
      P('M226 344L222 382M290 344L294 378', { stroke: BRAND.cream, sw: 5, cap: 'round' }),
      EL(222, 386, 5, 7, { fill: BRAND.cream }), EL(294, 382, 5, 7, { fill: BRAND.cream }),
    ],
    held: G('costProp', { pivot: [256, 448], z: 'mid' }, ...laptopNodes()),
  },
  student: {
    id: 'student', name: 'Student', blurb: 'Glasses + book',
    back: [],
    front: [
      P(ellPath(213, 243, 37, 37), { stroke: BRAND.ink, sw: 9 }),
      P(ellPath(299, 243, 37, 37), { stroke: BRAND.ink, sw: 9 }),
      P('M246 238Q256 228 266 238', { stroke: BRAND.ink, sw: 8, cap: 'round' }),
      P('M176 236L160 228M336 236L352 228', { stroke: BRAND.ink, sw: 8, cap: 'round' }),
      P('M192 224Q202 214 214 213', { stroke: BRAND.cream, sw: 4, cap: 'round', op: 0.7 }),
      P('M278 224Q288 214 300 213', { stroke: BRAND.cream, sw: 4, cap: 'round', op: 0.7 }),
    ],
    held: G('costProp', { pivot: [256, 448], z: 'mid' }, ...bookClosedNodes()),
  },
  creator: {
    id: 'creator', name: 'Creator', blurb: 'Headphones + camera',
    back: [],
    front: [
      P('M110 262C106 70 406 70 402 262', { stroke: BRAND.ink, sw: 20, cap: 'round' }),
      EL(108, 266, 31, 47, { fill: BRAND.ink, stroke: BRAND.night, sw: 4 }),
      EL(404, 266, 31, 47, { fill: BRAND.ink, stroke: BRAND.night, sw: 4 }),
      EL(122, 266, 16, 32, { fill: BRAND.inkLift }), EL(390, 266, 16, 32, { fill: BRAND.inkLift }),
      asteriskMark(108, 266, 12, 6), asteriskMark(404, 266, 12, 6),
    ],
    held: G('costProp', { pivot: [256, 448], z: 'mid' }, ...cameraNodes()),
  },
  // ACADEMY: two extra role costumes from the character bible's list (scientist+goggles,
  // musician). Same rig and silhouette; only overlay layers and a held prop differ.
  scientist: {
    id: 'scientist', name: 'Scientist', blurb: 'Goggles + flask',
    back: [],
    front: [
      P('M140 168Q256 146 372 168', { stroke: BRAND.ink, sw: 13, cap: 'round' }),
      P(ellPath(222, 160, 31, 26), { fill: BRAND.cream, stroke: BRAND.ink, sw: 10 }),
      P(ellPath(290, 160, 31, 26), { fill: BRAND.cream, stroke: BRAND.ink, sw: 10 }),
      P('M252 160H260', { stroke: BRAND.ink, sw: 9, cap: 'round' }),
      P('M206 154Q214 144 226 143M274 154Q282 144 294 143', { stroke: BRAND.orangeSoft, sw: 5, cap: 'round' }),
    ],
    held: G('costProp', { pivot: [256, 448], z: 'mid' }, ...flaskNodes()),
  },
  musician: {
    id: 'musician', name: 'Musician', blurb: 'Beanie + ukulele',
    back: [],
    front: [
      P('M194 134Q194 44 256 42Q318 44 318 134Z', { fill: BRAND.ink, ...outlined }),
      P('M222 66Q240 56 258 56', { stroke: BRAND.inkLift, sw: 6, cap: 'round' }),
      P('M190 124H322Q332 124 332 134V140Q332 150 322 150H190Q180 150 180 140V134Q180 124 190 124Z', { fill: BRAND.inkLift, ...outlined }),
      EL(256, 38, 16, 16, { fill: BRAND.cream, stroke: BRAND.night, sw: 4 }),
      asteriskMark(256, 94, 15, 6),
    ],
    held: G('costProp', { pivot: [256, 448], z: 'mid' }, ...ukuleleNodes()),
  },
};
export const COSTUME_ORDER = ['core', 'coder', 'student', 'creator', 'scientist', 'musician'];

function flaskNodes() {
  return [
    P('M240 340H272V376Q306 390 306 420Q306 452 256 452Q206 452 206 420Q206 390 240 376Z', { fill: BRAND.cream, ...outlined }),
    P('M211 416Q256 404 301 416Q302 448 256 448Q210 448 211 416Z', { fill: BRAND.orangeSoft }),
    P('M236 340H276', { stroke: BRAND.night, sw: 6, cap: 'round' }),
    EL(240, 428, 6, 6, { fill: BRAND.cream, op: 0.9 }), EL(268, 434, 4, 4, { fill: BRAND.cream, op: 0.9 }),
  ];
}
function ukuleleNodes() {
  return [
    P('M310 400L392 340', { stroke: BRAND.ink, sw: 16, cap: 'round' }),
    P('M384 334L410 320L418 336L396 350Z', { fill: BRAND.ink, ...outlined }),
    P(ellPath(226, 420, 52, 38), { fill: BRAND.ink, ...outlined }),
    P(ellPath(292, 408, 36, 29), { fill: BRAND.ink, ...outlined }),
    EL(262, 413, 12, 12, { fill: BRAND.night, stroke: BRAND.cream, sw: 3 }),
    P('M196 426L398 338M196 433L400 345', { stroke: BRAND.cream, sw: 1.8, op: 0.8 }),
    asteriskMark(214, 428, 11, 4),
  ];
}

function laptopNodes() {
  return [
    P('M182 340H330Q344 340 344 354V432Q344 446 330 446H182Q168 446 168 432V354Q168 340 182 340Z', { fill: BRAND.ink, ...outlined }),
    P('M180 352H332', { stroke: BRAND.inkLift, sw: 4, cap: 'round' }),
    asteriskMark(256, 396, 24, 9),
    P('M154 448H358Q358 460 346 460H166Q154 460 154 448Z', { fill: BRAND.inkLift, ...outlined }),
  ];
}
function bookClosedNodes() {
  return [
    P('M190 336H318Q328 336 328 346V438Q328 448 318 448H190Q180 448 180 438V346Q180 336 190 336Z', { fill: BRAND.ink, ...outlined, rot: 0 }),
    P('M196 344V440', { stroke: BRAND.inkLift, sw: 5, cap: 'round' }),
    P('M328 350H336V436H328', { fill: BRAND.cream, stroke: BRAND.night, sw: 4, join: 'round' }),
    asteriskMark(262, 392, 22, 8),
    P('M286 336V362L294 354L302 362V336', { fill: BRAND.orangeSoft, stroke: BRAND.night, sw: 3, join: 'round' }),
  ];
}
function cameraNodes() {
  return [
    P('M200 374H228L236 362H282L290 374H322Q336 374 336 388V438Q336 450 322 450H200Q186 450 186 438V388Q186 374 200 374Z', { fill: BRAND.ink, ...outlined }),
    EL(261, 412, 29, 29, { fill: BRAND.cream, stroke: BRAND.night, sw: 4 }),
    EL(261, 412, 21, 21, { fill: BRAND.night }),
    EL(261, 412, 12, 12, { fill: BRAND.inkLift }),
    EL(255, 406, 4, 4, { fill: BRAND.cream, op: 0.85 }),
    EL(310, 388, 6, 6, { fill: BRAND.orange }),
    P('M196 392H212', { stroke: BRAND.inkLift, sw: 4, cap: 'round' }),
  ];
}

/* ---------- full scene ---------- */
// actionNodes: [{z:'back'|'mid'|'front'|'fx', node}]
export function buildScene(costumeId, actionNodes = [], opts = {}) {
  const costume = COSTUMES[costumeId] || COSTUMES.core;
  const by = (z) => actionNodes.filter((a) => a.z === z).map((a) => a.node);
  const costHeld = opts.hideHeld ? null : costume.held;
  return [
    G('scene', { pivot: SCENE.pivot, base: { sx: SCENE.scale, sy: SCENE.scale } },
      EL(256, 462, 98, 14, { id: 'shadow', fill: BRAND.ink, op: 0.15 }),
      G('root', { pivot: [256, 448] },
        ...by('back'),
        bodyNodes(costume),
        costHeld,
        ...by('mid'),
        armNode('L'), armNode('R'),
        ...by('front'),
      ),
      ...by('fx'),
    ),
  ];
}

/* ---------- node walking ---------- */
export function walk(nodes, fn) {
  for (const n of nodes) {
    fn(n);
    if (n.kids) walk(n.kids, fn);
  }
}

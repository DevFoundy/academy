/*
 * Course cover art: SVG "prints" in the DevFoundy studio style, with one
 * subject swatch, ink line-work, paper shapes and a single orange mark.
 * Every course has a small picture of what it is about (PICTURE), so two
 * courses in one subject never look alike. The subject of each picture sits in
 * the middle third, because phone cards crop the sides away.
 * Deterministic per id. Pure (returns strings).
 */
import { SCHOOL_BY_ID } from "./schools.js";
import { hashString } from "../core/scoring.js";

const INK = "#212023";
const PAPER = "#fffdf6";
const ORANGE = "#fb633e";

function rng(seed) {
  let s = seed >>> 0 || 7;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/* Drawing helpers. Shapes are paper with an ink outline unless told otherwise. */
const K = `fill="${INK}"`;
const O = `fill="${ORANGE}"`;
const N = `fill="none"`;
const DASH = `fill="none" stroke-dasharray="1 6"`;
const n = (v) => +v.toFixed(1);
const R = (x, y, w, h, rx = 0, a = "") => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx ? ` rx="${rx}"` : ""} ${a}/>`;
const C = (x, y, r, a = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" ${a}/>`;
const P = (d, a = "") => `<path d="${d}" ${a}/>`;
const L = (d, a = "") => P(d, `${N} ${a}`);
const G = (t, body) => `<g transform="${t}">${body}</g>`;
const bar = (x, y, w, a = K) => R(x, y, w, 7, 3.5, `${a} stroke="none"`);
const range = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join("");
const TEXT = `font-family="Archivo,Helvetica Neue,Arial,sans-serif" font-weight="800" text-anchor="middle" stroke="none"`;
const T = (x, y, size, s, a = K) => `<text x="${x}" y="${y}" font-size="${size}" ${TEXT} ${a}>${s}</text>`;
const tick = (x, y, a = "") => L(`M${x} ${y}l6 7 12-15`, a);
const person = (x, y, a = "", s = 1) => G(`translate(${x} ${y}) scale(${s})`, P("M-20 34a20 22 0 0 1 40 0z", a) + C(0, 0, 11, a));
const page = (x, y, w, h, lines, r) => R(x, y, w, h, 4) + range(lines, (i) => bar(x + 12, y + 14 + i * 16, (w - 24) * (0.55 + r() * 0.45)));

const PICTURES = {
  /* ---- AI */
  neurons: () => {
    const cols = [[96, [50, 90, 130]], [160, [34, 72, 110, 148]], [224, [68, 112]]];
    let out = "";
    cols.slice(0, 2).forEach(([x, ys], i) => ys.forEach((y) => cols[i + 1][1].forEach((y2) => (out += L(`M${x} ${y}L${cols[i + 1][0]} ${y2}`, 'stroke-width="1.3"')))));
    cols.forEach(([x, ys], i) => ys.forEach((y, j) => (out += C(x, y, 12, i === 1 && j === 1 ? O : ""))));
    return out;
  },
  deepLayers: () => range(6, (i) => R(74 + i * 28, 34 + i * 7, 22, 112 - i * 14, 11, i === 5 ? O : i % 2 ? K : "")) + L("M40 90h22M250 90h34", ""),
  prompt: () => P("M84 34h152a12 12 0 0 1 12 12v62a12 12 0 0 1-12 12h-86l-24 24v-24H84a12 12 0 0 1-12-12V46a12 12 0 0 1 12-12z") + bar(92, 56, 118) + bar(92, 74, 88) + bar(92, 92, 46) + R(146, 87, 10, 18, 2, `${O} stroke="none"`),
  promptPlus: () => R(66, 30, 124, 58, 12) + bar(82, 48, 88) + bar(82, 64, 56) + R(130, 74, 124, 72, 12, K) + bar(148, 94, 88, `fill="${PAPER}"`) + bar(148, 110, 60, O) + bar(148, 126, 74, `fill="${PAPER}"`),
  tokens: () => R(52, 40, 58, 28, 14) + R(116, 40, 40, 28, 14) + R(162, 40, 62, 28, 14) + R(230, 40, 42, 28, 14, `${N} stroke-dasharray="4 5"`) + [[110, O], [72, K], [44, K], [24, K]].map(([w, a], i) => R(108, 88 + i * 18, w, 11, 5.5, a)).join("") + L("M96 86v66"),
  loop: () => L("M160 36a54 54 0 0 1 54 54M206 118a54 54 0 0 1-92 0M106 90a54 54 0 0 1 54-54", "") + C(160, 36, 15) + C(212, 112, 15, O) + C(108, 112, 15) + R(141, 76, 38, 32, 8, K) + C(153, 91, 3.5, `fill="${PAPER}" stroke="none"`) + C(167, 91, 3.5, `fill="${PAPER}" stroke="none"`),
  retrieve: (r) => G("rotate(-9 130 90)", page(82, 34, 76, 104, 5, r)) + G("rotate(5 170 90)", page(118, 30, 76, 104, 5, r)) + L("M208 128l28 28", 'stroke-width="9"') + C(190, 108, 27) + bar(177, 104, 26, O),
  plug: () => R(44, 62, 84, 56, 14, K) + L("M128 78h26M128 102h26", 'stroke-width="7"') + P("M194 54h20a14 14 0 0 1 14 14v44a14 14 0 0 1-14 14h-20a34 34 0 0 1-30-36 34 34 0 0 1 30-36z") + C(192, 90, 9, O) + L("M228 90h60", 'stroke-width="7"'),
  gauge: () => P("M92 124a68 68 0 0 1 136 0z") + range(7, (i) => G(`rotate(${-75 + i * 25} 160 124)`, L("M160 66v10"))) + G("rotate(38 160 124)", P("M155 124l5-58 5 58z", O)) + C(160, 124, 9, K),
  scatter: (r) => R(82, 28, 156, 124, 6) + range(9, () => C(98 + r() * 56, 44 + r() * 50, 5.5, K)) + range(8, () => C(170 + r() * 54, 88 + r() * 48, 5.5)) + L("M98 142C140 118 172 82 224 38", `stroke="${ORANGE}" stroke-width="5"`),
  pairCode: (r) => R(66, 30, 140, 104, 8) + range(5, (i) => bar(82 + (i % 2) * 14, 46 + i * 16, 40 + r() * 48, i === 2 ? O : K)) + P("M196 76h52a10 10 0 0 1 10 10v36a10 10 0 0 1-10 10h-20l-18 18v-18h-14a10 10 0 0 1-10-10V86a10 10 0 0 1 10-10z") + tick(212, 104),
  scales: () => L("M160 34v112M126 148h68M100 58h120", 'stroke-width="4"') + C(160, 38, 9, O) + L("M100 58l-22 46M100 58l22 46M220 58l-22 46M220 58l22 46") + P("M74 104h52a26 24 0 0 1-52 0z") + P("M194 104h52a26 24 0 0 1-52 0z", K),
  blend: () => C(134, 82, 42) + R(146, 60, 76, 76, 6, `${N}`) + P("M176 60v64a42 42 0 0 0 0-84z", K) + P("M146 136l38-62 38 62z", O),
  brackets: () => L("M118 42c-20 0-14 24-14 34s-6 14-12 14c6 0 12 4 12 14s-6 34 14 34M202 42c20 0 14 24 14 34s6 14 12 14c-6 0-12 4-12 14s6 34-14 34", 'stroke-width="8"') + C(136, 90, 8) + C(160, 90, 8, O) + C(184, 90, 8),

  /* ---- programming */
  snake: () => L("M70 130h60a20 20 0 0 0 0-40h-8a20 20 0 0 1 0-40h84", `stroke-width="26"`) + L("M70 130h60a20 20 0 0 0 0-40h-8a20 20 0 0 1 0-40h84", `stroke="${PAPER}" stroke-width="20"`) + P("M196 34h28a16 16 0 0 1 0 32h-28z", O) + C(222, 45, 3, K) + bar(168, 96, 76) + bar(184, 114, 52) + bar(184, 132, 70),
  snakeKnot: () => L("M70 60h92a26 26 0 0 1 0 52h-14a26 26 0 0 1 0-52", `stroke-width="22"`) + L("M70 60h92a26 26 0 0 1 0 52h-14a26 26 0 0 1 0-52h92", `stroke="${PAPER}" stroke-width="16"`) + C(240, 60, 13, O) + C(243, 56, 2.5, K) + bar(98, 134, 124),
  braces: () => L("M126 36c-24 0-16 26-16 38s-8 16-16 16c8 0 16 4 16 16s-8 38 16 38M194 36c24 0 16 26 16 38s8 16 16 16c-8 0-16 4-16 16s8 38-16 38", 'stroke-width="9"') + P("M168 54l-28 42h20l-8 32 30-44h-20z", O),
  pageTags: () => R(84, 28, 152, 118, 8) + L("M84 50h152") + range(3, (i) => C(97 + i * 12, 39, 3, K)) + T(118, 98, 40, "&lt;") + T(202, 98, 40, "&gt;") + L("M170 68l-20 36", `stroke="${ORANGE}" stroke-width="6"`) + bar(104, 118, 112) + bar(104, 131, 70),
  branch: () => L("M58 116h204M104 116c26 0 20-58 48-58h28c28 0 22 58 48 58", 'stroke-width="5"') + [[84, 116], [136, 116], [184, 116]].map(([x, y]) => C(x, y, 11)).join("") + C(166, 58, 13, O) + C(236, 116, 13, K),
  flow: () => R(126, 26, 68, 28, 14, K) + L("M160 54v14M160 116v14M208 92h34v44h-48") + P("M160 66l48 26-48 26-48-26z") + T(160, 100, 22, "?") + R(126, 130, 68, 26, 5, O),
  cubes: () => [[118, 58, ""], [178, 58, O], [148, 104, K]].map(([x, y, a]) => P(`M${x} ${y}l24-14 24 14v28l-24 14-24-14z`, a) + L(`M${x} ${y}l24 14 24-14M${x + 24} ${y + 14}v28`, a === K ? `stroke="${PAPER}"` : "")).join(""),
  onion: () => C(160, 90, 66) + C(160, 90, 48, K) + C(160, 90, 30) + C(160, 90, 13, O) + L("M230 90h40M50 90h40", 'stroke-width="4"') + P("M96 84l12 6-12 6zM224 84l-12 6 12 6z", K),
  untangle: () => L("M46 90c30-70 60 70 80 10s-50-40-20 10 60 30 60-20", 'stroke-width="5"') + L("M166 90h84", `stroke="${ORANGE}" stroke-width="6"`) + C(166, 90, 11, K) + P("M246 78l20 12-20 12z", O),
  typedSlots: () => R(70, 88, 180, 54, 8, K) + C(108, 115, 15) + R(146, 101, 28, 28) + P("M196 130l16-29 16 29z") + G("translate(0 -56)", C(108, 109, 15, O) + R(146, 95, 28, 28) + P("M196 124l16-29 16 29z")),
  tree: () => L("M160 54v20M104 98V82h112v16M160 74v24M104 122v12M216 122v12") + R(136, 28, 48, 28, 6, O) + [80, 136, 192].map((x, i) => R(x, 98, 48, 26, 6, i === 1 ? K : "")).join("") + R(86, 134, 36, 18, 5) + R(198, 134, 36, 18, 5),
  focusRing: () => R(96, 60, 128, 46, 23, K) + bar(126, 80, 68, `fill="${PAPER}"`) + R(84, 48, 152, 70, 35, `${N} stroke="${ORANGE}" stroke-width="6"`) + R(74, 134, 172, 10, 5) + R(74, 134, 132, 10, 5, K),
  sockets: () => range(3, (i) => R(98, 34 + i * 38, 124, 30, 6, i === 1 ? K : "") + C(114, 49 + i * 38, 4.5, i === 1 ? O : K) + L(`M${168} ${49 + i * 38}h38`, i === 1 ? `stroke="${PAPER}"` : "")) + L("M222 87h50M48 87h50", 'stroke-width="4"'),
  testGrid: (r) => range(12, (i) => { const x = 98 + (i % 4) * 34, y = 36 + Math.floor(i / 4) * 38; return i === 6 ? R(x, y, 26, 28, 5, O) + L(`M${x + 8} ${y + 9}l10 10m0-10l-10 10`) : R(x, y, 26, 28, 5, r() > 0.5 ? K : "") }),

  /* ---- computer science */
  sorted: () => [28, 74, 46, 96, 60, 112].sort((a, b) => a - b).map((h, i) => R(86 + i * 26, 146 - h, 18, h, 4, i === 3 ? O : i % 2 ? K : "")).join("") + L("M92 60C120 26 170 24 206 30") + P("M206 22l16 9-17 9z", K),
  cipherKey: () => C(116, 90, 32) + C(116, 90, 12, O) + L("M148 90h92M216 90v22M236 90v26", 'stroke-width="9"') + range(8, (i) => T(70 + i * 26, 156, 15, "7f3a0c9e"[i])),
  shield: () => P("M160 28c20 14 36 16 54 16 2 50-14 88-54 108-40-20-56-58-54-108 18 0 34-2 54-16z") + P("M160 28c20 14 36 16 54 16 2 50-14 88-54 108z", K) + C(160, 84, 13, O) + L("M160 94v22", `stroke="${ORANGE}" stroke-width="8"`),
  pipeline: () => L("M40 62h70l30 34h50l24 30h70", `stroke-width="28"`) + L("M40 62h70l30 34h50l24 30h70", `stroke="${PAPER}" stroke-width="22"`) + [[62, 62], [92, 62], [164, 96], [250, 126]].map(([x, y], i) => R(x - 7, y - 7, 14, 14, 3, i === 2 ? O : K)).join("") + R(112, 48, 14, 28, 3, K),
  chart: () => L("M86 30v116h156", 'stroke-width="4"') + [40, 66, 52, 92].map((h, i) => R(104 + i * 32, 144 - h, 20, h, 3, i === 3 ? O : i === 1 ? K : "")).join("") + L("M100 84l34-22 32 10 44-34", 'stroke-width="3"') + C(210, 38, 5, K),
  database: () => P("M106 50v80c0 12 24 20 54 20s54-8 54-20V50") + `<ellipse cx="160" cy="50" rx="54" ry="19" ${O}/>` + L("M106 77c0 12 24 20 54 20s54-8 54-20M106 104c0 12 24 20 54 20s54-8 54-20"),
  fingerprint: () => range(5, (i) => L(`M${106 + i * 11} ${138 - i * 3}v${-34 - i * 2}a${54 - i * 11} ${54 - i * 10} 0 0 1 ${108 - i * 22} 0v${20 + i * 5}`, i === 2 ? `stroke="${ORANGE}" stroke-width="6"` : 'stroke-width="5"')) + L("M50 122h220", DASH.replace('fill="none"', "")),
  lockedCode: () => R(74, 28, 172, 116, 8) + bar(90, 46, 52) + bar(104, 62, 40) + bar(90, 126, 90) + L("M140 88V74a20 20 0 0 1 40 0v14", 'stroke-width="7"') + R(126, 86, 68, 48, 8, O) + C(160, 106, 6, K) + L("M160 108v12", 'stroke-width="5"'),
  system: () => L("M100 62h38M182 62h38M160 82v28M120 126H84V80M200 126h36V80") + R(138, 42, 44, 40, 6, O) + R(62, 44, 40, 36, 6) + R(218, 44, 40, 36, 6) + P("M124 112v30c0 6 16 10 36 10s36-4 36-10v-30z", K) + `<ellipse cx="160" cy="112" rx="36" ry="9"/>`,
  bits: (r) => range(40, (i) => { const x = 91 + (i % 8) * 18, y = 46 + Math.floor(i / 8) * 18; return i === 19 ? R(x, y, 14, 14, 0, O) : r() > 0.5 ? R(x, y, 14, 14, 0, K) : R(x + 5, y + 5, 4, 4, 0, `${K} stroke="none"`); }),
  packets: () => L("M70 116L128 50l72 24 52 62M128 50l20 86 52-62M70 116l78 20h104") + [[70, 116], [128, 50], [252, 136], [148, 136]].map(([x, y]) => C(x, y, 13)).join("") + C(200, 74, 17, O) + R(94, 74, 18, 13, 2, K),
  cloud: () => P("M112 120a27 27 0 0 1 0-54 46 46 0 0 1 86-10 33 33 0 0 1 8 64z") + L("M160 152V88", `stroke="${ORANGE}" stroke-width="7"`) + L("M142 104l18-20 18 20", `stroke="${ORANGE}" stroke-width="7"`),

  /* ---- creative */
  wireframe: () => R(116, 22, 88, 136, 14) + R(128, 38, 64, 40, 4, K) + bar(128, 88, 64) + bar(128, 102, 42) + R(128, 122, 64, 20, 10, O) + L("M60 78h40M220 78h40", DASH.replace('fill="none"', "")),
  kit: () => R(92, 32, 60, 26, 13, K) + C(190, 45, 17, O) + R(92, 70, 40, 40, 6) + R(142, 70, 40, 40, 20) + P("M192 110l19-40 19 40z", K) + R(92, 122, 138, 24, 5) + bar(104, 131, 62),
  browser: () => G("rotate(-5 160 90)", R(78, 38, 164, 108, 8) + L("M78 60h164") + R(92, 72, 62, 58, 4, O) + bar(166, 76, 60) + bar(166, 92, 44) + bar(166, 108, 54)),
  gamepad: () => P("M108 56h104c30 0 40 78 16 82-16 2-22-22-34-22h-68c-12 0-18 24-34 22-24-4-14-82 16-82z") + L("M118 74v24M106 86h24", 'stroke-width="7"') + C(196, 80, 8, O) + C(214, 94, 8, K),
  sketch: () => R(96, 36, 104, 108, 4) + C(148, 84, 26, N) + L("M122 84h52M148 58v52", DASH.replace('fill="none"', "")) + G("rotate(38 214 90)", P("M206 30h16v92l-8 18-8-18z", O) + L("M206 122h16")),

  /* ---- professional */
  manual: (r) => page(88, 26, 92, 126, 6, r) + P("M180 44h40a6 6 0 0 1 6 6v96l-13-12-13 12-13-12-7 7z", O),
  ladder: () => range(4, (i) => R(84 + i * 38, 122 - i * 28, 38, 28 + i * 28, 0, i === 3 ? O : i % 2 ? K : "")) + C(217, 24, 8),
  rocket: () => P("M160 22c28 22 32 60 22 94h-44c-10-34-6-72 22-94z") + C(160, 70, 12, K) + P("M138 96l-22 28 24-8zM182 96l22 28-24-8z", K) + P("M148 122h24l-12 34z", O),
  pullRequest: () => L("M112 62v56M208 118V84c0-14-8-22-22-22h-22", 'stroke-width="6"') + P("M170 46v32l-20-16z", K) + C(112, 48, 15) + C(112, 132, 15) + C(208, 132, 16, O),

  /* ---- education: how people learn */
  forgetting: () => L("M84 32v114h164", 'stroke-width="4"') + L("M90 42c8 60 40 80 60 88M150 46c10 44 34 62 52 70M202 48c12 26 26 34 42 38", 'stroke-width="4"') + L("M150 130V46M202 116V48", `${DASH.replace('fill="none"', "")}`) + C(150, 46, 8, O) + C(202, 48, 8, O) + C(90, 42, 8, K),
  spotlight: () => P("M144 24h32l46 116H98z") + `<ellipse cx="160" cy="140" rx="62" ry="12" ${K}/>` + R(142, 14, 36, 20, 5, K) + C(160, 118, 12, O) + R(62, 112, 20, 20, 3, N) + R(240, 112, 20, 20, 3, N),
  compass: () => C(160, 90, 62) + C(160, 90, 50, `${N} stroke-dasharray="1 7"`) + G("rotate(32 160 90)", P("M160 44l12 46h-24z", O) + P("M160 136l12-46h-24z", K)) + C(160, 90, 5),
  ladderReps: () => range(5, (i) => R(84 + i * 31, 116 - i * 18, 26, 26, 6, i === 4 ? O : i % 2 ? K : "")) + L("M80 150h160", 'stroke-width="4"'),
  feedback: () => L("M112 74c8-46 88-46 98 0M208 108c-8 46-88 46-98 0", 'stroke-width="6"') + P("M198 72h24l-10 18zM98 110h24l-14-20z", K) + R(140, 72, 40, 36, 8, O) + tick(151, 91),
  calendar: () => R(88, 36, 144, 112, 8) + R(88, 36, 144, 22, 8, K) + range(15, (i) => { const x = 102 + (i % 5) * 25, y = 68 + Math.floor(i / 5) * 25; return [0, 1, 4, 11].includes(i) ? C(x + 8, y + 8, 9, i === 11 ? O : K) : C(x + 8, y + 8, 2.5, `${K} stroke="none"`); }),
  rethink: () => P("M160 26a42 42 0 0 1 24 76c-4 4-6 8-6 14h-36c0-6-2-10-6-14a42 42 0 0 1 24-76z") + L("M144 128h32M148 140h24", 'stroke-width="5"') + L("M146 56l28 28m0-28l-28 28", `stroke="${ORANGE}" stroke-width="7"`),
  bridge: () => L("M50 122h54M216 122h54", 'stroke-width="8"') + L("M104 122c10-70 102-70 112 0", 'stroke-width="5"') + L("M104 122h112", `stroke="${ORANGE}" stroke-width="6"`) + range(5, (i) => L(`M${122 + i * 19} 122v${-[24, 42, 50, 42, 24][i]}`)) + C(76, 98, 11) + R(233, 87, 22, 22, 2, K),
  compare: () => C(130, 90, 46) + C(190, 90, 46, K) + P("M160 55a46 46 0 0 1 0 70 46 46 0 0 1 0-70z", O),
  evidence: (r) => page(98, 28, 96, 122, 6, r) + C(200, 116, 28, O) + tick(191, 116, 'stroke-width="5"'),

  /* ---- education: designing courses */
  target: () => C(156, 94, 58) + C(156, 94, 38, K) + C(156, 94, 18) + L("M156 94l62-62", `stroke="${ORANGE}" stroke-width="6"`) + P("M208 26l26-6-6 26-14 2-8-8z", O),
  storyboard: () => range(6, (i) => { const x = 78 + (i % 3) * 58, y = 36 + Math.floor(i / 3) * 58; return R(x, y, 48, 42, 4, i === 4 ? O : i === 0 ? K : "") + (i === 1 ? C(x + 24, y + 21, 10, K) : i === 2 ? L(`M${x + 8} ${y + 32}l12-18 10 10 10-14`) : i === 3 ? bar(x + 9, y + 18, 30) : i === 5 ? L(`M${x + 14} ${y + 12}h20v18h-20z`) : ""); }) + L("M126 57h10M184 57h10M126 115h10M184 115h10"),
  align: () => [0, 1, 2].map((i) => R(96, 32 + i * 42, 46, 30, 6, i === 1 ? K : "") + R(182, 32 + i * 42, 46, 30, 15, i === 2 ? O : "") + L(`M142 ${47 + i * 42}h40`, 'stroke-width="4"')).join(""),
  microVideo: () => R(118, 24, 84, 132, 14, K) + P("M146 66l36 22-36 22z", O) + R(130, 134, 60, 7, 3.5) + C(156, 137, 6) + L("M88 60v60M232 60v60M66 76v28M254 76v28", 'stroke-width="4"'),
  steps: () => R(76, 32, 78, 116, 6) + range(4, (i) => C(92, 50 + i * 26, 6, i < 2 ? K : i === 2 ? O : "") + bar(104, 47 + i * 26, [36, 30, 38, 24][i])) + R(166, 32, 78, 116, 6, K) + T(205, 100, 30, "&gt;_", O),
  scenario: () => L("M160 58v16M160 74c0 16-58 8-58 32M160 74c0 16 58 8 58 32M160 74v36", 'stroke-width="4"') + person(160, 32, K, 0.75) + R(82, 106, 40, 30, 8) + R(140, 110, 40, 30, 8, O) + R(198, 106, 40, 30, 8),
  journey: () => L("M52 130c50 10 50-60 96-50s30 60 72 46 20-70 52-76", `stroke-width="5" stroke-dasharray="10 9"`) + C(76, 130, 11) + R(132, 68, 26, 22, 4, K) + C(204, 128, 11) + P("M252 34v44M252 34l24 9-24 9z", O),
  gridMap: () => R(84, 30, 152, 120, 4) + range(4, (i) => L(`M84 ${54 + i * 24}h152M${114 + i * 30} 30v120`, 'stroke-width="1.3"')) + [[0, 0], [1, 1], [1, 3], [2, 2], [3, 0], [3, 3]].map(([x, y], i) => C(129 + x * 30, 66 + y * 24, 7, i === 3 ? O : K)).join(""),
  checklist: () => R(104, 34, 112, 118, 6) + R(136, 24, 48, 20, 6, K) + [62, 92, 122].map((y, i) => R(118, y - 9, 18, 18, 4, i === 2 ? "" : i ? K : O) + bar(146, y - 3, [54, 44, 50][i])).join(""),
  stack: () => [0, 1, 2].map((i) => P(`M160 ${112 - i * 26}l66 -24 -66-24 -66 24z`, i === 2 ? O : i ? "" : K) + L(`M94 ${88 - i * 26}v10l66 24 66-24v-10`)).join("") ,

  /* ---- education: technology for learning */
  platform: () => R(76, 30, 168, 100, 8) + R(76, 30, 44, 100, 8, K) + R(134, 46, 44, 32, 4, O) + R(188, 46, 42, 32, 4) + bar(134, 92, 92) + bar(134, 108, 58) + L("M136 148h48M160 130v18", 'stroke-width="6"'),
  readable: () => R(76, 36, 168, 104, 8) + T(130, 118, 84, "A") + T(204, 118, 42, "A", O) + L("M90 128h140", 'stroke-width="3"'),
  options: () => R(92, 26, 136, 128, 8) + bar(106, 42, 92) + [66, 92, 118].map((y, i) => R(106, y, 108, 20, 10, i === 1 ? O : "") + C(117, y + 10, 4.5, i === 1 ? K : "")).join(""),
  events: () => L("M44 90h232", 'stroke-width="4"') + [70, 104, 122, 160, 206, 222, 252].map((x, i) => L(`M${x} 90v${i % 2 ? 30 : -30}`) + C(x, i % 2 ? 122 : 58, i === 3 ? 14 : 8, i === 3 ? O : i % 3 ? "" : K)).join(""),
  gradebook: () => R(82, 32, 156, 116, 6) + R(82, 32, 156, 22, 6, K) + range(3, (i) => C(98, 72 + i * 28, 7) + range(4, (j) => R(116 + j * 29, 62 + i * 28, 21, 19, 4, i === 1 && j === 2 ? O : (i + j) % 2 ? K : ""))),
  puzzle: () => P("M92 42h54c-6 18 26 18 20 0h2v46c18-6 18 26 0 20v36H92z") + P("M184 42h48v102h-64v-36c18 6 18-26 0-20", O),
  usability: () => R(74, 30, 150, 104, 8) + R(96, 54, 70, 26, 13, K) + bar(96, 98, 96) + L("M206 52l20-20M214 64h22M196 44V24", 'stroke-width="4"') + P("M156 74l46 40-20 2 12 24-14 7-12-25-14 14z", O),
  adaptive: () => L("M58 90h46M126 80c30-34 44-34 70-34M126 90h70M126 100c30 34 44 34 70 34", 'stroke-width="4"') + P("M116 68l22 22-22 22-22-22z", O) + [46, 90, 134].map((y, i) => R(198, y - 13, 26 + i * 16, 26, 7, i === 1 ? K : "")).join(""),
  privateChart: () => [48, 74, 58, 96].map((h, i) => R(80 + i * 26, 146 - h, 18, h, 4, i % 2 ? K : "")).join("") + L("M200 88V72a18 18 0 0 1 36 0v16", 'stroke-width="6"') + R(188, 86, 60, 48, 8, O) + C(218, 108, 6, K),
  pilot: () => P("M56 92L262 34l-56 116-44-36z") + P("M162 114L262 34 130 106l4 38z", K) + L("M50 124l34-10M66 148l40-14", `stroke="${ORANGE}" stroke-width="5"`),

  /* ---- education: community */
  door: () => R(118, 26, 84, 124, 4, K) + P("M118 26l58 14v124l-58-14z") + C(164, 98, 5, O) + L("M70 150h180", 'stroke-width="4"') + P("M222 112c0-9 14-9 14 0 0-9 14-9 14 0 0 10-14 18-14 18s-14-8-14-18z", O),
  circle: () => C(160, 90, 34, `${N} stroke-dasharray="1 7"`) + range(6, (i) => { const a = (i * Math.PI) / 3; return C(160 + Math.cos(a) * 54, 90 + Math.sin(a) * 54, 14, i === 4 ? O : i % 2 ? K : ""); }) + tick(151, 91),
  mentors: () => person(130, 62, "", 1.45) + person(194, 78, O, 1.05) + L("M66 142h188", 'stroke-width="4"'),
  summit: () => P("M62 146l64-84 26 30 34-50 72 104z") + P("M186 42l-20 30 12 8 10-8 10 10 12-6z", K) + L("M186 42V18") + P("M186 16l28 9-28 9z", O),
  gallery: () => L("M56 40c60 20 148 20 208 0") + [84, 138, 192].map((x, i) => R(x, 62, 44, 62, 4, i === 1 ? O : i ? K : "") + L(`M${x + 22} ${i === 1 ? 54 : 51}v10`)).join("") + bar(84, 138, 44) + bar(138, 138, 44) + bar(192, 138, 44),
  bubbles: () => P("M82 34h92a10 10 0 0 1 10 10v42a10 10 0 0 1-10 10h-56l-20 20V96H82a10 10 0 0 1-10-10V44a10 10 0 0 1 10-10z") + P("M152 72h86a10 10 0 0 1 10 10v40a10 10 0 0 1-10 10h-12v18l-20-18h-54a10 10 0 0 1-10-10V82a10 10 0 0 1 10-10z", K) + P("M152 72h32v14a10 10 0 0 1-10 10h-32V82a10 10 0 0 1 10-10z", O),
  book: () => P("M160 52c-22-16-50-18-76-14v92c26-4 54-2 76 14z") + P("M160 52c22-16 50-18 76-14v92c-26-4-54-2-76 14z", K) + L("M100 62c14-1 28 1 42 8M100 82c14-1 28 1 42 8M100 102c14-1 28 1 42 8") + P("M190 36h20v44l-10-9-10 9z", O),
  pulse: () => R(76, 36, 168, 108, 10) + L("M90 92h32l12-30 20 58 16-40 8 12h50", `stroke="${ORANGE}" stroke-width="6"`) + bar(92, 122, 40) + bar(92, 50, 60),
  orgTree: () => L("M160 60v22M104 100V82h112v18M104 126v12M216 126v12M160 82v18") + person(160, 34, O, 0.8) + [104, 160, 216].map((x, i) => C(x, 112, 14, i === 1 ? K : "")).join("") + [84, 104, 124, 196, 216, 236].map((x) => C(x, 146, 7)).join(""),
  banner: () => L("M92 28v128M228 28v128", 'stroke-width="6"') + P("M92 40h136v56l-17-12-17 12-17-12-17 12-17-12-17 12-17-12-17 12z", O) + bar(114, 58, 92) + person(134, 118, "", 0.8) + person(186, 118, K, 0.8),
};

/** What each course's cover shows. A course not listed here gets one of its subject's pictures. */
const PICTURE = {
  "intro-to-ai": "neurons", "neural-networks-deep-learning": "deepLayers", "prompt-engineering-fundamentals": "prompt", "advanced-prompt-engineering": "promptPlus",
  "llms-explained": "tokens", "ai-agents-automation": "loop", "retrieval-augmented-generation": "retrieve", "model-context-protocol": "plug",
  "llm-evaluation-observability": "gauge", "machine-learning-engineering": "scatter", "ai-assisted-development": "pairCode", "ai-safety-ethics": "scales",
  "generative-ai-fundamentals": "blend", "building-with-ai-apis": "brackets",
  "python-for-beginners": "snake", "intermediate-python": "snakeKnot", "javascript-fundamentals": "braces", "html-css-foundations": "pageTags",
  "git-and-github": "branch", "programming-fundamentals": "flow", "object-oriented-design-patterns": "cubes", "clean-architecture-maintainable-code": "onion",
  "refactoring-legacy-code": "untangle", "typescript-professional-development": "typedSlots", "advanced-react-state-management": "tree",
  "web-accessibility-performance": "focusRing", "backend-apis": "sockets", "testing-debugging": "testGrid",
  "algorithms-data-structures": "sorted", "applied-cryptography-fundamentals": "cipherKey", "cybersecurity-fundamentals": "shield",
  "data-engineering-fundamentals": "pipeline", "data-visualisation-eda": "chart", "databases-sql": "database", "digital-forensics-incident-response": "fingerprint",
  "secure-software-development": "lockedCode", "software-architecture-system-design": "system", "cs-fundamentals": "bits", "computer-networks": "packets", "cloud-deployment": "cloud",
  "uiux-fundamentals": "wireframe", "uiux-design-systems": "kit", "websites-from-scratch": "browser", "game-dev-fundamentals": "gamepad", "digital-product-design": "sketch",
  "technical-documentation": "manual", "career-foundations": "ladder", "launching-software-products": "rocket", "open-source-collaboration": "pullRequest",
  "memory-and-retrieval-basics": "forgetting", "attention-and-cognitive-load": "spotlight", "motivation-and-learner-agency": "compass", "designing-practice-activities": "ladderReps",
  "feedback-that-improves-learning": "feedback", "spaced-practice-planning": "calendar", "misconception-diagnosis": "rethink", "learning-transfer-research": "bridge",
  "evaluating-learning-interventions": "compare", "design-an-evidence-informed-lesson": "evidence",
  "writing-measurable-learning-outcomes": "target", "lesson-storyboarding": "storyboard", "aligning-practice-and-assessment": "align", "microlearning-production": "microVideo",
  "interactive-tutorial-authoring": "steps", "scenario-based-learning-design": "scenario", "blended-learning-journeys": "journey", "curriculum-mapping-studio": "gridMap",
  "instructional-quality-reviews": "checklist", "create-a-complete-mini-course": "stack",
  "learning-platform-basics": "platform", "digital-classroom-accessibility": "readable", "interactive-quiz-authoring": "options", "learning-event-data-models": "events",
  "gradebook-workflow-design": "gradebook", "learning-content-interoperability": "puzzle", "educational-app-usability-testing": "usability",
  "adaptive-learning-prototype-design": "adaptive", "privacy-aware-learning-analytics": "privateChart", "build-an-educational-tool-pilot": "pilot",
  "welcoming-new-learners": "door", "study-group-agreements": "circle", "peer-mentor-program-basics": "mentors", "community-challenge-design": "summit",
  "learner-showcase-organization": "gallery", "study-group-conflict-resolution": "bubbles", "community-knowledge-sharing": "book", "healthy-participation-metrics": "pulse",
  "scaling-mentor-communities": "orgTree", "launch-supportive-learning-club": "banner",
};
/** For ids without a picture of their own, one that suits any course in the subject. */
const FALLBACK = {
  ai: ["neurons", "blend", "deepLayers"], programming: ["braces", "flow", "brackets"], cs: ["bits", "system", "packets"],
  creative: ["kit", "sketch", "browser"], professional: ["manual", "ladder", "checklist"], education: ["book", "steps", "stack"],
};

/** Name of the picture for a course: its own, or one from its subject. */
export function pictureFor(id, school) {
  if (Object.hasOwn(PICTURE, id || "")) return PICTURE[id];
  const pool = FALLBACK[school] || FALLBACK.ai;
  return pool[hashString(id || school || "") % pool.length];
}

/** The print's ground: how the darker half of the swatch falls behind the picture. */
const GROUNDS = [
  () => `<path d="M0 180V104L320 58V180z"/>`,
  () => `<path d="M0 0H120L62 180H0z"/>`,
  () => `<circle cx="160" cy="90" r="104"/>`,
  () => `<path d="M0 128H320V180H0z"/>`,
  () => `<path d="M200 0H320V180H258z"/>`,
];

/** Course cover (16:9). `label` is a short caption in the corner, such as "9.5 h". */
export function coverSvg({ id, school, title = "", label = "" }) {
  const s = SCHOOL_BY_ID.get(school) || SCHOOL_BY_ID.get("ai");
  const seed = hashString(id || school || "");
  const picture = PICTURES[pictureFor(id, s.id)](rng(seed));
  return `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title ? `Cover art for ${title.replace(/["<>&]/g, "")}` : `${s.name.replace(/&/g, "and")} illustration`}" preserveAspectRatio="xMidYMid slice">
    <rect width="320" height="180" fill="${s.hex}"/>
    <g fill="${INK}" opacity="0.09">${GROUNDS[(seed >>> 3) % GROUNDS.length]()}</g>
    <g fill="${PAPER}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${picture}</g>
    ${label ? `<g><rect x="10" y="150" width="${label.length * 8 + 16}" height="20" rx="10" fill="${INK}"/><text x="18" y="164" font-family="ui-monospace,Menlo,monospace" font-size="11" font-weight="700" fill="${PAPER}">${label.replace(/[<>&"]/g, "")}</text></g>` : ""}
  </svg>`;
}

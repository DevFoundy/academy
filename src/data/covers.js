/*
 * Course and school cover art, generated as SVG "prints" in the DevFoundy
 * studio style: one swatch colour, ink line-work and an orange mark.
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

const motifs = {
  ai(r) {
    const nodes = Array.from({ length: 9 }, () => [40 + r() * 240, 30 + r() * 120]);
    let out = "";
    nodes.forEach((a, i) => nodes.slice(i + 1).forEach((b) => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 110) out += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${INK}" stroke-width="1.4"/>`; }));
    nodes.forEach((n, i) => (out += `<circle cx="${n[0]}" cy="${n[1]}" r="${i === 2 ? 9 : 5.5}" fill="${i === 2 ? ORANGE : PAPER}" stroke="${INK}" stroke-width="1.6"/>`));
    const cx = 250 + r() * 30, cy = 120;
    for (let k = 1; k <= 3; k++) out += `<circle cx="${cx}" cy="${cy}" r="${k * 14}" fill="none" stroke="${INK}" stroke-width="1" stroke-dasharray="${k % 2 ? "0" : "3 4"}"/>`;
    return out;
  },
  programming(r) {
    let out = "";
    for (let i = 0; i < 7; i++) {
      const y = 34 + i * 17;
      const w = 40 + r() * 150;
      const x = 46 + (i % 3) * 14;
      out += `<rect x="${x}" y="${y}" width="${w}" height="7" rx="3.5" fill="${i === 3 ? ORANGE : INK}" opacity="${i === 3 ? 1 : 0.85}"/>`;
    }
    out += `<rect x="30" y="20" width="230" height="140" rx="8" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
    out += `<text x="248" y="132" font-family="Helvetica Neue,Helvetica,Arial,sans-serif" font-weight="800" font-size="74" fill="${PAPER}" stroke="${INK}" stroke-width="2" letter-spacing="-6">{}</text>`;
    return out;
  },
  cs(r) {
    let out = "";
    const size = 16;
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 14; x++) {
        const v = r();
        const px = 40 + x * (size + 2), py = 22 + y * (size + 2);
        if (v > 0.62) out += `<rect x="${px}" y="${py}" width="${size}" height="${size}" fill="${v > 0.95 ? ORANGE : INK}"/>`;
        else out += `<rect x="${px + 6}" y="${py + 6}" width="4" height="4" fill="${INK}" opacity="0.45"/>`;
      }
    return out;
  },
  creative(r) {
    const cx = 90 + r() * 40, cy = 90;
    return `<circle cx="${cx}" cy="${cy}" r="54" fill="${PAPER}" stroke="${INK}" stroke-width="1.8"/>
      <rect x="${cx + 30}" y="${cy - 52}" width="96" height="96" fill="none" stroke="${INK}" stroke-width="1.8" transform="rotate(${8 + r() * 14} ${cx + 78} ${cy - 4})"/>
      <path d="M${cx + 120} 160 L${cx + 170} 70 L${cx + 220} 160 Z" fill="${ORANGE}" stroke="${INK}" stroke-width="1.8"/>
      <path d="M30 168 Q 120 ${120 + r() * 30} 330 160" fill="none" stroke="${INK}" stroke-width="1.4" stroke-dasharray="2 5"/>`;
  },
  professional(r) {
    let out = `<rect x="60" y="18" width="150" height="150" fill="${PAPER}" stroke="${INK}" stroke-width="1.8"/>`;
    for (let i = 0; i < 8; i++) out += `<rect x="78" y="${40 + i * 14}" width="${70 + r() * 45}" height="5" fill="${INK}" opacity="${i === 0 ? 1 : 0.6}"/>`;
    out += `<circle cx="${230 + r() * 30}" cy="118" r="34" fill="${ORANGE}" stroke="${INK}" stroke-width="1.8"/>`;
    out += `<circle cx="${230 + r() * 30}" cy="118" r="24" fill="none" stroke="${INK}" stroke-width="1" stroke-dasharray="2 3"/>`;
    return out;
  },
};

/** Course cover (16:9). `label` is a short mono caption such as "A·04". */
export function coverSvg({ id, school, title = "", label = "" }) {
  const s = SCHOOL_BY_ID.get(school) || SCHOOL_BY_ID.get("ai");
  const r = rng(hashString(id || school));
  const motif = (motifs[s.id] || motifs.ai)(r);
  return `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title ? `Cover art for ${title.replace(/["<>&]/g, "")}` : `${s.name} illustration`}" preserveAspectRatio="xMidYMid slice">
    <rect width="320" height="180" fill="${s.hex}"/>
    <g opacity="0.16" stroke="${INK}" stroke-width="0.6">${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 30}" x2="320" y2="${i * 30}"/>`).join("")}</g>
    ${motif}
    ${label ? `<g><rect x="10" y="150" width="${label.length * 8 + 16}" height="20" fill="${INK}"/><text x="18" y="164" font-family="ui-monospace,Menlo,monospace" font-size="11" font-weight="700" fill="${PAPER}" letter-spacing="1">${label.replace(/[<>&"]/g, "")}</text></g>` : ""}
  </svg>`;
}

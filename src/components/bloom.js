/*
 * The bloom: DevFoundy's eight-armed mark used as a progress figure. Petals
 * fill as work is done, and each petal is one readable unit (an eighth of a
 * course, or one day of the week). Pure: returns an SVG string.
 */
import { esc } from "../core/dom.js";

/**
 * @param {object} o
 * @param {number} [o.percent]  0–100; petals fill in turn, the current one partly
 * @param {number[]} [o.petals] or an explicit fill (0–1) for each petal
 * @param {string} [o.label]    accessible text; omit when the same fact is written beside it
 * @param {number} [o.size]     pixels
 * @param {number} [o.current]  index of the petal to outline (today, for a week)
 */
export function bloom({ percent = 0, petals, label = "", size = 56, current = -1, className = "" } = {}) {
  const fills = petals || Array.from({ length: 8 }, (_, i) => Math.max(0, Math.min(1, (percent / 100) * 8 - i)));
  const n = fills.length;
  const LEN = 25; // petal length, from r=13 to r=38
  const arm = (f, i) => {
    const h = LEN * f;
    return `<g transform="rotate(${(360 / n) * i})"><rect class="bl-bed" x="-6.5" y="-38" width="13" height="${LEN}" rx="6.5"/>${f > 0 ? `<rect class="bl-fill" x="-6.5" y="${-13 - Math.max(h, 13)}" width="13" height="${Math.max(h, 13)}" rx="6.5" style="--i:${i}"/>` : ""}${i === current ? `<rect class="bl-now" x="-8.5" y="-40" width="17" height="${LEN + 4}" rx="8.5"/>` : ""}</g>`;
  };
  const full = fills.every((f) => f >= 1);
  return `<svg class="bloom${full ? " is-full" : ""}${className ? ` ${className}` : ""}" viewBox="-42 -42 84 84" width="${size}" height="${size}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${fills.map(arm).join("")}<circle class="bl-core" r="8"/></svg>`;
}

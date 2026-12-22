/* Where a learner's review questions sit, from "comes back tomorrow" to "comes back in three months". */
import { spread } from "../core/review-session.js";
import { plural } from "../core/dom.js";

const GAP = { 1: ["1 d", "1 day"], 3: ["3 d", "3 days"], 7: ["1 wk", "1 week"], 16: ["16 d", "16 days"], 35: ["5 wk", "5 weeks"], 90: ["3 mo", "3 months"] };

/** Six capsules, one per interval, filled by how many questions are there. */
export function spreadHtml(review) {
  const steps = spread(review);
  const max = Math.max(1, ...steps.map((s) => s.count));
  return `<figure class="spread"><ul>${steps
    .map(({ days, count }) => {
      const [short, long] = GAP[days];
      return `<li><span class="spread-n" aria-hidden="true">${count || ""}</span><span class="spread-bar" aria-hidden="true"><span style="--h:${count / max}"${count ? "" : " hidden"}></span></span><span class="spread-gap" aria-hidden="true">${short}</span><span class="sr-only">${plural(count, "question")} with a gap of ${long}</span></li>`;
    })
    .join("")}</ul><figcaption class="small muted">Your questions by the gap before each comes back. Right answers move them to the right.</figcaption></figure>`;
}

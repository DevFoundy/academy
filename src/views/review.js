/* Spaced review session. */
import { emptyState } from "../components/ui.js";

export default function review({ main }) {
  main.innerHTML = `<div class="wrap page-head"><h1>Review</h1>${emptyState("Nothing to review yet", "Questions you answer in lessons come back here.")}</div>`;
}

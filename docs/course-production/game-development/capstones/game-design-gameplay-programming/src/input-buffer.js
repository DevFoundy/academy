// Input buffer with expiry and consumption. Times are simulation seconds, never wall-clock.
export function createInputBuffer() {
  const presses = [];
  return {
    press(action, time) {
      presses.push({ action, time });
    },
    /** True if `action` was pressed within `windowSeconds` before `now`; the press is consumed. */
    consume(action, now, windowSeconds) {
      for (let i = presses.length - 1; i >= 0; i--) {
        const p = presses[i];
        if (now - p.time > windowSeconds) {
          presses.splice(i, 1);
          continue;
        }
        if (p.action === action) {
          presses.splice(i, 1);
          return true;
        }
      }
      return false;
    },
    clear() {
      presses.length = 0;
    },
    get size() {
      return presses.length;
    },
  };
}

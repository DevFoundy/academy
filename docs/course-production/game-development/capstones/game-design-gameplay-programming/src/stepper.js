// Fixed-step accumulator with a spiral-of-death clamp.
export const STEP = 1 / 60;

export function createStepper(step = STEP, maxFrame = 0.25) {
  let accumulator = 0;
  return {
    advance(frameTime, update) {
      accumulator += Math.min(Math.max(0, frameTime), maxFrame);
      let steps = 0;
      while (accumulator >= step) {
        update(step);
        accumulator -= step;
        steps++;
      }
      return { steps, alpha: accumulator / step };
    },
    reset() {
      accumulator = 0;
    },
  };
}

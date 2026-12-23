// Fixed-step accumulator with a cap on steps per call (prevents the spiral of death).
export function createFixedStepper(step, maxSteps) {
  let accumulator = 0;
  return {
    step,
    advance(frameDt, simulate) {
      accumulator += frameDt;
      let steps = 0;
      while (accumulator >= step - 1e-9 && steps < maxSteps) {
        simulate(step);
        accumulator -= step;
        steps++;
      }
      if (steps === maxSteps) accumulator = 0;
      if (accumulator < 0) accumulator = 0;
      return { steps, alpha: accumulator / step };
    },
    reset() { accumulator = 0; },
  };
}

// Finite state machine for game screens.
export const SCREEN_TRANSITIONS = {
  title: { start: "playing" },
  playing: { pause: "paused", hidden: "paused", complete: "levelComplete" },
  paused: { resume: "playing", pause: "playing", quit: "title", restartLevel: "playing" },
  levelComplete: { next: "playing", finish: "gameComplete", quit: "title", restartLevel: "playing" },
  gameComplete: { restart: "title" },
};

export function createScreenMachine(transitions, initial, hooks = {}) {
  let current = initial;
  const enter = hooks.enter || {};
  const exit = hooks.exit || {};
  return {
    state: () => current,
    can: (event) => Boolean((transitions[current] || {})[event]),
    send(event, payload) {
      const next = (transitions[current] || {})[event];
      if (!next) return false;
      const from = current;
      if (exit[from]) exit[from](event, payload);
      current = next;
      if (enter[next]) enter[next](event, payload, from);
      return true;
    },
  };
}

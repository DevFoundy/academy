// Table-driven finite state machine plus the wisp behaviour table.
export const WISP_TABLE = {
  wander: { seeLantern: "chase", pulsed: "flee", touched: "flee" },
  chase: { loseLantern: "wander", pulsed: "flee", touched: "flee" },
  flee: { calmed: "wander" },
};

export function nextState(table, state, event) {
  const row = table[state];
  return (row && row[event]) || null;
}

/**
 * createMachine(table, initial, hooks) -> { state, send(event, ctx) }
 * hooks: { [state]: { enter(ctx), exit(ctx) } }. Unknown events are ignored.
 */
export function createMachine(table, initial, hooks = {}) {
  const machine = {
    state: initial,
    send(event, ctx) {
      const next = nextState(table, machine.state, event);
      if (!next) return machine.state;
      hooks[machine.state]?.exit?.(ctx);
      machine.state = next;
      hooks[next]?.enter?.(ctx);
      return next;
    },
  };
  hooks[initial]?.enter?.(undefined);
  return machine;
}

/** Structural check: every target exists as a row and every state can reach `home`. */
export function checkTable(table, home) {
  const errors = [];
  for (const [state, row] of Object.entries(table)) {
    for (const [event, target] of Object.entries(row)) {
      if (!table[target]) errors.push(`${state} --${event}--> unknown state ${target}`);
    }
  }
  for (const state of Object.keys(table)) {
    const seen = new Set([state]);
    const queue = [state];
    while (queue.length) {
      const s = queue.shift();
      for (const t of Object.values(table[s] || {})) if (!seen.has(t)) { seen.add(t); queue.push(t); }
    }
    if (!seen.has(home)) errors.push(`${state} cannot reach ${home}`);
  }
  return errors;
}

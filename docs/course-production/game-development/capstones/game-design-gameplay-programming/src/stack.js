// Pushdown screen stack: only the top screen receives input; Back always pops.
export function createScreenStack(initial) {
  const stack = [initial];
  return {
    get top() { return stack[stack.length - 1]; },
    get list() { return [...stack]; },
    push(name) { stack.push(name); return name; },
    pop() { if (stack.length > 1) stack.pop(); return stack[stack.length - 1]; },
    reset(names) { stack.length = 0; stack.push(...names); return stack[stack.length - 1]; },
    has(name) { return stack.includes(name); },
  };
}

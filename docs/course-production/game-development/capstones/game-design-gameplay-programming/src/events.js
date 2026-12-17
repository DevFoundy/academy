// Small event bus: on() returns an unsubscribe function; emit() iterates a snapshot.
export function createEventBus() {
  const handlers = new Map();
  return {
    on(type, handler) {
      if (!handlers.has(type)) handlers.set(type, []);
      handlers.get(type).push(handler);
      return () => {
        const list = handlers.get(type);
        const i = list.indexOf(handler);
        if (i !== -1) list.splice(i, 1);
      };
    },
    emit(type, payload) {
      const list = handlers.get(type);
      if (!list) return;
      for (const h of list.slice()) h(payload);
    },
  };
}

/*
 * Protects work that is open on screen when newer data arrives from another
 * device or tab. Pure (no DOM), so it runs under Node in the tests.
 *
 * A page that opened on an old copy must not overwrite something newer it has
 * never shown. Merging by "newest wins" can't see that: an old page saves with
 * a new time. So the page watches incoming data before it is merged
 * (store.onIncoming) and decides here.
 */

export const OTHER_COPY = "--- Also saved on another device ---";

/**
 * Tracks one saved item on an open page. `baseAt`: the item's time when the
 * page opened. Own saves are remembered rather than moving `baseAt`, because a
 * copy from elsewhere can be newer than the page but older than its last save.
 */
export function trackEdits(baseAt = 0) {
  let base = baseAt;
  let lastOwn = 0;
  let unconfirmed = false; // this page saved something the account hasn't been seen to hold
  const seen = new Set();
  return {
    saved(at) {
      seen.add(at);
      lastOwn = at;
      unconfirmed = true;
    },
    /**
     * What to do with an incoming copy: "ignore" | "take" | "conflict".
     * `unsaved`: there is typing on screen that hasn't been saved.
     * `shared`: it came from another tab, which already sees everything saved here.
     */
    judge(at, { unsaved = false, shared = false } = {}) {
      if (seen.has(at)) {
        if (at === lastOwn) unconfirmed = false; // the account has it: later copies build on it
        return "ignore";
      }
      if (!(at > base)) return "ignore";
      seen.add(at);
      if (unsaved || at < lastOwn || (unconfirmed && !shared)) return "conflict";
      base = at;
      return "take";
    },
  };
}

/**
 * Keep a note field safe. `field` has a `value` (a textarea, or an object in
 * tests); `notes` is { read() → { text, updatedAt }, write(text, after) }.
 * With `autosave: false` a combined text is only shown, and saved by save().
 */
export function openNote(notes, field, { autosave = true, onChange = () => {} } = {}) {
  const first = notes.read() || {};
  const edits = trackEdits(first.updatedAt || 0);
  let saved = field.value;
  let after = 0;
  let other = null; // the last copy placed below the learner's own text

  function save() {
    if (field.value === saved) return false; // nothing typed here
    notes.write(field.value, after);
    saved = field.value;
    edits.saved(notes.read()?.updatedAt || 0);
    return true;
  }

  function incoming(note, { shared = false } = {}) {
    if (!note || typeof note.text !== "string" || !Number.isFinite(note.updatedAt)) return;
    const verdict = edits.judge(note.updatedAt, { unsaved: field.value !== saved, shared });
    if (verdict === "ignore") return;
    after = Math.max(after, note.updatedAt);
    let mine = field.value;
    if (verdict === "take") {
      field.value = note.text;
      saved = field.value; // a textarea normalises line endings
      other = null;
      return onChange("updated");
    }
    if (other !== null && mine.endsWith(`\n\n${OTHER_COPY}\n${other}`)) mine = mine.slice(0, -`\n\n${OTHER_COPY}\n${other}`.length);
    if (note.text.includes(mine)) {
      field.value = note.text; // already holds everything on screen
      other = null;
    } else if (note.text.trim() && !mine.includes(note.text)) {
      other = note.text;
      field.value = `${mine}\n\n${OTHER_COPY}\n${other}`;
    }
    saved = null; // must be saved again, later than the incoming copy
    if (autosave) save();
    onChange("combined");
  }

  return { save, incoming };
}

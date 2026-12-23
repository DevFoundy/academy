// JSON Merge Patch (RFC 7396): the algorithm from section 2, in JavaScript.
export function applyMergePatch(target, patch) {
  if (patch === null || typeof patch !== "object" || Array.isArray(patch)) {
    return patch; // a non-object patch replaces the target wholesale
  }
  const result =
    target !== null && typeof target === "object" && !Array.isArray(target)
      ? { ...target }
      : {};
  for (const [key, value] of Object.entries(patch)) {
    if (value === null) delete result[key]; // null means "remove this member"
    else result[key] = applyMergePatch(result[key], value);
  }
  return result;
}

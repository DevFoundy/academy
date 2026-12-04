/*
 * Prompt Lab analysis — a transparent, LOCAL heuristic checklist. It does not
 * call or imitate an AI model and does not judge quality; it checks for the
 * structural parts that the Prompt Engineering course teaches. Pure module.
 */

const ACTION_VERBS = /\b(write|draft|summari[sz]e|list|explain|compare|generate|classify|extract|review|translate|rewrite|outline|create|design|analy[sz]e|suggest|recommend|identify|convert|describe|plan|evaluate|answer|propose|produce|edit)\b/i;
const FORMAT_WORDS = /\b(json|table|bullet|bulleted|numbered|list|markdown|headings?|sections?|csv|yaml|paragraphs?|format|schema|template|one line|sentence[s]?)\b/i;
const CONSTRAINT_WORDS = /\b(must|should|do not|don't|never|avoid|only|limit|no more than|at most|at least|under \d+|within|without|exactly|maximum|minimum|keep it)\b/i;
const AUDIENCE_WORDS = /\b(audience|reader|readers|for (?:a|an|my|our)\b|beginners?|experts?|students?|customers?|managers?|non-technical|developers?|children)\b/i;
const VAGUE_WORDS = ["good", "nice", "better", "some", "stuff", "things", "etc", "interesting", "modern", "amazing", "awesome", "cool", "make it pop", "professional-looking", "a bit", "kind of", "whatever"];
const SECRET_PATTERNS = [
  { re: /\b(sk|pk|rk)[-_][A-Za-z0-9]{16,}\b/, label: "something that looks like an API key" },
  { re: /\bAKIA[0-9A-Z]{16}\b/, label: "something that looks like an AWS access key" },
  { re: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/, label: "something that looks like a GitHub token" },
  { re: /\b(password|passwd|pwd)\s*[:=]\s*\S+/i, label: "a password" },
  { re: /\b(api[_-]?key|secret|token)\s*[:=]\s*\S{6,}/i, label: "a key or token value" },
  { re: /[\w.+-]+@[\w-]+\.[\w.]+/, label: "an email address (personal data?)" },
  { re: /\b(?:\d[ -]?){13,16}\b/, label: "a long number that could be a card or account number" },
];

export const PROMPT_FIELDS = [
  { id: "role", label: "Role", hint: "Who should the model act as? e.g. “You are a patient tutor for first-year students.”" },
  { id: "context", label: "Context", hint: "Background the model can't know: the situation, materials, what's been tried." },
  { id: "objective", label: "Objective", hint: "The task, starting with a verb, and what success looks like." },
  { id: "constraints", label: "Constraints", hint: "Limits: length, scope, tone, things to avoid, what to do when unsure." },
  { id: "format", label: "Output format", hint: "The exact shape you want back: bullet list, table columns, JSON keys…" },
  { id: "examples", label: "Examples (optional)", hint: "One or two short examples of input → desired output." },
];

export function assemblePrompt(parts) {
  const sections = [];
  if (parts.role?.trim()) sections.push(parts.role.trim());
  if (parts.context?.trim()) sections.push(`Context:\n${parts.context.trim()}`);
  if (parts.objective?.trim()) sections.push(`Task:\n${parts.objective.trim()}`);
  if (parts.constraints?.trim()) sections.push(`Constraints:\n${parts.constraints.trim()}`);
  if (parts.format?.trim()) sections.push(`Output format:\n${parts.format.trim()}`);
  if (parts.examples?.trim()) sections.push(`Examples:\n${parts.examples.trim()}`);
  return sections.join("\n\n");
}

const words = (s) => (String(s || "").match(/[\w'’-]+/g) || []).length;

/** Rough token estimate (≈ 4 characters per token for English) — clearly approximate. */
export const estimateTokens = (s) => Math.ceil(String(s || "").length / 4);

/** Returns { checks: [{ id, label, ok, detail }], warnings: [...], vague: [...], score, total } */
export function analyzePrompt(parts) {
  const all = assemblePrompt(parts);
  const role = parts.role || "";
  const checks = [
    { id: "role", label: "Sets a role or perspective", ok: words(role) >= 3 || /\b(you are|act as|as an? )/i.test(all), detail: "A role sets expertise and tone. Keep it relevant to the task." },
    { id: "context", label: "Gives enough context", ok: words(parts.context) >= 15, detail: "The model only knows what you tell it. Aim for the facts it needs, not everything you have." },
    { id: "objective", label: "States a clear task with an action verb", ok: ACTION_VERBS.test(parts.objective || "") && words(parts.objective) >= 4, detail: "Start the task with a verb (summarise, list, compare…) so the expected action is unambiguous." },
    { id: "success", label: "Says what success looks like", ok: /\b(so that|in order to|success|goal|should (?:be able|help)|will be used|criteria|so I can)\b/i.test(all), detail: "Saying why you need the output helps the model choose what matters." },
    { id: "constraints", label: "Includes explicit constraints", ok: CONSTRAINT_WORDS.test(parts.constraints || "") || (parts.constraints || "").split(/\n|;/).filter((l) => l.trim()).length >= 2, detail: "Limits on length, scope and tone keep the output usable and easier to check." },
    { id: "format", label: "Specifies an output format", ok: FORMAT_WORDS.test(parts.format || "") || FORMAT_WORDS.test(parts.objective || ""), detail: "A defined format makes the response easier to check and to reuse." },
    { id: "audience", label: "Names the audience", ok: AUDIENCE_WORDS.test(all), detail: "Who will read the output changes vocabulary, depth and length." },
    { id: "uncertainty", label: "Says what to do when unsure", ok: /\b(if (?:you are |you're )?(?:unsure|not sure|uncertain)|if .* (?:missing|unclear)|say so|ask (?:me|clarifying)|don't (?:guess|invent|make up)|do not (?:guess|invent|make up))\b/i.test(all), detail: "Asking the model to flag uncertainty reduces confident-sounding guesses." },
  ];
  const lower = ` ${all.toLowerCase()} `;
  const vague = VAGUE_WORDS.filter((w) => new RegExp(`\\b${w.replace(/[-\s]/g, "[-\\s]")}\\b`).test(lower));
  const warnings = SECRET_PATTERNS.filter((p) => p.re.test(all)).map((p) => `Your prompt seems to contain ${p.label}. Never paste secrets or personal data into a prompt.`);
  if (words(all) > 0 && words(parts.objective) === 0) warnings.push("There's no task yet: the Objective field is empty.");
  return { checks, warnings, vague, score: checks.filter((c) => c.ok).length, total: checks.length, words: words(all), tokens: estimateTokens(all) };
}

/** Word-level diff (LCS) between two prompt versions. Returns [{ type: "same"|"add"|"del", text }]. */
export function diffWords(a, b) {
  const A = String(a).split(/(\s+)/);
  const B = String(b).split(/(\s+)/);
  if (A.length * B.length > 4_000_000) return [{ type: "del", text: a }, { type: "add", text: b }];
  const dp = Array.from({ length: A.length + 1 }, () => new Uint16Array(B.length + 1));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out = [];
  let i = 0;
  let j = 0;
  const push = (type, text) => (out.length && out[out.length - 1].type === type ? (out[out.length - 1].text += text) : out.push({ type, text }));
  while (i < A.length && j < B.length) {
    if (A[i] === B[j]) push("same", A[i++]), j++;
    else if (dp[i + 1][j] >= dp[i][j + 1]) push("del", A[i++]);
    else push("add", B[j++]);
  }
  while (i < A.length) push("del", A[i++]);
  while (j < B.length) push("add", B[j++]);
  return out;
}

export const RESPONSE_CRITERIA = [
  { id: "accuracy", label: "Accuracy", hint: "Are factual claims correct? Did you verify the important ones?" },
  { id: "complete", label: "Completeness", hint: "Does it do everything the objective asked for?" },
  { id: "constraints", label: "Follows constraints", hint: "Length, scope, tone and things to avoid." },
  { id: "format", label: "Format", hint: "Is it in exactly the requested shape?" },
  { id: "grounded", label: "Faithful to the context", hint: "Does it stick to the material you provided, without inventing details?" },
  { id: "safe", label: "Safe to use", hint: "No private data, no risky instructions, nothing you'd be uncomfortable acting on unchecked." },
];

/** Objective checks on a pasted response given the prompt parts. */
export function checkResponse(parts, response) {
  const out = [];
  const text = String(response || "");
  if (!text.trim()) return out;
  const n = words(text);
  const limit = /(?:under|no more than|at most|maximum of|max\.?|fewer than)\s+(\d+)\s+words/i.exec(`${parts.constraints} ${parts.objective} ${parts.format}`);
  if (limit) out.push({ ok: n <= Number(limit[1]), text: `Word limit ${limit[1]}: response has ${n} words.` });
  if (/\bjson\b/i.test(`${parts.format} ${parts.objective}`)) {
    let ok = false;
    try {
      JSON.parse(text.trim().replace(/^```(?:json)?\s*|\s*```$/g, ""));
      ok = true;
    } catch {}
    out.push({ ok, text: ok ? "Response parses as JSON." : "JSON was requested, but the response doesn't parse as JSON." });
  }
  if (/\b(bullet|bulleted|list)\b/i.test(parts.format || "")) {
    const bullets = text.split("\n").filter((l) => /^\s*([-*•]|\d+[.)])\s+/.test(l)).length;
    out.push({ ok: bullets > 0, text: bullets ? `Found ${bullets} list items.` : "A list was requested, but no list items were found." });
  }
  if (SECRET_PATTERNS.some((p) => p.re.test(text))) out.push({ ok: false, text: "The response contains something that looks like a secret or personal data." });
  return out;
}

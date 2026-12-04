/* Interactive labs and how lesson exercises link to them. Pure data. */
export const LABS = [
  { id: "code", title: "Code Lab", summary: "Write and run JavaScript, Python and HTML/CSS in a sandbox, with guided exercises and tests.", kind: "Build", tags: ["javascript", "python", "html", "css"] },
  { id: "prompt", title: "Prompt Lab", summary: "Structure prompts with role, context, objective, constraints and format; compare versions; evaluate responses.", kind: "AI", tags: ["prompting"] },
  { id: "ai", title: "AI Concepts Lab", summary: "Interactive explanations of tokens, context windows, temperature, neural network training and retrieval.", kind: "AI", tags: ["tokens", "neural networks", "rag"] },
  { id: "sql", title: "SQL Lab", summary: "Query real SQLite databases in your browser, with challenges checked against expected results.", kind: "Data", tags: ["sql", "databases"] },
  { id: "algorithms", title: "Algorithms Lab", summary: "Step through sorting and searching algorithms and compare how much work each one does.", kind: "CS", tags: ["sorting", "binary search", "big-o"] },
  { id: "debug", title: "Debugging Lab", summary: "Fix realistic bugs with failing tests as your guide: reproduce, hypothesise, fix, verify.", kind: "Build", tags: ["debugging", "testing"] },
  { id: "architecture", title: "Architecture Lab", summary: "Trace how a request flows through a web system and decide where data and logic belong.", kind: "Design", tags: ["architecture", "client", "server"] },
];
export const LAB_BY_ID = new Map(LABS.map((l) => [l.id, l]));

/** Exercise `lab` ids (from course content) → lab route. */
export const EXERCISE_LAB_ROUTE = {
  prompt: "#/labs/prompt",
  tokens: "#/labs/ai?tab=tokens",
  context: "#/labs/ai?tab=context",
  temperature: "#/labs/ai?tab=temperature",
  neural: "#/labs/ai?tab=neural",
  rag: "#/labs/ai?tab=rag",
  sql: "#/labs/sql",
  sorting: "#/labs/algorithms?tab=sorting",
  search: "#/labs/algorithms?tab=search",
};

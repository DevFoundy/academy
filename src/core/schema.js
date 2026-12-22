/*
 * Course content schema and validator.
 *
 * Pure module: no DOM access, so it runs in the browser and in Node
 * (scripts/validate-content.mjs, tests). See docs/CONTENT_SCHEMA.md.
 */

export const SCHOOLS = ["ai", "programming", "cs", "creative", "professional", "education"];
export const LEVELS = ["beginner", "intermediate", "advanced"];
export const STATUSES = ["published", "draft"];
export const QUESTION_TYPES = ["single", "multi", "fill", "code", "debug", "scenario", "short", "order"];
export const AUTO_SCORED = new Set(["single", "multi", "fill", "code", "debug", "scenario", "order"]);
export const EXERCISE_TYPES = ["code", "order", "match", "classify", "predict", "reflect", "lab"];
export const CODE_LANGUAGES = ["javascript", "python", "sql", "html"];
export const LAB_IDS = ["prompt", "tokens", "context", "temperature", "neural", "rag", "sql", "sorting", "search"];
export const CALLOUTS = ["note", "tip", "warning", "example", "key"];

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Optional catalogue course code from the DevFoundy Academy course map, e.g. "DFA-0751". */
export const COURSE_CODE = /^DFA-\d{4}$/;
const isStr = (v) => typeof v === "string" && v.trim().length > 0;
const isArr = (v) => Array.isArray(v);
const isInt = (v) => Number.isInteger(v);

/** Count words in markdown/plain text, ignoring fenced code (code is timed separately). */
/** Tilde fences (~~~) let a lesson show a code block that itself contains ``` (e.g. a README). */
const TILDE_FENCE = /^~~~[^\n]*\n([\s\S]*?)^~~~[ \t]*$/gm;

export function countWords(text = "") {
  const prose = String(text).replace(TILDE_FENCE, " ").replace(/```[\s\S]*?```/g, " ");
  const m = prose.match(/[A-Za-z0-9À-ɏ'’-]+/g);
  return m ? m.length : 0;
}

/** Count lines inside fenced code blocks. */
export function countCodeLines(text = "") {
  let lines = 0;
  for (const block of String(text).matchAll(TILDE_FENCE)) lines += block[1].split("\n").length;
  for (const block of String(text).replace(TILDE_FENCE, " ").matchAll(/```[^\n]*\n([\s\S]*?)```/g)) lines += block[1].split("\n").length;
  return lines;
}

/*
 * Time model (documented in docs/CONTENT_SCHEMA.md):
 *   reading 200 wpm for prose, 4 s per line of example code,
 *   1 min per knowledge-check question, 1.5 min per assessment question,
 *   exercise minutes by type, project minutes authored (bounded 30–1200).
 */
export const EXERCISE_MINUTES = { code: 12, order: 3, match: 3, classify: 4, predict: 3, reflect: 6, lab: 10 };

export function lessonMinutes(lesson) {
  const words =
    countWords(lesson.body) +
    countWords((lesson.takeaways || []).join(" ")) +
    countWords((lesson.objectives || []).join(" "));
  let min = words / 200 + countCodeLines(lesson.body) * (4 / 60);
  min += (lesson.check || []).length * 1;
  if (lesson.exercise) min += EXERCISE_MINUTES[lesson.exercise.type] || 4;
  return Math.max(3, Math.round(min));
}

export function assessmentMinutes(assessment) {
  return Math.round(((assessment && assessment.questions) || []).length * 1.5);
}

export function courseStats(course) {
  const lessons = (course.modules || []).flatMap((m) => m.lessons || []);
  const lessonMins = lessons.reduce((s, l) => s + lessonMinutes(l), 0);
  const assessMins =
    (course.modules || []).reduce((s, m) => s + assessmentMinutes(m.assessment), 0) + assessmentMinutes(course.final);
  const projectMins = course.project ? Math.min(2400, Math.max(30, course.project.estimatedMinutes || 120)) : 0;
  const words = lessons.reduce((s, l) => s + countWords(l.body), 0);
  const questions =
    lessons.reduce((s, l) => s + (l.check || []).length, 0) +
    (course.modules || []).reduce((s, m) => s + ((m.assessment && m.assessment.questions) || []).length, 0) +
    ((course.final && course.final.questions) || []).length;
  const exercises = lessons.filter((l) => l.exercise).length;
  const total = lessonMins + assessMins + projectMins;
  return {
    modules: (course.modules || []).length,
    lessons: lessons.length,
    words,
    questions,
    exercises,
    minutes: { lessons: lessonMins, assessments: assessMins, project: projectMins, total },
    hours: Math.round((total / 60) * 2) / 2,
  };
}

/* ---------------------------------------------------------------- validation */

function checkResources(list, path, errors) {
  if (list === undefined) return;
  if (!isArr(list)) return errors.push(`${path}: must be an array`);
  list.forEach((r, i) => {
    if (!isStr(r.title)) errors.push(`${path}[${i}].title is required`);
    if (!isStr(r.url) || !/^https:\/\//.test(r.url)) errors.push(`${path}[${i}].url must be an https URL`);
  });
}

function checkStrings(list, path, errors, min = 1) {
  if (!isArr(list) || list.length < min) return errors.push(`${path}: needs at least ${min} item(s)`);
  list.forEach((s, i) => {
    if (!isStr(s)) errors.push(`${path}[${i}] must be a non-empty string`);
  });
}

function checkOptions(q, path, errors) {
  checkStrings(q.options, `${path}.options`, errors, 2);
  if (q.feedback !== undefined) {
    if (!isArr(q.feedback) || q.feedback.length !== (q.options || []).length)
      errors.push(`${path}.feedback must have one entry per option`);
  }
}

export function validateQuestion(q, path, errors) {
  if (!q || typeof q !== "object") return errors.push(`${path}: question must be an object`);
  if (!QUESTION_TYPES.includes(q.type)) return errors.push(`${path}.type "${q.type}" is not one of ${QUESTION_TYPES.join(", ")}`);
  if (!isStr(q.prompt)) errors.push(`${path}.prompt is required`);
  if (q.type !== "short" && !isStr(q.explain)) errors.push(`${path}.explain is required (why the answer is right)`);
  // Prompts render as one line of inline markdown, so fenced code would show raw ```.
  if (/```/.test(String(q.prompt || ""))) errors.push(`${path}.prompt must not contain fenced code; put it in \`code\` with \`language\``);
  if (q.code !== undefined && !["code", "debug"].includes(q.type)) {
    if (!["single", "scenario", "multi", "order", "short"].includes(q.type)) errors.push(`${path}.code is not shown for ${q.type} questions`);
    else if (!isStr(q.code)) errors.push(`${path}.code must be a non-empty string`);
    if (q.language !== undefined && !CODE_LANGUAGES.includes(q.language) && q.language !== "text") errors.push(`${path}.language invalid`);
  }
  switch (q.type) {
    case "single":
    case "scenario":
      checkOptions(q, path, errors);
      if (!isInt(q.answer) || q.answer < 0 || q.answer >= (q.options || []).length) errors.push(`${path}.answer must index options`);
      if (q.type === "scenario" && !isStr(q.scenario)) errors.push(`${path}.scenario text is required`);
      break;
    case "multi":
      checkOptions(q, path, errors);
      if (!isArr(q.answers) || q.answers.length < 1) errors.push(`${path}.answers must list correct option indexes`);
      else if (q.answers.some((a) => !isInt(a) || a < 0 || a >= (q.options || []).length)) errors.push(`${path}.answers out of range`);
      break;
    case "fill":
      checkStrings(q.accept, `${path}.accept`, errors);
      break;
    case "code":
      if (!CODE_LANGUAGES.includes(q.language) && q.language !== "text") errors.push(`${path}.language invalid`);
      if (!isStr(q.code) || !q.code.includes("____")) errors.push(`${path}.code must contain a ____ blank`);
      checkStrings(q.accept, `${path}.accept`, errors);
      break;
    case "debug": {
      if (!isStr(q.code)) errors.push(`${path}.code is required`);
      const lines = String(q.code || "").split("\n").length;
      if (!isInt(q.answerLine) || q.answerLine < 1 || q.answerLine > lines) errors.push(`${path}.answerLine must be a 1-based line number within code`);
      break;
    }
    case "short":
      if (!isStr(q.modelAnswer)) errors.push(`${path}.modelAnswer is required`);
      checkStrings(q.keyPoints, `${path}.keyPoints`, errors, 2);
      break;
    case "order":
      checkStrings(q.items, `${path}.items`, errors, 3);
      break;
  }
}

function validateExercise(ex, path, errors) {
  if (!EXERCISE_TYPES.includes(ex.type)) return errors.push(`${path}.type "${ex.type}" invalid`);
  if (!isStr(ex.title)) errors.push(`${path}.title is required`);
  if (!isStr(ex.prompt)) errors.push(`${path}.prompt is required`);
  switch (ex.type) {
    case "code":
      if (!CODE_LANGUAGES.includes(ex.language)) errors.push(`${path}.language must be one of ${CODE_LANGUAGES.join(", ")}`);
      if (typeof ex.starter !== "string") errors.push(`${path}.starter is required (may be empty string)`);
      if (!isStr(ex.solution)) errors.push(`${path}.solution is required`);
      if (ex.language === "sql") {
        if (!isStr(ex.dataset)) errors.push(`${path}.dataset is required for SQL exercises`);
      } else if (ex.language === "html") {
        if (!isArr(ex.checks) || !ex.checks.length) errors.push(`${path}.checks are required for HTML exercises`);
      } else if (!(isArr(ex.tests) && ex.tests.length) && !isStr(ex.expectedOutput)) {
        errors.push(`${path} needs tests[] or expectedOutput`);
      }
      (ex.tests || []).forEach((t, i) => {
        if (!isStr(t.name) || !isStr(t.check)) errors.push(`${path}.tests[${i}] needs name and check`);
      });
      break;
    case "order":
      checkStrings(ex.items, `${path}.items`, errors, 3);
      break;
    case "match":
      if (!isArr(ex.pairs) || ex.pairs.length < 3) errors.push(`${path}.pairs needs at least 3 pairs`);
      else ex.pairs.forEach((p, i) => { if (!isArr(p) || p.length !== 2 || !isStr(p[0]) || !isStr(p[1])) errors.push(`${path}.pairs[${i}] must be [left, right]`); });
      break;
    case "classify":
      checkStrings(ex.categories, `${path}.categories`, errors, 2);
      if (!isArr(ex.items) || ex.items.length < 4) errors.push(`${path}.items needs at least 4 items`);
      else ex.items.forEach((it, i) => { if (!isStr(it.text) || !(ex.categories || []).includes(it.category)) errors.push(`${path}.items[${i}] needs text and a valid category`); });
      break;
    case "predict":
      if (!isStr(ex.code)) errors.push(`${path}.code is required`);
      checkStrings(ex.accept, `${path}.accept`, errors);
      break;
    case "reflect":
      if (!isStr(ex.guidance)) errors.push(`${path}.guidance is required`);
      break;
    case "lab":
      if (!LAB_IDS.includes(ex.lab)) errors.push(`${path}.lab must be one of ${LAB_IDS.join(", ")}`);
      break;
  }
  if (["order", "match", "classify", "predict"].includes(ex.type) && !isStr(ex.explain)) errors.push(`${path}.explain is required`);
}

function validateAssessment(a, path, errors, min) {
  if (!a || typeof a !== "object") return errors.push(`${path} is required`);
  if (a.passMark !== undefined && !(a.passMark > 0 && a.passMark <= 1)) errors.push(`${path}.passMark must be between 0 and 1`);
  if (!isArr(a.questions) || a.questions.length < min) return errors.push(`${path}.questions needs at least ${min}`);
  a.questions.forEach((q, i) => validateQuestion(q, `${path}.questions[${i}]`, errors));
  const scored = a.questions.filter((q) => AUTO_SCORED.has(q.type)).length;
  if (scored < Math.ceil(min * 0.6)) errors.push(`${path}: too few auto-scored questions`);
}

/**
 * Validate a published course. Returns { errors: string[], warnings: string[] }.
 * Draft outlines are validated with validateDraft().
 */
export function validateCourse(course, { knownCourseIds } = {}) {
  const errors = [];
  const warnings = [];
  const c = course || {};
  if (!SLUG.test(c.id || "")) errors.push(`id "${c.id}" must be a lowercase slug`);
  if (!STATUSES.includes(c.status)) errors.push(`status must be one of ${STATUSES.join(", ")}`);
  for (const f of ["title", "subtitle", "summary", "description", "audience"]) if (!isStr(c[f])) errors.push(`${f} is required`);
  if (!SCHOOLS.includes(c.school)) errors.push(`school must be one of ${SCHOOLS.join(", ")}`);
  if (c.code !== undefined && !COURSE_CODE.test(c.code)) errors.push(`code "${c.code}" must look like "DFA-0751"`);
  if (c.track !== undefined && !isStr(c.track)) errors.push("track must be a non-empty string when present");
  if (!LEVELS.includes(c.level)) errors.push(`level must be one of ${LEVELS.join(", ")}`);
  if (!/^\d{4}-\d{2}$/.test(c.updated || "")) errors.push(`updated must be "YYYY-MM"`);
  checkStrings(c.objectives, "objectives", errors, 3);
  checkStrings(c.skills, "skills", errors, 3);
  checkStrings(c.tags, "tags", errors, 1);
  if (!c.prerequisites || !isArr(c.prerequisites.courses) || !isArr(c.prerequisites.knowledge))
    errors.push("prerequisites must be { courses: [], knowledge: [] }");
  else if (knownCourseIds)
    c.prerequisites.courses.forEach((id) => { if (!knownCourseIds.has(id)) errors.push(`prerequisites.courses: unknown course "${id}"`); });
  checkResources(c.resources, "resources", errors);
  if (!isArr(c.resources) || c.resources.length < 2) errors.push("resources: list at least 2 further-reading links");
  if (c.glossary !== undefined) {
    if (!isArr(c.glossary)) errors.push("glossary must be an array");
    else c.glossary.forEach((g, i) => { if (!isStr(g.term) || !isStr(g.definition)) errors.push(`glossary[${i}] needs term and definition`); });
  }

  const moduleIds = new Set();
  const lessonIds = new Set();
  if (!isArr(c.modules) || c.modules.length < 2) errors.push("modules: a course needs at least 2 modules");
  (c.modules || []).forEach((m, mi) => {
    const mp = `modules[${mi}]`;
    if (!SLUG.test(m.id || "")) errors.push(`${mp}.id must be a slug`);
    if (moduleIds.has(m.id)) errors.push(`${mp}.id "${m.id}" is duplicated`);
    moduleIds.add(m.id);
    if (!isStr(m.title)) errors.push(`${mp}.title is required`);
    if (!isStr(m.summary)) errors.push(`${mp}.summary is required`);
    if (!isArr(m.lessons) || m.lessons.length < 2) errors.push(`${mp}.lessons needs at least 2 lessons`);
    (m.lessons || []).forEach((l, li) => {
      const lp = `${mp}.lessons[${li}] (${l.id})`;
      if (!SLUG.test(l.id || "")) errors.push(`${lp}.id must be a slug`);
      if (lessonIds.has(l.id)) errors.push(`${lp}.id is duplicated within the course`);
      lessonIds.add(l.id);
      if (!isStr(l.title)) errors.push(`${lp}.title is required`);
      checkStrings(l.objectives, `${lp}.objectives`, errors, 2);
      checkStrings(l.takeaways, `${lp}.takeaways`, errors, 1);
      if (!isStr(l.body)) errors.push(`${lp}.body is required`);
      const words = countWords(l.body);
      if (c.status === "published" && words < 350) errors.push(`${lp}.body is too short for a published lesson (${words} words, need 350+)`);
      const prose = String(l.body || "").replace(/```[\s\S]*?```/g, "").replace(/`[^`]*`/g, "");
      if (/\b(TODO|TBD)\b/.test(prose) || /lorem ipsum|placeholder (?:text|lesson|content)/i.test(prose)) errors.push(`${lp}.body contains placeholder text`);
      if (!isArr(l.check) || l.check.length < 1) errors.push(`${lp}.check needs at least 1 knowledge-check question`);
      (l.check || []).forEach((q, qi) => validateQuestion(q, `${lp}.check[${qi}]`, errors));
      if (l.exercise) validateExercise(l.exercise, `${lp}.exercise`, errors);
      if (l.keyTerms !== undefined && !isArr(l.keyTerms)) errors.push(`${lp}.keyTerms must be an array`);
      checkResources(l.resources, `${lp}.resources`, errors);
    });
    validateAssessment(m.assessment, `${mp}.assessment`, errors, 4);
  });

  const p = c.project;
  if (!p) errors.push("project is required");
  else {
    if (!isStr(p.title)) errors.push("project.title is required");
    if (!isStr(p.brief)) errors.push("project.brief is required");
    checkStrings(p.requirements, "project.requirements", errors, 3);
    if (!isArr(p.milestones) || p.milestones.length < 3) errors.push("project.milestones needs at least 3");
    (p.milestones || []).forEach((ms, i) => {
      if (!SLUG.test(ms.id || "")) errors.push(`project.milestones[${i}].id must be a slug`);
      if (!isStr(ms.title)) errors.push(`project.milestones[${i}].title is required`);
      checkStrings(ms.checks, `project.milestones[${i}].checks`, errors, 1);
    });
    if (!isArr(p.testCases) || p.testCases.length < 3) errors.push("project.testCases needs at least 3");
    (p.testCases || []).forEach((t, i) => { if (!isStr(t.name) || !isStr(t.steps) || !isStr(t.expected)) errors.push(`project.testCases[${i}] needs name, steps, expected`); });
    if (!isArr(p.rubric) || p.rubric.length < 3) errors.push("project.rubric needs at least 3 criteria");
    (p.rubric || []).forEach((r, i) => {
      if (!isStr(r.criterion) || !r.levels || !isStr(r.levels.excellent) || !isStr(r.levels.proficient) || !isStr(r.levels.developing))
        errors.push(`project.rubric[${i}] needs criterion and levels {excellent, proficient, developing}`);
    });
    if (!(p.estimatedMinutes >= 30 && p.estimatedMinutes <= 2400)) errors.push("project.estimatedMinutes must be 30–2400");
  }
  validateAssessment(c.final, "final", errors, 8);

  const stats = courseStats(c);
  if (c.status === "published") {
    if (stats.lessons < 6) errors.push(`published courses need at least 6 lessons (has ${stats.lessons})`);
    const types = new Set(
      [...(c.modules || []).flatMap((m) => (m.assessment?.questions || []).map((q) => q.type)), ...(c.final?.questions || []).map((q) => q.type)],
    );
    if (types.size < 4) warnings.push(`assessments use only ${types.size} question types; aim for 4+`);
    if (stats.exercises < Math.ceil(stats.lessons / 2)) warnings.push(`only ${stats.exercises} of ${stats.lessons} lessons have an interactive exercise`);
  }
  return { errors, warnings, stats };
}

/** Draft courses are outlines only: they never expose lessons. */
export function validateDraft(d) {
  const errors = [];
  if (!SLUG.test(d.id || "")) errors.push(`draft id "${d.id}" must be a slug`);
  if (d.status !== "draft") errors.push(`${d.id}: status must be "draft"`);
  for (const f of ["title", "summary"]) if (!isStr(d[f])) errors.push(`${d.id}: ${f} is required`);
  if (!SCHOOLS.includes(d.school)) errors.push(`${d.id}: invalid school`);
  if (!LEVELS.includes(d.level)) errors.push(`${d.id}: invalid level`);
  checkStrings(d.outline, `${d.id}.outline`, errors, 3);
  return errors;
}

export function isSlug(s) {
  return SLUG.test(s || "");
}

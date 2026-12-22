/*
 * "Where should I start?" Three optional questions, one course and one backup.
 * Pure: titles, hours, levels and prerequisites are read from the catalogue
 * passed in, so advice can never point at a course that is not published.
 */
import { RECOMMENDED_ORDER } from "../core/search.js";

export const QUESTIONS = [
  {
    id: "goal",
    legend: "What do you want to do?",
    options: [
      { id: "code", label: "Learn to code" },
      { id: "web", label: "Build websites and apps" },
      { id: "ai", label: "Understand and use AI" },
      { id: "data", label: "Work with data" },
      { id: "security", label: "Learn about security" },
      { id: "design", label: "Design interfaces" },
      { id: "teach", label: "Teach or design learning" },
    ],
  },
  {
    id: "experience",
    legend: "How much have you done before?",
    options: [
      { id: "new", label: "I am new to this" },
      { id: "some", label: "I know the basics" },
      { id: "confident", label: "I already do this" },
    ],
  },
  {
    id: "time",
    legend: "How much time do you have?",
    options: [
      { id: "light", label: "About 2 hours a week", hours: 2 },
      { id: "steady", label: "About 4 hours a week", hours: 4 },
      { id: "focused", label: "8 hours a week or more", hours: 8 },
    ],
  },
];

/** Why each course suits someone. Every line restates what the course itself teaches. */
const WHY = {
  "python-for-beginners": "It teaches programming from scratch in a language used for scripts, data and AI.",
  "programming-fundamentals": "It explains how programs work, step by step, using JavaScript in your browser.",
  "javascript-fundamentals": "It goes past basic syntax into the browser, events and asynchronous code.",
  "git-and-github": "It shows you how to record, undo and share your work, whichever language you use.",
  "algorithms-data-structures": "It teaches you to measure how code scales and to choose the right data structure.",
  "object-oriented-design-patterns": "It covers when a design pattern earns its place and when it is over-engineering.",
  "refactoring-legacy-code": "It teaches you to change unfamiliar code safely, in small tested steps.",
  "typescript-professional-development": "It covers strict TypeScript, typed boundaries and moving a JavaScript project across.",
  "html-css-foundations": "It takes you from an empty file to a published page that works on any screen.",
  "web-accessibility-performance": "It teaches you to audit and fix real accessibility and speed problems.",
  "databases-sql": "It teaches you to ask questions of data with SQL and to design tables that stay correct.",
  "intro-to-ai": "It explains how machines learn, how language models work and where AI goes wrong.",
  "ai-assisted-development": "It teaches you to plan, build and test software with an AI assistant while you stay in charge.",
  "prompt-engineering-fundamentals": "It teaches you to write clear prompts, then test and refine what comes back.",
  "llms-explained": "It opens up language models: tokens, attention, training and context windows.",
  "retrieval-augmented-generation": "It covers building AI answers that are grounded in your own documents.",
  "model-context-protocol": "It shows how AI applications connect to tools and data, with working servers.",
  "data-visualisation-eda": "It teaches you to clean messy data and turn it into honest charts in Python.",
  "data-engineering-fundamentals": "It teaches you to build pipelines that turn raw events into tables you can trust.",
  "machine-learning-engineering": "It covers training, evaluating and questioning real machine learning models.",
  "cybersecurity-fundamentals": "It is a practical, defensive introduction to risk, passwords, phishing and the web.",
  "digital-forensics-incident-response": "It follows a security incident from the first alert to the final review.",
  "secure-software-development": "It teaches developers to build security in, from design to testing.",
  "applied-cryptography-fundamentals": "It teaches you to choose and use cryptography without the common mistakes.",
  "uiux-fundamentals": "It covers the whole design process, from researching users to testing with them.",
  "uiux-design-systems": "It teaches you to plan, build and look after a design system.",
  "memory-and-retrieval-basics": "It explains how memory works and why practice beats rereading.",
  "writing-measurable-learning-outcomes": "It helps you turn a vague aim into something learners can actually show.",
  "lesson-storyboarding": "It turns learning outcomes into a lesson plan and a storyboard.",
  "designing-practice-activities": "It teaches you to design practice at the right level of difficulty.",
  "scenario-based-learning-design": "It teaches you to write scenarios that let learners practise real decisions.",
  "evaluating-learning-interventions": "It teaches you to find out whether teaching worked, and how sure you can be.",
  "software-architecture-system-design": "It covers designing whole systems and recording decisions others can review.",
};

/** Candidates in order of fit. The first two that pass the checks below are used. */
const PICKS = {
  code: {
    new: ["python-for-beginners", "programming-fundamentals"],
    some: ["javascript-fundamentals", "algorithms-data-structures", "git-and-github"],
    confident: ["object-oriented-design-patterns", "refactoring-legacy-code", "typescript-professional-development"],
  },
  web: {
    new: ["html-css-foundations", "programming-fundamentals"],
    some: ["javascript-fundamentals", "git-and-github", "databases-sql"],
    confident: ["typescript-professional-development", "web-accessibility-performance"],
  },
  ai: {
    new: ["intro-to-ai", "ai-assisted-development"],
    some: ["prompt-engineering-fundamentals", "llms-explained"],
    confident: ["retrieval-augmented-generation", "model-context-protocol"],
  },
  data: {
    new: ["python-for-beginners", "databases-sql"],
    some: ["data-visualisation-eda", "databases-sql"],
    confident: ["data-engineering-fundamentals", "machine-learning-engineering"],
  },
  security: {
    new: ["cybersecurity-fundamentals", "programming-fundamentals"],
    some: ["cybersecurity-fundamentals", "digital-forensics-incident-response"],
    confident: ["secure-software-development", "applied-cryptography-fundamentals"],
  },
  design: {
    new: ["uiux-fundamentals", "html-css-foundations"],
    some: ["uiux-fundamentals", "html-css-foundations"],
    confident: ["uiux-design-systems", "web-accessibility-performance"],
  },
  teach: {
    new: ["memory-and-retrieval-basics", "writing-measurable-learning-outcomes"],
    some: ["designing-practice-activities", "lesson-storyboarding"],
    confident: ["scenario-based-learning-design", "evaluating-learning-interventions"],
  },
  // goal skipped
  any: {
    new: ["python-for-beginners", "intro-to-ai"],
    some: ["git-and-github", "ai-assisted-development"],
    confident: ["software-architecture-system-design", "ai-assisted-development"],
  },
};

/** Answers whose two picks fit equally well, so a shorter course may lead when time is tight. */
export const EQUAL_FIT = new Set(["ai/confident", "teach/some"]);

const joinTitles = (list) => (list.length < 2 ? list.join("") : `${list.slice(0, -1).join(", ")} and ${list.at(-1)}`);
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

/**
 * answers: { goal, experience, time }, each optional. A skipped experience is
 * treated as "new", which is the safe assumption.
 * completed: ids the learner has finished; they are not suggested again.
 * Returns { main, backup }, each { course, reasons: string[], missing: course[] },
 * or null for a slot that cannot be filled.
 */
export function recommendStart(answers = {}, catalog = [], { completed = [] } = {}) {
  const byId = new Map(catalog.map((c) => [c.id, c]));
  const done = new Set(completed);
  const experience = ["new", "some", "confident"].includes(answers.experience) ? answers.experience : "new";
  const goal = Object.hasOwn(PICKS, answers.goal || "") ? answers.goal : "any";
  const weekly = QUESTIONS[2].options.find((o) => o.id === answers.time)?.hours || null;

  const missingFor = (c) => (c.prerequisites || []).filter((id) => !done.has(id));
  const suits = (c) => {
    if (!c || c.status !== "published" || done.has(c.id)) return false;
    const missing = missingFor(c);
    if (!missing.length) return true;
    if (experience === "new") return false; // never send a beginner to a course with a gap before it
    if (experience === "some") return missing.every((id) => byId.get(id)?.level === "beginner");
    return true;
  };

  // The fallbacks only matter if a picked course is unpublished, renamed or already finished.
  const safety = [...RECOMMENDED_ORDER, ...catalog.filter((c) => c.level === "beginner").map((c) => c.id)];
  const ids = [...new Set([...PICKS[goal][experience], ...safety])];
  const picks = ids.map((id) => byId.get(id)).filter(suits).slice(0, 2);

  // The goal decides the main pick. Little time only reorders picks that fit equally well.
  const light = answers.time === "light" && picks.length === 2;
  if (light && EQUAL_FIT.has(`${goal}/${experience}`) && picks[1].hours < picks[0].hours) picks.reverse();
  const shorter = light && picks[0].hours !== picks[1].hours ? picks.reduce((a, b) => (b.hours < a.hours ? b : a)) : null;

  const describe = (c) => {
    if (!c) return null;
    const missing = missingFor(c).map((id) => byId.get(id)).filter(Boolean);
    const reasons = [WHY[c.id] || c.summary];
    if (missing.length) reasons.push(`It builds on ${joinTitles(missing.map((m) => m.title))}. If that is new to you, begin there.`);
    else if (!(c.prerequisites || []).length) reasons.push("You do not need to take another course first.");
    else reasons.push("You have already finished the courses it builds on.");
    if (weekly && c.hours) {
      const lead = c === shorter ? "It is the shorter of the two, at" : "It takes";
      reasons.push(`${lead} about ${c.hours} hours, or roughly ${plural(Math.max(1, Math.ceil(c.hours / weekly)), "week")} at ${weekly} hours a week.`);
    }
    return { course: c, reasons, missing };
  };
  return { main: describe(picks[0]), backup: describe(picks[1]) };
}

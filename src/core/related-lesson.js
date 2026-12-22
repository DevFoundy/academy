/*
 * Which lesson teaches what a question asks about. Questions don't name their
 * lesson, so this compares their words with each lesson's (TF-IDF) and answers
 * only when one lesson is clearly ahead. Tried on the 2,684 knowledge checks,
 * whose lesson is known, a clear lead was right more than 99 times in 100
 * (tests/practice-core.test.mjs repeats the measurement on a sample). Pure.
 */
import { buildIndex, retrieve } from "../labs/ai-concepts.js";

const CLEAR_LEAD = 1.2;

const lessonText = (l) => [l.title, ...(l.objectives || []), l.body, ...(l.takeaways || []), ...(l.keyTerms || []).map((k) => `${k.term} ${k.definition}`)].join(" ");
const questionText = (q) => [q.prompt, q.scenario, q.code, ...(q.options || []), ...(q.items || []), ...(q.accept || []), q.explain].filter(Boolean).join(" ");

/** Returns (question) => lesson | null for a list of lessons. */
export function lessonFinder(lessons) {
  const index = buildIndex(lessons.map((lesson) => ({ lesson, title: lesson.title, text: lessonText(lesson) })));
  return (q) => {
    const [first, second] = retrieve(index, questionText(q), 2);
    if (!first?.score || (second && first.score < second.score * CLEAR_LEAD)) return null;
    return first.doc.lesson;
  };
}

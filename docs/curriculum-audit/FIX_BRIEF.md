# Correction brief

You correct one or more courses from an examiner's review (`<id>.review.json` in the review folder). You are not the examiner. **Treat each finding as a claim, not a fact**: a wrong "fix" to a live course is worse than the fault.

For every finding, critical first:

1. Find the quoted text in `content/courses/<id>.js` and read enough around it to judge it in context.
2. Prove it: run the code, work the calculation, or check the official documentation. Use the web tools for version-sensitive facts.
3. If it holds, correct it in place. If the suggested fix is weak, write a better one. If it does not hold, change nothing and reject it with your reason.
4. Look for the same fault elsewhere in the course (lesson, glossary, takeaways, key terms, exercise, questions, capstone) and correct every copy, so the course doesn't contradict itself.

Also fix what the scores name but the findings don't, when the rationale points to something specific: a thin lesson, an unclear task, implausible distractors, a rubric level that contradicts a requirement.

Rules that protect learners' saved data:

- Never change, remove or reorder any lesson, module or milestone `id`, and never remove a lesson or milestone. Never touch `version`, `status`, `code` or `updated`.
- Don't change the `prompt` of a lesson `check` question: review cards are keyed by it. If a check can't be corrected any other way, change it and say so in your record.
- Edit only `content/courses/<id>.js` for the courses you were given. Don't touch other courses, `src/`, tests or generated files. Don't commit, and don't run `build:catalog`.

Content rules (`docs/CONTENT_SCHEMA.md` has the full set):

- Plain English, `you`, short sentences, no emoji, no filler. Keep the course's voice. Lesson bodies stay between 350 and about 950 words of prose; never pad.
- Don't invent studies, statistics, quotes, URLs or APIs. Use official or well-known sources, over https.
- Options are shuffled for each learner: no "all of the above", no letters or positions in options, feedback or explanations.
- The right answer must not stand out: not the longest option, not the only one giving a reason, not the only one without an absolute word. Wrong options must be plausible mistakes, each with feedback saying why it is wrong.
- `feedback` has one entry per option, in the same order. After changing options or a key, reread options, key, feedback and `explain` together.
- Code shown as runnable must run, and a stated output must be what it prints.
- The file is a JavaScript module: escape backticks and `${` inside template literals.

Check your work. All four must pass for each course:

```bash
node --no-warnings scripts/validate-content.mjs content/courses/<id>.js
node --no-warnings scripts/curriculum/audit.mjs static --course <id>
node --no-warnings scripts/curriculum/audit.mjs examples --course <id>
node --no-warnings scripts/assessment-lint.mjs content/courses/<id>.js
```

An example-exception key contains the code's hash; if you change such a block, report the new key instead of editing the exceptions file.

Write `<id>.fixes.json` in the review folder:

```json
{ "course": "<id>",
  "results": [ { "finding": 0, "status": "fixed | rejected | open", "proof": "how you confirmed or refuted it", "change": "what you changed, or why not" } ],
  "extra": [ "other corrections you made, one line each" ],
  "changedCheckPrompts": [] }
```

`finding` is the index in the review's `findings` array, and every index must appear. Use `open` only for something you could not settle (for example, it needs a human expert), and say what is needed.

# Authoring brief: expansion to 200 courses

Read `docs/CONTENT_SCHEMA.md` first (the full schema). This brief adds the rules for new courses. `PLAN.md` beside it says which course owns which topic.

## File ownership

- One writer per course. Write only `content/courses/<id>.js`, plus scratch files in the folder you were given.
- Never edit `content/roster.js`, `content/drafts.js`, `src/`, `scripts/`, `tests/`, generated pages, or another course. Never run git commands that change state, `npm run build:catalog` or a full `npm run check`. The coordinator does those.
- Course ids, module ids and lesson ids are permanent once published. Choose clear slugs.

## Shape

- `status: "published"`, `version: 1`, `updated: "2026-12"`, no `code` field (catalogue codes must not be invented).
- 5 or 6 modules and 15–22 lessons. Choose the number the subject needs. Never pad.
- Each lesson: 500–900 words of prose plus code; 2–4 objectives; 2–4 takeaways; at least 2 keyTerms; a `## Worked example` section; a `## Common mistakes` section (or "Common misconceptions" / "When not to use it") in most lessons; one exercise; 2–3 check questions.
- Module assessment: 5–7 questions of at least 3 types. Final: 12–15 questions covering every module.
- Across the course: at least 5 question types and at least 4 exercise types. In a programming course, at least 6 runnable `code` exercises where the language runs in the browser (JavaScript, Python standard library, SQL on SQLite, HTML).
- Capstone: at least 6 testable requirements, 4–6 milestones with observable checks, 4 test cases, a rubric with at least 4 criteria, and stretch goals. `estimatedMinutes` 300–900.
- At least 12 glossary terms, and 5 or more resources from official documentation or standards bodies.
- Aim for 180–260 KB of source. Longer is not better.

## Teaching

- Open with a concrete problem, then the idea, then a worked example the learner follows line by line, then trade-offs. Explain why, not only how.
- Each lesson must teach something the others do not. Vary the examples and scenarios: a learner should not meet the same toy domain in every lesson.
- Plain English, short sentences, "you", no emoji, no "In this lesson we will". Define jargon at first use.
- Do not re-teach a topic another course owns. Say one sentence and link: `[title](#/course/<id>)`. Link only to ids listed in `PLAN.md` or already in `content/courses/`.

## Accuracy

- Never invent an API, flag, version, statistic, study, quotation, date or URL. If you cannot confirm it, leave it out or check the official documentation.
- State the version you tested or read about when behaviour depends on it. Prefer durable concepts over details that change monthly (prices, model names, menu positions).
- Fetch every resource URL once. Remove any that fails, unless the site is known to block automated requests.

## Code must be real

- A fenced program directly followed by an ` ```output ` fence is executed by the gate, and its output must match exactly. Use this for most examples. Supported here: python, javascript, typescript, bash, sql (SQLite), c, cpp, swift.
- A program must be complete and standalone. Python: standard library only, valid on 3.12. Output must be deterministic (seed random generators, sort sets, no timings or addresses).
- A snippet that cannot run alone (configuration, a partial file, a framework component, a language not installed here) goes in a normal fence with **no** `output` fence. Never show made-up output for it. Test it another way when you can, and list what you could not run in your report.
- Exercises: `code` exercises run in the browser for JavaScript, Python, SQL and HTML only. For anything else, give a local task as a `reflect` exercise titled "On your computer: …", say which software it needs, and give the expected result in `guidance`. Never imply it runs in the page.
- A course needing external software has a setup lesson, or a setup section in lesson 1, for macOS, Windows and Linux, including how to check that it worked.
- The starter of a code exercise must fail at least one test. Tests must check behaviour, including an edge case, so that a hard-coded answer fails.

## Running code: the sandbox rule (no exceptions)

Lesson code includes deliberately dangerous examples. On 2026-12-23 an agent ran shell lessons in bulk without protection, and one of them deleted applications from the owner's Mac.

- Run **every** lesson, exercise or question program through `scripts/sandbox-run.sh <temporary folder> <command>`, or through the gate, which does so. It allows writes only in that folder and no internet.
- Never extract and run code blocks in bulk by any other route. Never run a block you have not read.
- Never execute a command that deletes, formats, changes permissions recursively or stops processes, even in the sandbox. Check those by reading.
- In lessons, a dangerous command goes in a `text` fence with every line commented out, so that a learner cannot paste and run it.
- If something goes wrong on the machine, stop at once and say so first.

## Questions

Options are shuffled on screen. Wording and length give answers away, and the gate measures it:

- Write options of similar length. The correct one must not be the longest in more than 40% of questions, and must not settle into any one length rank (each rank 10–40%). Making it "second longest" everywhere fails too.
- Do not put a reason ("because", "so that", "to avoid", "which means") only in wrong options or only in the right one.
- Multi-select: 4–6 options, usually 2 or 3 correct. At most 40% may have exactly one wrong option. The wrong ones must not be exactly the longest or exactly the shortest.
- Every option of `single`, `scenario` and `multi` gets its own `feedback` string saying why. Never name an option by letter or position. Never use "all/none of the above".
- Wrong options are mistakes real learners make. Test understanding with scenarios, code reading and debugging, not recall.
- `fill` and `code` answers must accept every reasonable correct answer. `debug` has exactly one faulty line.
- Titles, summaries, key terms and glossary entries are plain text: no Markdown in them. Do not put inline code inside bold.

## Subject rules

- **Professional Development** (`school: "professional"`): general educational guidance only. Never claim or imply that DevFoundy Academy is accredited, that its founder holds professional qualifications, or that a course leads to a job. Law and money topics say that rules differ by country and that a qualified professional should be consulted. The site adds the founder disclaimer itself; do not write one.
- **Security**: defensive only. Prevention, detection, remediation. Fictional organisations, `example.com`, documentation IP ranges, labs the learner owns. No working attack tooling, and no step-by-step exploitation of real systems.
- **AI**: separate what a model does from what people claim. No invented benchmark numbers.

## Definition of done

```bash
export PATH=<scratch>/bin:$PATH        # python3 = 3.12
node scripts/course-gate.mjs content/courses/<id>.js            # must print ✓ with zero errors
node scripts/course-gate.mjs content/courses/<id>.js --items    # option lengths, for fixing length cues
```

Then re-read the whole file once as a learner and fix what is unclear, repeated or wrong.

## Independent review

A different agent reviews each course before it is committed. The reviewer:

1. Extracts the questions without answers, explanations or feedback, answers them all, then compares with the key. Every disagreement is resolved from the lesson or an official source.
2. Runs `code` questions with each accepted answer, and `debug` questions with the fix applied, where the language runs here.
3. Reads every lesson for factual errors, invented facts, repetition, filler and topics owned by another course.
4. Checks that prerequisites are enough and that each course objective is taught, practised and assessed.
5. Fixes what it finds, re-runs the gate, and records the result.

Both roles are AI. Reports must say so and must never describe this as human or expert review.

export default {
  id: "learning-event-data-models",
  code: "DFA-0784",
  track: "Educational Technology",
  version: 1,
  status: "published",
  title: "Learning Event Data Models",
  subtitle: "Design, validate, store and analyse learning events",
  summary: "Design append-only learning events, describe them with JSON Schema, map them to xAPI and Caliper, store them in SQL and derive honest metrics such as attempts, best score and completion.",
  description: `Every quiz attempt, completed lesson and submitted assignment on a learning platform is a fact that happened at a particular moment. Platforms that record those facts as immutable events, and derive progress, scores and completion from them, can answer new questions later, explain every number in a gradebook and recover from bugs. Platforms that only overwrite a "current state" row lose that history for good.

This course teaches you to design learning events properly: what an event contains, how fine-grained it should be and, just as important, what you should never collect. You will write JSON Schemas for your events and build a small validator, then study the two main interoperability standards, ADL's Experience API (xAPI) and 1EdTech's Caliper Analytics, and write JavaScript that converts your own events into xAPI statements.

The later modules move into storage and analysis. You will build an append-only events table in SQL, make ingestion idempotent, deal with late events and time zones, and derive metrics in both JavaScript and SQL, including why "time on task" is so often misleading. The course closes with data quality, schema evolution, data dictionaries and retention. Every example uses synthetic learners such as learner-0042. The capstone has you design a complete event model for a fictional course platform.`,
  school: "education",
  level: "intermediate",
  audience: "Developers, learning technologists and data-minded educators who build or integrate learning platforms and need trustworthy learning data.",
  updated: "2026-12",
  tags: [
    "learning analytics",
    "event sourcing",
    "xapi",
    "caliper",
    "json schema",
    "lrs",
    "cmi5",
    "sql",
    "data modelling",
    "data minimisation",
    "data quality",
    "edtech",
  ],
  skills: [
    "Model learning activity as append-only events and derive state from them",
    "Write JSON Schemas for learning events and validate events at ingestion",
    "Build and check xAPI statements and compare xAPI with Caliper Analytics",
    "Convert internal learning events to xAPI in JavaScript with tests",
    "Store events in SQL with idempotent, deduplicated ingestion",
    "Derive attempts, best score, completion and active days in JavaScript and SQL",
    "Document, govern and minimise learning data with a data dictionary and retention rules",
  ],
  objectives: [
    "Explain why learning platforms record immutable events and derive progress, scores and completion from them",
    "Design learning events with actor, action, object, result, context, timestamps and ids, justifying their granularity and what is deliberately not collected",
    "Write JSON Schemas for event types and implement a validator for a defined subset of JSON Schema in JavaScript",
    "Construct valid xAPI statements, including actor identifiers, verbs, activities, results, context and voiding, and compare them with Caliper events",
    "Implement an append-only SQL event store with idempotent inserts, JSON payloads and indexes, and handle late, duplicate and out-of-order events",
    "Calculate attempts, best score, completion and active days in JavaScript and SQL, and evaluate the limits of time-on-task measures",
    "Audit an event pipeline for data quality, backwards compatibility, documentation and retention",
  ],
  prerequisites: {
    courses: ["learning-platform-basics"],
    knowledge: [
      "JavaScript functions, arrays and objects, as covered in JavaScript Fundamentals",
      "Basic SQL SELECT queries with WHERE and GROUP BY, as covered in Databases and SQL",
      "No prior knowledge of common table expressions (WITH) or window functions such as ROW_NUMBER: this course introduces them in lesson 6.2",
    ],
  },
  resources: [
    {
      title: "xAPI Specification, Part Two: Data (ADL, GitHub)",
      url: "https://github.com/adlnet/xAPI-Spec/blob/master/xAPI-Data.md",
      note: "Statement structure, actors, verbs, activities, results, context, voiding and data types",
    },
    {
      title: "xAPI Specification, Part Three: Communication (ADL, GitHub)",
      url: "https://github.com/adlnet/xAPI-Spec/blob/master/xAPI-Communication.md",
      note: "The LRS resources, including the Statement Resource and voided statements",
    },
    {
      title: "cmi5 specification (AICC, GitHub)",
      url: "https://github.com/AICC/CMI-5_Spec_Current",
      note: "The xAPI profile for launching and tracking content from an LMS",
    },
    {
      title: "Caliper Analytics 1.2 specification (1EdTech)",
      url: "https://www.imsglobal.org/spec/caliper/v1p2",
      note: "Caliper's information model, profiles, events, entities and Sensor API",
    },
    {
      title: "Caliper Analytics overview (1EdTech)",
      url: "https://www.1edtech.org/standards/caliper",
      note: "1EdTech's summary of the Caliper standard",
    },
    {
      title: "Understanding JSON Schema",
      url: "https://json-schema.org/understanding-json-schema/reference",
      note: "Readable reference for JSON Schema keywords",
    },
    {
      title: "JSON functions and operators (SQLite)",
      url: "https://www.sqlite.org/json1.html",
      note: "json_extract and related functions used in the SQL exercises",
    },
    {
      title: "Event Sourcing (Martin Fowler)",
      url: "https://martinfowler.com/eaaDev/EventSourcing.html",
      note: "A classic description of storing changes as a sequence of events",
    },
    {
      title: "GDPR Article 5: principles relating to processing of personal data",
      url: "https://gdpr-info.eu/art-5-gdpr/",
      note: "Purpose limitation, data minimisation and storage limitation",
    },
  ],
  glossary: [
    {
      term: "Event",
      definition: "An immutable record of something that happened at a point in time, such as a learner submitting a quiz.",
    },
    {
      term: "State",
      definition: "The current value of something, such as a learner's progress percentage, derived from the events so far.",
    },
    {
      term: "Append-only log",
      definition: "A store where records are only ever added, never updated or deleted in place.",
    },
    {
      term: "Event sourcing",
      definition: "A design in which the sequence of events is the source of truth and current state is rebuilt by replaying them.",
    },
    {
      term: "Projection",
      definition: "A read model, such as a progress table, built by applying events in order. It can be thrown away and rebuilt.",
    },
    {
      term: "Compensating event",
      definition: "A new event that corrects or cancels the effect of an earlier one, instead of editing it.",
    },
    {
      term: "Granularity",
      definition: "How much activity a single event describes, from a single click to a whole course.",
    },
    {
      term: "Data minimisation",
      definition: "Collecting only the personal data that is adequate, relevant and necessary for a stated purpose.",
    },
    {
      term: "Pseudonymous identifier",
      definition: "An opaque id such as learner-0042 that links records about a person without revealing who they are.",
    },
    {
      term: "JSON Schema",
      definition: "A vocabulary for describing and validating the structure of JSON documents.",
    },
    {
      term: "Dead-letter queue",
      definition: "A separate store for events that failed validation, kept with the reason so they can be inspected and replayed.",
    },
    {
      term: "Backwards compatibility",
      definition: "A schema change is backwards compatible when every event valid under the old schema is still valid under the new one.",
    },
    {
      term: "xAPI statement",
      definition: "The Experience API's JSON record of a learning experience, built from an actor, a verb and an object, plus optional result and context.",
    },
    {
      term: "Inverse Functional Identifier (IFI)",
      definition: "In xAPI, the single property (mbox, mbox_sha1sum, openid or account) that uniquely identifies an Agent.",
    },
    {
      term: "Learning Record Store (LRS)",
      definition: "A server that receives, stores and returns xAPI statements through the xAPI resources.",
    },
    {
      term: "Voiding",
      definition: "Marking an xAPI statement as invalid by sending a new statement with the reserved voided verb that references it.",
    },
    {
      term: "cmi5",
      definition: "An xAPI profile that defines how an LMS launches content and which statements that content must send.",
    },
    {
      term: "Caliper Analytics",
      definition: "1EdTech's learning analytics standard, which describes events with controlled vocabularies of event types, actions and entities grouped into profiles.",
    },
    {
      term: "Idempotent",
      definition: "An operation that has the same effect whether it runs once or several times, such as inserting an event by its unique id.",
    },
    {
      term: "Late event",
      definition: "An event that reaches the server well after it happened, for example from a device that was offline.",
    },
    {
      term: "Data dictionary",
      definition: "Documentation that defines every field: its meaning, type, allowed values, source, owner and retention.",
    },
    {
      term: "Retention period",
      definition: "How long a type of data is kept before it is deleted or aggregated, set according to its purpose.",
    },
  ],
  modules: [
    {
      id: "events-and-state",
      title: "Events and state",
      summary: "Why learning platforms record immutable events and derive progress, scores and completion from them.",
      lessons: [
        {
          id: "facts-versus-state",
          title: "Facts versus state",
          objectives: [
            "Distinguish an event (a fact that happened) from state (a value derived from facts)",
            "Explain what a platform loses when it only stores current state",
            "Derive simple progress state from a list of events in JavaScript",
          ],
          body: `A learning platform has to answer questions such as "how far through the course is learner-0042?" and "what is their best quiz score?". There are two broad ways to keep the data that answers them.

The first is to store **state**: one row per learner and course holding the current percentage, the latest score and the date of the last visit. Every time something happens, the row is updated in place. The second is to store **events**: an ever-growing list of facts such as "learner-0042 completed lesson 2 at 09:15 UTC on 2 March" or "learner-0042 submitted quiz 1 and scored 6 out of 10". The current state is then *calculated* from those facts whenever you need it.

## What a state row forgets

Suppose learner-0042 scores 6 out of 10 on a quiz on Monday and 9 out of 10 on Thursday. A state table that stores \`last_score\` now holds 9. That looks fine until someone asks a question you did not plan for:

- How many attempts did learners need before they passed?
- Did the score improve after the extra worked example was added to lesson 3?
- A learner disputes their grade and says the first attempt was marked wrongly. What did the system actually record on Monday?

None of these can be answered from the row, because the update destroyed the earlier value. A state-only design commits you to the questions you thought of on day one. An event design keeps the raw facts, so a new question is a new calculation over old data.

There are quieter problems too. When two requests update the same row at the same time, one update can silently overwrite the other. A bug that writes the wrong percentage corrupts the only copy of the truth. With events, a bug in the *calculation* can be fixed and the state recalculated, because the facts underneath were never touched.

## Events are facts in the past tense

A good event describes something that has already happened, which is why event names are usually past tense: \`lesson_completed\`, \`quiz_submitted\`, \`assignment_graded\`. Because the event is a historical fact, it is never edited. If it was wrong, you add another event that corrects it. You will meet that idea, the compensating event, in the next lesson.

:::example Deriving state from events
Here are four events for one synthetic learner, and a function that folds them into the state a dashboard needs.

\`\`\`javascript
const events = [
  { type: "lesson_completed", learnerId: "learner-0042", lessonId: "l1", occurredAt: "2026-03-02T09:15:00Z" },
  { type: "quiz_submitted", learnerId: "learner-0042", quizId: "q1", score: 6, maxScore: 10, occurredAt: "2026-03-02T09:40:00Z" },
  { type: "quiz_submitted", learnerId: "learner-0042", quizId: "q1", score: 9, maxScore: 10, occurredAt: "2026-03-05T18:05:00Z" },
  { type: "lesson_completed", learnerId: "learner-0042", lessonId: "l2", occurredAt: "2026-03-05T17:30:00Z" },
];

function deriveState(events) {
  const state = { completed: new Set(), attempts: 0, bestScore: 0 };
  for (const e of events) {
    if (e.type === "lesson_completed") state.completed.add(e.lessonId);
    if (e.type === "quiz_submitted") {
      state.attempts += 1;
      state.bestScore = Math.max(state.bestScore, e.score / e.maxScore);
    }
  }
  return state;
}

const s = deriveState(events);
console.log(s.completed.size, s.attempts, s.bestScore); // 2 2 0.9
\`\`\`

The state (two lessons, two attempts, best 0.9) is a *view* of the facts. Tomorrow you could write a different function, such as "score on the first attempt", and run it over the same events.
:::

Notice that the events in the example are not in time order: the second quiz attempt is listed before the lesson completed earlier that day. Events often arrive out of order, so any calculation that depends on time must compare timestamps rather than trust array position.

## Where you meet this in practice

Learning Record Stores, which you will study in the xAPI module, are built on this idea: they store immutable statements and leave reporting to other systems. Many gradebooks keep an audit history of every grade change for the same reason, because a grade without its history is hard to defend.

:::warning Common mistake
"If we store events, we never store state." In practice you do store state, as fast read tables or caches, because recalculating everything on every page load would be slow. The difference is which copy is the source of truth. The events are authoritative. The state tables are derived and can be thrown away and rebuilt.
:::

A second mistake is to confuse events with debug logs. A log line such as "rendered quiz component in 40 ms" helps engineers, but it is not a learning fact. Learning events describe meaningful actions in the learner's experience, and they are designed with the same care as any other data model.

## The costs

Events are not free. The log grows forever unless you have a retention policy, queries over raw events are more complex than reading one row, and you need code to build and maintain the derived tables. For learning data, where history, auditability and new research questions matter, those costs are usually worth paying.`,
          keyTerms: [
            {
              term: "Event",
              definition: "An immutable record of something that happened, named in the past tense.",
            },
            {
              term: "State",
              definition: "A current value, such as progress or best score, calculated from events.",
            },
            {
              term: "Source of truth",
              definition: "The copy of the data that is authoritative when two copies disagree.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Derive course progress from events",
            prompt: `Write \`progress(events, lessonIds)\` for one learner's events. It returns an object with:

- \`completedCount\`: the number of *distinct* lessons in \`lessonIds\` that have a \`lesson_completed\` event (a lesson completed twice counts once, and lessons not in \`lessonIds\` are ignored)
- \`percent\`: \`completedCount\` as a whole-number percentage of \`lessonIds.length\` (use \`Math.round\`)
- \`lastActivity\`: the \`occurredAt\` string of the most recent event of any type, or \`null\` when there are no events

Events may arrive out of order, so compare times with \`Date.parse\` rather than trusting array position. The starter counts every completion event and takes the last array element, which gives wrong answers. Run it to see which tests fail.`,
            starter: `function progress(events, lessonIds) {
  let completedCount = 0;
  for (const e of events) {
    if (e.type === "lesson_completed") completedCount += 1;
  }
  const percent = Math.round((completedCount / lessonIds.length) * 100);
  const lastActivity = events.length ? events[events.length - 1].occurredAt : null;
  return { completedCount, percent, lastActivity };
}
`,
            solution: `function progress(events, lessonIds) {
  const completed = new Set();
  let lastActivity = null;
  for (const e of events) {
    if (e.type === "lesson_completed" && lessonIds.includes(e.lessonId)) completed.add(e.lessonId);
    if (lastActivity === null || Date.parse(e.occurredAt) > Date.parse(lastActivity)) lastActivity = e.occurredAt;
  }
  const completedCount = completed.size;
  const percent = lessonIds.length ? Math.round((completedCount / lessonIds.length) * 100) : 0;
  return { completedCount, percent, lastActivity };
}
`,
            tests: [
              {
                name: "a lesson completed twice counts once",
                check: "progress([{type:'lesson_completed',lessonId:'l1',occurredAt:'2026-03-01T10:00:00Z'},{type:'lesson_completed',lessonId:'l1',occurredAt:'2026-03-02T10:00:00Z'},{type:'lesson_completed',lessonId:'l2',occurredAt:'2026-03-03T10:00:00Z'}], ['l1','l2','l3','l4']).completedCount === 2",
              },
              {
                name: "percent is rounded and ignores lessons outside the course",
                check: "progress([{type:'lesson_completed',lessonId:'l1',occurredAt:'2026-03-01T10:00:00Z'},{type:'lesson_completed',lessonId:'bonus',occurredAt:'2026-03-01T11:00:00Z'}], ['l1','l2','l3']).percent === 33",
              },
              {
                name: "lastActivity is the latest time, not the last array item",
                check: "progress([{type:'quiz_submitted',occurredAt:'2026-03-05T18:05:00Z'},{type:'lesson_completed',lessonId:'l2',occurredAt:'2026-03-05T17:30:00Z'}], ['l1','l2']).lastActivity === '2026-03-05T18:05:00Z'",
              },
              {
                name: "no events gives zero progress and null activity",
                check: "(() => { const p = progress([], ['l1','l2']); return p.completedCount === 0 && p.percent === 0 && p.lastActivity === null; })()",
              },
            ],
            hints: [
              "A Set keeps each lesson id once, however many completion events you see.",
              "Check lessonIds.includes(e.lessonId) before adding to the set.",
              "Keep the latest occurredAt seen so far and replace it when Date.parse(e.occurredAt) is larger.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A platform stores one row per learner and quiz with a `last_score` column. Learner learner-0042 disputes a grade, saying their first attempt last Monday was marked 4/10 instead of 8/10. They have since retaken the quiz and scored 7/10.",
              prompt: "What can the platform show about Monday's attempt?",
              options: [
                "Nothing reliable: the update overwrote the 4 with the 7",
                "Monday's score, by subtracting the improvement since Monday from the current last_score value",
                "Monday's score, because the database's transaction log keeps old row values the app can query",
                "The full attempt history, because a last_score column implies that earlier scores were kept",
              ],
              answer: 0,
              feedback: [
                "Correct. Updating in place destroyed the earlier value. Only an event or audit record would preserve it.",
                "There is no recorded improvement to subtract; the earlier value simply no longer exists.",
                "An ordinary UPDATE overwrites the value. Database logs exist for crash recovery and replication, are recycled, and are not an attempt history the platform can query.",
                "A single column holds a single value. It says nothing about how many attempts came before or where they went.",
              ],
              explain: "State-only designs lose history. Recording each submission as an immutable event keeps the evidence needed to answer disputes and new questions.",
            },
            {
              type: "single",
              prompt: "Which of these is best described as derived state rather than an event?",
              options: [
                "Learner-0042 completed lesson 2 at 17:30 UTC",
                "Learner-0042's course completion percentage",
                "Learner-0042 submitted quiz 1 at 09:40 UTC",
                "An instructor graded assignment 3 for learner-0042",
              ],
              answer: 1,
              feedback: [
                "This is a fact with a timestamp, so it is an event.",
                "Correct: the percentage is calculated from completion events and changes as new ones arrive.",
                "This is a fact that happened at a point in time, so it is an event.",
                "Grading is an action that happened, so it is an event.",
              ],
              explain: "Events are facts at a point in time. A percentage is a value calculated from those facts.",
            },
          ],
          takeaways: [
            "Events are immutable facts named in the past tense; state is calculated from them.",
            "Updating state in place destroys history and limits you to the questions you planned for.",
            "Derived tables are still useful for speed, but the events are the source of truth.",
            "Events can arrive out of order, so time-based calculations must compare timestamps.",
          ],
        },
        {
          id: "event-sourcing-in-practice",
          title: "Event sourcing in practice",
          objectives: [
            "Describe event stores, projections, replay and snapshots at a practical level",
            "Correct a past event with a compensating event instead of editing it",
            "Decide which parts of a learning platform benefit from event sourcing",
          ],
          body: `**Event sourcing** is the design in which the sequence of events is the source of truth, and every other representation of the data is rebuilt from it. Martin Fowler's description captures the core idea: you store every change to the application's state as an event, so you can reconstruct past states and replay history. You do not need a special framework to use it. For a learning platform, a practical version has four parts.

## The four parts

1. **An event store.** An append-only table or log. New events are added at the end. Nothing is updated or deleted in normal operation.
2. **Projections.** Read models built by feeding events, in order, through a function. "Best score per quiz", "lessons completed per learner" and "submissions awaiting grading" are three projections over the same events.
3. **Replay.** When a projection's logic changes, for example because "completion" now also requires passing the final quiz, you rebuild the projection by replaying all events through the new function. Build the new projection alongside the old one, switch readers to it when the replay has finished, and then archive the old one, so dashboards keep working during the rebuild.
4. **Snapshots.** Replaying years of events can be slow, so you can store the projected state at a known position (say, after event 2,000,000) and replay only the events after it.

A projection is a reducer: a function that takes the current state and one event and returns the next state.

\`\`\`javascript
function applyEvent(state, event) {
  switch (event.type) {
    case "quiz_submitted":
      state.attempts[event.attemptId] = { quizId: event.quizId, score: event.score, maxScore: event.maxScore };
      return state;
    case "attempt_regraded":
      if (state.attempts[event.attemptId]) state.attempts[event.attemptId].score = event.score;
      return state;
    case "attempt_voided":
      delete state.attempts[event.attemptId];
      return state;
    default:
      return state; // ignore event types this projection does not care about
  }
}

const sorted = [...events].sort((a, b) => a.seq - b.seq);
const state = sorted.reduce(applyEvent, { attempts: {} });
\`\`\`

The \`default\` branch matters. A projection should ignore event types it does not understand, so that adding a new kind of event elsewhere never breaks existing read models.

## Correcting history without editing it

Mistakes happen. An auto-marker had the wrong answer key, or a test account's attempts were mixed into real data. In an event-sourced design you never edit the original \`quiz_submitted\` event. You append a **compensating event**:

- \`attempt_regraded\` with the new score, when the answer key is fixed
- \`attempt_voided\` when an attempt should not count at all

The projection applies these in order, so the best score updates automatically, and the log still shows exactly what happened and when it was corrected. This is the same idea as xAPI voiding, which you will meet in module 4: a statement is never deleted, it is cancelled by a later statement that refers to it.

:::example Why order matters
Learner-0042's attempt a1 is submitted with 6/10 (sequence 10), regraded to 8/10 (sequence 14) and then regraded again to 7/10 after a second review (sequence 19). If your code applies the events in array order and the array happens to hold 19 before 14, the projection ends at 8 instead of 7. Each event therefore carries a **sequence number** (or a reliable timestamp plus a tie-breaker), and projections sort by it before applying.
:::

## Commands and events

It helps to separate the *request* from the *fact*. A **command** such as "submit quiz 1" can be refused: the deadline passed, or the learner has used all their attempts. Only when the platform accepts it does it record an **event**, \`quiz_submitted\`. Events are past tense because they are no longer up for debate. If you find yourself storing events that were later rejected, you are storing commands, and every projection will need extra rules to filter them out.

:::warning Common mistake
"If we use event sourcing, everything must be event-sourced." Course titles, user interface settings and the list of departments change rarely and nobody asks for their history. Ordinary tables are fine for them. Use events where the history itself is valuable: learner activity, assessment results, grade changes and enrolments.
:::

## Real-world application

A common pattern on learning platforms is a hybrid. The catalogue, accounts and configuration live in ordinary relational tables. Learning activity flows into an append-only event store, often alongside an LRS. Dashboards read from projections that are rebuilt nightly, or updated incrementally as events arrive. When an analyst finds a better definition of "active learner", the team writes a new projection and replays the history, and the new metric is available for every past term, not just from today onwards.

## Trade-offs to plan for

Replays must be deterministic: the same events must always produce the same state, so projection code should not read the current time or call external services. Projections are *eventually consistent*: a dashboard may lag a few seconds or minutes behind the newest event. And because events are kept, you must plan retention and deletion from the start, which module 7 covers.`,
          keyTerms: [
            {
              term: "Event store",
              definition: "An append-only store that holds events as the source of truth.",
            },
            {
              term: "Projection",
              definition: "A read model built by applying events in order through a reducer function.",
            },
            {
              term: "Compensating event",
              definition: "A later event, such as attempt_voided, that corrects an earlier one without editing it.",
            },
            {
              term: "Snapshot",
              definition: "Saved projection state at a known position in the log, used to speed up replays.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Project best scores with corrections",
            prompt: `Write \`bestScores(events)\`. It returns an object mapping each \`quizId\` to the learner's best score as a whole-number percentage (\`Math.round(score / maxScore * 100)\`).

Event types:

- \`quiz_submitted\`: \`{ seq, type, attemptId, quizId, score, maxScore }\`
- \`attempt_regraded\`: \`{ seq, type, attemptId, score }\` replaces that attempt's score
- \`attempt_voided\`: \`{ seq, type, attemptId }\` removes that attempt from consideration

Apply events in ascending \`seq\` order, not array order. A quiz whose attempts are all voided must not appear in the result. The starter ignores corrections.`,
            starter: `function bestScores(events) {
  const best = {};
  for (const e of events) {
    if (e.type !== "quiz_submitted") continue;
    const pct = Math.round((e.score / e.maxScore) * 100);
    if (!(e.quizId in best) || pct > best[e.quizId]) best[e.quizId] = pct;
  }
  return best;
}
`,
            solution: `function bestScores(events) {
  const attempts = {};
  const sorted = [...events].sort((a, b) => a.seq - b.seq);
  for (const e of sorted) {
    if (e.type === "quiz_submitted") {
      attempts[e.attemptId] = { quizId: e.quizId, score: e.score, maxScore: e.maxScore };
    } else if (e.type === "attempt_regraded" && attempts[e.attemptId]) {
      attempts[e.attemptId].score = e.score;
    } else if (e.type === "attempt_voided") {
      delete attempts[e.attemptId];
    }
  }
  const best = {};
  for (const a of Object.values(attempts)) {
    const pct = Math.round((a.score / a.maxScore) * 100);
    if (!(a.quizId in best) || pct > best[a.quizId]) best[a.quizId] = pct;
  }
  return best;
}
`,
            tests: [
              {
                name: "keeps the best of two attempts",
                check: "bestScores([{seq:1,type:'quiz_submitted',attemptId:'a1',quizId:'q1',score:6,maxScore:10},{seq:2,type:'quiz_submitted',attemptId:'a2',quizId:'q1',score:9,maxScore:10}]).q1 === 90",
              },
              {
                name: "a voided attempt no longer counts",
                check: "bestScores([{seq:1,type:'quiz_submitted',attemptId:'a1',quizId:'q1',score:6,maxScore:10},{seq:2,type:'quiz_submitted',attemptId:'a2',quizId:'q1',score:9,maxScore:10},{seq:3,type:'attempt_voided',attemptId:'a2'}]).q1 === 60",
              },
              {
                name: "regrades are applied in seq order, not array order",
                check: "bestScores([{seq:19,type:'attempt_regraded',attemptId:'a1',score:7},{seq:10,type:'quiz_submitted',attemptId:'a1',quizId:'q1',score:6,maxScore:10},{seq:14,type:'attempt_regraded',attemptId:'a1',score:8}]).q1 === 70",
              },
              {
                name: "a quiz with every attempt voided is omitted",
                check: "(() => { const r = bestScores([{seq:1,type:'quiz_submitted',attemptId:'a1',quizId:'q2',score:5,maxScore:5},{seq:2,type:'attempt_voided',attemptId:'a1'}]); return !('q2' in r); })()",
              },
            ],
            hints: [
              "Sort a copy first: [...events].sort((a, b) => a.seq - b.seq).",
              "Keep the attempts in an object keyed by attemptId, so regrades and voids can find them.",
              "Only after all events are applied, loop over the remaining attempts to find the best per quiz.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "An auto-marker used a wrong answer key for a week. What is the event-sourced way to fix learners' scores?",
              options: [
                "UPDATE the score inside each affected quiz_submitted event",
                "Edit the best-score projection by hand and leave the events alone",
                "Append attempt_regraded events with corrected scores, then rebuild or update projections",
                "Delete the affected events and ask learners to resubmit, so the log only holds correctly marked attempts",
              ],
              answer: 2,
              feedback: [
                "Editing events breaks the rule that events are immutable and destroys the evidence of the original marking.",
                "A hand-edited projection would be overwritten the next time it is rebuilt from the events.",
                "Correct: compensating events fix the effect while keeping an honest record of what happened.",
                "Deleting events loses history, including the evidence of the faulty marking, and punishes learners for the platform's mistake.",
              ],
              explain: "Corrections are new facts. Appending them keeps the log truthful, and projections pick them up when they are applied or replayed.",
            },
            {
              type: "multi",
              prompt: "Which statements about projections are true? Select all that apply.",
              options: [
                "Projection code should avoid reading the current clock, so replays are deterministic",
                "Projection code should ignore event types it does not recognise",
                "A projection can be deleted and rebuilt by replaying events",
                "A projection is the source of truth when it disagrees with the events",
                "When a metric's definition changes, the existing projection should be edited in place",
              ],
              answers: [0, 1, 2],
              feedback: [
                "True: if the result depends on when the replay runs, two replays can disagree.",
                "True: this lets new event types be added without breaking existing read models.",
                "True: that is what makes changing a metric's definition safe.",
                "False: the events are authoritative; a disagreeing projection has a bug or is out of date.",
                "False: change the projection code and rebuild it from the events, so every past value is recalculated under the new definition.",
              ],
              explain: "Projections are disposable, deterministic views of the event log. The log stays authoritative.",
            },
          ],
          takeaways: [
            "Event sourcing keeps an append-only event store and builds projections by replaying events through a reducer.",
            "Corrections are compensating events such as attempt_regraded or attempt_voided, never edits.",
            "Apply events in sequence order and make projections deterministic.",
            "Use events where history matters; ordinary tables are fine for rarely changing configuration.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which design lets a platform answer a question that nobody thought of when it was built, such as \"how many attempts did learners need before passing?\"",
            options: [
              "Storing the latest score per learner and quiz, updated on each attempt",
              "Storing the highest score per learner and quiz, updated on each attempt",
              "Storing a pass or fail flag per learner, set when they first pass",
              "Storing every quiz submission as an immutable event",
            ],
            answer: 3,
            feedback: [
              "The latest score hides earlier attempts.",
              "The highest score hides how many tries it took.",
              "A flag hides both scores and attempts.",
              "Correct: with every submission kept, the attempt count before the first pass is a new calculation over old data.",
            ],
            explain: "Only the event history preserves the information. Each state column answers one predetermined question.",
          },
          {
            type: "order",
            prompt: "Put the steps for changing a metric's definition in an event-sourced platform in order.",
            items: [
              "Write the new projection function",
              "Test it against a sample of recorded events",
              "Replay all events through the tested function into a new projection table",
              "Point dashboards at the new table once the replay has finished",
              "Archive the old projection table, now that nothing reads it",
            ],
            explain: "You write and test the new logic first, then build the new projection alongside the old one from the full history, switch readers over, and only then archive the old table, so dashboards are never left without a projection. The events themselves never change.",
          },
          {
            type: "fill",
            prompt: "In an event store, records are only ever added, never edited or deleted in normal operation. This is called an append-____ log.",
            accept: ["only"],
            explain: "An append-only log only grows. Corrections are new events appended at the end.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This function is meant to correct an attempt's score in an event-sourced system, but it breaks a core rule. Click the faulty line.",
            code: `function regrade(log, attemptId, newScore) {
  const original = log.find((e) => e.attemptId === attemptId);
  if (!original) throw new Error("unknown attempt");
  original.score = newScore;
  return log;
}`,
            answerLine: 4,
            fix: "  log.push({ type: \"attempt_regraded\", attemptId, score: newScore, seq: log.length + 1 });",
            explain: "Line 4 edits a stored event in place, destroying the original fact. The fix appends a compensating attempt_regraded event instead, so the history shows both the original score and the correction.",
          },
          {
            type: "scenario",
            scenario: "A team proposes storing a `quiz_submit_requested` event every time a learner clicks Submit, including clicks after the deadline that the platform refuses.",
            prompt: "What is the main problem with this design?",
            options: [
              "It records requests, including refused ones, as if they were accepted facts",
              "Commands should be stored, but only accepted ones should get timestamps",
              "Refused submissions should overwrite the last accepted score so the record shows the latest click",
              "Only the name is wrong: it should be past tense, quiz_submitted",
            ],
            answer: 0,
            feedback: [
              "Correct: an event should record what was accepted and happened. Refused requests are commands, which can be logged separately if needed; otherwise every projection needs extra rules to filter them out.",
              "Every stored record needs a timestamp. The problem is storing refused requests as if they were facts at all.",
              "Overwriting scores is the state-row mistake from lesson 1, and a refused click is not a score.",
              "Renaming does not help: a refused click would then be recorded as a submission that never happened.",
            ],
            explain: "Separate commands (requests that may be refused) from events (accepted facts). Mixing them pollutes every derived metric.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why a learning platform that uses events still keeps derived state tables, and which copy wins when they disagree.",
            modelAnswer: "Recalculating progress from every event on each page load would be slow, so platforms keep projections such as progress or best-score tables for fast reads. The events are the source of truth: if a projection disagrees with them, the projection has a bug or is out of date and is rebuilt by replaying the events.",
            keyPoints: [
              "Derived tables exist for read speed",
              "Events are the source of truth",
              "A disagreeing projection is fixed by rebuilding it from the events",
            ],
          },
        ],
      },
    },
    {
      id: "designing-learning-events",
      title: "Designing a learning event",
      summary: "The parts of a learning event, how fine-grained events should be, and what you should deliberately not collect.",
      lessons: [
        {
          id: "anatomy-of-a-learning-event",
          title: "The anatomy of a learning event",
          objectives: [
            "Identify the actor, action, object, result, context, timestamps and ids in a learning event",
            "Explain why each id and timestamp exists",
            "Build a well-formed event in JavaScript with an injected clock and id generator",
          ],
          body: `Almost every learning event answers the same small set of questions: **who** did **what** to **which thing**, **with what outcome**, **in what setting**, and **when**. Naming those parts consistently is what turns a pile of JSON into a data model that analysts, auditors and other systems can rely on.

## The parts

| Part | Question it answers | Example |
|---|---|---|
| Actor | Who did it? | \`{ "id": "learner-0042", "role": "learner" }\` |
| Action (verb) | What did they do? | \`submitted\` |
| Object | To which thing? | \`{ "type": "quiz", "id": "ds101/quiz-3" }\` |
| Result | With what outcome? | \`{ "score": 7, "maxScore": 10, "success": true }\` |
| Context | In what setting? | course, attempt, session, app version |
| Timestamps | When? | \`occurredAt\`, and later \`receivedAt\` |
| Ids and version | Which record, which shape? | \`eventId\`, \`schemaVersion\` |

Many internal models fold the action and the object's kind into a single **event type** such as \`quiz_submitted\`. That is convenient for routing and schemas. Standards such as xAPI keep the verb and the object separate instead, which you will map between in module 5. Either way, the information is the same.

:::example A complete quiz_submitted event
\`\`\`json
{
  "eventId": "6f1c2a9e-4b7d-4c1e-9a53-2d8e0b7f4a10",
  "eventType": "quiz_submitted",
  "schemaVersion": "1.0",
  "actor": { "id": "learner-0042", "role": "learner" },
  "object": { "type": "quiz", "id": "ds101/quiz-3" },
  "result": { "score": 7, "maxScore": 10, "success": true, "durationSeconds": 412 },
  "context": {
    "courseId": "ds101",
    "attemptId": "att-8812",
    "sessionId": "sess-51c0",
    "source": { "app": "quiz-service", "version": "2.3.1" }
  },
  "occurredAt": "2026-03-05T18:05:12.000Z"
}
\`\`\`
:::

## Why each id exists

- **eventId** identifies this one fact. It is generated once, by the producer, usually as a random (version 4) UUID. Many newer systems use version 7 UUIDs (RFC 9562, 2024), whose first 48 bits are a Unix timestamp in milliseconds, so ids sort roughly by creation time and give better database-index locality than random ids. That time comes from the producer's clock, so never treat id order as the order in which things happened; use \`occurredAt\`. If a network retry sends the same event twice, the store recognises the duplicate by this id. Module 6 builds on this.
- **attemptId** groups the events of one attempt: started, item answered several times, submitted, graded. Without it you cannot tell which answers belong to which attempt when a learner retakes a quiz.
- **sessionId** groups activity in one sitting. It is useful for reliability (did a session end abruptly?) but tempting to over-interpret, as you will see in the lesson on time on task.
- **courseId** and other context ids let you filter and aggregate without guessing from the object's id.
- **schemaVersion** says which shape the event follows, so a consumer can validate it against the right schema and upgrade old shapes.

## Two timestamps, two meanings

\`occurredAt\` is when the action happened, according to the producer's clock. \`receivedAt\` is when your server accepted it, according to the server's clock, and is added at ingestion. They differ when a device was offline or its clock is wrong. Keeping both lets you detect late and suspicious events instead of silently mixing them up. Always write timestamps in UTC with an explicit offset, such as the trailing \`Z\` above, never as local time without a zone.

## Ids, not labels

Put stable identifiers in events, not display text. A lesson title or a learner's name can change, and copying it into millions of events creates millions of stale copies and, for names, needless personal data. Look labels up from reference tables when you build a report.

There is one exception: values that are needed to *interpret the event as it was*. \`maxScore\` belongs in the event because the quiz might later be edited to have 12 marks, and a score of 7 means something different out of 10 than out of 12. The test is simple: if the value could change later and the event would then be misread, record the value that applied at the time.

:::warning Common mistake
Generating ids and timestamps deep inside the code that builds an event makes that code hard to test, because every run produces different output. Pass in a clock and an id generator instead. In production they call the real clock and \`crypto.randomUUID()\`; in tests they return fixed values, so you can compare whole events exactly.
:::

## Real-world application

When a quiz service, a video player and an assignment tool all send events to one platform, a shared envelope (eventId, eventType, schemaVersion, actor, object, context, occurredAt) is what allows a single ingestion pipeline to validate, deduplicate and route everything. Each event type then adds its own result fields inside that envelope.`,
          keyTerms: [
            {
              term: "Actor",
              definition: "Who performed the action, identified by a pseudonymous id and a role.",
            },
            {
              term: "Object",
              definition: "The thing acted on, such as a quiz, lesson or assignment, identified by type and id.",
            },
            {
              term: "Context",
              definition: "Information about the setting of an event, such as course, attempt, session and source app.",
            },
            {
              term: "UUID",
              definition: "A 128-bit universally unique identifier; random version 4 UUIDs are a common choice for event ids.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a well-formed event",
            prompt: `Write \`buildEvent(input, deps)\`. \`deps.newId()\` returns a new id and \`deps.now()\` returns the current time as an ISO string. Return:

- \`eventId\`: \`deps.newId()\`
- \`eventType\`: \`input.type\`
- \`schemaVersion\`: \`"1.0"\`
- \`actor\`: \`{ id: input.learnerId, role: "learner" }\`
- \`object\`: \`{ type: input.objectType, id: input.objectId }\`
- \`context\`: \`{ courseId: input.courseId, sessionId: input.sessionId }\`
- \`occurredAt\`: \`deps.now()\`
- \`result\`: \`{ score: input.score, maxScore: input.maxScore }\`, but **only** when \`input.score\` is defined

Do not copy any other input property into the event. The starter spreads the whole input, which leaks fields such as \`learnerName\`.`,
            starter: `function buildEvent(input, deps) {
  return { ...input, eventId: deps.newId(), occurredAt: deps.now() };
}
`,
            solution: `function buildEvent(input, deps) {
  const event = {
    eventId: deps.newId(),
    eventType: input.type,
    schemaVersion: "1.0",
    actor: { id: input.learnerId, role: "learner" },
    object: { type: input.objectType, id: input.objectId },
    context: { courseId: input.courseId, sessionId: input.sessionId },
    occurredAt: deps.now(),
  };
  if (input.score !== undefined) event.result = { score: input.score, maxScore: input.maxScore };
  return event;
}
`,
            tests: [
              {
                name: "uses the injected id and clock",
                check: "(() => { const e = buildEvent({type:'lesson_completed',learnerId:'learner-0042',objectType:'lesson',objectId:'ds101/l2',courseId:'ds101',sessionId:'s1'}, {newId: () => 'id-1', now: () => '2026-03-05T18:05:12.000Z'}); return e.eventId === 'id-1' && e.occurredAt === '2026-03-05T18:05:12.000Z' && e.schemaVersion === '1.0'; })()",
              },
              {
                name: "nests actor, object and context",
                check: "(() => { const e = buildEvent({type:'lesson_completed',learnerId:'learner-0042',objectType:'lesson',objectId:'ds101/l2',courseId:'ds101',sessionId:'s1'}, {newId: () => 'x', now: () => 't'}); return e.actor.id === 'learner-0042' && e.actor.role === 'learner' && e.object.id === 'ds101/l2' && e.object.type === 'lesson' && e.context.courseId === 'ds101' && e.eventType === 'lesson_completed'; })()",
              },
              {
                name: "includes result only when a score is given",
                check: "(() => { const d = {newId: () => 'x', now: () => 't'}; const a = buildEvent({type:'lesson_completed',learnerId:'learner-0042'}, d); const b = buildEvent({type:'quiz_submitted',learnerId:'learner-0042',score:0,maxScore:10}, d); return !('result' in a) && b.result.score === 0 && b.result.maxScore === 10; })()",
              },
              {
                name: "does not copy extra input fields",
                check: "(() => { const e = buildEvent({type:'lesson_completed',learnerId:'learner-0042',learnerName:'Amara (synthetic)',email:'a@example.org'}, {newId: () => 'x', now: () => 't'}); return !('learnerName' in e) && !('email' in e) && !('learnerId' in e); })()",
              },
            ],
            hints: [
              "Build a new object literal with exactly the listed keys instead of spreading input.",
              "A score of 0 is a real score, so test input.score !== undefined rather than if (input.score).",
              "Add result after creating the object: if (...) event.result = { ... }.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does a quiz_submitted event include maxScore even though the quiz definition also stores it?",
              options: [
                "Because every field in the quiz definition should be copied into each event so events are self-contained",
                "The quiz's maximum may be edited later, and the event must keep the one that applied",
                "So that reports never need to join the events table to any other table, which keeps queries simple",
                "Because maxScore is personal data",
              ],
              answer: 1,
              feedback: [
                "Copying everything creates stale duplicates. Only values needed to interpret the event belong in it.",
                "Correct: 7 out of 10 and 7 out of 12 are different results. The event records what applied at the time.",
                "Reports still join for labels such as titles. maxScore is included because it can change the meaning of the score.",
                "maxScore describes the quiz, not a person.",
              ],
              explain: "Include values that could change and would make the event misleading if looked up later. Use ids, not labels, for everything else.",
            },
            {
              type: "multi",
              prompt: "A learner's tablet was offline for two days and then uploaded its queued events. Which statements are true? Select all that apply.",
              options: [
                "receivedAt should replace occurredAt so the data is consistent",
                "occurredAt shows when each action happened on the tablet",
                "receivedAt minus occurredAt will be about two days for every queued event",
                "receivedAt shows when the server accepted the events",
              ],
              answers: [1, 3],
              feedback: [
                "False: replacing it would place two days of learning on the wrong dates.",
                "True: occurredAt comes from the producer at the moment of the action.",
                "False: only the events queued at the start of the offline period are about two days old. Actions just before the tablet reconnected have a small gap. The gap varies per event, which is how you spot late events.",
                "True: receivedAt is added at ingestion by the server.",
              ],
              explain: "Keeping both timestamps preserves when learning happened and lets you detect late events: the gap between them is different for each queued event.",
            },
          ],
          takeaways: [
            "A learning event records actor, action, object, result, context, timestamps, ids and a schema version.",
            "eventId supports deduplication; attemptId and sessionId group related events.",
            "Use stable ids rather than labels, but record values such as maxScore that are needed to interpret the event later.",
            "Inject the clock and id generator so event-building code can be tested exactly.",
          ],
        },
        {
          id: "choosing-granularity",
          title: "Choosing event granularity",
          objectives: [
            "Describe the range of event granularity from raw interactions to course summaries",
            "Choose a granularity by starting from the questions the data must answer",
            "Explain the costs of events that are too fine or too coarse",
          ],
          body: `**Granularity** is how much activity one event describes. At one extreme, a browser could record every mouse movement. At the other, a platform could record a single fact per learner per year: "completed the programme". Neither is wrong in itself. The right level depends on what the data is for, and choosing it is a design decision you should make on purpose.

## A spectrum of granularity

| Level | Example | Typical volume per learner per week |
|---|---|---|
| Raw input | key pressed, pointer moved | thousands to millions |
| Interface interaction | clicked Next, opened hint panel | hundreds |
| Semantic learning action | answered item 4, submitted quiz 3 | tens |
| Milestone | completed module 2 | a few |
| Summary | completed the course | one |

Most learning analytics questions are answered at the **semantic** level: actions a learner commits to and that a teacher would recognise as meaningful. Milestones and summaries can usually be *derived* from semantic events, which is a strong reason not to record only summaries.

## Start from the questions

Before you design events, write down the questions the data must answer and who will use the answers. For a quiz service, that list might read:

1. Which items do learners most often get wrong? (needs item-level answers)
2. How many attempts do learners need before passing? (needs every submission)
3. Who has completed the course? (derivable from the two above plus lesson completions)

Each question tells you the coarsest event that still answers it. Question 1 rules out recording only quiz totals. None of the questions needs keystrokes.

:::example Collapsing interface noise into a semantic event
A learner changes their answer to item 4 three times before submitting. The interface may see three \`option_selected\` interactions, but the learning fact is the final answer that was submitted. The quiz client can keep the interactions in memory and emit one event per item at submission time:

\`\`\`javascript
function answersAtSubmission(interactions) {
  const finalChoice = {};
  for (const i of interactions) {
    if (i.kind === "option_selected") finalChoice[i.itemId] = i.optionId;
  }
  return Object.entries(finalChoice).map(([itemId, optionId]) => ({
    eventType: "item_answered",
    itemId,
    response: optionId,
  }));
}

console.log(answersAtSubmission([
  { kind: "option_selected", itemId: "i4", optionId: "B" },
  { kind: "option_selected", itemId: "i4", optionId: "C" },
  { kind: "option_selected", itemId: "i4", optionId: "B" },
]));
// [ { eventType: 'item_answered', itemId: 'i4', response: 'B' } ]
\`\`\`
:::

## Costs of going too fine

- **Volume.** A video player that sends a heartbeat every 10 seconds produces 120 events for one 20-minute view. Across 5,000 views a week, that is 600,000 events, against 5,000 if you recorded one \`video_watched\` event per view with the segments watched.
- **Meaning.** Raw interactions have to be reassembled into learning actions before anyone can use them, and every analyst reassembles them slightly differently.
- **Privacy and trust.** Fine-grained behavioural traces, such as typing rhythm or every tab switch, reveal far more about a person than their learning needs. Collecting them turns a learning platform into a surveillance tool, which is the subject of the next lesson.

## Costs of going too coarse

Detail that was never recorded can never be recovered. A quiz event that stores only "passed" cannot answer which items were hard, and a monthly "active" flag cannot show whether a learner studied once or every day. If a question is plausible and the data is not sensitive, recording it at the semantic level is usually the safer choice.

Teams often keep two streams. Semantic learning events go into the long-lived event store with a schema, validation and a retention policy measured in years. A separate, optional interface-telemetry stream, used for fixing usability problems, is sampled, stripped of learner ids where possible, aggregated quickly and deleted within weeks. The usability testing course, [Educational App Usability Testing](#/course/educational-app-usability-testing), covers that second kind of data.

:::warning Common mistake
Recording the same activity at two levels and then counting both. If you emit \`item_answered\` events and a \`quiz_submitted\` event with a total score, a report that sums "scores" across all events will double-count. Decide which event is authoritative for each metric and document it in your data dictionary.
:::`,
          keyTerms: [
            {
              term: "Granularity",
              definition: "How much activity a single event describes.",
            },
            {
              term: "Semantic event",
              definition: "An event describing a meaningful learning action that a learner commits to, such as submitting an answer.",
            },
            {
              term: "Telemetry",
              definition: "Low-level technical or interface data used to monitor or improve software rather than to describe learning.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Too fine, useful or too coarse?",
            prompt: "A course team wants to (1) find quiz items that confuse learners and (2) know who completed the course. Classify each proposed event for that purpose.",
            categories: ["Too fine for this purpose", "Useful learning event", "Too coarse for this purpose"],
            items: [
              {
                text: "Pointer coordinates sampled every 100 ms",
                category: "Too fine for this purpose",
              },
              {
                text: "Each key pressed in a short-answer box",
                category: "Too fine for this purpose",
              },
              {
                text: "Browser tab gained or lost focus",
                category: "Too fine for this purpose",
              },
              {
                text: "item_answered with item id, response and correctness",
                category: "Useful learning event",
              },
              {
                text: "quiz_submitted with score and maxScore",
                category: "Useful learning event",
              },
              {
                text: "lesson_completed with lesson id",
                category: "Useful learning event",
              },
              {
                text: "A quiz attempt recorded only as pass or fail",
                category: "Too coarse for this purpose",
              },
              {
                text: "A monthly flag saying the learner was active",
                category: "Too coarse for this purpose",
              },
            ],
            explain: "Item analysis needs item-level answers and completion needs lesson and quiz events. Raw input and focus tracking add volume and privacy risk without answering either question, while pass/fail flags and monthly activity lose the detail the questions need.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A product manager asks for a heartbeat event every 5 seconds while a lesson page is open, \"in case we need it later\". The agreed questions are lesson completion and quiz item difficulty.",
              prompt: "What is the best response?",
              options: [
                "Replace lesson_completed with heartbeats, since completion can be inferred from them",
                "Accept, but only store the heartbeats for learners who complete the course",
                "Decline for the event store: the agreed questions do not need it, and it adds volume and behavioural detail",
                "Accept, because more data is always better for analytics",
              ],
              answer: 2,
              feedback: [
                "Inferring completion from page-open time is less reliable than an explicit completion event.",
                "Filtering after the fact still collects the data from everyone.",
                "Correct: granularity should follow the questions. \"In case\" collection conflicts with minimisation and adds cost. Revisit if a specific question needs it.",
                "More data brings more cost, noise and privacy risk. It is not automatically better.",
              ],
              explain: "Start from the questions. Collect at the coarsest level that answers them, and treat speculative fine-grained collection as a cost to justify.",
            },
          ],
          takeaways: [
            "Granularity ranges from raw input to course summaries; most learning questions are answered at the semantic level.",
            "Write the questions first and choose the coarsest event that still answers each one.",
            "Too-fine events cost volume, meaning and privacy; too-coarse events lose detail permanently.",
            "Decide which event is authoritative for each metric to avoid double counting.",
          ],
        },
        {
          id: "data-minimisation-by-design",
          title: "Data minimisation by design",
          objectives: [
            "Apply the data minimisation principle when designing learning events",
            "Identify data that learning events should not collect and suggest proportionate alternatives",
            "Enforce minimisation at ingestion with an allowlist in JavaScript",
          ],
          body: `Every field in an event is a promise to store, protect, document and eventually delete something. The cheapest data to secure is the data you never collected. In the GDPR, this idea is the **data minimisation** principle: personal data must be "adequate, relevant and limited to what is necessary" for the purposes it is processed for (Article 5(1)(c)). Similar ideas appear in many other privacy laws and in good engineering practice generally.

Learning data deserves extra care. Learners are often children, the relationship with the institution is unequal, and learning traces can be used to make judgements about people. This lesson covers the design side. The legal and ethical framework, including lawful bases, consent, impact assessments and children's data, is the subject of [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics).

## A purpose for every field

For each field in an event schema, write down the question or process it serves. If you cannot name one, remove the field. This **purpose register** later becomes part of your data dictionary.

| Field | Purpose | Keep? |
|---|---|---|
| actor.id (pseudonymous) | link a learner's attempts | yes |
| result.score, result.maxScore | progress and item analysis | yes |
| result.success | the completion metric | yes |
| result.durationSeconds | check that the quiz length is realistic | yes |
| context.courseId | aggregate by course | yes |
| context.source (app and version) | debugging | yes |
| learner email | none: identity lives in the account system | no |
| IP address | none for learning analytics | no |
| full user-agent string | none; app version covers debugging | no |

## What learning events should not contain

- **Direct identifiers**: names, email addresses, student numbers. Use a pseudonymous id such as \`learner-0042\`, and keep the mapping to real identities in a separate, access-controlled system.
- **Network and device fingerprints**: IP addresses, precise location, full user-agent strings and device ids.
- **Free text** such as essay answers or forum posts. Where grading needs them, they belong in the assessment system with its own access rules, not copied into an analytics stream.
- **Special category data**, such as health or disability information, and anything inferred about it.
- **Invasive behavioural traces**: keystroke timing, continuous webcam or microphone capture, covert tab-switch tracking.

:::tip Proportionate alternatives to monitoring
If the worry is academic integrity, monitoring is rarely the proportionate answer. Assessment design helps more: open-book questions that test application, randomised question banks, multiple low-stakes attempts and short follow-up conversations. If a high-stakes exam genuinely needs supervision, that should be a separate, transparent, opt-in process with its own justification, not a default built into every learning event.
:::

## Pseudonymous is not anonymous

Replacing an email with \`learner-0042\` reduces exposure, but the data is still about an identifiable person, because someone can link the id back. For your organisation, which holds the mapping from ids to people, pseudonymised data remains personal data under the GDPR. Whether a recipient without the mapping must also treat it as personal data is a legal question; the Privacy-Aware Learning Analytics course discusses it, and your data protection officer can advise. Treat your own event stores accordingly: access control, retention and deletion still apply.

## Enforce it in code: allowlists, not denylists

A **denylist** removes known bad fields, such as \`email\` and \`ip\`. It fails the day a producer adds \`phone\` or \`studentName\`. An **allowlist** keeps only the fields you have documented and drops everything else, so unexpected fields never reach storage.

:::example An allowlist applied at ingestion
\`\`\`javascript
const ALLOW = {
  eventId: true,
  eventType: true,
  actor: { id: true, role: true },
  object: { type: true, id: true },
  result: { score: true, maxScore: true, success: true, durationSeconds: true },
  schemaVersion: true,
  context: {
    courseId: true,
    attemptId: true,
    sessionId: true,
    source: { app: true, version: true },
  },
  occurredAt: true,
};

const raw = {
  eventId: "e-17",
  eventType: "quiz_submitted",
  schemaVersion: "1.0",
  context: {
    courseId: "ds101",
    attemptId: "att-8812",
    sessionId: "sess-51c0",
    source: { app: "quiz-service", version: "2.3.1" },
  },
  actor: { id: "learner-0042", role: "learner", email: "amara@example.org" },
  object: { type: "quiz", id: "ds101/quiz-3" },
  result: { score: 7, maxScore: 10, success: true, durationSeconds: 412 },
  ip: "203.0.113.24",
  occurredAt: "2026-03-05T18:05:12.000Z",
};
// After minimising: actor.email and ip are gone; everything listed in ALLOW is kept.
\`\`\`
:::

:::warning Common mistake
"We'll collect everything now and decide what to use later." Data collected without a purpose is still collected: it can leak, be requested in a subject access request, or be repurposed in ways learners never expected. Minimisation is a design-time decision, not a clean-up job.
:::

## Real-world application

A practical pattern is to apply minimisation twice. Producers are given a schema that only contains approved fields, and the ingestion service applies an allowlist anyway, because producers have bugs. Any event that arrives with unexpected personal data is also a signal to fix the producer, so the pipeline counts dropped fields per producer and reports them.`,
          keyTerms: [
            {
              term: "Data minimisation",
              definition: "Limiting personal data to what is adequate, relevant and necessary for a stated purpose.",
            },
            {
              term: "Allowlist",
              definition: "A list of permitted fields; everything not on it is dropped.",
            },
            {
              term: "Pseudonymisation",
              definition: "Replacing direct identifiers with an opaque id. The data is still personal data because it can be linked back.",
            },
          ],
          resources: [
            {
              title: "GDPR Article 5: principles relating to processing of personal data",
              url: "https://gdpr-info.eu/art-5-gdpr/",
              note: "The text of the data minimisation principle",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Minimise an event with a nested allowlist",
            prompt: `Write \`minimise(event, allow)\`. \`allow\` maps field names either to \`true\` (keep the value) or to a nested allowlist object (keep that object, minimised recursively by the nested list).

- Keep only allowed fields, at every level.
- Do not create keys that are missing from the event.
- Do not change the input event.

The starter only works at the top level, so nested fields such as \`actor.email\` leak through.`,
            starter: `function minimise(event, allow) {
  const out = {};
  for (const key of Object.keys(event)) {
    if (key in allow) out[key] = event[key];
  }
  return out;
}
`,
            solution: `function minimise(event, allow) {
  const out = {};
  for (const key of Object.keys(allow)) {
    if (!Object.hasOwn(event, key)) continue;
    const rule = allow[key];
    const value = event[key];
    if (rule === true) out[key] = value;
    else if (rule && typeof rule === "object" && value && typeof value === "object") out[key] = minimise(value, rule);
  }
  return out;
}
`,
            tests: [
              {
                name: "drops nested personal data such as actor.email",
                check: "(() => { const r = minimise({actor:{id:'learner-0042',email:'a@example.org'}}, {actor:{id:true}}); return r.actor.id === 'learner-0042' && !('email' in r.actor); })()",
              },
              {
                name: "drops unlisted top-level fields such as ip",
                check: "!('ip' in minimise({eventId:'e1',ip:'203.0.113.24'}, {eventId:true}))",
              },
              {
                name: "keeps allowed nested values",
                check: "(() => { const r = minimise({result:{score:7,maxScore:10,feedback:'free text'}}, {result:{score:true,maxScore:true}}); return r.result.score === 7 && r.result.maxScore === 10 && !('feedback' in r.result); })()",
              },
              {
                name: "does not create missing keys",
                check: "!('result' in minimise({eventId:'e1'}, {eventId:true,result:{score:true}}))",
              },
              {
                name: "does not mutate the input",
                check: "(() => { const e = {actor:{id:'learner-0042',email:'a@example.org'}}; minimise(e, {actor:{id:true}}); return e.actor.email === 'a@example.org'; })()",
              },
            ],
            hints: [
              "Loop over the keys of allow rather than the keys of the event.",
              "When the rule is an object, call minimise again on the nested value with the nested rule.",
              "Skip keys that are not in the event with if (!Object.hasOwn(event, key)) continue;",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why is an allowlist safer than a denylist for removing personal data at ingestion?",
              options: [
                "It makes the remaining data anonymous, because every field that could identify a learner is removed",
                "It removes the need for a schema",
                "It runs faster on large events",
                "It drops any field nobody approved, including new ones a producer adds without warning",
              ],
              answer: 3,
              feedback: [
                "Removing fields does not make the remaining pseudonymous data anonymous: the actor id still links a learner's events.",
                "The allowlist is usually derived from the schema, not a replacement for it.",
                "Performance is not the reason; both approaches are cheap.",
                "Correct: a denylist only removes fields you already know about.",
              ],
              explain: "Allowlists fail safe: unknown fields are dropped by default. Denylists fail open.",
            },
            {
              type: "scenario",
              scenario: "An instructor asks the platform to record every time a learner switches browser tabs during a practice quiz, to discourage cheating.",
              prompt: "Which response best follows this lesson?",
              options: [
                "Suggest assessment design changes, such as question banks, instead of tracking tab switches",
                "Add a tab_switched event to every quiz event by default, so the data is there if cheating is suspected",
                "Record tab switches but only show them to the instructor, so learners are not judged by their classmates",
                "Record tab switches with the learner's email",
              ],
              answer: 0,
              feedback: [
                "Correct: it addresses the concern proportionately, for example with question banks and open-book application questions, without building surveillance into the event model.",
                "This adds invasive behavioural data to every learner's record for a low-stakes activity, just in case.",
                "Restricting who sees it does not change that it is collected about everyone.",
                "This adds a direct identifier as well as the invasive data.",
              ],
              explain: "Minimisation covers behavioural traces too. Prefer assessment design over monitoring, especially for practice activities.",
            },
          ],
          takeaways: [
            "Every field needs a documented purpose; fields without one are removed.",
            "Keep direct identifiers, device fingerprints, free text and invasive behavioural traces out of learning events.",
            "Pseudonymised data is still personal data and still needs protection and retention rules.",
            "Enforce minimisation with an allowlist at ingestion, because producers have bugs.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which fields belong in a well-designed quiz_submitted event? Select all that apply.",
            options: [
              "eventId",
              "The quiz's display title",
              "The learner's email address",
              "occurredAt in UTC",
              "A pseudonymous actor id",
              "maxScore at the time of the attempt",
            ],
            answers: [0, 3, 4, 5],
            feedback: [
              "Yes: it identifies the fact and supports deduplication.",
              "No: titles change; store the quiz id and look the title up.",
              "No: identity belongs in the account system, not in events.",
              "Yes: an unambiguous time is essential.",
              "Yes: it links the learner's events without revealing who they are.",
              "Yes: the maximum could change later and alter the meaning of the score.",
            ],
            explain: "Events carry ids, pseudonymous actors, interpretive values such as maxScore and an unambiguous timestamp, not labels or direct identifiers.",
          },
          {
            type: "scenario",
            scenario: "An analyst asks, \"Which questions in quiz 3 do learners get wrong most often?\" The platform records only `quiz_submitted` events with a total score.",
            prompt: "What does this tell you about the event design?",
            options: [
              "The question can be answered by dividing the total score by the number of items in the quiz",
              "The events are too coarse for item analysis; item-level events are needed from now on",
              "The analyst should use keystroke data instead",
              "The design is too fine-grained; summarising scores per learner per week would show the hard items",
            ],
            answer: 1,
            feedback: [
              "An average per item does not say which items were missed.",
              "Correct: totals do not say which items were wrong, and detail that was never recorded cannot be recovered for past attempts.",
              "Keystrokes are invasive and still would not reliably identify the submitted answers.",
              "Summarising further would lose even more detail; weekly totals still hide which items were missed.",
            ],
            explain: "Choose granularity from the questions. Item analysis needs item-level events.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the allowlist check so only approved top-level fields are copied.",
            code: `const allowed = new Set(["eventId", "eventType", "actor", "occurredAt"]);
for (const key of Object.keys(event)) {
  if (!allowed.____(key)) continue;
  out[key] = event[key];
}`,
            accept: ["has"],
            explain: "Set.prototype.has(value) returns true when the value is in the set, so unapproved keys are skipped.",
          },
          {
            type: "single",
            prompt: "Why should event-building code receive its clock and id generator as parameters?",
            options: [
              "So that every event in a batch gets the same id",
              "To make events smaller",
              "So tests can supply fixed values and compare whole events exactly",
              "Because JavaScript has no built-in way to generate UUIDs inside event-building code",
            ],
            answer: 2,
            feedback: [
              "Every event still needs its own id.",
              "Injection has no effect on event size.",
              "Correct: injected dependencies make otherwise random output deterministic in tests.",
              "crypto.randomUUID() exists; injection is about testability.",
            ],
            explain: "Injecting time and ids is a standard technique for testing code whose output would otherwise change every run.",
          },
          {
            type: "fill",
            prompt: "Replacing a learner's email with an opaque id such as learner-0042 is called ____. The result is still personal data under the GDPR.",
            accept: ["pseudonymisation", "pseudonymization"],
            explain: "Pseudonymisation reduces exposure, but the id can be linked back to a person, so protections still apply.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why \"collect everything now, decide later\" conflicts with data minimisation for learning events.",
            modelAnswer: "Minimisation requires each piece of personal data to be necessary for a stated purpose at the time it is collected. Data collected without a purpose still has to be protected, can leak or be repurposed, and exposes learners to risks they gain nothing from. The decision about what to collect belongs at design time, with a documented purpose for every field.",
            keyPoints: [
              "Each field needs a purpose when it is collected",
              "Unused data still carries risk of leaks or repurposing",
              "Minimisation is a design-time decision",
            ],
          },
        ],
      },
    },
    {
      id: "schemas-and-validation",
      title: "Schemas and validation",
      summary: "Describe events with JSON Schema, validate them in code, evolve schemas safely and route bad events to a dead-letter store.",
      lessons: [
        {
          id: "json-schema-for-events",
          title: "Describing events with JSON Schema",
          objectives: [
            "Write a JSON Schema for a learning event using type, properties, required, enum and numeric limits",
            "Explain what required, additionalProperties and format do and do not check",
            "Identify constraints that JSON Schema cannot express and that need code",
          ],
          body: `An event model only works if producers and consumers agree on the shape of each event. Writing that agreement in prose ("score should be a number") invites drift. **JSON Schema** lets you write it as a machine-readable document that both sides can validate against. It is itself JSON, it is widely supported, and it doubles as documentation.

## A schema for quiz_submitted

\`\`\`json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://example.org/schemas/quiz_submitted/1.0",
  "title": "quiz_submitted",
  "type": "object",
  "required": ["eventId", "eventType", "schemaVersion", "actor", "object", "result", "context", "occurredAt"],
  "additionalProperties": false,
  "properties": {
    "eventId": { "type": "string", "format": "uuid" },
    "eventType": { "const": "quiz_submitted" },
    "schemaVersion": { "enum": ["1.0"] },
    "actor": {
      "type": "object",
      "required": ["id", "role"],
      "properties": {
        "id": { "type": "string", "pattern": "^learner-[0-9]{4}$" },
        "role": { "enum": ["learner"] }
      }
    },
    "object": {
      "type": "object",
      "required": ["type", "id"],
      "properties": {
        "type": { "const": "quiz" },
        "id": { "type": "string", "minLength": 1 }
      }
    },
    "result": {
      "type": "object",
      "required": ["score", "maxScore"],
      "properties": {
        "score": { "type": "number", "minimum": 0 },
        "maxScore": { "type": "number", "exclusiveMinimum": 0 },
        "success": { "type": "boolean" },
        "durationSeconds": { "type": "number", "minimum": 0 }
      }
    },
    "context": {
      "type": "object",
      "properties": {
        "courseId": { "type": "string" },
        "attemptId": { "type": "string" },
        "sessionId": { "type": "string" },
        "source": { "type": "object" }
      }
    },
    "occurredAt": { "type": "string", "format": "date-time" }
  }
}
\`\`\`

Reading it from the top: \`$schema\` names the JSON Schema dialect (here draft 2020-12), and \`$id\` gives this schema a unique identifier that includes the event type and version. The event must be an object; eight properties are required; no undeclared top-level properties are allowed; and each property has its own sub-schema.

## The keywords you will use most

| Keyword | Meaning |
|---|---|
| \`type\` | \`string\`, \`number\`, \`integer\`, \`boolean\`, \`object\`, \`array\` or \`null\` |
| \`properties\` | sub-schemas for named properties, applied only when the property is present |
| \`required\` | property names that must be present |
| \`additionalProperties\` | \`false\` rejects properties not listed in \`properties\` |
| \`enum\`, \`const\` | the value must be one of a list, or exactly one value |
| \`minimum\`, \`maximum\`, \`exclusiveMinimum\` | numeric limits |
| \`minLength\`, \`pattern\` | string length and a regular expression |
| \`items\` | a sub-schema for every element of an array |

## What these keywords do not check

Three details catch people out.

1. **\`properties\` does not make anything required.** A schema with ten properties and no \`required\` list accepts \`{}\`.
2. **\`required\` only checks presence.** \`"score": null\` is present. It is the \`type\` keyword that rejects \`null\`, unless the type list allows it.
3. **\`format\` is an annotation by default.** Many validators do not reject a malformed \`date-time\` or \`uuid\` unless format assertion is switched on. Check your validator's settings, or add a \`pattern\` if the check matters.

:::warning Common mistake
Trying to express "score must not exceed maxScore" in JSON Schema. Standard JSON Schema validates each value against fixed constraints; it cannot compare two values in the same instance. Cross-field rules like this belong in code that runs after schema validation, as you will see in the ingestion lesson.
:::

## Strict or tolerant?

\`additionalProperties: false\` makes a schema strict. That is useful at ingestion, where an unexpected field may be personal data that a producer should not be sending. It is less helpful for consumers reading events, who usually do better to ignore fields they do not recognise, so that adding a field does not break them. Many teams therefore validate strictly when events enter the store, and read tolerantly afterwards. The schema evolution lesson returns to this trade-off.

:::example Valid and invalid instances
Against the schema above, an event with \`"result": { "score": 7, "maxScore": 10 }\` passes. Changing the score to \`"7"\` fails the \`type\` check, because a string is not a number even when it contains digits. Adding \`"email": "amara@example.org"\` at the top level fails \`additionalProperties\`. Setting \`"role": "teacher"\` fails the \`enum\`. Setting \`"score": 12\` with \`"maxScore": 10\` *passes* the schema, which is exactly why a cross-field check in code is still needed.
:::

## Sharing an envelope with \`$defs\` and \`$ref\`

Every event type repeats the same envelope: \`eventId\`, \`eventType\`, \`schemaVersion\`, \`actor\`, \`object\`, \`context\` and \`occurredAt\`. Copying those sub-schemas into every file invites drift. \`$defs\` is the standard place in a schema for sub-schemas you want to reuse, and \`$ref\` points at one with a JSON Pointer such as \`#/$defs/actor\`, where \`#\` means "this document":

\`\`\`json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$defs": {
    "actor": {
      "type": "object",
      "required": ["id", "role"],
      "properties": {
        "id": { "type": "string", "pattern": "^learner-[0-9]{4}$" },
        "role": { "enum": ["learner"] }
      }
    }
  },
  "type": "object",
  "properties": { "actor": { "$ref": "#/$defs/actor" } }
}
\`\`\`

A \`$ref\` value is a URI reference, so it can also point at a separate envelope schema by that schema's \`$id\`; a full validator then needs that schema loaded too. The small validator you build in the next lesson does not resolve \`$ref\`. With that validator, copy the envelope sub-schemas into each event schema instead, and add a test that checks the copies are identical.

## Real-world application

Teams usually keep one schema file per event type and version in a repository, review schema changes like code, and run every producer's test events through the schemas in continuous integration. The same files generate documentation, and in some stacks they also generate types for producer code.`,
          keyTerms: [
            {
              term: "JSON Schema",
              definition: "A JSON vocabulary for describing and validating the structure of JSON data.",
            },
            {
              term: "required",
              definition: "The JSON Schema keyword listing properties that must be present; it does not check their values.",
            },
            {
              term: "additionalProperties",
              definition: "The keyword that controls properties not named in properties; false rejects them.",
            },
            {
              term: "Annotation",
              definition: "Information a schema attaches to a value without affecting validation, as format does by default.",
            },
          ],
          resources: [
            {
              title: "Understanding JSON Schema: type-specific keywords",
              url: "https://json-schema.org/understanding-json-schema/reference/type",
              note: "Reference for type, string, numeric and format keywords",
            },
            {
              title: "JSON Schema draft 2020-12",
              url: "https://json-schema.org/draft/2020-12",
              note: "The current published dialect",
            },
          ],
          exercise: {
            type: "classify",
            title: "Valid or invalid against quiz_submitted 1.0?",
            prompt: "Use the quiz_submitted schema from this lesson. Each item describes one change to an otherwise valid event. Classify the resulting event.",
            categories: ["Valid against the schema", "Invalid against the schema"],
            items: [
              {
                text: "result.score is the string \"7\"",
                category: "Invalid against the schema",
              },
              {
                text: "result.score is 12 and result.maxScore is 10",
                category: "Valid against the schema",
              },
              {
                text: "A top-level email property is added",
                category: "Invalid against the schema",
              },
              {
                text: "result.success is omitted",
                category: "Valid against the schema",
              },
              {
                text: "actor.id is \"learner-42\"",
                category: "Invalid against the schema",
              },
              {
                text: "result.maxScore is 0",
                category: "Invalid against the schema",
              },
              {
                text: "eventType is \"quiz_started\"",
                category: "Invalid against the schema",
              },
              {
                text: "actor gains an extra property, display: \"A.\"",
                category: "Valid against the schema",
              },
            ],
            explain: "The string score fails type, the email fails top-level additionalProperties, learner-42 fails the pattern, 0 fails exclusiveMinimum and quiz_started fails const. A score above maxScore passes because the schema cannot compare two values, success is optional, and the actor sub-schema does not set additionalProperties, so the extra property is allowed: a gap you might choose to close.",
          },
          check: [
            {
              type: "single",
              prompt: "A schema lists score in properties with type number, but not in required. Two events arrive: one with \"score\": 7 and one with no score property. Which passes?",
              options: [
                "Only the one with \"score\": 7, because a property listed in properties must be present",
                "Neither, because score is not listed in required",
                "Only the one with no score property",
                "Both events pass",
              ],
              answer: 3,
              feedback: [
                "properties only constrains a value when it is present. Without required, a missing score is acceptable.",
                "Not being required makes the property optional, not forbidden.",
                "A present score of 7 also satisfies type number.",
                "Correct: properties only applies when the property is present, and nothing requires it.",
              ],
              explain: "properties constrains values that are present; required controls presence. You usually need both.",
            },
            {
              type: "single",
              prompt: "A validator accepts \"occurredAt\": \"yesterday\" even though the schema says format date-time. What is the most likely reason?",
              options: [
                "format is only an annotation unless the validator enables format assertion",
                "format is only checked for numeric values, so it is skipped for string properties",
                "date-time is not a real JSON Schema format",
                "The string counts as a valid ISO 8601 timestamp because relative dates are allowed",
              ],
              answer: 0,
              feedback: [
                "Correct: many validators only assert format when configured to.",
                "format applies mainly to strings, such as date-time, email and uri.",
                "date-time is a built-in format name.",
                "ISO 8601 has no relative dates: \"yesterday\" is not a timestamp.",
              ],
              explain: "Check whether your validator asserts format, or add a pattern for values that must be checked.",
            },
          ],
          takeaways: [
            "JSON Schema turns an event contract into a document that producers and consumers can both validate against.",
            "properties constrains values when present; required controls presence; type rejects null unless allowed.",
            "format is an annotation by default, so do not rely on it for validation without checking your validator.",
            "Cross-field rules such as score not exceeding maxScore need code after schema validation.",
          ],
        },
        {
          id: "building-a-subset-validator",
          title: "Building a validator for a JSON Schema subset",
          objectives: [
            "Implement recursive validation for type, required and properties in JavaScript",
            "Extend a validator with enum, numeric limits and additionalProperties",
            "Report errors with paths that point to the failing value",
          ],
          body: `In production you would use a mature, well-tested JSON Schema library. Building a small validator yourself is still worthwhile, because it shows exactly what each keyword does, and because ingestion code often needs a tiny, dependency-free check at the edge of a system. Be clear about scope, though: what you build here supports a **defined subset** of keywords and is not a JSON Schema implementation. It ignores \`$ref\`, \`oneOf\`, \`format\`, \`pattern\` and many other keywords.

## Design decisions

- **Return all errors, not just the first.** A producer fixing a broken event wants the full list.
- **Give every error a path.** \`$.result.score: expected number, got string\` tells a developer where to look; "invalid event" does not. This course writes paths with \`$\` for the root and dots for properties.
- **Stop checking a value once its type is wrong.** If \`result\` is a string, checking its \`required\` properties produces noise.
- **Be careful with JavaScript's types.** \`typeof null\` is \`"object"\` and \`typeof []\` is \`"object"\`, so the validator needs its own type function. JSON Schema also treats \`integer\` as a kind of \`number\`.

## The core: type, required and properties

\`\`\`javascript
function typeOf(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value === "number") return Number.isInteger(value) ? "integer" : "number";
  return typeof value; // "string", "boolean" or "object"
}

function typeMatches(expected, value) {
  const actual = typeOf(value);
  if (expected === "number") return actual === "number" || actual === "integer";
  return actual === expected;
}

function validate(schema, value, path = "$") {
  const errors = [];
  if (schema.type && !typeMatches(schema.type, value)) {
    errors.push(path + ": expected " + schema.type + ", got " + typeOf(value));
    return errors;
  }
  if (typeOf(value) === "object") {
    for (const key of schema.required || []) {
      if (!Object.hasOwn(value, key)) errors.push(path + ": missing required property \\"" + key + "\\"");
    }
    for (const [key, sub] of Object.entries(schema.properties || {})) {
      if (Object.hasOwn(value, key)) errors.push(...validate(sub, value[key], path + "." + key));
    }
  }
  return errors;
}
\`\`\`

The recursion is the key idea: a property's sub-schema is validated with exactly the same function, with a longer path. That is how nested objects such as \`actor\` and \`result\` are checked without any special code.

:::example Walking through a nested failure
Validate \`{ "result": { "score": "7" } }\` against a schema whose \`result\` sub-schema requires \`score\` and \`maxScore\` and types \`score\` as a number.

1. The root is an object, so the type check passes.
2. \`properties\` contains \`result\`, which is present, so \`validate\` is called with path \`$.result\`.
3. At \`$.result\` the value is an object. \`maxScore\` is missing, so the error \`$.result: missing required property "maxScore"\` is added.
4. \`score\` is present, so \`validate\` runs again with path \`$.result.score\`. The value is a string, so it returns \`$.result.score: expected number, got string\`.

The result is two precise errors, one per problem.
:::

## Extending it

The next keywords each add a few lines:

- \`enum\`: the value must equal one of the listed values. For the primitive values used in events, \`includes\` is enough. Comparing objects or arrays would need deep equality, which this subset leaves out.
- \`minimum\` and \`maximum\`: only meaningful when the value is a number; both bounds are inclusive.
- \`additionalProperties: false\`: for an object, every key must appear in \`properties\`. Each unexpected key is its own error, so a producer sees all of them at once.

You will add these in the exercise.

:::warning Common mistake
Calling a home-made validator "JSON Schema compliant". A schema that uses \`oneOf\` or \`$ref\` will pass this validator without those keywords being checked at all, which is worse than an error because it looks like success. A safer subset validator rejects schemas that use unsupported keywords, or at least documents its subset prominently. Real implementations demonstrate conformance by running the official JSON Schema Test Suite, which yours would fail for every keyword it does not support.
:::

## Real-world application

Edge services sometimes run a small validator like this one before forwarding events to the main pipeline, because it is fast, has no dependencies and gives producers immediate, readable feedback. The full schema validation, with a complete library, then runs in the ingestion service. Two layers catch different kinds of bug: the first catches malformed requests early, the second enforces the full contract.`,
          keyTerms: [
            {
              term: "Subset validator",
              definition: "A validator that supports a documented subset of JSON Schema keywords and ignores or rejects the rest.",
            },
            {
              term: "Error path",
              definition: "A string such as $.result.score that locates the failing value within the instance.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Add enum, numeric limits and additionalProperties",
            prompt: `The starter contains the validator from this lesson. Extend \`validate(schema, value, path)\` so that it also supports:

- \`enum\`: if the value is not in the list, add \`path + ": value not in enum"\`
- \`minimum\` and \`maximum\` (inclusive) when the value is a number: add \`path + ": below minimum"\` or \`path + ": above maximum"\`
- \`additionalProperties: false\` for objects: for each key not listed in \`properties\`, add \`path + ": unexpected property \\"KEY\\""\` with the key name in double quotes

Keep the existing type, required and properties behaviour, and keep returning every error.`,
            starter: `function typeOf(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value === "number") return Number.isInteger(value) ? "integer" : "number";
  return typeof value;
}

function typeMatches(expected, value) {
  const actual = typeOf(value);
  if (expected === "number") return actual === "number" || actual === "integer";
  return actual === expected;
}

function validate(schema, value, path = "$") {
  const errors = [];
  if (schema.type && !typeMatches(schema.type, value)) {
    errors.push(path + ": expected " + schema.type + ", got " + typeOf(value));
    return errors;
  }
  if (typeOf(value) === "object") {
    for (const key of schema.required || []) {
      if (!Object.hasOwn(value, key)) errors.push(path + ": missing required property \\"" + key + "\\"");
    }
    for (const [key, sub] of Object.entries(schema.properties || {})) {
      if (Object.hasOwn(value, key)) errors.push(...validate(sub, value[key], path + "." + key));
    }
  }
  return errors;
}
`,
            solution: `function typeOf(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (typeof value === "number") return Number.isInteger(value) ? "integer" : "number";
  return typeof value;
}

function typeMatches(expected, value) {
  const actual = typeOf(value);
  if (expected === "number") return actual === "number" || actual === "integer";
  return actual === expected;
}

function validate(schema, value, path = "$") {
  const errors = [];
  if (schema.type && !typeMatches(schema.type, value)) {
    errors.push(path + ": expected " + schema.type + ", got " + typeOf(value));
    return errors;
  }
  if (schema.enum && !schema.enum.includes(value)) errors.push(path + ": value not in enum");
  if (typeof value === "number") {
    if (schema.minimum !== undefined && value < schema.minimum) errors.push(path + ": below minimum");
    if (schema.maximum !== undefined && value > schema.maximum) errors.push(path + ": above maximum");
  }
  if (typeOf(value) === "object") {
    for (const key of schema.required || []) {
      if (!Object.hasOwn(value, key)) errors.push(path + ": missing required property \\"" + key + "\\"");
    }
    const props = schema.properties || {};
    for (const [key, sub] of Object.entries(props)) {
      if (Object.hasOwn(value, key)) errors.push(...validate(sub, value[key], path + "." + key));
    }
    if (schema.additionalProperties === false) {
      for (const key of Object.keys(value)) {
        if (!Object.hasOwn(props, key)) errors.push(path + ": unexpected property \\"" + key + "\\"");
      }
    }
  }
  return errors;
}
`,
            tests: [
              {
                name: "type, required and nested paths still work",
                check: "(() => { const e = validate({type:'object',required:['actor'],properties:{actor:{type:'object',properties:{id:{type:'string'}}}}}, {actor:{id:42}}); return e.length === 1 && e[0].startsWith('$.actor.id:'); })()",
              },
              {
                name: "enum rejects values outside the list",
                check: "validate({enum:['learner','instructor']}, 'admin').length === 1 && validate({enum:['learner','instructor']}, 'learner').length === 0",
              },
              {
                name: "minimum and maximum are inclusive",
                check: "validate({type:'number',minimum:0,maximum:1}, 1.5).length === 1 && validate({type:'number',minimum:0,maximum:1}, -0.1).length === 1 && validate({type:'number',minimum:0,maximum:1}, 1).length === 0",
              },
              {
                name: "additionalProperties false reports each unexpected key",
                check: "(() => { const e = validate({type:'object',properties:{id:{type:'string'}},additionalProperties:false}, {id:'learner-0042',email:'a@example.org',ip:'x'}); return e.length === 2 && e.some((m) => m.includes('\"email\"')) && e.some((m) => m.includes('\"ip\"')); })()",
              },
              {
                name: "reports a nested numeric error with its path",
                check: "(() => { const s = {type:'object',properties:{result:{type:'object',properties:{scaled:{type:'number',minimum:-1,maximum:1}}}}}; const e = validate(s, {result:{scaled:1.2}}); return e.length === 1 && e[0].startsWith('$.result.scaled:'); })()",
              },
            ],
            hints: [
              "Add the enum and numeric checks after the type check, so they only run on values of the right type.",
              "Use typeof value === \"number\" before comparing with minimum or maximum.",
              "For additionalProperties, loop over Object.keys(value) and test each key with Object.hasOwn(props, key), because `in` also finds inherited names such as constructor.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does the validator define its own typeOf function instead of using typeof directly?",
              options: [
                "typeof is slower than a lookup table when validating thousands of events",
                "typeof returns \"object\" for null and arrays, which JSON Schema treats as separate types",
                "typeof returns \"string\" for dates, which JSON Schema treats as a separate date type",
                "typeof gives \"undefined\" for missing properties, which JSON Schema treats as null",
              ],
              answer: 1,
              feedback: [
                "Speed is not the reason; typeof is fast. The problem is that its categories do not match JSON Schema's.",
                "Correct: without special cases, null and arrays would wrongly pass a type object check.",
                "JSON Schema has no date type: a date is a string, optionally with format date-time. typeof \"string\" is right for it.",
                "A missing property is absent, not null. JSON Schema checks absence with required, and the validator never sees an undefined value from parsed JSON.",
              ],
              explain: "JavaScript's typeof does not line up with JSON Schema's types, so the validator maps them explicitly.",
            },
          ],
          takeaways: [
            "A recursive validate(schema, value, path) handles nested objects with no special cases.",
            "Return every error with a path so producers can fix all problems at once.",
            "Map JavaScript types to JSON Schema types explicitly, because typeof null and typeof [] are both \"object\".",
            "A subset validator must document or reject unsupported keywords rather than silently passing them.",
          ],
        },
        {
          id: "versioning-and-schema-evolution",
          title: "Versioning and schema evolution",
          objectives: [
            "Distinguish backwards-compatible from breaking schema changes",
            "Version event schemas and upcast old events to a newer shape",
            "Detect common breaking changes between two schemas in JavaScript",
          ],
          body: `Event schemas change. A quiz service starts recording hints used; a new role, \`teaching_assistant\`, appears; someone realises \`score\` should have been split into \`score\` and \`maxScore\`. Because events are kept for years, every change has to work with data that was written under older versions. Schema evolution is the discipline of changing schemas without breaking the people and code that depend on them.

## Two directions of compatibility

- **Backwards compatible**: every event valid under the old schema is still valid under the new one. A consumer upgraded to the new schema can still read last year's events.
- **Forwards compatible**: consumers built for the old schema can still handle events written under the new one. That usually depends on consumers ignoring fields they do not recognise.

In this course, a change is **breaking** when it is not backwards compatible, so stored events would fail, or when existing consumers would fail on new events.

| Change | Backwards compatible? | Notes |
|---|---|---|
| Add an optional property | yes | old consumers must ignore unknown fields for forwards compatibility |
| Add a required property | no | old events do not have it |
| Remove a property when \`additionalProperties\` is false | no | old events that contain it now fail |
| Add a value to an enum | yes | old consumers may not know how to handle the new value |
| Remove a value from an enum | no | old events using it fail |
| Change a property's type | usually no | widening, such as \`integer\` to \`number\`, is compatible; the exercise checker treats every change as breaking |
| Rename a property | no | a rename is a removal plus an addition |
| Raise a \`minimum\` | no | some old values may now fail |

## Version numbers

Put the schema version in every event (\`"schemaVersion": "1.1"\`) and in the schema's \`$id\`. A common convention, borrowed from semantic versioning, is to bump the **minor** number for backwards-compatible changes and the **major** number for breaking ones. That is a team convention rather than a JSON Schema rule, so write it down.

A minor version's schema must still accept the earlier minor versions of the same major. In 1.1, write \`"schemaVersion": { "enum": ["1.0", "1.1"] }\`, not only \`"1.1"\`, or every stored 1.0 event fails. At ingestion, point both the \`@1.0\` and \`@1.1\` keys at that validator, or keep a validator for each version.

Two rules prevent most pain:

1. **Never reuse a field name with a new meaning.** If \`score\` used to be a percentage and is now raw marks, call the new field something else.
2. **Prefer adding to changing.** Add \`hintsUsed\` as optional rather than restructuring \`result\`.

## Upcasting old events

When a breaking change is unavoidable, a common approach is **upcasting**: when old events are read, a small function converts them to the newest shape, so projection code only ever deals with one version. The stored events are not rewritten.

:::example Upcasting legacy_quiz_score 1.x to 2.0
An old \`legacy_quiz_score\` event, version 1, stored only a percentage at the top level. Version 2 stores marks inside \`result\`. This is a different, older type from the course's \`quiz_submitted\`, which already stores raw marks.

\`\`\`javascript
function upcast(event) {
  if (event.eventType === "legacy_quiz_score" && event.schemaVersion.startsWith("1.")) {
    const { score, ...rest } = event;
    return {
      ...rest,
      schemaVersion: "2.0",
      result: { score, maxScore: 100, scoreIsPercentage: true },
    };
  }
  return event; // nothing to upcast
}

console.log(upcast({ eventId: "e1", eventType: "legacy_quiz_score", schemaVersion: "1.2", score: 85 }).result);
// { score: 85, maxScore: 100, scoreIsPercentage: true }
\`\`\`

The upcaster records that the value was a percentage instead of pretending raw marks were known. Never invent precision that the old data did not have.
:::

## Checking compatibility automatically

Compatibility checks are mechanical, so they belong in continuous integration: when someone edits a schema, a script compares the old and new versions and fails the build if a change is breaking but the major version was not bumped. Real tools handle the full keyword set. In the exercise you will build a checker for the most common cases on object schemas.

:::warning Common mistake
Treating "the new schema validates our current test events" as proof that a change is safe. The question is whether the new schema accepts **every event already stored**, including old versions and rare edge cases. Run the new schema over a sample of historical events as well as checking the rules.
:::

## Real-world application

Event streaming platforms commonly put a schema registry in front of producers: a producer cannot publish under a new schema version until the registry's compatibility check passes. You can get most of the benefit without such a platform by keeping schemas in version control, running a compatibility script in CI and replaying a sample of stored events through the new schema before release. Module 7 adds the data dictionary that explains each version's changes to humans.`,
          keyTerms: [
            {
              term: "Backwards compatibility",
              definition: "Every event valid under the old schema is still valid under the new schema.",
            },
            {
              term: "Forwards compatibility",
              definition: "Consumers built for the old schema can still process events written under the new schema.",
            },
            {
              term: "Upcasting",
              definition: "Converting an old event to the current shape when it is read, without rewriting the stored event.",
            },
            {
              term: "Breaking change",
              definition: "A schema change after which some previously valid events fail, or existing consumers fail.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Detect breaking schema changes",
            prompt: `Write \`breakingChanges(oldSchema, newSchema)\` for object schemas (top-level properties only). Return an array of strings, one per problem:

- \`"required:NAME"\` when \`NAME\` is required in the new schema but was not required in the old one
- \`"removed:NAME"\` when \`NAME\` is in the old \`properties\` but not the new ones, and the new schema has \`additionalProperties: false\`
- \`"type:NAME"\` when a property in both schemas has a different \`type\`
- \`"enum:NAME:VALUE"\` for each enum value of a property that existed in the old schema but not the new one

Return an empty array when the change is backwards compatible. The starter only detects type changes.`,
            starter: `function breakingChanges(oldSchema, newSchema) {
  const problems = [];
  const oldProps = oldSchema.properties || {};
  const newProps = newSchema.properties || {};
  for (const name of Object.keys(oldProps)) {
    if (newProps[name] && oldProps[name].type !== newProps[name].type) problems.push("type:" + name);
  }
  return problems;
}
`,
            solution: `function breakingChanges(oldSchema, newSchema) {
  const problems = [];
  const oldProps = oldSchema.properties || {};
  const newProps = newSchema.properties || {};
  const oldRequired = oldSchema.required || [];
  for (const name of newSchema.required || []) {
    if (!oldRequired.includes(name)) problems.push("required:" + name);
  }
  for (const name of Object.keys(oldProps)) {
    const before = oldProps[name];
    const after = newProps[name];
    if (!after) {
      if (newSchema.additionalProperties === false) problems.push("removed:" + name);
      continue;
    }
    if (before.type !== after.type) problems.push("type:" + name);
    if (before.enum && after.enum) {
      for (const value of before.enum) {
        if (!after.enum.includes(value)) problems.push("enum:" + name + ":" + value);
      }
    }
  }
  return problems;
}
`,
            tests: [
              {
                name: "adding an optional property is compatible",
                check: "breakingChanges({type:'object',required:['eventId'],properties:{eventId:{type:'string'}}}, {type:'object',required:['eventId'],properties:{eventId:{type:'string'},hintsUsed:{type:'integer'}}}).length === 0",
              },
              {
                name: "a newly required property is breaking",
                check: "breakingChanges({type:'object',required:['eventId'],properties:{eventId:{type:'string'},hintsUsed:{type:'integer'}}}, {type:'object',required:['eventId','hintsUsed'],properties:{eventId:{type:'string'},hintsUsed:{type:'integer'}}}).includes('required:hintsUsed')",
              },
              {
                name: "removing a property under additionalProperties false is breaking",
                check: "(() => { const r = breakingChanges({type:'object',properties:{a:{type:'string'},b:{type:'string'}}}, {type:'object',properties:{a:{type:'string'}},additionalProperties:false}); const r2 = breakingChanges({type:'object',properties:{a:{type:'string'},b:{type:'string'}}}, {type:'object',properties:{a:{type:'string'}}}); return r.includes('removed:b') && r2.length === 0; })()",
              },
              {
                name: "removed enum values are reported, added ones are not",
                check: "(() => { const r = breakingChanges({type:'object',properties:{role:{type:'string',enum:['learner','instructor']}}}, {type:'object',properties:{role:{type:'string',enum:['learner','teaching_assistant']}}}); return r.length === 1 && r[0] === 'enum:role:instructor'; })()",
              },
              {
                name: "type changes are still reported",
                check: "breakingChanges({type:'object',properties:{score:{type:'number'}}}, {type:'object',properties:{score:{type:'string'}}}).includes('type:score')",
              },
            ],
            hints: [
              "Compare the two required arrays first: anything new in the new list is breaking.",
              "When a property disappears, only report it if newSchema.additionalProperties === false.",
              "For enums, loop over the old values and report each one missing from the new list.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Version 1.0 of `lesson_completed` has an optional `timeSpentSeconds` property. A developer proposes version 1.1 in which `timeSpentSeconds` is required.",
              prompt: "Is 1.1 an appropriate version number?",
              options: [
                "Yes: the property already existed, so nothing changes",
                "Yes: required only affects new events",
                "No: making an optional property required is breaking, because stored 1.0 events without it fail",
                "No: a property that was released as optional has to stay optional, so the developer should add a new property",
              ],
              answer: 2,
              feedback: [
                "Existing as optional is not the same as always being present.",
                "A schema is applied to whatever events are validated with it, including old ones being replayed.",
                "Correct: backwards compatibility asks whether every old event still validates. Some 1.0 events lack the property, so the change needs a major version or a different design.",
                "Making it required is possible, but it is a breaking change and must be versioned as one. A new property is one design option, not a rule.",
              ],
              explain: "Check compatibility against all stored events. Tightening a rule, such as making a field required, is breaking.",
            },
            {
              type: "single",
              prompt: "What does an upcaster do?",
              options: [
                "Raises the major version number automatically when a schema changes",
                "Rejects events that use an old schema version so producers upgrade",
                "Rewrites every stored event to the newest version in a one-off migration",
                "Converts old events to the newest shape on read",
              ],
              answer: 3,
              feedback: [
                "Version numbers are a human decision supported by checks, not something an upcaster does.",
                "Old events are valid history; rejecting them would lose data.",
                "Rewriting stored events breaks immutability; upcasting happens on read.",
                "Correct: projections then only handle one shape, and the stored events are never rewritten.",
              ],
              explain: "Upcasting keeps stored events untouched while letting current code work with one schema version.",
            },
          ],
          takeaways: [
            "Backwards compatible means every old event still validates under the new schema.",
            "Adding optional properties and enum values is usually safe; adding required properties, removing values and changing types are breaking.",
            "Put a schema version in every event, never reuse a field name with a new meaning, and upcast old events on read.",
            "Automate compatibility checks in CI and replay a sample of stored events through new schemas.",
          ],
        },
        {
          id: "ingestion-and-dead-letters",
          title: "Validation at ingestion and dead-letter queues",
          objectives: [
            "Describe the stages of an event ingestion pipeline",
            "Route invalid events to a dead-letter store with reasons instead of dropping or blocking them",
            "Implement schema and cross-field validation at ingestion in JavaScript",
          ],
          body: `**Ingestion** is the point where events from many producers enter your store. It is the last place you can reject bad data cheaply. Once an invalid event is in the store, every projection, report and export inherits the problem. A typical pipeline looks like this:

1. **Receive** a batch over HTTP and parse it as JSON.
2. **Identify** each event's type and schema version, and look up the matching schema.
3. **Validate** the event against that schema.
4. **Check semantic rules** that schemas cannot express, such as \`score <= maxScore\`, or an \`occurredAt\` that is not days in the future.
5. **Minimise** with the allowlist from module 2.
6. **Stamp** \`receivedAt\` from the server clock.
7. **Store** idempotently by \`eventId\`, which module 6 covers.

The future-time check in step 4 compares \`occurredAt\` with the server's clock. Module 6 stamps \`receivedAt\` first and then flags events whose \`occurredAt\` is later than \`receivedAt\`, which is the same comparison written against the stamped value.

## What to do with an invalid event

There are three options, and two of them are bad.

- **Drop it silently.** The producer never learns it is broken, and the data simply goes missing. Weeks later someone notices that one app's completions are absent.
- **Reject the whole batch.** One malformed event out of 500 blocks the other 499, and a producer that keeps retrying the same batch is stuck forever. A message that fails every time it is processed like this is sometimes called a *poison message*.
- **Quarantine it.** Accept the valid events, and put each invalid one in a separate **dead-letter** store with the reasons it failed, when it arrived and which producer sent it.

The third option is the usual choice. The response to the producer lists the outcome of each event, so the producer can fix the bug. Operators monitor the dead-letter rate per producer and event type, and once a fix is deployed, quarantined events can be corrected and replayed through the pipeline.

:::example One batch, three outcomes
\`\`\`javascript
const batch = [
  { eventType: "quiz_submitted", schemaVersion: "1.0", result: { score: 7, maxScore: 10 } },
  { eventType: "quiz_submitted", schemaVersion: "1.0", result: { score: 12, maxScore: 10 } },
  { eventType: "quiz_submitted", schemaVersion: "3.0", result: { score: 5, maxScore: 10 } },
];
// accepted:     event 1
// dead letters: event 2, reason "score exceeds maxScore"
//               event 3, reason "unknown schema quiz_submitted@3.0"
\`\`\`
Event 2 passes the schema, as you saw in the JSON Schema lesson, but fails the cross-field rule. Event 3 cannot be validated at all, because no schema for version 3.0 is registered. Both are quarantined with clear reasons, and event 1 is stored.
:::

## The dead-letter store is sensitive

Invalid events are exactly the ones most likely to contain things they should not, such as an email address that a buggy producer added. The dead-letter store therefore needs at least the same access controls as the main store, and a short retention period: long enough to diagnose and replay, not a permanent archive. Some teams apply the allowlist before quarantining and record only the *names* of dropped fields, which is usually enough to diagnose the bug.

:::warning Common mistake
Validating only in the producer. Client-side validation is useful, but producers have bugs, old app versions stay installed for months, and some events come from third-party tools. The ingestion service must validate everything it accepts, whatever the producer claims to have checked.
:::

## Choosing what counts as invalid

Be strict about structure and meaning, and tolerant about things that are only unusual. An \`occurredAt\` five minutes in the future is probably clock drift on the learner's device and can be accepted and flagged. One five days in the future is more likely a bug. Module 6 looks at clocks in detail. Record these decisions in your data dictionary so that "invalid" means the same thing to everyone.

## Real-world application

The same pattern appears in message queues and stream processors, many of which provide a dead-letter queue feature directly. For learning data it is particularly valuable during term start, when new courses and tools go live and producer bugs are most likely: the dead-letter dashboard becomes the first place to look when a teacher says "my class's quiz results are missing".`,
          keyTerms: [
            {
              term: "Ingestion",
              definition: "The process of receiving, validating, enriching and storing incoming events.",
            },
            {
              term: "Dead-letter queue",
              definition: "A store for events that failed processing, kept with the reasons so they can be inspected and replayed.",
            },
            {
              term: "Poison message",
              definition: "A message that fails every time it is processed and can block a pipeline if it is retried endlessly.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Ingest a batch with a dead-letter store",
            prompt: `Write \`ingest(batch, validators, receivedAt)\`. \`validators\` maps a key such as \`"quiz_submitted@1.0"\` (eventType, "@", schemaVersion) to a function that returns an array of error strings for an event.

Return \`{ accepted, deadLetters }\`:

- If no validator exists for the event's key, dead-letter it with the reason \`"unknown schema " + key\`.
- Otherwise run the validator. If the event has a \`result\` with \`score > maxScore\`, also add the reason \`"score exceeds maxScore"\`.
- Events with one or more reasons go to \`deadLetters\` as \`{ event, reasons, receivedAt }\`.
- Valid events go to \`accepted\` as a **copy** with \`receivedAt\` added. Do not change the input events.

The starter accepts everything.`,
            starter: `function ingest(batch, validators, receivedAt) {
  const accepted = batch.map((event) => Object.assign(event, { receivedAt }));
  return { accepted, deadLetters: [] };
}
`,
            solution: `function ingest(batch, validators, receivedAt) {
  const accepted = [];
  const deadLetters = [];
  for (const event of batch) {
    const key = event.eventType + "@" + event.schemaVersion;
    const validator = validators[key];
    let reasons;
    if (!validator) {
      reasons = ["unknown schema " + key];
    } else {
      reasons = [...validator(event)];
      if (event.result && event.result.score > event.result.maxScore) reasons.push("score exceeds maxScore");
    }
    if (reasons.length) deadLetters.push({ event, reasons, receivedAt });
    else accepted.push({ ...event, receivedAt });
  }
  return { accepted, deadLetters };
}
`,
            tests: [
              {
                name: "valid events are accepted with receivedAt",
                check: "(() => { const r = ingest([{eventType:'quiz_submitted',schemaVersion:'1.0',result:{score:7,maxScore:10}}], {'quiz_submitted@1.0': () => []}, '2026-03-05T18:06:00.000Z'); return r.accepted.length === 1 && r.accepted[0].receivedAt === '2026-03-05T18:06:00.000Z' && r.deadLetters.length === 0; })()",
              },
              {
                name: "unknown schema versions are dead-lettered with a reason",
                check: "(() => { const r = ingest([{eventType:'quiz_submitted',schemaVersion:'3.0'}], {'quiz_submitted@1.0': () => []}, 't'); return r.accepted.length === 0 && r.deadLetters[0].reasons[0] === 'unknown schema quiz_submitted@3.0'; })()",
              },
              {
                name: "a score above maxScore is dead-lettered",
                check: "(() => { const r = ingest([{eventType:'quiz_submitted',schemaVersion:'1.0',result:{score:12,maxScore:10}}], {'quiz_submitted@1.0': () => []}, 't'); return r.deadLetters.length === 1 && r.deadLetters[0].reasons.includes('score exceeds maxScore'); })()",
              },
              {
                name: "validator errors are kept and one bad event does not block the rest",
                check: "(() => { const v = {'lesson_completed@1.0': (e) => e.actor ? [] : ['$: missing required property \"actor\"']}; const r = ingest([{eventType:'lesson_completed',schemaVersion:'1.0',actor:{id:'learner-0042'}},{eventType:'lesson_completed',schemaVersion:'1.0'}], v, 't'); return r.accepted.length === 1 && r.deadLetters.length === 1 && r.deadLetters[0].reasons[0].includes('actor') && r.deadLetters[0].receivedAt === 't'; })()",
              },
              {
                name: "input events are not modified",
                check: "(() => { const e = {eventType:'quiz_submitted',schemaVersion:'1.0',result:{score:7,maxScore:10}}; ingest([e], {'quiz_submitted@1.0': () => []}, 't'); return !('receivedAt' in e); })()",
              },
            ],
            hints: [
              "Build the key with event.eventType + \"@\" + event.schemaVersion and look it up in validators.",
              "Collect reasons in an array; the event is valid only if the array is empty.",
              "Use { ...event, receivedAt } to add the timestamp to a copy.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A batch of 500 events contains one event that fails validation. What is the usual best practice?",
              options: [
                "Store the 499 valid events, quarantine the invalid one with its reasons, and report per event",
                "Drop the invalid event without telling anyone",
                "Store all 500 and fix the bad one later in the store",
                "Reject all 500 so the producer fixes the batch",
              ],
              answer: 0,
              feedback: [
                "Correct: valid data flows, invalid data is visible and replayable.",
                "Silent drops hide producer bugs and lose data.",
                "Once invalid data is in the store, every projection inherits it.",
                "Blocking the whole batch lets one bug stop everything and can cause endless retries.",
              ],
              explain: "A dead-letter store separates bad events without blocking good ones and keeps the reasons for diagnosis.",
            },
          ],
          takeaways: [
            "Ingestion is the last cheap place to reject bad data: identify, validate, check semantics, minimise, stamp and store.",
            "Quarantine invalid events in a dead-letter store with reasons instead of dropping them or rejecting whole batches.",
            "Protect the dead-letter store at least as well as the main store and keep it only briefly.",
            "Validate at ingestion even when producers validate too.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "multi",
            prompt: "Which schema changes are backwards compatible, so every stored event still validates? Select all that apply.",
            options: [
              "Adding an optional hintsUsed property",
              "Adding \"teaching_assistant\" to the role enum",
              "Removing \"instructor\" from the role enum",
              "Making the optional success property required",
              "Changing score from number to string",
            ],
            answers: [0, 1],
            feedback: [
              "Compatible: old events simply lack the optional property.",
              "Compatible for validation: old values are still allowed. Old consumers may still need updating to handle the new value.",
              "Breaking: stored events with role instructor now fail.",
              "Breaking: old events without success now fail.",
              "Breaking: every stored numeric score now fails.",
            ],
            explain: "Ask whether every stored event still validates. Widening is usually safe; tightening, removing and retyping are breaking.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This type check should reject null for a schema with type \"object\", but null passes. Click the faulty line.",
            code: `function typeMatches(expected, value) {
  if (expected === "array") return Array.isArray(value);
  if (expected === "object") return typeof value === "object";
  if (expected === "integer") return Number.isInteger(value);
  if (expected === "null") return value === null;
  return typeof value === expected;
}`,
            answerLine: 3,
            fix: "  if (expected === \"object\") return typeof value === \"object\" && value !== null && !Array.isArray(value);",
            explain: "typeof null and typeof [] are both \"object\" in JavaScript. JSON Schema treats null, arrays and objects as different types, so the object check must exclude null and arrays.",
          },
          {
            type: "order",
            prompt: "Put these ingestion steps in a sensible order.",
            items: [
              "Parse the incoming JSON batch",
              "Look up the schema for each event's type and version",
              "Validate each event against its schema",
              "Apply cross-field rules such as score not exceeding maxScore",
              "Apply the allowlist and stamp receivedAt",
              "Store valid events idempotently and quarantine the rest",
            ],
            explain: "You cannot validate before identifying the schema, cross-field rules assume the structure is valid, and minimising and stamping happen just before storage.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the schema so that any top-level property not listed in properties is rejected.",
            code: `{
  "type": "object",
  "properties": { "eventId": { "type": "string" } },
  "additionalProperties": ____
}`,
            accept: ["false"],
            explain: "additionalProperties: false rejects any property not named in properties.",
          },
          {
            type: "scenario",
            scenario: "A teacher reports that none of her class's quiz results from a newly installed tool appear in the dashboard. The ingestion service returns 200 OK to every request.",
            prompt: "Where should you look first, assuming the pipeline follows this module's design?",
            options: [
              "The projection code, because ingestion cannot fail",
              "The dead-letter store, filtered by that tool's producer id, to see why its events failed",
              "The learners' browsers, to check that the tool is sending events at all",
              "Nowhere: a 200 response proves the events were stored",
            ],
            answer: 1,
            feedback: [
              "Ingestion can reject events; that is the point of validation.",
              "Correct: per-event outcomes and quarantined events with reasons are designed for exactly this.",
              "The 200 OK responses already show that requests are arriving; the question is what happened to the events after that.",
              "A batch can be accepted with some events quarantined. The response lists each event's outcome.",
            ],
            explain: "With a dead-letter design, missing data usually means quarantined events, and the stored reasons explain why.",
          },
          {
            type: "single",
            prompt: "Why might a home-made validator that silently ignores oneOf be more dangerous than one that throws an error for it?",
            options: [
              "Ignored keywords make the schema invalid JSON, so producers can no longer read it",
              "Silently ignoring oneOf rejects every event that uses a union type",
              "Broken events look valid, so the gap goes unnoticed",
              "Ignoring oneOf makes later keywords such as required stop being checked too",
            ],
            answer: 2,
            feedback: [
              "The schema stays valid JSON; the validator simply does not enforce part of it.",
              "Ignoring a keyword never rejects anything. It lets events through unchecked, which is the danger.",
              "Correct: events that break the oneOf rule pass, and false success hides the problem, while an error forces someone to deal with it.",
              "The other keywords are still checked; only the oneOf rule is skipped. The danger is that its failures look like passes.",
            ],
            explain: "A subset validator should document its subset and preferably reject schemas that use unsupported keywords.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why a dead-letter store needs strict access controls and a short retention period.",
            modelAnswer: "Invalid events are the most likely to contain data that should not have been sent, such as an email address added by a buggy producer, because they failed the checks designed to catch it. The store therefore needs at least the same protection as the main event store. It only exists to diagnose and replay failures, so keeping it longer than that adds risk without purpose.",
            keyPoints: [
              "Invalid events may contain personal data that validation and minimisation would have removed",
              "Access controls should match or exceed the main store",
              "Retention should be only as long as diagnosis and replay need",
            ],
          },
        ],
      },
    },
    {
      id: "xapi-in-depth",
      title: "xAPI in depth",
      summary: "The Experience API statement: actors, verbs, activities, results, context, timestamps, the LRS and voiding.",
      lessons: [
        {
          id: "xapi-actor-verb-object",
          title: "xAPI statements: actor, verb and object",
          objectives: [
            "Describe the required parts of an xAPI statement and the role of the statement id",
            "Identify an Agent with exactly one Inverse Functional Identifier, preferring an opaque account",
            "Write verbs and activities with IRIs, language maps and activity definitions",
          ],
          body: `The **Experience API (xAPI)** is a specification from the Advanced Distributed Learning (ADL) Initiative for recording learning experiences as JSON **statements** and storing them in a **Learning Record Store (LRS)**. A statement reads like a sentence: *learner-0042 completed "Lesson 2: Joins"*. Its three required parts are the **actor**, the **verb** and the **object**.

The property names and rules in this module come from the ADL specification documents on GitHub (\`adlnet/xAPI-Spec\`, version 1.0.3). xAPI 2.0 was published in 2023 as the IEEE standard IEEE 9274.1.1-2023 and builds on the same statement structure. Two concrete differences: requests and responses carry the header \`X-Experience-API-Version: 2.0.0\` instead of \`1.0.3\`, and \`context\` gains \`contextAgents\` and \`contextGroups\` arrays, which can list several related agents and groups, each with relevant-type IRIs, where 1.0.3 had only one \`instructor\` and one \`team\` (both still present in 2.0, but deprecated). When you integrate with a real LRS, check which version it supports: a GET request to its \`/about\` resource returns a \`version\` array listing the versions it conforms to.

## A complete minimal statement

\`\`\`json
{
  "id": "0d6c0b9e-6a1e-4c55-9a8b-58e2f1d3c7a4",
  "actor": {
    "objectType": "Agent",
    "account": { "homePage": "https://learn.example.org", "name": "learner-0042" }
  },
  "verb": {
    "id": "http://adlnet.gov/expapi/verbs/completed",
    "display": { "en": "completed" }
  },
  "object": {
    "objectType": "Activity",
    "id": "https://learn.example.org/courses/ds101/lessons/joins",
    "definition": {
      "name": { "en": "Lesson 2: Joins" },
      "description": { "en": "Inner and outer joins in SQL" }
    }
  },
  "timestamp": "2026-03-05T17:30:00.000Z"
}
\`\`\`

The \`id\` is a UUID. The specification says Learning Record Providers (the systems that send statements) SHOULD generate it, and the LRS generates one if it is missing. Generating it yourself is what makes retries safe, as you will see in the LRS lesson.

## Actor: an Agent with one identifier

An **Agent** is an individual. It MUST be identified by exactly one **Inverse Functional Identifier (IFI)**, and MUST NOT include more than one. There are four kinds:

| IFI | Form |
|---|---|
| \`mbox\` | \`"mailto:"\` followed by an email address |
| \`mbox_sha1sum\` | the hex-encoded SHA1 hash of a \`mailto:\` IRI |
| \`openid\` | an OpenID URI |
| \`account\` | an object with \`homePage\` (the system's home page) and \`name\` (the account's unique id or name) |

\`objectType\` is optional for an actor, and \`name\` (a display name) is optional too. Groups also exist (\`objectType: "Group"\` with a \`member\` list) for team activities.

For learning analytics, prefer \`account\`. The specification itself says that a provider concerned about revealing personally identifiable information SHOULD use an opaque account name. \`mbox\` puts an email address into every statement. \`mbox_sha1sum\` looks safer, but anyone who has a list of email addresses can hash them and match the results, so it is still personal data and still links back to a person. An account such as \`learner-0042\` on your platform's home page is the minimal choice, consistent with module 2.

## Verb: an IRI with a display map

A verb has an \`id\`, which is an IRI, and a recommended \`display\` **language map**: an object whose keys are language tags such as \`en\` or \`es\` and whose values are the word in that language. The specification is explicit that meaning comes from the IRI: systems reading statements MUST use the verb IRI to infer meaning, and display MUST NOT be used for anything other than showing the verb to a person. Grouping statements by \`display\` is therefore a violation, because two systems may display the same IRI as "completed" and "finished".

xAPI does not define a fixed verb list, apart from the reserved verb \`http://adlnet.gov/expapi/verbs/voided\`. Communities publish vocabularies instead. Commonly used ADL verbs include \`completed\`, \`passed\`, \`failed\`, \`answered\`, \`attempted\` and \`experienced\`, each under \`http://adlnet.gov/expapi/verbs/\`. Reuse established verbs rather than inventing your own, because a verb only helps interoperability if others recognise it.

## Object: usually an Activity

The object is most often an **Activity**: \`objectType\` is optional and defaults to \`Activity\`, and \`id\` is a required IRI. An Activity id MUST always refer to the same activity, so choose a stable scheme on a domain you control. The optional \`definition\` holds metadata: \`name\` and \`description\` (language maps), \`type\` (an IRI), \`moreInfo\`, \`extensions\`, and interaction properties such as \`interactionType\` for questions. \`name\`, \`description\` and \`type\` are recommended; for \`type\`, reuse an established activity type IRI from a published vocabulary rather than inventing one. The object can also be an Agent, a SubStatement or a StatementRef, which the voiding lesson uses.

:::example Reading a statement as a sentence
Read the statement above aloud: *the agent with account learner-0042 on learn.example.org* **completed** *the activity https://learn.example.org/courses/ds101/lessons/joins, displayed as "Lesson 2: Joins", at 17:30 UTC on 5 March 2026.* If you cannot read a statement as a sentence, something is missing or misplaced.
:::

:::warning Common mistake
Giving an Agent both an \`mbox\` and an \`account\` "to be safe". An Agent MUST NOT include more than one IFI, and an LRS may reject the statement. Choose one identifier per system and use it consistently, otherwise the same learner appears as two different agents.
:::

## Real-world application

When a learning platform sends statements to a third-party LRS, the actor design decides whether that third party can identify your learners. Teams that use an opaque \`account\` keep the mapping from \`learner-0042\` to a real person inside their own systems, so an analytics vendor never receives names or email addresses at all.`,
          keyTerms: [
            {
              term: "Statement",
              definition: "An xAPI record of a learning experience with a required actor, verb and object.",
            },
            {
              term: "Inverse Functional Identifier (IFI)",
              definition: "One of mbox, mbox_sha1sum, openid or account, used to identify an Agent. Exactly one is allowed.",
            },
            {
              term: "Language map",
              definition: "An object whose keys are language tags such as en and whose values are text in that language.",
            },
            {
              term: "Activity",
              definition: "The most common xAPI object: something a learner interacts with, identified by an IRI.",
            },
          ],
          resources: [
            {
              title: "xAPI Specification, Part Two: Data (ADL, GitHub)",
              url: "https://github.com/adlnet/xAPI-Spec/blob/master/xAPI-Data.md",
              note: "Sections 2.4.2 to 2.4.4 define actors, verbs and objects",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check an xAPI Agent",
            prompt: `Write \`agentErrors(agent)\`, which returns an array of error strings (empty when the Agent is valid):

- \`"objectType must be Agent"\` if \`objectType\` is present and is not \`"Agent"\`
- \`"no IFI"\` if none of \`mbox\`, \`mbox_sha1sum\`, \`openid\`, \`account\` is present
- \`"multiple IFIs"\` if more than one is present
- \`"mbox must be a mailto IRI"\` if \`mbox\` is present and does not start with \`"mailto:"\`
- \`"account needs homePage and name"\` if \`account\` is present but lacks either property

The starter only checks for a missing IFI and accepts several at once.`,
            starter: `function agentErrors(agent) {
  const errors = [];
  if (!agent.mbox && !agent.account) errors.push("no IFI");
  return errors;
}
`,
            solution: `function agentErrors(agent) {
  const errors = [];
  if ("objectType" in agent && agent.objectType !== "Agent") errors.push("objectType must be Agent");
  const ifis = ["mbox", "mbox_sha1sum", "openid", "account"].filter((k) => k in agent);
  if (ifis.length === 0) errors.push("no IFI");
  if (ifis.length > 1) errors.push("multiple IFIs");
  if ("mbox" in agent && !String(agent.mbox).startsWith("mailto:")) errors.push("mbox must be a mailto IRI");
  if ("account" in agent && (!agent.account || !agent.account.homePage || !agent.account.name)) {
    errors.push("account needs homePage and name");
  }
  return errors;
}
`,
            tests: [
              {
                name: "an opaque account is valid",
                check: "agentErrors({objectType:'Agent',account:{homePage:'https://learn.example.org',name:'learner-0042'}}).length === 0",
              },
              {
                name: "two IFIs are rejected",
                check: "agentErrors({mbox:'mailto:learner@example.org',account:{homePage:'https://learn.example.org',name:'learner-0042'}}).includes('multiple IFIs')",
              },
              {
                name: "openid alone counts as an IFI",
                check: "agentErrors({openid:'https://id.example.org/learner-0042'}).length === 0",
              },
              {
                name: "mbox must start with mailto:",
                check: "agentErrors({mbox:'learner@example.org'}).includes('mbox must be a mailto IRI')",
              },
              {
                name: "incomplete accounts and wrong objectType are reported",
                check: "(() => { const e = agentErrors({objectType:'Group',account:{name:'learner-0042'}}); return e.includes('account needs homePage and name') && e.includes('objectType must be Agent'); })()",
              },
            ],
            hints: [
              "Filter the four IFI names with k in agent and count how many are present.",
              "Check each rule independently, so one Agent can produce several errors.",
              "String(agent.mbox).startsWith(\"mailto:\") checks the mbox form.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A report groups statements by verb.display[\"en\"]. Two tools both send http://adlnet.gov/expapi/verbs/completed, one displayed as \"completed\" and one as \"finished\". What is wrong?",
              options: [
                "Language maps cannot contain the word finished",
                "The second tool must change its verb IRI so that each display wording has its own IRI",
                "Nothing: display is the official meaning of the verb, so the two wordings are two verbs",
                "The report should group by verb.id, because the IRI carries the meaning",
              ],
              answer: 3,
              feedback: [
                "Display values can be any wording that conveys the IRI's meaning.",
                "Both tools use the same IRI, which is exactly right. Different wordings of one meaning should share one IRI.",
                "The IRI carries the meaning. Display is a human-readable label that can vary.",
                "Correct: the specification forbids using display for aggregation or inferring meaning.",
              ],
              explain: "Always aggregate on verb.id. The display map can vary between tools and languages.",
            },
            {
              type: "single",
              prompt: "Which actor design reveals the least about the learner while still identifying them consistently?",
              options: [
                "account with homePage and an opaque name such as learner-0042",
                "account with homePage set to the platform and name set to the learner's full name",
                "mbox_sha1sum of the learner's email address, so the address itself is never sent",
                "mbox with the learner's email address, sent to the LRS only over HTTPS",
              ],
              answer: 0,
              feedback: [
                "Correct: an opaque account name links statements without disclosing identity.",
                "A full name is a direct identifier, wherever the account lives.",
                "Hashes of known emails can be matched by anyone with a list of addresses.",
                "HTTPS protects the address in transit, but it is still stored in every statement.",
              ],
              explain: "The specification recommends an opaque account name when revealing personal information is a concern.",
            },
          ],
          takeaways: [
            "A statement needs an actor, a verb and an object; the provider should generate its UUID id.",
            "An Agent has exactly one IFI; an opaque account is the most privacy-preserving choice.",
            "Verb meaning comes from the IRI; display is only for humans and must not be used for aggregation.",
            "Activity ids are stable IRIs; definitions carry names, descriptions, types and extensions.",
          ],
        },
        {
          id: "xapi-result-context-timestamps",
          title: "xAPI result, context and timestamps",
          objectives: [
            "Construct an xAPI result with score, success, completion and an ISO 8601 duration",
            "Use context registration and contextActivities to place a statement in its course structure",
            "Distinguish timestamp from stored and apply the rules for each",
          ],
          body: `Actor, verb and object say what happened. The optional **result**, **context** and **timestamp** properties say how it went, where it fits and when it happened. Most analytics questions depend on them.

## Result

| Property | Type | Meaning |
|---|---|---|
| \`score\` | object | \`scaled\`, \`raw\`, \`min\`, \`max\` |
| \`success\` | boolean | whether the attempt was successful, such as passing |
| \`completion\` | boolean | whether the activity was completed |
| \`response\` | string | the learner's response, formatted for the activity |
| \`duration\` | ISO 8601 duration | how long the experience took |
| \`extensions\` | object | extra outcome data, keyed by IRIs |

The score rules are precise. \`scaled\` is a decimal between -1 and 1 inclusive, and the specification says it SHOULD be included when a logical percentage-based score is known. \`raw\` is the unmodified score and must lie between \`min\` and \`max\` when they are given, and \`min\` must be less than \`max\`. The specification deliberately leaves the scaling method to communities of practice. For a quiz marked from 0, the common choice is \`raw / max\`. The score object SHOULD NOT be used for progress or completion; use \`completion\`, or an extension, for those.

**Success and completion are different.** A learner can complete a quiz and fail it (\`completion: true, success: false\`). Keeping them separate lets a report distinguish "did not finish" from "finished but did not pass".

## Durations

\`duration\` uses the ISO 8601 duration format: \`PT4H35M59.14S\` is four hours, 35 minutes and 59.14 seconds, and \`PT16559.14S\` is the same length in seconds only. Providers SHOULD keep to a precision of 0.01 seconds. Weeks cannot be combined with other units, so \`P4W\` is valid but \`P4W1D\` is not. The LRS treats a duration as a string when comparing statements, so send it in the form in which you measured it.

:::example Building a result
Learner-0042 scored 7 out of 10 on a quiz with a pass mark of 60 per cent, finished it, and the quiz client measured 412 seconds between start and submit.

\`\`\`json
{
  "score": { "scaled": 0.7, "raw": 7, "min": 0, "max": 10 },
  "success": true,
  "completion": true,
  "duration": "PT412S"
}
\`\`\`

Whether 412 seconds means 412 seconds of *learning* is another matter, which module 7 takes up.
:::

## Context

| Property | Use |
|---|---|
| \`registration\` | a UUID linking statements from one registration, such as an enrolment, attempt or session |
| \`instructor\`, \`team\` | an instructor Agent or a team Group, when they are not the actor |
| \`contextActivities\` | related Activities, under \`parent\`, \`grouping\`, \`category\` and \`other\` |
| \`revision\`, \`platform\` | the activity's revision and the platform used; only when the object is an Activity |
| \`language\` | the language of the experience, as a language tag |
| \`statement\` | a reference to another statement that gives context |
| \`extensions\` | other context, keyed by IRIs |

\`contextActivities\` is how you express course structure. **Parent** is the direct container: a question's parent is its quiz. **Grouping** is an indirect relation, such as the course a quiz belongs to. **Category** tags the statement, and SHOULD be used to indicate a profile, for example that the statement follows cmi5. **Other** covers anything else. Every value SHOULD be sent as an array of Activities, and the LRS always returns arrays.

\`\`\`json
{
  "context": {
    "registration": "9b1f2d3c-4e5a-4b6c-8d7e-0f1a2b3c4d5e",
    "contextActivities": {
      "parent": [{ "id": "https://learn.example.org/courses/ds101/quizzes/3" }],
      "grouping": [{ "id": "https://learn.example.org/courses/ds101" }]
    }
  }
}
\`\`\`

Extension keys in result, context and activity definitions MUST be IRIs, and the specification encourages you to use the built-in properties wherever possible: a statement defined mostly by extensions means nothing to other systems.

## Timestamp and stored

\`timestamp\` is when the experience happened, set by the provider. \`stored\` is when the LRS recorded it, and the LRS always sets it. Timestamps use ISO 8601, SHOULD include a time zone, and must keep at least millisecond precision. A provider MUST NOT send a future timestamp, but an LRS SHOULD NOT reject one, because device clocks are wrong more often than you would hope. If a statement arrives without a timestamp, the LRS fills it in with the stored time, which would be wrong for an event that was queued offline. That is one more reason to always send it.

:::warning Common mistake
Putting a progress percentage in \`score\`, for example \`"scaled": 0.4\` meaning "40 per cent through the course". Consumers will read it as a 40 per cent mark. Use \`completion\` for finished or not, and a documented extension for progress.
:::`,
          keyTerms: [
            {
              term: "Scaled score",
              definition: "An xAPI score between -1 and 1 inclusive, typically raw / max for a quiz marked from 0.",
            },
            {
              term: "Registration",
              definition: "An xAPI context UUID that links the statements belonging to one enrolment, attempt or session.",
            },
            {
              term: "contextActivities",
              definition: "Related Activities grouped as parent, grouping, category and other.",
            },
            {
              term: "ISO 8601 duration",
              definition: "A duration string such as PT4H35M59.14S or PT412S.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build an xAPI result object",
            prompt: `Write \`buildResult({ raw, max, passMark, seconds, completed })\` for a quiz marked from 0:

- Throw a \`RangeError\` if \`max <= 0\` or \`raw\` is outside \`0..max\`.
- \`score\`: \`{ scaled, raw, min: 0, max }\` where \`scaled = raw / max\` rounded to 4 decimal places.
- \`success\`: \`true\` when \`raw / max >= passMark\` (\`passMark\` is a fraction such as \`0.6\`).
- \`completion\`: the boolean \`completed\`.
- \`duration\`: \`"PT" + seconds + "S"\` with \`seconds\` rounded to at most 2 decimal places and no trailing zeros, so \`412\` gives \`"PT412S"\` and \`90.456\` gives \`"PT90.46S"\`.

The starter puts the percentage into \`raw\` and formats the duration as minutes.`,
            starter: `function buildResult({ raw, max, passMark, seconds, completed }) {
  return {
    score: { raw: (raw / max) * 100 },
    success: raw >= passMark,
    completion: completed,
    duration: "PT" + Math.round(seconds / 60) + "M",
  };
}
`,
            solution: `function buildResult({ raw, max, passMark, seconds, completed }) {
  if (!(max > 0) || raw < 0 || raw > max) throw new RangeError("raw must be between 0 and max, and max must be positive");
  const scaled = Math.round((raw / max) * 10000) / 10000;
  const secs = Math.round(seconds * 100) / 100;
  return {
    score: { scaled, raw, min: 0, max },
    success: raw / max >= passMark,
    completion: completed,
    duration: "PT" + secs + "S",
  };
}
`,
            tests: [
              {
                name: "builds a passing result",
                check: "(() => { const r = buildResult({raw:7,max:10,passMark:0.6,seconds:412,completed:true}); return r.score.scaled === 0.7 && r.score.raw === 7 && r.score.min === 0 && r.score.max === 10 && r.success === true && r.completion === true && r.duration === 'PT412S'; })()",
              },
              {
                name: "completed but failed is distinguished",
                check: "(() => { const r = buildResult({raw:5,max:10,passMark:0.6,seconds:300,completed:true}); return r.success === false && r.completion === true; })()",
              },
              {
                name: "scaled is rounded to 4 places",
                check: "buildResult({raw:2,max:3,passMark:0.5,seconds:10,completed:true}).score.scaled === 0.6667",
              },
              {
                name: "durations keep at most 2 decimal places",
                check: "buildResult({raw:1,max:1,passMark:0.5,seconds:90.456,completed:true}).duration === 'PT90.46S'",
              },
              {
                name: "raw above max throws RangeError",
                check: "(() => { try { buildResult({raw:12,max:10,passMark:0.6,seconds:1,completed:true}); return false; } catch (e) { return e instanceof RangeError; } })()",
              },
            ],
            hints: [
              "Math.round(x * 10000) / 10000 rounds to 4 decimal places.",
              "Number-to-string conversion drops trailing zeros: String(90.46) is \"90.46\" and String(412) is \"412\".",
              "Compare raw / max with passMark, not raw with passMark.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A learner finished every question of a quiz but scored below the pass mark. Which result is correct?",
              options: [
                "Omit both, because they contradict each other",
                "\"completion\": true, \"success\": false",
                "\"completion\": false, \"success\": false",
                "\"completion\": true, \"success\": true",
              ],
              answer: 1,
              feedback: [
                "They do not contradict each other; that is why xAPI has both.",
                "Correct: finishing and passing are separate facts.",
                "The learner did finish, so completion is true.",
                "The learner did not pass, so success is false.",
              ],
              explain: "Completion records whether the activity was finished; success records whether the attempt was successful.",
            },
            {
              type: "multi",
              prompt: "Which of these are valid ISO 8601 durations for xAPI? Select all that apply.",
              options: ["PT6M52S", "P4W", "PT412S", "412", "P4W1D"],
              answers: [0, 1, 2],
              feedback: [
                "Valid: 6 minutes 52 seconds, the same length as PT412S.",
                "Valid: four weeks.",
                "Valid: 412 seconds.",
                "Invalid: a bare number is not an ISO 8601 duration.",
                "Invalid: weeks cannot be combined with other units.",
              ],
              explain: "Durations start with P, use T before time units, and cannot combine weeks with other units.",
            },
          ],
          takeaways: [
            "result.score has scaled (-1 to 1), raw, min and max; include scaled when a percentage-based score is known.",
            "success and completion are separate facts; progress does not belong in score.",
            "contextActivities places a statement in its structure: parent, grouping, category and other, sent as arrays.",
            "timestamp is when it happened (set by the provider); stored is when the LRS recorded it.",
          ],
        },
        {
          id: "lrs-statements-and-voiding",
          title: "The LRS, the Statement Resource and voiding",
          objectives: [
            "Describe how statements are sent to and retrieved from an LRS through the Statement Resource",
            "Explain statement immutability, idempotent ids and voiding",
            "Filter voided statements in JavaScript the way an LRS does",
          ],
          body: `A **Learning Record Store (LRS)** receives, stores and returns xAPI statements. It exposes a set of HTTP resources defined in Part Three of the specification. The most important is the **Statement Resource**, reached at the \`statements\` path under the LRS's base endpoint. Every request and response carries an \`X-Experience-API-Version\` header naming the xAPI version in use.

## Sending statements

- **PUT** stores a single statement, with its id given in the \`statementId\` query parameter. On success the LRS returns \`204 No Content\`.
- **POST** stores a single statement or an array of statements and returns \`200 OK\` with the array of statement ids, in the same order.

The specification recommends that providers POST statements with their own \`id\` included. Here the rules from module 6 meet the standard: an LRS MUST NOT change anything when it receives a statement whose id it already holds. It SHOULD check whether the new statement matches the stored one and return \`409 Conflict\` if it does not, and it SHOULD reject a batch that contains the same id twice with \`400 Bad Request\`. So a provider that generates ids and retries after a network timeout cannot create duplicates.

## Retrieving statements

GET on the same resource returns either one statement (with \`statementId\` or \`voidedStatementId\`) or a list filtered by parameters such as \`agent\`, \`verb\`, \`activity\`, \`registration\`, \`since\`, \`until\`, \`limit\` and \`format\`. Two details matter for data pipelines:

- \`since\` and \`until\` filter on the **stored** time, not the timestamp. That is what you want for incremental synchronisation: "everything the LRS received since my last run" includes late statements whose timestamps are days old.
- \`format\` controls how much detail comes back: \`ids\` (minimum identifying information), \`exact\` (as received) or \`canonical\` (with the LRS's preferred language entries).

The LRS also provides document resources (State, Agent Profile and Activity Profile) for storing documents such as a learner's bookmark in a piece of content. They are not statements and are outside this course's scope.

## Statements are immutable

Statements are permanent. Apart from a few properties the LRS sets (such as \`stored\` and \`authority\`), a stored statement does not change. The only way to cancel one is to **void** it, which is xAPI's version of the compensating event from module 1.

:::example Voiding a statement
A test account's quiz statement, id \`e05aa883-acaf-40ad-bf54-02c8ce485fb0\`, was mixed into real data. An authorised system sends:

\`\`\`json
{
  "actor": { "account": { "homePage": "https://learn.example.org", "name": "admin-0001" } },
  "verb": {
    "id": "http://adlnet.gov/expapi/verbs/voided",
    "display": { "en": "voided" }
  },
  "object": { "objectType": "StatementRef", "id": "e05aa883-acaf-40ad-bf54-02c8ce485fb0" }
}
\`\`\`
:::

The rules for voiding are:

1. The voiding statement uses the reserved verb \`http://adlnet.gov/expapi/verbs/voided\` and a \`StatementRef\` object holding the target's id.
2. A voiding statement cannot itself be voided.
3. The LRS MUST NOT return voided statements in queries, unless one is asked for specifically with \`voidedStatementId\`. It still returns the voiding statement and other statements that refer to the voided one.
4. To "unvoid", a provider sends the original statement again under a new id.

The LRS SHOULD also refuse voiding requests from sources that are not authorised to void statements.

:::warning Common mistake
Deleting rows from the LRS's database to "fix" bad statements. Downstream systems that already synchronised them keep the bad data, and nothing tells them to remove it. A voiding statement is itself synchronised, so every consumer learns about the correction.
:::

## cmi5 in one paragraph

**cmi5** is an xAPI profile, maintained in the AICC's specification repository, that defines how an LMS launches a piece of content (an assignable unit) and which statements that content must send. It specifies verbs such as \`launched\`, \`initialized\`, \`completed\`, \`passed\`, \`failed\` and \`terminated\`, plus rules about sessions and registrations, so that content from one vendor can be tracked consistently by another vendor's LMS. Packaging, launch and how cmi5 compares with SCORM are covered in [Learning Content Interoperability](#/course/learning-content-interoperability).

## Real-world application

A common architecture has every tool send statements to one LRS, and an analytics job that calls GET with \`since\` set to the last stored time it processed. The job applies voiding the same way the LRS does, so a statement voided after it was first synchronised is removed from the derived tables on the next run.`,
          keyTerms: [
            {
              term: "Statement Resource",
              definition: "The LRS resource, at the statements path, used to PUT, POST and GET statements.",
            },
            {
              term: "Voiding",
              definition: "Cancelling a statement by sending a new statement with the voided verb and a StatementRef to it.",
            },
            {
              term: "StatementRef",
              definition: "An xAPI object that refers to another statement by its id.",
            },
            {
              term: "cmi5",
              definition: "An xAPI profile for launching content from an LMS and tracking it with a defined set of statements.",
            },
          ],
          resources: [
            {
              title: "xAPI Specification, Part Three: Communication (ADL, GitHub)",
              url: "https://github.com/adlnet/xAPI-Spec/blob/master/xAPI-Communication.md",
              note: "Section 2.1 covers the Statement Resource and voided statements",
            },
            {
              title: "cmi5 specification (AICC, GitHub)",
              url: "https://github.com/AICC/CMI-5_Spec_Current",
              note: "The cmi5 profile, including its defined verbs",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Hide voided statements",
            prompt: `Write \`visibleStatements(statements)\`, which returns the statements an LRS would return from a query, in their original order.

A statement is a **voiding statement** when \`verb.id\` is \`"http://adlnet.gov/expapi/verbs/voided"\` and \`object.objectType\` is \`"StatementRef"\`. Its \`object.id\` is the target.

- Remove every statement that is the target of a voiding statement.
- Voiding statements themselves stay visible.
- A voiding statement cannot be voided: if a voiding statement targets another voiding statement, it has no effect.

The starter removes voiding statements instead of their targets.`,
            starter: `const VOIDED = "http://adlnet.gov/expapi/verbs/voided";

function visibleStatements(statements) {
  return statements.filter((s) => s.verb.id !== VOIDED);
}
`,
            solution: `const VOIDED = "http://adlnet.gov/expapi/verbs/voided";

function isVoiding(s) {
  return s.verb.id === VOIDED && s.object && s.object.objectType === "StatementRef";
}

function visibleStatements(statements) {
  const voidingIds = new Set(statements.filter(isVoiding).map((s) => s.id));
  const voided = new Set();
  for (const s of statements) {
    if (isVoiding(s) && !voidingIds.has(s.object.id)) voided.add(s.object.id);
  }
  return statements.filter((s) => !voided.has(s.id));
}
`,
            tests: [
              {
                name: "removes a voided statement and keeps the voiding statement",
                check: "(() => { const V = 'http://adlnet.gov/expapi/verbs/voided'; const r = visibleStatements([{id:'a',verb:{id:'http://adlnet.gov/expapi/verbs/passed'},object:{id:'https://learn.example.org/q1'}},{id:'v1',verb:{id:V},object:{objectType:'StatementRef',id:'a'}}]); return r.length === 1 && r[0].id === 'v1'; })()",
              },
              {
                name: "statements that are not targeted are kept in order",
                check: "(() => { const V = 'http://adlnet.gov/expapi/verbs/voided'; const P = 'http://adlnet.gov/expapi/verbs/passed'; const r = visibleStatements([{id:'a',verb:{id:P},object:{id:'x'}},{id:'b',verb:{id:P},object:{id:'y'}},{id:'v1',verb:{id:V},object:{objectType:'StatementRef',id:'a'}}]); return r.map((s) => s.id).join(',') === 'b,v1'; })()",
              },
              {
                name: "a voiding statement cannot be voided",
                check: "(() => { const V = 'http://adlnet.gov/expapi/verbs/voided'; const P = 'http://adlnet.gov/expapi/verbs/passed'; const r = visibleStatements([{id:'a',verb:{id:P},object:{id:'x'}},{id:'v1',verb:{id:V},object:{objectType:'StatementRef',id:'a'}},{id:'v2',verb:{id:V},object:{objectType:'StatementRef',id:'v1'}}]); return r.map((s) => s.id).join(',') === 'v1,v2'; })()",
              },
              {
                name: "the voided verb with an Activity object is not a voiding statement",
                check: "(() => { const V = 'http://adlnet.gov/expapi/verbs/voided'; const r = visibleStatements([{id:'a',verb:{id:'http://adlnet.gov/expapi/verbs/passed'},object:{id:'x'}},{id:'odd',verb:{id:V},object:{objectType:'Activity',id:'a'}}]); return r.length === 2; })()",
              },
            ],
            hints: [
              "First collect the ids of all voiding statements.",
              "A voiding statement only voids its target when the target is not itself a voiding statement.",
              "Filter the original array, so the order is preserved.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A quiz client POSTs a statement with its own id. The network times out before the response arrives, so the client sends exactly the same statement again.",
              prompt: "What does the specification require of the LRS?",
              options: [
                "It must store a second copy under a new id, so that both client attempts are kept on record",
                "It must void the first copy",
                "It must not change its state, because it already holds a statement with that id",
                "It must reject both copies",
              ],
              answer: 2,
              feedback: [
                "That would create a duplicate; the id exists precisely to prevent this.",
                "Voiding is for cancelling a statement, not for duplicates.",
                "Correct: a known id means no modification, which makes retries with provider-generated ids safe.",
                "The first copy was stored successfully and stays stored.",
              ],
              explain: "Provider-generated statement ids make POST retries idempotent. If a different statement reused the id, the LRS should return 409 Conflict.",
            },
            {
              type: "single",
              prompt: "An analytics job fetches new statements every hour. Why does it filter with the since parameter rather than on timestamp?",
              options: [
                "since is faster because it skips voided statements, which a timestamp filter would include",
                "since filters on the timestamp property too, so the two filters return the same statements",
                "timestamp is dropped once a statement is stored, because the LRS replaces it with stored",
                "since uses stored time, so late statements with old timestamps are still found",
              ],
              answer: 3,
              feedback: [
                "Voided statements are excluded from statement queries either way.",
                "since and until filter on stored time, not timestamp.",
                "The LRS keeps timestamp as sent; stored is a separate property recording when the LRS received the statement.",
                "Correct: an offline device's statement may be stored today with last week's timestamp.",
              ],
              explain: "Incremental synchronisation should follow when the LRS stored statements, so late arrivals are not missed.",
            },
          ],
          takeaways: [
            "The Statement Resource stores statements with PUT or POST and returns them with GET filters.",
            "Provider-generated ids make retries safe: an LRS does not change anything for an id it already has.",
            "Statements are immutable; voiding with the reserved verb and a StatementRef is the only way to cancel one.",
            "since and until filter on stored time, which is what incremental synchronisation needs.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "javascript",
            prompt: "This statement builder produces statements an LRS may reject. Click the faulty line.",
            code: `const statement = {
  id: newUuid(),
  actor: { mbox: "mailto:learner@example.org", account: { homePage: HOME, name: "learner-0042" } },
  verb: { id: "http://adlnet.gov/expapi/verbs/completed", display: { en: "completed" } },
  object: { id: LESSON_IRI },
};`,
            answerLine: 3,
            fix: "  actor: { account: { homePage: HOME, name: \"learner-0042\" } },",
            explain: "An Agent must have exactly one Inverse Functional Identifier. The fix keeps only the opaque account, which also avoids sending an email address.",
          },
          {
            type: "multi",
            prompt: "Which statements about the xAPI score object are true? Select all that apply.",
            options: [
              "score is the right place for course progress percentages",
              "The specification leaves the method of scaling to communities of practice",
              "scaled must be between -1 and 1 inclusive",
              "raw must lie between min and max when they are present",
              "The specification defines scaled as raw divided by max",
            ],
            answers: [1, 2, 3],
            feedback: [
              "False: the score object should not be used for progress or completion.",
              "True: scaling and normalisation are out of the specification's scope.",
              "True: that is the defined range.",
              "True: raw is constrained by min and max when they are given.",
              "False: the specification does not define how scaled is calculated; that is left to communities of practice.",
            ],
            explain: "score is for graded outcomes. Progress and completion use completion or extensions.",
          },
          {
            type: "fill",
            prompt: "To cancel an xAPI statement, you send a new statement whose verb id is http://adlnet.gov/expapi/verbs/____ and whose object is a StatementRef.",
            accept: ["voided"],
            explain: "voided is the one verb the specification reserves.",
          },
          {
            type: "scenario",
            scenario: "A statement about answering question 4 needs to show that the question belongs to quiz 3, which belongs to course DS101.",
            prompt: "How should the context express this?",
            options: [
              "contextActivities: quiz 3 under parent and DS101 under grouping, each in an array",
              "contextActivities with DS101 under parent and quiz 3 under grouping, since the course is the top-level container",
              "Put the quiz id in verb.display",
              "A context extension holding the text \"quiz 3, DS101\"",
            ],
            answer: 0,
            feedback: [
              "Correct: parent is the direct container and grouping is the indirect relation.",
              "This reverses the relationships: the question's direct container is the quiz, so the quiz is the parent and the course is a grouping.",
              "display is only for showing the verb to people.",
              "Built-in properties should be used where they exist; free text is not interoperable.",
            ],
            explain: "Parent is the direct relation; grouping is an indirect one. Send both as arrays of Activities.",
          },
          {
            type: "order",
            prompt: "Put the life of a corrected xAPI statement in order.",
            items: [
              "The provider generates a UUID and POSTs the statement",
              "The LRS stores it and sets the stored time",
              "Someone discovers the statement came from a test account",
              "An authorised system POSTs a voiding statement with a StatementRef to it",
              "Queries no longer return the original, but do return the voiding statement",
            ],
            explain: "Statements are stored permanently; correction happens by a later voiding statement, after which queries hide the voided statement.",
          },
          {
            type: "single",
            prompt: "Which pair of xAPI properties is set by the LRS rather than chosen freely by the provider?",
            options: [
              "registration and parent",
              "stored and authority",
              "verb and object",
              "timestamp and duration",
            ],
            answer: 1,
            feedback: [
              "The provider sets both as context.",
              "Correct: the LRS always sets stored, and it sets or verifies authority based on authentication.",
              "These are the provider's core content.",
              "The provider sets both.",
            ],
            explain: "stored records when the LRS recorded the statement. authority records who asserts the statement, verified by the LRS.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why an opaque account is preferable to mbox_sha1sum for identifying learners in statements sent to a third-party LRS.",
            modelAnswer: "mbox_sha1sum is a hash of the learner's email address, so anyone with a list of email addresses can hash them and match the statements back to people. An opaque account name such as learner-0042 on the platform's home page reveals nothing on its own, and the mapping to a real identity stays inside the platform. The specification itself recommends an opaque account name when revealing personal information is a concern.",
            keyPoints: [
              "Hashes of known email addresses can be matched",
              "An opaque account name reveals nothing by itself",
              "The identity mapping stays within the platform",
            ],
          },
        ],
      },
    },
    {
      id: "caliper-and-translation",
      title: "Caliper and translating between models",
      summary: "1EdTech's Caliper Analytics as an alternative model, and JavaScript adapters that turn internal events into xAPI statements.",
      lessons: [
        {
          id: "caliper-analytics",
          title: "Caliper Analytics as an alternative model",
          objectives: [
            "Describe Caliper's information model of events, entities, actions and profiles",
            "Read a Caliper event and its Sensor API envelope",
            "Compare Caliper with xAPI and choose an approach for a given platform",
          ],
          body: `**Caliper Analytics** is a learning analytics standard from 1EdTech (formerly IMS Global). Like xAPI, it records learning activity as JSON describing an actor doing something to an object. The two standards make different design choices, and knowing those choices helps you decide which to support and how to map between them. This lesson is based on the Caliper Analytics 1.2 specification, published by 1EdTech as a final release.

## The information model

Caliper describes activity with three kinds of building block:

- **Events** describe interactions. Each event has a \`type\`, such as \`AssessmentEvent\`, \`GradeEvent\`, \`NavigationEvent\` or \`SessionEvent\`.
- **Entities** describe the things involved: \`Person\`, \`SoftwareApplication\`, \`Assessment\`, \`AssessmentItem\`, \`Attempt\`, \`Score\`, \`CourseSection\`, \`Membership\`, \`Session\` and many more.
- **Actions** are the verbs, and each event type allows only a controlled list. An \`AssessmentEvent\`'s action is limited to \`Started\`, \`Paused\`, \`Resumed\`, \`Restarted\`, \`Reset\` and \`Submitted\`. A \`GradeEvent\` allows only \`Graded\`.

Related event types are grouped into **profiles**, each modelling one activity domain. The 1.2 specification includes, among others, the Assessment, Grading, Reading, Media, Forum, Annotation, Assignable, Session, Tool Launch and Tool Use profiles, plus a General profile for generic events. A tool that delivers quizzes would typically implement the Assessment, Grading and Session profiles.

## Required event properties

Every Caliper event needs an \`id\`, a \`type\`, an \`actor\`, an \`action\`, an \`object\` and an \`eventTime\`. The id is a UUID written as a URN, \`urn:uuid:\` followed by the UUID. \`eventTime\` must be in UTC with millisecond precision, in the form \`YYYY-MM-DDTHH:mm:ss.SSSZ\`. Optional properties include \`profile\`, \`edApp\` (the application), \`generated\` (an entity the interaction produced, such as a Score), \`target\`, \`referrer\`, \`group\` (such as a CourseSection), \`membership\`, \`session\` and \`extensions\`. Custom attributes are only allowed inside \`extensions\`. Caliper data is JSON-LD, so events usually carry an \`@context\` that points to the Caliper 1.2 context document.

:::example A GradeEvent
An autograder scores learner-0042's first attempt at a quiz. The structure follows the specification's GradeEvent; the ids are invented for this course.

\`\`\`json
{
  "@context": "http://purl.imsglobal.org/ctx/caliper/v1p2",
  "id": "urn:uuid:3b9a7c52-1f0e-4d8b-b6a1-6e2f9d4c8a17",
  "type": "GradeEvent",
  "profile": "GradingProfile",
  "actor": { "id": "https://learn.example.org/autograder", "type": "SoftwareApplication" },
  "action": "Graded",
  "object": {
    "id": "https://learn.example.org/ds101/quiz-3/users/learner-0042/attempts/1",
    "type": "Attempt",
    "assignee": { "id": "https://learn.example.org/users/learner-0042", "type": "Person" },
    "assignable": { "id": "https://learn.example.org/ds101/quiz-3", "type": "Assessment" },
    "count": 1
  },
  "eventTime": "2026-03-05T18:06:30.000Z",
  "generated": {
    "id": "https://learn.example.org/ds101/quiz-3/users/learner-0042/attempts/1/scores/1",
    "type": "Score",
    "scoreGiven": 7.0,
    "maxScore": 10.0
  },
  "group": { "id": "https://learn.example.org/sections/ds101-spring", "type": "CourseSection" }
}
\`\`\`

Notice the actor: the grader is a SoftwareApplication, and the learner appears as the Attempt's \`assignee\`. In Caliper, the actor is whoever performed the action, and grading is done by the grader, not the learner.
:::

## Sending data: the Sensor API

Caliper calls the code that emits events a **Sensor**. Sensors send events to an **Endpoint** inside an **envelope** with four required properties: \`sensor\` (an identifier for the sensor), \`sendTime\`, \`dataVersion\` (the Caliper context IRI) and \`data\` (an array of events and entity descriptions). The specification focuses on describing and transmitting events. Unlike xAPI, it does not define a standard API for querying stored events back out.

## Comparing the two

| Aspect | xAPI | Caliper |
|---|---|---|
| Verbs | open: any IRI, ideally from a published vocabulary | controlled: actions allowed per event type |
| Structure | actor, verb, object, result, context | typed event plus typed entities, grouped by profile |
| Identity | Agent with one IFI, such as an account | entities identified by IRIs, such as a Person id |
| Time | \`timestamp\` optional, with a time zone | \`eventTime\` required, UTC only |
| Storage and query | LRS with a standard query API | Endpoint that receives envelopes |
| Profiles | optional, such as cmi5 | central to the model |

Controlled vocabularies make Caliper data from different vendors more consistent, but anything outside the profiles needs extensions. xAPI's open verbs can describe almost anything, including simulations and offline activity, at the cost of more variation between implementations.

:::warning Common mistake
Treating the choice as permanent and building the whole platform around one standard's JSON. Standards evolve and partners differ: one LMS integration wants Caliper, a content vendor sends xAPI. Keep your own documented internal event model as the source of truth and write adapters to each standard, which is what the next lesson does.
:::

## Real-world application

Choose based on the ecosystem you must interoperate with. If your institution's LMS and analytics vendors consume Caliper, implementing the relevant profiles gets you consistent data with little negotiation. If you track content, simulations or experiences outside the LMS, xAPI and cmi5 are the more common route. Many platforms support both, from one internal model.`,
          keyTerms: [
            {
              term: "Caliper profile",
              definition: "A group of Caliper event types, actions and entities that models one activity domain, such as assessment or grading.",
            },
            {
              term: "Entity",
              definition: "A Caliper object describing a person, resource, attempt, score or other thing involved in an event.",
            },
            {
              term: "Sensor",
              definition: "In Caliper, the code that emits events and sends them to an Endpoint in an envelope.",
            },
            {
              term: "Envelope",
              definition: "Caliper's transmission wrapper with sensor, sendTime, dataVersion and data properties.",
            },
          ],
          resources: [
            {
              title: "Caliper Analytics 1.2 specification (1EdTech)",
              url: "https://www.imsglobal.org/spec/caliper/v1p2",
              note: "Events, entities, profiles, actions and the Sensor API",
            },
            {
              title: "Caliper Analytics overview (1EdTech)",
              url: "https://www.1edtech.org/standards/caliper",
              note: "Overview of the standard and its adoption",
            },
          ],
          exercise: {
            type: "match",
            title: "Match xAPI concepts to their Caliper counterparts",
            prompt: "Match each xAPI concept on the left with the closest Caliper concept on the right.",
            pairs: [
              ["Statement id (a UUID)", "Event id written as urn:uuid: followed by a UUID"],
              ["Verb id, any IRI", "Action, a term from the list allowed for the event type"],
              ["timestamp", "eventTime, required and in UTC"],
              [
                "result.score.raw and result.score.max",
                "A generated Score entity with scoreGiven and maxScore",
              ],
              [
                "contextActivities.grouping for the course",
                "group, such as a CourseSection entity",
              ],
              [
                "A category context activity naming a profile such as cmi5",
                "The profile property, such as GradingProfile",
              ],
            ],
            explain: "The standards describe similar facts with different structures. xAPI puts outcomes in result and relationships in context; Caliper uses typed entities such as Score and CourseSection, and a controlled action list per event type.",
          },
          check: [
            {
              type: "single",
              prompt: "A developer creates a Caliper AssessmentEvent with the action Graded. What is wrong?",
              options: [
                "Nothing: Caliper accepts any action string",
                "Actions must be IRIs in Caliper",
                "AssessmentEvent does not allow Graded; grading belongs in a GradeEvent",
                "Graded is only valid in xAPI",
              ],
              answer: 2,
              feedback: [
                "Caliper's actions are a controlled vocabulary scoped to each event type.",
                "Actions are terms such as Submitted, not IRIs.",
                "Correct: AssessmentEvent allows Started, Paused, Resumed, Restarted, Reset and Submitted. Grading is modelled by GradeEvent with the Graded action.",
                "Graded is a Caliper action; it just belongs to GradeEvent.",
              ],
              explain: "Controlled vocabularies are Caliper's main difference from xAPI: each event type allows only certain actions.",
            },
            {
              type: "multi",
              prompt: "Which properties are required on every Caliper event? Select all that apply.",
              options: ["eventTime", "actor", "action", "group", "type", "object", "id", "edApp"],
              answers: [0, 1, 2, 4, 5, 6],
              feedback: [
                "Required: when, in UTC with milliseconds.",
                "Required: who initiated the event.",
                "Required: the action term.",
                "Optional: the group context, such as a course section.",
                "Required: the event type term.",
                "Required: what was acted on.",
                "Required: a UUID URN.",
                "Optional: the application context.",
              ],
              explain: "id, type, actor, action, object and eventTime are required; edApp, group and the other context properties are optional.",
            },
          ],
          takeaways: [
            "Caliper models activity with typed events, typed entities and controlled actions grouped into profiles.",
            "Every Caliper event needs id (urn:uuid), type, actor, action, object and eventTime in UTC.",
            "Sensors send events to an Endpoint in an envelope; Caliper does not define a standard query API.",
            "Keep an internal event model and write adapters, rather than building around one standard's JSON.",
          ],
        },
        {
          id: "converting-events-to-xapi",
          title: "Converting internal events to xAPI in JavaScript",
          objectives: [
            "Design a documented mapping from internal event types to xAPI statements",
            "Implement a converter that produces valid, idempotent statements",
            "Test conversions, including unmapped event types and round trips",
          ],
          body: `Most platforms keep their own internal event model and translate it at the boundary. The translation is a small piece of code, but it decides whether every statement your platform sends is valid, consistent and safe to resend. Treat it as a tested component with a written mapping, not as a few lines inside a controller.

## Write the mapping down first

| Internal event | xAPI verb | Object | Result | Context |
|---|---|---|---|---|
| \`lesson_completed\` | \`completed\` | the lesson's activity IRI | \`completion: true\` | grouping: the course |
| \`quiz_submitted\` with success | \`passed\` | the quiz's activity IRI | score, success, completion | grouping: the course |
| \`quiz_submitted\` without success | \`failed\` | the quiz's activity IRI | score, success, completion | grouping: the course |
| \`item_answered\` | \`answered\` | the item's activity IRI | response, success | parent: the quiz |

A few decisions sit behind that table:

- **Reuse the event id as the statement id.** Both are UUIDs. Sending the same internal event twice then produces the same statement id, and the LRS ignores the duplicate. Generating a fresh UUID during conversion would turn every retry into a duplicate.
- **Build activity IRIs from stable internal ids** under a domain you control, such as \`https://learn.example.org/activities/ds101/quiz-3\`. Never use titles, which change.
- **Use an opaque account** for the actor, as module 4 recommended.
- **Decide what to do with unmapped events.** Guessing a verb produces misleading data. Returning an error lets the pipeline dead-letter the event and alert someone to extend the mapping.

:::example A converter for lesson_completed
\`\`\`javascript
const VERBS = {
  completed: "http://adlnet.gov/expapi/verbs/completed",
  passed: "http://adlnet.gov/expapi/verbs/passed",
  failed: "http://adlnet.gov/expapi/verbs/failed",
};

function verb(name) {
  return { id: VERBS[name], display: { en: name } };
}

function toXapi(event, cfg) {
  const statement = {
    id: event.eventId,
    actor: { objectType: "Agent", account: { homePage: cfg.homePage, name: event.actor.id } },
    object: { objectType: "Activity", id: cfg.activityBase + event.object.id },
    timestamp: event.occurredAt,
  };
  if (event.context && event.context.courseId) {
    statement.context = { contextActivities: { grouping: [{ id: cfg.activityBase + event.context.courseId }] } };
  }
  if (event.eventType === "lesson_completed") {
    statement.verb = verb("completed");
    statement.result = { completion: true };
    return statement;
  }
  return { error: "unmapped event type " + event.eventType };
}
\`\`\`
:::

## Testing a converter

Converters fail in quiet ways: a missing \`mailto:\`, a score in the wrong unit, a verb chosen by display text. Good tests check three things.

1. **Shape.** The output passes your xAPI checks: one IFI, an IRI verb id, an Activity id and a scaled score between -1 and 1.
2. **Mapping.** Each internal event type produces the expected verb, object and result, including edge cases such as a score of 0.
3. **Round trip.** If you also convert statements back into internal events (for example, to import from another LRS), then \`fromXapi(toXapi(e))\` should give back the fields of \`e\` that the mapping preserves. A round-trip test catches asymmetric bugs, such as adding the activity base on the way out but not removing it on the way in.

\`\`\`javascript
function check(name, condition) {
  if (!condition) throw new Error("Test failed: " + name);
}

const cfg = { homePage: "https://learn.example.org", activityBase: "https://learn.example.org/activities/" };
const event = {
  eventId: "6f1c2a9e-4b7d-4c1e-9a53-2d8e0b7f4a10",
  eventType: "lesson_completed",
  actor: { id: "learner-0042" },
  object: { type: "lesson", id: "ds101/joins" },
  context: { courseId: "ds101" },
  occurredAt: "2026-03-05T17:30:00.000Z",
};
const s = toXapi(event, cfg);
check("statement id reuses the event id", s.id === event.eventId);
check("opaque account", s.actor.account.name === "learner-0042" && !("mbox" in s.actor));
check("verb from the mapping", s.verb.id === "http://adlnet.gov/expapi/verbs/completed");
check("unmapped types are errors", "error" in toXapi({ ...event, eventType: "video_paused" }, cfg));
\`\`\`

## Lossy mappings

Not every internal field has an xAPI home. \`attemptId\` might become the \`registration\` UUID if it is a UUID, or an extension under an IRI you control. Fields that analytics partners do not need should simply not be sent, which is minimisation again: the adapter is a second chance to apply an allowlist before data leaves your platform. Document every lossy decision next to the mapping table, because the people reading statements later cannot see your internal model.

:::warning Common mistake
Converting scores without checking units. If an internal event stores \`score: 85\` as a percentage, writing \`raw: 85, max: 10\` produces an invalid statement, and \`scaled: 85\` is out of range. Derive \`scaled\` from \`raw\` and \`max\` in one place, and test the edge cases 0 and full marks.
:::`,
          keyTerms: [
            {
              term: "Adapter",
              definition: "Code that translates between an internal model and an external standard at a system boundary.",
            },
            {
              term: "Round-trip test",
              definition: "A test that converts data to another format and back and checks that preserved fields are unchanged.",
            },
            {
              term: "Lossy mapping",
              definition: "A conversion in which some source information cannot be represented and is dropped or moved into extensions.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Map quiz_submitted to passed or failed",
            prompt: `Complete \`toXapi(event, cfg)\` so it also handles \`quiz_submitted\` events, which have \`result: { score, maxScore, success }\`:

- verb \`passed\` when \`result.success\` is \`true\`, otherwise \`failed\` (use the \`verb\` helper)
- \`result\`: \`{ score: { scaled, raw, min: 0, max }, success, completion: true }\` with \`scaled = score / maxScore\` rounded to 4 decimal places

Every statement must use the event's \`eventId\` as its \`id\`, an \`account\` actor and \`timestamp: event.occurredAt\`. The starter generates a new id and only handles \`lesson_completed\`. Unmapped types must still return \`{ error: "unmapped event type " + type }\`.`,
            starter: `const VERBS = {
  completed: "http://adlnet.gov/expapi/verbs/completed",
  passed: "http://adlnet.gov/expapi/verbs/passed",
  failed: "http://adlnet.gov/expapi/verbs/failed",
};

function verb(name) {
  return { id: VERBS[name], display: { en: name } };
}

let counter = 0;

function toXapi(event, cfg) {
  const statement = {
    id: "generated-" + (counter += 1),
    actor: { objectType: "Agent", account: { homePage: cfg.homePage, name: event.actor.id } },
    object: { objectType: "Activity", id: cfg.activityBase + event.object.id },
    timestamp: event.occurredAt,
  };
  if (event.eventType === "lesson_completed") {
    statement.verb = verb("completed");
    statement.result = { completion: true };
    return statement;
  }
  return { error: "unmapped event type " + event.eventType };
}
`,
            solution: `const VERBS = {
  completed: "http://adlnet.gov/expapi/verbs/completed",
  passed: "http://adlnet.gov/expapi/verbs/passed",
  failed: "http://adlnet.gov/expapi/verbs/failed",
};

function verb(name) {
  return { id: VERBS[name], display: { en: name } };
}

function toXapi(event, cfg) {
  const statement = {
    id: event.eventId,
    actor: { objectType: "Agent", account: { homePage: cfg.homePage, name: event.actor.id } },
    object: { objectType: "Activity", id: cfg.activityBase + event.object.id },
    timestamp: event.occurredAt,
  };
  if (event.eventType === "lesson_completed") {
    statement.verb = verb("completed");
    statement.result = { completion: true };
    return statement;
  }
  if (event.eventType === "quiz_submitted") {
    const r = event.result;
    statement.verb = verb(r.success ? "passed" : "failed");
    statement.result = {
      score: { scaled: Math.round((r.score / r.maxScore) * 10000) / 10000, raw: r.score, min: 0, max: r.maxScore },
      success: r.success,
      completion: true,
    };
    return statement;
  }
  return { error: "unmapped event type " + event.eventType };
}
`,
            tests: [
              {
                name: "statement id reuses the event id",
                check: "toXapi({eventId:'e-1',eventType:'lesson_completed',actor:{id:'learner-0042'},object:{id:'ds101/joins'},occurredAt:'2026-03-05T17:30:00.000Z'}, {homePage:'https://learn.example.org',activityBase:'https://learn.example.org/activities/'}).id === 'e-1'",
              },
              {
                name: "a passed quiz uses the passed verb and a scaled score",
                check: "(() => { const s = toXapi({eventId:'e-2',eventType:'quiz_submitted',actor:{id:'learner-0042'},object:{id:'ds101/quiz-3'},result:{score:7,maxScore:10,success:true},occurredAt:'2026-03-05T18:05:12.000Z'}, {homePage:'https://learn.example.org',activityBase:'https://learn.example.org/activities/'}); return s.verb.id === 'http://adlnet.gov/expapi/verbs/passed' && s.result.score.scaled === 0.7 && s.result.score.raw === 7 && s.result.score.max === 10 && s.result.completion === true; })()",
              },
              {
                name: "a failed quiz with a score of 0 maps correctly",
                check: "(() => { const s = toXapi({eventId:'e-3',eventType:'quiz_submitted',actor:{id:'learner-0042'},object:{id:'ds101/quiz-3'},result:{score:0,maxScore:10,success:false},occurredAt:'t'}, {homePage:'https://learn.example.org',activityBase:'https://learn.example.org/activities/'}); return s.verb.id === 'http://adlnet.gov/expapi/verbs/failed' && s.result.score.scaled === 0 && s.result.success === false; })()",
              },
              {
                name: "the actor is an opaque account and the object an Activity IRI",
                check: "(() => { const s = toXapi({eventId:'e-4',eventType:'quiz_submitted',actor:{id:'learner-0042'},object:{id:'ds101/quiz-3'},result:{score:2,maxScore:3,success:true},occurredAt:'t'}, {homePage:'https://learn.example.org',activityBase:'https://learn.example.org/activities/'}); return s.actor.account.name === 'learner-0042' && !('mbox' in s.actor) && s.object.id === 'https://learn.example.org/activities/ds101/quiz-3' && s.result.score.scaled === 0.6667; })()",
              },
              {
                name: "unmapped event types return an error",
                check: "toXapi({eventId:'e-5',eventType:'video_paused',actor:{id:'learner-0042'},object:{id:'v1'},occurredAt:'t'}, {homePage:'h',activityBase:'b/'}).error === 'unmapped event type video_paused'",
              },
            ],
            hints: [
              "Replace the generated id with event.eventId, so retries produce the same statement id.",
              "Choose the verb with r.success ? \"passed\" : \"failed\".",
              "Math.round((r.score / r.maxScore) * 10000) / 10000 gives 4 decimal places.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why should the converter reuse the internal eventId as the xAPI statement id instead of generating a new UUID?",
              options: [
                "It makes statements shorter and easier to read in LRS logs",
                "The LRS uses the statement id to sort statements into the order the events happened",
                "xAPI forbids providers from generating new UUIDs for statements, so ids must be copied",
                "Resending the event gives the same statement id, so the LRS ignores the duplicate",
              ],
              answer: 3,
              feedback: [
                "Length and readability are not the reason; both ids are UUIDs.",
                "Statement ids are identifiers, not order keys; queries order by stored time.",
                "The specification says providers SHOULD generate statement ids.",
                "Correct: a stable id makes the whole path from event to LRS idempotent.",
              ],
              explain: "A deterministic mapping from event id to statement id turns retries into no-ops.",
            },
            {
              type: "scenario",
              scenario: "The converter receives a `hint_opened` event, a new internal type that has no entry in the mapping table.",
              prompt: "What should it do?",
              options: [
                "Return an error so the event is dead-lettered and someone extends the mapping deliberately",
                "Drop it silently",
                "Send it with the experienced verb, since that is general enough",
                "Send it with verb.display set to \"opened hint\" and no verb id",
              ],
              answer: 0,
              feedback: [
                "Correct: an explicit failure is visible and leads to a considered mapping.",
                "Silent drops hide the gap and lose data.",
                "Guessing produces statements that mean something different from what happened.",
                "A verb id is required; display alone is invalid and meaningless to consumers.",
              ],
              explain: "Unmapped events should fail loudly into the dead-letter store rather than be guessed or ignored.",
            },
          ],
          takeaways: [
            "Write the mapping from internal events to xAPI as a table and document every lossy decision.",
            "Reuse the event id as the statement id so retries are idempotent end to end.",
            "Test shape, mapping and round trips, including edge cases such as a score of 0.",
            "Unmapped event types should become errors and dead letters, never guesses.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Your platform must send data to a university LMS analytics service that consumes Caliper, and to a training partner's LRS that consumes xAPI.",
            prompt: "Which architecture is most maintainable?",
            options: [
              "Store everything as Caliper, since it is stricter, and convert it to xAPI on the fly",
              "One documented internal event model, with a tested adapter per standard",
              "Have each product team choose a standard independently",
              "Store xAPI statements and Caliper events side by side and keep them in sync by hand",
            ],
            answer: 1,
            feedback: [
              "Converting between two external standards compounds both standards' lossy mappings, however strict the source is.",
              "Correct: one source of truth, with translation at the boundaries.",
              "This produces inconsistent data across the platform.",
              "Manual synchronisation guarantees drift.",
            ],
            explain: "An internal canonical model plus adapters isolates the platform from changes in each standard.",
          },
          {
            type: "single",
            prompt: "In a Caliper GradeEvent produced by an autograder, who is the actor?",
            options: [
              "The course section",
              "The Score entity",
              "The autograder, as a SoftwareApplication",
              "The learner whose attempt was graded, since the grade is about them",
            ],
            answer: 2,
            feedback: [
              "The course section is the group context.",
              "The Score is the generated entity.",
              "Correct: the actor is whoever performed the action, and the grader graded.",
              "The grade is about the learner, but the learner did not perform the grading. They appear as the Attempt's assignee, not as the actor.",
            ],
            explain: "Caliper's actor is the agent that performed the action. The learner is linked through the Attempt.",
          },
          {
            type: "fill",
            prompt: "A Caliper event id is a UUID written as a URN, so it starts with the prefix ____ followed by the UUID.",
            accept: ["urn:uuid:", "urn:uuid"],
            explain: "Caliper requires the form urn:uuid:<UUID>, for example urn:uuid:3b9a7c52-1f0e-4d8b-b6a1-6e2f9d4c8a17.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the line so a report counts xAPI statements by the verb's meaning rather than its display text.",
            code: `const key = statement.verb.____;
counts[key] = (counts[key] || 0) + 1;`,
            accept: ["id"],
            explain: "The verb IRI in verb.id carries the meaning; display is only for people.",
          },
          {
            type: "multi",
            prompt: "Which of these are real differences between Caliper and xAPI? Select all that apply.",
            options: [
              "xAPI defines a standard API for querying stored statements; Caliper does not define one for events",
              "Caliper forbids extensions",
              "Caliper restricts actions per event type; xAPI verbs are any IRI",
              "Caliper's eventTime is required and in UTC; xAPI's timestamp is optional and may carry a time zone",
            ],
            answers: [0, 2, 3],
            feedback: [
              "True: xAPI's LRS has GET Statements; Caliper specifies sending to an Endpoint.",
              "False: Caliper puts custom attributes in an extensions property.",
              "True: controlled vocabularies are central to Caliper.",
              "True: the time rules differ.",
            ],
            explain: "The standards differ in vocabulary control, time rules and whether retrieval is standardised. Both allow extensions.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain what a round-trip test checks in an event-to-xAPI converter and what kind of bug it catches.",
            modelAnswer: "A round-trip test converts an internal event to an xAPI statement and back again, then checks that every field the mapping is meant to preserve is unchanged. It catches asymmetric bugs, where the outbound and inbound conversions disagree, such as adding an activity IRI prefix on the way out but not removing it on the way in.",
            keyPoints: [
              "Convert to xAPI and back",
              "Preserved fields must be unchanged",
              "Catches asymmetric conversion bugs",
            ],
          },
        ],
      },
    },
    {
      id: "storing-events",
      title: "Storing events in SQL",
      summary: "Append-only event tables with JSON payloads and indexes, idempotent ingestion and deduplication, and late events, clocks and time zones.",
      lessons: [
        {
          id: "append-only-event-tables",
          title: "Append-only event tables, JSON columns and indexes",
          objectives: [
            "Design a relational table for learning events that combines promoted columns with a JSON payload",
            "Enforce append-only behaviour with permissions or triggers",
            "Choose indexes from the queries the table must serve",
          ],
          body: `A relational database is a perfectly good event store for most learning platforms. The design question is how much of each event to spread into columns, and how to make sure rows are only ever added.

## Promote some fields, keep the whole event

Events of different types have different result fields, so one column per possible field would produce a wide, mostly empty table that changes with every schema version. Storing only a JSON blob makes every query slow and awkward. The usual compromise is a hybrid:

- **Promoted columns** for the fields almost every query filters or groups on: event id, type, schema version, actor, object, course and the two timestamps.
- **A JSON payload column** holding the complete event, exactly as accepted, for everything else.

\`\`\`sql
CREATE TABLE learning_events (
  event_id       TEXT PRIMARY KEY,
  event_type     TEXT NOT NULL,
  schema_version TEXT NOT NULL,
  actor_id       TEXT NOT NULL,
  object_id      TEXT NOT NULL,
  course_id      TEXT,
  occurred_at    TEXT NOT NULL,
  received_at    TEXT NOT NULL,
  payload        TEXT NOT NULL CHECK (json_valid(payload))
);

CREATE INDEX idx_events_actor_time ON learning_events (actor_id, occurred_at);
CREATE INDEX idx_events_course_type ON learning_events (course_id, event_type);
\`\`\`

This is SQLite, which stores JSON as text and provides functions such as \`json_valid\` and \`json_extract\`. PostgreSQL has a dedicated \`jsonb\` type and operators, but the design is the same.

## Reading the payload

\`json_extract(payload, '$.result.score')\` returns the value at that path. Because the promoted columns narrow the rows first, payload extraction only runs on the events you actually need:

\`\`\`sql
SELECT actor_id,
       MAX(json_extract(payload, '$.result.score') * 1.0
           / json_extract(payload, '$.result.maxScore')) AS best_fraction
FROM learning_events
WHERE event_type = 'quiz_submitted'
  AND object_id = 'ds101/quiz-3'
GROUP BY actor_id;
\`\`\`

The \`* 1.0\` matters: if both values were integers, some databases would perform integer division and return 0 for 7 out of 10.

## Timestamps as text

SQLite has no separate timestamp type, so this table stores ISO 8601 strings. Those strings sort correctly as text **only if every value has the same format**: same precision and always UTC with a trailing \`Z\`. \`2026-03-05T18:05:12Z\` and \`2026-03-05T18:05:12.000Z\` compare differently as text even though they are the same instant. Normalise timestamps at ingestion, before they reach the table. In PostgreSQL, use \`timestamptz\` and the problem disappears.

## Keeping it append-only

Append-only is a rule about who may do what, so enforce it in the database rather than relying on good intentions:

- **Permissions.** In a server database such as PostgreSQL, the ingestion service's role gets only INSERT and SELECT on the table. Nobody's everyday account can UPDATE or DELETE.
- **Triggers.** A trigger can refuse changes outright:

\`\`\`sql
CREATE TRIGGER learning_events_no_update
BEFORE UPDATE ON learning_events
BEGIN
  SELECT RAISE(ABORT, 'learning_events is append-only');
END;

CREATE TRIGGER learning_events_no_delete
BEFORE DELETE ON learning_events
BEGIN
  SELECT RAISE(ABORT, 'learning_events is append-only');
END;

-- Set on every connection, so INSERT OR REPLACE also fires the delete trigger
PRAGMA recursive_triggers = ON;
\`\`\`

You need all three. The first trigger alone stops UPDATE only. In SQLite, \`INSERT OR REPLACE\` removes the old row without firing delete triggers unless \`recursive_triggers\` is on. The pragma applies to one connection, so a connection that skips it can still overwrite rows.

Deletion is a special case. Retention rules and data-subject erasure requests, covered in module 7, do require deleting events. That is done by a separate, audited process with its own privileges, not by the ingestion code. With the triggers above, that process has to drop the delete trigger and recreate it in the same transaction.

## Choosing indexes

Indexes make reads faster and every insert a little slower, and an event table is insert-heavy. Add indexes for the queries you actually run, and order the columns of a composite index to match them:

| Query | Helpful index |
|---|---|
| One learner's events in time order | \`(actor_id, occurred_at)\` |
| All submissions for a course | \`(course_id, event_type)\` |
| Look up a single event | the primary key on \`event_id\` |

An index on \`(actor_id, occurred_at)\` helps "learner-0042's events this week", because the database can jump to that learner and read their rows already in time order. A query that filters only on \`occurred_at\` usually cannot use it efficiently, because the index is sorted by actor first. (SQLite can sometimes "skip-scan" such an index when the leading column has few distinct values and \`ANALYZE\` has been run, but do not design for it.)

:::warning Common mistake
Putting a JSON payload into a table and then updating fields inside it ("just fix the score"). That is still an in-place edit. Corrections are new events, exactly as in module 1, and the payload stays as it was accepted.
:::

## Real-world application

A platform receives a few hundred thousand events per day. The ingestion service inserts into \`learning_events\`, a nightly job rebuilds projection tables such as \`best_scores\` and \`course_progress\` from it, and analysts query the projections for dashboards and the raw table for research. When a projection's definition changes, the job is rerun over the full history.`,
          keyTerms: [
            {
              term: "Promoted column",
              definition: "A field copied out of the event into its own column because queries filter or group on it.",
            },
            {
              term: "JSON column",
              definition: "A column that stores the full event as JSON, read with functions such as json_extract.",
            },
            {
              term: "Composite index",
              definition: "An index on several columns in a specific order, useful for queries that filter on the leading columns.",
            },
          ],
          resources: [
            {
              title: "JSON functions and operators (SQLite)",
              url: "https://www.sqlite.org/json1.html",
              note: "json_extract, json_valid and related functions",
            },
            {
              title: "CREATE INDEX (SQLite)",
              url: "https://www.sqlite.org/lang_createindex.html",
              note: "Syntax for single and composite indexes",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Best quiz score per learner from a JSON payload",
            prompt: `The starter creates a \`learning_events\` table and inserts synthetic events. Change the final query so it returns one row per learner with:

1. \`actor_id\`
2. their best \`result.score\` from the payload, as \`best_score\`

Only count \`quiz_submitted\` events for the object \`ds101/quiz-3\`. Use \`json_extract\`, \`WHERE\` and \`GROUP BY\`.`,
            starter: `CREATE TABLE learning_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  object_id TEXT NOT NULL,
  occurred_at TEXT NOT NULL,
  payload TEXT NOT NULL CHECK (json_valid(payload))
);

INSERT INTO learning_events VALUES
 ('e1', 'quiz_submitted', 'learner-0042', 'ds101/quiz-3', '2026-03-02T09:40:00.000Z', '{"result":{"score":6,"maxScore":10}}'),
 ('e2', 'quiz_submitted', 'learner-0042', 'ds101/quiz-3', '2026-03-05T18:05:12.000Z', '{"result":{"score":9,"maxScore":10}}'),
 ('e3', 'quiz_submitted', 'learner-0107', 'ds101/quiz-3', '2026-03-03T11:00:00.000Z', '{"result":{"score":8,"maxScore":10}}'),
 ('e4', 'quiz_submitted', 'learner-0107', 'ds101/quiz-4', '2026-03-04T11:00:00.000Z', '{"result":{"score":10,"maxScore":10}}'),
 ('e5', 'lesson_completed', 'learner-0215', 'ds101/joins', '2026-03-04T12:00:00.000Z', '{}'),
 ('e6', 'quiz_submitted', 'learner-0215', 'ds101/quiz-3', '2026-03-06T08:30:00.000Z', '{"result":{"score":4,"maxScore":10}}');

SELECT actor_id, json_extract(payload, '$.result.score') AS best_score
FROM learning_events;
`,
            solution: `CREATE TABLE learning_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  object_id TEXT NOT NULL,
  occurred_at TEXT NOT NULL,
  payload TEXT NOT NULL CHECK (json_valid(payload))
);

INSERT INTO learning_events VALUES
 ('e1', 'quiz_submitted', 'learner-0042', 'ds101/quiz-3', '2026-03-02T09:40:00.000Z', '{"result":{"score":6,"maxScore":10}}'),
 ('e2', 'quiz_submitted', 'learner-0042', 'ds101/quiz-3', '2026-03-05T18:05:12.000Z', '{"result":{"score":9,"maxScore":10}}'),
 ('e3', 'quiz_submitted', 'learner-0107', 'ds101/quiz-3', '2026-03-03T11:00:00.000Z', '{"result":{"score":8,"maxScore":10}}'),
 ('e4', 'quiz_submitted', 'learner-0107', 'ds101/quiz-4', '2026-03-04T11:00:00.000Z', '{"result":{"score":10,"maxScore":10}}'),
 ('e5', 'lesson_completed', 'learner-0215', 'ds101/joins', '2026-03-04T12:00:00.000Z', '{}'),
 ('e6', 'quiz_submitted', 'learner-0215', 'ds101/quiz-3', '2026-03-06T08:30:00.000Z', '{"result":{"score":4,"maxScore":10}}');

SELECT actor_id, MAX(json_extract(payload, '$.result.score')) AS best_score
FROM learning_events
WHERE event_type = 'quiz_submitted'
  AND object_id = 'ds101/quiz-3'
GROUP BY actor_id;
`,
            hints: [
              "Filter with WHERE event_type = 'quiz_submitted' AND object_id = 'ds101/quiz-3'.",
              "Wrap the json_extract call in MAX(...) to keep the best score.",
              "GROUP BY actor_id gives one row per learner.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why store both promoted columns and a full JSON payload?",
              options: [
                "JSON columns cannot be queried at all",
                "SQL databases require every event field to have its own column",
                "Promoted columns make the payload unnecessary, but it is kept as a backup in case a column was mapped wrong",
                "Columns make common filters fast; the payload keeps every field without schema changes",
              ],
              answer: 3,
              feedback: [
                "Functions such as json_extract query JSON columns directly.",
                "JSON columns exist precisely to avoid that.",
                "Without the payload, fields that were not promoted would be lost. It is the complete event as accepted, not a backup.",
                "Correct: the hybrid gets fast common queries, while the payload keeps every field of every event type without changing the table for each schema version.",
              ],
              explain: "Promote what you filter and group on; keep the complete event as accepted in the payload.",
            },
            {
              type: "single",
              prompt: "Which query benefits from an index on (actor_id, occurred_at)?",
              options: [
                "learner-0042's events between 1 and 7 March",
                "All events whose payload score is above 8",
                "Counting events by event_type",
                "All events between 1 and 7 March for every learner",
              ],
              answer: 0,
              feedback: [
                "Correct: the index is sorted by actor, then time, so the database jumps straight to those rows.",
                "The score is inside the payload and not part of this index.",
                "event_type is not in this index.",
                "Filtering only on occurred_at usually cannot use an index sorted by actor first. SQLite can sometimes skip-scan it when there are few distinct actors, but do not rely on that.",
              ],
              explain: "Composite indexes help queries that filter on their leading column or columns.",
            },
          ],
          takeaways: [
            "Promote frequently filtered fields to columns and keep the full accepted event in a JSON payload.",
            "Normalise ISO 8601 UTC timestamps at ingestion so text comparison is correct.",
            "Enforce append-only with permissions or triggers; deletion for retention is a separate audited process.",
            "Choose indexes from real queries, and order composite index columns to match them.",
          ],
        },
        {
          id: "idempotency-and-deduplication",
          title: "Idempotent ingestion and deduplication",
          objectives: [
            "Explain why retries cause duplicate events and how unique event ids prevent them",
            "Write idempotent inserts with ON CONFLICT DO NOTHING",
            "Find and remove duplicates from data that lacks event ids",
          ],
          body: `Networks fail in an awkward way: sometimes a request succeeds but the response is lost. The producer cannot tell the difference between "my event was not stored" and "my event was stored but I never heard back", so it does the safe thing and sends the event again. Messaging systems call this **at-least-once delivery**. It means duplicates are not a rare bug but a normal, expected part of event ingestion.

A duplicate quiz submission inflates attempt counts. A duplicate completion is harmless for a "completed?" flag but wrong for "how many lessons were completed this week" if the query counts rows. The fix is to make ingestion **idempotent**: storing the same event twice must have the same effect as storing it once.

## Unique ids make inserts idempotent

The producer generates the event's id once, when the event is created, and reuses it on every retry. The database enforces uniqueness with a primary key. All that remains is to tell the insert what to do when the id already exists:

\`\`\`sql
INSERT INTO learning_events (event_id, event_type, schema_version, actor_id, object_id, occurred_at, received_at, payload)
VALUES ('6f1c2a9e-4b7d-4c1e-9a53-2d8e0b7f4a10', 'quiz_submitted', '1.0', 'learner-0042',
        'ds101/quiz-3', '2026-03-05T18:05:12.000Z', '2026-03-05T18:05:13.000Z', '{"result":{"score":7,"maxScore":10}}')
ON CONFLICT (event_id) DO NOTHING;
\`\`\`

Run that statement twice and the table holds one row. This is the same contract as an xAPI LRS, which must not change anything when it receives a statement id it already holds. \`ON CONFLICT ... DO NOTHING\` works in SQLite and PostgreSQL.

:::warning Common mistake
Using SQLite's \`INSERT OR IGNORE\` instead. It also skips rows that break NOT NULL constraints, without any error, so a malformed event with a missing \`actor_id\` disappears silently. The SQLite documentation is explicit that UPSERT (\`ON CONFLICT ... DO NOTHING\`) only intervenes for uniqueness constraints, so NOT NULL and CHECK failures still raise errors that your pipeline can dead-letter.
:::

## Same id, different content

Occasionally a producer bug reuses an id for a *different* event. \`DO NOTHING\` would silently keep the first and discard the second. A careful pipeline compares the incoming payload with the stored one when a conflict happens, and dead-letters the new event with a reason such as "id reused with different content". xAPI handles the same case by recommending \`409 Conflict\`.

## Where should ids come from?

| Source | Retries safe? | Notes |
|---|---|---|
| Producer generates a random UUID when the event is created | yes | the recommended approach |
| Server generates an id on arrival | no | each retry gets a new id |
| Database auto-increment | no | same problem |
| Hash of natural fields | mostly | see below |

## Deduplicating data without ids

Older tools and some imports do not send event ids. You then need a **natural key**: the combination of fields that identifies one real-world action, such as actor, object, event type and occurrence time. Two rows with the same natural key are treated as duplicates. This is a judgement call. Two genuine, identical events in the same millisecond are unlikely but possible, and a natural key that is too coarse (say, actor and object only) would merge real repeat attempts.

The query below uses two SQL features that the prerequisite courses do not cover. Lesson 7.2 uses them again for metrics.

- \`WITH numbered AS (...)\` is a **common table expression (CTE)**: a named, temporary result that the rest of the query can read as if it were a table.
- \`ROW_NUMBER() OVER (...)\` is a **window function**. It adds a value to every row without collapsing rows the way \`GROUP BY\` does.
- Inside \`OVER\`, \`PARTITION BY\` splits the rows into groups, here one group per natural key, and \`ORDER BY\` sets the order inside each group, here by when each copy arrived.

\`ROW_NUMBER\` then numbers the rows of each group 1, 2, 3 and so on, so the first-received copy of every natural key gets 1.

:::example Keeping the first-received copy of each duplicate
A legacy import has no event ids, and retries produced repeated rows. A window function numbers the copies of each natural key in the order they were received, and the query keeps copy number 1.

\`\`\`sql
WITH numbered AS (
  SELECT *,
         ROW_NUMBER() OVER (
           PARTITION BY actor_id, object_id, event_type, occurred_at
           ORDER BY received_at
         ) AS copy_number
  FROM legacy_events
)
SELECT actor_id, object_id, event_type, occurred_at, received_at
FROM numbered
WHERE copy_number = 1;
\`\`\`

To *find* duplicates first, group by the natural key and keep groups with \`HAVING COUNT(*) > 1\`. Look at a sample before deciding the key is right.
:::

A good next step for such a source is to compute a deterministic id at ingestion, for example a hash of the natural key, so that future retries are caught by the primary key as usual.

## Real-world application

Mobile learning apps queue events while offline and upload them when a connection returns, often retrying the whole queue if the upload is interrupted. With producer-generated ids and \`ON CONFLICT DO NOTHING\`, the server can accept the same queue several times and the learner's record is still correct.`,
          keyTerms: [
            {
              term: "At-least-once delivery",
              definition: "A delivery guarantee where every message arrives, but some may arrive more than once.",
            },
            {
              term: "Idempotent insert",
              definition: "An insert that leaves the same result whether it runs once or many times, for example by unique event id.",
            },
            {
              term: "Natural key",
              definition: "A combination of real-world fields, such as actor, object, type and time, used to identify duplicates when no id exists.",
            },
          ],
          resources: [
            {
              title: "UPSERT (SQLite)",
              url: "https://www.sqlite.org/lang_upsert.html",
              note: "ON CONFLICT DO NOTHING and DO UPDATE, and which constraints they handle",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Make a retried batch idempotent",
            prompt: `An offline app uploaded its queue twice, so the batch contains repeated event ids. The starter's plain \`INSERT\` fails on the first duplicate.

1. Change the insert so rows whose \`event_id\` already exists are skipped. Use \`ON CONFLICT (event_id) DO NOTHING\`, not \`INSERT OR IGNORE\`.
2. Keep the final query, which counts stored events per learner.

The correct result has three events for learner-0042 and one for learner-0107.`,
            starter: `CREATE TABLE learning_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  occurred_at TEXT NOT NULL
);

INSERT INTO learning_events (event_id, event_type, actor_id, occurred_at) VALUES
 ('a1', 'lesson_completed', 'learner-0042', '2026-03-02T09:15:00.000Z'),
 ('a2', 'quiz_submitted', 'learner-0042', '2026-03-02T09:40:00.000Z'),
 ('a3', 'lesson_completed', 'learner-0107', '2026-03-02T10:00:00.000Z'),
 ('a1', 'lesson_completed', 'learner-0042', '2026-03-02T09:15:00.000Z'),
 ('a2', 'quiz_submitted', 'learner-0042', '2026-03-02T09:40:00.000Z'),
 ('a4', 'lesson_completed', 'learner-0042', '2026-03-03T08:00:00.000Z');

SELECT actor_id, COUNT(*) AS events
FROM learning_events
GROUP BY actor_id;
`,
            solution: `CREATE TABLE learning_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  occurred_at TEXT NOT NULL
);

INSERT INTO learning_events (event_id, event_type, actor_id, occurred_at) VALUES
 ('a1', 'lesson_completed', 'learner-0042', '2026-03-02T09:15:00.000Z'),
 ('a2', 'quiz_submitted', 'learner-0042', '2026-03-02T09:40:00.000Z'),
 ('a3', 'lesson_completed', 'learner-0107', '2026-03-02T10:00:00.000Z'),
 ('a1', 'lesson_completed', 'learner-0042', '2026-03-02T09:15:00.000Z'),
 ('a2', 'quiz_submitted', 'learner-0042', '2026-03-02T09:40:00.000Z'),
 ('a4', 'lesson_completed', 'learner-0042', '2026-03-03T08:00:00.000Z')
ON CONFLICT (event_id) DO NOTHING;

SELECT actor_id, COUNT(*) AS events
FROM learning_events
GROUP BY actor_id;
`,
            hints: [
              "Add the conflict clause at the end of the INSERT statement, before the semicolon.",
              "The clause is ON CONFLICT (event_id) DO NOTHING.",
              "It applies to each row of a multi-row VALUES list separately.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A quiz app creates a new UUID for an event each time it retries an upload, instead of when the learner submits.",
              prompt: "What happens when an upload is retried after a lost response?",
              options: [
                "The database recognises the duplicate because the payload content is identical to the first",
                "The retry has a new id, so the primary key misses it and the attempt is stored twice",
                "Nothing: HTTP clients do not retry after a lost response",
                "ON CONFLICT DO NOTHING skips it, because that event's content has already been stored",
              ],
              answer: 1,
              feedback: [
                "A primary key compares ids, not content.",
                "Correct: the id must be created once, with the event, and reused on every retry.",
                "Retries after lost responses are routine; offline queues are built to retry.",
                "There is no conflict, because the ids differ. ON CONFLICT compares the key, not the content.",
              ],
              explain: "Idempotency depends on the id being stable across retries. Generate it when the event is created.",
            },
            {
              type: "single",
              prompt: "Why prefer ON CONFLICT (event_id) DO NOTHING over INSERT OR IGNORE in SQLite?",
              options: [
                "INSERT OR IGNORE does not skip duplicates",
                "ON CONFLICT also deletes the old row",
                "It skips only the uniqueness conflict, so NOT NULL or CHECK failures still raise errors",
                "It is faster",
              ],
              answer: 2,
              feedback: [
                "OR IGNORE does skip duplicates, but also skips other constraint failures silently.",
                "DO NOTHING leaves the existing row untouched.",
                "Correct: malformed events stay visible instead of vanishing.",
                "Speed is not the reason.",
              ],
              explain: "Target the specific conflict you expect, so unexpected errors are still reported.",
            },
          ],
          takeaways: [
            "At-least-once delivery means duplicates are normal; ingestion must be idempotent.",
            "Generate the event id once at creation and insert with ON CONFLICT (event_id) DO NOTHING.",
            "Detect reused ids with different content and dead-letter them.",
            "Without ids, deduplicate on a carefully chosen natural key, for example with ROW_NUMBER.",
          ],
        },
        {
          id: "late-events-clocks-and-time-zones",
          title: "Late events, clocks and time zones",
          objectives: [
            "Explain why events arrive late and out of order and how to keep metrics correct",
            "Detect suspicious timestamps caused by clock skew",
            "Convert UTC timestamps to a learner's local date for day-based metrics and deadlines",
          ],
          body: `Every event has two times: when it happened (\`occurred_at\`, from the producer's clock) and when you received it (\`received_at\`, from your server's clock). In an ideal world they would differ by a fraction of a second. Learning platforms do not live in that world.

## Why events arrive late and out of order

- A learner works through a lesson on a train, offline, and the app uploads the queue the next morning.
- A queue between services backs up during a busy hour at the start of term.
- A partner system sends its statements in a nightly batch.
- A retry succeeds several minutes after the original attempt failed.

So events arrive **late** (long after they happened) and **out of order** (an event that happened later arrives earlier). Two consequences follow.

1. **Never use arrival order as event order.** Sort by \`occurred_at\`, and within one device or session by a sequence number, because two events can share a timestamp.
2. **Yesterday's numbers can change today.** If a daily report for 4 March was computed at midnight, an event for 4 March that arrives on 6 March is missing from it.

## Handling late events in derived metrics

The simplest robust approach is to **recompute a window**: every night, rebuild the daily aggregates for the last N days (say 7) from the events, not just yesterday's. Events later than the window are still stored and appear when the full history is next replayed. Pick N by measuring how late your events actually arrive, which is easy because you store both timestamps.

For incremental processing, track progress by **received** time: "process everything received since my last run". That is why xAPI's \`since\` parameter filters on stored time. Tracking by occurrence time would skip any event that arrives after its occurrence period was processed.

## Clocks lie

\`occurred_at\` comes from a device you do not control. Clocks can be set wrong, drift, or jump when a phone changes network. If \`occurred_at\` is later than \`received_at\`, the event claims to have happened in the future, which proves the device clock is wrong. Do not silently replace the timestamp: keep the original, flag the event, and decide in the metric definition how flagged events are treated.

\`\`\`javascript
function timing(occurredAt, receivedAt) {
  const lagMs = Date.parse(receivedAt) - Date.parse(occurredAt);
  return { lagMs, future: lagMs < -60000 }; // allow one minute of normal skew
}

console.log(timing("2026-03-05T18:05:12.000Z", "2026-03-05T18:05:13.200Z"));
// { lagMs: 1200, future: false }
\`\`\`

## Time zones: store UTC, compute in local time

Store every timestamp in UTC. Then, for anything defined by a learner's calendar (active days, streaks, "submitted on the due date"), convert to the learner's local time zone **at calculation time**.

:::example A deadline at midnight
An assignment is due at the end of 5 March in each learner's local time.

- Learner-0042 in Sydney (UTC+11 in March) submits at 23:30 local time. That is \`2026-03-05T12:30:00Z\`.
- Learner-0107 in New York (UTC-5 in early March) submits at 22:00 local time on 5 March. That is \`2026-03-06T03:00:00Z\`.

A query that takes the UTC date marks learner-0107 as late, although they submitted two hours before their own midnight. Converting to each learner's local date first gives the right answer for both.
:::

Offsets are not fixed: daylight saving time changes them twice a year in many places. Store an IANA time zone name such as \`Europe/London\` or \`Australia/Sydney\` in the learner's settings, not an offset, and use a proper library or the built-in \`Intl\` API to convert. For short exercises a fixed offset is fine, as long as you remember it is a simplification.

:::warning Common mistake
Storing local times without an offset, such as \`2026-03-05 18:05\`. Once events from several time zones are in one table, nobody can tell which instant that was, and the data cannot be repaired. Always store UTC, or a timestamp with an explicit offset.
:::

## Real-world application

Teams usually add a small data-quality report to their event store: the distribution of \`received_at - occurred_at\` per producer, the number of future-dated events, and the number of events older than the recompute window. A sudden jump in any of them is an early warning of a broken app release or an overloaded queue.`,
          keyTerms: [
            {
              term: "Late event",
              definition: "An event received long after it occurred, for example from an offline device.",
            },
            {
              term: "Clock skew",
              definition: "The difference between a device's clock and the true time, which makes producer timestamps unreliable.",
            },
            {
              term: "Recompute window",
              definition: "The number of recent days whose aggregates are rebuilt on each run so late events are included.",
            },
            {
              term: "IANA time zone",
              definition: "A named zone such as Europe/London that includes daylight saving rules, unlike a fixed offset.",
            },
          ],
          resources: [
            {
              title: "Date.prototype.toISOString() (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString",
              note: "Producing UTC ISO 8601 strings in JavaScript",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Classify timing and compute local dates",
            prompt: `Write two functions.

\`classifyTiming(occurredAt, receivedAt, opts)\` returns:

- \`"future"\` if \`occurredAt\` is more than \`opts.maxSkewMs\` milliseconds **after** \`receivedAt\`
- \`"late"\` if \`receivedAt\` is more than \`opts.lateAfterMs\` milliseconds after \`occurredAt\`
- otherwise \`"on_time"\`

\`localDate(isoUtc, offsetMinutes)\` returns the learner's local calendar date as \`"YYYY-MM-DD"\`, where \`offsetMinutes\` is the local offset from UTC (for example \`660\` for UTC+11 and \`-300\` for UTC-5).

The starter compares the timestamps as strings and ignores the offset.`,
            starter: `function classifyTiming(occurredAt, receivedAt, opts) {
  if (occurredAt > receivedAt) return "future";
  return "on_time";
}

function localDate(isoUtc, offsetMinutes) {
  return isoUtc.slice(0, 10);
}
`,
            solution: `function classifyTiming(occurredAt, receivedAt, opts) {
  const lag = Date.parse(receivedAt) - Date.parse(occurredAt);
  if (-lag > opts.maxSkewMs) return "future";
  if (lag > opts.lateAfterMs) return "late";
  return "on_time";
}

function localDate(isoUtc, offsetMinutes) {
  const shifted = new Date(Date.parse(isoUtc) + offsetMinutes * 60000);
  return shifted.toISOString().slice(0, 10);
}
`,
            tests: [
              {
                name: "small skew is tolerated",
                check: "classifyTiming('2026-03-05T18:05:30.000Z', '2026-03-05T18:05:00.000Z', {maxSkewMs:60000, lateAfterMs:3600000}) === 'on_time'",
              },
              {
                name: "an event more than the skew in the future is flagged",
                check: "classifyTiming('2026-03-05T18:10:00.000Z', '2026-03-05T18:05:00.000Z', {maxSkewMs:60000, lateAfterMs:3600000}) === 'future'",
              },
              {
                name: "an event uploaded the next day is late",
                check: "classifyTiming('2026-03-04T21:00:00.000Z', '2026-03-05T08:00:00.000Z', {maxSkewMs:60000, lateAfterMs:3600000}) === 'late'",
              },
              {
                name: "UTC+11 moves an evening UTC time to the next local day",
                check: "localDate('2026-03-05T14:30:00.000Z', 660) === '2026-03-06'",
              },
              {
                name: "UTC-5 keeps a late-night submission on the local due date",
                check: "localDate('2026-03-06T03:00:00.000Z', -300) === '2026-03-05' && localDate('2026-03-05T12:30:00.000Z', 660) === '2026-03-05'",
              },
            ],
            hints: [
              "Convert both timestamps with Date.parse and subtract to get the lag in milliseconds.",
              "A negative lag means the event claims to be in the future.",
              "For localDate, add offsetMinutes * 60000 milliseconds to the UTC time, then take the date part of toISOString().",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A nightly job computes daily active learners for yesterday only. On 6 March, an offline app uploads 300 events that occurred on 4 March.",
              prompt: "What happens, and what is a robust fix?",
              options: [
                "Nothing: the job counts events by received date, which is correct for daily activity",
                "The events are counted on 6 March, which is fine because they arrived then",
                "The late events should be rejected as invalid, because their occurredAt is two days old",
                "4 March stays too low; recompute recent days each night",
              ],
              answer: 3,
              feedback: [
                "Counting by received date would assign learning to the wrong day.",
                "The learners were active on 4 March, not 6 March.",
                "Late events are valid; they just arrived late. Rejecting them loses real learning activity.",
                "Correct: a recompute window over the last several days lets late events land on the day they occurred.",
              ],
              explain: "Day-based metrics should use occurrence time and be recomputed over a window long enough to catch most late events.",
            },
            {
              type: "single",
              prompt: "Why store an IANA time zone name such as Europe/London for a learner rather than a fixed offset such as +00:00?",
              options: [
                "Offsets change with daylight saving time, and the zone name includes those rules",
                "UTC offsets are only used in xAPI",
                "Zone names are shorter",
                "Offsets cannot be stored in a database",
              ],
              answer: 0,
              feedback: [
                "Correct: London is UTC+0 in winter and UTC+1 in summer.",
                "Offsets are a general timestamp concept.",
                "Length is not the reason.",
                "Offsets can be stored; they are just not enough.",
              ],
              explain: "A named zone lets your code apply the right offset for each date, including daylight saving changes.",
            },
          ],
          takeaways: [
            "Events arrive late and out of order; sort by occurrence time and sequence, never by arrival.",
            "Recompute recent aggregates over a window, and process incrementally by received time.",
            "Flag future-dated events from skewed clocks rather than silently changing them.",
            "Store UTC; compute calendar-based metrics in the learner's IANA time zone.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "sql",
            prompt: "This query should list learner-0042's events in the order they happened, but late uploads appear in the wrong place. Click the faulty line.",
            code: `SELECT event_id, event_type, occurred_at
FROM learning_events
WHERE actor_id = 'learner-0042'
ORDER BY received_at;`,
            answerLine: 4,
            fix: "ORDER BY occurred_at;",
            explain: "received_at is arrival order, which differs from occurrence order whenever events arrive late. Sort by occurred_at, with a sequence number as a tie-breaker if you have one.",
          },
          {
            type: "fill",
            prompt: "Complete the idempotent insert: INSERT INTO learning_events (...) VALUES (...) ON CONFLICT (event_id) DO ____;",
            accept: ["NOTHING", "nothing"],
            explain: "DO NOTHING skips a row whose event_id already exists and leaves the stored row unchanged.",
          },
          {
            type: "multi",
            prompt: "Which practices keep a learning events table trustworthy? Select all that apply.",
            options: [
              "Give the ingestion role INSERT and SELECT but not UPDATE or DELETE",
              "Normalise every timestamp to the same UTC ISO 8601 format before storing",
              "Update the JSON payload when a score was wrong",
              "Store local times without offsets to match what learners saw",
              "Index (actor_id, occurred_at) for per-learner timelines",
            ],
            answers: [0, 1, 4],
            feedback: [
              "Yes: permissions make append-only a rule, not a hope.",
              "Yes: consistent formats keep text comparison and sorting correct.",
              "No: corrections are new events; the payload stays as accepted.",
              "No: local times without offsets cannot be compared or repaired.",
              "Yes: it serves a very common query pattern.",
            ],
            explain: "Append-only permissions, consistent UTC timestamps and query-driven indexes keep the store reliable.",
          },
          {
            type: "scenario",
            scenario: "A legacy import without event ids is deduplicated on the natural key (actor_id, object_id). A teacher reports that learners' second and third quiz attempts have disappeared.",
            prompt: "What went wrong?",
            options: [
              "Repeat attempts are dropped by design, because only the latest attempt counts as evidence",
              "The key (actor_id, object_id) is too coarse, so real repeat attempts were merged",
              "Window functions cannot deduplicate rows reliably, so ROW_NUMBER dropped the attempts",
              "The import should have used INSERT OR IGNORE",
            ],
            answer: 1,
            feedback: [
              "Repeat attempts are real, valuable data; nothing in the design discards them.",
              "Correct: genuine repeat attempts share actor and object. A natural key must identify one real-world action, so it needs event type and occurrence time as well.",
              "ROW_NUMBER is a standard way to deduplicate; it did what the key told it to.",
              "OR IGNORE would not fix the key and would hide other errors.",
            ],
            explain: "Choose natural keys carefully and inspect samples: too coarse merges real events, too fine misses duplicates.",
          },
          {
            type: "single",
            prompt: "A learner in UTC-5 submits at 22:00 local time on the due date. In UTC that is 03:00 the next day. How should the platform decide whether the submission was on time?",
            options: [
              "Use the server's local time zone for every learner, so all deadlines are judged the same way",
              "Ask the learner to resubmit before UTC midnight, since stored times are UTC",
              "Check it against the due date in the learner's own time zone",
              "Compare the UTC date of the submission with the due date, since UTC is what is stored",
            ],
            answer: 2,
            feedback: [
              "The server's zone is arbitrary for learners elsewhere.",
              "The platform should handle time zones, not the learner.",
              "Correct: convert the UTC timestamp to the learner's zone. Deadlines defined in local time must be checked in local time.",
              "The UTC date is the next day, so this marks an on-time submission as late.",
            ],
            explain: "Store UTC, but evaluate calendar-based rules in the learner's own time zone.",
          },
          {
            type: "order",
            prompt: "Put these steps for processing an incoming batch of events in order.",
            items: [
              "Validate each event and quarantine failures",
              "Normalise occurred_at to UTC ISO 8601 and stamp received_at",
              "Flag events whose occurred_at is later than their received_at by more than the allowed skew",
              "Insert with ON CONFLICT (event_id) DO NOTHING",
              "Recompute aggregates for the recent window that the events fall into",
            ],
            explain: "Validation comes first. The future check compares occurred_at with received_at, so received_at must be stamped before it. Inserts are idempotent, and derived aggregates are refreshed afterwards.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why incremental processing of events should track received time rather than occurrence time.",
            modelAnswer: "Events can arrive long after they happened. If a job processes \"everything that occurred since my last run\", an event that occurred before the last run but arrived after it will never be processed. Tracking \"everything received since my last run\" picks up late events, and the event's occurrence time is then used to place it on the right day.",
            keyPoints: [
              "Late events occur before the last run but arrive after it",
              "Tracking by occurrence time skips them",
              "Received time drives processing; occurrence time drives placement in metrics",
            ],
          },
        ],
      },
    },
    {
      id: "metrics-and-governance",
      title: "Deriving metrics and governing the data",
      summary: "Derive attempts, best score, completion and active days in JavaScript and SQL, question time on task, and document, govern and retain event data.",
      lessons: [
        {
          id: "deriving-learner-metrics-in-js",
          title: "Deriving learner metrics in JavaScript",
          objectives: [
            "Write precise definitions for attempts, best score, completion and active days",
            "Implement those metrics as a deterministic projection over events",
            "Explain what each metric does and does not tell you about learning",
          ],
          body: `Metrics are where event data meets teachers, learners and managers. A number on a dashboard looks authoritative, so its definition must be precise enough that two developers, or a JavaScript function and a SQL query, would always produce the same value from the same events. That precision lives in a **metric definition**, written before any code.

## Writing definitions

| Metric | Definition for this course |
|---|---|
| Attempts | number of \`quiz_submitted\` events for the final quiz, after applying voids |
| Best score | highest \`score / maxScore\` among those attempts, as a whole-number percentage; null if none |
| Completion | every required lesson has a \`lesson_completed\` event **and** at least one final-quiz attempt has \`success: true\` |
| Active days | number of distinct dates, in the learner's local time zone, with at least one learning event (\`lesson_completed\`, \`quiz_submitted\` or \`item_answered\`) |

Each line answers questions that would otherwise be settled by accident in code. Are abandoned attempts attempts? (Here, no: only submissions count.) Does opening the course count as activity? (Here, no: only learning events do, so a learner who logs in and leaves is not counted.) Which day does a submission at 23:30 belong to? (The learner's local day.) Record these choices in the data dictionary next to the metric, which the last lesson of this module covers.

## A metric is a projection

Everything from module 1 applies. A metric is a deterministic function of the events: same events in, same number out, whatever the array order and whenever it runs. That means sorting where order matters, using occurrence time rather than arrival time, applying compensating events, and taking the time zone as a parameter rather than reading the server's.

:::example Active days for learner-0042
\`\`\`javascript
const LEARNING = new Set(["lesson_completed", "quiz_submitted", "item_answered"]);

function localDate(iso, offsetMinutes) {
  return new Date(Date.parse(iso) + offsetMinutes * 60000).toISOString().slice(0, 10);
}

function activeDays(events, offsetMinutes) {
  const days = new Set();
  for (const e of events) {
    if (LEARNING.has(e.eventType)) days.add(localDate(e.occurredAt, offsetMinutes));
  }
  return days.size;
}

const events = [
  { eventType: "page_viewed", occurredAt: "2026-03-01T08:00:00.000Z" },
  { eventType: "lesson_completed", occurredAt: "2026-03-02T09:15:00.000Z" },
  { eventType: "quiz_submitted", occurredAt: "2026-03-02T20:40:00.000Z" },
  { eventType: "item_answered", occurredAt: "2026-03-05T13:30:00.000Z" },
];
console.log(activeDays(events, 0));   // 2 (2 and 5 March)
console.log(activeDays(events, 660)); // 3 (2, 3 and 6 March in UTC+11)
\`\`\`

The same four events give two different answers depending on the learner's time zone. Neither is wrong. What would be wrong is computing it without deciding.
:::

## What the numbers mean

- **Attempts** count tries, not effort. Several attempts can mean healthy practice on a low-stakes quiz or struggle on a hard one. Read them alongside scores.
- **Best score** rewards the learner's best demonstration, which suits mastery-oriented courses. Some courses grade on the latest or average attempt instead. That is a policy choice, and gradebook policy is the subject of [Gradebook Workflow Design](#/course/gradebook-workflow-design).
- **Completion** is only as meaningful as its rule. "Opened every page" and "completed every lesson and passed the final quiz" are both called completion on different platforms.
- **Active days** measure presence on the platform, not learning. Learners who study from a printed handout or a borrowed device look inactive.

Teams that compute metrics in both a JavaScript service (for the learner's own dashboard) and SQL (for institutional reports) keep a shared set of fixture events with expected results. Both implementations are tested against the same fixtures, so a change in one that is not made in the other fails a test instead of showing two different numbers to two different people.

:::warning Common mistake
Ranking or rewarding individual learners on activity metrics such as active days. Learners quickly learn to log in briefly every day, the metric stops measuring anything, and those with less reliable access to devices are penalised. Use activity metrics to spot learners who might need support and to improve course design, alongside a conversation, not as a grade.
:::`,
          keyTerms: [
            {
              term: "Metric definition",
              definition: "A precise written rule stating which events a metric uses and how it handles edge cases.",
            },
            {
              term: "Active day",
              definition: "A local calendar date on which a learner produced at least one defined learning event.",
            },
            {
              term: "Fixture",
              definition: "A fixed set of sample events with known expected results, used to test metric implementations.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Summarise a learner's progress",
            prompt: `Write \`learnerSummary(events, course, offsetMinutes)\`. \`course\` is \`{ requiredLessons: [...lesson ids], finalQuizId }\`. Events look like \`{ eventType, object: { id }, result?, occurredAt }\`. Return:

- \`attempts\`: the number of \`quiz_submitted\` events whose \`object.id\` is \`course.finalQuizId\`
- \`bestPercent\`: the best \`Math.round(score / maxScore * 100)\` among those attempts, or \`null\` if there are none
- \`completed\`: \`true\` when every required lesson has a \`lesson_completed\` event and at least one final-quiz attempt has \`result.success === true\`
- \`activeDays\`: the number of distinct local dates (using \`offsetMinutes\`) with a \`lesson_completed\`, \`quiz_submitted\` or \`item_answered\` event

Assume voided attempts have already been removed from \`events\`.

The starter counts every event as an attempt and uses UTC dates for all event types.`,
            starter: `function learnerSummary(events, course, offsetMinutes) {
  const days = new Set(events.map((e) => e.occurredAt.slice(0, 10)));
  return { attempts: events.length, bestPercent: null, completed: false, activeDays: days.size };
}
`,
            solution: `const LEARNING = new Set(["lesson_completed", "quiz_submitted", "item_answered"]);

function localDate(iso, offsetMinutes) {
  return new Date(Date.parse(iso) + offsetMinutes * 60000).toISOString().slice(0, 10);
}

function learnerSummary(events, course, offsetMinutes) {
  const done = new Set();
  const days = new Set();
  let attempts = 0;
  let bestPercent = null;
  let passed = false;
  for (const e of events) {
    if (LEARNING.has(e.eventType)) days.add(localDate(e.occurredAt, offsetMinutes));
    if (e.eventType === "lesson_completed") done.add(e.object.id);
    if (e.eventType === "quiz_submitted" && e.object.id === course.finalQuizId) {
      attempts += 1;
      const pct = Math.round((e.result.score / e.result.maxScore) * 100);
      if (bestPercent === null || pct > bestPercent) bestPercent = pct;
      if (e.result.success === true) passed = true;
    }
  }
  const completed = passed && course.requiredLessons.every((id) => done.has(id));
  return { attempts, bestPercent, completed, activeDays: days.size };
}
`,
            tests: [
              {
                name: "counts only final-quiz submissions as attempts",
                check: "(() => { const ev = [{eventType:'quiz_submitted',object:{id:'final'},result:{score:6,maxScore:10,success:false},occurredAt:'2026-03-02T09:40:00.000Z'},{eventType:'quiz_submitted',object:{id:'practice'},result:{score:10,maxScore:10,success:true},occurredAt:'2026-03-02T09:50:00.000Z'},{eventType:'lesson_completed',object:{id:'l1'},occurredAt:'2026-03-01T09:00:00.000Z'}]; return learnerSummary(ev, {requiredLessons:['l1'],finalQuizId:'final'}, 0).attempts === 1; })()",
              },
              {
                name: "bestPercent is the best final-quiz score, or null",
                check: "(() => { const ev = [{eventType:'quiz_submitted',object:{id:'final'},result:{score:6,maxScore:10,success:false},occurredAt:'2026-03-02T09:40:00.000Z'},{eventType:'quiz_submitted',object:{id:'final'},result:{score:9,maxScore:10,success:true},occurredAt:'2026-03-05T18:05:00.000Z'}]; return learnerSummary(ev, {requiredLessons:[],finalQuizId:'final'}, 0).bestPercent === 90 && learnerSummary([], {requiredLessons:[],finalQuizId:'final'}, 0).bestPercent === null; })()",
              },
              {
                name: "completion needs every required lesson and a passing attempt",
                check: "(() => { const c = {requiredLessons:['l1','l2'],finalQuizId:'final'}; const pass = {eventType:'quiz_submitted',object:{id:'final'},result:{score:8,maxScore:10,success:true},occurredAt:'2026-03-05T18:00:00.000Z'}; const l1 = {eventType:'lesson_completed',object:{id:'l1'},occurredAt:'2026-03-01T09:00:00.000Z'}; const l2 = {eventType:'lesson_completed',object:{id:'l2'},occurredAt:'2026-03-02T09:00:00.000Z'}; return learnerSummary([l1, pass], c, 0).completed === false && learnerSummary([l1, l2, pass], c, 0).completed === true; })()",
              },
              {
                name: "a failed final quiz does not complete the course",
                check: "(() => { const c = {requiredLessons:['l1'],finalQuizId:'final'}; return learnerSummary([{eventType:'lesson_completed',object:{id:'l1'},occurredAt:'2026-03-01T09:00:00.000Z'},{eventType:'quiz_submitted',object:{id:'final'},result:{score:4,maxScore:10,success:false},occurredAt:'2026-03-02T09:00:00.000Z'}], c, 0).completed === false; })()",
              },
              {
                name: "active days use local dates and ignore non-learning events",
                check: "(() => { const ev = [{eventType:'page_viewed',object:{id:'p'},occurredAt:'2026-03-01T08:00:00.000Z'},{eventType:'lesson_completed',object:{id:'l1'},occurredAt:'2026-03-02T09:15:00.000Z'},{eventType:'item_answered',object:{id:'i1'},occurredAt:'2026-03-02T20:40:00.000Z'}]; const c = {requiredLessons:[],finalQuizId:'final'}; return learnerSummary(ev, c, 0).activeDays === 1 && learnerSummary(ev, c, 660).activeDays === 2; })()",
              },
            ],
            hints: [
              "Loop once over the events and update all four results as you go.",
              "Use a Set of local date strings for active days, built with the localDate helper from the lesson.",
              "completed is passed && course.requiredLessons.every((id) => done.has(id)).",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Two dashboards show different completion rates for the same course: 82 per cent in the learner app and 64 per cent in the institutional report.",
              prompt: "What is the most likely cause, and the fix?",
              options: [
                "The learner app should be switched off",
                "One database is corrupted and must be restored from the last backup before both dashboards agree",
                "Completion rates naturally vary between dashboards because each one refreshes at a different time",
                "The implementations apply different completion rules; agree one definition and test both",
              ],
              answer: 3,
              feedback: [
                "Removing the dashboard does not fix the definition problem.",
                "Corruption is possible but much less likely than differing definitions.",
                "Refresh lag can cause small, temporary gaps, but not 82 against 64 over the same events.",
                "Correct: an unwritten definition invites each implementation to decide edge cases differently. Test both against shared fixtures.",
              ],
              explain: "A shared written definition and shared test fixtures keep implementations in agreement.",
            },
          ],
          takeaways: [
            "Write a precise definition for every metric before implementing it.",
            "Metrics are deterministic projections: sort by occurrence, apply corrections and take the time zone as a parameter.",
            "Attempts, best score, completion and active days each answer a narrow question; none measures learning by itself.",
            "Test every implementation of a metric against the same fixtures.",
          ],
        },
        {
          id: "deriving-metrics-in-sql",
          title: "Deriving metrics in SQL",
          objectives: [
            "Write SQL for attempts, best score, completion and active days over an events table",
            "Use common table expressions and window functions for multi-step metrics",
            "Join derived metrics to reference data such as course titles",
          ],
          body: `Institutional reports usually come from SQL, run over the events table or over projections built from it. The definitions from the previous lesson carry over exactly. Only the language changes.

The examples read three tables:

- \`learning_events\` is the append-only table from module 6.
- \`quiz_events\` is a projection of the quiz events, with the score fields promoted to columns to keep the SQL readable.
- \`lesson_events\` is a projection of the lesson events, with the lesson's id in a \`lesson_id\` column.

To query \`learning_events\` directly for scores, you would write \`json_extract(payload, '$.result.score')\` instead.

## Attempts and best score

Attempts are a count and best score is a maximum, both grouped per learner and course. These queries assume the table holds only each course's final quiz. If it also held practice quizzes, you would add a quiz id column and filter on the final quiz.

\`\`\`sql
SELECT actor_id, course_code,
       COUNT(*) AS attempts,
       ROUND(MAX(score * 100.0 / max_score)) AS best_pct
FROM quiz_events
WHERE event_type = 'quiz_submitted'
GROUP BY actor_id, course_code;
\`\`\`

Multiplying by \`100.0\` rather than \`100\` forces decimal arithmetic. Voided attempts must be excluded first; if voids are separate events, a \`NOT EXISTS\` subquery or an anti-join against the voiding events does that.

## Completion with HAVING

"Completed every required lesson" becomes "has as many distinct completed lessons as there are required lessons":

\`\`\`sql
SELECT actor_id
FROM lesson_events
WHERE event_type = 'lesson_completed'
  AND lesson_id IN ('l1', 'l2', 'l3')
GROUP BY actor_id
HAVING COUNT(DISTINCT lesson_id) = 3;
\`\`\`

This is only the lessons half of completion. The full definition also requires, for example with \`EXISTS\`, a final-quiz attempt whose \`success\` is true.

\`DISTINCT\` matters: a learner who completes lesson 1 three times must not count as having completed three lessons. In a real schema, required lessons come from a table, and the number 3 from a subquery, rather than being typed in.

## Active days in local time

SQLite's \`date()\` function accepts ISO 8601 strings with a trailing \`Z\` and modifiers such as \`'+660 minutes'\`:

\`\`\`sql
SELECT actor_id,
       COUNT(DISTINCT date(occurred_at, '+660 minutes')) AS active_days
FROM learning_events
WHERE event_type IN ('lesson_completed', 'quiz_submitted', 'item_answered')
GROUP BY actor_id;
\`\`\`

A fixed modifier only suits learners who share one offset that does not change. For mixed time zones, join a table of learner settings and convert with the database's time zone support (PostgreSQL's \`AT TIME ZONE\` with an IANA zone name), or compute local dates at ingestion and store them alongside the UTC time.

## Multi-step metrics with CTEs and window functions

Some questions need several steps. "On which attempt did each learner first pass?" needs attempts numbered in time order, then the first passing one:

:::example Attempt number of the first pass
\`\`\`sql
WITH ordered AS (
  SELECT actor_id, course_code, score, max_score,
         ROW_NUMBER() OVER (
           PARTITION BY actor_id, course_code
           ORDER BY occurred_at
         ) AS attempt_no
  FROM quiz_events
  WHERE event_type = 'quiz_submitted'
)
SELECT actor_id, course_code, MIN(attempt_no) AS first_passing_attempt
FROM ordered
WHERE score * 1.0 / max_score >= 0.7
GROUP BY actor_id, course_code;
\`\`\`

The common table expression \`ordered\` numbers each learner's attempts per course by occurrence time, not arrival time. The outer query keeps passing attempts and takes the smallest number. Learners who never passed do not appear, which a report should state explicitly rather than leave the reader to infer.
:::

## Joining reference data

Events hold ids, so reports join reference tables for labels. In this lesson's exercise, the events carry course codes that match the \`courses\` table of the sample \`school\` database, so you can report by course title without copying titles into events.

:::warning Common mistake
Averaging every attempt when the question is about learners. \`AVG(score)\` over all rows gives learners who made five attempts five times the weight of learners who made one. Aggregate per learner first (for example, best score per learner), then average those values. A CTE makes the two levels explicit.
:::

## Real-world application

Many teams turn each metric query into a view or a scheduled job that writes a projection table, such as \`learner_course_metrics\`, with one row per learner and course. Dashboards read that table. Because the queries are rebuilt from events, changing a definition means editing one query and rerunning it, and the shared fixtures from the previous lesson confirm that SQL and JavaScript still agree.`,
          keyTerms: [
            {
              term: "Common table expression (CTE)",
              definition: "A named subquery introduced with WITH, used to build a query in readable steps.",
            },
            {
              term: "Window function",
              definition: "A function such as ROW_NUMBER that computes a value over a set of related rows without collapsing them.",
            },
            {
              term: "Anti-join",
              definition: "A query pattern that keeps rows with no match in another table, often written with NOT EXISTS.",
            },
          ],
          exercise: {
            type: "code",
            language: "sql",
            dataset: "school",
            title: "Average best score per course",
            prompt: `The starter creates \`quiz_events\` for synthetic learners. Its \`course_code\` values match \`courses.code\` in the school dataset.

Write a query that returns, for each course with quiz submissions:

1. the course \`title\` (from \`courses\`)
2. the number of distinct learners who submitted the quiz, as \`learners\`
3. the average of each learner's **best** percentage (\`score * 100.0 / max_score\`), rounded to 1 decimal place, as \`avg_best_pct\`

Only count \`quiz_submitted\` events. The starter averages every attempt and counts rows, which over-weights learners with many attempts.`,
            starter: `CREATE TABLE quiz_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  course_code TEXT NOT NULL,
  score REAL,
  max_score REAL,
  occurred_at TEXT NOT NULL
);

INSERT INTO quiz_events VALUES
 ('q1', 'quiz_submitted', 'learner-0042', 'CS101', 6, 10, '2026-03-02T09:40:00.000Z'),
 ('q2', 'quiz_submitted', 'learner-0042', 'CS101', 9, 10, '2026-03-05T18:05:12.000Z'),
 ('q3', 'quiz_submitted', 'learner-0107', 'CS101', 8, 10, '2026-03-03T11:00:00.000Z'),
 ('q4', 'quiz_submitted', 'learner-0042', 'MA101', 12, 20, '2026-03-04T10:00:00.000Z'),
 ('q5', 'quiz_submitted', 'learner-0215', 'MA101', 15, 20, '2026-03-04T12:00:00.000Z'),
 ('q6', 'quiz_submitted', 'learner-0215', 'MA101', 18, 20, '2026-03-06T08:30:00.000Z'),
 ('q7', 'lesson_completed', 'learner-0107', 'MA101', NULL, NULL, '2026-03-06T09:00:00.000Z');

SELECT c.title, COUNT(*) AS learners, ROUND(AVG(q.score * 100.0 / q.max_score), 1) AS avg_best_pct
FROM quiz_events q
JOIN courses c ON c.code = q.course_code
GROUP BY c.title;
`,
            solution: `CREATE TABLE quiz_events (
  event_id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  course_code TEXT NOT NULL,
  score REAL,
  max_score REAL,
  occurred_at TEXT NOT NULL
);

INSERT INTO quiz_events VALUES
 ('q1', 'quiz_submitted', 'learner-0042', 'CS101', 6, 10, '2026-03-02T09:40:00.000Z'),
 ('q2', 'quiz_submitted', 'learner-0042', 'CS101', 9, 10, '2026-03-05T18:05:12.000Z'),
 ('q3', 'quiz_submitted', 'learner-0107', 'CS101', 8, 10, '2026-03-03T11:00:00.000Z'),
 ('q4', 'quiz_submitted', 'learner-0042', 'MA101', 12, 20, '2026-03-04T10:00:00.000Z'),
 ('q5', 'quiz_submitted', 'learner-0215', 'MA101', 15, 20, '2026-03-04T12:00:00.000Z'),
 ('q6', 'quiz_submitted', 'learner-0215', 'MA101', 18, 20, '2026-03-06T08:30:00.000Z'),
 ('q7', 'lesson_completed', 'learner-0107', 'MA101', NULL, NULL, '2026-03-06T09:00:00.000Z');

WITH best AS (
  SELECT actor_id, course_code, MAX(score * 100.0 / max_score) AS best_pct
  FROM quiz_events
  WHERE event_type = 'quiz_submitted'
  GROUP BY actor_id, course_code
)
SELECT c.title, COUNT(*) AS learners, ROUND(AVG(b.best_pct), 1) AS avg_best_pct
FROM best b
JOIN courses c ON c.code = b.course_code
GROUP BY c.title;
`,
            hints: [
              "First build a CTE with one row per learner and course holding MAX(score * 100.0 / max_score).",
              "Filter to event_type = 'quiz_submitted' inside the CTE.",
              "Then join the CTE to courses on code and use COUNT(*) and ROUND(AVG(...), 1) per title.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why does the completion query use COUNT(DISTINCT lesson_id) rather than COUNT(*)?",
              options: [
                "Repeated completions of one lesson would be counted as several lessons",
                "COUNT(*) ignores rows where lesson_id is NULL, so incomplete lessons would be missed",
                "COUNT(*) cannot be combined with GROUP BY learner, so the query would fail to run",
                "DISTINCT makes the query faster because the database can then use the lesson index",
              ],
              answer: 0,
              feedback: [
                "Correct: repeated completions are normal, and only distinct lessons count towards the rule.",
                "COUNT(*) counts rows, including those with NULLs.",
                "COUNT(*) works with GROUP BY; it just counts the wrong thing here.",
                "DISTINCT is about correctness, not speed; it usually adds work.",
              ],
              explain: "The rule is about distinct lessons, so the count must be distinct too.",
            },
          ],
          takeaways: [
            "The metric definitions are the same in SQL; only the language changes.",
            "Use HAVING COUNT(DISTINCT ...) for \"completed all of\" rules.",
            "Use CTEs and window functions such as ROW_NUMBER for multi-step metrics like first passing attempt.",
            "Aggregate per learner before averaging across learners, and join reference tables for labels.",
          ],
        },
        {
          id: "why-time-on-task-misleads",
          title: "Why naive time on task misleads",
          objectives: [
            "Explain how naive time-on-task calculations are produced from events",
            "Identify the specific ways those calculations mislead",
            "Choose more honest ways to use and report time estimates",
          ],
          body: `"How long did learners spend on this course?" sounds like the simplest question in learning analytics. It is one of the easiest to answer badly. Event data records moments, not durations, so every time-on-task figure is an *estimate* built on assumptions about what happened between events. When those assumptions are hidden, the number misleads.

## How naive time on task is computed

The two common methods are:

1. **Session span**: the time between the first and last event in a session.
2. **Sum of gaps**: the time between each pair of consecutive events, added up.

Both treat the time between two events as time spent learning. Here is what that assumption gets wrong.

## Five ways it misleads

- **Idle time counts as study.** A lesson left open in a tab over lunch, or overnight, adds hours. Nothing in the events distinguishes reading carefully from making a sandwich.
- **The last activity has no end.** After a learner's final event in a session, there is no next event, so the time spent on that last page is unknown. Methods either ignore it (undercounting) or guess.
- **Learning happens off the platform.** Reading a printed handout, working on paper, talking to a classmate or watching a lecture in person leaves no events at all.
- **Time is ambiguous.** A long time on a quiz can mean careful thought, confusion or distraction. A short time can mean mastery or guessing. Without other evidence, time alone does not say which.
- **It invites gaming.** If time on the platform affects grades or reports to employers, learners leave tabs open, and the measure stops meaning even the little it did. This is a well-known pattern: a measure that becomes a target tends to stop being a good measure.

## Capping gaps is a choice, not a fix

A common refinement is to cap each gap, treating anything longer than a threshold such as 30 minutes as idle. That removes the overnight tab, but the threshold is arbitrary, and the result is very sensitive to it.

:::example The same events, three answers
Learner-0042's events in one session were at 09:00, 09:04, 09:10, 11:40 and 11:43.

| Method | Gaps counted | Estimated time |
|---|---|---|
| Sum of gaps, no cap | 4 + 6 + 150 + 3 | 163 minutes |
| Cap at 30 minutes | 4 + 6 + 30 + 3 | 43 minutes |
| Cap at 5 minutes | 4 + 5 + 5 + 3 | 17 minutes |

The learner did one thing. The estimate ranges from 17 minutes to nearly three hours depending on a parameter that nobody may have documented. And none of the methods knows whether the 150-minute gap was a break, a long read of the lesson, or time spent working on paper.
:::

Standards do not make this problem go away. xAPI's \`result.duration\` and the time-based use metrics described in Caliper still depend on how the sending application measured time, and an application can only measure what it observes.

## More honest uses of time data

- **Use it for course design, not for judging individuals.** "Learners typically spend much longer on lesson 4 than on its neighbours" is a useful prompt to look at lesson 4. "Amara (synthetic) spent 43 minutes" is not a fair basis for any decision about Amara.
- **Report method and uncertainty.** State the method and cap, show medians and ranges rather than precise totals, and show how the result changes with the cap.
- **Prefer outcome measures** such as completion, mastery of objectives and quality of work for questions about learning.
- **Ask learners.** Short workload surveys capture study off the platform, and they treat learners as participants rather than subjects.
- **Do not add surveillance to "fix" it.** Activity heartbeats, focus tracking and webcams do not reveal attention reliably, and they cost privacy and trust. Module 2's minimisation principle applies here too.

:::warning Common mistake
Presenting "average time on course: 6.4 hours" on a dashboard with no method attached. Readers will assume it is a measurement, not an estimate built on an undocumented cap, and they may make staffing, credit or workload decisions on it.
:::

## Real-world application

When a course team needs workload estimates, for example to check that a module fits its credit value, a defensible approach combines a documented, capped estimate from events (reported as a range), a short learner workload survey, and the designers' own expectations. Where the three disagree, that disagreement is itself the finding.`,
          keyTerms: [
            {
              term: "Time on task",
              definition: "An estimate of how long a learner spent on an activity, derived from events or client-side timers.",
            },
            {
              term: "Idle cap",
              definition: "A threshold above which a gap between events is treated as idle time rather than activity.",
            },
            {
              term: "Session span",
              definition: "The time between the first and last event of a session, a naive and usually inflated estimate of activity.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Predict naive and capped time",
            language: "javascript",
            code: `const times = ["09:00", "09:04", "09:10", "11:40", "11:43"];

function minutes(t) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

let naive = 0;
let capped = 0;
for (let i = 1; i < times.length; i++) {
  const gap = minutes(times[i]) - minutes(times[i - 1]);
  naive += gap;
  capped += Math.min(gap, 20);
}
console.log(naive, capped);`,
            prompt: "This code sums the gaps between one session's events, once without a cap and once with a 20-minute cap. What does it print?",
            accept: ["163 33"],
            explain: "The gaps are 4, 6, 150 and 3 minutes. Without a cap they sum to 163. With a 20-minute cap the 150-minute gap becomes 20, giving 4 + 6 + 20 + 3 = 33. Changing one parameter changes the estimate fivefold.",
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these are reasons that naive time on task misleads? Select all that apply.",
              options: [
                "Idle time between events is counted as study",
                "Learning off the platform produces no events",
                "The time spent after the last event of a session is unknown",
                "Events carry no timestamps",
                "A long time can mean careful thought, confusion or distraction",
              ],
              answers: [0, 1, 2, 4],
              feedback: [
                "Yes: an open tab looks identical to active reading.",
                "Yes: paper, discussion and printed materials are invisible.",
                "Yes: there is no next event to measure against.",
                "No: the problem is not missing timestamps but what happens between them.",
                "Yes: time alone does not say why it was long.",
              ],
              explain: "Events record moments. Time estimates depend on assumptions about the gaps, which events cannot confirm.",
            },
            {
              type: "scenario",
              scenario: "A manager wants to use time on platform as 10 per cent of each learner's grade, to reward effort.",
              prompt: "What is the best advice?",
              options: [
                "Agree, and add webcam monitoring to confirm attention",
                "Advise against it: the estimate cannot tell effort from idle time, and grading it rewards leaving tabs open",
                "Agree, because more time always means more learning",
                "Agree, but use a 30-minute cap so it is accurate",
              ],
              answer: 1,
              feedback: [
                "Surveillance is invasive and still does not measure learning.",
                "Correct: the measure is unreliable and turning it into a target makes it worse. Use time data for course design instead.",
                "Time and learning are not reliably related.",
                "A cap changes the number but does not make it a measure of effort.",
              ],
              explain: "Time estimates are not fit for judging individuals. Use them, with stated methods, to improve courses.",
            },
          ],
          takeaways: [
            "Events record moments; time on task is always an estimate built on assumptions about the gaps.",
            "Idle time, the unknown last activity, off-platform learning and ambiguity all distort naive estimates.",
            "Idle caps are arbitrary and results are highly sensitive to them, so state the method and show ranges.",
            "Use time estimates for course design, not for grading or judging individuals, and never add surveillance to sharpen them.",
          ],
        },
        {
          id: "data-dictionary-governance-retention",
          title: "Data dictionaries, governance and retention",
          objectives: [
            "Write data dictionary entries for event fields and metrics",
            "Describe the governance roles and processes that keep event data trustworthy",
            "Implement retention rules for event types in JavaScript",
          ],
          body: `Schemas tell machines what an event looks like. People need more: what each field means, where it comes from, why it is collected, who may see it and how long it is kept. That is the job of a **data dictionary**, and keeping it accurate is part of **data governance**: the roles, rules and routines that decide how data is collected, used, protected and deleted.

## Data dictionary entries

A good entry answers the questions an analyst, an auditor and a new developer will ask:

| Field | Type | Required | Meaning | Source | Purpose | Sensitivity | Retention | Since |
|---|---|---|---|---|---|---|---|---|
| \`actor.id\` | string, \`learner-NNNN\` | yes | pseudonymous learner id | account service | link a learner's events | personal (pseudonymous) | with the event | 1.0 |
| \`result.score\` | number, 0 or more | yes | raw marks awarded | quiz service | progress, item analysis | personal | with the event | 1.0 |
| \`result.hintsUsed\` | integer, 0 or more | no | hints opened before submitting | quiz service | evaluate hint design | personal | with the event | 1.1 |

Metrics get entries too, with the written definition from earlier in this module, the events they use and the people they are shown to.

Keep the dictionary next to the schemas, in version control, and generate as much as possible from the schemas themselves. JSON Schema's \`title\` and \`description\` keywords are annotations made for exactly this, and recent drafts also include a \`deprecated\` annotation for fields that are on their way out. A review rule such as "no schema change is merged without its dictionary entry" keeps the two in step.

## Governance in practice

- **Owners.** Each event type has a named owner (often called a data steward) who approves changes and answers questions about meaning.
- **Change process.** Proposed schema changes go through review: compatibility check, dictionary update, purpose recorded, version bumped.
- **Access control.** Most analysis needs only pseudonymous data. Re-identifying a learner, for example to contact them about a support need, is limited to authorised roles and logged.
- **Quality monitoring.** Dead-letter rates, late-event rates, future-dated events and sudden changes in event volume are reported per producer.
- **Purpose checks.** New uses of existing data are compared with the purposes the data was collected for. Using quiz events to improve item design is in scope; using them to rank staff performance is a new purpose that needs its own justification.

## Retention: keep data only as long as its purpose needs

The GDPR's **storage limitation** principle (Article 5(1)(e)) says personal data should be kept in identifiable form no longer than necessary for its purposes. Even where that law does not apply, old event data is risk without benefit. Set a retention period for every event type, based on its purpose and your institution's policy and legal advice, then decide what happens at the end:

- **Delete** the events.
- **Aggregate** them into counts without learner ids (for example, completions per course per term) and delete the originals.

Different data needs different periods. Interface telemetry used for usability fixes might be kept for weeks, dead letters for days, and assessment events for as long as grades can be appealed and courses evaluated. The specific numbers are an institutional decision, not something a data model can settle.

:::warning Common mistake
Assuming that xAPI voiding deletes data. The specification is explicit that voiding does not destroy a statement: it marks it to be disregarded, and the voided statement is still stored. Erasure, whether for retention or for a person's request, needs your LRS's own deletion tools or a process at the storage level, and it must reach projections, exports and backups according to your policy.
:::

:::example Retention as code
A retention job runs nightly. Each event type has a policy in days, and any event type without a policy is reported rather than silently kept or deleted, because an unclassified type means the governance process missed something.

\`\`\`javascript
const POLICIES = { quiz_submitted: 1095, lesson_completed: 1095, ui_interaction: 30 };
const DAY_MS = 86400000;

function isExpired(event, nowIso) {
  const days = POLICIES[event.eventType];
  if (days === undefined) return null; // unclassified: report it
  return Date.parse(nowIso) - Date.parse(event.occurredAt) > days * DAY_MS;
}
\`\`\`
:::

The privacy side of retention, including lawful bases, data subject rights and impact assessments, is covered in depth in [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics).

## Real-world application

Auditors and data protection officers ask the same questions every year: what do you collect, why, who can see it, and when is it deleted? A team with a current data dictionary, a purpose register and a retention job that logs what it removed can answer in minutes. A team without them has to reverse-engineer the answers from code.`,
          keyTerms: [
            {
              term: "Data dictionary",
              definition: "Documentation of every field and metric: meaning, type, source, purpose, sensitivity, retention and version history.",
            },
            {
              term: "Data steward",
              definition: "The person responsible for the meaning, quality and approved use of a data set or event type.",
            },
            {
              term: "Storage limitation",
              definition: "The principle that personal data is kept in identifiable form no longer than its purpose requires.",
            },
            {
              term: "Aggregation",
              definition: "Replacing individual records with summary counts or statistics that do not identify learners.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Apply retention policies",
            prompt: `Write \`applyRetention(events, policies, nowIso)\`. \`policies\` maps an \`eventType\` to a retention period in days. Return \`{ kept, expired, unclassified }\`, each an array of \`eventId\` values in input order:

- \`unclassified\`: events whose type has no policy
- \`expired\`: events whose age (\`nowIso\` minus \`occurredAt\`) is **more than** the policy's days
- \`kept\`: everything else

Do not change the input. The starter keeps everything without a policy and compares dates as strings.`,
            starter: `function applyRetention(events, policies, nowIso) {
  const kept = [];
  const expired = [];
  for (const e of events) {
    if (policies[e.eventType] && e.occurredAt < nowIso.slice(0, 4)) expired.push(e.eventId);
    else kept.push(e.eventId);
  }
  return { kept, expired, unclassified: [] };
}
`,
            solution: `const DAY_MS = 86400000;

function applyRetention(events, policies, nowIso) {
  const kept = [];
  const expired = [];
  const unclassified = [];
  const now = Date.parse(nowIso);
  for (const e of events) {
    const days = policies[e.eventType];
    if (days === undefined) unclassified.push(e.eventId);
    else if (now - Date.parse(e.occurredAt) > days * DAY_MS) expired.push(e.eventId);
    else kept.push(e.eventId);
  }
  return { kept, expired, unclassified };
}
`,
            tests: [
              {
                name: "events older than their policy expire",
                check: "(() => { const r = applyRetention([{eventId:'t1',eventType:'ui_interaction',occurredAt:'2026-01-01T00:00:00.000Z'},{eventId:'q1',eventType:'quiz_submitted',occurredAt:'2026-01-01T00:00:00.000Z'}], {ui_interaction:30, quiz_submitted:1095}, '2026-03-05T00:00:00.000Z'); return r.expired.join() === 't1' && r.kept.join() === 'q1'; })()",
              },
              {
                name: "an event exactly at the limit is kept",
                check: "applyRetention([{eventId:'t2',eventType:'ui_interaction',occurredAt:'2026-02-03T00:00:00.000Z'}], {ui_interaction:30}, '2026-03-05T00:00:00.000Z').kept.join() === 't2'",
              },
              {
                name: "types without a policy are reported as unclassified",
                check: "(() => { const r = applyRetention([{eventId:'x1',eventType:'hint_opened',occurredAt:'2020-01-01T00:00:00.000Z'}], {quiz_submitted:1095}, '2026-03-05T00:00:00.000Z'); return r.unclassified.join() === 'x1' && r.kept.length === 0 && r.expired.length === 0; })()",
              },
              {
                name: "results keep input order",
                check: "(() => { const r = applyRetention([{eventId:'a',eventType:'lesson_completed',occurredAt:'2026-03-01T00:00:00.000Z'},{eventId:'b',eventType:'lesson_completed',occurredAt:'2026-03-02T00:00:00.000Z'}], {lesson_completed:1095}, '2026-03-05T00:00:00.000Z'); return r.kept.join() === 'a,b'; })()",
              },
            ],
            hints: [
              "Check policies[e.eventType] === undefined first, so a missing policy is never treated as zero days.",
              "Compute the age in milliseconds with Date.parse(nowIso) - Date.parse(e.occurredAt).",
              "One day is 86,400,000 milliseconds; expire only when the age is greater than days * DAY_MS.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A learner asks for their data to be erased. The platform voids all their xAPI statements in its LRS. Is that enough?",
              options: [
                "Yes, as long as the voiding statements are also voided",
                "No: the learner must void the statements themselves",
                "No: voiding hides statements but does not destroy them; erasure needs deletion across stores",
                "Yes: voided statements are deleted by the LRS",
              ],
              answer: 2,
              feedback: [
                "Voiding statements cannot be voided, and it would not delete anything anyway.",
                "Who sends the voiding statement does not change what voiding does.",
                "Correct: the specification says voiding does not destroy a statement. Erasure needs deletion in the LRS, projections and exports according to policy.",
                "Voided statements are hidden from queries but still stored.",
              ],
              explain: "Voiding is a correction mechanism, not an erasure mechanism. Plan deletion separately.",
            },
            {
              type: "single",
              prompt: "Why should a retention job report event types without a policy instead of keeping them by default?",
              options: [
                "Retention policies only apply to xAPI statements, so the job cannot act on other event types",
                "Unclassified events fail schema validation, so they must be dead-lettered rather than kept",
                "Reporting is quicker than deleting, so the nightly job finishes within its window",
                "It shows a skipped governance step instead of keeping data indefinitely",
              ],
              answer: 3,
              feedback: [
                "Retention applies to all personal data, whatever its format.",
                "The events may be perfectly valid; the missing policy is the problem, not the schema.",
                "Speed is not the reason.",
                "Correct: silent defaults hide gaps in the process, and keeping unclassified data indefinitely breaks storage limitation.",
              ],
              explain: "Make gaps visible. Every event type should have an owner, a purpose and a retention period.",
            },
          ],
          takeaways: [
            "A data dictionary records each field's meaning, type, source, purpose, sensitivity, retention and version.",
            "Governance means owners, a change process, access control, quality monitoring and purpose checks.",
            "Every event type needs a retention period, after which data is deleted or aggregated without learner ids.",
            "xAPI voiding is not erasure; deletion needs its own process across stores, projections and exports.",
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Recall the main ideas of each module of the course",
            "Check your readiness for the capstone with a revision checklist",
            "Choose a next course that builds on learning event data models",
          ],
          body: `You have worked through the full life of a learning event: designing it, describing it with a schema, validating it, translating it into standards, storing it, deriving metrics from it and, finally, documenting, governing and deleting it. This lesson pulls those threads together.

## Module recap

**1. Events and state.** Events are immutable facts in the past tense; state such as progress, best score and completion is derived from them. Event sourcing keeps an append-only store, builds projections with deterministic reducers and corrects history with compensating events rather than edits.

**2. Designing a learning event.** An event records actor, action, object, result, context, timestamps, ids and a schema version. Granularity follows the questions you must answer, usually at the level of semantic learning actions. Minimisation is designed in: a purpose for every field, pseudonymous actors, no free text or invasive traces, and an allowlist at ingestion.

**3. Schemas and validation.** JSON Schema describes each event type; \`required\` controls presence, \`type\` rejects nulls, and \`format\` is only an annotation by default. A subset validator returns every error with a path. Schema evolution distinguishes backwards-compatible from breaking changes, and upcasting converts old events on read. Ingestion validates, applies cross-field rules and quarantines failures in a dead-letter store.

**4. xAPI in depth.** A statement has an actor (an Agent with exactly one IFI, preferably an opaque account), a verb identified by its IRI, and an object, usually an Activity. Result holds score, success, completion and an ISO 8601 duration; context holds registration and contextActivities. The LRS stores immutable statements, treats known ids idempotently and hides voided statements. cmi5 is an xAPI profile for launching and tracking content.

**5. Caliper and translation.** Caliper uses typed events, entities and controlled actions grouped into profiles, with required UTC event times. A documented internal model with tested adapters, which reuse event ids as statement ids, keeps you independent of either standard.

**6. Storing events.** An append-only table combines promoted columns with a JSON payload and query-driven indexes. Producer-generated ids and \`ON CONFLICT DO NOTHING\` make ingestion idempotent. Late and out-of-order events need occurrence-time ordering, recompute windows and incremental processing by received time; calendar metrics need the learner's time zone.

**7. Metrics and governance.** Metrics start as written definitions and are implemented identically in JavaScript and SQL. Time on task is always an estimate and should not be used to judge individuals. A data dictionary, named owners and retention rules keep the data trustworthy, and voiding is not erasure.

## Revision checklist

- I can explain why a platform should store events rather than only current state.
- I can design an event with ids, two timestamps and a schema version, and justify each field's purpose.
- I can write a JSON Schema and say which rules it cannot express.
- I can classify a schema change as backwards compatible or breaking.
- I can build a valid xAPI statement with an account actor, a verb IRI, an Activity, a result and context.
- I can explain how voiding works and why it is not deletion.
- I can write an idempotent insert and a deduplication query.
- I can compute attempts, best score, completion and active days in JavaScript and SQL.
- I can explain to a non-specialist why time on task is an estimate.

## Self-test prompts

1. A teacher says a learner's quiz score "changed by itself". Using the event log, how would you show what happened?
2. Which fields of your \`quiz_submitted\` event would you remove if you had to justify each one to a learner?
3. A partner LRS rejects your statements with an error about the actor. What are the two most likely causes?
4. Your daily active learners figure for last Monday rose on Wednesday. Is that a bug?

## Where to go next

- [Privacy-Aware Learning Analytics](#/course/privacy-aware-learning-analytics) goes deeper into lawful bases, consent, impact assessments, de-identification and ethics for the data you now know how to model.
- [Learning Content Interoperability](#/course/learning-content-interoperability) covers SCORM, cmi5 packaging and launch, LTI and content standards in detail.
- [Gradebook Workflow Design](#/course/gradebook-workflow-design) turns scores and attempts into grading policies, audit trails and gradebook workflows.
- [Adaptive Learning Prototype Design](#/course/adaptive-learning-prototype-design) uses event streams like yours to drive adaptive sequencing.
- [Databases and SQL](#/course/databases-sql) strengthens the SQL skills behind event storage and metrics.`,
          keyTerms: [
            {
              term: "Learning event lifecycle",
              definition: "The path of an event from design and validation through storage, translation and analysis to retention and deletion.",
            },
            {
              term: "Revision checklist",
              definition: "A list of capabilities to confirm before moving on to the capstone or the next course.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Audit an event you already collect",
            prompt: "Pick one learning event from a platform you use or build, or invent one for a fictional course. Write a short audit of it: its fields, the purpose of each, what you would remove, how it would map to xAPI, how duplicates and late arrivals are handled, which metric it feeds and how long it should be kept.",
            guidance: `A strong answer:

- lists every field and gives each a concrete purpose, removing any field without one
- uses a pseudonymous actor id and explains where identity is kept instead
- names the xAPI verb IRI, activity id and result properties it would map to
- states how the event id is generated and how retries are made idempotent
- states how late events affect the metric it feeds
- proposes a retention period with a reason, and says whether data is deleted or aggregated at the end`,
          },
          check: [
            {
              type: "scenario",
              scenario: "Your daily active learners figure for last Monday was 412 when you looked on Tuesday and 431 when you looked on Wednesday. No code changed.",
              prompt: "What is the most likely explanation?",
              options: [
                "Late Monday events arrived after Tuesday's run and were counted when the window was recomputed",
                "Tuesday's run counted events by received date and Wednesday's by occurrence date",
                "Daily active learner figures are estimates, so each run samples the events differently",
                "Wednesday's run double-counted Monday, because recomputing a day adds its events to the earlier total again",
              ],
              answer: 0,
              feedback: [
                "Correct: with a recompute window, recent figures rise as late events arrive. That is the design working.",
                "No code changed, so both runs used the same date rule. Switching fields would need a code change.",
                "The count is deterministic: the same events always give the same number. Only newly arrived events change it.",
                "A recompute replaces a day's figure from the events rather than adding to the old total, and a count of distinct learners cannot count one learner twice.",
              ],
              explain: "Late events change recent aggregates. Dashboards should say that recent days are provisional.",
            },
          ],
          takeaways: [
            "Learning events are immutable facts; everything else is derived, documented and governed.",
            "Design, validation, translation, storage and metrics all depend on precise, written definitions.",
            "Minimisation, idempotency and honest metrics run through every module.",
            "Use the checklist and self-test prompts to confirm you are ready for the capstone.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "javascript",
            prompt: "This function should count each learner's attempts at the final quiz, but it also counts practice quizzes. Click the faulty line.",
            code: `function attempts(events, finalQuizId) {
  let n = 0;
  for (const e of events) {
    if (e.eventType === "quiz_submitted") n += 1;
  }
  return n;
}`,
            answerLine: 4,
            fix: "    if (e.eventType === \"quiz_submitted\" && e.object.id === finalQuizId) n += 1;",
            explain: "The definition counts submissions of the final quiz only. Without the object check, every quiz submission is counted.",
          },
          {
            type: "single",
            prompt: "A report averages AVG(score) over every quiz attempt in a course. Learners with many attempts dominate the figure. What is the fix?",
            options: [
              "Delete repeated attempts so each learner has exactly one row before the average is taken",
              "Average per learner first, for example best score in a CTE, then average those",
              "Use COUNT(*) instead of AVG, so each learner's attempts are counted rather than averaged",
              "Weight each attempt by its score so the stronger attempts count more in the average",
            ],
            answer: 1,
            feedback: [
              "Repeat attempts are real data and should not be deleted.",
              "Correct: aggregating per learner first gives each learner equal weight.",
              "COUNT answers a different question.",
              "Weighting by score changes the figure but still lets learners with many attempts dominate it.",
            ],
            explain: "When the question is about learners, aggregate to one row per learner before aggregating across learners.",
          },
          {
            type: "scenario",
            scenario: "Events for one session are at 14:00, 14:05 and 16:30. An analyst reports 150 minutes of study using the session span.",
            prompt: "Which statement is most accurate?",
            options: [
              "The learner studied for only 5 minutes, because the long gap cannot be study",
              "Time on task cannot be estimated from events at all, even with stated assumptions",
              "150 minutes is a weak estimate: it counts a 145-minute gap of unknown activity",
              "150 minutes is a fair estimate: both ends of the session were recorded by the platform",
            ],
            answer: 2,
            feedback: [
              "That ignores whatever happened in the long gap, which might include reading.",
              "It can be estimated, but only with stated assumptions and uncertainty.",
              "Correct: the span counts the long gap as study, and nothing is known about time after 16:30.",
              "Recording both ends shows when the events happened, not that the 145 minutes between two of them were spent studying.",
            ],
            explain: "Report time estimates with their method and uncertainty, and avoid treating them as measurements.",
          },
          {
            type: "multi",
            prompt: "Which belong in a data dictionary entry for an event field? Select all that apply.",
            options: [
              "The schema version it was added in",
              "Its meaning and type",
              "The real names of learners it describes",
              "Its sensitivity and retention period",
              "The purpose it serves",
            ],
            answers: [0, 1, 3, 4],
            feedback: [
              "Yes: it explains why older events lack the field.",
              "Yes: the basics of what the field is.",
              "No: a dictionary documents fields, not individual people's data.",
              "Yes: these drive access control and deletion.",
              "Yes: this links the field to the purpose register.",
            ],
            explain: "A data dictionary documents fields and metrics for people: meaning, source, purpose, sensitivity, retention and history.",
          },
          {
            type: "fill",
            prompt: "The GDPR principle that personal data should be kept in identifiable form no longer than necessary for its purposes is called storage ____.",
            accept: ["limitation"],
            explain: "Storage limitation is the principle in Article 5(1)(e) of the GDPR.",
          },
          {
            type: "order",
            prompt: "Put the steps for introducing a new metric in a sensible order.",
            items: [
              "Write the metric definition, including edge cases and time zone",
              "Create shared fixture events with expected results",
              "Implement the metric in JavaScript and SQL",
              "Test both implementations against the fixtures",
              "Add the metric to the data dictionary and publish it",
            ],
            explain: "Definitions come first, fixtures make the definition testable, both implementations must pass, and documentation goes out with the release.",
          },
          {
            type: "short",
            prompt: "In two or three sentences, explain why active days should not be used to rank or reward individual learners.",
            modelAnswer: "Active days measure presence on the platform, not learning, and they miss study done offline or on paper. If they are rewarded, learners log in briefly every day and the measure stops meaning anything. Learners with less reliable access to devices or the internet are also penalised for circumstances rather than learning.",
            keyPoints: [
              "Active days measure presence, not learning",
              "Rewarding them invites gaming",
              "Learners with less access are unfairly penalised",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Design a learning event model for a fictional course platform",
    brief: `**Kestrel Learn** is a fictional online platform for short vocational courses. Each course has lessons, practice quizzes, one final quiz and one assignment that an instructor grades. The platform currently stores a single \`progress\` row per learner and course, and the team can no longer answer basic questions: how many attempts learners need, which quiz items are hardest, or why a learner's grade changed. A partner organisation also wants xAPI statements for the learners it sponsors.

Your job is to design and prototype Kestrel Learn's learning event model. You will decide which events to record and which data to leave out, describe each event type with JSON Schema, build and test an ingestion validator in JavaScript, map your events to xAPI, store them in SQL and derive the metrics the team needs. You will document everything in a data dictionary that a new developer or an auditor could follow.

Use only synthetic learners (for example \`learner-0042\`) and invented course content. The Academy cannot inspect your files, so each milestone lists checks you can verify yourself.`,
    requirements: [
      "JSON Schemas (draft 2020-12) for at least five event types, such as lesson_completed, quiz_started, item_answered, quiz_submitted, assignment_submitted and assignment_graded, each with a versioned $id, a required list, enums where values are fixed, and additionalProperties set to false at the top level",
      "Every event type shares an envelope of eventId (UUID), eventType, schemaVersion, a pseudonymous actor, object, context and occurredAt in UTC ISO 8601 (share it with $defs and $ref as in lesson 3.1, or, because the subset validator does not resolve $ref, copy it into each schema and test that the copies match), and the schemas contain no direct identifiers such as names or email addresses",
      "A JavaScript ingestion validator that supports a documented subset of JSON Schema, applies at least two cross-field rules (for example score not exceeding maxScore and occurredAt not beyond an allowed clock skew), returns every error with a path, and routes failures to a dead-letter list with reasons",
      "At least 10 automated JavaScript tests for the validator and converter, including invalid events, an unknown schema version and an edge case such as a score of 0",
      "An xAPI mapping table and a JavaScript converter with tests for at least three event types, using an account actor, verb IRIs from a published vocabulary, Activity ids built from stable internal ids, a scaled score where applicable, and the event id reused as the statement id",
      "An SQL script that creates an append-only events table with promoted columns, a JSON payload and at least two justified indexes, loads a synthetic batch idempotently with ON CONFLICT DO NOTHING, and contains queries for attempts, best score, completion and active days",
      "A data dictionary covering every field and every metric, with meaning, type, source, purpose, sensitivity, retention and the schema version that introduced it",
      "A written minimisation justification that lists each field's purpose, the data you deliberately do not collect and why, and a retention rule for every event type",
    ],
    milestones: [
      {
        id: "questions-and-events",
        title: "Questions and event inventory",
        description: "Write the questions Kestrel Learn's teachers, learners and managers need answered, and derive the event types and granularity from them.",
        checks: [
          "Each event type is linked to at least one question it answers",
          "Every question can be answered from the listed events",
          "A short note explains which fine-grained data you decided not to collect",
        ],
      },
      {
        id: "schemas-and-dictionary",
        title: "Schemas and first data dictionary",
        description: "Write the JSON Schemas for at least five event types and a data dictionary entry for every field.",
        checks: [
          "Every schema has a versioned $id, a required list and top-level additionalProperties false",
          "Any assignment_graded schema allows an instructor actor with an opaque id such as instructor-0007 (not the learner-only rule) and requires the graded learner's pseudonymous id, for example in context.learnerId",
          "If you map assignment_graded to xAPI, the ADL verb http://adlnet.gov/expapi/verbs/scored fits, with the graded learner as the statement's actor and the instructor in context.instructor",
          "A sample valid event for each type passes your validator",
          "Every field in every schema has a dictionary entry with a purpose",
        ],
      },
      {
        id: "validator-and-dead-letters",
        title: "Ingestion validator with dead letters",
        description: "Build the subset validator, cross-field rules and dead-letter routing, with tests.",
        checks: [
          "At least 10 tests run and pass",
          "An invalid batch produces accepted events and dead letters with readable reasons",
          "The supported JSON Schema subset is documented",
        ],
      },
      {
        id: "xapi-mapping",
        title: "xAPI mapping and converter",
        description: "Map at least three event types to xAPI and implement a tested converter.",
        checks: [
          "Every produced statement has exactly one IFI, an account with an opaque name",
          "Converting the same event twice produces the same statement id",
          "Unmapped event types return an error instead of a guessed verb",
        ],
      },
      {
        id: "storage-and-metrics",
        title: "SQL storage and derived metrics",
        description: "Create the events table, load a synthetic batch containing duplicates and a late event, and write the metric queries.",
        checks: [
          "Loading the batch twice leaves the same row count",
          "Each metric query matches the written metric definition on your fixture events",
          "The active days query uses a stated time zone rule",
        ],
      },
      {
        id: "minimisation-and-governance",
        title: "Minimisation justification and governance",
        description: "Finish the data dictionary, write the minimisation justification and set retention rules.",
        checks: [
          "Every collected field has a purpose; every excluded data type has a reason",
          "Every event type has a retention period and an end-of-life action (delete or aggregate)",
          "The document states that voiding is not erasure and how deletion requests would be handled",
        ],
      },
    ],
    testCases: [
      {
        name: "Duplicate submission after a retry",
        steps: "Load the same quiz_submitted event (same eventId) twice through your SQL insert and your converter.",
        expected: "One row is stored, the attempts metric counts it once, and both conversions produce the same xAPI statement id.",
      },
      {
        name: "Score above the maximum",
        steps: "Send a quiz_submitted event with score 12 and maxScore 10 through the ingestion validator.",
        expected: "The schema check passes but the cross-field rule fails, and the event appears in the dead-letter list with a reason naming the rule.",
      },
      {
        name: "Unknown schema version",
        steps: "Send a lesson_completed event with schemaVersion 9.0.",
        expected: "The event is dead-lettered with a reason naming the unknown type and version; other events in the batch are accepted.",
      },
      {
        name: "Late event on the right day",
        steps: "Insert an event that occurred two days earlier but has today's received time, then run the active days query.",
        expected: "The event counts towards the day it occurred in the learner's time zone, not the day it was received.",
      },
      {
        name: "Personal data in an unexpected field",
        steps: "Send an otherwise valid event with an extra top-level email field.",
        expected: "The event fails validation because of additionalProperties, and no email address reaches the events table.",
      },
      {
        name: "Passed and failed attempts in xAPI",
        steps: "Convert two quiz_submitted events for the same quiz, one passing and one failing, including a score of 0.",
        expected: "The statements use the passed and failed verb IRIs, scaled is 0 for the zero score, and completion is true in both.",
      },
    ],
    rubric: [
      {
        criterion: "Event design and granularity",
        levels: {
          excellent: "Every event type is traced to the questions it answers, granularity is justified, and ids, timestamps and versions are consistent across all types.",
          proficient: "Event types cover the questions and share a consistent envelope, with minor gaps in justification.",
          developing: "Event types are listed without links to questions, or the envelope differs between types.",
        },
      },
      {
        criterion: "Schemas and validation",
        levels: {
          excellent: "Schemas are strict and versioned, the validator's subset is documented, cross-field rules are tested, and every failure reaches the dead-letter list with a clear reason.",
          proficient: "Schemas and validator work for typical cases, with tests for the main failure modes.",
          developing: "Schemas are incomplete, or invalid events are dropped or accepted silently.",
        },
      },
      {
        criterion: "xAPI mapping",
        levels: {
          excellent: "The mapping table is complete and documents lossy choices; statements use opaque accounts, published verb IRIs, stable Activity ids and reused ids, and tests cover edge cases.",
          proficient: "Statements are valid for the mapped types and tests cover the main cases.",
          developing: "Statements contain errors such as several IFIs, display-based verbs or regenerated ids.",
        },
      },
      {
        criterion: "Storage and metrics",
        levels: {
          excellent: "The table is append-only with justified indexes, ingestion is idempotent, and every metric query matches its written definition, including late events and time zones.",
          proficient: "Storage and metric queries work on the fixture data, with minor gaps in edge cases.",
          developing: "Duplicates or late events change the metrics, or metrics have no written definitions.",
        },
      },
      {
        criterion: "Minimisation, documentation and governance",
        levels: {
          excellent: "Every field has a purpose, excluded data is justified, the data dictionary is complete, and retention and deletion are specified for every event type.",
          proficient: "Most fields are documented and minimisation is considered, with some gaps in retention or rationale.",
          developing: "Personal data is collected without justification, or the dictionary and retention rules are missing.",
        },
      },
    ],
    estimatedMinutes: 600,
    stretch: [
      "Add an upcaster and a compatibility check for a version 2.0 of one event type, and run your stored fixtures through both",
      "Write a Caliper mapping for the quiz events using the Assessment and Grading profiles and compare it with your xAPI mapping",
      "Generate the data dictionary automatically from the JSON Schemas' title and description annotations",
      "Add a voiding or regrading flow and show that every metric updates correctly",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "single",
        prompt: "What is the main advantage of recording learning activity as immutable events rather than only updating a progress row?",
        options: [
          "Events need no validation, because each one only records a simple fact about the past",
          "Events use less storage than a progress row, because each event holds only a few fields",
          "Events remove the need for derived tables, since every query can read the log directly",
          "History is kept, so new questions and recalculations remain possible",
        ],
        answer: 3,
        feedback: [
          "Events need careful validation at ingestion; a bad fact stays in the history.",
          "Events usually use more storage, not less.",
          "Derived tables are still used for fast reads.",
          "Correct: the facts remain, so new questions can be answered and state rebuilt or recalculated after bugs are fixed.",
        ],
        explain: "Events keep the evidence; state is a derived, rebuildable view of it.",
      },
      {
        type: "scenario",
        scenario: "A grading bug gave learner-0042's attempt a2 a score of 3 instead of 8. The team wants to fix the record.",
        prompt: "What should they do in an event-sourced system?",
        options: [
          "Append an attempt_regraded event for a2 with score 8",
          "Delete a2 and ask the learner to retake the quiz, so the log holds only valid attempts",
          "Edit the score in a2's quiz_submitted event, since the original score was never true",
          "Change the best-score projection by hand",
        ],
        answer: 0,
        feedback: [
          "Correct: a compensating event corrects the effect, projections apply it, and the history stays honest.",
          "This loses data and penalises the learner.",
          "The wrong score was really recorded, and that is part of the history. Editing breaks immutability and hides what happened.",
          "The next rebuild would overwrite a manual change.",
        ],
        explain: "Corrections are new events. Projections pick them up when applied or replayed.",
      },
      {
        type: "multi",
        prompt: "Which data should a learning event normally NOT contain? Select all that apply.",
        options: [
          "The learner's IP address",
          "The learner's email address",
          "Keystroke timings from a short-answer box",
          "The quiz's maxScore at the time of the attempt",
          "A pseudonymous actor id",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Correct to exclude: it has no learning-analytics purpose.",
          "Correct to exclude: identity belongs in the account system.",
          "Correct to exclude: it is invasive and does not serve the learning questions.",
          "Keep: it is needed to interpret the score later.",
          "Keep: it links events without revealing identity.",
        ],
        explain: "Minimisation keeps ids and interpretive values, and excludes direct identifiers, device data and invasive traces.",
      },
      {
        type: "single",
        prompt: "Under draft 2020-12 with default validator settings, which keyword is an annotation rather than an assertion?",
        options: ["required", "format", "type", "enum"],
        answer: 1,
        feedback: [
          "required always asserts presence.",
          "Correct: format only asserts when the validator is configured to.",
          "type always asserts the value's type.",
          "enum always asserts membership.",
        ],
        explain: "Do not rely on format for validation unless you have checked your validator's configuration.",
      },
      {
        type: "multi",
        prompt: "Which schema changes are breaking for stored events? Select all that apply.",
        options: [
          "Adding an optional property",
          "Making an optional property required",
          "Changing a property's type from number to string",
          "Removing a value from an enum",
          "Adding a value to an enum",
        ],
        answers: [1, 2, 3],
        feedback: [
          "Compatible: old events simply lack it.",
          "Breaking: old events without it now fail.",
          "Breaking: every stored value now fails.",
          "Breaking: old events using that value now fail.",
          "Compatible for validation: every stored value is still allowed. Consumers may still need updating for the new value.",
        ],
        explain: "Backwards compatibility asks whether every stored event still validates under the new schema.",
      },
      {
        type: "code",
        language: "javascript",
        prompt: "Complete the ingestion rule so that events whose score exceeds the maximum are dead-lettered.",
        code: `if (event.result && event.result.score ____ event.result.maxScore) {
  reasons.push("score exceeds maxScore");
}`,
        accept: [">"],
        explain: "The rule rejects scores strictly greater than maxScore. A score equal to maxScore is full marks and valid.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "This function should build a statement that voids an earlier xAPI statement, but the LRS will not treat it as voiding anything. Click the faulty line.",
        code: `function voidStatement(targetId, admin) {
  return {
    actor: admin,
    verb: { id: "http://adlnet.gov/expapi/verbs/voided", display: { en: "voided" } },
    object: { objectType: "Activity", id: targetId },
  };
}`,
        answerLine: 5,
        fix: "    object: { objectType: \"StatementRef\", id: targetId },",
        explain: "A voiding statement's object must have objectType StatementRef and the target statement's id. With objectType Activity, the object is an activity, not a reference to a statement.",
      },
      {
        type: "single",
        prompt: "A learner finished a quiz with 4 out of 10 and the pass mark is 6. Which xAPI result is correct?",
        options: [
          "score.raw 40, score.max 100, success false, completion true",
          "score.scaled 0.4, success true, completion true",
          "score.scaled 0.4, success false, completion true",
          "score.scaled 4, success false, completion true",
        ],
        answer: 2,
        feedback: [
          "raw should be the unmodified score, 4 out of a max of 10, not a rescaled percentage.",
          "The learner scored below the pass mark of 6, so success is false.",
          "Correct: finished but not passed, with scaled = 4 / 10.",
          "scaled must be between -1 and 1.",
        ],
        explain: "Completion and success are separate; scaled is a decimal between -1 and 1.",
      },
      {
        type: "fill",
        prompt: "When an LRS hides a statement from queries because a later statement with the reserved verb references it, the hidden statement is said to be ____.",
        accept: ["voided"],
        explain: "Voided statements are not returned by queries unless requested by voidedStatementId, but they are not destroyed.",
      },
      {
        type: "single",
        prompt: "Which statement correctly contrasts Caliper with xAPI?",
        options: [
          "Caliper events have no timestamp",
          "Caliper has no concept of an actor",
          "xAPI requires a profile on every statement",
          "Caliper restricts actions per event type; xAPI verbs can be any IRI",
        ],
        answer: 3,
        feedback: [
          "eventTime is required in Caliper.",
          "Every Caliper event has an actor.",
          "Profiles are optional in xAPI and central in Caliper.",
          "Correct: controlled vocabularies are a defining feature of Caliper.",
        ],
        explain: "Caliper favours controlled vocabularies and profiles; xAPI favours open, IRI-identified verbs.",
      },
      {
        type: "scenario",
        scenario: "A mobile app uploads its offline queue, the connection drops halfway, and the app uploads the whole queue again.",
        prompt: "Which design keeps the event store correct?",
        options: [
          "Event ids generated once on the device, with ON CONFLICT (event_id) DO NOTHING",
          "Delete the first upload before accepting the second",
          "Server-generated ids on arrival",
          "INSERT OR IGNORE with an auto-increment id",
        ],
        answer: 0,
        feedback: [
          "Correct: stable ids make the repeated upload a no-op.",
          "The first upload may be partial; deleting it loses data.",
          "Each retry would receive a new id and be stored again.",
          "Auto-increment ids differ per insert, so duplicates are not detected.",
        ],
        explain: "Idempotency depends on producer-generated ids and a uniqueness-targeted conflict clause.",
      },
      {
        type: "order",
        prompt: "Put these steps for computing active days correctly in order.",
        items: [
          "Write down the active-day definition, including which event types count",
          "For each event the definition counts, convert occurred_at from UTC to the learner's time zone",
          "Take the local calendar date of each converted timestamp",
          "Count the distinct local dates per learner",
        ],
        explain: "Each step needs the one before: you can only pick the events to convert once the definition says which types count, a local date needs a local timestamp, and the count is over those local dates.",
      },
      {
        type: "scenario",
        scenario: "A dashboard shows \"Average time on course: 6.4 hours\" with no explanation. A manager plans to use it to cut the course's credit value.",
        prompt: "What is the most important concern?",
        options: [
          "The dashboard should show the time to the second so the figure is precise enough to act on",
          "It is an estimate with an unstated method and idle cap, unfit to decide credit alone",
          "Time estimates are exact whenever every event passed validation, so 6.4 hours can be trusted",
          "6.4 hours should be rounded to 6",
        ],
        answer: 1,
        feedback: [
          "More precision would make a weak estimate look stronger.",
          "Correct: time on task depends on assumptions about gaps that events cannot confirm. Report it as a range with its method and combine it with other evidence, such as workload surveys.",
          "Valid events still say nothing about what happened between them.",
          "Rounding does not address the uncertainty.",
        ],
        explain: "Treat time on task as an estimate with a stated method, and do not base high-stakes decisions on it alone.",
      },
      {
        type: "short",
        prompt: "In three or four sentences, describe what a data dictionary entry for result.score should contain and why voiding xAPI statements does not satisfy a retention rule.",
        modelAnswer: "The entry should give the field's meaning (raw marks awarded), type and allowed range, whether it is required, its source system, the purpose it serves, its sensitivity, its retention period and the schema version that introduced it. Retention requires data to be deleted or aggregated once its purpose has passed. Voiding only marks a statement to be disregarded; the voided statement is still stored, so erasure needs deletion in the LRS and in any projections and exports.",
        keyPoints: [
          "Meaning, type, range, requirement and source",
          "Purpose, sensitivity, retention and version",
          "Voiding hides statements but does not destroy them",
          "Retention needs actual deletion or aggregation",
        ],
      },
    ],
  },
};

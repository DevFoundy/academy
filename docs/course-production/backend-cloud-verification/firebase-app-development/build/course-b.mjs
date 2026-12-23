export const module3 = {
  id: "firestore-data-modelling",
  title: "Firestore data modelling",
  summary: "Documents, collections and limits; queries and indexes; denormalisation with batches and transactions; and the cost of real-time and offline features.",
  lessons: [
    {
      id: "documents-and-collections",
      title: "Documents, collections and limits",
      objectives: [
        "Read and build Firestore paths for documents and subcollections",
        "Choose between embedding data and using a subcollection, given the 1 MiB limit",
        "Choose document IDs that suit rules and avoid hotspots",
      ],
      body: B("documents-and-collections"),
      keyTerms: [
        { term: "Document path", definition: "A path with an even number of segments, alternating collection and document IDs." },
        { term: "serverTimestamp()", definition: "A sentinel value that the server replaces with its own time when the write commits." },
        { term: "recursiveDelete", definition: "An Admin SDK method that deletes a document or collection and everything beneath it." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Parse a Firestore path",
        prompt: `Write \`parsePath(path)\` for slash-separated Firestore paths without a leading slash, such as \`"boards/launch/tasks/t1"\`.

Return \`null\` if the path is empty or has an empty segment (for example \`"boards//t1"\` or a trailing slash). Otherwise return an object:
- \`kind\`: \`"document"\` for an even number of segments, \`"collection"\` for an odd number;
- \`collection\`: the name of the last collection segment (\`"tasks"\` for both \`"boards/launch/tasks"\` and \`"boards/launch/tasks/t1"\`);
- \`id\`: the document ID for documents, or \`null\` for collections;
- \`nesting\`: how many collections deep the path goes, minus one (\`"boards"\` is 0 and \`"boards/launch/tasks/t1"\` is 1).

Also return \`null\` if \`nesting\` would exceed 100, Firestore's documented maximum subcollection depth.`,
        starter: "function parsePath(path) {\n  // your code\n}",
        solution: "function parsePath(path) {\n  if (!path) return null;\n  const parts = path.split(\"/\");\n  if (parts.some((p) => p === \"\")) return null;\n  const isDoc = parts.length % 2 === 0;\n  const collections = Math.ceil(parts.length / 2);\n  const nesting = collections - 1;\n  if (nesting > 100) return null;\n  return {\n    kind: isDoc ? \"document\" : \"collection\",\n    collection: isDoc ? parts[parts.length - 2] : parts[parts.length - 1],\n    id: isDoc ? parts[parts.length - 1] : null,\n    nesting,\n  };\n}",
        tests: [
          { name: "top-level collection", check: "JSON.stringify(parsePath('boards')) === JSON.stringify({ kind: 'collection', collection: 'boards', id: null, nesting: 0 })" },
          { name: "top-level document", check: "JSON.stringify(parsePath('boards/launch')) === JSON.stringify({ kind: 'document', collection: 'boards', id: 'launch', nesting: 0 })" },
          { name: "subcollection", check: "JSON.stringify(parsePath('boards/launch/tasks')) === JSON.stringify({ kind: 'collection', collection: 'tasks', id: null, nesting: 1 })" },
          { name: "document in subcollection", check: "parsePath('boards/launch/tasks/t1').id === 't1' && parsePath('boards/launch/tasks/t1').nesting === 1" },
          { name: "empty segment", check: "parsePath('boards//t1') === null && parsePath('boards/launch/') === null && parsePath('') === null" },
          { name: "depth limit", check: "parsePath(Array.from({ length: 203 }, (_, i) => 'c' + i).join('/')) === null && parsePath(Array.from({ length: 202 }, (_, i) => 'c' + i).join('/')).nesting === 100" },
        ],
        hints: ["The number of collection segments is Math.ceil(segments / 2).", "Check for empty segments before anything else."],
      },
      check: [
        {
          type: "single",
          prompt: "A task document stores every comment in a `comments` array. What goes wrong as a busy task accumulates thousands of comments?",
          options: [
            "Arrays become read-only once they pass about a hundred entries",
            "It nears the 1 MiB limit, and every comment rewrites the task",
            "Firestore converts the array into a subcollection automatically",
            "Queries on the task's other fields stop using any index",
          ],
          answer: 1,
          feedback: [
            "There's no such rule; the problems are size and write amplification.",
            "Correct: unbounded data belongs in a subcollection, which has no size ceiling and can be paged.",
            "Firestore never restructures your data for you.",
            "Indexes on other fields keep working, though very large arrays do add index entries.",
          ],
          explain: "Embed small, bounded data that's read together. Put unbounded lists in subcollections.",
        },
        {
          type: "single",
          prompt: "You delete `boards/launch` from the client. What happens to `boards/launch/tasks/t1`?",
          options: [
            "It is deleted too, because subcollections cascade",
            "It is moved to a top-level orphans collection",
            "It still exists and stays readable by its full path",
            "It becomes unreadable until the parent document is recreated",
          ],
          answer: 2,
          feedback: [
            "Deletes don't cascade in Firestore.",
            "Firestore has no such mechanism.",
            "Correct: subcollections are independent. Use recursiveDelete on the server to remove them.",
            "Reads by full path still work; the parent's absence doesn't block them, unless your rules check it.",
          ],
          explain: "Deleting a document leaves its subcollections in place. Clean them up deliberately.",
        },
      ],
      takeaways: [
        "Paths alternate collection and document IDs; documents have an even segment count.",
        "Documents are capped at 1 MiB; put unbounded data in subcollections.",
        "Key user data on UIDs, generate other IDs, and avoid sequential IDs.",
        "Use serverTimestamp() for times that others rely on.",
      ],
    },
    {
      id: "queries-and-indexes",
      title: "Queries and indexes",
      objectives: [
        "Build queries with where, orderBy and limit in the modular SDK",
        "Predict when a query needs a composite index",
        "Apply the documented operator limits and the missing-field behaviour of != and not-in",
      ],
      body: B("queries-and-indexes"),
      keyTerms: [
        { term: "Single-field index", definition: "An index Firestore builds automatically for each field." },
        { term: "Index exemption", definition: "A setting that removes a field from automatic indexing, for example a large unqueried text field." },
        { term: "Disjunctive normal form", definition: "A query rewritten as an OR of ANDs; Firestore limits the number of OR branches." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Does this query need a composite index?",
        prompt: `Implement the lesson's **simplified** rule of thumb. A query is \`{ filters: [{ field, op }], orderBy: [field, ...] }\`. Equality-style operators are \`"=="\`, \`"in"\` and \`"array-contains"\`; every other operator is a range or inequality operator.

Write \`indexAdvice(q)\`, which returns \`"automatic"\` or \`"composite"\`:
- If there are no range filters and no \`orderBy\`, return \`"automatic"\` (equality filters can merge single-field indexes).
- If there are **no** equality filters, and all range filters and \`orderBy\` fields use the **same single field**, return \`"automatic"\`.
- Otherwise return \`"composite"\`.

Real index planning has more cases; production error messages link to the exact index you need.`,
        starter: "function indexAdvice(q) {\n  // your code\n}",
        solution: "function indexAdvice(q) {\n  const eqOps = [\"==\", \"in\", \"array-contains\"];\n  const eq = q.filters.filter((f) => eqOps.includes(f.op));\n  const range = q.filters.filter((f) => !eqOps.includes(f.op));\n  const order = q.orderBy || [];\n  if (range.length === 0 && order.length === 0) return \"automatic\";\n  const fields = new Set([...range.map((f) => f.field), ...order]);\n  if (eq.length === 0 && fields.size === 1) return \"automatic\";\n  return \"composite\";\n}",
        tests: [
          { name: "single equality", check: "indexAdvice({ filters: [{ field: 'status', op: '==' }], orderBy: [] }) === 'automatic'" },
          { name: "two equalities merge", check: "indexAdvice({ filters: [{ field: 'status', op: '==' }, { field: 'assigneeId', op: '==' }], orderBy: [] }) === 'automatic'" },
          { name: "equality plus sort on another field", check: "indexAdvice({ filters: [{ field: 'status', op: '==' }], orderBy: ['dueAt'] }) === 'composite'" },
          { name: "range and sort on the same field", check: "indexAdvice({ filters: [{ field: 'dueAt', op: '<' }], orderBy: ['dueAt'] }) === 'automatic'" },
          { name: "equality plus range", check: "indexAdvice({ filters: [{ field: 'status', op: '==' }, { field: 'dueAt', op: '<' }], orderBy: [] }) === 'composite'" },
          { name: "in plus orderBy title", check: "indexAdvice({ filters: [{ field: 'status', op: 'in' }], orderBy: ['title'] }) === 'composite'" },
          { name: "sort only", check: "indexAdvice({ filters: [], orderBy: ['title'] }) === 'automatic'" },
        ],
        hints: ["Split filters into equality and range groups first.", "A Set of range and orderBy fields tells you how many distinct fields are involved."],
      },
      check: [
        {
          type: "single",
          prompt: "Some tasks have no `assigneeId` field. What does `where(\"assigneeId\", \"!=\", \"ada\")` return?",
          options: [
            "Every task except Ada's, including the unassigned ones",
            "Tasks assigned to others; tasks without the field are skipped",
            "An error, because != needs every document to have the field",
            "Only the unassigned tasks, because missing compares as not equal",
          ],
          answer: 1,
          feedback: [
            "Documents without the field are excluded from != queries.",
            "Correct: != and not-in only match documents where the field exists.",
            "The query runs fine; it simply doesn't match documents that lack the field.",
            "Missing fields don't match != at all.",
          ],
          explain: "Store explicit values (such as null) for states you need to query, because != and not-in skip documents where the field is missing.",
        },
        {
          type: "fill",
          prompt: "As of December 2026, an `in` filter can combine up to ____ equality clauses on the same field.",
          accept: ["30", "thirty"],
          explain: "The documented limit for in and array-contains-any is 30; not-in supports up to 10 values.",
        },
      ],
      takeaways: [
        "Every query is served by an index; a missing composite index is an error in production.",
        "Equality filters merge automatically; range filters or sorts across fields need composite indexes.",
        "Keep indexes in firestore.indexes.json and collect them from a staging project, not the emulator.",
        "!= and not-in skip documents missing the field.",
      ],
    },
    {
      id: "denormalisation-and-atomic-writes",
      title: "Denormalisation, batches and transactions",
      objectives: [
        "Decide when copying data is worth the synchronisation cost",
        "Use batched writes for atomic multi-document updates",
        "Use transactions for read-then-write logic and respect their rules",
      ],
      body: B("denormalisation-and-atomic-writes"),
      keyTerms: [
        { term: "Fan-out", definition: "Writing the same change to every place a copy of the data lives." },
        { term: "Source of truth", definition: "The one document whose value is authoritative; copies follow it." },
        { term: "Write amplification", definition: "One logical change causing many physical writes." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Plan a rename fan-out",
        prompt: `When a user renames themselves, their name must change in \`users/{uid}\` (the source of truth) and in \`ownerName\` on every board they own.

Write \`planRename(uid, newName, user, boards, maxOps)\`:
- \`user\` is \`{ displayName }\`; \`boards\` is an array of \`{ id, ownerId, ownerName }\`;
- return an array of operations \`{ path, data }\`, in order: first \`{ path: "users/<uid>", data: { displayName: newName } }\` if the name changed, then one \`{ path: "boards/<id>", data: { ownerName: newName } }\` for each board owned by \`uid\` whose \`ownerName\` differs;
- skip writes that would not change anything;
- if the plan has more than \`maxOps\` operations, return the string \`"use-function"\` instead (the fan-out should run server-side in chunks).`,
        starter: "function planRename(uid, newName, user, boards, maxOps) {\n  // your code\n}",
        solution: "function planRename(uid, newName, user, boards, maxOps) {\n  const ops = [];\n  if (user.displayName !== newName) ops.push({ path: \"users/\" + uid, data: { displayName: newName } });\n  for (const b of boards) {\n    if (b.ownerId === uid && b.ownerName !== newName) ops.push({ path: \"boards/\" + b.id, data: { ownerName: newName } });\n  }\n  return ops.length > maxOps ? \"use-function\" : ops;\n}",
        tests: [
          { name: "user doc first, then owned boards", check: "JSON.stringify(planRename('u1', 'Ada L.', { displayName: 'Ada' }, [{ id: 'b1', ownerId: 'u1', ownerName: 'Ada' }, { id: 'b2', ownerId: 'u2', ownerName: 'Bo' }], 10)) === JSON.stringify([{ path: 'users/u1', data: { displayName: 'Ada L.' } }, { path: 'boards/b1', data: { ownerName: 'Ada L.' } }])" },
          { name: "skips boards already up to date", check: "planRename('u1', 'Ada L.', { displayName: 'Ada' }, [{ id: 'b1', ownerId: 'u1', ownerName: 'Ada L.' }], 10).length === 1" },
          { name: "nothing to do", check: "planRename('u1', 'Ada', { displayName: 'Ada' }, [{ id: 'b1', ownerId: 'u1', ownerName: 'Ada' }], 10).length === 0" },
          { name: "too large for a client batch", check: "planRename('u1', 'X', { displayName: 'Ada' }, Array.from({ length: 5 }, (_, i) => ({ id: 'b' + i, ownerId: 'u1', ownerName: 'Ada' })), 3) === 'use-function'" },
          { name: "exactly at the limit is fine", check: "Array.isArray(planRename('u1', 'X', { displayName: 'Ada' }, [{ id: 'b1', ownerId: 'u1', ownerName: 'Ada' }], 2))" },
        ],
        hints: ["Build the array, then compare its length with maxOps at the end."],
      },
      check: [
        {
          type: "scenario",
          scenario: "Two editors open the same unassigned task. Each clicks \"Assign to me\" within a second. The code does `getDoc` to check that `assigneeId` is empty, then `updateDoc` to set it.",
          prompt: "What happens, and what should the code use?",
          options: [
            "Firestore rejects the second update; no change is needed",
            "Both see unassigned and the last write wins; use a transaction",
            "Both updates merge into an array field; use a batched write instead",
            "The second editor gets an index error; add a composite index",
          ],
          answer: 1,
          feedback: [
            "Plain updates don't compare against what you read earlier, so nothing rejects the second one.",
            "Correct: a transaction re-runs if the task changes between its read and its commit.",
            "Field updates overwrite; they don't merge into arrays. Batches also can't read.",
            "Indexes are unrelated to concurrent writes on one document.",
          ],
          explain: "Read-decide-write logic needs runTransaction. Batches are for atomic writes without reads.",
        },
        {
          type: "single",
          prompt: "Which statement about transactions in the web SDK is correct?",
          options: [
            "They queue offline and commit when the device reconnects",
            "Their update function may run more than once, so avoid side effects",
            "Writes may come before reads as long as they target different documents",
            "They lock the documents for other clients until the user commits",
          ],
          answer: 1,
          feedback: [
            "That's true of batched writes. Transactions fail when the client is offline.",
            "Correct: a retry re-runs the function, so sending email or changing UI state inside it repeats too.",
            "All reads must come before any writes.",
            "Client transactions retry on conflict rather than holding locks for the user.",
          ],
          explain: "Keep transaction functions pure: read, compute, write, with no side effects.",
        },
      ],
      takeaways: [
        "Copy data that is read often and changes rarely; never copy permissions for rules to trust.",
        "Batched writes are atomic, write-only and work offline.",
        "Transactions read before they write, may retry and fail offline.",
        "Large fan-outs and trusted counters belong in Cloud Functions.",
      ],
    },
    {
      id: "realtime-offline-and-cost",
      title: "Real-time listeners, offline data and cost",
      objectives: [
        "Use onSnapshot and docChanges, and explain latency compensation",
        "Enable web offline persistence and weigh its privacy impact",
        "Estimate listener reads using the documented billing rules",
      ],
      body: B("realtime-offline-and-cost"),
      keyTerms: [
        { term: "onSnapshot", definition: "Registers a real-time listener on a document or query and returns an unsubscribe function." },
        { term: "hasPendingWrites", definition: "Snapshot metadata that is true while local writes haven't been confirmed by the server." },
        { term: "persistentLocalCache", definition: "A Firestore web setting that stores cached data in IndexedDB across sessions." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Estimate listener reads",
        prompt: `Model the documented listener billing rules. Write \`listenerReads(events)\`, which sums the billed reads for a list of events:

- \`{ type: "open", size }\`: initial result set; \`size\` reads, with a minimum of 1 (an empty query still costs a read);
- \`{ type: "added" }\` or \`{ type: "changed" }\`: 1 read;
- \`{ type: "left" }\` (a document changed and no longer matches): 1 read;
- \`{ type: "deleted" }\`: 0 reads;
- \`{ type: "reconnect", minutesOffline, size }\`: if \`minutesOffline > 30\`, it is billed like a new query (\`size\` reads, minimum 1); otherwise 0 (changes made meanwhile arrive as separate events).`,
        starter: "function listenerReads(events) {\n  // your code\n}",
        solution: "function listenerReads(events) {\n  let total = 0;\n  for (const e of events) {\n    if (e.type === \"open\") total += Math.max(e.size, 1);\n    else if (e.type === \"added\" || e.type === \"changed\" || e.type === \"left\") total += 1;\n    else if (e.type === \"reconnect\" && e.minutesOffline > 30) total += Math.max(e.size, 1);\n  }\n  return total;\n}",
        tests: [
          { name: "lesson worked example: 82 reads", check: "listenerReads([{ type: 'open', size: 40 }, { type: 'changed' }, { type: 'changed' }, { type: 'changed' }, { type: 'left' }, { type: 'deleted' }, { type: 'reconnect', minutesOffline: 45, size: 38 }]) === 82" },
          { name: "short reconnect is free", check: "listenerReads([{ type: 'open', size: 10 }, { type: 'reconnect', minutesOffline: 10, size: 10 }]) === 10" },
          { name: "empty result still costs one read", check: "listenerReads([{ type: 'open', size: 0 }]) === 1" },
          { name: "exactly 30 minutes is not a new query", check: "listenerReads([{ type: 'reconnect', minutesOffline: 30, size: 5 }]) === 0" },
          { name: "deletions are free", check: "listenerReads([{ type: 'deleted' }, { type: 'deleted' }, { type: 'added' }]) === 1" },
        ],
        hints: ["Use Math.max(size, 1) for the minimum-one-read rule."],
      },
      check: [
        {
          type: "single",
          prompt: "You create a task with `updatedAt: serverTimestamp()` while a listener on the tasks query is open. What does the listener receive?",
          options: [
            "Nothing until the server confirms, then one added change",
            "Added at once, then modified when the server time arrives",
            "A removed change, then an added change once the time resolves",
            "An error, because serverTimestamp() can't be read by listeners",
          ],
          answer: 1,
          feedback: [
            "Latency compensation fires listeners immediately for local writes.",
            "Correct: our emulator run showed added:t1 then modified:t1 as the timestamp resolved.",
            "The document never leaves the result set here.",
            "No error is raised; the pending timestamp is filled in when the server commits the write.",
          ],
          explain: "Local writes appear immediately with hasPendingWrites true, then update when the server commits.",
        },
        {
          type: "single",
          prompt: "As of December 2026, what is the default for Firestore offline persistence in a web app?",
          options: [
            "Enabled, using IndexedDB in every browser tab",
            "Disabled, but enabled through initializeFirestore settings",
            "Enabled, but limited to the most recent 100 documents per query",
            "Unavailable on the web; only mobile SDKs support it",
          ],
          answer: 1,
          feedback: [
            "That's the Android and Apple default, not the web's.",
            "Correct: on the web it is off by default, and you opt in with persistentLocalCache.",
            "There's no such fixed document limit in the docs.",
            "The web supports it through IndexedDB once enabled.",
          ],
          explain: "Opt in deliberately on the web, and consider shared-computer privacy when you do.",
        },
      ],
      takeaways: [
        "Listeners bill one read per document initially, then per added or updated document.",
        "Re-listening after more than 30 minutes offline is billed as a new query.",
        "Web offline persistence is off by default; enable it deliberately.",
        "Narrow listeners and unsubscribe when screens close.",
      ],
    },
  ],
  assessment: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A chat app stores each room as a document with a `messages` array. Busy rooms start failing writes after a few weeks.",
        prompt: "What is the best redesign?",
        options: [
          "Compress the messages array before writing it to the room document",
          "Store messages in a rooms/{roomId}/messages subcollection",
          "Split each room into room-1, room-2 documents when one fills up",
          "Move all messages into Cloud Storage as one JSON file per room",
        ],
        answer: 1,
        feedback: [
          "Compression delays the limit but keeps rewriting the whole history on every message.",
          "Correct: a subcollection grows without limit and supports paging and narrow listeners.",
          "Manual sharding recreates a subcollection, with extra bookkeeping.",
          "Files lose queries, listeners and per-message rules.",
        ],
        explain: "Unbounded lists belong in subcollections; documents are capped at 1 MiB.",
      },
      {
        type: "multi",
        prompt: "Which of these queries need a composite index in production? Select all that apply.",
        options: [
          "where(\"status\", \"==\", \"todo\"), orderBy(\"dueAt\")",
          "where(\"status\", \"==\", \"todo\"), where(\"assigneeId\", \"==\", uid)",
          "where(\"dueAt\", \"<\", cutoff), orderBy(\"dueAt\")",
          "where(\"status\", \"==\", \"todo\"), where(\"dueAt\", \"<\", cutoff)",
        ],
        answers: [0, 3],
        feedback: [
          "Yes: equality plus a sort on a different field.",
          "No: equality filters can merge single-field indexes.",
          "No: a range and a sort on the same field use the single-field index.",
          "Yes: equality combined with a range on another field.",
        ],
        explain: "Combining range filters or sorts with filters on other fields needs a composite index.",
      },
      {
        type: "single",
        prompt: "Which operation still succeeds while the web client is offline (with persistence enabled)?",
        options: [
          "runTransaction that reads a task and then updates it",
          "A batched write updating two documents",
          "A callable function that sets a custom claim",
          "verifyIdToken in a Cloud Function for a new token",
        ],
        answer: 1,
        feedback: [
          "Transactions fail when the client is offline.",
          "Correct: batched writes execute offline and sync later.",
          "Callables need the network to reach the function.",
          "That runs on the server and needs the client to reach it first.",
        ],
        explain: "Batches queue locally; transactions need the server to check for conflicts.",
      },
      {
        type: "order",
        prompt: "Order the operations inside a transaction that assigns a task only if it isn't finished.",
        items: [
          "Read the task document with tx.get",
          "Throw if the task no longer exists",
          "Throw if the task's status is done",
          "Call tx.update to set assigneeId and updatedAt",
        ],
        explain: "All reads come first, then decisions, then writes. If the document changes before commit, Firestore re-runs the whole function.",
      },
      {
        type: "single",
        prompt: "A listener opens on 25 tasks. Two are edited (staying in the result), one is deleted, and the user reconnects after 50 minutes offline to 24 matching tasks. Using the documented rules, how many reads?",
        options: [
          "25 reads",
          "27 reads",
          "51 reads",
          "52 reads",
        ],
        answer: 2,
        feedback: [
          "That counts only the initial load.",
          "That forgets the reconnect after more than 30 minutes.",
          "Correct: 25 + 2 + 0 for the delete + 24 for the long reconnect.",
          "Deleted documents are not billed.",
        ],
        explain: "Initial result set, plus added or updated documents, plus a full re-query after more than 30 minutes disconnected.",
      },
      {
        type: "single",
        prompt: "Why should a task store `assigneeId: null` rather than omit the field when unassigned?",
        options: [
          "Null fields are excluded from billing for reads",
          "Omitted fields make the document exceed its size",
          "!= and not-in skip documents missing the field",
          "Rules can only compare fields that are null",
        ],
        answer: 2,
        feedback: [
          "Reads are billed per document, whatever its fields.",
          "Omitting a field makes a document smaller, not larger.",
          "Correct: storing an explicit value keeps the document visible to those queries.",
          "Rules can compare any value; this has nothing to do with rules.",
        ],
        explain: "Make states explicit so that every query operator can see them.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "This screen shows a live list of open tasks. After navigating back and forth a few times, usage graphs show reads climbing. Click the line that causes the leak.",
        code: "function openBoardScreen(db, boardId, render) {\n  const q = query(collection(db, `boards/${boardId}/tasks`), where(\"status\", \"==\", \"todo\"), limit(50));\n  const unsubscribe = onSnapshot(q, (snap) => render(snap.docs.map((d) => d.data())));\n  return () => {};\n}",
        answerLine: 4,
        fix: "  return unsubscribe;",
        explain: "The screen's cleanup function does nothing, so the listener is never detached. Every visit adds another live listener, each billed for its result set and its changes. Return the unsubscribe function as the cleanup.",
      },
    ],
  },
};

export const module4 = {
  id: "security-rules",
  title: "Security Rules",
  summary: "The rules language, authorisation patterns with claims and membership documents, data validation, and testing rules with the emulator.",
  lessons: [
    {
      id: "rules-language",
      title: "The Security Rules language",
      objectives: [
        "Read a rules file: rules_version, service, match paths and allow statements",
        "Explain default deny and why any matching allow wins",
        "Use request.auth, resource, request.resource and granular methods correctly",
      ],
      body: B("rules-language"),
      keyTerms: [
        { term: "match", definition: "A rules block that applies its allow statements to paths matching a pattern." },
        { term: "Recursive wildcard", definition: "A {name=**} segment that matches the rest of a path; in version 2 it can match zero segments." },
        { term: "Default deny", definition: "Requests that no rule allows are rejected." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Match a rules path",
        prompt: `Write \`matchPath(pattern, path)\`, a simplified model of how rules match paths. Both start with \`/\`, as in \`"/boards/{boardId}/tasks/{taskId}"\` and \`"/boards/b1/tasks/t1"\`.

- A literal segment must equal the path segment.
- \`{name}\` matches exactly one segment and binds it: \`{ name: "value" }\`.
- \`{name=**}\` may appear only as the **last** pattern segment. It matches **zero or more** remaining segments (version 2 behaviour) and binds them joined with \`/\` (an empty string for zero).
- Without a recursive wildcard, the segment counts must be equal. A match does not cascade into subcollections.

Return the bindings object for a match, or \`null\`.`,
        starter: "function matchPath(pattern, path) {\n  // your code\n}",
        solution: "function matchPath(pattern, path) {\n  const p = pattern.split(\"/\").filter(Boolean);\n  const s = path.split(\"/\").filter(Boolean);\n  const out = {};\n  for (let i = 0; i < p.length; i++) {\n    const seg = p[i];\n    const rec = /^\\{(\\w+)=\\*\\*\\}$/.exec(seg);\n    if (rec) {\n      out[rec[1]] = s.slice(i).join(\"/\");\n      return out;\n    }\n    if (i >= s.length) return null;\n    const v = /^\\{(\\w+)\\}$/.exec(seg);\n    if (v) out[v[1]] = s[i];\n    else if (seg !== s[i]) return null;\n  }\n  return p.length === s.length ? out : null;\n}",
        tests: [
          { name: "binds wildcards", check: "JSON.stringify(matchPath('/boards/{boardId}/tasks/{taskId}', '/boards/b1/tasks/t1')) === JSON.stringify({ boardId: 'b1', taskId: 't1' })" },
          { name: "literal mismatch", check: "matchPath('/boards/{boardId}/tasks/{taskId}', '/boards/b1/members/u1') === null" },
          { name: "no cascade into subcollections", check: "matchPath('/users/{userId}', '/users/alice/notes/n1') === null" },
          { name: "recursive wildcard matches many segments", check: "matchPath('/{document=**}', '/users/alice/notes/n1').document === 'users/alice/notes/n1'" },
          { name: "recursive wildcard matches zero segments (v2)", check: "JSON.stringify(matchPath('/boards/{b}/{rest=**}', '/boards/b1')) === JSON.stringify({ b: 'b1', rest: '' })" },
          { name: "path too short", check: "matchPath('/boards/{boardId}/tasks/{taskId}', '/boards/b1') === null" },
        ],
        hints: ["Split both on '/' and drop the empty first element.", "Handle the recursive wildcard by binding the rest of the path and returning immediately."],
      },
      check: [
        {
          type: "debug",
          language: "text",
          prompt: "Users should read and write only their own profile. In testing, Bob can read Alice's profile. Click the line responsible.",
          code: "rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    match /users/{userId} {\n      allow read, write: if request.auth != null && request.auth.uid == userId;\n    }\n    match /{document=**} {\n      allow read: if request.auth != null;\n    }\n  }\n}",
          answerLine: 8,
          fix: "      allow read: if false;",
          explain: "The recursive wildcard matches every document, and any matching allow wins. So any signed-in user can read every profile, whatever the careful rule above says. Remove the catch-all block, or never grant access in it. This was confirmed in the emulator.",
        },
        {
          type: "single",
          prompt: "In a create rule, what is `resource.data`?",
          options: [
            "The incoming document the client is trying to create",
            "An empty map, so field checks on it always pass",
            "Null, because the document doesn't exist yet",
            "The caller's user profile loaded by Firestore",
          ],
          answer: 2,
          feedback: [
            "That is request.resource.data.",
            "It isn't an empty map; reading fields from it errors and denies the request.",
            "Correct: on create there is no stored document, so check request.resource.data instead.",
            "Rules never load profiles automatically; use get() for that.",
          ],
          explain: "resource is the stored document, and request.resource is the result of the write. On create, only request.resource exists.",
        },
      ],
      takeaways: [
        "Start every rules file with rules_version = '2'.",
        "No allow means deny, and any matching allow grants access: avoid broad catch-all rules.",
        "resource is the stored state; request.resource is the state after the write.",
        "Errors (such as reading fields of null) deny the request.",
      ],
    },
    {
      id: "authorization-patterns",
      title: "Authorisation patterns: owners, claims and memberships",
      objectives: [
        "Write owner-only, claims-based and membership-based rules",
        "Explain the cost and call limits of get() and exists()",
        "Use getAfter() for batched setups, and protect immutable fields",
      ],
      body: B("authorization-patterns"),
      keyTerms: [
        { term: "Membership document", definition: "A document such as boards/{boardId}/members/{uid} whose existence and role grant access." },
        { term: "$( ) interpolation", definition: "Rules syntax for inserting a variable into a path, as in /boards/$(boardId)." },
        { term: "Privilege escalation", definition: "A user gaining rights they shouldn't have, for example by rewriting an ownership field." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Mirror the task write rules",
        prompt: `Model the capstone's task write rules (ignoring data validation, which is next lesson). Write \`canWriteTask(op, auth, membership, existing, incoming)\`:

- \`op\` is \`"create"\`, \`"update"\` or \`"delete"\`;
- \`auth\` is \`null\` (signed out) or \`{ uid, token }\`, where \`token.role\` may be \`"admin"\`;
- \`membership\` is the caller's member document \`{ role }\` or \`null\`;
- \`existing\` is the stored task (\`null\` on create); \`incoming\` is the task after the write (\`null\` on delete).

"Can edit" means the membership role is \`"owner"\` or \`"editor"\`. Rules:
- **create**: can edit, and \`incoming.createdBy === auth.uid\`;
- **update**: can edit, and \`incoming.createdBy === existing.createdBy\` (immutable);
- **delete**: admin claim, or (can edit and \`existing.createdBy === auth.uid\`);
- signed-out callers are always denied.`,
        starter: "function canWriteTask(op, auth, membership, existing, incoming) {\n  // your code\n}",
        solution: "function canWriteTask(op, auth, membership, existing, incoming) {\n  if (!auth) return false;\n  const canEdit = !!membership && [\"owner\", \"editor\"].includes(membership.role);\n  const isAdmin = !!auth.token && auth.token.role === \"admin\";\n  if (op === \"create\") return canEdit && incoming.createdBy === auth.uid;\n  if (op === \"update\") return canEdit && incoming.createdBy === existing.createdBy;\n  if (op === \"delete\") return isAdmin || (canEdit && existing.createdBy === auth.uid);\n  return false;\n}",
        tests: [
          { name: "editor creates own task", check: "canWriteTask('create', { uid: 'ed', token: {} }, { role: 'editor' }, null, { createdBy: 'ed' }) === true" },
          { name: "spoofed creator denied", check: "canWriteTask('create', { uid: 'ed', token: {} }, { role: 'editor' }, null, { createdBy: 'olivia' }) === false" },
          { name: "viewer cannot create", check: "canWriteTask('create', { uid: 'vic', token: {} }, { role: 'viewer' }, null, { createdBy: 'vic' }) === false" },
          { name: "createdBy is immutable", check: "canWriteTask('update', { uid: 'olivia', token: {} }, { role: 'owner' }, { createdBy: 'ed' }, { createdBy: 'olivia' }) === false" },
          { name: "owner edits someone's task", check: "canWriteTask('update', { uid: 'olivia', token: {} }, { role: 'owner' }, { createdBy: 'ed' }, { createdBy: 'ed' }) === true" },
          { name: "editor cannot delete others' task", check: "canWriteTask('delete', { uid: 'olivia', token: {} }, { role: 'owner' }, { createdBy: 'ed' }, null) === false" },
          { name: "admin can delete without membership", check: "canWriteTask('delete', { uid: 'ada', token: { role: 'admin' } }, null, { createdBy: 'ed' }, null) === true" },
          { name: "signed out denied", check: "canWriteTask('create', null, { role: 'owner' }, null, { createdBy: 'x' }) === false" },
          { name: "non-member denied", check: "canWriteTask('update', { uid: 'm', token: {} }, null, { createdBy: 'm' }, { createdBy: 'm' }) === false" },
        ],
        hints: ["Compute canEdit and isAdmin once at the top.", "Return false for unknown operations."],
      },
      check: [
        {
          type: "debug",
          language: "text",
          prompt: "Board members should be able to read tasks, but every member is denied. Click the faulty line.",
          code: "match /boards/{boardId}/tasks/{taskId} {\n  allow read: if request.auth != null\n    && exists(/databases/$(database)/documents/boards/boardId/members/$(request.auth.uid));\n}",
          answerLine: 3,
          fix: "    && exists(/databases/$(database)/documents/boards/$(boardId)/members/$(request.auth.uid));",
          explain: "Without $( ), boardId is a literal segment, so the rule checks a board whose ID is literally \"boardId\". Insert the variable with $(boardId). This was confirmed in the emulator.",
        },
        {
          type: "single",
          prompt: "A rule calls `get()` on the caller's membership document. A request is denied by a later condition. Is the `get()` billed?",
          options: [
            "No, because denied requests are never billed by Firestore",
            "Yes, rules reads are billed even when the request is denied",
            "Only if the membership document actually exists in the database",
            "Only on the Blaze plan; Spark projects get rule reads for free",
          ],
          answer: 1,
          feedback: [
            "Firebase's docs state that you're billed for reading documents even if your rules reject the request.",
            "Correct: each dependent document is billed once per evaluation.",
            "The docs don't make an exception for missing documents, and the call still counts against the access-call limit.",
            "Rules reads count against the same read quota and billing on both plans.",
          ],
          explain: "Prefer custom claims for global roles to save reads, and keep get() calls minimal and under the 10/20 limits.",
        },
        {
          type: "single",
          prompt: "A client creates a board and its owner-membership document in one batch. The membership rule must check the board's `ownerId`. Which function should it use?",
          options: [
            "get(), because it reads the board exactly as it is currently stored",
            "exists(), because it confirms the board has an owner",
            "getAfter(), because it sees the state after the batch commits",
            "resource.data, because the board is the parent document",
          ],
          answer: 2,
          feedback: [
            "The board doesn't exist yet in stored state, so get() fails.",
            "exists() would also see no board, and it can't check ownerId.",
            "Correct: getAfter() evaluates against the state after all writes in the batch.",
            "resource in a members rule is the membership document, not the board.",
          ],
          explain: "getAfter() lets rules validate multi-document writes as a whole. Our emulator batch test succeeded with it.",
        },
      ],
      takeaways: [
        "Owner-only rules compare the path or a field with request.auth.uid, using request.resource on create.",
        "Custom claims cost nothing in rules; membership get() and exists() calls cost a read each and are capped.",
        "Interpolate variables in paths with $( ).",
        "Use getAfter() for batched setup and keep ownership fields immutable.",
      ],
    },
    {
      id: "validating-data-in-rules",
      title: "Validating data, and why rules aren't filters",
      objectives: [
        "Validate allowed keys, required keys, types, lengths, enums and timestamps in rules",
        "Explain why rules are not filters, and write queries that satisfy them",
        "Keep client validation and rules validation consistent",
      ],
      body: B("validating-data-in-rules"),
      keyTerms: [
        { term: "keys().hasOnly", definition: "Rules check that a map contains no keys outside a given list." },
        { term: "keys().hasAll", definition: "Rules check that a map contains every key in a given list." },
        { term: "request.time", definition: "The server time of the request; equals a serverTimestamp() value on write." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Mirror the task validator",
        prompt: `Model the lesson's \`validTask\` rule. Write \`validTask(data, requestTime)\`, where \`data\` is the **merged** task after the write and \`requestTime\` stands in for \`request.time\` (a \`serverTimestamp()\` resolves to it).

Return \`true\` only if:
- the keys are a subset of \`title, status, assigneeId, createdBy, createdAt, updatedAt\` (hasOnly);
- \`title, status, createdBy, createdAt, updatedAt\` are all present (hasAll);
- \`title\` is a string of length 1 to 200;
- \`status\` is \`"todo"\`, \`"doing"\` or \`"done"\`;
- \`assigneeId\`, if present, is a string;
- \`updatedAt === requestTime\`.`,
        starter: "function validTask(data, requestTime) {\n  // your code\n}",
        solution: "function validTask(data, requestTime) {\n  const allowed = [\"title\", \"status\", \"assigneeId\", \"createdBy\", \"createdAt\", \"updatedAt\"];\n  const required = [\"title\", \"status\", \"createdBy\", \"createdAt\", \"updatedAt\"];\n  const keys = Object.keys(data);\n  if (!keys.every((k) => allowed.includes(k))) return false;\n  if (!required.every((k) => keys.includes(k))) return false;\n  if (typeof data.title !== \"string\" || data.title.length < 1 || data.title.length > 200) return false;\n  if (![\"todo\", \"doing\", \"done\"].includes(data.status)) return false;\n  if (\"assigneeId\" in data && typeof data.assigneeId !== \"string\") return false;\n  return data.updatedAt === requestTime;\n}",
        tests: [
          { name: "valid task", check: "validTask({ title: 'Ship it', status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === true" },
          { name: "extra key rejected", check: "validTask({ title: 'Ship it', status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 9, isAdmin: true }, 9) === false" },
          { name: "missing status rejected", check: "validTask({ title: 'Ship it', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false" },
          { name: "title type and length", check: "validTask({ title: 42, status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false && validTask({ title: '', status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false && validTask({ title: 'x'.repeat(201), status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false" },
          { name: "200 characters allowed", check: "validTask({ title: 'x'.repeat(200), status: 'done', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === true" },
          { name: "bad status", check: "validTask({ title: 'a', status: 'blocked', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false" },
          { name: "optional assigneeId must be a string", check: "validTask({ title: 'a', status: 'todo', assigneeId: 'vic', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === true && validTask({ title: 'a', status: 'todo', assigneeId: 7, createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false" },
          { name: "stale or client timestamp", check: "validTask({ title: 'a', status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 8 }, 9) === false" },
        ],
        hints: ["Object.keys gives you the keys to check against both lists.", "Use the in operator for the optional field."],
      },
      check: [
        {
          type: "debug",
          language: "text",
          prompt: "This rule should reject any field other than title and status. A client successfully writes `{ title: \"x\", status: \"todo\", isAdmin: true }`. Click the faulty line.",
          code: "match /tasks/{taskId} {\n  allow create: if request.auth != null\n    && request.resource.data.keys().hasAll(['title', 'status'])\n    && request.resource.data.title is string;\n}",
          answerLine: 3,
          fix: "    && request.resource.data.keys().hasOnly(['title', 'status'])",
          explain: "hasAll only requires the listed keys to be present; extra keys pass. hasOnly forbids anything outside the list. Use both when some fields are required and others optional. Confirmed in the emulator.",
        },
        {
          type: "scenario",
          scenario: "The rule on `notes` is `allow read: if request.auth != null && resource.data.ownerId == request.auth.uid;`. Alice owns every note in the database. Her app runs `getDocs(collection(db, \"notes\"))`.",
          prompt: "What happens?",
          options: [
            "It succeeds and returns all notes, since she owns them all",
            "It succeeds but rules quietly filter out other users' notes",
            "It is denied: the query could return notes she may not read",
            "It is denied only after the first note owned by someone else",
          ],
          answer: 2,
          feedback: [
            "Rules check the query's potential results, not the current data.",
            "Rules are not filters; they never trim results.",
            "Correct: add where(\"ownerId\", \"==\", uid) so the query itself guarantees the rule.",
            "Evaluation is all or nothing, decided before any results are returned.",
          ],
          explain: "Rules evaluate a query against its constraints. Match your query filters to your rule conditions.",
        },
      ],
      takeaways: [
        "Use hasOnly for allowed keys and hasAll for required keys.",
        "Check types, lengths and enums, and require updatedAt == request.time.",
        "request.resource.data on update is the merged document.",
        "Rules are not filters: queries must include constraints that match the rules.",
      ],
    },
    {
      id: "testing-rules-with-the-emulator",
      title: "Testing rules with the emulator",
      objectives: [
        "Set up @firebase/rules-unit-testing with initializeTestEnvironment",
        "Write allowed and denied cases with assertSucceeds and assertFails",
        "Run rule tests in CI with emulators:exec on a demo- project",
      ],
      body: B("testing-rules-with-the-emulator"),
      keyTerms: [
        { term: "authenticatedContext", definition: "A test context that makes requests as a given UID, optionally with token claims." },
        { term: "withSecurityRulesDisabled", definition: "A test helper for seeding data without rules." },
        { term: "assertFails", definition: "Resolves only if the operation is rejected by rules." },
      ],
      exercise: {
        type: "order",
        title: "Structure a rules test run",
        prompt: "Put the steps of a rules test file in the order they should run.",
        items: [
          "Call initializeTestEnvironment with a demo- project ID and the rules file",
          "Clear Firestore so earlier runs can't affect results",
          "Seed boards and memberships with withSecurityRulesDisabled",
          "Create contexts for an editor, a viewer and a signed-out visitor",
          "Assert allowed writes with assertSucceeds and denied ones with assertFails",
          "Call testEnv.cleanup() to release the emulator connections",
        ],
        explain: "Set up the environment, reset state, seed data with rules disabled, act as specific users, assert both outcomes, and clean up. Seeding through rules would make the setup depend on the rules you are testing.",
      },
      check: [
        {
          type: "single",
          prompt: "A team's rules test suite only contains `assertSucceeds` cases, and all pass. What is the main risk?",
          options: [
            "Nothing, because passing tests prove the rules are correct",
            "The suite would also pass with allow read, write: if true",
            "assertSucceeds is slower than assertFails, so CI may time out",
            "The emulator ignores rules unless assertFails is used once",
          ],
          answer: 1,
          feedback: [
            "Allowed-only tests can't detect rules that are too permissive.",
            "Correct: without denied cases, the most dangerous mistake, rules that are too open, goes undetected.",
            "Speed is not the concern here.",
            "The emulator enforces rules regardless of which assertions you use.",
          ],
          explain: "For each rule, test the allowed case and the main denied cases.",
        },
        {
          type: "multi",
          prompt: "Which test cases belong in a suite for the capstone's task-create rule? Select all that apply.",
          options: [
            "An editor creating a valid task succeeds",
            "A viewer creating a task fails",
            "A write with an extra isAdmin field fails",
            "The emulator UI loads in a browser",
          ],
          answers: [0, 1, 2],
          feedback: [
            "Yes: the allowed path.",
            "Yes: the role check.",
            "Yes: the hasOnly validation.",
            "No: that's tooling, not a rule behaviour (the capstone disables the UI anyway).",
          ],
          explain: "Test identity, role and each validation condition, with both outcomes.",
        },
      ],
      takeaways: [
        "Test rules like code, with allowed and denied cases for each rule.",
        "Seed data with rules disabled; act as users with authenticatedContext.",
        "Run the suite with emulators:exec on a demo- project in CI.",
      ],
    },
  ],
  assessment: {
    passMark: 0.7,
    questions: [
      {
        type: "debug",
        language: "text",
        prompt: "Users should only edit their own profile. In testing, Bob can overwrite Alice's profile. Click the faulty line.",
        code: "rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    match /users/{userId} {\n      allow read: if request.auth != null && request.auth.uid == userId;\n      allow write: if request.auth != null;\n    }\n  }\n}",
        answerLine: 6,
        fix: "      allow write: if request.auth != null && request.auth.uid == userId;",
        explain: "Being signed in isn't the same as being the owner. The write rule must compare request.auth.uid with userId. Confirmed in the emulator.",
      },
      {
        type: "debug",
        language: "text",
        prompt: "Users should be able to create notes they own, but every create is denied. Click the faulty line.",
        code: "match /notes/{noteId} {\n  allow read: if request.auth != null && resource.data.ownerId == request.auth.uid;\n  allow create: if request.auth != null && resource.data.ownerId == request.auth.uid;\n}",
        answerLine: 3,
        fix: "  allow create: if request.auth != null && request.resource.data.ownerId == request.auth.uid;",
        explain: "On create, resource is null, so reading resource.data.ownerId errors and denies. Check the incoming document with request.resource.data. Confirmed in the emulator.",
      },
      {
        type: "scenario",
        scenario: "An editor on a board changes a task's `createdBy` to their own UID, then deletes it under the rule \"editors may delete tasks they created\".",
        prompt: "Which rule condition prevents this?",
        options: [
          "request.resource.data.createdBy == resource.data.createdBy on update",
          "request.auth.token.role == 'editor' on both the update and delete rules",
          "resource.data.createdBy == request.auth.uid on the update rule",
          "exists() on the editor's membership document on delete only",
        ],
        answer: 0,
        feedback: [
          "Correct: making createdBy immutable on update closes the escalation path. Confirmed in the emulator.",
          "Per-board roles live in membership documents, and this wouldn't stop the field rewrite anyway.",
          "That would stop editors from editing anyone else's tasks at all, which is a different policy.",
          "Membership is already required; the problem is the rewritable ownership field.",
        ],
        explain: "Fields that other rules trust (owners, creators, creation times) must be immutable on update.",
      },
      {
        type: "single",
        prompt: "As of December 2026, what happens if a single-document request's rules make 11 `get()`/`exists()` calls?",
        options: [
          "The 11th call is skipped and evaluation continues",
          "The request is denied with a permission error",
          "It succeeds, but the extra call is billed double",
          "It succeeds, because the limit applies to queries only",
        ],
        answer: 1,
        feedback: [
          "Calls aren't skipped; exceeding the limit fails the evaluation.",
          "Correct: the documented limit is 10 for single-document requests and queries, and exceeding it denies.",
          "There's no double billing; the request is denied.",
          "The 10-call limit applies to single-document requests and queries alike.",
        ],
        explain: "Keep get()/exists() calls few, and use claims for global roles.",
      },
      {
        type: "multi",
        prompt: "Which conditions belong in a rule validating new tasks? Select all that apply.",
        options: [
          "request.resource.data.keys().hasOnly([...allowed fields])",
          "request.resource.data.createdAt == request.time",
          "request.resource.data.title.size() <= 200",
          "resource.data.title is string",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes: it blocks extra fields.",
          "Yes: it forces serverTimestamp() instead of a client clock.",
          "Yes: it bounds the size of user text.",
          "No: on create, resource is null; validate request.resource instead.",
        ],
        explain: "Validate the incoming document: keys, types, sizes, enums and server timestamps.",
      },
      {
        type: "single",
        prompt: "Why does the capstone's member-only rule on `boards/{boardId}/tasks` let a member list the whole tasks subcollection without a `where` clause?",
        options: [
          "Because subcollections are exempt from the rules-are-not-filters principle",
          "Because the rule depends on the path's boardId, which every result shares",
          "Because list requests are evaluated per document, then filtered",
          "Because exists() calls are skipped for list requests",
        ],
        answer: 1,
        feedback: [
          "No exemption exists; the same principle applies everywhere.",
          "Correct: every possible result is in that board, so the condition holds for the whole result set.",
          "Rules never filter; list requests are all or nothing.",
          "exists() is evaluated for lists too, and counts towards the limits.",
        ],
        explain: "When the condition depends on the path rather than on each document's fields, any query within that path satisfies it.",
      },
      {
        type: "order",
        prompt: "Order these from the first thing to write to the last when adding a new collection to an app.",
        items: [
          "Decide who may get, list, create, update and delete",
          "Write the rules with validation for each method",
          "Write emulator tests for allowed and denied cases",
          "Build the client code that reads and writes the collection",
        ],
        explain: "Rules first, tested, then the UI. Building the UI first tempts you to write rules that permit whatever the UI happens to do.",
      },
    ],
  },
};

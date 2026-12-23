export const module5 = {
  id: "server-storage-deployment",
  title: "Server code, storage and deployment",
  summary: "Cloud Functions triggers and callables, secrets and configuration, Cloud Storage with rules, and shipping responsibly: environments, preview channels, cost and user data.",
  lessons: [
    {
      id: "cloud-functions",
      title: "Cloud Functions: triggers, callables and HTTP",
      objectives: [
        "Write second-generation Firestore triggers, callable functions and HTTP functions",
        "Make event triggers idempotent and avoid trigger loops",
        "Validate input and authorisation in functions that use the Admin SDK",
      ],
      body: B("cloud-functions"),
      keyTerms: [
        { term: "Event trigger", definition: "A function that runs in response to an event such as a Firestore document being created." },
        { term: "At-least-once delivery", definition: "A guarantee that an event is delivered, possibly more than once." },
        { term: "HttpsError", definition: "The error class callable functions throw to send a standard error code to the client." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "An idempotent counter",
        prompt: `Model the \`onTaskCreated\` trigger as a pure function. Write \`applyTaskCreated(state, event)\`:

- \`state\` is \`{ processed: [eventIds...], taskCount: { [boardId]: number } }\`;
- \`event\` is \`{ id, boardId }\`;
- return a **new** state object, without mutating the input. If \`event.id\` is already in \`processed\`, return a state equal to the input (a retried delivery). Otherwise add the ID to \`processed\` and increment \`taskCount[boardId]\` (starting from 0 if missing).

This mirrors the marker-document pattern: the check, the marker and the increment happen together, so a retry changes nothing.`,
        starter: "function applyTaskCreated(state, event) {\n  // your code\n}",
        solution: "function applyTaskCreated(state, event) {\n  if (state.processed.includes(event.id)) return { processed: [...state.processed], taskCount: { ...state.taskCount } };\n  return {\n    processed: [...state.processed, event.id],\n    taskCount: { ...state.taskCount, [event.boardId]: (state.taskCount[event.boardId] || 0) + 1 },\n  };\n}",
        tests: [
          { name: "first delivery counts", check: "applyTaskCreated({ processed: [], taskCount: {} }, { id: 'e1', boardId: 'b1' }).taskCount.b1 === 1" },
          { name: "retried delivery doesn't double count", check: "(() => { const s1 = applyTaskCreated({ processed: [], taskCount: {} }, { id: 'e1', boardId: 'b1' }); const s2 = applyTaskCreated(s1, { id: 'e1', boardId: 'b1' }); return s2.taskCount.b1 === 1; })()" },
          { name: "different events count separately", check: "(() => { let s = { processed: [], taskCount: {} }; for (const id of ['e1', 'e2', 'e3']) s = applyTaskCreated(s, { id, boardId: 'b1' }); return s.taskCount.b1 === 3; })()" },
          { name: "out-of-order and other boards", check: "(() => { let s = { processed: [], taskCount: { b2: 4 } }; s = applyTaskCreated(s, { id: 'e9', boardId: 'b2' }); s = applyTaskCreated(s, { id: 'e1', boardId: 'b1' }); s = applyTaskCreated(s, { id: 'e9', boardId: 'b2' }); return s.taskCount.b2 === 5 && s.taskCount.b1 === 1; })()" },
          { name: "does not mutate input", check: "(() => { const s = { processed: [], taskCount: {} }; applyTaskCreated(s, { id: 'e1', boardId: 'b1' }); return s.processed.length === 0 && Object.keys(s.taskCount).length === 0; })()" },
        ],
        hints: ["Use spread syntax to copy arrays and objects.", "Return early for an already-processed event ID."],
      },
      check: [
        {
          type: "debug",
          language: "javascript",
          prompt: "This trigger keeps `updatedAt` current on every task write. In production, it runs endlessly and costs money. Click the line that causes the loop.",
          code: "export const touchTask = onDocumentWritten(\"boards/{boardId}/tasks/{taskId}\", async (event) => {\n  const after = event.data.after;\n  if (!after.exists) return;\n  await after.ref.update({ updatedAt: FieldValue.serverTimestamp() });\n});",
          answerLine: 4,
          fix: "  // remove this write: set updatedAt from the client and require it in rules, or exit early when only updatedAt changed",
          explain: "Writing to the document that triggered the function triggers it again, forever. Exit early when nothing meaningful changed, or set the value from the client and validate it in rules, as the capstone does with updatedAt == request.time.",
        },
        {
          type: "single",
          prompt: "Your `onDocumentCreated` trigger sends a welcome email. Users occasionally get two identical emails. What is the most likely cause, given Firebase's documented guarantees?",
          options: [
            "A bug in the email provider that only affects new accounts",
            "At-least-once delivery ran the trigger twice for one event",
            "Firestore created the document twice by mistake",
            "Ordering is guaranteed, so the trigger must have been deployed twice",
          ],
          answer: 1,
          feedback: [
            "Possible in theory, but the documented behaviour explains it fully.",
            "Correct: record event.id (for example in a marker document) and skip repeats.",
            "One creation produces one event; the duplication is in delivery.",
            "Ordering is explicitly not guaranteed, and a redeploy doesn't duplicate events.",
          ],
          explain: "Design every trigger to be idempotent.",
        },
      ],
      takeaways: [
        "Deploying functions needs Blaze; the emulator runs them free.",
        "Triggers may run more than once and out of order, so make them idempotent.",
        "Never write back to the triggering document without an exit condition.",
        "The Admin SDK bypasses rules, so validate auth and input in every callable.",
      ],
    },
    {
      id: "secrets-and-configuration",
      title: "Secrets and configuration for functions",
      objectives: [
        "Configure functions with defineString and defineInt parameters and .env files",
        "Store secrets with defineSecret and Secret Manager, and read them only at runtime",
        "Run functions locally with .secret.local overrides",
      ],
      body: B("secrets-and-configuration"),
      keyTerms: [
        { term: "defineSecret", definition: "Declares a secret parameter whose value comes from Cloud Secret Manager." },
        { term: ".secret.local", definition: "A git-ignored file of local secret overrides for the Functions emulator." },
        { term: "Secret binding", definition: "Listing a secret in a function's secrets option so that function can read it." },
      ],
      exercise: {
        type: "classify",
        title: "Where does it belong?",
        prompt: "Sort each value into where it belongs in a Firebase project.",
        categories: ["Client code (public)", ".env / defineString or defineInt", "defineSecret (Secret Manager)"],
        items: [
          { text: "The Firebase web config's projectId", category: "Client code (public)" },
          { text: "MAX_TITLE_LENGTH = 200", category: ".env / defineString or defineInt" },
          { text: "The region your functions deploy to", category: ".env / defineString or defineInt" },
          { text: "An email provider's API key", category: "defineSecret (Secret Manager)" },
          { text: "A payment webhook signing token", category: "defineSecret (Secret Manager)" },
          { text: "The App Check reCAPTCHA site key", category: "Client code (public)" },
        ],
        explain: "Public identifiers ship to the client. Non-secret settings go in parameters backed by .env files. Anything that grants access to another system belongs in Secret Manager, bound to the functions that need it.",
      },
      check: [
        {
          type: "debug",
          language: "javascript",
          prompt: "This function fails to deploy or reads an empty value for the token. Click the line that misuses the secret.",
          code: "const webhookToken = defineSecret(\"WEBHOOK_TOKEN\");\nconst expected = webhookToken.value();\n\nexport const webhook = onRequest({ secrets: [webhookToken] }, (req, res) => {\n  if (req.get(\"x-webhook-token\") !== expected) return res.status(401).send(\"unauthorised\");\n  res.json({ ok: true });\n});",
          answerLine: 2,
          fix: "// read webhookToken.value() inside the handler instead",
          explain: "Secret values are only available at runtime, inside the handler. Calling .value() at module load runs during configuration, where the secret isn't available. Move the call into the handler.",
        },
        {
          type: "single",
          prompt: "Your tests run the Functions emulator on a demo- project, and a function binds `defineSecret(\"WEBHOOK_TOKEN\")`. How do you supply a value?",
          options: [
            "Run firebase functions:secrets:set against the demo project",
            "Put the value in functions/.secret.local, which is git-ignored",
            "Hard-code a fallback value in the function's source code",
            "Add it to the client web config so the function can read it",
          ],
          answer: 1,
          feedback: [
            "That command writes to Secret Manager in a real project; a demo project has none.",
            "Correct: the emulator reads overrides from .secret.local. Our run used it.",
            "Hard-coded fallbacks tend to ship to production.",
            "Client config is public and never reaches function secrets.",
          ],
          explain: ".secret.local lets tests run without access to real secrets.",
        },
      ],
      takeaways: [
        "Use parameters and .env files for non-secret configuration.",
        "Use defineSecret, bind it with the secrets option, and call .value() only inside handlers.",
        "Secret Manager is billed beyond its free tier; the emulator uses .secret.local.",
      ],
    },
    {
      id: "cloud-storage-and-storage-rules",
      title: "Cloud Storage and Storage Rules",
      objectives: [
        "Upload files with the modular Storage SDK using per-user paths",
        "Write Storage rules that check ownership, size and content type",
        "State the current plan requirements for Cloud Storage for Firebase",
      ],
      body: B("cloud-storage-and-storage-rules"),
      keyTerms: [
        { term: "Bucket", definition: "A Cloud Storage container for files; Firebase projects have a default bucket." },
        { term: "request.resource.size", definition: "In Storage rules, the size in bytes of the file being uploaded." },
        { term: "contentType", definition: "The MIME type the client declares for an uploaded file." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Mirror the avatar Storage rules",
        prompt: `Model the lesson's Storage rules. Write \`canStorage(op, auth, path, file)\`:

- \`op\` is \`"read"\`, \`"create"\`, \`"update"\` or \`"delete"\`;
- \`auth\` is \`null\` or \`{ uid }\`;
- \`path\` is like \`"users/alice/avatar/me.png"\`; only paths of exactly the form \`users/{userId}/avatar/{fileName}\` are covered, and everything else is denied;
- \`file\` is the incoming file \`{ size, contentType }\` for create and update, and \`null\` otherwise.

Rules: signed-in users may read. The owner (\`auth.uid === userId\`) may create or update if \`size < 2 * 1024 * 1024\` and \`contentType\` starts with \`"image/"\`. The owner may delete.`,
        starter: "function canStorage(op, auth, path, file) {\n  // your code\n}",
        solution: "function canStorage(op, auth, path, file) {\n  const parts = path.split(\"/\");\n  if (parts.length !== 4 || parts[0] !== \"users\" || parts[2] !== \"avatar\" || !parts[1] || !parts[3]) return false;\n  if (!auth) return false;\n  const owner = auth.uid === parts[1];\n  if (op === \"read\") return true;\n  if (op === \"delete\") return owner;\n  if (op === \"create\" || op === \"update\") {\n    return owner && !!file && file.size < 2 * 1024 * 1024 && /^image\\//.test(file.contentType || \"\");\n  }\n  return false;\n}",
        tests: [
          { name: "owner uploads a small PNG", check: "canStorage('create', { uid: 'alice' }, 'users/alice/avatar/me.png', { size: 1000, contentType: 'image/png' }) === true" },
          { name: "other user denied", check: "canStorage('create', { uid: 'bob' }, 'users/alice/avatar/x.png', { size: 10, contentType: 'image/png' }) === false" },
          { name: "HTML denied", check: "canStorage('create', { uid: 'alice' }, 'users/alice/avatar/a.html', { size: 10, contentType: 'text/html' }) === false" },
          { name: "2 MiB limit is exclusive", check: "canStorage('update', { uid: 'alice' }, 'users/alice/avatar/a.png', { size: 2097152, contentType: 'image/png' }) === false && canStorage('update', { uid: 'alice' }, 'users/alice/avatar/a.png', { size: 2097151, contentType: 'image/png' }) === true" },
          { name: "owner can delete with no incoming file", check: "canStorage('delete', { uid: 'alice' }, 'users/alice/avatar/me.png', null) === true" },
          { name: "signed-in read, signed-out denied", check: "canStorage('read', { uid: 'bob' }, 'users/alice/avatar/me.png', null) === true && canStorage('read', null, 'users/alice/avatar/me.png', null) === false" },
          { name: "uncovered path denied", check: "canStorage('read', { uid: 'alice' }, 'users/alice/docs/cv.pdf', null) === false" },
        ],
        hints: ["Split the path and check its shape before anything else.", "Treat delete separately from create and update, because there is no incoming file."],
      },
      check: [
        {
          type: "debug",
          language: "text",
          prompt: "Users can upload avatars but can never delete them. Click the line that causes this.",
          code: "match /b/{bucket}/o {\n  match /users/{userId}/avatar/{fileName} {\n    allow read: if request.auth != null;\n    allow write: if request.auth != null && request.auth.uid == userId\n      && request.resource.size < 2 * 1024 * 1024;\n  }\n}",
          answerLine: 4,
          fix: "    allow delete: if request.auth != null && request.auth.uid == userId; allow create, update: if request.auth != null && request.auth.uid == userId",
          explain: "allow write includes delete, and a delete has no incoming file, so request.resource is null and reading .size errors, which denies the request. Use allow create, update for the size check and add a separate allow delete for the owner. The emulator logged a null value error here.",
        },
        {
          type: "single",
          prompt: "As of December 2026, what does Firebase's storage FAQ say about Cloud Storage for Firebase on the no-cost Spark plan?",
          options: [
            "Spark projects keep full access to appspot.com buckets indefinitely",
            "Since 3 February 2026 it requires Blaze; Spark buckets lose access",
            "Spark projects can store up to 5 GB but cannot serve downloads",
            "Storage was moved to App Hosting and needs a separate plan",
          ],
          answer: 1,
          feedback: [
            "The FAQ says Spark projects lose read and write access to these buckets, though the data isn't deleted.",
            "Correct: new default buckets need Blaze, and since that date the requirement applies to using Storage too. Blaze includes a no-cost quota.",
            "That isn't stated in the current FAQ; quote only fetched figures.",
            "Storage remains its own product.",
          ],
          explain: "Check the storage FAQ and pricing pages before planning. The emulator needs no plan.",
        },
      ],
      takeaways: [
        "Put the owner's UID in storage paths and compare it in rules.",
        "Check size and content type on create and update; handle delete separately.",
        "As of December 2026, Cloud Storage for Firebase needs the Blaze plan; the emulator is free.",
        "Prefer getBytes() or getBlob() for private files, and treat download URLs as sensitive.",
      ],
    },
    {
      id: "hosting-environments-cost-privacy",
      title: "Hosting, environments, cost and privacy",
      objectives: [
        "Use Hosting preview channels safely alongside separate environment projects",
        "Explain why budget alerts don't cap spending, and reduce common read costs",
        "Plan data minimisation and complete deletion of a user's data",
      ],
      body: B("hosting-environments-cost-privacy"),
      keyTerms: [
        { term: "Live channel", definition: "The Hosting channel that serves your production site." },
        { term: "Budget alert", definition: "A notification when spending reaches a threshold; it does not stop usage." },
        { term: "Data minimisation", definition: "Collecting and keeping only the personal data a feature actually needs." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Generate an account-deletion plan",
        prompt: `Write \`deletionPlan(uid, data)\`, which returns an ordered array of step strings for deleting a user's data. \`data\` is \`{ boards: [{ id, ownerId, memberIds }], hasAvatar }\`.

Steps, in this order:
1. \`"recursive-delete users/<uid>"\`;
2. if \`hasAvatar\`, \`"delete-files users/<uid>/avatar/"\`;
3. for each board (in array order) where the user is in \`memberIds\` but **not** the owner: \`"delete-doc boards/<id>/members/<uid>"\`;
4. for each board the user owns: \`"review-owned boards/<id>"\` (transfer ownership or delete; a human or policy decides);
5. last: \`"delete-auth-user <uid>"\`.`,
        starter: "function deletionPlan(uid, data) {\n  // your code\n}",
        solution: "function deletionPlan(uid, data) {\n  const steps = [\"recursive-delete users/\" + uid];\n  if (data.hasAvatar) steps.push(\"delete-files users/\" + uid + \"/avatar/\");\n  for (const b of data.boards) {\n    if (b.ownerId !== uid && b.memberIds.includes(uid)) steps.push(\"delete-doc boards/\" + b.id + \"/members/\" + uid);\n  }\n  for (const b of data.boards) {\n    if (b.ownerId === uid) steps.push(\"review-owned boards/\" + b.id);\n  }\n  steps.push(\"delete-auth-user \" + uid);\n  return steps;\n}",
        tests: [
          { name: "lesson example", check: "JSON.stringify(deletionPlan('u1', { hasAvatar: true, boards: [{ id: 'b1', ownerId: 'u1', memberIds: ['u1', 'u2'] }, { id: 'b2', ownerId: 'u2', memberIds: ['u2', 'u1'] }] })) === JSON.stringify(['recursive-delete users/u1', 'delete-files users/u1/avatar/', 'delete-doc boards/b2/members/u1', 'review-owned boards/b1', 'delete-auth-user u1'])" },
          { name: "no avatar, no boards", check: "JSON.stringify(deletionPlan('u9', { hasAvatar: false, boards: [] })) === JSON.stringify(['recursive-delete users/u9', 'delete-auth-user u9'])" },
          { name: "ignores boards the user isn't on", check: "deletionPlan('u1', { hasAvatar: false, boards: [{ id: 'b3', ownerId: 'u2', memberIds: ['u2'] }] }).length === 2" },
          { name: "auth user deleted last", check: "(() => { const s = deletionPlan('u1', { hasAvatar: true, boards: [{ id: 'b1', ownerId: 'u1', memberIds: ['u1'] }] }); return s[s.length - 1] === 'delete-auth-user u1'; })()" },
        ],
        hints: ["Loop over boards twice: memberships first, then owned boards."],
      },
      check: [
        {
          type: "single",
          prompt: "You deploy a branch to a Hosting preview channel to show a client. What should you know as of December 2026?",
          options: [
            "Preview channels are private to project members unless made public",
            "It's public to anyone with the URL; default expiry is 7 days",
            "It never expires until you delete it, like the live channel",
            "It uses a separate Firestore database that is created automatically",
          ],
          answer: 1,
          feedback: [
            "The docs state preview channels are public to anyone who knows the URL.",
            "Correct: the default expiry is 7 days, and up to 30 days can be set.",
            "Only the live channel never expires.",
            "Hosting serves front-end files only; the build talks to whichever project its config names.",
          ],
          explain: "Point preview builds at a staging project, and assume the URL may be shared.",
        },
        {
          type: "single",
          prompt: "A team sets a budget alert at a modest monthly amount and assumes this protects them from a runaway bill. Is that right?",
          options: [
            "Yes, because budgets automatically stop all services at the threshold",
            "Yes, but only for Firestore; other products ignore budgets",
            "No, because alerts notify you but do not cap usage or charges",
            "No, because budget alerts are unavailable on the Blaze plan",
          ],
          answer: 2,
          feedback: [
            "Firebase states explicitly that budget alerts do not cap usage.",
            "Alerts don't cap any product; some products support separate spend caps.",
            "Correct: alerts tell you to act. The pricing page recommends spend caps for some products, such as Cloud Functions.",
            "Budget alerts are a Blaze-plan tool.",
          ],
          explain: "Treat alerts as an early warning, and design to limit reads, listeners and abuse.",
        },
      ],
      takeaways: [
        "Preview channels are public and expire (7 days by default, up to 30).",
        "Use one project per environment, and deploy rules and indexes from version control.",
        "Budget alerts don't cap spending; reduce reads by design.",
        "Minimise data, and delete a user's Firestore and Storage data when their account goes.",
      ],
    },
  ],
  assessment: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A board's `taskCount` is maintained by an `onDocumentCreated` trigger that runs `board.update({ taskCount: FieldValue.increment(1) })`. Over time the count drifts above the real number of tasks.",
        prompt: "What is the best fix?",
        options: [
          "Let clients update taskCount as well, so it self-corrects over time",
          "Record each event.id with the increment in one transaction",
          "Switch the trigger to onDocumentWritten so it sees every change",
          "Recount every task on each trigger with a full collection read",
        ],
        answer: 1,
        feedback: [
          "Client writes make the counter less trustworthy, not more.",
          "Correct: a marker document per event makes retries harmless. Our emulator run used this pattern.",
          "onDocumentWritten fires on updates too, which makes over-counting worse unless you filter for creates.",
          "That works but costs a read per task on every creation, and grows with the board.",
        ],
        explain: "At-least-once delivery means triggers must be idempotent.",
      },
      {
        type: "multi",
        prompt: "Which statements are true as of December 2026? Select all that apply.",
        options: [
          "Deploying Cloud Functions requires the Blaze plan",
          "The Functions emulator runs without a billing account",
          "Budget alerts stop services when the budget is reached",
          "Firebase Extensions are announced to shut down on 31 March 2027",
        ],
        answers: [0, 1, 3],
        feedback: [
          "True: Cloud Functions is a Blaze feature with a no-cost quota.",
          "True: everything in this course runs locally for free.",
          "False: alerts don't cap usage; some products support separate spend caps.",
          "True: per the Delete User Data extension page.",
        ],
        explain: "Flag paid features, and keep the essential workflow on the emulators.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "This callable lets admins delete any board. Click the line that lets any signed-in user use it.",
        code: "export const deleteBoard = onCall(async (request) => {\n  if (!request.auth) throw new HttpsError(\"unauthenticated\", \"Sign in first.\");\n  const { boardId } = request.data;\n  if (typeof boardId !== \"string\") throw new HttpsError(\"invalid-argument\", \"boardId required\");\n  await getFirestore().recursiveDelete(getFirestore().doc(`boards/${boardId}`));\n  return { deleted: boardId };\n});",
        answerLine: 5,
        fix: "  if (request.auth.token.role !== \"admin\") throw new HttpsError(\"permission-denied\", \"Admins only.\"); await getFirestore().recursiveDelete(getFirestore().doc(`boards/${boardId}`));",
        explain: "The function authenticates and validates input but never authorises. The Admin SDK bypasses rules, so line 5 deletes any board for any signed-in caller. Check request.auth.token.role before the delete.",
      },
      {
        type: "single",
        prompt: "Where should a payment provider's webhook signing secret live for a Cloud Function?",
        options: [
          "In functions/.env, committed so all environments share it",
          "In defineSecret, set with firebase functions:secrets:set",
          "In the Firebase web config so the client can sign requests",
          "In a Firestore document readable only by admins",
        ],
        answer: 1,
        feedback: [
          ".env files are configuration, often committed; secrets don't belong there.",
          "Correct: Secret Manager, bound to the function and read with .value() at runtime.",
          "The web config is public by design.",
          "Rules-protected data is less suitable than Secret Manager and is exposed if rules go wrong.",
        ],
        explain: "Secrets go in Secret Manager via defineSecret; use .secret.local for the emulator.",
      },
      {
        type: "single",
        prompt: "An avatar rule checks `request.auth.uid == userId && request.resource.size < 2 * 1024 * 1024` but not the content type. What risk remains?",
        options: [
          "Users can upload files to other users' avatar paths",
          "Users can upload an HTML file with script as their avatar",
          "Files over 2 MiB are accepted when they are uploaded in chunks",
          "Signed-out users can delete any avatar they find",
        ],
        answer: 1,
        feedback: [
          "The UID check prevents writing to other users' paths.",
          "Correct: without contentType.matches('image/.*'), a text/html upload is accepted. Confirmed in the emulator.",
          "The size check applies to the whole incoming file.",
          "The rule requires a matching UID, so signed-out requests are denied.",
        ],
        explain: "Check content type as well as size and owner, and never serve user uploads from your app's origin.",
      },
      {
        type: "order",
        prompt: "Order the steps of an account-deletion routine so that a failure part-way can be retried safely.",
        items: [
          "Recursively delete the user's profile document and its subcollections",
          "Delete the user's files under their Storage path",
          "Remove their membership documents from shared boards",
          "Transfer or delete boards they own, per policy",
          "Delete the Authentication user",
        ],
        explain: "Delete the Auth user last. If anything fails earlier, the routine can run again with the same UID; deleting the account first would orphan data that's then hard to find.",
      },
      {
        type: "single",
        prompt: "Which practice most directly reduces Firestore read costs in a busy app?",
        options: [
          "Adding a composite index for every combination of fields",
          "Narrow listeners with limit(), and unsubscribe them",
          "Storing all of a user's data in one large document",
          "Re-creating listeners on every render to keep data fresh",
        ],
        answer: 1,
        feedback: [
          "Unneeded indexes add storage and write cost; they don't reduce reads.",
          "Correct: smaller result sets and detached listeners mean fewer billed reads.",
          "Large documents hit the 1 MiB limit, and every change re-sends the whole document.",
          "Each new listener is billed for its full result set again.",
        ],
        explain: "Listeners bill per document in the result set and per change, so keep them small and short-lived.",
      },
    ],
  },
};

export const project = {
  title: "Team task board on Firebase",
  brief: `Build a team task board for a small organisation, as a web app using the **modular JavaScript SDK**, running entirely on the **Firebase Local Emulator Suite** with a \`demo-\` project. You need no Google account, no billing account and no deploy.

People sign in with email and password. A user can create boards. The board owner invites members as **editors** or **viewers**. Editors create and update tasks; viewers only read. Organisation **admins**, identified by a \`role: "admin"\` custom claim, can read any board and delete any task. A callable function lets admins grant roles. A Firestore trigger keeps an accurate \`taskCount\` on each board.

The data model is \`users/{uid}\`, \`boards/{boardId}\` (with \`name\`, \`ownerId\` and \`taskCount\`), \`boards/{boardId}/members/{uid}\` (with \`role\`), and \`boards/{boardId}/tasks/{taskId}\` (with \`title\`, \`status\`, an optional \`assigneeId\`, \`createdBy\`, \`createdAt\` and \`updatedAt\`).

Security matters more than polish. Your rules must authorise **and** validate every write, and an emulator test suite must prove both the allowed and the denied cases. Deployment is an optional stretch goal and needs the Blaze plan.`,
  requirements: [
    "The app initialises Firebase with placeholder config on a demo- project and connects Auth, Firestore and Functions to the emulators before any request",
    "Sign-up, sign-in and sign-out work, routing waits for the first onAuthStateChanged callback, and failed sign-ins show one generic message",
    "Creating a board writes the board and the owner's membership document in one batched write, allowed by a getAfter() rule",
    "Firestore rules enforce: members read a board and its tasks; owners and editors create and update tasks; only owners manage members; admins (custom claim) read any board and delete any task",
    "Task writes are validated in rules: hasOnly and hasAll keys, title string of 1–200 characters, status in todo/doing/done, optional string assigneeId, createdBy equal to the caller on create and immutable on update, and timestamps equal to request.time",
    "An emulator test suite using @firebase/rules-unit-testing covers at least 20 cases, including at least one denied case for every rule condition",
    "A callable setRole function grants roles only when the caller has the admin claim and the role is in an allowed list; the client forces a token refresh to pick up new claims",
    "An onDocumentCreated trigger maintains boards/{boardId}.taskCount idempotently using event IDs",
    "Task lists use a narrow query with limit(), and listeners are unsubscribed when the view closes",
  ],
  milestones: [
    {
      id: "setup",
      title: "Project and emulator setup",
      description: "Create firebase.json with Firestore, Auth, Functions (and optionally Storage) emulators on a demo- project, and a minimal web page that initialises the modular SDK and connects to them.",
      checks: [
        "npx firebase emulators:exec --project demo-<name> \"node -e 1\" starts and stops cleanly with no login",
        "The page signs up a test user against the Auth emulator, and the user appears in the emulator's data",
      ],
    },
    {
      id: "rules-and-tests",
      title: "Rules with a test suite",
      description: "Write firestore.rules for users, boards, members and tasks, with validation, and a rules-unit-testing suite run with emulators:exec.",
      checks: [
        "Allowed cases pass with assertSucceeds and denied cases pass with assertFails",
        "Temporarily replacing a task rule with allow write: if true makes at least one test fail",
        "A query on another collection that doesn't match its rule's constraint is denied in a test",
      ],
    },
    {
      id: "client-app",
      title: "Board and task UI",
      description: "Build sign-in, board creation (batched), member management for owners, and a live task list with create, update and assign (using a transaction).",
      checks: [
        "Two browser windows signed in as different members see task changes live",
        "A viewer's attempt to create a task shows a permission error message rather than failing silently",
        "Assigning a task uses runTransaction and refuses tasks that are already done",
      ],
    },
    {
      id: "functions",
      title: "Functions: roles and counters",
      description: "Add a callable setRole (admin only) and an idempotent onTaskCreated trigger. Bootstrap the first admin from a script that uses the Admin SDK against the emulator.",
      checks: [
        "A non-admin calling setRole receives functions/permission-denied",
        "After an admin grants a role, the target user sees it after getIdTokenResult(true)",
        "Creating three tasks results in taskCount 3",
      ],
    },
  ],
  testCases: [
    {
      name: "Viewer cannot create tasks",
      steps: "Seed a board where vic is a viewer. As vic, attempt to create a valid task.",
      expected: "The write is denied by rules (assertFails passes); no task document exists.",
    },
    {
      name: "Extra fields are rejected",
      steps: "As an editor, create a task that includes isAdmin: true.",
      expected: "Denied by the hasOnly check.",
    },
    {
      name: "Creator cannot be rewritten",
      steps: "As the board owner, update a task created by ed and set createdBy to the owner's UID.",
      expected: "Denied, because createdBy must equal resource.data.createdBy.",
    },
    {
      name: "Client timestamps are rejected",
      steps: "As an editor, create a task with updatedAt set to a client-made timestamp instead of serverTimestamp().",
      expected: "Denied, because updatedAt must equal request.time.",
    },
    {
      name: "Admin claim grants cross-board deletion",
      steps: "Create a test context with the claim role: admin for a user who is not a member, and delete a task.",
      expected: "The delete succeeds; the same delete by a non-member without the claim fails.",
    },
    {
      name: "Trigger is idempotent",
      steps: "Create three tasks on a board and wait for the trigger; inspect processedEvents and taskCount.",
      expected: "taskCount is 3, and there is one marker document per event.",
    },
  ],
  rubric: [
    {
      criterion: "Authorisation rules",
      levels: {
        excellent: "Every collection has granular rules covering identity, membership roles and admin claims, using getAfter() for batched setup and immutable ownership fields; there are no catch-all rules.",
        proficient: "Rules enforce membership and roles correctly for all main operations, with minor gaps such as a missing immutability check.",
        developing: "Rules rely on request.auth != null alone in places, or include a broad wildcard rule.",
      },
    },
    {
      criterion: "Data validation",
      levels: {
        excellent: "Task and board writes check allowed and required keys, types, lengths, enums and server timestamps, and the client validates the same limits from a shared module.",
        proficient: "Tasks are validated thoroughly; boards or members are validated lightly.",
        developing: "Validation is missing or only done in the client.",
      },
    },
    {
      criterion: "Test suite",
      levels: {
        excellent: "Twenty or more cases, with a denied case for every rule condition and query-constraint tests; the suite runs in one emulators:exec command on a demo- project.",
        proficient: "Covers allowed and denied cases for the main rules, with some validation conditions untested.",
        developing: "Only allowed cases, or tests that must be run manually.",
      },
    },
    {
      criterion: "Server code",
      levels: {
        excellent: "setRole authenticates, authorises and validates; the trigger is idempotent with event markers; no secrets are in code; errors use HttpsError codes.",
        proficient: "Functions work and check admin status, but idempotency or input validation is incomplete.",
        developing: "Functions trust client-supplied UIDs or roles, or double-count on retries.",
      },
    },
    {
      criterion: "Cost and privacy awareness",
      levels: {
        excellent: "Listeners are narrow, limited and unsubscribed; only needed fields are stored; a written plan explains account deletion and which features would need Blaze in production.",
        proficient: "Listeners are limited, and the README notes billing-relevant features.",
        developing: "Listeners are unbounded or leak, and cost and data retention aren't considered.",
      },
    },
  ],
  estimatedMinutes: 720,
  stretch: [
    "Add Cloud Storage task attachments under boards/{boardId}/tasks/{taskId}/ with Storage rules for size, content type and access, plus Storage rules tests",
    "Add App Check with the debug provider locally, and document an enforcement plan",
    "Create a separate staging project and deploy rules, indexes and Hosting to a preview channel (requires a real project; Functions deploy requires Blaze)",
    "Write an account-deletion callable that follows the course's deletion plan, with tests",
  ],
};

export const final = {
  passMark: 0.7,
  questions: [
    {
      type: "single",
      prompt: "A teammate says: \"Our Firebase apiKey is in the JavaScript bundle, so anyone can read our database.\" What is the accurate reply?",
      options: [
        "Correct, so the key must be rotated monthly to stay safe",
        "The key only identifies the project; the rules decide data access",
        "Correct, unless the key is restricted to a single domain",
        "The key is encrypted inside the bundle, so it can't be used",
      ],
      answer: 1,
      feedback: [
        "Rotating a public identifier protects nothing.",
        "Correct: Security Rules, App Check and IAM protect data; the key identifies the project.",
        "Domain restrictions help with quota abuse but don't replace rules for data access.",
        "Bundled keys are plain text; they simply aren't secrets.",
      ],
      explain: "Firebase API keys are fine in client code. Protect data with rules and App Check.",
    },
    {
      type: "single",
      prompt: "Which project ID makes it impossible for local tests to touch real Firebase resources?",
      options: [
        "acme-tasks-dev",
        "demo-acme-tasks",
        "acme-tasks-test",
        "local-acme-tasks",
      ],
      answer: 1,
      feedback: [
        "A dev project is still a real project with live resources.",
        "Correct: demo- projects have no live resources, so code can only talk to the emulators.",
        "Naming a project \"test\" doesn't make it a demo project.",
        "Only the demo- prefix has that special meaning.",
      ],
      explain: "Use demo- project IDs for emulator work and CI.",
    },
    {
      type: "scenario",
      scenario: "An Express endpoint reads `req.body.uid` to decide whose tasks to return. The web app sends the signed-in user's UID in the body.",
      prompt: "What should change?",
      options: [
        "Nothing, since the web app always sends the correct UID",
        "Send the ID token and derive the UID with verifyIdToken",
        "Encrypt the UID in the body with a key shipped in the app",
        "Move the UID into a cookie so users can't edit it as easily",
      ],
      answer: 1,
      feedback: [
        "Any caller can send any UID; the web app is not the only client.",
        "Correct: only a verified token proves identity.",
        "A key shipped in the app is public, so the encryption proves nothing.",
        "Cookies are just as editable as request bodies.",
      ],
      explain: "Identity on the server comes from a verified ID token, never from request data.",
    },
    {
      type: "single",
      prompt: "An admin grants Lee the `role: \"admin\"` claim. When does Lee's app see it?",
      options: [
        "Immediately, because claims are pushed to clients in real time",
        "When Lee's app gets a new ID token, e.g. via getIdToken(true)",
        "Only after Lee deletes and recreates the account",
        "After the claim is copied into Lee's users/{uid} document",
      ],
      answer: 1,
      feedback: [
        "Claims aren't pushed; they arrive with a new token.",
        "Correct: claims propagate to the next token issued; force a refresh when it matters.",
        "Existing accounts can receive claims.",
        "Rules read claims from the token, not from a document.",
      ],
      explain: "Signal a role change (for example with a marker document) and force a token refresh.",
    },
    {
      type: "multi",
      prompt: "Which designs keep a Firestore task board within limits and costs? Select all that apply.",
      options: [
        "Comments in a tasks/{taskId}/comments subcollection",
        "A listener with where() and limit() that is unsubscribed on close",
        "All of a board's tasks in one array field on the board document",
        "Storing an explicit assigneeId: null for unassigned tasks",
      ],
      answers: [0, 1, 3],
      feedback: [
        "Yes: unbounded data belongs in subcollections.",
        "Yes: narrow, short-lived listeners cut reads.",
        "No: the board hits the 1 MiB limit, and every change re-sends all tasks.",
        "Yes: != and not-in queries can then see unassigned tasks.",
      ],
      explain: "Model unbounded data as collections, keep listeners narrow, and make states explicit.",
    },
    {
      type: "single",
      prompt: "Which query needs a composite index in production?",
      options: [
        "where(\"status\", \"==\", \"todo\")",
        "where(\"status\", \"==\", \"todo\"), orderBy(\"dueAt\")",
        "where(\"dueAt\", \"<\", cutoff), orderBy(\"dueAt\")",
        "where(\"status\", \"==\", \"todo\"), where(\"boardId\", \"==\", id)",
      ],
      answer: 1,
      feedback: [
        "A single equality filter uses the automatic single-field index.",
        "Correct: equality plus a sort on another field needs a composite index, which the emulator won't warn you about.",
        "A range and a sort on the same field use the single-field index.",
        "Equality filters can merge single-field indexes.",
      ],
      explain: "Collect index needs from a real staging project, then commit firestore.indexes.json.",
    },
    {
      type: "debug",
      language: "text",
      prompt: "Editors should not be able to add unexpected fields to tasks. A write with `priority: 1` succeeds. Click the faulty line.",
      code: "function validTask(data) {\n  return data.keys().hasAll(['title', 'status', 'createdBy', 'createdAt', 'updatedAt'])\n    && data.title is string\n    && data.status in ['todo', 'doing', 'done'];\n}",
      answerLine: 2,
      fix: "  return data.keys().hasOnly(['title', 'status', 'assigneeId', 'createdBy', 'createdAt', 'updatedAt']) && data.keys().hasAll(['title', 'status', 'createdBy', 'createdAt', 'updatedAt'])",
      explain: "hasAll checks required keys but permits extras. Add hasOnly with the allowed list.",
    },
    {
      type: "scenario",
      scenario: "Rule: `allow read: if request.auth != null && resource.data.ownerId == request.auth.uid;` on `notes`. A client runs `getDocs(query(collection(db, \"notes\"), where(\"ownerId\", \"==\", uid)))`.",
      prompt: "What happens?",
      options: [
        "Denied, because rules never allow list requests on a collection",
        "Allowed, because the where clause guarantees the rule",
        "Allowed, but rules filter out other users' notes",
        "Denied, because ownerId needs a composite index",
      ],
      answer: 1,
      feedback: [
        "Rules allow lists when the query's constraints satisfy them.",
        "Correct: every possible result has ownerId == uid. Confirmed in the emulator.",
        "Rules never filter results.",
        "A single equality filter uses the automatic index.",
      ],
      explain: "Rules are not filters: write queries whose constraints match the rules.",
    },
    {
      type: "single",
      prompt: "Why does the capstone's membership rule use `getAfter()` when a board and its first member are created together?",
      options: [
        "Because getAfter() is cheaper than get() and is never billed as a document read",
        "Because the board doesn't exist yet; only post-batch state shows ownerId",
        "Because get() can't read documents in a different collection",
        "Because getAfter() bypasses the 10-call access limit",
      ],
      answer: 1,
      feedback: [
        "No such pricing difference is documented; both are document access calls.",
        "Correct: getAfter() evaluates the state as if the batch had committed.",
        "get() can read any document path in the database.",
        "getAfter() counts as a document access call too.",
      ],
      explain: "Use getAfter() to validate multi-document writes as a unit.",
    },
    {
      type: "order",
      prompt: "Order the parts of a rules test in @firebase/rules-unit-testing.",
      items: [
        "initializeTestEnvironment with the rules and a demo- project",
        "clearFirestore to reset data",
        "Seed data inside withSecurityRulesDisabled",
        "assertSucceeds and assertFails as specific users",
        "cleanup to release resources",
      ],
      explain: "Set up, reset, seed without rules, assert both outcomes, then clean up.",
    },
    {
      type: "single",
      prompt: "A Firestore trigger may be delivered more than once for one event. Which implementation is safe?",
      options: [
        "Increment the counter directly; duplicates are rare enough to ignore",
        "Write an event.id marker in the same transaction as the increment",
        "Sleep for a second before incrementing so duplicates can settle",
        "Rely on ordering so the second delivery always arrives last",
      ],
      answer: 1,
      feedback: [
        "Rare duplicates still corrupt counts over time.",
        "Correct: the marker makes retries no-ops. Verified in the emulator.",
        "Timing doesn't stop a second invocation from incrementing.",
        "Ordering is explicitly not guaranteed.",
      ],
      explain: "At-least-once delivery requires idempotent handlers.",
    },
    {
      type: "multi",
      prompt: "As of December 2026, which require the Blaze plan in a real project? Select all that apply.",
      options: [
        "Deploying Cloud Functions",
        "Using Cloud Storage for Firebase",
        "Running the Firestore emulator locally",
        "Installing a Firebase Extension",
      ],
      answers: [0, 1, 3],
      feedback: [
        "Yes: Cloud Functions is a Blaze feature, with a no-cost quota.",
        "Yes: per the storage FAQ, since 3 February 2026.",
        "No: the emulators are free and need no project at all with a demo- ID.",
        "Yes: installing extensions requires Blaze (and extensions are scheduled to shut down on 31 March 2027).",
      ],
      explain: "Flag paid features, and keep learning and testing on the emulators.",
    },
    {
      type: "short",
      prompt: "A user asks you to delete their account from your Firebase task board. Describe what your deletion routine does, in what order, and why.",
      modelAnswer: "A server-side routine (a callable or admin script using the Admin SDK) finds everything keyed on the UID. It recursively deletes users/{uid}, deletes the user's files under their Storage path, removes their membership documents from shared boards, and transfers or deletes boards they own according to policy, anonymising shared tasks if the privacy policy allows keeping them. It deletes the Authentication user last, so that if any step fails the routine can be retried with the same UID. Deleting the Auth user alone leaves Firestore and Storage data behind.",
      keyPoints: [
        "Deleting the Auth user does not delete Firestore or Storage data",
        "Runs server-side with the Admin SDK (recursiveDelete for subcollections)",
        "Handles owned and shared boards by policy (transfer, delete or anonymise)",
        "Deletes the Auth user last so failures can be retried",
      ],
    },
  ],
};

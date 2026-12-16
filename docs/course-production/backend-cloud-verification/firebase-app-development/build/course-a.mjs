// Course metadata + modules 1-2. Bodies are loaded from m*.md by build.mjs via B(id).
export const meta = {
  id: "firebase-app-development",
  version: 1,
  status: "draft",
  title: "Firebase Application Development",
  subtitle: "Build secure, real-time web apps on Firebase, tested locally",
  summary:
    "Build web apps on Firebase with the modular JavaScript SDK: Authentication and custom claims, Firestore data modelling, Security Rules you can test, Cloud Functions, Cloud Storage and Hosting, all runnable for free on the Local Emulator Suite.",
  description: `Firebase lets the browser talk straight to a hosted database. That makes apps fast to build, and it moves your security model into a small policy language, Security Rules, that most tutorials barely test. This course teaches Firebase the way production teams use it: rules first, roles from verified tokens, data models that respect Firestore's limits and billing, and server code where clients can't be trusted.

You will work with the modular JavaScript SDK and the Firebase Local Emulator Suite on a \`demo-\` project, so you need no Google account, no billing account and no deploy. Every rules sample and client-SDK sample in the lessons was run against the emulators in December 2026, and features that need the paid Blaze plan are flagged where they appear.

Each lesson explains why a pattern works, corrects a common misconception and gives you practice. Firebase itself can't run in the in-app runner, so the code exercises model Firebase decisions as small JavaScript functions (a rules decision, a fan-out plan, an index check), and rules debugging uses click-the-faulty-line questions. The capstone is a team task board with role-based access through custom claims, validated Firestore rules backed by an emulator test suite, and a Cloud Functions trigger, all running locally.`,
  school: "programming",
  track: "Backend & Cloud",
  level: "intermediate",
  audience: "JavaScript developers who want to build and secure real web apps on Firebase, and teams reviewing an existing Firebase project.",
  updated: "2026-12",
  tags: ["firebase", "firestore", "security rules", "firebase authentication", "custom claims", "cloud functions", "cloud storage", "emulator suite", "app check", "nosql", "backend", "javascript"],
  skills: [
    "Set up Firebase web apps with the modular SDK and the Local Emulator Suite",
    "Implement sign-in, verify ID tokens on servers and manage roles with custom claims",
    "Model Firestore data within its limits, indexes and billing",
    "Write Firestore and Storage Security Rules that authorise and validate data",
    "Test Security Rules with @firebase/rules-unit-testing",
    "Build idempotent Cloud Functions triggers, callables and HTTP functions with managed secrets",
    "Plan environments, costs and user-data deletion for a Firebase project",
  ],
  objectives: [
    "Explain what Firebase provides, when it fits, and why the web config is not a secret while Security Rules, App Check and IAM protect data",
    "Build sign-in flows with correct auth-state handling, and verify ID tokens and custom-claims roles on the server",
    "Design Firestore documents, subcollections, queries and indexes, and use batched writes and transactions correctly",
    "Write and test Security Rules for owner-only, claims-based and membership-based access with data validation",
    "Implement Cloud Functions triggers and callables that are idempotent and keep secrets in Secret Manager",
    "Secure Cloud Storage uploads, use preview channels and separate environments, and control cost and personal data",
  ],
  prerequisites: {
    courses: ["javascript-fundamentals"],
    knowledge: [
      "Comfortable with modern JavaScript: modules, objects, arrays and async/await",
      "Node.js and npm installed, and basic use of a terminal",
      "Helpful: the basics of HTTP and JSON",
    ],
  },
  resources: [
    { title: "Firebase documentation", url: "https://firebase.google.com/docs", note: "Official guides and references for every Firebase product" },
    { title: "Firebase Local Emulator Suite", url: "https://firebase.google.com/docs/emulator-suite", note: "Install, configure and connect the emulators" },
    { title: "Get started with Cloud Firestore Security Rules", url: "https://firebase.google.com/docs/firestore/security/get-started", note: "Official introduction to Firestore rules" },
    { title: "Cloud Firestore usage and limits", url: "https://firebase.google.com/docs/firestore/quotas", note: "Current limits and no-cost quotas" },
    { title: "Firebase pricing plans", url: "https://firebase.google.com/docs/projects/billing/firebase-pricing-plans", note: "Spark and Blaze plans, quotas and budget behaviour" },
    { title: "Firebase JavaScript SDK release notes", url: "https://firebase.google.com/support/release-notes/js", note: "Version history for the web SDK" },
  ],
  glossary: [
    { term: "Firebase project", definition: "The container (also a Google Cloud project) that owns a Firebase app's databases, users, functions and billing." },
    { term: "Web config", definition: "The object passed to initializeApp that identifies your project to Firebase services. It is not a secret." },
    { term: "Local Emulator Suite", definition: "Local versions of Firebase services (Auth, Firestore, Storage, Functions, Hosting) for development and testing." },
    { term: "Demo project", definition: "A project ID starting with demo- that has no live resources; code can only talk to the emulators." },
    { term: "Modular SDK", definition: "The current Firebase JavaScript API, based on imported functions such as getFirestore and setDoc, which supports tree-shaking." },
    { term: "ID token", definition: "A signed JWT the client SDK holds after sign-in; servers verify it to learn the user's UID and claims." },
    { term: "Custom claims", definition: "Key-value data set with the Admin SDK that appears in a user's ID token; used for access control only." },
    { term: "Admin SDK", definition: "The server-side Firebase library with full privileges; it bypasses Security Rules." },
    { term: "Email enumeration protection", definition: "An Authentication setting that stops sign-in and reset flows from revealing whether an email address has an account." },
    { term: "Identity Platform", definition: "An upgrade to Firebase Authentication that unlocks MFA, blocking functions, SAML/OIDC and more, with different billing." },
    { term: "App Check", definition: "A Firebase service that attests requests come from your genuine app and can enforce that on protected backends." },
    { term: "Document", definition: "A Firestore record of fields, up to 1 MiB, identified by a path that alternates collection and document IDs." },
    { term: "Subcollection", definition: "A collection that lives under a document, such as boards/{boardId}/tasks." },
    { term: "Composite index", definition: "A manually defined Firestore index over several fields, needed for queries that combine range filters or sorts across fields." },
    { term: "Denormalisation", definition: "Storing copies of data where it is read, to avoid extra reads, at the cost of keeping copies in sync." },
    { term: "Batched write", definition: "A set of Firestore writes applied atomically; it cannot read and can run while offline." },
    { term: "Transaction", definition: "An atomic read-then-write operation that retries if data it read changes; it fails while offline." },
    { term: "Latency compensation", definition: "Firestore listeners firing immediately for local writes, before the server confirms them." },
    { term: "Security Rules", definition: "Firebase's policy language that decides every client read and write to Firestore and Cloud Storage." },
    { term: "request.resource", definition: "In rules, the document or file as it would be after the requested write." },
    { term: "resource", definition: "In rules, the document or file as currently stored, before the request." },
    { term: "get() / exists()", definition: "Rules functions that read another document; each read is billed and counted against access-call limits." },
    { term: "getAfter()", definition: "A rules function that reads a document as it would be after the current batch or transaction commits." },
    { term: "Idempotent", definition: "Safe to run more than once with the same effect as running once; required for at-least-once triggers." },
    { term: "Callable function", definition: "A Cloud Function invoked through the Firebase SDK that receives the caller's verified auth as request.auth." },
    { term: "Secret parameter", definition: "A Cloud Functions value defined with defineSecret and stored in Google Cloud Secret Manager." },
    { term: "Blaze plan", definition: "Firebase's pay-as-you-go plan, required for deploying Cloud Functions and, since February 2026, for Cloud Storage for Firebase." },
    { term: "Preview channel", definition: "A temporary, public Firebase Hosting URL for testing a build before it goes live." },
  ],
};

export const module1 = {
  id: "platform-and-setup",
  title: "Platform and setup",
  summary: "What Firebase provides and when it fits, what actually protects your data, and a safe local workflow with the emulators and the modular SDK.",
  lessons: [
    {
      id: "what-firebase-provides",
      title: "What Firebase provides and when it fits",
      objectives: [
        "Name the Firebase products used to build a typical web app and what each does",
        "Explain how a client-to-database architecture moves authorisation into Security Rules",
        "Decide when Firebase fits and when a separate backend or relational database is a better choice",
      ],
      body: B("what-firebase-provides"),
      keyTerms: [
        { term: "Client SDK", definition: "The library your web app uses to call Firebase services directly from the browser." },
        { term: "Security Rules", definition: "Server-enforced policies that decide every client read and write." },
        { term: "Admin SDK", definition: "Server-side library with full access that bypasses Security Rules." },
      ],
      exercise: {
        type: "classify",
        title: "Rules, functions or another backend?",
        prompt: "For a team task-board product, decide where each piece of work belongs: enforced by Security Rules on direct client access, done in a Cloud Function, or better handled by a separate relational database or service.",
        categories: ["Security Rules on client access", "Cloud Function (trusted server code)", "Separate relational backend"],
        items: [
          { text: "Only board members may read a board's tasks", category: "Security Rules on client access" },
          { text: "A task title must be a string of 1 to 200 characters", category: "Security Rules on client access" },
          { text: "Keep an accurate count of tasks per board that clients cannot fake", category: "Cloud Function (trusted server code)" },
          { text: "Grant an admin role to another user", category: "Cloud Function (trusted server code)" },
          { text: "Monthly finance reports joining invoices, customers and refunds with ad-hoc SQL", category: "Separate relational backend" },
          { text: "Analysts running exploratory queries across all historical tasks", category: "Separate relational backend" },
        ],
        explain: "Rules decide who may read or write which documents, and what shape the data must have. Anything clients must not control (counters, role grants) runs as trusted server code. Heavy relational reporting and ad-hoc analysis suit a relational database, which many Firebase apps export to.",
      },
      check: [
        {
          type: "single",
          prompt: "Your app's screens only ever show users their own tasks. The Firestore rules allow any signed-in user to read every task. What is the actual exposure?",
          options: [
            "Any signed-in user can read every task with a short script",
            "None, because the UI never requests other users' tasks",
            "Only admins can read other users' tasks through the console",
            "Users can read other tasks only if they guess the document IDs",
          ],
          answer: 0,
          feedback: [
            "Correct: the client SDK and the config are public, so anyone who signs in can run their own queries within what the rules allow.",
            "The UI is not a security boundary. Anyone can call the SDK directly from the developer tools.",
            "Console access is governed by IAM, but that's not the issue here. The rules let any signed-in client read everything.",
            "A collection query lists documents without knowing their IDs, so guessing isn't needed.",
          ],
          explain: "With Firebase, rules are the server-side authorisation layer. Whatever the rules allow, a signed-in user can do, regardless of the UI.",
        },
        {
          type: "multi",
          prompt: "Which requirements point towards adding trusted server code (Cloud Functions or another backend) instead of relying only on client writes plus rules? Select all that apply.",
          options: [
            "Charging a card through a payment provider",
            "Sending a welcome email after sign-up",
            "Letting a user edit their own display name",
            "Maintaining a tamper-proof counter of tasks per board",
          ],
          answers: [0, 1, 3],
          feedback: [
            "Yes: payment secrets and the decision to charge must stay server-side.",
            "Yes: it needs an email provider's secret key, which can't ship to browsers.",
            "No: an owner-only rule with validation handles this safely from the client.",
            "Yes: if clients write the counter, the rules would have to trust client arithmetic.",
          ],
          explain: "Use server code for secrets, side effects outside Firebase, and values clients must not control. Simple owner-scoped edits fit client writes plus rules.",
        },
      ],
      takeaways: [
        "With Firebase, the browser talks to the database, so Security Rules are your server-side authorisation.",
        "The UI is not a security boundary; design rules first.",
        "Use Cloud Functions with the Admin SDK for trusted work, and a relational database for heavy relational querying.",
      ],
    },
    {
      id: "projects-config-and-trust",
      title: "Projects, the web config and what protects data",
      objectives: [
        "Explain why the Firebase web config and API key are not secrets",
        "Identify what actually protects data: Security Rules, App Check and IAM",
        "Distinguish public identifiers from true secrets such as service-account keys",
        "Plan separate projects for development, staging and production",
      ],
      body: B("projects-config-and-trust"),
      keyTerms: [
        { term: "API key (Firebase)", definition: "An identifier for your project and app on Firebase services; not used for authorisation of data access." },
        { term: "Service account key", definition: "A private credential that gives server code Admin-level access; a true secret." },
        { term: "Project alias", definition: "A CLI name such as staging that maps to a project ID, set with firebase use --add." },
      ],
      exercise: {
        type: "classify",
        title: "Public identifier or secret?",
        prompt: "Sort each item into what can safely ship in client code or a public repository, and what must be kept secret.",
        categories: ["Safe in client code", "Must stay secret"],
        items: [
          { text: "The apiKey field from the Firebase web config", category: "Safe in client code" },
          { text: "The projectId and appId", category: "Safe in client code" },
          { text: "A service account private key JSON file", category: "Must stay secret" },
          { text: "An email provider's API key used by a Cloud Function", category: "Must stay secret" },
          { text: "The reCAPTCHA site key passed to the App Check provider", category: "Safe in client code" },
          { text: "A webhook signing token shared with a payment provider", category: "Must stay secret" },
        ],
        explain: "Values the browser needs in order to identify your app are public by design. Anything that grants access or authenticates server-to-server traffic is a secret: service-account keys, third-party API keys and shared webhook tokens.",
      },
      check: [
        {
          type: "scenario",
          scenario: "A security scanner flags your public GitHub repository because `src/firebase.js` contains the Firebase web config with an `apiKey`. A teammate proposes moving it to an environment variable that the bundler injects at build time.",
          prompt: "What is the best response?",
          options: [
            "Do it, since bundler-injected variables keep the key out of the browser",
            "Delete and recreate the key every time the repository is cloned by someone",
            "Leave it; review rules, API key restrictions and App Check instead",
            "Encrypt the config in the bundle and decrypt it at runtime with a fixed key",
          ],
          answer: 2,
          feedback: [
            "Injected variables are baked into the JavaScript bundle, so the key reaches every browser anyway.",
            "Rotating a public identifier adds churn and protects nothing, since the new key is just as public.",
            "Correct: the key only identifies the project. Rules, API restrictions and App Check are what limit misuse.",
            "Any decryption key shipped to the client is public too, so this is obscurity, not protection.",
          ],
          explain: "Firebase documents that API keys for Firebase services are fine in code and checked-in config. Protection comes from Security Rules, App Check, IAM and API restrictions.",
        },
        {
          type: "single",
          prompt: "Why is a leaked service account key far more serious than a leaked web config?",
          options: [
            "It lets the holder log in to the Firebase console as the project owner",
            "It gives Admin SDK access that bypasses all Security Rules",
            "It reveals every user's password hash in plain text instantly",
            "It disables App Check for the project until the key is rotated",
          ],
          answer: 1,
          feedback: [
            "A service account isn't a console login for a person, although its IAM roles may be broad.",
            "Correct: code holding the key acts as a trusted server, so rules don't apply to it.",
            "Password hashes aren't exposed simply because a key leaks; the danger is full data access through the Admin SDK.",
            "App Check isn't turned off by a key leak. The key simply never goes through App Check or rules.",
          ],
          explain: "Admin credentials bypass rules. Never commit them, and inside Cloud Functions rely on the runtime's built-in credentials instead of key files.",
        },
      ],
      takeaways: [
        "The web config identifies your project; it is not a secret and ships to every browser.",
        "Security Rules, App Check, IAM and API restrictions protect data and quota.",
        "Service-account keys and third-party API keys are real secrets.",
        "Use one Firebase project per environment.",
      ],
    },
    {
      id: "emulators-and-the-modular-sdk",
      title: "The Local Emulator Suite and the modular SDK",
      objectives: [
        "Run the emulators with emulators:start and emulators:exec on a demo- project",
        "Connect the modular SDK to each emulator before any reads or writes",
        "Name the emulator's differences from production that affect testing",
        "Recognise modular versus namespaced (compat) code",
      ],
      body: B("emulators-and-the-modular-sdk"),
      keyTerms: [
        { term: "emulators:exec", definition: "A CLI command that starts emulators, runs one script and then shuts them down." },
        { term: "Tree-shaking", definition: "A bundler removing code you never import, which the modular SDK enables." },
        { term: "Compat packages", definition: "The firebase/compat/... imports that keep namespaced code working during migration." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Which calls would escape to production?",
        prompt: `Write \`productsHittingProduction(projectId, usedProducts, connectedEmulators)\`. It models the app's start-up code: \`usedProducts\` lists the Firebase products the app calls (for example \`["auth", "firestore", "storage"]\`), and \`connectedEmulators\` lists the products whose \`connect...Emulator\` call ran.

Return an array of the used products that would reach **real production services**, in the order they appear in \`usedProducts\`. A project ID starting with \`demo-\` has no live resources, so nothing can reach production and the function returns \`[]\`.`,
        starter: "function productsHittingProduction(projectId, usedProducts, connectedEmulators) {\n  // your code\n}",
        solution: "function productsHittingProduction(projectId, usedProducts, connectedEmulators) {\n  if (projectId.startsWith(\"demo-\")) return [];\n  return usedProducts.filter((p) => !connectedEmulators.includes(p));\n}",
        tests: [
          { name: "real project, storage not connected", check: "JSON.stringify(productsHittingProduction('acme-tasks-dev', ['auth','firestore','storage'], ['auth','firestore'])) === '[\"storage\"]'" },
          { name: "real project, all connected", check: "productsHittingProduction('acme-tasks-dev', ['auth','firestore'], ['firestore','auth']).length === 0" },
          { name: "demo project can never reach production", check: "productsHittingProduction('demo-tasks', ['auth','firestore','storage'], []).length === 0" },
          { name: "keeps order of usedProducts", check: "JSON.stringify(productsHittingProduction('acme', ['functions','auth','firestore'], ['auth'])) === '[\"functions\",\"firestore\"]'" },
          { name: "prefix must be at the start", check: "productsHittingProduction('my-demo-app', ['auth'], []).length === 1" },
        ],
        hints: ["Check the demo- prefix with startsWith first.", "Then filter usedProducts by whether connectedEmulators includes each one."],
      },
      check: [
        {
          type: "single",
          prompt: "Your query combines `where(\"status\", \"==\", \"todo\")` with `orderBy(\"dueAt\")`. It works in the Firestore emulator with no index file. What can you conclude?",
          options: [
            "Little: the emulator doesn't track composite indexes at all",
            "Production will accept it, because the emulator mirrors production",
            "The query needs no index, because equality filters merge indexes",
            "The emulator created the index and it will deploy automatically",
          ],
          answer: 0,
          feedback: [
            "Correct: the emulator runs any valid query, so test index needs against a real non-production project.",
            "The emulators are faithful for rules and APIs, but they deliberately don't track composite indexes.",
            "Index merging covers equality-only queries. Equality plus a sort on another field needs a composite index.",
            "Nothing is created or deployed for you. Indexes go in firestore.indexes.json and are deployed separately.",
          ],
          explain: "Firebase documents that the Firestore emulator doesn't track composite indexes. Collect index requirements from a staging project.",
        },
        {
          type: "single",
          prompt: "Which line is written in the current modular style?",
          options: [
            "firebase.firestore().collection(\"boards\").doc(\"b1\").get()",
            "import firebase from \"firebase/compat/app\"",
            "const snap = await getDoc(doc(db, \"boards\", \"b1\"))",
            "firebase.initializeApp(config).firestore().enablePersistence()",
          ],
          answer: 2,
          feedback: [
            "This chained, namespaced style is the older API, available today only through compat packages.",
            "A compat import signals namespaced code kept for migration.",
            "Correct: modular code imports functions like getDoc and doc and passes the db instance.",
            "Namespaced chaining again; modular code uses initializeApp, getFirestore and initializeFirestore functions.",
          ],
          explain: "Modular code imports individual functions from paths like firebase/firestore, which allows tree-shaking. Namespaced code chains off a global firebase object.",
        },
        {
          type: "fill",
          prompt: "To make sure local tests can never reach real data, use a project ID that starts with the prefix ____ .",
          accept: ["demo-", "demo"],
          explain: "Projects whose IDs start with demo- have no live resources, so code can only talk to the emulators.",
        },
      ],
      takeaways: [
        "Use a demo- project with the emulators for learning, tests and CI.",
        "Connect every service to its emulator before the first request.",
        "The emulator doesn't track composite indexes or enforce every production limit.",
        "Write new code with the modular SDK; compat exists only for migration.",
      ],
    },
  ],
  assessment: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A startup wants to build a collaborative notes app with live updates, offline support and a three-person team that doesn't want to run servers. Later they will add a finance dashboard with complex joins across invoices and refunds.",
        prompt: "Which architecture fits best?",
        options: [
          "Firestore for everything, including the finance joins, done on the client",
          "Firestore with rules for notes; a relational database for finance reporting",
          "A self-hosted relational database for notes with a polling REST API",
          "Cloud Storage JSON files for notes, with rules on each file path",
        ],
        answer: 1,
        feedback: [
          "Firestore has no joins, so client-side joins over many collections are slow, costly in reads and hard to secure.",
          "Correct: Firebase suits per-user real-time documents, and relational reporting suits a relational store.",
          "This gives up the real-time and offline features the team wants and adds servers to run.",
          "Files lack queries, listeners and per-field validation, so this rebuilds a database badly.",
        ],
        explain: "Mixing is common: Firestore for app state with rules, and a relational system for joins and reporting.",
      },
      {
        type: "multi",
        prompt: "Which of these actually protect a Firebase project's data or quota? Select all that apply.",
        options: [
          "Security Rules",
          "Firebase App Check",
          "Keeping the web apiKey out of the repository",
          "API restrictions on the key",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Yes: rules authorise every client read and write.",
          "Yes: App Check helps ensure requests come from your genuine app.",
          "No: the key ships to every browser anyway, so hiding it in the repository protects nothing.",
          "Yes: restrictions limit which APIs the key can be used with, protecting your quota.",
        ],
        explain: "Data protection comes from rules, App Check and IAM; key restrictions protect quota. Secrecy of the web config is not a control.",
      },
      {
        type: "single",
        prompt: "Your team needs dev, staging and production environments. What does Firebase recommend in practice?",
        options: [
          "One project with a top-level `env` field filtering every collection",
          "One project per environment, switched with CLI aliases",
          "One project with separate Firestore rules files per environment",
          "One project, using preview channels as staging and production",
        ],
        answer: 1,
        feedback: [
          "Field-based separation leaks easily: one missing filter or rule mixes test and real data.",
          "Correct: separate projects give separate users, data, rules, functions and billing.",
          "A project has one active ruleset per database, so you can't run two environments' rules side by side.",
          "Preview channels only host front-end builds; they don't separate databases or users.",
        ],
        explain: "Separate projects are the simple, robust way to isolate environments. The CLI's firebase use aliases switch between them.",
      },
      {
        type: "order",
        prompt: "Put these steps for a safe local test run in order.",
        items: [
          "Choose a project ID that starts with demo-",
          "Configure emulator ports and rules files in firebase.json",
          "Run firebase emulators:exec with your test command",
          "Connect each SDK service to its emulator at start-up",
          "Read the test results after the emulators shut down",
        ],
        explain: "Pick a demo- project so nothing can reach production, configure the emulators, then let emulators:exec start them and run your tests. Your test code connects each service before making requests, and the emulators stop when the command exits.",
      },
      {
        type: "single",
        prompt: "A developer's local app uses a real staging project ID and forgets `connectFirestoreEmulator`. What happens to its writes?",
        options: [
          "The SDK refuses to start without an emulator connection",
          "They go to the real staging Firestore database",
          "They are queued locally until an emulator starts",
          "They fail, because API keys only work with the emulator",
        ],
        answer: 1,
        feedback: [
          "The SDK has no such requirement; production is its default target.",
          "Correct: without the connect call, the SDK talks to the real project. A demo- ID would have failed loudly instead.",
          "Writes aren't held for an emulator; they're sent to whichever backend the SDK targets.",
          "Real API keys work against real services; that's their normal purpose.",
        ],
        explain: "With a real project ID, every un-connected service talks to production. Demo projects make that mistake fail safely.",
      },
      {
        type: "single",
        prompt: "As of December 2026, what is the status of the namespaced (compat) JavaScript API?",
        options: [
          "Removed entirely in version 10, so old code no longer runs",
          "Still recommended for new apps because it is simpler",
          "Still shipped in 13.5.1 but described as a temporary migration path",
          "Replaced by a third API style introduced in version 13",
        ],
        answer: 2,
        feedback: [
          "The compat packages still ship in 13.5.1; older docs predicted removal, but it hadn't happened.",
          "Firebase recommends the modular API for new code because it allows tree-shaking.",
          "Correct: compat still exists, but Firebase describes it as temporary, so new code should be modular.",
          "There is no third style; version 13 continues the modular API.",
        ],
        explain: "Write modular code. Treat compat imports as a sign of legacy code or an out-of-date tutorial.",
      },
    ],
  },
};

export const module2 = {
  id: "authentication",
  title: "Authentication and identity",
  summary: "Sign users in, handle auth state correctly, verify identity on servers, model roles with custom claims, and harden accounts and backends.",
  lessons: [
    {
      id: "sign-in-and-auth-state",
      title: "Sign-in flows and auth state",
      objectives: [
        "Implement email/password and Google sign-in with the modular SDK",
        "Use onAuthStateChanged and model an unknown, signed-out and signed-in state",
        "Show generic sign-in errors that don't reveal whether an account exists",
      ],
      body: B("sign-in-and-auth-state"),
      keyTerms: [
        { term: "onAuthStateChanged", definition: "Registers a callback that runs when the initial auth state is known and on every sign-in or sign-out." },
        { term: "UID", definition: "The stable unique ID Firebase assigns to each user; key user data on it." },
        { term: "Federated sign-in", definition: "Signing in through an external identity provider such as Google." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "A three-state route guard",
        prompt: `Write \`guard(state, route)\` for a task-board app. \`state\` is \`"unknown"\`, \`"signedOut"\` or \`"signedIn"\`, modelling what \`onAuthStateChanged\` has reported so far. \`route\` is \`{ path, private }\`.

Return:
- \`"loading"\` while the state is \`"unknown"\` (never redirect before the listener has reported);
- \`"redirect:/sign-in"\` for a private route when signed out;
- \`"redirect:/boards"\` when a signed-in user opens \`/sign-in\`;
- \`"render"\` otherwise.`,
        starter: "function guard(state, route) {\n  // your code\n}",
        solution: "function guard(state, route) {\n  if (state === \"unknown\") return \"loading\";\n  if (route.private && state === \"signedOut\") return \"redirect:/sign-in\";\n  if (route.path === \"/sign-in\" && state === \"signedIn\") return \"redirect:/boards\";\n  return \"render\";\n}",
        tests: [
          { name: "unknown state waits, even on private routes", check: "guard('unknown', { path: '/boards', private: true }) === 'loading'" },
          { name: "unknown state waits on public routes", check: "guard('unknown', { path: '/', private: false }) === 'loading'" },
          { name: "signed out on private route", check: "guard('signedOut', { path: '/boards', private: true }) === 'redirect:/sign-in'" },
          { name: "signed out on public route", check: "guard('signedOut', { path: '/', private: false }) === 'render'" },
          { name: "signed in on sign-in page", check: "guard('signedIn', { path: '/sign-in', private: false }) === 'redirect:/boards'" },
          { name: "signed in on private route", check: "guard('signedIn', { path: '/boards', private: true }) === 'render'" },
        ],
        hints: ["Handle the unknown state before anything else."],
      },
      check: [
        {
          type: "single",
          prompt: "On page load, your code reads `auth.currentUser`, finds `null`, and redirects to /sign-in. Signed-in users complain about a flash of the sign-in page. What's the fix?",
          options: [
            "Call signInWithEmailAndPassword again on every page load",
            "Store the user object in localStorage and read it from there on load",
            "Wait for the first onAuthStateChanged callback before routing",
            "Retry reading currentUser in a loop until it is not null",
          ],
          answer: 2,
          feedback: [
            "You don't have the password on page load, and re-signing in is unnecessary: the SDK restores sessions itself.",
            "A hand-rolled copy can go stale and duplicates what the SDK already persists.",
            "Correct: the listener reports once session restoration finishes. Until then, the state is unknown.",
            "For a signed-out user it never becomes non-null, so the loop never ends.",
          ],
          explain: "Session restoration is asynchronous. Model an unknown state and decide only after the listener's first callback.",
        },
        {
          type: "single",
          prompt: "With email enumeration protection on, which message should a failed email/password sign-in show?",
          options: [
            "\"No account exists for that email address.\"",
            "\"That email and password don't match an account.\"",
            "\"Wrong password; 2 attempts remain for this account.\"",
            "\"This email uses Google sign-in; try that button instead.\"",
          ],
          answer: 1,
          feedback: [
            "This confirms whether an address is registered, which is exactly the leak protection exists to prevent.",
            "Correct: one generic message for all failures reveals nothing about which accounts exist.",
            "This confirms the account exists and tells an attacker how many guesses remain.",
            "Revealing sign-in methods also confirms the account exists; enumeration protection stops this API from answering.",
          ],
          explain: "Enumeration protection returns a generic invalid-credential error; your UI should be equally generic.",
        },
      ],
      takeaways: [
        "Use the modular auth functions and key all data on the UID.",
        "Treat auth state as asynchronous: unknown, signed out, signed in.",
        "Show one generic message for failed sign-ins.",
        "Client-side route guards are convenience, not security.",
      ],
    },
    {
      id: "id-tokens-on-the-server",
      title: "ID tokens and server-side verification",
      objectives: [
        "Send ID tokens to your server and derive the UID from them",
        "Verify tokens with the Admin SDK and explain what verification checks",
        "Explain why the audience and issuer checks matter",
      ],
      body: B("id-tokens-on-the-server"),
      keyTerms: [
        { term: "verifyIdToken", definition: "Admin SDK method that checks an ID token's signature and claims and returns the decoded token." },
        { term: "aud (audience)", definition: "The JWT claim naming who the token is for; for Firebase ID tokens, your project ID." },
        { term: "Bearer token", definition: "A token sent in the Authorization header as Bearer <token>." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Check decoded token claims",
        prompt: `A library has already verified a Firebase ID token's **signature** and gives you the decoded payload. Write \`checkClaims(payload, projectId, nowSec)\`. It applies the payload rules from the lesson and returns the **first** failure as a string, or \`"ok"\`.

Check in this order:
1. \`sub\` must be a non-empty string, else \`"bad-sub"\`;
2. \`aud\` must equal \`projectId\`, else \`"bad-aud"\`;
3. \`iss\` must equal \`"https://securetoken.google.com/" + projectId\`, else \`"bad-iss"\`;
4. \`exp\` must be greater than \`nowSec\`, else \`"expired"\`;
5. \`iat\` must be less than or equal to \`nowSec\`, else \`"issued-in-future"\`.

Times are in seconds. In real code, use the Admin SDK's \`verifyIdToken\`, which does all of this and checks the signature.`,
        starter: "function checkClaims(payload, projectId, nowSec) {\n  // your code\n}",
        solution: "function checkClaims(payload, projectId, nowSec) {\n  if (typeof payload.sub !== \"string\" || payload.sub.length === 0) return \"bad-sub\";\n  if (payload.aud !== projectId) return \"bad-aud\";\n  if (payload.iss !== \"https://securetoken.google.com/\" + projectId) return \"bad-iss\";\n  if (!(payload.exp > nowSec)) return \"expired\";\n  if (!(payload.iat <= nowSec)) return \"issued-in-future\";\n  return \"ok\";\n}",
        tests: [
          { name: "valid token", check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', exp: 2000, iat: 900 }, 'demo-tasks', 1000) === 'ok'" },
          { name: "token from another project", check: "checkClaims({ sub: 'u1', aud: 'other-app', iss: 'https://securetoken.google.com/other-app', exp: 2000, iat: 900 }, 'demo-tasks', 1000) === 'bad-aud'" },
          { name: "wrong issuer", check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://evil.example/demo-tasks', exp: 2000, iat: 900 }, 'demo-tasks', 1000) === 'bad-iss'" },
          { name: "expired", check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', exp: 1000, iat: 900 }, 'demo-tasks', 1000) === 'expired'" },
          { name: "issued in the future", check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', exp: 5000, iat: 1500 }, 'demo-tasks', 1000) === 'issued-in-future'" },
          { name: "empty sub checked first", check: "checkClaims({ sub: '', aud: 'x', iss: 'y', exp: 0, iat: 9999 }, 'demo-tasks', 1000) === 'bad-sub'" },
          { name: "missing sub", check: "checkClaims({ aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', exp: 2000, iat: 900 }, 'demo-tasks', 1000) === 'bad-sub'" },
        ],
        hints: ["Return as soon as one check fails.", "Use !(a > b) so that missing values also fail."],
      },
      check: [
        {
          type: "debug",
          language: "javascript",
          prompt: "This Cloud Functions HTTP handler should create a board owned by the caller. Click the line that creates a security hole.",
          code: "export const createBoard = onRequest(async (req, res) => {\n  const token = (req.get(\"Authorization\") || \"\").replace(\"Bearer \", \"\");\n  await getAuth().verifyIdToken(token);\n  const ownerId = req.body.uid;\n  await db.collection(\"boards\").add({ name: req.body.name, ownerId });\n  res.status(201).json({ ok: true });\n});",
          answerLine: 4,
          fix: "  const { uid: ownerId } = await getAuth().verifyIdToken(token);",
          explain: "The token is verified, but its result is thrown away and the owner comes from the request body, which any caller controls. Take the UID from the decoded token instead.",
        },
        {
          type: "single",
          prompt: "Why must a backend check that a Firebase ID token's `aud` equals its own project ID?",
          options: [
            "Because tokens from other projects have invalid signatures",
            "Because another project's tokens carry valid signatures too",
            "Because aud carries the user's role for this project only",
            "Because without it, expired tokens would be accepted again",
          ],
          answer: 1,
          feedback: [
            "Their signatures are valid: Google signs tokens for every project with the same key infrastructure.",
            "Correct: only the audience ties the token to your project, so skipping it lets other apps' users in.",
            "Roles live in custom claims, not in aud.",
            "Expiry is the exp claim's job, a separate check.",
          ],
          explain: "Signature checks prove Google issued the token; audience and issuer checks prove it was issued for your project.",
        },
      ],
      takeaways: [
        "Never trust a UID sent in a request body; derive it from a verified ID token.",
        "verifyIdToken checks the signature, audience, issuer and times; revocation needs a separate check.",
        "Callable functions verify the token for you and expose request.auth.",
      ],
    },
    {
      id: "custom-claims-and-roles",
      title: "Custom claims and role-based access",
      objectives: [
        "Set custom claims with the Admin SDK and read them in rules and clients",
        "Explain the token-refresh delay and how to handle it",
        "Choose between custom claims and membership documents for roles",
        "Protect the function that grants roles",
      ],
      body: B("custom-claims-and-roles"),
      keyTerms: [
        { term: "setCustomUserClaims", definition: "Admin SDK method that replaces a user's custom claims object." },
        { term: "getIdTokenResult", definition: "Client method that returns the current ID token with its decoded claims." },
        { term: "Force refresh", definition: "Calling getIdToken(true) or getIdTokenResult(true) to obtain a new token with updated claims." },
      ],
      exercise: {
        type: "code",
        language: "javascript",
        title: "Claims-based permission check",
        prompt: `Model the capstone's role checks. Write \`can(claims, membership, action)\`:

- \`claims\` is the decoded token claims object (it may have \`role: "admin"\`);
- \`membership\` is the caller's board membership document (\`{ role: "owner" | "editor" | "viewer" }\`) or \`null\` if they aren't a member;
- \`action\` is one of \`"read"\`, \`"editTask"\` or \`"manageMembers"\`.

Rules:
- An admin claim allows everything.
- \`read\`: any member.
- \`editTask\`: owners and editors.
- \`manageMembers\`: owners only.
- Anything else, including unknown actions, is denied (return \`false\`).`,
        starter: "function can(claims, membership, action) {\n  // your code\n}",
        solution: "function can(claims, membership, action) {\n  if (claims && claims.role === \"admin\") return true;\n  if (!membership) return false;\n  const allowed = {\n    read: [\"owner\", \"editor\", \"viewer\"],\n    editTask: [\"owner\", \"editor\"],\n    manageMembers: [\"owner\"],\n  };\n  return Boolean(allowed[action] && allowed[action].includes(membership.role));\n}",
        tests: [
          { name: "admin can manage members of any board", check: "can({ role: 'admin' }, null, 'manageMembers') === true" },
          { name: "viewer can read", check: "can({}, { role: 'viewer' }, 'read') === true" },
          { name: "viewer cannot edit", check: "can({}, { role: 'viewer' }, 'editTask') === false" },
          { name: "editor can edit", check: "can({}, { role: 'editor' }, 'editTask') === true" },
          { name: "editor cannot manage members", check: "can({}, { role: 'editor' }, 'manageMembers') === false" },
          { name: "non-member denied", check: "can({}, null, 'read') === false" },
          { name: "unknown action denied", check: "can({}, { role: 'owner' }, 'deleteProject') === false" },
          { name: "a member role claim is not admin", check: "can({ role: 'member' }, null, 'read') === false" },
        ],
        hints: ["Check the admin claim first.", "A lookup table from action to allowed roles keeps it readable."],
      },
      check: [
        {
          type: "scenario",
          scenario: "An admin runs `setCustomUserClaims(uid, { role: \"admin\" })` for Priya. Priya is already signed in, and she immediately tries to open the admin page, which rules protect with `request.auth.token.role == 'admin'`. She is denied.",
          prompt: "What is the most likely cause, and the fix?",
          options: [
            "The claim needs up to a day to replicate; ask her to try tomorrow",
            "Rules can't read custom claims; check the role in a Firestore document",
            "Her token predates the claim; force a refresh with getIdToken(true)",
            "setCustomUserClaims only works for new accounts; recreate her account",
          ],
          answer: 2,
          feedback: [
            "There's no replication delay. The claim is stored at once but reaches her only in a new token.",
            "Rules read claims through request.auth.token; that is the standard pattern.",
            "Correct: claims propagate when a new token is issued, and forcing a refresh issues one now.",
            "Claims can be set on any existing user.",
          ],
          explain: "Existing tokens don't change. Use a refresh signal and force a refresh with getIdToken(true).",
        },
        {
          type: "multi",
          prompt: "Which statements about custom claims are true? Select all that apply.",
          options: [
            "The claims payload must not exceed 1000 bytes",
            "Claims should be used for access control only",
            "Clients can set their own claims with the web SDK",
            "setCustomUserClaims replaces the existing claims object",
          ],
          answers: [0, 1, 3],
          feedback: [
            "True: the documented limit is 1000 bytes.",
            "True: profile data belongs in Firestore.",
            "False: only the Admin SDK can set claims, which is what makes them trustworthy.",
            "True: it overwrites, so merge with existing claims if users hold several. Our emulator test confirmed a second call removed the first claim.",
          ],
          explain: "Claims are small, server-set access-control data that travel in every token.",
        },
      ],
      takeaways: [
        "Set claims only with the Admin SDK, and read them in rules via request.auth.token.",
        "New claims reach a user with their next token; force a refresh when it matters.",
        "Use claims for few global roles and membership documents for per-resource roles.",
        "Protect the role-granting function with a claims check, and create the first admin from a trusted script.",
      ],
    },
    {
      id: "account-security-and-app-check",
      title: "Account security and App Check",
      objectives: [
        "Configure email enumeration protection and a password policy",
        "Identify which Authentication features need the Identity Platform upgrade",
        "Explain what App Check adds and why it doesn't replace rules",
      ],
      body: B("account-security-and-app-check"),
      keyTerms: [
        { term: "Password policy", definition: "Authentication settings for password requirements, enforced in Require or Notify mode." },
        { term: "Enforcement (App Check)", definition: "The setting that makes a protected service reject requests without a valid App Check token." },
        { term: "Debug provider", definition: "An App Check provider for local development and CI that avoids real attestation." },
      ],
      exercise: {
        type: "classify",
        title: "Which feature, which requirement?",
        prompt: "As of December 2026, sort these Authentication and App Check features by what you need to use them, according to the Firebase docs cited in the lesson.",
        categories: ["Available without the Identity Platform upgrade", "Requires the Identity Platform upgrade"],
        items: [
          { text: "Email enumeration protection", category: "Available without the Identity Platform upgrade" },
          { text: "Email and password sign-in", category: "Available without the Identity Platform upgrade" },
          { text: "Multi-factor authentication", category: "Requires the Identity Platform upgrade" },
          { text: "Blocking functions", category: "Requires the Identity Platform upgrade" },
          { text: "SAML and OpenID Connect providers", category: "Requires the Identity Platform upgrade" },
          { text: "Google sign-in", category: "Available without the Identity Platform upgrade" },
          { text: "Custom claims for roles", category: "Available without the Identity Platform upgrade" },
        ],
        explain: "Firebase lists MFA, blocking functions, SAML/OIDC, audit logging and multi-tenancy as unlocked by upgrading to Firebase Authentication with Identity Platform. The upgrade changes billing, so check the current pricing first.",
      },
      check: [
        {
          type: "single",
          prompt: "After you enable App Check enforcement on Firestore, can you loosen your Security Rules?",
          options: [
            "Yes, because only your genuine app can now reach Firestore at all",
            "Yes, for reads only, because App Check fully blocks scrapers and bots",
            "No, because attackers can drive your real app, so rules still apply",
            "No, because App Check only protects Cloud Functions, not Firestore",
          ],
          answer: 2,
          feedback: [
            "App Check raises the cost of abuse but can't stop someone using your genuine app or a real browser.",
            "Scrapers can run your real web app in a browser and stay inside whatever the rules allow.",
            "Correct: App Check complements rules and never replaces them.",
            "Firestore is one of the products App Check protects.",
          ],
          explain: "Rules decide what each user may do; App Check helps ensure requests come from your app. You need both.",
        },
        {
          type: "single",
          prompt: "Why does Firebase MFA require verified email addresses?",
          options: [
            "Because the second factor code is sent by email rather than SMS",
            "So an attacker can't claim someone's email and lock them out with a factor",
            "Because Identity Platform bills only for verified users each month",
            "Because unverified users cannot sign in with a password at all",
          ],
          answer: 1,
          feedback: [
            "The documented factors are SMS and TOTP, not email codes.",
            "Correct: without verification, someone could register an address they don't own, add their own factor and lock the real owner out.",
            "Billing is per active user; verification isn't a billing rule.",
            "Unverified users can sign in with passwords unless your app blocks them.",
          ],
          explain: "Verification proves ownership of the email before a second factor is attached to the account.",
        },
      ],
      takeaways: [
        "Enable email enumeration protection and keep sign-in errors generic.",
        "MFA and blocking functions need the Identity Platform upgrade, which changes billing.",
        "App Check reduces abuse from non-app clients; monitor before enforcing, and keep rules strict.",
      ],
    },
  ],
  assessment: {
    passMark: 0.7,
    questions: [
      {
        type: "debug",
        language: "text",
        prompt: "These rules should let only admins read reports. Admins with the claim `role: \"admin\"` are denied. Click the faulty line.",
        code: "rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    match /reports/{reportId} {\n      allow read: if request.auth != null && request.auth.role == 'admin';\n    }\n  }\n}",
        answerLine: 5,
        fix: "      allow read: if request.auth != null && request.auth.token.role == 'admin';",
        explain: "Custom claims live in request.auth.token. request.auth.role doesn't exist, so the comparison errors and the request is denied. This was confirmed in the emulator.",
      },
      {
        type: "scenario",
        scenario: "Your Express backend receives `Authorization: Bearer <token>` from the web app. A developer writes middleware that Base64-decodes the token's payload and uses its `sub` as the user ID.",
        prompt: "What is wrong?",
        options: [
          "Nothing, because Firebase tokens are encrypted so they can't be forged",
          "Decoding checks no signature, audience or issuer; use verifyIdToken",
          "It should use the email claim, since sub changes on each sign-in",
          "Tokens should be sent in a query string so caches can verify them",
        ],
        answer: 1,
        feedback: [
          "ID tokens are signed, not encrypted. Anyone can read and fabricate an unsigned payload.",
          "Correct: decoding proves nothing; verifyIdToken checks the signature and claims.",
          "sub is the stable UID; emails can change and aren't a safe primary key.",
          "Tokens in URLs leak into logs and history; the Authorization header is right.",
        ],
        explain: "Always verify tokens with the Admin SDK (or an equivalent, fully configured library) before trusting any claim.",
      },
      {
        type: "single",
        prompt: "Each user can belong to hundreds of project boards with a different role on each. Where should those per-board roles live?",
        options: [
          "In custom claims, one key per board ID",
          "In membership documents under each board",
          "In localStorage, synced by the client on sign-in",
          "In the user's display name as a tagged suffix",
        ],
        answer: 1,
        feedback: [
          "Claims are capped at 1000 bytes, apply only after a token refresh, and would bloat every request.",
          "Correct: membership documents scale, change instantly and are readable by rules with get() or exists().",
          "Clients control localStorage, so it can't be trusted for authorisation.",
          "Display names are user-editable and not an access-control store.",
        ],
        explain: "Use claims for a few global roles; use membership documents for many per-resource roles, accepting the billed rule reads.",
      },
      {
        type: "multi",
        prompt: "A callable function `setRole` grants roles. Which checks belong inside it? Select all that apply.",
        options: [
          "request.auth is present",
          "The caller's token has the admin claim",
          "The requested role is in an allowed list",
          "The caller's App Check debug token is set",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes: unauthenticated callers must be rejected with unauthenticated.",
          "Yes: granting roles is itself a privileged action.",
          "Yes: validate input, so nobody can invent roles such as superuser.",
          "No: debug tokens are a local development aid, not an authorisation check.",
        ],
        explain: "Treat role-granting as the most privileged operation in the app: authenticate, authorise and validate.",
      },
      {
        type: "single",
        prompt: "Which sign-in error code does the web SDK surface for a wrong password when email enumeration protection is enabled?",
        options: [
          "auth/wrong-password",
          "auth/user-not-found",
          "auth/invalid-credential",
          "auth/invalid-login-credentials",
        ],
        answer: 2,
        feedback: [
          "This specific code is what enumeration protection hides. The emulator may still return it, which is why UIs mustn't depend on it.",
          "This would reveal that an account doesn't exist, which protection prevents.",
          "Correct: the server returns INVALID_LOGIN_CREDENTIALS, which the SDK maps to auth/invalid-credential.",
          "The server error is named INVALID_LOGIN_CREDENTIALS, but the SDK maps it to auth/invalid-credential.",
        ],
        explain: "With protection on, failures are generic. Build UI around one generic message.",
      },
      {
        type: "order",
        prompt: "Order the steps for safely introducing App Check on an existing web app.",
        items: [
          "Register the web app with the reCAPTCHA Enterprise provider",
          "Initialise App Check in the client with token auto-refresh enabled",
          "Release the app and review App Check request metrics",
          "Enable enforcement once legitimate traffic carries valid tokens",
        ],
        explain: "Monitor before you enforce. Enforcing first would reject users on older app versions that don't send tokens yet.",
      },
      {
        type: "single",
        prompt: "Which feature, per Firebase's docs as of December 2026, requires upgrading to Firebase Authentication with Identity Platform?",
        options: [
          "Email enumeration protection for older projects",
          "Google sign-in with signInWithPopup",
          "Multi-factor authentication with SMS",
          "Setting custom claims with the Admin SDK",
        ],
        answer: 2,
        feedback: [
          "Enumeration protection can be turned on without the upgrade.",
          "Google sign-in is a standard provider.",
          "Correct: MFA is listed among the features the upgrade unlocks, along with blocking functions and SAML/OIDC.",
          "Custom claims are part of standard Authentication.",
        ],
        explain: "Check billing implications before upgrading; Identity Platform has its own pricing.",
      },
    ],
  },
};

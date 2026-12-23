export default {
  id: "firebase-app-development",
  version: 1,
  status: "published",
  title: "Firebase Application Development",
  subtitle: "Build secure, real-time web apps on Firebase, tested locally",
  summary: "Build web apps on Firebase with the modular JavaScript SDK: Authentication and custom claims, Firestore data modelling, Security Rules you can test, Cloud Functions, Cloud Storage and Hosting, all runnable for free on the Local Emulator Suite.",
  description: `Firebase lets the browser talk straight to a hosted database. That makes apps fast to build, and it moves your security model into a small policy language, Security Rules, that most tutorials barely test. This course teaches Firebase the way production teams use it: rules first, roles from verified tokens, data models that respect Firestore's limits and billing, and server code where clients can't be trusted.

You will work with the modular JavaScript SDK and the Firebase Local Emulator Suite on a \`demo-\` project, so you need no Google account, no billing account and no deploy. Samples that a lesson describes as confirmed were run against the emulators in December 2026; prove the rest with the emulator tests you learn to write. Features that need the paid Blaze plan are flagged where they appear.

Each lesson explains why a pattern works, corrects a common misconception and gives you practice. Firebase itself can't run in the in-app runner, so the code exercises model Firebase decisions as small JavaScript functions (a rules decision, a fan-out plan, an index check), and rules debugging uses click-the-faulty-line questions. The capstone is a team task board with role-based access through custom claims, validated Firestore rules backed by an emulator test suite, and Cloud Functions triggers and callables, all running locally.`,
  school: "programming",
  track: "Backend & Cloud",
  level: "intermediate",
  audience: "JavaScript developers who want to build and secure real web apps on Firebase, and teams reviewing an existing Firebase project.",
  updated: "2026-12",
  tags: [
    "firebase",
    "firestore",
    "security rules",
    "firebase authentication",
    "custom claims",
    "cloud functions",
    "cloud storage",
    "emulator suite",
    "app check",
    "nosql",
    "backend",
    "javascript",
  ],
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
    {
      title: "Firebase documentation",
      url: "https://firebase.google.com/docs",
      note: "Official guides and references for every Firebase product",
    },
    {
      title: "Firebase Local Emulator Suite",
      url: "https://firebase.google.com/docs/emulator-suite",
      note: "Install, configure and connect the emulators",
    },
    {
      title: "Get started with Cloud Firestore Security Rules",
      url: "https://firebase.google.com/docs/firestore/security/get-started",
      note: "Official introduction to Firestore rules",
    },
    {
      title: "Cloud Firestore usage and limits",
      url: "https://firebase.google.com/docs/firestore/quotas",
      note: "Current limits and no-cost quotas",
    },
    {
      title: "Firebase pricing plans",
      url: "https://firebase.google.com/docs/projects/billing/firebase-pricing-plans",
      note: "Spark and Blaze plans, quotas and budget behaviour",
    },
    {
      title: "Firebase JavaScript SDK release notes",
      url: "https://firebase.google.com/support/release-notes/js",
      note: "Version history for the web SDK",
    },
  ],
  glossary: [
    {
      term: "Firebase project",
      definition: "The container (also a Google Cloud project) that owns a Firebase app's databases, users, functions and billing.",
    },
    {
      term: "Web config",
      definition: "The object passed to initializeApp that identifies your project to Firebase services. It is not a secret.",
    },
    {
      term: "Local Emulator Suite",
      definition: "Local versions of Firebase services (Auth, Firestore, Storage, Functions, Hosting) for development and testing.",
    },
    {
      term: "Demo project",
      definition: "A project ID starting with demo- that has no live resources; code can only talk to the emulators.",
    },
    {
      term: "Modular SDK",
      definition: "The current Firebase JavaScript API, based on imported functions such as getFirestore and setDoc, which supports tree-shaking.",
    },
    {
      term: "ID token",
      definition: "A signed JWT the client SDK holds after sign-in; servers verify it to learn the user's UID and claims.",
    },
    {
      term: "Custom claims",
      definition: "Key-value data set with the Admin SDK that appears in a user's ID token; used for access control only.",
    },
    {
      term: "Admin SDK",
      definition: "The server-side Firebase library with full privileges; it bypasses Security Rules.",
    },
    {
      term: "Email enumeration protection",
      definition: "An Authentication setting that stops sign-in and reset flows from revealing whether an email address has an account.",
    },
    {
      term: "Identity Platform",
      definition: "An upgrade to Firebase Authentication that unlocks MFA, blocking functions, SAML/OIDC and more, with different billing.",
    },
    {
      term: "App Check",
      definition: "A Firebase service that attests requests come from your genuine app and can enforce that on protected backends.",
    },
    {
      term: "Document",
      definition: "A Firestore record of fields, up to 1 MiB, identified by a path that alternates collection and document IDs.",
    },
    {
      term: "Subcollection",
      definition: "A collection that lives under a document, such as boards/{boardId}/tasks.",
    },
    {
      term: "Collection group query",
      definition: "A query across every collection with the same ID; it needs its own rule and an index with collection group scope.",
    },
    {
      term: "Composite index",
      definition: "A manually defined Firestore index over several fields, needed for queries that combine range filters or sorts across fields.",
    },
    {
      term: "Denormalisation",
      definition: "Storing copies of data where it is read, to avoid extra reads, at the cost of keeping copies in sync.",
    },
    {
      term: "Batched write",
      definition: "A set of Firestore writes applied atomically; it cannot read and can run while offline.",
    },
    {
      term: "Transaction",
      definition: "An atomic read-then-write operation that retries if data it read changes; it fails while offline.",
    },
    {
      term: "Latency compensation",
      definition: "Firestore listeners firing immediately for local writes, before the server confirms them.",
    },
    {
      term: "Security Rules",
      definition: "Firebase's policy language that decides every client read and write to Firestore and Cloud Storage.",
    },
    {
      term: "request.resource",
      definition: "In rules, the document or file as it would be after the requested write.",
    },
    {
      term: "resource",
      definition: "In rules, the document or file as currently stored, before the request.",
    },
    {
      term: "get() / exists()",
      definition: "Rules functions that read another document; each read is billed and counted against access-call limits.",
    },
    {
      term: "getAfter()",
      definition: "A rules function that reads a document as it would be after the current batch or transaction commits.",
    },
    {
      term: "Idempotent",
      definition: "Safe to run more than once with the same effect as running once; required for at-least-once triggers.",
    },
    {
      term: "Callable function",
      definition: "A Cloud Function invoked through the Firebase SDK that receives the caller's verified auth as request.auth.",
    },
    {
      term: "Secret parameter",
      definition: "A Cloud Functions value defined with defineSecret and stored in Google Cloud Secret Manager.",
    },
    {
      term: "Blaze plan",
      definition: "Firebase's pay-as-you-go plan, required for deploying Cloud Functions and, since February 2026, for Cloud Storage for Firebase.",
    },
    {
      term: "Preview channel",
      definition: "A temporary, public Firebase Hosting URL for testing a build before it goes live.",
    },
  ],
  modules: [
    {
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
          body: `Firebase is a set of hosted backend products from Google that your app talks to through client SDKs. Instead of writing an API server that sits between the browser and a database, you let the browser call Firestore, Authentication and Cloud Storage directly. That one design choice explains most of what is good and most of what is risky about Firebase.

## What you get

The products this course uses:

| Product | What it does |
|---|---|
| **Authentication** | Signs users in (email and password, Google and other providers) and issues signed ID tokens |
| **Cloud Firestore** | A document database with real-time listeners and offline support |
| **Security Rules** | A small policy language that decides every client read and write to Firestore and Cloud Storage |
| **Cloud Functions** | Your own server-side code, run on events (a document was created) or on request |
| **Cloud Storage** | Files such as avatars and attachments, also guarded by rules |
| **Hosting** | Serves your static web app over a CDN, with preview channels for testing |
| **App Check** | Helps make sure requests come from your genuine app rather than a script |

## The big shift: the client talks to the database

In a classic three-tier app, the browser calls *your* API, and your server decides what each user may do before it touches the database. With Firebase, the browser holds a database client. Anyone can open the developer tools, copy your project's configuration and send any query they like.

So where does authorisation live? In **Security Rules**, which run on Google's servers for every request from a client SDK. Rules see who is asking (\`request.auth\`), what they are asking for, and the data that would result. If no rule allows a request, it is denied.

:::warning Misconception: "My app only shows users their own data, so it's safe"
Your user interface is not a security boundary. If the rules allow any signed-in user to read every document, a few lines of script will read them all, whatever your screens display. Design the rules first, then build the UI on top of them.
:::

## When Firebase fits

Firebase works well when:

- the data model is mostly documents that belong to users or small groups (profiles, boards, chats, settings);
- you want real-time updates and offline support without building them yourself;
- a small team wants to ship without running servers.

It fits less well when:

- you need complex relational queries, ad-hoc reporting or joins across many tables (a relational database such as PostgreSQL is a better primary store; see [Databases and SQL](#/course/databases-sql));
- most of your logic must run on a trusted server anyway, for example payment flows or heavy data processing;
- you need strict control over where and how data is processed, beyond what the hosted products offer.

Many real systems mix both. Firestore holds per-user app state with rules, while Cloud Functions or a separate backend handle the trusted work: payments, emails, imports and admin actions. Functions use the **Admin SDK**, which bypasses rules entirely, so server code must do its own checks.

## A worked example

A team task board needs: sign-in, boards shared by a few people, tasks that update live on everyone's screen, a count of tasks on each board, and an admin who can grant the admin role.

- Sign-in: Authentication.
- Boards and tasks: Firestore documents, with rules that check board membership.
- Live updates: Firestore listeners.
- The counter: Cloud Functions that run when a task is created or deleted. Rules also stop clients writing the count, so nobody can fake it.
- Role management: a callable function that only admins may call, which sets **custom claims** on a user's token.

You will build exactly this in the capstone, running entirely on your own machine with the Firebase Local Emulator Suite.`,
          keyTerms: [
            {
              term: "Client SDK",
              definition: "The library your web app uses to call Firebase services directly from the browser.",
            },
            {
              term: "Security Rules",
              definition: "Server-enforced policies that decide every client read and write.",
            },
            {
              term: "Admin SDK",
              definition: "Server-side library with full access that bypasses Security Rules.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Rules, functions or another backend?",
            prompt: "For a team task-board product, decide where each piece of work belongs: enforced by Security Rules on direct client access, done in a Cloud Function, or better handled by a separate relational database or service.",
            categories: [
              "Security Rules on client access",
              "Cloud Function (trusted server code)",
              "Separate relational backend",
            ],
            items: [
              {
                text: "Only board members may read a board's tasks",
                category: "Security Rules on client access",
              },
              {
                text: "A task title must be a string of 1 to 200 characters",
                category: "Security Rules on client access",
              },
              {
                text: "Keep an accurate count of tasks per board that clients cannot fake",
                category: "Cloud Function (trusted server code)",
              },
              {
                text: "Grant an admin role to another user",
                category: "Cloud Function (trusted server code)",
              },
              {
                text: "Monthly finance reports joining invoices, customers and refunds with ad-hoc SQL",
                category: "Separate relational backend",
              },
              {
                text: "Analysts running exploratory queries across all historical tasks",
                category: "Separate relational backend",
              },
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
                "Letting a member rename a task on a shared board",
                "Letting a user edit their own display name",
                "Maintaining a tamper-proof counter of tasks per board",
              ],
              answers: [0, 3],
              feedback: [
                "Yes: payment secrets and the decision to charge must stay server-side.",
                "No: a rule that checks membership and validates the title covers this from the client.",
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
          body: `Everything in Firebase lives inside a **project**. A project is also a Google Cloud project: it owns the Firestore database, the Authentication users, the Cloud Storage buckets, the functions and the billing settings. Inside a project you register one or more **apps** (web, Android, Apple). Each registered web app gets a small configuration object.

## The web config object

\`\`\`javascript
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "demo-api-key",
  authDomain: "demo-dfa-course.firebaseapp.com",
  projectId: "demo-dfa-course",
};

const app = initializeApp(firebaseConfig);
\`\`\`

A real config contains a few more fields (\`storageBucket\`, \`messagingSenderId\`, \`appId\`) and a real \`apiKey\`. The values above are placeholders used throughout this course; they work with the local emulators.

Developers often panic when they see \`apiKey\` in a public repository. Firebase's documentation is explicit: API keys for Firebase services only *identify* your project and app to Google's servers. They are fine to include in code or checked-in config files, as of December 2026 ([Learn about API keys for Firebase](https://firebase.google.com/docs/projects/api-keys)). The key is shipped to every browser that loads your app, so it could never be secret anyway.

:::warning Misconception: "Hide the API key and the data is protected"
Moving the config into an environment variable that gets bundled into the JavaScript changes nothing; it still ends up in the browser. What protects your data is a combination of Firebase **Security Rules** (who may read and write what), **Firebase App Check** (whether requests come from your genuine app) and **Google Cloud IAM** permissions for server-side and admin access.
:::

The same page adds two cautions worth repeating:

- Firebase-provisioned keys are automatically restricted to Firebase-related APIs. Check those restrictions, so that nobody can spend your quota on other APIs through the key.
- If you use other Google Cloud APIs, create separate, restricted keys for them. The docs single out the Gemini Developer API: it must never be allowed on a key that is public or shared with other services.

## What *is* secret

| Item | Secret? | Why |
|---|---|---|
| Web config (\`apiKey\`, \`projectId\`, \`appId\`) | No | Identifies the project; shipped to every client |
| Service account private key (JSON) | **Yes** | Grants Admin SDK access that bypasses all rules |
| Third-party API keys used by your functions (payments, email) | **Yes** | Store them in Secret Manager, never in client code |
| A user's ID token | Yes, per user | Proves that user's identity for about as long as it is valid |

A service account key is the dangerous one. Code holding it can read and write every document regardless of rules. Inside Cloud Functions you usually don't need a key file at all, because the runtime provides credentials automatically. Never commit a key file. If one leaks, delete the key in the Google Cloud console and create a new one. For general secrets hygiene, see [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals).

## Environments are separate projects

Firebase has no built-in "staging database" inside a project. The usual pattern is one project per environment, for example \`acme-tasks-dev\`, \`acme-tasks-staging\` and \`acme-tasks-prod\`. Each one has its own config, users and data. The CLI switches between them with aliases:

\`\`\`bash
firebase use --add            # pick a project and give it an alias such as "staging"
firebase use staging          # later commands target staging
\`\`\`

This keeps test data and test users out of production, and lets you try rules changes on staging before you deploy them to production. In this course you'll mostly use a third kind of project: a \`demo-\` project that exists only on your machine, covered in the next lesson.`,
          keyTerms: [
            {
              term: "API key (Firebase)",
              definition: "An identifier for your project and app on Firebase services; not used for authorisation of data access.",
            },
            {
              term: "Service account key",
              definition: "A private credential that gives server code Admin-level access; a true secret.",
            },
            {
              term: "Project alias",
              definition: "A CLI name such as staging that maps to a project ID, set with firebase use --add.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Public identifier or secret?",
            prompt: "Sort each item into what can safely ship in client code or a public repository, and what must be kept secret.",
            categories: ["Safe in client code", "Must stay secret"],
            items: [
              {
                text: "The apiKey field from the Firebase web config",
                category: "Safe in client code",
              },
              {
                text: "The projectId and appId",
                category: "Safe in client code",
              },
              {
                text: "A service account private key JSON file",
                category: "Must stay secret",
              },
              {
                text: "An email provider's API key used by a Cloud Function",
                category: "Must stay secret",
              },
              {
                text: "The reCAPTCHA site key passed to the App Check provider",
                category: "Safe in client code",
              },
              {
                text: "A webhook signing token shared with a payment provider",
                category: "Must stay secret",
              },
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
          body: `You can build and test a complete Firebase app without a Google account, a billing account or an internet connection. The **Firebase Local Emulator Suite** runs local versions of Authentication, Firestore, Cloud Storage, Cloud Functions, Hosting and more. Your app talks to them much as it would to production. They enforce your Security Rules too, but only once \`firebase.json\` tells them where the rules are.

## Installing and starting

The CLI is the npm package \`firebase-tools\`. The emulators need Node.js and a Java runtime; check the install page for the current minimum versions ([Install, configure and integrate Local Emulator Suite](https://firebase.google.com/docs/emulator-suite/install_and_configure)).

\`\`\`bash
npm install firebase
npm install --save-dev firebase-tools vite
\`\`\`

A small project looks like this:

\`\`\`
firebase.json            which rules, functions and ports to use
firestore.rules
firestore.indexes.json
storage.rules
index.html               the page; loads src/main.js as a module
src/main.js
functions/package.json   server code has its own dependencies
functions/index.js
\`\`\`

\`npx firebase init\` can create the Firebase files for you, or you can write \`firebase.json\` by hand:

\`\`\`json
{
  "firestore": { "rules": "firestore.rules", "indexes": "firestore.indexes.json" },
  "storage": { "rules": "storage.rules" },
  "functions": { "source": "functions" },
  "emulators": {
    "firestore": { "port": 8080 },
    "auth": { "port": 9099 },
    "storage": { "port": 9199 },
    "functions": { "port": 5001 }
  }
}
\`\`\`

:::warning No rules path means open access
Without this rules configuration, the install page says, the Firestore and Storage emulators "will run with open data security". Every request then succeeds, and you may believe your rules work when they were never loaded. Check that a request your rules should deny really is denied.
:::

The functions folder needs its own \`package.json\`. Run \`npm install\` inside \`functions/\` once:

\`\`\`json
{
  "name": "functions",
  "private": true,
  "type": "module",
  "main": "index.js",
  "engines": { "node": "22" },
  "dependencies": { "firebase-admin": "^14.7.0", "firebase-functions": "^7.4.1" }
}
\`\`\`

Start the emulators in one terminal. In another, run \`npx vite\`, a bundler and development server that lets the browser load imports such as \`firebase/app\`:

\`\`\`bash
npx firebase emulators:start --only firestore,auth,storage,functions --project demo-tasks
\`\`\`

Leave out any product you don't use, both here and in \`firebase.json\`.

\`emulators:exec\` starts the emulators, runs one command (such as your test suite) and shuts them down when the command finishes. That suits continuous integration well:

\`\`\`bash
npx firebase emulators:exec --only firestore,auth --project demo-tasks "npm test"
\`\`\`

## Demo projects

A project ID that starts with \`demo-\` is a **demo project**. It has no real configuration and no live resources. Your app and code interact with the emulators only, and a call to a product with no running emulator simply fails instead of reaching production ([Connect your app to the Cloud Firestore Emulator](https://firebase.google.com/docs/emulator-suite/connect_firestore)). That makes \`demo-\` projects the safest choice for learning, tests and CI: nothing you do can touch real data or cost money. All verification for this course ran on a \`demo-\` project with no login.

## Connecting the modular SDK

The default ports are Firestore 8080, Authentication 9099, Cloud Storage 9199, Functions 5001, Hosting 5000 and the Emulator UI 4000. You can change them in \`firebase.json\`. Connect each service right after you create it, before any reads or writes:

\`\`\`javascript
import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";

const app = initializeApp({ apiKey: "demo-api-key", projectId: "demo-tasks" });
const auth = getAuth(app);
const db = getFirestore(app);
const functions = getFunctions(app);

if (location.hostname === "localhost") {
  connectAuthEmulator(auth, "http://127.0.0.1:9099");
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  connectFunctionsEmulator(functions, "127.0.0.1", 5001);
}
\`\`\`

The project ID in your code must match the one the CLI uses, or the emulators will treat them as different projects.

:::warning Misconception: "If I forget one connect call, it just won't work"
With a real project ID, a forgotten \`connectFirestoreEmulator\` call sends your "test" writes to the production database. That is one more reason to use a \`demo-\` project locally: there, the same mistake fails loudly.
:::

## The emulator is not production

The emulators are faithful but not identical. The Firestore emulator does not track composite indexes: it runs any valid query, even one that production would reject until you create an index. It doesn't enforce every production limit, and it doesn't implement all transaction behaviour. Test index requirements against a real (non-production) project before launch.

## Modular versus namespaced SDK

:::note Version note (as of December 2026)
The current JavaScript SDK is the **modular** API: you import individual functions such as \`getFirestore\`, \`doc\` and \`setDoc\` from paths like \`firebase/firestore\`, so bundlers can drop code you don't use ("tree-shaking"). The older **namespaced** style (\`firebase.firestore().collection(...)\`) survives only through \`firebase/compat/...\` packages, which Firebase describes as a temporary migration path. Version 13.5.1, released 14 December 2026, still ships the compat packages ([JavaScript SDK release notes](https://firebase.google.com/support/release-notes/js)). Write new code in the modular style, and treat compat imports in old tutorials as a sign that the tutorial is out of date.
:::

The two styles side by side:

\`\`\`javascript
// Namespaced (compat): avoid in new code
// firebase.firestore().collection("boards").doc("b1").get();

// Modular
import { doc, getDoc } from "firebase/firestore";
const snap = await getDoc(doc(db, "boards", "b1"));
\`\`\``,
          keyTerms: [
            {
              term: "emulators:exec",
              definition: "A CLI command that starts emulators, runs one script and then shuts them down.",
            },
            {
              term: "firebase.json",
              definition: "The project file that points the CLI and emulators at your rules, indexes, functions and ports.",
            },
            {
              term: "Tree-shaking",
              definition: "A bundler removing code you never import, which the modular SDK enables.",
            },
            {
              term: "Compat packages",
              definition: "The firebase/compat/... imports that keep namespaced code working during migration.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Which calls would escape to production?",
            prompt: "Write `productsHittingProduction(projectId, usedProducts, connectedEmulators)`. It models the app's start-up code: `usedProducts` lists the Firebase products the app calls (for example `[\"auth\", \"firestore\", \"storage\"]`), and `connectedEmulators` lists the products whose `connect...Emulator` call ran.\n\nReturn an array of the used products that would reach **real production services**, in the order they appear in `usedProducts`. A project ID starting with `demo-` has no live resources, so nothing can reach production and the function returns `[]`.",
            starter: "function productsHittingProduction(projectId, usedProducts, connectedEmulators) {\n  // your code\n}",
            solution: "function productsHittingProduction(projectId, usedProducts, connectedEmulators) {\n  if (projectId.startsWith(\"demo-\")) return [];\n  return usedProducts.filter((p) => !connectedEmulators.includes(p));\n}",
            tests: [
              {
                name: "real project, storage not connected",
                check: "JSON.stringify(productsHittingProduction('acme-tasks-dev', ['auth','firestore','storage'], ['auth','firestore'])) === '[\"storage\"]'",
              },
              {
                name: "real project, all connected",
                check: "productsHittingProduction('acme-tasks-dev', ['auth','firestore'], ['firestore','auth']).length === 0",
              },
              {
                name: "demo project can never reach production",
                check: "productsHittingProduction('demo-tasks', ['auth','firestore','storage'], []).length === 0",
              },
              {
                name: "keeps order of usedProducts",
                check: "JSON.stringify(productsHittingProduction('acme', ['functions','auth','firestore'], ['auth'])) === '[\"functions\",\"firestore\"]'",
              },
              {
                name: "prefix must be at the start",
                check: "productsHittingProduction('my-demo-app', ['auth'], []).length === 1",
              },
              {
                name: "the hyphen is part of the prefix",
                check: "productsHittingProduction('demoapp', ['auth'], []).length === 1",
              },
            ],
            hints: [
              "Check the demo- prefix with startsWith first.",
              "Then filter usedProducts by whether connectedEmulators includes each one.",
            ],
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
              accept: ["demo-"],
              explain: "Projects whose IDs start with demo- have no live resources, so code can only talk to the emulators. The hyphen matters: demoapp would be an ordinary project ID.",
            },
          ],
          takeaways: [
            "Use a demo- project with the emulators for learning, tests and CI.",
            "Connect every service to its emulator before the first request.",
            "Point firebase.json at your rules files; without them the emulators allow everything.",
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
              "Security Rules that check the caller",
              "Firebase App Check enforcement on Firestore",
              "Keeping the web apiKey out of the repository",
              "Hiding admin buttons from ordinary members",
            ],
            answers: [0, 1],
            feedback: [
              "Yes: rules authorise every client read and write.",
              "Yes: App Check helps ensure requests come from your genuine app.",
              "No: the key ships to every browser anyway, so hiding it in the repository protects nothing.",
              "No: the UI is not a security boundary. Anyone can call the SDK directly.",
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
            prompt: "Put these steps for a safe local test run in the order they happen.",
            items: [
              "Choose a project ID that starts with demo-",
              "Configure that project's emulator ports and rules files in firebase.json",
              "Run firebase emulators:exec with your test command",
              "The test code starts and connects each SDK service to its emulator",
              "Read the test results after the emulators shut down",
            ],
            explain: "Pick a demo- project so nothing can reach production, configure the emulators, then let emulators:exec start them and run your tests. Once it is running, your test code connects each service before making requests, and the emulators stop when the command exits.",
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
    },
    {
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
          body: `Firebase Authentication handles the hard parts of sign-in: storing password hashes, talking to identity providers such as Google, and issuing tokens. Your job is to call the right functions and react correctly to the user's sign-in state, which arrives *asynchronously*.

## Email and password

\`\`\`javascript
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut } from "firebase/auth";

const auth = getAuth();

async function register(email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  return cred.user.uid;            // the stable user ID you key data on
}

async function logIn(email, password) {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (err) {
    // err.code is a string such as "auth/invalid-credential"
    if (err.code === "auth/network-request-failed") {
      showMessage("We couldn't reach the server. Check your connection and try again.");
    } else if (err.code === "auth/too-many-requests") {
      showMessage("Too many attempts. Wait a while, then try again.");
    } else {
      showMessage("That email and password don't match an account.");
    }
  }
}
\`\`\`

Show one generic message whenever the email or password is rejected. Network failures and rate limits get their own messages, or people with the right password will think it is wrong. With **email enumeration protection** enabled, a failed email and password sign-in returns the generic error \`auth/invalid-credential\` rather than saying whether the email exists. It is on by default for projects created on or after 15 September 2023 ([email enumeration protection](https://docs.cloud.google.com/identity-platform/docs/admin/email-enumeration-protection)). The local emulator may still return a more specific code such as \`auth/wrong-password\`, so never build UI logic that depends on telling those cases apart.

## Federated sign-in with Google

\`\`\`javascript
import { GoogleAuthProvider, signInWithPopup, signInWithRedirect } from "firebase/auth";

const provider = new GoogleAuthProvider();
await signInWithPopup(auth, provider);      // opens a pop-up window
// or: await signInWithRedirect(auth, provider);  // navigates away and back
\`\`\`

Firebase's docs describe redirect as the preferred method on mobile devices. Redirect sign-in has its own best-practices guide in the Authentication docs; read it before you ship redirect sign-in.

## The auth state listener

When your page loads, the SDK restores the previous session from storage. That takes time. If you read \`auth.currentUser\` immediately, it is usually \`null\`, even for a signed-in user. The right tool is a listener:

\`\`\`javascript
import { onAuthStateChanged } from "firebase/auth";

const unsubscribe = onAuthStateChanged(auth, (user) => {
  if (user) {
    renderBoards(user.uid);
  } else {
    renderSignIn();
  }
});
\`\`\`

The callback runs once the initial state is known, and again on every sign-in and sign-out. A good app models **three** states, not two:

| State | Meaning | What to render |
|---|---|---|
| \`unknown\` | The SDK has not reported yet | A neutral loading screen |
| \`signedOut\` | The listener reported \`null\` | The sign-in page |
| \`signedIn\` | The listener reported a user | The app |

:::warning Misconception: "currentUser is null, so redirect to sign-in"
Treating "not reported yet" as "signed out" causes a flash of the sign-in page, or a redirect loop, for users who are actually signed in. Wait for the first listener callback before you make routing decisions.
:::

## Worked example: a route guard

A task board has public pages (\`/\`, \`/sign-in\`) and private ones (\`/boards\`). A guard function decides what to render:

\`\`\`javascript
function guard(state, route) {
  if (state === "unknown") return "loading";
  if (route.private && state === "signedOut") return "redirect:/sign-in";
  if (route.path === "/sign-in" && state === "signedIn") return "redirect:/boards";
  return "render";
}
\`\`\`

The guard is only a convenience. It stops honest users from landing on a blank page, but it protects nothing. Security still lives in the rules, which reject an unauthenticated read whatever the router does.

## Verified behaviour

When we ran these calls against the Auth emulator, the listener fired with \`null\`, then with the user after sign-up, then \`null\` after \`signOut\`, then the user again after sign-in. A failed sign-in did **not** sign out the existing user. The listener reports changes, so it is the single place where your UI should learn about them.`,
          keyTerms: [
            {
              term: "onAuthStateChanged",
              definition: "Registers a callback that runs when the initial auth state is known and on every sign-in or sign-out.",
            },
            {
              term: "UID",
              definition: "The stable unique ID Firebase assigns to each user; key user data on it.",
            },
            {
              term: "Federated sign-in",
              definition: "Signing in through an external identity provider such as Google.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A three-state route guard",
            prompt: "Write `guard(state, route)` for a task-board app. `state` is `\"unknown\"`, `\"signedOut\"` or `\"signedIn\"`, modelling what `onAuthStateChanged` has reported so far. `route` is `{ path, private }`.\n\nReturn:\n- `\"loading\"` while the state is `\"unknown\"` (never redirect before the listener has reported);\n- `\"redirect:/sign-in\"` for a private route when signed out;\n- `\"redirect:/boards\"` when a signed-in user opens `/sign-in`;\n- `\"render\"` otherwise.",
            starter: "function guard(state, route) {\n  // your code\n}",
            solution: "function guard(state, route) {\n  if (state === \"unknown\") return \"loading\";\n  if (route.private && state === \"signedOut\") return \"redirect:/sign-in\";\n  if (route.path === \"/sign-in\" && state === \"signedIn\") return \"redirect:/boards\";\n  return \"render\";\n}",
            tests: [
              {
                name: "unknown state waits, even on private routes",
                check: "guard('unknown', { path: '/boards', private: true }) === 'loading'",
              },
              {
                name: "unknown state waits on public routes",
                check: "guard('unknown', { path: '/', private: false }) === 'loading'",
              },
              {
                name: "signed out on private route",
                check: "guard('signedOut', { path: '/boards', private: true }) === 'redirect:/sign-in'",
              },
              {
                name: "signed out on public route",
                check: "guard('signedOut', { path: '/', private: false }) === 'render'",
              },
              {
                name: "signed in on sign-in page",
                check: "guard('signedIn', { path: '/sign-in', private: false }) === 'redirect:/boards'",
              },
              {
                name: "signed in on private route",
                check: "guard('signedIn', { path: '/boards', private: true }) === 'render'",
              },
              {
                name: "signed in on another public page stays there",
                check: "guard('signedIn', { path: '/', private: false }) === 'render'",
              },
              {
                name: "every private route is guarded",
                check: "guard('signedOut', { path: '/settings', private: true }) === 'redirect:/sign-in'",
              },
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
                "Correct: one generic message for every rejected email or password reveals nothing about which accounts exist.",
                "This confirms the account exists and tells an attacker how many guesses remain.",
                "Revealing sign-in methods also confirms the account exists; enumeration protection stops this API from answering.",
              ],
              explain: "Enumeration protection returns a generic invalid-credential error; your UI should be equally generic.",
            },
          ],
          takeaways: [
            "Use the modular auth functions and key all data on the UID.",
            "Treat auth state as asynchronous: unknown, signed out, signed in.",
            "Show one generic message when credentials are rejected, and separate ones for network errors and rate limits.",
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
          body: `After sign-in, the client SDK holds an **ID token**: a signed JSON Web Token (JWT) that proves who the user is. Security Rules check it for you automatically. Your own server code, such as a Cloud Function or a separate backend, must check it explicitly. For JWT basics, see [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals).

## Never trust a UID the client sends

A common bug looks like this:

\`\`\`javascript
// BAD: anyone can claim to be anyone
app.post("/api/boards", async (req, res) => {
  const ownerId = req.body.uid;         // came from the browser
  await createBoard({ ...req.body, ownerId });
});
\`\`\`

The \`uid\` in the request body is just text that the caller typed. The fix is to send the ID token and derive the UID from it on the server.

\`\`\`javascript
// Client
const idToken = await auth.currentUser.getIdToken();
await fetch("/api/boards", {
  method: "POST",
  headers: { Authorization: \`Bearer \${idToken}\`, "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Launch" }),
});
\`\`\`

\`\`\`javascript
// Server (Node.js, Admin SDK)
import { getAuth } from "firebase-admin/auth";

async function requireUser(req) {
  const header = req.get("Authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) throw new Error("unauthenticated");
  const decoded = await getAuth().verifyIdToken(token);   // checks signature and claims
  return decoded.uid;
}
\`\`\`

\`verifyIdToken\` checks the token's signature against Google's public keys and validates its standard claims. If anything is wrong, it throws, and your handler should answer \`401\`. On its own it does **not** check whether the token has been revoked, for example after a password change. The Admin SDK docs explain how to detect revocation when that matters ([Verify ID tokens](https://firebase.google.com/docs/auth/admin/verify-id-tokens)).

## What the claims mean

If you ever have to verify tokens without the Admin SDK, the docs list the header and payload checks you must perform. In the header, \`alg\` must be \`RS256\` and \`kid\` must name one of Google's current public keys. The payload checks are the ones that catch logic mistakes:

| Claim | Must be |
|---|---|
| \`aud\` (audience) | Your Firebase project ID |
| \`iss\` (issuer) | \`https://securetoken.google.com/<projectId>\` |
| \`exp\` (expiry) | In the future |
| \`iat\` (issued at) | In the past |
| \`sub\` (subject) | A non-empty string; it equals the user's UID |
| \`auth_time\` (sign-in time) | In the past |

The audience check matters more than people think. A token that another Firebase project issued has a valid Google signature, but it was minted for *that* project. If you skip \`aud\`, users of someone else's app can call your API.

:::warning Misconception: "Decoding a JWT is verifying it"
A JWT's payload is only Base64url-encoded, so anyone can decode it and anyone can forge an unsigned one. Decoding without checking the signature, the audience and the issuer proves nothing. Use the Admin SDK, or a well-reviewed library configured with all the checks above.
:::

## Callable functions do it for you

A **callable** Cloud Function (\`onCall\`) verifies the caller's ID token before your code runs and exposes the result as \`request.auth\`:

\`\`\`javascript
import { onCall, HttpsError } from "firebase-functions/v2/https";

export const whoAmI = onCall((request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Sign in first.");
  return { uid: request.auth.uid };
});
\`\`\`

In our emulator run, \`verifyIdToken\` on a token from the Auth emulator returned the user's UID with \`aud\` equal to \`demo-dfa-course\` and \`iss\` equal to \`https://securetoken.google.com/demo-dfa-course\`, exactly the shape in the table.

## Worked example: checking decoded claims

Suppose a library hands you a payload whose signature is already verified, and you must apply the payload rules yourself. Order the checks from cheapest to most specific: is \`sub\` present, does \`aud\` match, does \`iss\` match, is \`exp\` in the future, and is \`iat\` not in the future. Return the first failure so that your logs explain *why* a token was rejected. You'll write this function in the exercise, which leaves out \`auth_time\` to keep it short.`,
          keyTerms: [
            {
              term: "verifyIdToken",
              definition: "Admin SDK method that checks an ID token's signature and claims and returns the decoded token.",
            },
            {
              term: "aud (audience)",
              definition: "The JWT claim naming who the token is for; for Firebase ID tokens, your project ID.",
            },
            {
              term: "Bearer token",
              definition: "A token sent in the Authorization header as Bearer <token>.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check decoded token claims",
            prompt: "A library has already verified a Firebase ID token's **signature** and gives you the decoded payload. Write `checkClaims(payload, projectId, nowSec)`. It applies five of the payload rules from the lesson (`auth_time` is left out) and returns the **first** failure as a string, or `\"ok\"`.\n\nCheck in this order:\n1. `sub` must be a non-empty string, else `\"bad-sub\"`;\n2. `aud` must equal `projectId`, else `\"bad-aud\"`;\n3. `iss` must equal `\"https://securetoken.google.com/\" + projectId`, else `\"bad-iss\"`;\n4. `exp` must be greater than `nowSec`, else `\"expired\"`;\n5. `iat` must be less than or equal to `nowSec`, else `\"issued-in-future\"`.\n\nTimes are in seconds. In real code, use the Admin SDK's `verifyIdToken`, which does all of this and checks the signature.",
            starter: "function checkClaims(payload, projectId, nowSec) {\n  // your code\n}",
            solution: "function checkClaims(payload, projectId, nowSec) {\n  if (typeof payload.sub !== \"string\" || payload.sub.length === 0) return \"bad-sub\";\n  if (payload.aud !== projectId) return \"bad-aud\";\n  if (payload.iss !== \"https://securetoken.google.com/\" + projectId) return \"bad-iss\";\n  if (!(payload.exp > nowSec)) return \"expired\";\n  if (!(payload.iat <= nowSec)) return \"issued-in-future\";\n  return \"ok\";\n}",
            tests: [
              {
                name: "valid token",
                check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', exp: 2000, iat: 900 }, 'demo-tasks', 1000) === 'ok'",
              },
              {
                name: "token from another project",
                check: "checkClaims({ sub: 'u1', aud: 'other-app', iss: 'https://securetoken.google.com/other-app', exp: 2000, iat: 900 }, 'demo-tasks', 1000) === 'bad-aud'",
              },
              {
                name: "wrong issuer",
                check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://evil.example/demo-tasks', exp: 2000, iat: 900 }, 'demo-tasks', 1000) === 'bad-iss'",
              },
              {
                name: "expired",
                check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', exp: 1000, iat: 900 }, 'demo-tasks', 1000) === 'expired'",
              },
              {
                name: "issued in the future",
                check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', exp: 5000, iat: 1500 }, 'demo-tasks', 1000) === 'issued-in-future'",
              },
              {
                name: "empty sub checked first",
                check: "checkClaims({ sub: '', aud: 'x', iss: 'y', exp: 0, iat: 9999 }, 'demo-tasks', 1000) === 'bad-sub'",
              },
              {
                name: "missing sub",
                check: "checkClaims({ aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', exp: 2000, iat: 900 }, 'demo-tasks', 1000) === 'bad-sub'",
              },
              {
                name: "sub must be a string",
                check: "checkClaims({ sub: 42, aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', exp: 2000, iat: 900 }, 'demo-tasks', 1000) === 'bad-sub'",
              },
              {
                name: "issuer of another Firebase project",
                check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://securetoken.google.com/other-app', exp: 2000, iat: 900 }, 'demo-tasks', 1000) === 'bad-iss'",
              },
              {
                name: "issued this very second is fine",
                check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', exp: 2000, iat: 1000 }, 'demo-tasks', 1000) === 'ok'",
              },
              {
                name: "missing exp counts as expired",
                check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', iat: 900 }, 'demo-tasks', 1000) === 'expired'",
              },
              {
                name: "exp is checked before iat",
                check: "checkClaims({ sub: 'u1', aud: 'demo-tasks', iss: 'https://securetoken.google.com/demo-tasks', exp: 500, iat: 1500 }, 'demo-tasks', 1000) === 'expired'",
              },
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
          body: `Authentication tells you *who* someone is. Most apps also need to know *what* they may do: is this user an admin, a moderator or a regular member? Firebase lets trusted server code attach **custom claims** to a user. They then appear inside every ID token that user gets, where both your rules and your server can read them.

## Setting a claim

Claims can only be set with the Admin SDK, which runs on a trusted server or in a Cloud Function, never in the browser:

\`\`\`javascript
import { getAuth } from "firebase-admin/auth";

await getAuth().setCustomUserClaims(uid, { role: "admin" });
\`\`\`

Rules then read the claim from \`request.auth.token\`:

\`\`\`
match /boards/{boardId} {
  allow read: if request.auth != null && request.auth.token.role == 'admin';
}
\`\`\`

And so can the client, for showing or hiding UI:

\`\`\`javascript
const result = await auth.currentUser.getIdTokenResult();
if (result.claims.role === "admin") showAdminMenu();
\`\`\`

## The propagation delay

Claims live *inside* the token. A token that was already issued doesn't change, so new claims reach a user only when a new token is issued. Firebase documents two ways that happens: when the token refreshes naturally, or when you force a refresh with \`getIdToken(true)\` ([Control access with custom claims](https://firebase.google.com/docs/auth/admin/custom-claims)).

Our emulator run showed exactly this. Immediately after \`setCustomUserClaims\`, \`getIdTokenResult()\` still reported no role. After \`getIdTokenResult(true)\` it reported \`admin\`. A common pattern is for the server to write a small "claims updated" marker document after it changes a user's role. The client listens for that marker and forces a refresh when it changes.

:::warning Misconception: "Claims are a handy place for profile data"
Firebase is explicit: use custom claims only for access control. The payload must not exceed 1000 bytes, and certain names are reserved. Because every request carries the token, a bloated claim makes every request heavier. Keep display names, preferences and the like in Firestore.
:::

## Claims or a roles document?

There are two common ways to store roles:

| | Custom claim | Membership/role document in Firestore |
|---|---|---|
| Read in rules | \`request.auth.token.role\`, free | \`get(...)\` or \`exists(...)\`, billed as a document read |
| Change takes effect | After the next token refresh | Immediately |
| Good for | Few, global, rarely changing roles (admin, staff) | Per-resource roles (editor of board B), many groups |
| Size | Limited (1000 bytes total) | Grows with the data |

The capstone uses both. A global \`role: "admin"\` claim covers organisation administrators, who may read every board and delete any task but may not edit tasks or manage members. A \`boards/{boardId}/members/{uid}\` document covers per-board roles. A user can sit on hundreds of boards, and that would never fit in a claim.

## Who may grant roles?

The function that sets claims is itself a privilege. Expose it as a callable function that checks the *caller's* claims first:

\`\`\`javascript
export const setRole = onCall(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Sign in first.");
  if (request.auth.token.role !== "admin") {
    throw new HttpsError("permission-denied", "Admins only.");
  }
  const { uid, role } = request.data;
  if (!["admin", "member"].includes(role)) {
    throw new HttpsError("invalid-argument", "Unknown role.");
  }
  await getAuth().setCustomUserClaims(uid, { role });
  return { uid, role };
});
\`\`\`

How does the *first* admin get created? Not through this function. Set it once from a trusted script that you run with administrator credentials or, locally, against the emulator:

\`\`\`javascript
// functions/make-admin.mjs
import { initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

initializeApp({ projectId: "demo-tasks" });
const user = await getAuth().getUserByEmail(process.argv[2]);
await getAuth().setCustomUserClaims(user.uid, { role: "admin" });
\`\`\`

\`\`\`bash
cd functions
FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 node make-admin.mjs ada@example.com
\`\`\`

The Admin SDK uses the Auth emulator only when \`FIREBASE_AUTH_EMULATOR_HOST\` is set, with no \`http://\` ([Connect your app to the Authentication Emulator](https://firebase.google.com/docs/emulator-suite/connect_auth)). A script that also reads or writes Firestore needs \`FIRESTORE_EMULATOR_HOST=127.0.0.1:8080\` too.

In our verification, a non-admin calling \`setRole\` received \`functions/permission-denied\`, and an unknown role received \`functions/invalid-argument\`.

Note also that \`setCustomUserClaims\` *replaces* the user's whole claims object. If users can hold several claims, read the existing claims first and merge them, or you will silently remove privileges.`,
          keyTerms: [
            {
              term: "setCustomUserClaims",
              definition: "Admin SDK method that replaces a user's custom claims object.",
            },
            {
              term: "getIdTokenResult",
              definition: "Client method that returns the current ID token with its decoded claims.",
            },
            {
              term: "Force refresh",
              definition: "Calling getIdToken(true) or getIdTokenResult(true) to obtain a new token with updated claims.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Claims-based permission check",
            prompt: "Model the capstone's role checks. Write `can(claims, membership, action)`:\n\n- `claims` is the decoded token claims object (it may have `role: \"admin\"`);\n- `membership` is the caller's board membership document (`{ role: \"owner\" | \"editor\" | \"viewer\" }`) or `null` if they aren't a member;\n- `action` is one of `\"read\"`, `\"editTask\"`, `\"deleteAnyTask\"` or `\"manageMembers\"`.\n\nRules:\n- `read`: any member, or an admin.\n- `editTask`: owners and editors.\n- `deleteAnyTask` (a task someone else created): admins only.\n- `manageMembers`: owners only.\n- Any other action is denied for everyone, admins included (return `false`).\n\nAn admin who is also a member has both sets of rights.",
            starter: "function can(claims, membership, action) {\n  // your code\n}",
            solution: "function can(claims, membership, action) {\n  const isAdmin = Boolean(claims) && claims.role === \"admin\";\n  const role = membership ? membership.role : null;\n  if (action === \"read\") return isAdmin || [\"owner\", \"editor\", \"viewer\"].includes(role);\n  if (action === \"editTask\") return [\"owner\", \"editor\"].includes(role);\n  if (action === \"deleteAnyTask\") return isAdmin;\n  if (action === \"manageMembers\") return role === \"owner\";\n  return false;\n}",
            tests: [
              {
                name: "admin can read any board",
                check: "can({ role: 'admin' }, null, 'read') === true",
              },
              {
                name: "admin alone cannot edit tasks or manage members",
                check: "can({ role: 'admin' }, null, 'editTask') === false && can({ role: 'admin' }, null, 'manageMembers') === false",
              },
              {
                name: "admin who owns the board can manage members",
                check: "can({ role: 'admin' }, { role: 'owner' }, 'manageMembers') === true",
              },
              {
                name: "only admins delete other people's tasks",
                check: "can({ role: 'admin' }, null, 'deleteAnyTask') === true && can({}, { role: 'owner' }, 'deleteAnyTask') === false && can({}, { role: 'editor' }, 'deleteAnyTask') === false",
              },
              {
                name: "owner can read, edit and manage members",
                check: "can({}, { role: 'owner' }, 'read') === true && can({}, { role: 'owner' }, 'editTask') === true && can({}, { role: 'owner' }, 'manageMembers') === true",
              },
              {
                name: "viewer can read",
                check: "can({}, { role: 'viewer' }, 'read') === true",
              },
              {
                name: "viewer cannot edit or manage members",
                check: "can({}, { role: 'viewer' }, 'editTask') === false && can({}, { role: 'viewer' }, 'manageMembers') === false",
              },
              {
                name: "editor can read and edit",
                check: "can({}, { role: 'editor' }, 'read') === true && can({}, { role: 'editor' }, 'editTask') === true",
              },
              {
                name: "editor cannot manage members",
                check: "can({}, { role: 'editor' }, 'manageMembers') === false",
              },
              {
                name: "non-member denied",
                check: "can({}, null, 'read') === false && can({}, null, 'editTask') === false",
              },
              {
                name: "unknown action denied, even for admins and owners",
                check: "can({}, { role: 'owner' }, 'deleteProject') === false && can({ role: 'admin' }, null, 'deleteProject') === false && can({}, { role: 'owner' }, 'constructor') === false",
              },
              {
                name: "a member role claim is not admin",
                check: "can({ role: 'member' }, null, 'read') === false",
              },
            ],
            hints: [
              "Work out isAdmin and the membership role once, before you look at the action.",
              "Handle each action in turn, and finish with return false.",
            ],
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
                "New claims reach a signed-in user's token at once",
                "Clients can set their own claims with the web SDK",
                "setCustomUserClaims replaces the existing claims object",
              ],
              answers: [0, 3],
              feedback: [
                "True: the documented limit is 1000 bytes.",
                "False: an ID token that was already issued keeps its old claims until it is refreshed.",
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
          body: `Signing users in is the easy part. Keeping accounts and backends safe needs a few more settings, and some of them depend on your plan. This lesson applies the general ideas from [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals) (MFA, credential stuffing, enumeration) to Firebase specifically.

## Email enumeration protection

Attackers like to learn which email addresses have accounts, because that makes phishing and password guessing cheaper. With **email enumeration protection** on, failed sign-ins return a generic \`INVALID_LOGIN_CREDENTIALS\` error, which the web SDK surfaces as \`auth/invalid-credential\`. \`fetchSignInMethodsForEmail\` no longer reveals sign-in methods, and password-reset flows no longer reveal whether an address exists. Sign-up is the gap that remains: trying to register an address that already has an account still returns an \`EMAIL_EXISTS\` error, so Google suggests protecting sign-up with App Check or reCAPTCHA ([email enumeration protection](https://docs.cloud.google.com/identity-platform/docs/admin/email-enumeration-protection)). The setting is on by default for projects created on or after 15 September 2023. Older projects should turn it on and then remove any UI that relied on the old, specific errors.

## Password policy

Authentication lets you set a password policy (length and character requirements) with two enforcement modes:

- **Require:** attempts fail until the user updates to a password that complies with the policy.
- **Notify:** a non-compliant password is let through, so your app should check compliance on the client and prompt the user to update it.

The docs also state that new users are always required to choose a compliant password, so "Notify" mainly helps existing users with older passwords migrate without being locked out. Combine it with the advice in Cybersecurity Fundamentals: favour long passphrases over complexity rules.

## Multi-factor authentication and Identity Platform

:::warning Plan and billing (as of December 2026)
Multi-factor authentication, blocking functions, SAML and OpenID Connect providers, user activity and audit logging, and multi-tenancy are unlocked by upgrading to **Firebase Authentication with Identity Platform** ([Firebase Authentication overview](https://firebase.google.com/docs/auth)). The upgrade changes billing: on the Blaze plan, Identity Platform is priced per monthly active user above a no-cost tier, and the docs tell you to understand the billing implications before you upgrade. The same page states that no-cost (Spark) projects that upgrade are limited to 3,000 daily active users for most sign-in providers. Check the current figures on that page before you plan.
:::

MFA in Firebase needs verified email addresses. Without verification, someone could register with another person's email, add their own second factor and lock the real owner out. The web SDK supports SMS as a second factor, and its sign-in examples also show TOTP (authenticator apps). The docs advise telling users that standard SMS rates apply, and SMS is the weaker of the two factors, as covered in Cybersecurity Fundamentals. Check the pricing on the [Firebase Authentication overview](https://firebase.google.com/docs/auth) before you enable it.

## App Check: is this really my app?

Rules answer "may *this user* do this?" They do not answer "is this request coming from my app, or from a script using my public config?" A script can sign up a user and then hammer your database, stay inside the rules and still run up your bill.

**Firebase App Check** attaches an attestation token to requests from your genuine app. When you **enforce** it, protected services reject requests that don't have a valid token. For web apps the documented provider is **reCAPTCHA Enterprise**:

\`\`\`javascript
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";

initializeAppCheck(app, {
  provider: new ReCaptchaEnterpriseProvider("your-recaptcha-site-key"),
  isTokenAutoRefreshEnabled: true,
});
\`\`\`

Points to know (as of December 2026, from [Firebase App Check](https://firebase.google.com/docs/app-check)):

- Protected products include Cloud Firestore, Realtime Database, Cloud Storage, callable Cloud Functions, and Authentication (in preview).
- Tokens are not refreshed automatically unless you set \`isTokenAutoRefreshEnabled: true\`.
- reCAPTCHA Enterprise assessments above a no-cost quota are charged to your project.
- Before you enforce, review the App Check request metrics so that enforcement doesn't lock out legitimate users, for example people on old app versions.
- For local development and CI there is a **debug provider**, so emulator runs don't need real attestation.

:::warning Misconception: "With App Check on, I can relax my rules"
App Check raises the cost of abuse, but a determined attacker can still drive a real browser through your genuine app. It complements rules and never replaces them. Keep rules strict as if App Check did not exist.
:::

## A layered checklist

1. Rules deny by default and check identity, roles and data shape.
2. Email enumeration protection is on; error messages stay generic.
3. A password policy is set; MFA is available to users who want it (and required for admins, if you have upgraded).
4. App Check is monitored, then enforced.
5. Budget alerts are set (Module 5), because abuse often shows up first as cost.`,
          keyTerms: [
            {
              term: "Password policy",
              definition: "Authentication settings for password requirements, enforced in Require or Notify mode.",
            },
            {
              term: "Enforcement (App Check)",
              definition: "The setting that makes a protected service reject requests without a valid App Check token.",
            },
            {
              term: "Debug provider",
              definition: "An App Check provider for local development and CI that avoids real attestation.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which feature, which requirement?",
            prompt: "As of December 2026, sort these Authentication and App Check features by what you need to use them, according to the Firebase docs cited in the lesson.",
            categories: [
              "Available without the Identity Platform upgrade",
              "Requires the Identity Platform upgrade",
            ],
            items: [
              {
                text: "Email enumeration protection",
                category: "Available without the Identity Platform upgrade",
              },
              {
                text: "Email and password sign-in",
                category: "Available without the Identity Platform upgrade",
              },
              {
                text: "Multi-factor authentication",
                category: "Requires the Identity Platform upgrade",
              },
              {
                text: "Blocking functions",
                category: "Requires the Identity Platform upgrade",
              },
              {
                text: "SAML and OpenID Connect providers",
                category: "Requires the Identity Platform upgrade",
              },
              {
                text: "Google sign-in",
                category: "Available without the Identity Platform upgrade",
              },
              {
                text: "Custom claims for roles",
                category: "Available without the Identity Platform upgrade",
              },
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
            "Enable email enumeration protection, keep sign-in errors generic, and protect sign-up, which still reveals existing addresses.",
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
              "request.data.isAdmin is true",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: unauthenticated callers must be rejected with unauthenticated.",
              "Yes: granting roles is itself a privileged action.",
              "Yes: validate input, so nobody can invent roles such as superuser.",
              "No: debug tokens are a local development aid, not an authorisation check.",
              "No: request.data is written by the caller, so it proves nothing. Read the verified token.",
            ],
            explain: "Treat role-granting as the most privileged operation in the app: authenticate, authorise and validate.",
          },
          {
            type: "single",
            prompt: "Which sign-in error code does the current web SDK surface for a wrong password when email enumeration protection is enabled?",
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
              "This echoes the server error, INVALID_LOGIN_CREDENTIALS, but the current SDK maps that to auth/invalid-credential.",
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
    },
    {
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
          body: `Cloud Firestore stores **documents** inside **collections**. A document is a set of fields: strings, numbers, booleans, timestamps, maps (nested objects), arrays, references and nulls. A collection is just a named group of documents. Documents can hold **subcollections**, which can hold more documents, and so on.

## Paths alternate

Every document has a path that alternates collection and document IDs:

\`\`\`
boards/launch                       a document
boards/launch/tasks                 a subcollection
boards/launch/tasks/t1              a document in it
boards/launch/members/uid_ada       another subcollection's document
\`\`\`

A document path always has an **even** number of segments and a collection path an **odd** number. In the modular SDK, \`doc(db, "boards/launch/tasks/t1")\` and \`doc(db, "boards", "launch", "tasks", "t1")\` are equivalent.

:::warning Misconception: "Reading a document also reads its subcollections"
Fetching \`boards/launch\` returns only that document's fields. Subcollections are separate. Deleting a document does **not** delete its subcollections either: \`boards/launch/tasks/*\` would remain, still readable through their full paths. Server code can use the Admin SDK's \`recursiveDelete\` to remove a document and everything under it.
:::

## Limits that shape your model

As of December 2026, the [Firestore usage and limits page](https://firebase.google.com/docs/firestore/quotas) lists, among others:

| Limit | Value |
|---|---|
| Maximum document size | 1 MiB (1,048,576 bytes) |
| Maximum depth of subcollections | 100 |
| Maximum size of a document name | 6 KiB |
| Maximum depth of fields in a map or array | 20 |
| Maximum index entries per document | 40,000 |

The 1 MiB cap is the one that bites. Two designs for comments on a task:

\`\`\`javascript
// Design A: comments as an array inside the task document
{ title: "Write brief", comments: [{ by: "ada", text: "..." }, /* grows forever */] }

// Design B: a subcollection
// boards/launch/tasks/t1/comments/{commentId} -> { by: "ada", text: "...", at: <timestamp> }
\`\`\`

Design A works for ten comments and fails for ten thousand. Every comment also rewrites the whole task document, and every listener on the task receives the whole array again. Design B has no size ceiling, lets you page through comments with \`limit()\`, and lets rules treat comments separately from the task.

**Rule of thumb:** embed data that is small, bounded and always read together (a task's three labels). Use a subcollection or a top-level collection for anything that grows without bound or is read on its own.

## Subcollection or top-level collection?

Both \`boards/{boardId}/tasks/{taskId}\` and a top-level \`tasks/{taskId}\` with a \`boardId\` field can work.

- **Subcollection:** the path itself says which board a task belongs to, so rules can check membership straight from the path (\`boards/$(boardId)/members/...\`). A collection group query (\`collectionGroup(db, "tasks")\`) can still search across boards, but it needs its own rule, \`match /{path=**}/tasks/{taskId}\`, with a condition the query satisfies, and usually an index with collection group scope ([Securely query data](https://firebase.google.com/docs/firestore/security/rules-query)). Module 4 shows one for finding a user's boards.
- **Top-level:** querying across boards is natural, but every rule and every query must trust and filter on the \`boardId\` field.

The capstone uses subcollections, because the membership check follows the path.

## Document IDs

Let Firestore generate IDs with \`addDoc\` or \`doc(collection(...))\` unless there is a natural unique key. User profiles are the classic natural key: store them at \`users/{uid}\` so rules can compare the path to \`request.auth.uid\`. Avoid sequential IDs such as \`task-000001\`, \`task-000002\`: Firestore's [best practices](https://firebase.google.com/docs/firestore/best-practices) warn that such monotonically increasing IDs can lead to hotspots that impact latency. The same page advises exempting sequential fields you never query (such as a high-volume creation timestamp) from indexing.

\`\`\`javascript
import { collection, doc, setDoc, addDoc, serverTimestamp } from "firebase/firestore";

await setDoc(doc(db, "users", uid), { displayName: "Ada" });            // natural key
const ref = await addDoc(collection(db, "boards/launch/tasks"), {
  title: "Write brief", status: "todo", createdBy: uid,
  createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
});                                                                         // generated ID
\`\`\`

\`serverTimestamp()\` asks the server to fill in its own clock time. Use it for anything that rules or other users rely on, because client clocks are wrong surprisingly often and are easy to fake.`,
          keyTerms: [
            {
              term: "Document path",
              definition: "A path with an even number of segments, alternating collection and document IDs.",
            },
            {
              term: "serverTimestamp()",
              definition: "A sentinel value that the server replaces with its own time when the write commits.",
            },
            {
              term: "recursiveDelete",
              definition: "An Admin SDK method that deletes a document or collection and everything beneath it.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Parse a Firestore path",
            prompt: "Write `parsePath(path)` for slash-separated Firestore paths without a leading slash, such as `\"boards/launch/tasks/t1\"`.\n\nReturn `null` if the path is empty or has an empty segment (for example `\"boards//t1\"` or a trailing slash). Otherwise return an object:\n- `kind`: `\"document\"` for an even number of segments, `\"collection\"` for an odd number;\n- `collection`: the name of the last collection segment (`\"tasks\"` for both `\"boards/launch/tasks\"` and `\"boards/launch/tasks/t1\"`);\n- `id`: the document ID for documents, or `null` for collections;\n- `nesting`: how many collections deep the path goes, minus one (`\"boards\"` is 0 and `\"boards/launch/tasks/t1\"` is 1).\n\nAlso return `null` if `nesting` would exceed 100, Firestore's documented maximum subcollection depth.",
            starter: "function parsePath(path) {\n  // your code\n}",
            solution: "function parsePath(path) {\n  if (!path) return null;\n  const parts = path.split(\"/\");\n  if (parts.some((p) => p === \"\")) return null;\n  const isDoc = parts.length % 2 === 0;\n  const collections = Math.ceil(parts.length / 2);\n  const nesting = collections - 1;\n  if (nesting > 100) return null;\n  return {\n    kind: isDoc ? \"document\" : \"collection\",\n    collection: isDoc ? parts[parts.length - 2] : parts[parts.length - 1],\n    id: isDoc ? parts[parts.length - 1] : null,\n    nesting,\n  };\n}",
            tests: [
              {
                name: "top-level collection",
                check: "JSON.stringify(parsePath('boards')) === JSON.stringify({ kind: 'collection', collection: 'boards', id: null, nesting: 0 })",
              },
              {
                name: "top-level document",
                check: "JSON.stringify(parsePath('boards/launch')) === JSON.stringify({ kind: 'document', collection: 'boards', id: 'launch', nesting: 0 })",
              },
              {
                name: "subcollection",
                check: "JSON.stringify(parsePath('boards/launch/tasks')) === JSON.stringify({ kind: 'collection', collection: 'tasks', id: null, nesting: 1 })",
              },
              {
                name: "document in subcollection",
                check: "parsePath('boards/launch/tasks/t1').id === 't1' && parsePath('boards/launch/tasks/t1').nesting === 1",
              },
              {
                name: "empty segment",
                check: "parsePath('boards//t1') === null && parsePath('boards/launch/') === null && parsePath('') === null",
              },
              {
                name: "depth limit",
                check: "parsePath(Array.from({ length: 203 }, (_, i) => 'c' + i).join('/')) === null && parsePath(Array.from({ length: 202 }, (_, i) => 'c' + i).join('/')).nesting === 100",
              },
            ],
            hints: [
              "The number of collection segments is Math.ceil(segments / 2).",
              "Check for empty segments before anything else.",
            ],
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
          body: `Firestore queries are fast because **every query is served from an index**. Query time depends on the size of the result set, not on the size of the collection. The price is that you cannot run arbitrary queries: if no index can serve a query, Firestore refuses it.

## Building queries

\`\`\`javascript
import { collection, query, where, orderBy, limit, getDocs } from "firebase/firestore";

const tasks = collection(db, "boards/launch/tasks");

const q = query(
  tasks,
  where("status", "in", ["todo", "doing"]),
  orderBy("title"),
  limit(20),
);
const snap = await getDocs(q);
snap.forEach((d) => console.log(d.id, d.data().title));
\`\`\`

The operators include \`==\`, \`!=\`, \`<\`, \`<=\`, \`>\`, \`>=\`, \`array-contains\`, \`array-contains-any\`, \`in\` and \`not-in\`, plus \`or(...)\` and \`and(...)\` for compound filters.

## Single-field and composite indexes

Firestore automatically builds an index for every field in your documents ([Index types](https://firebase.google.com/docs/firestore/query-data/index-overview)). Those **single-field indexes** serve:

- a filter or sort on one field;
- several equality filters on different fields, because Firestore can merge single-field indexes for equality filters.

You must create a **composite index** (the docs now call these "manual" indexes) when a compound query uses a range comparison, or sorts by a different field from the one it filters. Examples:

| Query | Index needed |
|---|---|
| \`where("status", "==", "todo")\` | Single-field (automatic) |
| \`where("status", "==", "todo"), where("assigneeId", "==", uid)\` | Automatic (merged equality) |
| \`where("status", "==", "todo"), orderBy("dueAt")\` | Composite on \`status\` + \`dueAt\` |
| \`where("dueAt", "<", someDate), orderBy("dueAt")\` | Single-field (same field) |
| \`where("status", "==", "todo"), where("dueAt", "<", someDate)\` | Composite |

When production rejects a query for lack of an index, the error message includes a link that creates the missing index. You can also define indexes in a \`firestore.indexes.json\` file and deploy them with the CLI, which keeps them in version control.

:::warning Misconception: "It worked in the emulator, so the index exists"
The Firestore emulator doesn't track composite indexes and runs any valid query. Our capstone query (\`in\` on \`status\` plus \`orderBy("title")\`) returned results locally with no index file. Before launch, run your real queries against a non-production project to collect the index links, then commit the indexes to \`firestore.indexes.json\`.
:::

## Operator limits (as of December 2026)

From the [Perform simple and compound queries](https://firebase.google.com/docs/firestore/query-data/queries) page, where the limits are listed for Firestore **Standard edition**:

- \`in\` combines up to 30 equality clauses on the same field, and \`array-contains-any\` up to 30 \`array-contains\` clauses.
- \`not-in\` supports up to 10 comparison values.
- An \`or\` query can have at most 30 disjunctions once it is expanded into disjunctive normal form, and this limit cannot be adjusted.
- \`!=\` and \`not-in\` **exclude documents where the field does not exist**. A task without an \`assigneeId\` field won't match \`where("assigneeId", "!=", "ada")\`.
- \`not-in\` can't be combined with \`!=\`, \`in\`, \`array-contains-any\` or \`or\` in the same query.

The missing-field rule surprises people. If "unassigned" is a real state, store it explicitly (\`assigneeId: null\`), and find those tasks with \`where("assigneeId", "==", null)\`. Do not expect \`!=\` to return them: the same page notes that \`null\` values do not match \`!=\` either.

## Index costs

Indexes are not free. Index entries count towards your stored data, and the composite-index count per database is capped: 200 without billing enabled and 1000 with it, as of December 2026. Every write must update every index entry that the document touches. For a large field you never query, such as a long description or an array of log lines, add a **single-field index exemption** so it stays out of the automatic indexes.

## Worked example

A board screen needs: "my open tasks, earliest due first". The query is \`where("assigneeId", "==", uid), where("status", "in", ["todo", "doing"]), orderBy("dueAt")\`. It mixes equality filters with a sort on another field, so it needs a composite index on \`assigneeId\`, \`status\` and \`dueAt\`. You'd create it once and deploy it with the rest of your configuration.`,
          keyTerms: [
            {
              term: "Single-field index",
              definition: "An index Firestore builds automatically for each field.",
            },
            {
              term: "Index exemption",
              definition: "A setting that removes a field from automatic indexing, for example a large unqueried text field.",
            },
            {
              term: "Disjunctive normal form",
              definition: "A query rewritten as an OR of ANDs; Firestore limits the number of OR branches.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Does this query need a composite index?",
            prompt: "Implement the lesson's **simplified** rule of thumb. A query is `{ filters: [{ field, op }], orderBy: [field, ...] }`. Equality-style operators are `\"==\"`, `\"in\"` and `\"array-contains\"`; every other operator is a range or inequality operator.\n\nWrite `indexAdvice(q)`, which returns `\"automatic\"` or `\"composite\"`:\n- If there are no range filters and no `orderBy`, return `\"automatic\"` (equality filters can merge single-field indexes).\n- If there are **no** equality filters, and all range filters and `orderBy` fields use the **same single field**, return `\"automatic\"`.\n- Otherwise return `\"composite\"`.\n\nReal index planning has more cases; production error messages link to the exact index you need.",
            starter: "function indexAdvice(q) {\n  // your code\n}",
            solution: "function indexAdvice(q) {\n  const eqOps = [\"==\", \"in\", \"array-contains\"];\n  const eq = q.filters.filter((f) => eqOps.includes(f.op));\n  const range = q.filters.filter((f) => !eqOps.includes(f.op));\n  const order = q.orderBy || [];\n  if (range.length === 0 && order.length === 0) return \"automatic\";\n  const fields = new Set([...range.map((f) => f.field), ...order]);\n  if (eq.length === 0 && fields.size === 1) return \"automatic\";\n  return \"composite\";\n}",
            tests: [
              {
                name: "single equality",
                check: "indexAdvice({ filters: [{ field: 'status', op: '==' }], orderBy: [] }) === 'automatic'",
              },
              {
                name: "two equalities merge",
                check: "indexAdvice({ filters: [{ field: 'status', op: '==' }, { field: 'assigneeId', op: '==' }], orderBy: [] }) === 'automatic'",
              },
              {
                name: "equality plus sort on another field",
                check: "indexAdvice({ filters: [{ field: 'status', op: '==' }], orderBy: ['dueAt'] }) === 'composite'",
              },
              {
                name: "range and sort on the same field",
                check: "indexAdvice({ filters: [{ field: 'dueAt', op: '<' }], orderBy: ['dueAt'] }) === 'automatic'",
              },
              {
                name: "equality plus range",
                check: "indexAdvice({ filters: [{ field: 'status', op: '==' }, { field: 'dueAt', op: '<' }], orderBy: [] }) === 'composite'",
              },
              {
                name: "in plus orderBy title",
                check: "indexAdvice({ filters: [{ field: 'status', op: 'in' }], orderBy: ['title'] }) === 'composite'",
              },
              {
                name: "sort only",
                check: "indexAdvice({ filters: [], orderBy: ['title'] }) === 'automatic'",
              },
              {
                name: "range on one field, sort on another",
                check: "indexAdvice({ filters: [{ field: 'dueAt', op: '<' }], orderBy: ['title'] }) === 'composite'",
              },
              {
                name: "array-contains on its own",
                check: "indexAdvice({ filters: [{ field: 'labels', op: 'array-contains' }], orderBy: [] }) === 'automatic'",
              },
              {
                name: "array-contains merges with an equality",
                check: "indexAdvice({ filters: [{ field: 'labels', op: 'array-contains' }, { field: 'status', op: '==' }], orderBy: [] }) === 'automatic'",
              },
            ],
            hints: [
              "Split filters into equality and range groups first.",
              "A Set of range and orderBy fields tells you how many distinct fields are involved.",
            ],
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
              explain: "!= and not-in skip documents where the field is missing. Store an explicit null for a state you need to find, and query for it with == null; != does not match null either.",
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
            "!= and not-in skip documents missing the field, and != skips null too; find stored nulls with == null.",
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
          body: `Firestore has no joins. To show a task card with the assignee's name, you either read the user document too (one more read per card) or store a copy of the name on the task. Storing copies is **denormalisation**. In a document database it is normal practice, not a mistake, but each copy creates a duty: keep it in sync.

## When to copy

Copy data when:

- it is read far more often than it changes (display names, board titles);
- the reader would otherwise need many extra reads (a list of 50 tasks would need 50 user reads), or isn't allowed to make them (with owner-only profiles, nobody else can read a user document);
- slightly stale data is acceptable for a short time.

Keep a single source of truth when the data changes constantly, must be exactly right (balances, permissions), or is large.

Permissions are the key example. Never copy a role onto documents and let rules trust that copy. Rules should read the authoritative membership document or a custom claim.

## Fan-out with a batched write

When Ada renames herself, her name must change in \`users/{uid}\` and on every board she owns. A **batched write** applies a set of writes atomically: all of them succeed, or none do.

\`\`\`javascript
import { writeBatch, doc } from "firebase/firestore";

const batch = writeBatch(db);
batch.update(doc(db, "users", uid), { displayName: "Ada L." });
for (const boardId of ownedBoardIds) {
  batch.update(doc(db, "boards", boardId), { ownerName: "Ada L." });
}
await batch.commit();
\`\`\`

Batched writes are write-only: you can't read inside them. They also execute while the device is offline, queued until it reconnects. Batches have a maximum request size, so a fan-out to thousands of documents belongs in a Cloud Function that processes them in chunks, not in a single client batch.

## Transactions: read, decide, write

Use a **transaction** when a write depends on the current value of something:

\`\`\`javascript
import { runTransaction, doc, serverTimestamp } from "firebase/firestore";

await runTransaction(db, async (tx) => {
  const ref = doc(db, "boards/launch/tasks/t3");
  const snap = await tx.get(ref);
  if (!snap.exists()) throw new Error("Task was deleted");
  if (snap.data().status === "done") throw new Error("Task already finished");
  if (snap.data().assigneeId) throw new Error("Task already assigned");
  tx.update(ref, { assigneeId: uid, updatedAt: serverTimestamp() });
});
\`\`\`

The rules of transactions ([Transactions and batched writes](https://firebase.google.com/docs/firestore/manage-data/transactions)):

- All reads come **before** any writes.
- The function may run **more than once** if another client changes a document it read, so it must not have side effects such as updating UI state or sending emails.
- Transactions **fail when the client is offline**. Batched writes don't.

:::warning Misconception: "A read then an update is good enough"
\`getDoc\` followed by \`updateDoc\` leaves a gap. Two people can both read "unassigned" and both assign themselves, so the second write silently wins. The transaction above closes the gap in two parts. If the task changes between the read and the commit, Firestore retries the function with fresh data. The retry then reads \`assigneeId\` again, finds the first person and stops. Without that check, the retry would simply overwrite them: a transaction protects only the conditions your function re-checks.
:::

## Counters

A counter such as "tasks on this board" is a classic denormalised value. Clients could update it with \`increment(1)\`, but then any client could also set it to anything the rules allow. A more trustworthy design denies clients any change to the count and uses Cloud Functions triggered when a task is created or deleted, which you'll build in Module 5. Firestore's best practices also note that the maximum rate at which one document can be updated depends heavily on the workload, and recommend load testing. A counter that many users bump constantly may need a different design, such as distributed counters ([Firestore best practices](https://firebase.google.com/docs/firestore/best-practices)).

## Planning a fan-out

Before you write any fan-out code, list the writes: the source-of-truth document first, then each copy, and skip copies that already hold the new value (writes cost money and trigger listeners). The exercise asks you to build exactly that plan as data, which is also how you would unit-test it.`,
          keyTerms: [
            {
              term: "Fan-out",
              definition: "Writing the same change to every place a copy of the data lives.",
            },
            {
              term: "Source of truth",
              definition: "The one document whose value is authoritative; copies follow it.",
            },
            {
              term: "Write amplification",
              definition: "One logical change causing many physical writes.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Plan a rename fan-out",
            prompt: "When a user renames themselves, their name must change in `users/{uid}` (the source of truth) and in `ownerName` on every board they own.\n\nWrite `planRename(uid, newName, user, boards, maxOps)`:\n- `user` is `{ displayName }`; `boards` is an array of `{ id, ownerId, ownerName }`;\n- return an array of operations `{ path, data }`, in order: first `{ path: \"users/<uid>\", data: { displayName: newName } }` if the name changed, then one `{ path: \"boards/<id>\", data: { ownerName: newName } }` for each board owned by `uid` whose `ownerName` differs;\n- skip writes that would not change anything;\n- if the plan has more than `maxOps` operations, return the string `\"use-function\"` instead (the fan-out should run server-side in chunks).",
            starter: "function planRename(uid, newName, user, boards, maxOps) {\n  // your code\n}",
            solution: "function planRename(uid, newName, user, boards, maxOps) {\n  const ops = [];\n  if (user.displayName !== newName) ops.push({ path: \"users/\" + uid, data: { displayName: newName } });\n  for (const b of boards) {\n    if (b.ownerId === uid && b.ownerName !== newName) ops.push({ path: \"boards/\" + b.id, data: { ownerName: newName } });\n  }\n  return ops.length > maxOps ? \"use-function\" : ops;\n}",
            tests: [
              {
                name: "user doc first, then owned boards",
                check: "JSON.stringify(planRename('u1', 'Ada L.', { displayName: 'Ada' }, [{ id: 'b1', ownerId: 'u1', ownerName: 'Ada' }, { id: 'b2', ownerId: 'u2', ownerName: 'Bo' }], 10)) === JSON.stringify([{ path: 'users/u1', data: { displayName: 'Ada L.' } }, { path: 'boards/b1', data: { ownerName: 'Ada L.' } }])",
              },
              {
                name: "skips boards already up to date",
                check: "planRename('u1', 'Ada L.', { displayName: 'Ada' }, [{ id: 'b1', ownerId: 'u1', ownerName: 'Ada L.' }], 10).length === 1",
              },
              {
                name: "nothing to do",
                check: "planRename('u1', 'Ada', { displayName: 'Ada' }, [{ id: 'b1', ownerId: 'u1', ownerName: 'Ada' }], 10).length === 0",
              },
              {
                name: "too large for a client batch",
                check: "planRename('u1', 'X', { displayName: 'Ada' }, Array.from({ length: 5 }, (_, i) => ({ id: 'b' + i, ownerId: 'u1', ownerName: 'Ada' })), 3) === 'use-function'",
              },
              {
                name: "exactly at the limit is fine",
                check: "Array.isArray(planRename('u1', 'X', { displayName: 'Ada' }, [{ id: 'b1', ownerId: 'u1', ownerName: 'Ada' }], 2))",
              },
              {
                name: "another owner with the same name is left alone",
                check: "JSON.stringify(planRename('u1', 'Ada L.', { displayName: 'Ada' }, [{ id: 'b2', ownerId: 'u2', ownerName: 'Ada' }], 10)) === JSON.stringify([{ path: 'users/u1', data: { displayName: 'Ada L.' } }])",
              },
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
                "Correct: a transaction re-runs if the task changes before it commits, and its check of assigneeId then stops the second editor.",
                "Field updates overwrite; they don't merge into arrays. Batches also can't read.",
                "Indexes are unrelated to concurrent writes on one document.",
              ],
              explain: "Read-decide-write logic needs runTransaction, with the deciding check inside the function so that a retry repeats it. Batches are for atomic writes without reads.",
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
            "Transactions read before they write, may retry and fail offline; check the value you depend on inside the function.",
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
          body: `Firestore's real-time listeners and offline support make apps feel instant. They also make costs harder to predict. This lesson shows how each works and how each is billed.

## Real-time listeners

\`\`\`javascript
import { collection, query, where, onSnapshot } from "firebase/firestore";

const q = query(collection(db, "boards/launch/tasks"), where("status", "==", "todo"));
const unsubscribe = onSnapshot(q, (snap) => {
  for (const change of snap.docChanges()) {
    console.log(change.type, change.doc.id);     // "added" | "modified" | "removed"
  }
});
// later, when the screen closes:
unsubscribe();
\`\`\`

The first callback delivers the whole result set as \`added\` changes. Later callbacks deliver only what changed. A document that stops matching the query, for example when its status moves from \`todo\` to \`done\`, arrives as \`removed\` even though it still exists.

**Latency compensation:** your own writes fire the listener *immediately* from the local cache, before the server confirms them. In our emulator run, creating a task with \`serverTimestamp()\` produced \`added:t1\` and then \`modified:t1\`. The first snapshot came from the local write (the timestamp is still pending), and the second came when the server filled in the time. Check \`snap.metadata.hasPendingWrites\` if your UI needs to show "saving…".

## Offline persistence

:::note Platform default (as of December 2026)
On Android and Apple platforms, offline persistence is enabled by default. **On the web it is disabled by default** ([Access data offline](https://firebase.google.com/docs/firestore/manage-data/enable-offline)).
:::

To enable a persistent IndexedDB cache on the web, initialise Firestore with a local cache setting:

\`\`\`javascript
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager }
  from "firebase/firestore";

const db = initializeFirestore(app, {
  localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
});
\`\`\`

With persistence on, reads can be served from the cache while offline, and writes queue up and sync when the device reconnects. Think about shared computers before you turn it on: cached documents stay in the browser's storage after the tab closes.

## How listeners are billed

From [Firestore pricing](https://firebase.google.com/docs/firestore/pricing), as of December 2026:

- A listener is charged **one read for each document in the initial result set**, then one read each time a document in the result set is **added or updated**.
- A document that leaves the result set because it *changed* costs a read; a **deleted** document does not.
- Reconnecting depends on offline persistence. With persistence **off** (the web default), every disconnect and reconnect is billed as a brand-new query, meaning the whole result set again. With persistence **on**, that happens only after **more than 30 minutes** disconnected.
- Every query costs at least **one read**, even if it returns nothing.
- Reads that Security Rules perform with \`get()\` or \`exists()\` are billed too.

:::warning Misconception: "Listeners are free after the first load"
A board listener on 500 tasks costs 500 reads when it opens. If a web user's connection drops and returns ten times a day with persistence off, that is another 5,000 reads a day for one person, before anyone edits anything. Narrow listeners with \`where\` and \`limit\`, detach them with \`unsubscribe()\` when a screen closes, and don't listen to data the screen doesn't show.
:::

## Worked example: estimating reads

A listener opens on 40 tasks (40 reads). Three tasks are edited and stay in the result (3 reads). One is moved to \`done\` and drops out (1 read). One is deleted (0 reads). The device then goes offline for 45 minutes and reconnects while 38 tasks match (38 reads, with or without persistence). The total is 82 reads. Had the gap been 10 minutes, the setting would decide: with persistence on, you pay only for the changes made in the meantime; with it off, you pay the 38 reads again.

Free daily quota on Firestore, as of December 2026, is 50,000 document reads and 20,000 writes and 20,000 deletes per day, with 1 GiB stored ([usage and limits](https://firebase.google.com/docs/firestore/quotas)). That is plenty for learning, and it can disappear quickly in production if listeners are careless.`,
          keyTerms: [
            {
              term: "onSnapshot",
              definition: "Registers a real-time listener on a document or query and returns an unsubscribe function.",
            },
            {
              term: "hasPendingWrites",
              definition: "Snapshot metadata that is true while local writes haven't been confirmed by the server.",
            },
            {
              term: "persistentLocalCache",
              definition: "A Firestore web setting that stores cached data in IndexedDB across sessions.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Estimate listener reads",
            prompt: "Model the documented listener billing rules. Write `listenerReads(events)`, which sums the billed reads for a list of events:\n\n- `{ type: \"open\", size }`: initial result set; `size` reads, with a minimum of 1 (an empty query still costs a read);\n- `{ type: \"added\" }` or `{ type: \"changed\" }`: 1 read;\n- `{ type: \"left\" }` (a document changed and no longer matches): 1 read;\n- `{ type: \"deleted\" }`: 0 reads;\n- `{ type: \"reconnect\", persistence, minutesOffline, size }`: if `persistence` is `false`, or `minutesOffline > 30`, it is billed like a new query (`size` reads, minimum 1); otherwise 0 (changes made meanwhile arrive as separate events).",
            starter: "function listenerReads(events) {\n  // your code\n}",
            solution: "function listenerReads(events) {\n  let total = 0;\n  for (const e of events) {\n    if (e.type === \"open\") total += Math.max(e.size, 1);\n    else if (e.type === \"added\" || e.type === \"changed\" || e.type === \"left\") total += 1;\n    else if (e.type === \"reconnect\" && (!e.persistence || e.minutesOffline > 30)) total += Math.max(e.size, 1);\n  }\n  return total;\n}",
            tests: [
              {
                name: "lesson worked example: 82 reads",
                check: "listenerReads([{ type: 'open', size: 40 }, { type: 'changed' }, { type: 'changed' }, { type: 'changed' }, { type: 'left' }, { type: 'deleted' }, { type: 'reconnect', persistence: true, minutesOffline: 45, size: 38 }]) === 82",
              },
              {
                name: "short reconnect is free with persistence on",
                check: "listenerReads([{ type: 'open', size: 10 }, { type: 'reconnect', persistence: true, minutesOffline: 10, size: 10 }]) === 10",
              },
              {
                name: "short reconnect is a new query with persistence off",
                check: "listenerReads([{ type: 'open', size: 10 }, { type: 'reconnect', persistence: false, minutesOffline: 10, size: 10 }]) === 20",
              },
              {
                name: "a billed reconnect to an empty result costs one read",
                check: "listenerReads([{ type: 'reconnect', persistence: true, minutesOffline: 45, size: 0 }]) === 1 && listenerReads([{ type: 'reconnect', persistence: false, minutesOffline: 1, size: 0 }]) === 1",
              },
              {
                name: "empty result still costs one read",
                check: "listenerReads([{ type: 'open', size: 0 }]) === 1",
              },
              {
                name: "exactly 30 minutes is not a new query with persistence on",
                check: "listenerReads([{ type: 'reconnect', persistence: true, minutesOffline: 30, size: 5 }]) === 0",
              },
              {
                name: "deletions are free",
                check: "listenerReads([{ type: 'deleted' }, { type: 'deleted' }, { type: 'added' }]) === 1",
              },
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
            "With persistence off, every reconnect is billed as a new query; with it on, only one after more than 30 minutes.",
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
            prompt: "Order the operations inside a transaction that assigns a task only if it is unfinished and unassigned.",
            items: [
              "Read the task document with tx.get",
              "Throw if the task no longer exists",
              "Throw if its status is done or it already has an assignee",
              "Call tx.update to set assigneeId and updatedAt",
            ],
            explain: "All reads come first, then decisions, then writes. The existence check comes before any check of the task's fields, because a missing task has none. If the document changes before commit, Firestore re-runs the whole function.",
          },
          {
            type: "single",
            prompt: "A listener opens on 25 tasks. Two are edited (staying in the result), one is deleted, and the user reconnects after 50 minutes offline to 24 matching tasks. Using the documented rules, how many reads?",
            options: ["25 reads", "27 reads", "51 reads", "52 reads"],
            answer: 2,
            feedback: [
              "That counts only the initial load.",
              "That forgets the reconnect, which is billed as a new query.",
              "Correct: 25 + 2 + 0 for the delete + 24 for the reconnect.",
              "Deleted documents are not billed.",
            ],
            explain: "Initial result set, plus added or updated documents, plus a full re-query on reconnecting. After 50 minutes that applies whether offline persistence is on or off; after a short gap it would apply only with persistence off.",
          },
          {
            type: "single",
            prompt: "Why should a task store `assigneeId: null` rather than omit the field when unassigned?",
            options: [
              "Null fields are excluded from billing for reads",
              "Omitted fields make the document exceed its size",
              "A query can then ask for assigneeId == null",
              "Rules can only compare fields that are null",
            ],
            answer: 2,
            feedback: [
              "Reads are billed per document, whatever its fields.",
              "Omitting a field makes a document smaller, not larger.",
              "Correct: an equality filter finds a stored null, but no filter finds a missing field.",
              "Rules can compare any value; this has nothing to do with rules.",
            ],
            explain: "Make states explicit so that a query can ask for them. != would not help here: it matches neither a missing field nor null.",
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
    },
    {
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
          body: `Security Rules are the server-side half of every Firebase app. They run on Google's servers for every read and write that a client SDK makes to Firestore or Cloud Storage. Requests from the Admin SDK (in Cloud Functions or your own server) bypass them. This lesson covers the structure of the language. The next three lessons cover what to write in it.

## The shape of a rules file

\`\`\`
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
\`\`\`

- \`rules_version = '2'\` selects version 2 of the language. Without it, rules are evaluated with version 1.
- \`service cloud.firestore\` holds Firestore rules. Storage rules use \`service firebase.storage\` with \`match /b/{bucket}/o\`.
- The outer \`match /databases/{database}/documents\` is boilerplate that every Firestore rules file has.
- \`match /users/{userId}\` matches documents in \`users\`. The \`{userId}\` wildcard binds the document ID to a variable you can use in conditions.
- \`allow <methods>: if <condition>;\` grants access when the condition is true.

:::note Version note
Version 2 changed how the recursive wildcard \`{name=**}\` behaves: in version 2 it matches zero or more path segments. Collection group queries also require version 2. New rules files should always start with \`rules_version = '2';\`. See [Structuring Cloud Firestore Security Rules](https://firebase.google.com/docs/firestore/security/rules-structure) for the details.
:::

## Default deny, and "any allow wins"

Two facts govern evaluation:

1. **If no rule grants access, the request is denied.** An empty rules file locks everything.
2. **If any matching rule grants access, the request is allowed.** Rules cannot take away access that another rule grants.

The second fact catches people out. A broad rule further down the file silently overrides a careful one:

\`\`\`
match /users/{userId} {
  allow read, write: if request.auth != null && request.auth.uid == userId;
}
match /{document=**} {
  allow read: if request.auth != null;      // grants read on EVERY document
}
\`\`\`

We ran this against the emulator: with the second block present, Bob could read Alice's profile. The rules docs explicitly advise against recursive wildcards unless you really mean permissive access to propagate to all nested paths.

Note also that a \`match\` does not cascade into subcollections. \`match /boards/{boardId}\` covers board documents only, and tasks at \`boards/{boardId}/tasks/{taskId}\` need their own nested \`match\` block.

## Methods

\`read\` and \`write\` are shorthands:

| Shorthand | Granular methods | Triggered by |
|---|---|---|
| \`read\` | \`get\` | Reading one document |
| | \`list\` | Queries and collection reads |
| \`write\` | \`create\` | Writing a document that doesn't exist |
| | \`update\` | Changing an existing document |
| | \`delete\` | Deleting a document |

Use the granular methods whenever they need different conditions. Creating a task, editing it and deleting it usually have different rules.

## request and resource

- \`request.auth\`: the caller's identity, or \`null\` if signed out. \`request.auth.uid\` is the UID, and \`request.auth.token\` holds the ID token claims, including custom claims.
- \`resource.data\`: the document **as it is now**, before the write. On create there is no stored document, so \`resource\` itself is \`null\` and reading \`resource.data\` is an error.
- \`request.resource.data\`: the document **as it would be** if the write succeeded. It is the whole merged document, not just the fields sent in an update.
- \`request.time\`: the server's time for the request.

Reading a field of \`null\` is an **error**, and an error counts as a denial. That is why \`if request.auth.uid == userId\` denies signed-out users rather than crashing. We confirmed it in the emulator: the request was simply denied. Writing \`request.auth != null &&\` first still makes your intent clearer to readers.

## Functions

Repeated conditions belong in functions:

\`\`\`
function signedIn() { return request.auth != null; }
function isOwner(userId) { return signedIn() && request.auth.uid == userId; }

match /users/{userId} {
  allow read, write: if isOwner(userId);
}
\`\`\`

Rules functions contain a single \`return\` expression. They can call other functions but cannot recurse, and in version 2 they may declare a limited number of \`let\` bindings.

## Matching paths

How does a path such as \`/boards/launch/tasks/t1\` match \`/boards/{boardId}/tasks/{taskId}\`? Segment by segment: literal segments must be equal, and \`{name}\` captures exactly one segment. A recursive wildcard \`{name=**}\` captures the rest of the path. The exercise has you write that matcher, which is a good way to make the semantics stick.`,
          keyTerms: [
            {
              term: "match",
              definition: "A rules block that applies its allow statements to paths matching a pattern.",
            },
            {
              term: "Recursive wildcard",
              definition: "A {name=**} segment that matches the rest of a path; in version 2 it can match zero segments.",
            },
            {
              term: "Default deny",
              definition: "Requests that no rule allows are rejected.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Match a rules path",
            prompt: "Write `matchPath(pattern, path)`, a simplified model of how rules match paths. Both start with `/`, as in `\"/boards/{boardId}/tasks/{taskId}\"` and `\"/boards/b1/tasks/t1\"`.\n\n- A literal segment must equal the path segment.\n- `{name}` matches exactly one segment and binds it: `{ name: \"value\" }`.\n- `{name=**}` may appear only as the **last** pattern segment. It matches **zero or more** remaining segments (version 2 behaviour) and binds them joined with `/` (an empty string for zero).\n- Without a recursive wildcard, the segment counts must be equal. A match does not cascade into subcollections.\n\nReturn the bindings object for a match, or `null`.",
            starter: "function matchPath(pattern, path) {\n  // your code\n}",
            solution: "function matchPath(pattern, path) {\n  const p = pattern.split(\"/\").filter(Boolean);\n  const s = path.split(\"/\").filter(Boolean);\n  const out = {};\n  for (let i = 0; i < p.length; i++) {\n    const seg = p[i];\n    const rec = /^\\{(\\w+)=\\*\\*\\}$/.exec(seg);\n    if (rec) {\n      out[rec[1]] = s.slice(i).join(\"/\");\n      return out;\n    }\n    if (i >= s.length) return null;\n    const v = /^\\{(\\w+)\\}$/.exec(seg);\n    if (v) out[v[1]] = s[i];\n    else if (seg !== s[i]) return null;\n  }\n  return p.length === s.length ? out : null;\n}",
            tests: [
              {
                name: "binds wildcards",
                check: "JSON.stringify(matchPath('/boards/{boardId}/tasks/{taskId}', '/boards/b1/tasks/t1')) === JSON.stringify({ boardId: 'b1', taskId: 't1' })",
              },
              {
                name: "literal mismatch",
                check: "matchPath('/boards/{boardId}/tasks/{taskId}', '/boards/b1/members/u1') === null",
              },
              {
                name: "no cascade into subcollections",
                check: "matchPath('/users/{userId}', '/users/alice/notes/n1') === null",
              },
              {
                name: "recursive wildcard matches many segments",
                check: "matchPath('/{document=**}', '/users/alice/notes/n1').document === 'users/alice/notes/n1'",
              },
              {
                name: "recursive wildcard matches zero segments (v2)",
                check: "JSON.stringify(matchPath('/boards/{b}/{rest=**}', '/boards/b1')) === JSON.stringify({ b: 'b1', rest: '' })",
              },
              {
                name: "path too short",
                check: "matchPath('/boards/{boardId}/tasks/{taskId}', '/boards/b1') === null",
              },
            ],
            hints: [
              "Split both on '/' and drop the empty first element.",
              "Handle the recursive wildcard by binding the rest of the path and returning immediately.",
            ],
          },
          check: [
            {
              type: "debug",
              language: "text",
              prompt: "Users should read and write only their own profile. In testing, Bob can read Alice's profile. Click the line responsible.",
              code: "rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    match /users/{userId} {\n      allow read, write: if request.auth != null && request.auth.uid == userId;\n    }\n    match /{document=**} { allow read: if request.auth != null; }\n  }\n}",
              answerLine: 7,
              fix: "    match /{document=**} { allow read: if false; }",
              explain: "The recursive wildcard matches every document, and any matching allow wins. So any signed-in user can read every profile, whatever the careful rule above says. Remove the catch-all block, or never grant access in it. This was confirmed in the emulator.",
            },
            {
              type: "single",
              prompt: "In a create rule, what is `resource.data`?",
              options: [
                "The incoming document the client is trying to create",
                "An empty map, so field checks on it always pass",
                "Unreadable, because resource is null here",
                "The caller's user profile loaded by Firestore",
              ],
              answer: 2,
              feedback: [
                "That is request.resource.data.",
                "It isn't an empty map; reading fields from it errors and denies the request.",
                "Correct: there is no stored document, so reading resource.data errors and denies. Check request.resource.data instead.",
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
          body: `Most Firebase apps need only a handful of authorisation patterns. Each one has a cost and a failure mode worth knowing. Where the lesson says the emulator confirmed something, we ran it. Prove the rest with your own tests, which the last lesson of this module shows you how to write.

## Start with a permission table

Write down who may do what before you write any rules. This is the capstone's policy, and every board rule in this module follows it:

| Action | Admin claim | Owner | Editor | Viewer | Non-member |
|---|---|---|---|---|---|
| Read the board, its members and tasks | Yes | Yes | Yes | Yes | No |
| Create a task, or edit any task | No | Yes | Yes | No | No |
| Delete a task they created | Yes | Yes | Yes | No | No |
| Delete someone else's task | Yes | No | No | No | No |
| Rename the board | No | Yes | No | No | No |
| Invite, change or remove members | No | Yes | No | No | No |
| Change \`ownerId\` or \`taskCount\`, or delete the board | No | No | No | No | No |

The last row is work for server code only. Any signed-in user may create a board and becomes its owner. An admin who is also a member has both sets of rights.

## Pattern 1: owner-only

The document path or a field names the owner:

\`\`\`
match /users/{userId} {
  allow read, write: if request.auth != null && request.auth.uid == userId;
}

match /notes/{noteId} {
  allow read: if request.auth != null && resource.data.ownerId == request.auth.uid;
  allow create: if request.auth != null && request.resource.data.ownerId == request.auth.uid;
}
\`\`\`

Note the split between \`resource\` and \`request.resource\`. The read rule checks the stored owner. The create rule checks the owner in the **incoming** data, so nobody can create a note "owned" by someone else. The next lesson adds a check on what a profile may contain.

## Pattern 2: role from a custom claim

\`\`\`
function isAdmin() {
  return request.auth != null && request.auth.token.role == 'admin';
}
\`\`\`

This costs nothing extra, because the claim travels in the token. It also has a typo trap: \`request.auth.role\` (without \`token\`) doesn't exist, so the check always fails. We saw exactly that in the emulator.

## Pattern 3: membership documents with get() and exists()

Per-resource roles live in Firestore: \`boards/{boardId}/members/{uid}\` with a \`role\` and a copy of the \`uid\`. Rules read them with \`exists()\` and \`get()\`:

\`\`\`
match /boards/{boardId} {
  function memberPath() {
    return /databases/$(database)/documents/boards/$(boardId)/members/$(request.auth.uid);
  }
  function isMember() { return request.auth != null && exists(memberPath()); }
  function canEdit() {
    return request.auth != null && get(memberPath()).data.role in ['owner', 'editor'];
  }

  allow read: if isMember() || isAdmin();

  match /tasks/{taskId} {
    allow read: if isMember() || isAdmin();
    allow create, update: if canEdit();   // replaced in the next lesson
    allow delete: if isAdmin()
      || (canEdit() && resource.data.createdBy == request.auth.uid);
  }
}
\`\`\`

Paths inside \`get()\` and \`exists()\` are full paths, and variables must be inserted with \`$(...)\`. If you write \`boards/boardId/...\` without \`$( )\`, the rule looks up a board whose ID is literally "boardId". Members are then denied everywhere. Our emulator run confirmed it.

If the member document doesn't exist, \`get(...).data\` is an error, and the error means denial. Non-members are therefore refused without any extra check.

:::warning Cost and limits (as of December 2026)
- Each document that rules read with \`get()\` or \`exists()\` is **billed as a document read**, even when the request is then denied. Each dependent document is billed once per evaluation, even if the rules reference it several times ([Firestore pricing](https://firebase.google.com/docs/firestore/pricing)).
- Rules may make at most **10** such document access calls for a single-document request or a query, and **20** for multi-document reads, transactions and batched writes, with each operation still capped at 10 ([usage and limits](https://firebase.google.com/docs/firestore/quotas)). Exceeding either limit denies the request. Some calls are cached, for example repeated reads of one document, and cached calls don't count.

Our verification runs on the emulator could not observe billing, so these figures come from the docs.
:::

## Pattern 4: state after the write with getAfter()

Creating a board and its owner's membership document should happen in one batch, and each rule needs to see the other document. But neither exists yet. \`get()\` sees the stored state; \`getAfter()\` sees the state **as if the whole batch had committed**. These rules go inside \`match /boards/{boardId}\` from Pattern 3:

\`\`\`
function boardPath() { return /databases/$(database)/documents/boards/$(boardId); }
function isOwner() {
  return request.auth != null && get(boardPath()).data.ownerId == request.auth.uid;
}
function validBoard(data) {
  return data.keys().hasOnly(['name', 'ownerId', 'ownerName', 'taskCount'])
    && data.keys().hasAll(['name', 'ownerId', 'taskCount'])
    && data.name is string && data.name.size() > 0 && data.name.size() <= 100
    && (!('ownerName' in data)
      || (data.ownerName is string && data.ownerName.size() <= 100));
}

allow create: if request.auth != null
  && validBoard(request.resource.data)
  && request.resource.data.ownerId == request.auth.uid
  && request.resource.data.taskCount == 0
  && getAfter(memberPath()).data.role == 'owner';
allow update: if request.auth != null
  && resource.data.ownerId == request.auth.uid
  && validBoard(request.resource.data)
  && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['name', 'ownerName']);

match /members/{memberId} {
  function validMember(data, roles) {
    return data.keys().hasOnly(['uid', 'role'])
      && data.keys().hasAll(['uid', 'role'])
      && data.uid == memberId
      && data.role in roles;
  }
  allow read: if isMember() || isAdmin();
  allow create: if request.auth != null
    && memberId == request.auth.uid
    && getAfter(boardPath()).data.ownerId == request.auth.uid
    && validMember(request.resource.data, ['owner']);
  allow update: if isOwner() && memberId != request.auth.uid
    && validMember(request.resource.data, ['editor', 'viewer']);
  allow delete: if isOwner() && memberId != request.auth.uid;
}
\`\`\`

Read them against the table:

- The counter must start at 0, and \`affectedKeys()\` lets an update touch only the name fields. So not even the owner can fake \`taskCount\` or hand over \`ownerId\` ([Control access to specific fields](https://firebase.google.com/docs/firestore/security/rules-fields)).
- Nobody can store the role \`owner\` except the board's creator, on their own document, and that document can't then be changed. "Owner" therefore means the same person in \`ownerId\` and in the members collection.
- A client can never create someone else's member document. Members are keyed by UID, and an owner knows only an email address, so invitations go through a callable function (Module 5).
- There is no \`allow delete\` for boards. Server code deletes them with \`recursiveDelete\`, because a leftover subcollection would belong to whoever reused the ID.

An earlier emulator run confirmed the \`getAfter()\` step: a batch that created \`boards/bk\` with \`ownerId: "kim"\` and \`boards/bk/members/kim\` succeeded, and an editor trying to promote themselves to owner was denied. The validation around it is for your own tests to prove.

## Pattern 5: immutable fields

Updates must not let a caller rewrite who created something. This rule takes the place of the short one in Pattern 3; it doesn't sit beside it, because any matching allow wins:

\`\`\`
allow update: if canEdit()
  && request.resource.data.createdBy == resource.data.createdBy;
\`\`\`

Without the second line, any editor could set \`createdBy\` to their own UID and then delete the task under a "creator may delete" rule. That privilege escalation takes one line to prevent, and the emulator confirmed it does.

## Pattern 6: "my boards" with a collection group rule

A member can't list their boards by querying \`boards\`: \`isMember()\` depends on each board's ID, so the query can't guarantee it, and it is denied. Query the member documents instead. This is why each one stores its \`uid\`:

\`\`\`
// beside match /boards/{boardId}, not inside it
match /{path=**}/members/{memberId} {
  allow read: if request.auth != null && resource.data.uid == request.auth.uid;
}
\`\`\`

\`\`\`javascript
import { collectionGroup, query, where, getDocs } from "firebase/firestore";

const mine = await getDocs(
  query(collectionGroup(db, "members"), where("uid", "==", uid)));
const boardIds = mine.docs.map((d) => d.ref.parent.parent.id);
\`\`\`

Then read or listen to each board by ID. The rule covers every collection called \`members\`, at any depth, so keep that name for this purpose. In production the query also needs an index on \`uid\` with collection group scope. Declare it in \`firestore.indexes.json\`; the first three entries keep the automatic indexes:

\`\`\`json
{
  "indexes": [],
  "fieldOverrides": [{
    "collectionGroup": "members",
    "fieldPath": "uid",
    "indexes": [
      { "order": "ASCENDING", "queryScope": "COLLECTION" },
      { "order": "DESCENDING", "queryScope": "COLLECTION" },
      { "arrayConfig": "CONTAINS", "queryScope": "COLLECTION" },
      { "order": "ASCENDING", "queryScope": "COLLECTION_GROUP" }
    ]
  }]
}
\`\`\`

## Choosing a pattern

- Personal data: owner-only by path.
- Organisation-wide roles: custom claims.
- Per-group roles: membership documents, accepting the extra billed reads.
- Multi-document setup: \`getAfter()\` inside a batch.
- Finding a user's own documents across groups: a collection group rule on a stored UID.`,
          keyTerms: [
            {
              term: "Membership document",
              definition: "A document such as boards/{boardId}/members/{uid} whose existence and role grant access.",
            },
            {
              term: "affectedKeys()",
              definition: "The set of fields a write adds, removes or changes, found by comparing the new document with the stored one.",
            },
            {
              term: "$( ) interpolation",
              definition: "Rules syntax for inserting a variable into a path, as in /boards/$(boardId).",
            },
            {
              term: "Privilege escalation",
              definition: "A user gaining rights they shouldn't have, for example by rewriting an ownership field.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Mirror the task write rules",
            prompt: "Model the capstone's task write rules (ignoring data validation, which is next lesson). Write `canWriteTask(op, auth, membership, existing, incoming)`:\n\n- `op` is `\"create\"`, `\"update\"` or `\"delete\"`;\n- `auth` is `null` (signed out) or `{ uid, token }`, where `token.role` may be `\"admin\"`;\n- `membership` is the caller's member document `{ role }` or `null`;\n- `existing` is the stored task (`null` on create); `incoming` is the task after the write (`null` on delete).\n\n\"Can edit\" means the membership role is `\"owner\"` or `\"editor\"`. Rules:\n- **create**: can edit, and `incoming.createdBy === auth.uid`;\n- **update**: can edit, and `incoming.createdBy === existing.createdBy` (immutable);\n- **delete**: admin claim, or (can edit and `existing.createdBy === auth.uid`);\n- signed-out callers are always denied.",
            starter: "function canWriteTask(op, auth, membership, existing, incoming) {\n  // your code\n}",
            solution: "function canWriteTask(op, auth, membership, existing, incoming) {\n  if (!auth) return false;\n  const canEdit = !!membership && [\"owner\", \"editor\"].includes(membership.role);\n  const isAdmin = !!auth.token && auth.token.role === \"admin\";\n  if (op === \"create\") return canEdit && incoming.createdBy === auth.uid;\n  if (op === \"update\") return canEdit && incoming.createdBy === existing.createdBy;\n  if (op === \"delete\") return isAdmin || (canEdit && existing.createdBy === auth.uid);\n  return false;\n}",
            tests: [
              {
                name: "editor creates own task",
                check: "canWriteTask('create', { uid: 'ed', token: {} }, { role: 'editor' }, null, { createdBy: 'ed' }) === true",
              },
              {
                name: "spoofed creator denied",
                check: "canWriteTask('create', { uid: 'ed', token: {} }, { role: 'editor' }, null, { createdBy: 'olivia' }) === false",
              },
              {
                name: "viewer cannot create",
                check: "canWriteTask('create', { uid: 'vic', token: {} }, { role: 'viewer' }, null, { createdBy: 'vic' }) === false",
              },
              {
                name: "createdBy is immutable",
                check: "canWriteTask('update', { uid: 'olivia', token: {} }, { role: 'owner' }, { createdBy: 'ed' }, { createdBy: 'olivia' }) === false",
              },
              {
                name: "owner edits someone's task",
                check: "canWriteTask('update', { uid: 'olivia', token: {} }, { role: 'owner' }, { createdBy: 'ed' }, { createdBy: 'ed' }) === true",
              },
              {
                name: "owner cannot delete others' task",
                check: "canWriteTask('delete', { uid: 'olivia', token: {} }, { role: 'owner' }, { createdBy: 'ed' }, null) === false",
              },
              {
                name: "admin can delete without membership",
                check: "canWriteTask('delete', { uid: 'ada', token: { role: 'admin' } }, null, { createdBy: 'ed' }, null) === true",
              },
              {
                name: "signed out denied",
                check: "canWriteTask('create', null, { role: 'owner' }, null, { createdBy: 'x' }) === false",
              },
              {
                name: "non-member denied",
                check: "canWriteTask('update', { uid: 'm', token: {} }, null, { createdBy: 'm' }, { createdBy: 'm' }) === false",
              },
              {
                name: "editor cannot delete others' task",
                check: "canWriteTask('delete', { uid: 'ed', token: {} }, { role: 'editor' }, { createdBy: 'olivia' }, null) === false",
              },
              {
                name: "editor and owner delete their own tasks",
                check: "canWriteTask('delete', { uid: 'ed', token: {} }, { role: 'editor' }, { createdBy: 'ed' }, null) === true && canWriteTask('delete', { uid: 'olivia', token: {} }, { role: 'owner' }, { createdBy: 'olivia' }, null) === true",
              },
              {
                name: "removed member or viewer cannot delete an old task",
                check: "canWriteTask('delete', { uid: 'ed', token: {} }, null, { createdBy: 'ed' }, null) === false && canWriteTask('delete', { uid: 'ed', token: {} }, { role: 'viewer' }, { createdBy: 'ed' }, null) === false",
              },
              {
                name: "admin who isn't a member cannot create or update",
                check: "canWriteTask('create', { uid: 'ada', token: { role: 'admin' } }, null, null, { createdBy: 'ada' }) === false && canWriteTask('update', { uid: 'ada', token: { role: 'admin' } }, null, { createdBy: 'ed' }, { createdBy: 'ed' }) === false",
              },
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
            "Use getAfter() for batched setup, and keep ownership fields and server-written counters out of clients' reach.",
            "A collection group query needs its own {path=**} rule, a matching where clause and an index.",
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
          body: `Rules don't only decide *who* may write. They also decide *what* may be written. Firestore has no schema, so without validation any client can add fields, change types or store a 900 KB string in a title. Validation in rules is your schema.

## The task validator

This is the validator from the capstone. Every condition was tested against the emulator with valid and invalid writes. Its create and update rules **replace** the short \`allow create, update: if canEdit();\` line from the previous lesson. Delete that line: any matching allow wins, so leaving it in would switch the validation off. Keep the read and delete rules:

\`\`\`
match /tasks/{taskId} {              // inside match /boards/{boardId}
  function validTask(data) {
    return data.keys().hasOnly(['title', 'status', 'assigneeId', 'createdBy', 'createdAt', 'updatedAt'])
      && data.keys().hasAll(['title', 'status', 'createdBy', 'createdAt', 'updatedAt'])
      && data.title is string
      && data.title.size() > 0 && data.title.size() <= 200
      && data.status in ['todo', 'doing', 'done']
      && (!('assigneeId' in data) || data.assigneeId is string)
      && data.updatedAt == request.time;
  }

  allow create: if canEdit()
    && validTask(request.resource.data)
    && request.resource.data.createdBy == request.auth.uid
    && request.resource.data.createdAt == request.time;

  allow update: if canEdit()
    && validTask(request.resource.data)
    && request.resource.data.createdBy == resource.data.createdBy
    && request.resource.data.createdAt == resource.data.createdAt;
}
\`\`\`

What each part does:

- **\`keys().hasOnly([...])\`**: no fields beyond the allowed list. This blocks a client from sneaking in \`isAdmin: true\` or \`priority: 1\`.
- **\`keys().hasAll([...])\`**: the required fields are present. Optional fields (\`assigneeId\`) appear only in \`hasOnly\`. This validator expects an unassigned task to leave the field out. If your app stores \`null\` instead, so that it can query for unassigned tasks, add \`|| data.assigneeId == null\` to that condition and a test for it.
- **\`is string\`**, **\`size()\`**: type and length checks. A number in \`title\` fails, and so does an empty or 201-character title.
- **\`in [...]\`**: an enumeration for \`status\`.
- **\`== request.time\`**: the client must send \`serverTimestamp()\`. A timestamp the client made up fails.

The validator doesn't check that \`assigneeId\` names a member of the board, so the client should cope with an assignee it can't find.

:::warning Misconception: "hasAll is enough"
\`hasAll\` only checks that required keys are *present*. It says nothing about extra keys. Swap \`hasOnly\` for \`hasAll\` and a write with \`isAdmin: true\` sails through; the emulator confirmed it. You almost always need both.
:::

\`request.resource.data\` on an update is the **merged** document, so \`validTask\` checks the complete result, not only the fields being sent. That is why an update that forgets to send a fresh \`updatedAt\` fails: the merged document still carries the old timestamp, which is no longer equal to \`request.time\`.

## Every collection needs a validator

An owner check alone lets people store anything in their own documents. The previous lesson's rules validate boards and members. Profiles need the same care, so the capstone's \`users\` rule replaces the short version you saw first:

\`\`\`
match /users/{userId} {
  function isSelf() { return request.auth != null && request.auth.uid == userId; }
  function validUser(data) {
    return data.keys().hasOnly(['displayName'])
      && data.displayName is string
      && data.displayName.size() > 0 && data.displayName.size() <= 100;
  }
  allow read, delete: if isSelf();
  allow create, update: if isSelf() && validUser(request.resource.data);
}
\`\`\`

If \`displayName\` is missing, reading it is an error, so the write is denied.

## Rules are not filters

Rules check whether a query *could* return a document the caller may not read. They do not trim the results. Firebase's docs put it bluntly: rules are not filters, and queries are all or nothing ([Securely query data](https://firebase.google.com/docs/firestore/security/rules-query)).

With the owner-only \`notes\` rule from the previous lesson:

\`\`\`javascript
// Denied: the query could return other people's notes, even if all of them are Alice's
await getDocs(collection(db, "notes"));

// Allowed: the query's own constraint guarantees the rule holds for every result
await getDocs(query(collection(db, "notes"), where("ownerId", "==", uid)));
\`\`\`

Rules evaluate the query's constraints against its potential result set, not the actual data. The fix is always in the client: add the \`where\` clause that matches the rule. Our emulator tests confirmed both outcomes.

The membership pattern avoids this problem for tasks. The rule depends on the path (\`boards/$(boardId)/members/...\`), not on a field of each task, so a member can list the whole \`tasks\` subcollection.

## Validating in two places

Validate in the client too, for good error messages. Validate in rules (or in a function) for security. Client-side checks can be bypassed; rules cannot. Keep the two in step by writing the allowed fields, enumerations and limits in one shared module for your client code, and mirroring them in the rules.

## Limits worth knowing

Rules have their own limits, such as the cap on document access calls and limits on expression complexity. Keep validators simple and readable. If a rule turns into a program, move that logic into a callable Cloud Function and deny direct client writes to that collection.`,
          keyTerms: [
            {
              term: "keys().hasOnly",
              definition: "Rules check that a map contains no keys outside a given list.",
            },
            {
              term: "keys().hasAll",
              definition: "Rules check that a map contains every key in a given list.",
            },
            {
              term: "request.time",
              definition: "The server time of the request; equals a serverTimestamp() value on write.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Mirror the task validator",
            prompt: "Model the lesson's `validTask` rule. Write `validTask(data, requestTime)`, where `data` is the **merged** task after the write and `requestTime` stands in for `request.time` (a `serverTimestamp()` resolves to it).\n\nReturn `true` only if:\n- the keys are a subset of `title, status, assigneeId, createdBy, createdAt, updatedAt` (hasOnly);\n- `title, status, createdBy, createdAt, updatedAt` are all present (hasAll);\n- `title` is a string of length 1 to 200;\n- `status` is `\"todo\"`, `\"doing\"` or `\"done\"`;\n- `assigneeId`, if present, is a string;\n- `updatedAt === requestTime`.",
            starter: "function validTask(data, requestTime) {\n  // your code\n}",
            solution: "function validTask(data, requestTime) {\n  const allowed = [\"title\", \"status\", \"assigneeId\", \"createdBy\", \"createdAt\", \"updatedAt\"];\n  const required = [\"title\", \"status\", \"createdBy\", \"createdAt\", \"updatedAt\"];\n  const keys = Object.keys(data);\n  if (!keys.every((k) => allowed.includes(k))) return false;\n  if (!required.every((k) => keys.includes(k))) return false;\n  if (typeof data.title !== \"string\" || data.title.length < 1 || data.title.length > 200) return false;\n  if (![\"todo\", \"doing\", \"done\"].includes(data.status)) return false;\n  if (\"assigneeId\" in data && typeof data.assigneeId !== \"string\") return false;\n  return data.updatedAt === requestTime;\n}",
            tests: [
              {
                name: "valid task",
                check: "validTask({ title: 'Ship it', status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === true",
              },
              {
                name: "extra key rejected",
                check: "validTask({ title: 'Ship it', status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 9, isAdmin: true }, 9) === false",
              },
              {
                name: "missing status rejected",
                check: "validTask({ title: 'Ship it', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false",
              },
              {
                name: "title type and length",
                check: "validTask({ title: 42, status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false && validTask({ title: '', status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false && validTask({ title: 'x'.repeat(201), status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false",
              },
              {
                name: "200 characters allowed",
                check: "validTask({ title: 'x'.repeat(200), status: 'done', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === true",
              },
              {
                name: "bad status",
                check: "validTask({ title: 'a', status: 'blocked', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false",
              },
              {
                name: "optional assigneeId must be a string",
                check: "validTask({ title: 'a', status: 'todo', assigneeId: 'vic', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === true && validTask({ title: 'a', status: 'todo', assigneeId: 7, createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false",
              },
              {
                name: "stale or client timestamp",
                check: "validTask({ title: 'a', status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 8 }, 9) === false",
              },
              {
                name: "missing createdBy or createdAt rejected",
                check: "validTask({ title: 'a', status: 'todo', createdAt: 5, updatedAt: 9 }, 9) === false && validTask({ title: 'a', status: 'todo', createdBy: 'ed', updatedAt: 9 }, 9) === false",
              },
              {
                name: "missing title or updatedAt rejected",
                check: "validTask({ status: 'todo', createdBy: 'ed', createdAt: 5, updatedAt: 9 }, 9) === false && validTask({ title: 'a', status: 'todo', createdBy: 'ed', createdAt: 5 }, undefined) === false",
              },
            ],
            hints: [
              "Object.keys gives you the keys to check against both lists.",
              "Use the in operator for the optional field.",
            ],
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
          body: `Rules are code, and untested rules are where Firebase breaches come from. The \`@firebase/rules-unit-testing\` library runs your rules in the Firestore and Storage emulators, lets you act as any user, and asserts whether each request succeeds or fails.

## Setting up a test environment

\`\`\`javascript
import { readFileSync } from "node:fs";
import { initializeTestEnvironment, assertSucceeds, assertFails }
  from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

const testEnv = await initializeTestEnvironment({
  projectId: "demo-tasks-rules",
  firestore: {
    rules: readFileSync("firestore.rules", "utf8"),
    host: "127.0.0.1",
    port: 8080,
  },
});
\`\`\`

The library gives you contexts, each with its own Firestore client:

- \`testEnv.authenticatedContext("ed")\`: requests as user \`ed\`. A second argument adds token claims, for example \`authenticatedContext("ada", { role: "admin" })\`.
- \`testEnv.unauthenticatedContext()\`: requests as a signed-out visitor.
- \`testEnv.withSecurityRulesDisabled(async (ctx) => { ... })\`: seeds data, bypassing rules.

## Arrange, act, assert

\`\`\`javascript
await testEnv.clearFirestore();
await testEnv.withSecurityRulesDisabled(async (ctx) => {
  const db = ctx.firestore();
  await setDoc(doc(db, "boards/b1"), { name: "Launch", ownerId: "olivia", taskCount: 0 });
  await setDoc(doc(db, "boards/b1/members/ed"), { uid: "ed", role: "editor" });
  await setDoc(doc(db, "boards/b1/members/vic"), { uid: "vic", role: "viewer" });
});

const task = (uid) => ({ title: "Ship it", status: "todo", createdBy: uid,
  createdAt: serverTimestamp(), updatedAt: serverTimestamp() });

const ed = testEnv.authenticatedContext("ed").firestore();
const vic = testEnv.authenticatedContext("vic").firestore();

await assertSucceeds(setDoc(doc(ed, "boards/b1/tasks/t2"), task("ed")));
await assertFails(setDoc(doc(vic, "boards/b1/tasks/t3"), task("vic")));
await assertFails(setDoc(doc(ed, "boards/b1/tasks/t4"), { ...task("ed"), isAdmin: true }));

await testEnv.cleanup();
\`\`\`

\`assertSucceeds\` resolves if the operation succeeds. \`assertFails\` resolves only if it is rejected with a permission error.

## What to test

For each rule, test the **allowed** case and the main **denied** cases. Allowed-only test suites are the most dangerous kind: a rule of \`allow write: if true\` passes all of them.

A useful checklist per collection:

1. The owner or role holder succeeds.
2. A different signed-in user is denied.
3. A signed-out visitor is denied.
4. Each validation condition rejects one bad write (extra key, missing key, wrong type, too long, bad enum value, client-made timestamp).
5. Immutable fields can't change on update.
6. Fields that only the server may write, such as \`taskCount\`, can't be set or changed by a client, not even the owner.
7. Queries with and without the required \`where\` clause behave as expected.

The capstone asks for at least 20 cases that follow this list. When you change a rule, run the suite. When you fix a bug, add a test that reproduces it first.

## Running it

Run the tests inside \`emulators:exec\`, so CI starts and stops the emulators for you:

\`\`\`bash
npx firebase emulators:exec --only firestore,storage --project demo-tasks-rules "node --test"
\`\`\`

Use a \`demo-\` project ID so the tests can never reach a real project. If you run several suites side by side, give each its own project ID, because \`clearFirestore()\` clears everything for that project.

:::tip Reading failures
When a request is denied, the emulator logs which rule line was evaluated and why, for example "evaluation error at L46:26 for 'create'". Line numbers refer to your rules file. An "evaluation error" usually means a \`null\` was dereferenced, such as \`resource.data\` on a create or \`get()\` on a document that doesn't exist.
:::

## Testing Storage rules

The same library covers Cloud Storage: pass a \`storage\` block to \`initializeTestEnvironment\` and call \`.storage()\` on a context. Module 5 uses it to test upload size and content-type limits.`,
          keyTerms: [
            {
              term: "authenticatedContext",
              definition: "A test context that makes requests as a given UID, optionally with token claims.",
            },
            {
              term: "withSecurityRulesDisabled",
              definition: "A test helper for seeding data without rules.",
            },
            {
              term: "assertFails",
              definition: "Resolves only if the operation is rejected by rules.",
            },
          ],
          exercise: {
            type: "order",
            title: "Structure a rules test run",
            prompt: "Put the steps of a rules test file in the order they should run.",
            items: [
              "Call initializeTestEnvironment with a demo- project ID and the rules file",
              "Clear Firestore, so that seeding starts from an empty database",
              "Seed boards and memberships with withSecurityRulesDisabled",
              "Act as the seeded users: assertSucceeds for allowed writes, assertFails for denied ones",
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
                "A task created through the Admin SDK succeeds",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Yes: the allowed path.",
                "Yes: the role check.",
                "Yes: the hasOnly validation.",
                "No: that's tooling, not a rule behaviour.",
                "No: the Admin SDK bypasses Security Rules, so this passes whatever the rule says.",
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
            prompt: "As of December 2026, what happens if a single-document request's rules make 11 uncached `get()`/`exists()` calls, each to a different document?",
            options: [
              "The 11th call is skipped and evaluation continues",
              "The request is denied with a permission error",
              "It succeeds, but the extra call is billed double",
              "It succeeds, because the limit applies to queries only",
            ],
            answer: 1,
            feedback: [
              "Calls aren't skipped; exceeding the limit fails the evaluation.",
              "Correct: the documented limit is 10 for single-document requests and queries, and exceeding it denies. Only cached calls are left out of the count.",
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
            prompt: "Order these steps, first to last, for adding a new collection to an app.",
            items: [
              "Decide who may get, list, create, update and delete",
              "Write the rules with validation for each method",
              "Run emulator tests of those rules for allowed and denied cases",
              "Build the client code that reads and writes the collection",
            ],
            explain: "Rules first, tested, then the UI. Building the UI first tempts you to write rules that permit whatever the UI happens to do.",
          },
        ],
      },
    },
    {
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
          body: `Some logic must not run in the browser: keeping counters honest, granting roles, calling a payment provider, sending email. **Cloud Functions for Firebase** runs your Node.js code on Google's servers in response to events or requests. Functions use the **Admin SDK**, which bypasses Security Rules, so they can do things clients can't, and so they must check permissions themselves.

:::warning Billing (as of December 2026)
Deploying Cloud Functions requires the **Blaze** (pay-as-you-go) plan, which includes a no-cost usage quota before charges begin ([Firebase pricing plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans)). Everything in this course, including the capstone, runs free in the **Functions emulator**, with no billing account and no deploy. Deploying is an optional stretch goal.
:::

## Three kinds of function

The examples use the second-generation API (\`firebase-functions/v2/...\`). We ran all three in the Functions emulator with \`firebase-functions\` 7.4.1 and \`firebase-admin\` 14.7.0, the current npm releases as of December 2026.

**1. Event triggers** run when something happens, such as a Firestore document being created:

\`\`\`javascript
import { onDocumentCreated, onDocumentDeleted } from "firebase-functions/v2/firestore";
import { initializeApp } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

initializeApp();
const db = getFirestore();

const TASK = "boards/{boardId}/tasks/{taskId}";

async function countOnce(event, change) {
  const marker = db.doc(\`processedEvents/\${event.id}\`);
  const board = db.doc(\`boards/\${event.params.boardId}\`);
  await db.runTransaction(async (tx) => {
    const seen = await tx.get(marker);
    const boardSnap = await tx.get(board);
    if (seen.exists) return;                       // a retried delivery: already counted
    tx.set(marker, { at: FieldValue.serverTimestamp() });
    if (boardSnap.exists) tx.update(board, { taskCount: FieldValue.increment(change) });
  });
}

export const onTaskCreated = onDocumentCreated(TASK, (event) => countOnce(event, 1));
export const onTaskDeleted = onDocumentDeleted(TASK, (event) => countOnce(event, -1));
\`\`\`

The delete trigger matters as much as the create trigger. Without it, the first deleted task leaves the count too high for good. The \`boardSnap.exists\` check covers a board that is being deleted along with its tasks.

Other Firestore triggers are \`onDocumentUpdated\` and \`onDocumentWritten\`.

**2. Callable functions** (\`onCall\`) are called from your app with \`httpsCallable\`. The SDK sends the user's ID token, and the function receives the verified identity as \`request.auth\` (see the \`setRole\` function in Module 2).

\`\`\`javascript
import { getFunctions, httpsCallable } from "firebase/functions";
const setRole = httpsCallable(getFunctions(), "setRole");
const result = await setRole({ uid: "user-123", role: "member" });
\`\`\`

**3. HTTP functions** (\`onRequest\`) are plain HTTP endpoints for webhooks and other non-Firebase callers. You handle authentication yourself, for example with a shared secret (next lesson) or by verifying an ID token.

## Triggers are delivered at least once

Firebase documents two properties of event delivery ([Cloud Firestore triggers](https://firebase.google.com/docs/functions/firestore-events)):

- Events are delivered **at least once**: a single event may cause more than one invocation.
- **Ordering is not guaranteed**: rapid changes can trigger invocations in an unexpected order.

So every trigger must be **idempotent**: running it twice must have the same effect as running it once. A naive \`increment(1)\` would double-count on a retry. The function above records each \`event.id\` in a marker document inside the same transaction as the increment. A retry finds the marker and does nothing. In our emulator run of the create trigger, three task creations produced a \`taskCount\` of exactly 3. Increments and decrements can also arrive in any order and still reach the right total.

:::warning Misconception: "Writing back to the triggering document is harmless"
A function that updates the document that triggered it, such as an \`onDocumentWritten\` handler that sets \`updatedAt\`, triggers itself again, and possibly forever. The docs warn about this infinite loop. Exit early when nothing needs to change, or write to a different document as the counter above does.
:::

## The Admin SDK bypasses rules

Inside functions, \`getFirestore()\` from \`firebase-admin\` has full access. That is the point, and also the risk:

- Validate \`request.data\` in callables as carefully as rules validate client writes.
- Check \`request.auth\` and the claims you need before acting.
- Never let a callable write a client-supplied path without checking it, as in \`db.doc(request.data.path).set(...)\`.

## Worked example: inviting a member

A board owner knows a colleague's email address, not their UID, and the rules stop clients creating other people's member documents. A callable bridges the gap:

\`\`\`javascript
import { onCall, HttpsError } from "firebase-functions/v2/https";
import { getAuth } from "firebase-admin/auth";

export const inviteMember = onCall(async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Sign in first.");
  const { boardId, email, role } = request.data ?? {};
  if (typeof boardId !== "string" || !/^[\\w-]+$/.test(boardId)
    || typeof email !== "string" || !["editor", "viewer"].includes(role)) {
    throw new HttpsError("invalid-argument", "Check the board, email and role.");
  }
  const board = await db.doc(\`boards/\${boardId}\`).get();
  if (!board.exists || board.data().ownerId !== request.auth.uid) {
    throw new HttpsError("permission-denied", "Only the owner can invite.");
  }
  const user = await getAuth().getUserByEmail(email).catch((err) => {
    if (err.code === "auth/user-not-found") return null;
    throw err;
  });
  if (user && user.uid !== request.auth.uid) {
    await board.ref.collection("members").doc(user.uid).set({ uid: user.uid, role });
  }
  return { message: "If that address has an account, it now has access." };
});
\`\`\`

It repeats the checks the rules would make: the caller owns the board, the role is on the list, and the owner's own document is never touched. The reply is the same whether or not the account exists. The owner can still find out by looking for a new member in the list, so for a public app, store a pending invitation that the other person accepts. Before you rely on email addresses in production, also check \`user.emailVerified\`, or someone could register an address they don't own and receive its invitations.

## Callable errors

Throw \`HttpsError\` with a standard code. The client receives it as \`functions/<code>\`:

| Situation | Code |
|---|---|
| No signed-in user | \`unauthenticated\` |
| Signed in, but not allowed | \`permission-denied\` |
| Bad input | \`invalid-argument\` |
| A precondition isn't met | \`failed-precondition\` |

In the emulator, a non-admin calling \`setRole\` received \`functions/permission-denied\`. Any other thrown error reaches the client as a generic \`internal\` error, which avoids leaking stack traces.

## App Check for callables

Callable functions can require App Check tokens. Our emulator logs show the callable's verification step recording \`app: MISSING\` alongside \`auth: VALID\`, because App Check was not configured or enforced locally. In production, enable enforcement only after monitoring, as described in Module 2.`,
          keyTerms: [
            {
              term: "Event trigger",
              definition: "A function that runs in response to an event such as a Firestore document being created.",
            },
            {
              term: "At-least-once delivery",
              definition: "A guarantee that an event is delivered, possibly more than once.",
            },
            {
              term: "HttpsError",
              definition: "The error class callable functions throw to send a standard error code to the client.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "An idempotent counter",
            prompt: "Model the `onTaskCreated` trigger as a pure function. Write `applyTaskCreated(state, event)`:\n\n- `state` is `{ processed: [eventIds...], taskCount: { [boardId]: number } }`;\n- `event` is `{ id, boardId }`;\n- return a **new** state object, without mutating the input. If `event.id` is already in `processed`, return a state equal to the input (a retried delivery). Otherwise add the ID to `processed` and increment `taskCount[boardId]` (starting from 0 if missing).\n\nThis mirrors the marker-document pattern: the check, the marker and the increment happen together, so a retry changes nothing.",
            starter: "function applyTaskCreated(state, event) {\n  // your code\n}",
            solution: "function applyTaskCreated(state, event) {\n  if (state.processed.includes(event.id)) return { processed: [...state.processed], taskCount: { ...state.taskCount } };\n  return {\n    processed: [...state.processed, event.id],\n    taskCount: { ...state.taskCount, [event.boardId]: (state.taskCount[event.boardId] || 0) + 1 },\n  };\n}",
            tests: [
              {
                name: "first delivery counts",
                check: "applyTaskCreated({ processed: [], taskCount: {} }, { id: 'e1', boardId: 'b1' }).taskCount.b1 === 1",
              },
              {
                name: "retried delivery doesn't double count",
                check: "(() => { const s1 = applyTaskCreated({ processed: [], taskCount: {} }, { id: 'e1', boardId: 'b1' }); const s2 = applyTaskCreated(s1, { id: 'e1', boardId: 'b1' }); return s2.taskCount.b1 === 1; })()",
              },
              {
                name: "different events count separately",
                check: "(() => { let s = { processed: [], taskCount: {} }; for (const id of ['e1', 'e2', 'e3']) s = applyTaskCreated(s, { id, boardId: 'b1' }); return s.taskCount.b1 === 3; })()",
              },
              {
                name: "out-of-order and other boards",
                check: "(() => { let s = { processed: [], taskCount: { b2: 4 } }; s = applyTaskCreated(s, { id: 'e9', boardId: 'b2' }); s = applyTaskCreated(s, { id: 'e1', boardId: 'b1' }); s = applyTaskCreated(s, { id: 'e9', boardId: 'b2' }); return s.taskCount.b2 === 5 && s.taskCount.b1 === 1; })()",
              },
              {
                name: "does not mutate input",
                check: "(() => { const s = { processed: [], taskCount: {} }; applyTaskCreated(s, { id: 'e1', boardId: 'b1' }); return s.processed.length === 0 && Object.keys(s.taskCount).length === 0; })()",
              },
            ],
            hints: [
              "Use spread syntax to copy arrays and objects.",
              "Return early for an already-processed event ID.",
            ],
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
            "A counter needs a trigger for deletes as well as creates.",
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
          body: `Functions often need configuration (a feature flag, a limit) and secrets (an API key for an email or payment provider). Neither belongs in source code. Firebase gives you **parameters** for configuration and **secret parameters** backed by Google Cloud Secret Manager.

## Parameterised configuration

\`\`\`javascript
import { defineInt, defineString } from "firebase-functions/params";

const maxTitleLength = defineInt("MAX_TITLE_LENGTH", { default: 200 });
const welcome = defineString("WELCOME_MESSAGE");
\`\`\`

At deploy time, the CLI reads values from \`.env\` files in the \`functions/\` directory, such as \`.env\` or \`.env.<projectId>\`. If a value is missing, it prompts you and saves the answer to \`.env.<projectId>\`. A deploy is blocked until every parameter has a valid value. Read a value inside a handler with \`.value()\`. To use a parameter in a runtime option such as \`minInstances\`, pass the parameter object itself ([Configure your environment](https://firebase.google.com/docs/functions/config-env)).

\`.env\` files are fine for non-secret settings and can be committed. Per-project files (\`.env.acme-tasks-staging\`, \`.env.acme-tasks-prod\`) give each environment its own values.

## Secrets

\`\`\`javascript
import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";

const webhookToken = defineSecret("WEBHOOK_TOKEN");

export const webhook = onRequest({ secrets: [webhookToken] }, (req, res) => {
  if (req.get("x-webhook-token") !== webhookToken.value()) {
    res.status(401).send("unauthorised");
    return;
  }
  res.json({ ok: true });
});
\`\`\`

Three details matter:

1. **Bind** the secret to each function that needs it with the \`secrets\` option. Unbound functions can't read it.
2. Call \`.value()\` **only at runtime**, inside the handler. Secret values aren't available while the function is being configured or deployed.
3. Set or rotate the value with the CLI, not in code: \`firebase functions:secrets:set WEBHOOK_TOKEN\`. Redeploy the functions that use it afterwards to pick up the new version.

:::warning Billing (as of December 2026)
Secret Manager is a paid Google Cloud service with a free tier. Function instances read their bound secrets on each cold start, so heavy instance churn can add access charges ([Configure your environment](https://firebase.google.com/docs/functions/config-env)). Like deploys, this applies only in a real project; the emulator needs no billing.
:::

## Secrets in the emulator

By default, the Functions emulator tries to read your real secrets using application default credentials. With a \`demo-\` project there are no real secrets, so provide local overrides in \`functions/.secret.local\`:

\`\`\`bash
# functions/.secret.local  (git-ignored, local only)
WEBHOOK_TOKEN=dev-only-change-me
\`\`\`

In our emulator run, the webhook answered \`401\` to a wrong token and \`200\` to the local one, and \`MAX_TITLE_LENGTH\` was read from \`functions/.env\`.

## Where everything belongs

| Item | Where |
|---|---|
| Web config (\`apiKey\`, \`projectId\`) | Client code; not secret |
| Feature flags, limits, region choices | \`defineString\`/\`defineInt\` with \`.env.<projectId>\` |
| Third-party API keys, webhook tokens | \`defineSecret\` (Secret Manager) |
| Local stand-ins for secrets | \`functions/.secret.local\`, git-ignored |
| Service account keys | Avoid entirely inside Functions; if a script truly needs one, keep it outside the repo |

Add \`.secret.local\` and any service-account JSON files to \`.gitignore\` on day one. If a secret is ever committed, treat it as leaked: rotate it at the provider first, then clean up the history. The general practice is covered in [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals).

:::warning Misconception: "Environment variables are secret"
Values in \`.env\` are plain configuration: they end up in your deployment and often in your repository. Anything that grants access to another system is a secret and belongs in Secret Manager through \`defineSecret\`.
:::`,
          keyTerms: [
            {
              term: "defineSecret",
              definition: "Declares a secret parameter whose value comes from Cloud Secret Manager.",
            },
            {
              term: ".secret.local",
              definition: "A git-ignored file of local secret overrides for the Functions emulator.",
            },
            {
              term: "Secret binding",
              definition: "Listing a secret in a function's secrets option so that function can read it.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Where does it belong?",
            prompt: "Sort each value into where it belongs in a Firebase project.",
            categories: [
              "Client code (public)",
              ".env / defineString or defineInt",
              "defineSecret (Secret Manager)",
            ],
            items: [
              {
                text: "The Firebase web config's projectId",
                category: "Client code (public)",
              },
              {
                text: "MAX_TITLE_LENGTH = 200",
                category: ".env / defineString or defineInt",
              },
              {
                text: "The region your functions deploy to",
                category: ".env / defineString or defineInt",
              },
              {
                text: "An email provider's API key",
                category: "defineSecret (Secret Manager)",
              },
              {
                text: "A payment webhook signing token",
                category: "defineSecret (Secret Manager)",
              },
              {
                text: "The App Check reCAPTCHA site key",
                category: "Client code (public)",
              },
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
          body: `Cloud Storage for Firebase stores files: avatars, attachments and exports. Clients upload and download directly with the SDK, and **Storage Security Rules** guard every request, just as Firestore rules do.

:::warning Plan requirement (as of December 2026)
Firebase's storage FAQ states that provisioning a new default Cloud Storage bucket requires the **Blaze** plan, and that since **3 February 2026** the Blaze requirement also applies to using Cloud Storage for Firebase, including keeping access to existing \`PROJECT_ID.appspot.com\` default buckets. Projects that stay on Spark lose read and write access to those buckets, although the data is not deleted. Blaze still includes a no-cost usage quota. New default buckets are named \`PROJECT_ID.firebasestorage.app\` ([storage changes FAQ](https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024)). The Storage **emulator** needs none of this, so you can practise locally for free. In the capstone, Storage is a stretch goal.
:::

## Uploading from the client

\`\`\`javascript
import { getStorage, connectStorageEmulator, ref, uploadBytes, getDownloadURL }
  from "firebase/storage";

const storage = getStorage(app);
connectStorageEmulator(storage, "127.0.0.1", 9199);   // local only

const fileRef = ref(storage, \`users/\${uid}/avatar/\${file.name}\`);
await uploadBytes(fileRef, file, { contentType: file.type });
const url = await getDownloadURL(fileRef);
\`\`\`

Put the owner's UID in the path. Rules can then compare it to \`request.auth.uid\`, just as \`users/{userId}\` works in Firestore.

## Storage rules

\`\`\`
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{userId}/avatar/{fileName} {
      allow read: if request.auth != null;
      allow create, update: if request.auth != null
        && request.auth.uid == userId
        && request.resource.size < 2 * 1024 * 1024
        && request.resource.contentType in ['image/png', 'image/jpeg', 'image/webp'];
      allow delete: if request.auth != null && request.auth.uid == userId;
    }
  }
}
\`\`\`

- \`request.resource\` describes the **incoming** file: its \`size\` in bytes, its \`contentType\` and its metadata.
- \`resource\` describes the file **already stored**.
- \`create, update\` and \`delete\` are separate on purpose. A delete has no incoming file, so \`request.resource\` is null.

:::warning Misconception: "allow write covers delete"
If you write a single \`allow write\` rule that checks \`request.resource.size\`, deletes hit a null value, error, and are denied. Your users can upload avatars but never remove them. We reproduced this in the emulator, which logged a "Null value error". Split the methods as above.
:::

## Why check the content type

Without the \`contentType\` check, a user could upload \`avatar.html\` containing a script. If your app ever serves user uploads from a domain that shares cookies or origin with your app, that becomes a stored cross-site scripting risk (see [Cybersecurity Fundamentals](#/course/cybersecurity-fundamentals)). In the emulator, a rule without the check accepted a \`text/html\` upload, and a rule that required an image type denied it.

List the exact types you accept. A pattern such as \`image/.*\` looks tidy, but it also lets in \`image/svg+xml\`, and an SVG file can contain script that runs when someone opens it directly. PNG, JPEG and WebP files are plain pixels, which is all an avatar needs. Remember that the content type is declared by the client, so it limits honest mistakes and simple abuse. For untrusted files that need real inspection, process them server-side.

## Tested behaviour

We tested these rules with \`@firebase/rules-unit-testing\` and the Storage emulator, using an earlier \`image/.*\` check in place of the list of types. They:

- allowed the owner to upload a PNG;
- denied another user uploading to the owner's path;
- denied a \`text/html\` upload;
- denied a file over 2 MiB;
- allowed any signed-in user to read;
- allowed the owner to delete.

When you test your own copy, add an SVG upload (denied) and another user deleting the file (denied).

## Size, cost and privacy

Files are billed for storage and download bandwidth. Set size limits in rules, resize images (for example in a Cloud Function) instead of serving originals, and delete files when their owner deletes their account. For private files, prefer downloading with \`getBytes()\` or \`getBlob()\`: the Storage docs note that these allow finer-grained access control through Security Rules. A URL from \`getDownloadURL()\` is a link you hand out, so treat it as sensitive and keep it out of public logs and analytics.`,
          keyTerms: [
            {
              term: "Bucket",
              definition: "A Cloud Storage container for files; Firebase projects have a default bucket.",
            },
            {
              term: "request.resource.size",
              definition: "In Storage rules, the size in bytes of the file being uploaded.",
            },
            {
              term: "contentType",
              definition: "The MIME type the client declares for an uploaded file.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Mirror the avatar Storage rules",
            prompt: "Model the lesson's Storage rules. Write `canStorage(op, auth, path, file)`:\n\n- `op` is `\"read\"`, `\"create\"`, `\"update\"` or `\"delete\"`;\n- `auth` is `null` or `{ uid }`;\n- `path` is like `\"users/alice/avatar/me.png\"`; only paths of exactly the form `users/{userId}/avatar/{fileName}` are covered, and everything else is denied;\n- `file` is the incoming file `{ size, contentType }` for create and update, and `null` otherwise.\n\nRules: signed-in users may read. The owner (`auth.uid === userId`) may create or update if `size < 2 * 1024 * 1024` and `contentType` is exactly `\"image/png\"`, `\"image/jpeg\"` or `\"image/webp\"`. Only the owner may delete.",
            starter: "function canStorage(op, auth, path, file) {\n  // your code\n}",
            solution: "function canStorage(op, auth, path, file) {\n  const parts = path.split(\"/\");\n  if (parts.length !== 4 || parts[0] !== \"users\" || parts[2] !== \"avatar\" || !parts[1] || !parts[3]) return false;\n  if (!auth) return false;\n  const owner = auth.uid === parts[1];\n  if (op === \"read\") return true;\n  if (op === \"delete\") return owner;\n  if (op === \"create\" || op === \"update\") {\n    return owner && !!file && file.size < 2 * 1024 * 1024 && [\"image/png\", \"image/jpeg\", \"image/webp\"].includes(file.contentType);\n  }\n  return false;\n}",
            tests: [
              {
                name: "owner uploads a small PNG",
                check: "canStorage('create', { uid: 'alice' }, 'users/alice/avatar/me.png', { size: 1000, contentType: 'image/png' }) === true",
              },
              {
                name: "other user denied",
                check: "canStorage('create', { uid: 'bob' }, 'users/alice/avatar/x.png', { size: 10, contentType: 'image/png' }) === false",
              },
              {
                name: "HTML denied",
                check: "canStorage('create', { uid: 'alice' }, 'users/alice/avatar/a.html', { size: 10, contentType: 'text/html' }) === false",
              },
              {
                name: "2 MiB limit is exclusive",
                check: "canStorage('update', { uid: 'alice' }, 'users/alice/avatar/a.png', { size: 2097152, contentType: 'image/png' }) === false && canStorage('update', { uid: 'alice' }, 'users/alice/avatar/a.png', { size: 2097151, contentType: 'image/png' }) === true",
              },
              {
                name: "owner can delete with no incoming file",
                check: "canStorage('delete', { uid: 'alice' }, 'users/alice/avatar/me.png', null) === true",
              },
              {
                name: "signed-in read, signed-out denied",
                check: "canStorage('read', { uid: 'bob' }, 'users/alice/avatar/me.png', null) === true && canStorage('read', null, 'users/alice/avatar/me.png', null) === false",
              },
              {
                name: "uncovered path denied",
                check: "canStorage('read', { uid: 'alice' }, 'users/alice/docs/cv.pdf', null) === false",
              },
              {
                name: "other user and signed-out visitor cannot delete",
                check: "canStorage('delete', { uid: 'bob' }, 'users/alice/avatar/me.png', null) === false && canStorage('delete', null, 'users/alice/avatar/me.png', null) === false",
              },
              {
                name: "JPEG and WebP allowed",
                check: "canStorage('create', { uid: 'alice' }, 'users/alice/avatar/a.jpg', { size: 10, contentType: 'image/jpeg' }) === true && canStorage('create', { uid: 'alice' }, 'users/alice/avatar/a.webp', { size: 10, contentType: 'image/webp' }) === true",
              },
              {
                name: "SVG and made-up types denied",
                check: "canStorage('create', { uid: 'alice' }, 'users/alice/avatar/a.svg', { size: 10, contentType: 'image/svg+xml' }) === false && canStorage('create', { uid: 'alice' }, 'users/alice/avatar/a.png', { size: 10, contentType: 'text/image' }) === false",
              },
              {
                name: "path must have exactly the right shape",
                check: "canStorage('read', { uid: 'alice' }, 'users/alice/avatar/a/b.png', null) === false && canStorage('read', { uid: 'alice' }, 'x/alice/avatar/a.png', null) === false",
              },
            ],
            hints: [
              "Split the path and check its shape before anything else.",
              "Treat delete separately from create and update, because there is no incoming file.",
            ],
          },
          check: [
            {
              type: "debug",
              language: "text",
              prompt: "Users can upload avatars but can never delete them. Click the line that causes this.",
              code: "match /b/{bucket}/o {\n  match /users/{userId}/avatar/{fileName} {\n    allow read: if request.auth != null;\n    allow write: if request.auth != null && request.auth.uid == userId && request.resource.size < 2 * 1024 * 1024;\n  }\n}",
              answerLine: 4,
              fix: "    allow delete: if request.auth != null && request.auth.uid == userId; allow create, update: if request.auth != null && request.auth.uid == userId && request.resource.size < 2 * 1024 * 1024;",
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
            "Check size and an exact list of content types on create and update, and leave SVG out; handle delete separately.",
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
          body: `The last step is shipping: hosting the web app, separating environments, controlling costs and handling user data responsibly.

## Firebase Hosting and preview channels

Hosting serves your built web app (HTML, JavaScript, CSS) from a CDN. The live site is updated with \`firebase deploy --only hosting\`. Before that, **preview channels** let you share a temporary URL for a branch or a pull request:

\`\`\`bash
firebase hosting:channel:deploy task-filters --expires 7d
\`\`\`

As of December 2026, a preview channel expires 7 days after creation by default, and you can set up to 30 days ([Manage live and preview channels](https://firebase.google.com/docs/hosting/manage-hosting-resources)). Preview channels are **public**: anyone who knows the URL can open them ([Test and share changes](https://firebase.google.com/docs/hosting/test-preview-deploy)). Point preview builds at a staging project, never at production data.

## Environments

Use separate Firebase projects for development, staging and production, as Module 1 described. Each has its own rules, indexes, functions, users and billing. Deploy rules and indexes from version control (\`firestore.rules\`, \`firestore.indexes.json\`, \`storage.rules\`) so every environment runs the same tested files. The order that keeps you safe:

1. Run the emulator test suite.
2. Deploy to staging and run real queries, which surfaces missing composite indexes.
3. Deploy to production.

## Cost control

Firebase bills mostly by operations: document reads, writes and deletes, storage, bandwidth and function invocations. The biggest surprises usually come from reads, through unbounded listeners, re-listens after disconnects, rules \`get()\` calls and queries with no \`limit\`.

:::warning Budget alerts are not caps (as of December 2026)
Firebase's pricing-plans page states that budget alerts **do not cap your usage or charges**. They notify you so that you can take action ([Firebase pricing plans](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans)). The same page recommends spend caps for some products, including Cloud Functions for Firebase; a cap pauses new usage of that service once the budget is reached. Set budget alerts on every Blaze project on day one, and check that page for which products currently support caps.
:::

Practical habits:

- Put \`limit()\` on list queries, and paginate.
- Detach listeners when screens close.
- Prefer custom claims over \`get()\` in rules for global roles.
- Exempt large, unqueried fields from indexing.
- Watch the usage dashboards after each release.

## Privacy: collect less, delete properly

Data minimisation is the cheapest security control: data you never store can't leak. For each field, ask whether the feature truly needs it. A task board needs a display name, not a birth date.

When a user deletes their account, delete their data too. Deleting the Authentication user does **not** delete their Firestore documents or Storage files. A server-side routine should:

1. Find everything keyed on the UID: \`users/{uid}\`, files under \`users/{uid}/\`, the UID's membership documents, and tasks where \`createdBy\` or \`assigneeId\` is the UID. Collection group queries find these across all boards, including boards the user has left.
2. Delete or anonymise it. Shared items such as tasks on a team board may be kept with the creator anonymised, if your privacy policy says so.
3. Delete the Auth user last, so a failure can be retried. For the same reason, anonymise the tasks on a board before you delete the membership document that led you to it.

In our emulator verification, the Admin SDK's \`recursiveDelete\` removed \`users/{uid}\` and everything beneath it, and \`deleteUser\` removed the account.

:::note Delete User Data extension (as of December 2026)
Firebase's "Delete User Data" extension automates this for data keyed on a user ID in Firestore, Realtime Database and Cloud Storage. It deletes only what it is explicitly configured to delete. Installing any extension requires the Blaze plan, and the extension's page states that **Firebase Extensions will shut down on 31 March 2027**, recommending that you fork the code and maintain it yourself ([Delete User Data](https://extensions.dev/extensions/firebase/delete-user-data)). For new projects, write the deletion routine as your own function.
:::

## Worked example: a deletion plan

For user \`u1\` who owns \`boards/b1\`, is a member of \`b2\`, and has an avatar, the plan is: delete \`users/u1\` recursively; delete \`users/u1/avatar/*\` in Storage; anonymise \`u1\`'s tasks on \`b2\`, then delete \`boards/b2/members/u1\`; decide on \`b1\` (transfer ownership and anonymise \`u1\`'s tasks there, or delete the board with its subcollections); finally delete the Auth user. Tasks on boards that \`u1\` has already left aren't reachable through memberships, so a separate pass finds them with the collection group queries above and anonymises them before the Auth user goes. The exercise has you generate the plan for current boards as data, so that it can be reviewed and tested before anything is deleted.`,
          keyTerms: [
            {
              term: "Live channel",
              definition: "The Hosting channel that serves your production site.",
            },
            {
              term: "Budget alert",
              definition: "A notification when spending reaches a threshold; it does not stop usage.",
            },
            {
              term: "Data minimisation",
              definition: "Collecting and keeping only the personal data a feature actually needs.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Generate an account-deletion plan",
            prompt: "Write `deletionPlan(uid, data)`, which returns an ordered array of step strings for deleting a user's data. It covers the boards the user is on now; tasks on boards they have left need the separate collection group pass from the lesson. `data` is `{ boards: [{ id, ownerId, memberIds }], hasAvatar }`.\n\nSteps, in this order:\n1. `\"recursive-delete users/<uid>\"`;\n2. if `hasAvatar`, `\"delete-files users/<uid>/avatar/\"`;\n3. for each board (in array order) where the user is in `memberIds` but **not** the owner, two steps together: `\"anonymise-tasks boards/<id>\"`, then `\"delete-doc boards/<id>/members/<uid>\"`;\n4. for each board the user owns: `\"review-owned boards/<id>\"` (transfer ownership or delete; a human or policy decides);\n5. last: `\"delete-auth-user <uid>\"`.",
            starter: "function deletionPlan(uid, data) {\n  // your code\n}",
            solution: "function deletionPlan(uid, data) {\n  const steps = [\"recursive-delete users/\" + uid];\n  if (data.hasAvatar) steps.push(\"delete-files users/\" + uid + \"/avatar/\");\n  for (const b of data.boards) {\n    if (b.ownerId !== uid && b.memberIds.includes(uid)) {\n      steps.push(\"anonymise-tasks boards/\" + b.id);\n      steps.push(\"delete-doc boards/\" + b.id + \"/members/\" + uid);\n    }\n  }\n  for (const b of data.boards) {\n    if (b.ownerId === uid) steps.push(\"review-owned boards/\" + b.id);\n  }\n  steps.push(\"delete-auth-user \" + uid);\n  return steps;\n}",
            tests: [
              {
                name: "lesson example",
                check: "JSON.stringify(deletionPlan('u1', { hasAvatar: true, boards: [{ id: 'b1', ownerId: 'u1', memberIds: ['u1', 'u2'] }, { id: 'b2', ownerId: 'u2', memberIds: ['u2', 'u1'] }] })) === JSON.stringify(['recursive-delete users/u1', 'delete-files users/u1/avatar/', 'anonymise-tasks boards/b2', 'delete-doc boards/b2/members/u1', 'review-owned boards/b1', 'delete-auth-user u1'])",
              },
              {
                name: "no avatar, no boards",
                check: "JSON.stringify(deletionPlan('u9', { hasAvatar: false, boards: [] })) === JSON.stringify(['recursive-delete users/u9', 'delete-auth-user u9'])",
              },
              {
                name: "ignores boards the user isn't on",
                check: "deletionPlan('u1', { hasAvatar: false, boards: [{ id: 'b3', ownerId: 'u2', memberIds: ['u2'] }] }).length === 2",
              },
              {
                name: "each shared board is anonymised, then left",
                check: "JSON.stringify(deletionPlan('u1', { hasAvatar: false, boards: [{ id: 'b2', ownerId: 'u2', memberIds: ['u2', 'u1'] }, { id: 'b4', ownerId: 'u3', memberIds: ['u1'] }] })) === JSON.stringify(['recursive-delete users/u1', 'anonymise-tasks boards/b2', 'delete-doc boards/b2/members/u1', 'anonymise-tasks boards/b4', 'delete-doc boards/b4/members/u1', 'delete-auth-user u1'])",
              },
              {
                name: "auth user deleted last",
                check: "(() => { const s = deletionPlan('u1', { hasAvatar: true, boards: [{ id: 'b1', ownerId: 'u1', memberIds: ['u1'] }] }); return s[s.length - 1] === 'delete-auth-user u1'; })()",
              },
            ],
            hints: ["Loop over boards twice: shared boards first (two steps each), then owned boards."],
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
            scenario: "A board's `taskCount` is maintained by an `onDocumentCreated` trigger that runs `board.update({ taskCount: FieldValue.increment(1) })`. No tasks are ever deleted, yet the logs show some event IDs handled twice, and the count drifts above the real number of tasks.",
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
              "Extensions can be installed on the free Spark plan",
            ],
            answers: [0, 1],
            feedback: [
              "True: Cloud Functions is a Blaze feature with a no-cost quota.",
              "True: everything in this course runs locally for free.",
              "False: alerts don't cap usage; some products support separate spend caps.",
              "False: installing any extension requires the Blaze plan.",
            ],
            explain: "Flag paid features, and keep the essential workflow on the emulators.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "Only admins should be able to delete a board with this callable, but any signed-in user can. Click the line whose check is too weak.",
            code: "export const deleteBoard = onCall(async (request) => {\n  if (!request.auth) throw new HttpsError(\"unauthenticated\", \"Sign in first.\");\n  const { boardId } = request.data;\n  if (typeof boardId !== \"string\") throw new HttpsError(\"invalid-argument\", \"boardId required\");\n  await getFirestore().recursiveDelete(getFirestore().doc(`boards/${boardId}`));\n  return { deleted: boardId };\n});",
            answerLine: 2,
            fix: "  if (request.auth?.token.role !== \"admin\") throw new HttpsError(\"permission-denied\", \"Admins only.\");",
            explain: "The function authenticates and validates input but never authorises: this check only asks whether the caller is signed in. The Admin SDK bypasses rules, so the delete then runs for anyone who passes it. Check the admin role in the verified token instead.",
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
              "Correct: with no check on contentType, a text/html upload is accepted. Confirmed in the emulator.",
              "The size check applies to the whole incoming file.",
              "The rule requires a matching UID, so signed-out requests are denied.",
            ],
            explain: "Check content type against an exact list of image types (without SVG, which can carry script) as well as size and owner, and never serve user uploads from your app's origin.",
          },
          {
            type: "order",
            prompt: "An account-deletion routine has already anonymised the user's tasks on boards they have left. For the boards they are on now, it finds shared boards through the user's membership documents, and starts again from the top if a step fails. Put its steps in an order that is safe to retry.",
            items: [
              "Query the user's membership documents to list their shared boards",
              "Anonymise the tasks they created or were assigned on those boards",
              "Delete the membership documents that the query relied on",
              "Delete the Authentication user once every other step has succeeded",
            ],
            explain: "You need the list of boards before you can clean them. If you deleted the memberships before anonymising, a retry could no longer find the boards. The Auth user goes last, so that the routine can run again with the same UID after any failure.",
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
    },
  ],
  project: {
    title: "Team task board on Firebase",
    brief: `Build a team task board for a small organisation, as a web app using the **modular JavaScript SDK**, running entirely on the **Firebase Local Emulator Suite** with a \`demo-\` project. You need no Google account, no billing account and no deploy.

People sign in with email and password. A user can create boards. The board owner invites members by email address as **editors** or **viewers**. Editors create and update tasks; viewers only read. Organisation **admins**, identified by a \`role: "admin"\` custom claim, can read any board and delete any task. Callable functions let admins grant the admin role and let owners invite members. Firestore triggers keep \`taskCount\` on each board in step as tasks are created and deleted.

The data model is \`users/{uid}\` (with \`displayName\`), \`boards/{boardId}\` (with \`name\`, \`ownerId\`, \`taskCount\` and an optional \`ownerName\`), \`boards/{boardId}/members/{uid}\` (with \`uid\` and \`role\`), and \`boards/{boardId}/tasks/{taskId}\` (with \`title\`, \`status\`, an optional \`assigneeId\`, \`createdBy\`, \`createdAt\` and \`updatedAt\`).

Your rules and functions must match this policy, the same one the Security Rules module uses:

| Action | Admin claim | Owner | Editor | Viewer | Non-member |
|---|---|---|---|---|---|
| Read the board, its members and tasks | Yes | Yes | Yes | Yes | No |
| Create a task, or edit any task | No | Yes | Yes | No | No |
| Delete a task they created | Yes | Yes | Yes | No | No |
| Delete someone else's task | Yes | No | No | No | No |
| Rename the board | No | Yes | No | No | No |
| Invite, change or remove members | No | Yes | No | No | No |
| Change \`ownerId\` or \`taskCount\`, or delete the board | No | No | No | No | No |

The last row is work for server code only. An admin who is also a member has both sets of rights. Any signed-in user may create a board, and only the user may read or write their own profile.

Members and tasks store UIDs, and profiles are private to their owner, so the member list and assignee labels may show UIDs. That keeps the rules small; showing names is a stretch goal.

Security matters more than polish. Your rules must authorise **and** validate every write, and an emulator test suite must prove both the allowed and the denied cases. Deployment is an optional stretch goal and needs the Blaze plan.`,
    requirements: [
      "The app initialises Firebase with placeholder config on a demo- project and connects Auth, Firestore and Functions to the emulators before any request",
      "Sign-up, sign-in and sign-out work, routing waits for the first onAuthStateChanged callback, rejected credentials show one generic message, and network errors and rate limits show their own",
      "Creating a board writes the board (with taskCount 0) and the owner's membership document in one batched write, allowed by getAfter() rules",
      "Firestore rules enforce every row of the permission table, including that owners and editors may delete tasks they created and that no client can change ownerId or taskCount",
      "Boards, members and profiles are validated in rules: allowed and required keys, types and lengths, a member uid that matches the document ID, and roles limited to editor or viewer for everyone but the board's creator",
      "An inviteMember callable checks that the caller owns the board, looks up the email address and writes the member document; its reply is the same whether or not the account exists",
      "The board list comes from a collection group query on members, filtered by the caller's uid and allowed by its own rule, with the index declared in firestore.indexes.json",
      "Task writes are validated in rules: hasOnly and hasAll keys, title string of 1–200 characters, status in todo/doing/done, optional string assigneeId, createdBy equal to the caller on create and immutable on update, and timestamps equal to request.time",
      "An emulator test suite using @firebase/rules-unit-testing covers at least 20 cases, including at least one denied case for every rule condition",
      "A callable setRole function grants roles only when the caller has the admin claim and the role is in an allowed list; the client forces a token refresh to pick up new claims",
      "onDocumentCreated and onDocumentDeleted triggers maintain boards/{boardId}.taskCount idempotently using event IDs",
      "Task lists use a narrow query with limit(), and listeners are unsubscribed when the view closes",
    ],
    milestones: [
      {
        id: "setup",
        title: "Project and emulator setup",
        description: `Create firebase.json with the rules paths and the Firestore, Auth, Functions (and optionally Storage) emulators for a demo- project, and a minimal web page that initialises the modular SDK and connects to them.`,
        checks: [
          "npx firebase emulators:exec --project demo-<name> \"node -e 1\" starts and stops cleanly with no login",
          "The page signs up a test user against the Auth emulator, and the user appears in the emulator's data",
          "With no allow statements in firestore.rules yet, a read from the page is denied, which proves the rules file is loaded",
        ],
      },
      {
        id: "rules-and-tests",
        title: "Rules with a test suite",
        description: `Write firestore.rules for users, boards, members and tasks, with validation, and a rules-unit-testing suite run with emulators:exec.`,
        checks: [
          "Allowed cases pass with assertSucceeds and denied cases pass with assertFails",
          "Temporarily replacing a task rule with allow write: if true makes at least one test fail",
          "Tests show that a new board can't start with a taskCount other than 0, that its owner can't change the count later, and that an admin who isn't a member can't edit tasks or manage members",
          "A member finds their boards with the collection group query, and the same query without its where clause is denied",
          "A query on another collection that doesn't match its rule's constraint is denied in a test",
        ],
      },
      {
        id: "client-app",
        title: "Board and task UI",
        description: `Build sign-in, board creation (batched), a list of the user's boards, member management for owners, and a live task list with create, update and assign (using a transaction).`,
        checks: [
          "Two browser windows signed in as different members see task changes live",
          "A viewer's attempt to create a task shows a permission error message rather than failing silently",
          "Assigning a task uses runTransaction and refuses tasks that are already done or already assigned",
          "When two clients assign the same task at once, one succeeds, the other sees an error, and the first assignment stays",
        ],
      },
      {
        id: "functions",
        title: "Functions: roles, invitations and counters",
        description: `Add the callables setRole (admin only) and inviteMember (board owner only), and the idempotent triggers onTaskCreated and onTaskDeleted. Bootstrap the first admin from a script that uses the Admin SDK against the emulator.`,
        checks: [
          "A non-admin calling setRole receives functions/permission-denied",
          "After an admin grants a role, the target user sees it after getIdTokenResult(true)",
          "Creating three tasks results in taskCount 3, and deleting one brings it to 2",
          "An editor calling inviteMember receives functions/permission-denied",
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
        steps: "Create three tasks on a board and wait for the trigger, then delete one and wait again; inspect processedEvents and taskCount.",
        expected: "taskCount is 3, then 2, and there are four marker documents, one per event.",
      },
      {
        name: "Nobody can fake the counter",
        steps: "As a signed-in user, commit a batch that creates a board with taskCount 0 and your own valid owner member document; it should succeed. Repeat it for a new board with taskCount 999. Then, as the owner of a valid board, update taskCount to 5.",
        expected: "The batch with 999 and the update are both denied: a new board must start at 0, and an owner may change only the name fields.",
      },
      {
        name: "Two people assign the same task",
        steps: "Start the assign transaction for one unassigned task from two signed-in clients at the same moment.",
        expected: "One transaction succeeds and the other fails with an error; assigneeId holds the one that succeeded.",
      },
      {
        name: "Roles can't be escalated",
        steps: "As an editor, update your own member document to role owner. As the owner, try to give another member the role owner.",
        expected: "Both are denied: only owners manage members, and the owner role belongs to the board's creator alone.",
      },
    ],
    rubric: [
      {
        criterion: "Authorisation rules",
        levels: {
          excellent: "Every collection has granular rules covering identity, membership roles and admin claims, using getAfter() for batched setup and immutable ownership fields; the only recursive wildcard is the members collection group rule.",
          proficient: "Rules enforce membership and roles correctly for all main operations, with minor gaps that give nobody extra access, such as a denied case left untested.",
          developing: "Rules rely on request.auth != null alone in places, or include a broad wildcard rule.",
        },
      },
      {
        criterion: "Data validation",
        levels: {
          excellent: "Task, board, member and profile writes check allowed and required keys, types, lengths, enums and server timestamps, and the client validates the same limits from a shared module.",
          proficient: "Tasks are validated thoroughly; boards, members or profiles have small gaps, such as a missing length limit.",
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
          excellent: "setRole and inviteMember authenticate, authorise and validate; the create and delete triggers are idempotent with event markers; no secrets are in code; errors use HttpsError codes.",
          proficient: "Functions work and check who is calling, but idempotency or input validation is incomplete.",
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
      "Add Cloud Storage task attachments under boards/{boardId}/tasks/{taskId}/ with Storage rules for size, an exact list of content types and access, plus Storage rules tests",
      "Show names instead of UIDs: store a displayName in each member document, written by inviteMember and the board-creation batch, and extend the member validator and its tests to match",
      "Add App Check with the debug provider locally, and document an enforcement plan",
      "Create a separate staging project and deploy rules, indexes and Hosting to a preview channel (requires a real project; Functions deploy requires Blaze)",
      "Write an account-deletion callable that follows the course's deletion plan, with tests",
    ],
  },
  final: {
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
        options: ["acme-tasks-dev", "demo-acme-tasks", "acme-tasks-test", "local-acme-tasks"],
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
          "Finding unassigned tasks, which omit assigneeId, with a != query",
        ],
        answers: [0, 1],
        feedback: [
          "Yes: unbounded data belongs in subcollections.",
          "Yes: narrow, short-lived listeners cut reads.",
          "No: the board hits the 1 MiB limit, and every change re-sends all tasks.",
          "No: != skips documents without the field. Store assigneeId: null and query for == null.",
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
          "clearFirestore, so that seeding starts from an empty database",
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
        modelAnswer: "A server-side routine (a callable or admin script using the Admin SDK) finds everything keyed on the UID. It recursively deletes users/{uid}, deletes the user's files under their Storage path, anonymises or deletes the tasks they created or were assigned, including on boards they have left, as the privacy policy says, and then removes their membership documents. It transfers or deletes boards they own according to policy. It deletes the Authentication user last, so that if any step fails the routine can be retried with the same UID. Deleting the Auth user alone leaves Firestore and Storage data behind.",
        keyPoints: [
          "Deleting the Auth user does not delete Firestore or Storage data",
          "Runs server-side with the Admin SDK (recursiveDelete for subcollections)",
          "Handles owned and shared boards by policy (transfer, delete or anonymise)",
          "Deletes the Auth user last so failures can be retried",
        ],
      },
    ],
  },
};

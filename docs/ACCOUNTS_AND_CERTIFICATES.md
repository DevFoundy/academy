# Accounts, sync and certificates

## Current state

Google sign-in and cross-device sync are fully implemented (`src/services/account.js`, `src/core/sync-engine.js`, `src/views/login.js`, `src/views/account.js`, `firestore.rules`). They stay **dormant until a Firebase project is configured** in `src/config/firebase-config.js`:

| Config | Behaviour |
|---|---|
| Empty (today) | Guest mode. Everything works; progress lives in this browser only. Nothing is gated, so the live site keeps working. |
| Filled in | Accounts on. The catalogue, course pages, pathways, lab index, About and certificate verification stay public. Lessons, assessments, projects, individual labs, **My learning** and certificate claiming require **Continue with Google**. |

## Enabling Google sign-in and sync (production checklist)

None of these console steps have been done yet. Do them in order.

1. **Create a project.** [Firebase console](https://console.firebase.google.com/) → **Add project**. Google Analytics is not needed: leave it off (the Academy has no trackers).
2. **Register a web app.** **Project settings → General → Your apps → Web (`</>`)**. Name it "DevFoundy Academy". Don't tick Firebase Hosting. Copy the config object it shows.
3. **Enable Google sign-in.** **Build → Authentication → Get started → Sign-in method → Google → Enable**. Choose a project support email and save.
4. **Authorise the domains.** **Authentication → Settings → Authorized domains → Add domain**, and add each of these exactly as written:
   - `devfoundyacadamy.is-cool.dev` (the custom domain in `CNAME`; keep that spelling)
   - `devfoundy.github.io` (the GitHub Pages URL)
   - `localhost` is listed by default (local development: `npm run serve` → http://localhost:8080). If you use `127.0.0.1`, add it too.
5. **Create Firestore.** **Build → Firestore Database → Create database** → **Production mode** → pick a region close to your learners (it can't be changed later).
6. **Deploy the rules** from this repository:

   ```bash
   npm i -g firebase-tools
   ```

   ```bash
   firebase login
   ```

   ```bash
   firebase deploy --only firestore --project YOUR_PROJECT_ID
   ```

   This deploys `firestore.rules` and `firestore.indexes.json` (via `firebase.json`). The index file exempts `users.state` (and its subfields) from automatic indexing: the Academy never queries inside it, and a heavy learner's many fields could otherwise approach Firestore's per-document index-entry limit. Without the CLI: paste `firestore.rules` into **Firestore → Rules → Publish**, and add the exemption under **Firestore → Indexes → Single field → Add exemption** (collection `users`, field `state`, all index types off). The rules must be deployed **before** you ship the config: the client writes `rev` and the old rules would reject it.
7. **Paste the web config** into `src/config/firebase-config.js` (all four keys are required; accounts stay off if any is empty):

   ```js
   export const FIREBASE_CONFIG = {
     apiKey: "AIza…",
     authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
     projectId: "YOUR_PROJECT_ID",
     appId: "1:…:web:…",
   };
   ```

   These values are not secrets: the web config identifies the project, and access is enforced by the rules and the authorised-domains list. **Never** commit a service-account / Admin SDK JSON (`tests/rules.test.mjs` fails if one is tracked).
8. **Restrict the API key (recommended).** Google Cloud console → **APIs & Services → Credentials** → the "Browser key" → **Application restrictions: Websites** → add `https://devfoundyacadamy.is-cool.dev/*`, `https://devfoundy.github.io/*`, `http://localhost:8080/*`.
9. **Ship and test production.** Commit the config, push, wait for GitHub Pages to deploy, then on `https://devfoundyacadamy.is-cool.dev/`:
   1. Open a lesson → the sign-in screen appears → **Continue with Google** → you land back on the lesson.
   2. Mark a lesson complete and write a note. The header chip / Account page shows **Synced**.
   3. Reload: you stay signed in and the progress is there.
   4. On a second device (e.g. a phone) open the site and sign in with the same Google account: the completed lesson and note appear. Complete another lesson there; it appears on the first device within a few seconds.
   5. Turn on airplane mode, complete a lesson: **Offline — saved locally**. Reconnect: **Synced**.
   6. In the Firestore console, confirm a single `users/{your uid}` document with `rev` increasing.
   7. Repeat step 1 on `https://devfoundy.github.io/academy/`.

### Sign-in method notes

- Sign-in uses a **Google pop-up** (`signInWithPopup`) and falls back to a **full-page redirect** if the browser blocks pop-ups. The session is persisted in IndexedDB (with localStorage fallback), so learners stay signed in across reloads and browser restarts until they sign out.
- Browsers that partition third-party storage (Safari/iOS, Firefox, newer Chrome) can break the **redirect** flow when the page's domain differs from `authDomain` (`*.firebaseapp.com`), which is unavoidable on GitHub Pages. The pop-up flow is unaffected and is what nearly all browsers use, including iOS Safari when the button is tapped. If redirect issues appear in practice, the robust fix is to host the site on Firebase Hosting under the custom domain and set `authDomain` to it (see Firebase's "Best practices for using signInWithRedirect"); that is a hosting migration, so it hasn't been done.

### Data model and rules

| Path | Contents | Who can access |
|---|---|---|
| `users/{uid}` | `{ schema: 2, rev, updatedAt, state }`: progress, completed lessons, assessments, practice history, notes, bookmarks, recently viewed, lab state, preferences (theme), display name and self-issued certificates | Only the signed-in owner. Writes must have exactly these keys, `updatedAt` = server time, a known `state` shape with size caps, and `rev` exactly one higher than the stored document. |
| `certificates/{certId}` | Server-verified certificate records | Public read. **No client writes.** |

### Sync behaviour

- **Identity:** the Firebase Auth UID. Each account has its own cache on the device (`devfoundy-academy:v2:u:<uid>`), separate from guest data (`devfoundy-academy:v2`), so one learner's data never appears in another's account on a shared computer.
- **Sign-in:** a loading state shows until the account copy has loaded (or, offline, until the device cache is used). Local and cloud copies are merged.
- **First sign-in with guest progress:** the learner is asked *"Add this device's progress to your account?"*. **Yes** merges it in and clears the guest copy (so it can't be merged into a second account). **No** keeps it as guest data, unuploaded. The question is asked once per account.
- **Writes:** about 1.5 s after the last change, inside a Firestore **transaction** that reads the cloud copy, merges, and writes `rev + 1`. If two devices write at once, the loser's transaction re-runs against the winner's data, so neither is overwritten. Nothing is written if the merge adds nothing (no loops).
- **Live updates:** a Firestore snapshot listener merges other devices' changes in within seconds.
- **Merging (`mergeStates`, commutative and idempotent):** completed lessons stay completed unless explicitly un-marked later (tombstone); best assessment score and "passed" win; newest note, bookmark, milestone, position and preference win, with deterministic tie-breaks; recent and practice lists are unioned; the first-issued certificate is kept.
- **Offline:** every change is saved on the device first and flagged as unsynced (the flag survives reloads). Uploads retry with backoff, when the connection returns, and when the tab regains focus. Status shows **Saving…**, **Synced**, **Offline — saved locally**, or **Sync failed — retry available** (with **Sync now**).
- **Size:** Firestore documents max out at 1 MiB. If notes push past ~900 KB, sync stops with a clear error. Nothing is trimmed or deleted.
- **Sign-out:** pending changes are uploaded first; then this device's copy of the account is removed. If the upload fails, the copy is kept (not discarded) and syncs at the next sign-in.

### Export and deletion

- **Export:** a JSON file with everything stored (same format as before; old exports still import).
- **Import:** merges a JSON export into the current state (and syncs it when signed in).
- **Delete (signed in):** Google re-authentication first. If it's cancelled, nothing is deleted. Then `users/{uid}`, the Firebase Auth user, and this device's account copy are deleted. Guest data kept separate is untouched.
- **Delete (accounts off):** clears this browser's data.

### Tests

- `npm run check` runs the content checks and all unit tests, including `tests/sync.test.mjs`, which simulates several devices against an in-memory Firestore stand-in: cross-device sync, live updates, concurrent transactions, stale devices, offline and retry, size limits, guest migration (accept and decline), account switching, sign-out with unsynced data, deletion and legacy migration. `tests/rules.test.mjs` statically checks the rules.
- `npm run test:rules` runs behavioural rules tests (`tests/rules/rules.emulator.mjs`) against the Firestore emulator. It needs a Java JDK (11+) and downloads `firebase-tools` and `@firebase/rules-unit-testing` into `tests/rules/` on first run.
- The Firebase SDK adapter (`services/account.js`) and the real Google pop-up can only be tested against a real project: use the production checklist above.

## Certificates

### Criteria

A certificate can be issued only when all of the following are true:

- the course is published
- every lesson is marked complete
- every module assessment is passed
- the final assessment is passed (it unlocks once all module assessments are passed)
- every capstone milestone is checked

### Record

Each record contains:

- the DevFoundy Academy brand and issuer
- the course title
- the learner's chosen display name
- the completion date
- a unique ID such as `DFA-XXXXX-XXXXX-XXXXX` (Crockford base32 from 75 random bits)
- the skills covered
- the record type
- a SHA-256 **fingerprint** of the contents

### Honest labelling

Browser-issued certificates say **"Self-issued completion record"**. They state that they haven't been independently verified and that DevFoundy Academy isn't an accredited institution.

The fingerprint only shows whether a record was edited after issue. It is **not** a signature and doesn't prove identity or authorship. Project milestones are self-reported, because the Academy can't inspect external work.

### Verification architecture (for future server-backed certificates)

The client side is already in place: `#/verify/<id>` looks up `certificates/{id}` in Firestore, and `firestore.rules` forbids client writes. A trusted issuer still needs to be added:

1. Write a callable Cloud Function, for example `issueCertificate({ courseId })`, that:
   - requires `context.auth`
   - loads `users/{uid}` and recomputes completion from the stored state with the same logic as `core/progress.js` `certificateStatus`, run server-side against the course content
   - optionally requires extra evidence for the capstone, such as a repository URL that a reviewer checks
   - writes `certificates/{id}` = `{ name, courseId, courseTitle, issuedAt, skills, uid, kind: "verified" }` using the Admin SDK, then returns the ID.
2. Have the certificate page call that function when a learner is signed in, and show "Server-verified record" for IDs found in `certificates/`.
3. For tamper-evident records that hold up outside the Academy, sign the record with a server-held private key. Ed25519 is one option. Publish the public key on the verify page.

A record written by a server that checked completion is stronger than a self-issued one. However, it still reflects self-reported project milestones unless a reviewer assesses the capstone. Say so on the certificate.

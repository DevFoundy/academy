# Accounts, sync and certificates

## Current state

Google sign-in and cross-device sync are fully implemented (`src/services/account.js`, `src/core/sync-engine.js`, `src/views/login.js`, `src/views/account.js`, `firestore.rules`). They switch on when a Firebase project is configured in `src/config/firebase-config.js`, as it is today:

| Config | Behaviour |
|---|---|
| Empty | Guest mode. Every course works; progress lives in this browser only. No certificates are issued. |
| Filled in (today) | Accounts on. Guests can take every course; see the next section for what an account adds. |

## Guest access

| Page | Guest | Signed in |
|---|---|---|
| Catalogue, course pages, pathways, About, certificate verification | Open | Open |
| All labs | Open, saved in this browser | Open and synced |
| Every published course: lessons, exercises, module assessments, capstone project and final assessment | Open, saved in this browser | Open and synced |
| **My learning**, **Account and data** (export, import, delete) | Open, showing this browser's data | Open |
| Certificate of a finished course | Congratulations screen that offers sign-in | Claim, view and print |

- **Learning never needs an account or an email address.** Only certificates do. `canClaim()` in `src/services/account.js` is the check in the app; `firestore.rules` is the one that counts (see [Certificates](#certificates)).
- **Finishing a course as a guest** opens the congratulations screen (`src/components/course-complete.js`). After the final assessment it appears with the results. Signing in from it always returns to `#/certificate/<course>`, where the certificate can be claimed straight away.
- **Guests never wait for Firebase.** If the SDK is slow or blocked, open pages work and only the sign-in button is affected.
- **Save prompt:** after a guest's first completed lesson, one inline "Save this and continue on any device" offer appears. "Not now", or moving to another page, is remembered in `devfoundy-academy:save-prompt` and it doesn't return.

### Whose data is on screen

Each learner's data lives in its own localStorage bucket (guest, or one per account). These rules keep them apart:

- **Before sign-in is confirmed:** `devfoundy-academy:session` records the last answer from Firebase (a uid, or `none`). `restoreSession()` uses it to start a returning learner in their own bucket, before the first render. Personal pages wait for confirmation, for 8 seconds at most. After that, or if sign-in fails to load, courses and labs open with the account's copy on this device; the guest bucket is not touched, and the work is merged at the next successful sign-in.
- **First visit after this was introduced:** with no recorded session, a single fully synced account copy means "still signed in". Anything less clear uses an empty bucket that is never saved, until Firebase answers.
- **Changing learner (sign-in, sign-out, account switch):** the open page saves into the old bucket first. Views then write through `store.forView()`, which ignores writes after the bucket has changed, so a late autosave can't cross over.
- **Redraws:** the router redraws when the bucket or access changes, not on every auth event, so a guest's half-typed code survives sign-in finishing its checks.
- **Pages already open when newer data arrives** (a slow sign-in, another device, another tab): `store.onIncoming()` tells the page before the merge, and `src/core/open-edits.js` decides. A note, Prompt Lab prompt or Code Lab draft that hasn't been edited on that page is replaced by the newer copy. If a note has been edited, both texts are kept in it. If a prompt has been edited, the other one is kept as a version. An edited code draft stays as it is on screen, and the newest save wins.
- **One change at a time:** answers from Firebase are applied in order, and overlapping sign-outs share one upload.

## Enabling Google sign-in and sync (production checklist)

For a new Firebase project, do these steps in order.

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
   1. Signed out, open a lesson in module 2: it opens, and completing it is saved. Then sign in: the completed lesson is now in your account.
   2. Mark a lesson complete and write a note. The header chip / Account page shows **Synced**.
   3. Reload: you stay signed in and the progress is there.
   4. On a second device (e.g. a phone) open the site and sign in with the same Google account: the completed lesson and note appear. Complete another lesson there; it appears on the first device within a few seconds.
   5. Turn on airplane mode, complete a lesson: **Offline, will sync later**. Reconnect: **Synced**.
   6. In the Firestore console, confirm a single `users/{your uid}` document with `rev` increasing.
   7. Repeat step 1 on `https://devfoundy.github.io/academy/`.

### Sign-in method notes

- Sign-in uses a **Google pop-up** (`signInWithPopup`) and nothing else unless the learner chooses. If the browser blocks the pop-up, the page says so and offers a **full-page redirect** as a second button. The session is persisted in IndexedDB (with localStorage fallback), so learners stay signed in across reloads and browser restarts until they sign out.
- Browsers that partition third-party storage (Safari/iOS, Firefox, newer Chrome) can break the **redirect** flow when the page's domain differs from `authDomain` (`*.firebaseapp.com`), which is unavoidable on GitHub Pages. The pop-up flow is unaffected and is what nearly all browsers use, including iOS Safari when the button is tapped. If redirect issues appear in practice, the robust fix is to host the site on Firebase Hosting under the custom domain and set `authDomain` to it (see Firebase's "Best practices for using signInWithRedirect"); that is a hosting migration, so it hasn't been done.

### When sign-in goes wrong

Every failure shows a message with a next step, and guest learning carries on. The texts are `AUTH_MESSAGES` in `src/services/account.js`.

| Situation | What the learner sees |
|---|---|
| Pop-up blocked | How to allow it, with the redirect as an explicit second choice |
| Pop-up closed, or cancelled | Nothing has changed; press again |
| Redirect returned without a session (partitioned storage) | Allow pop-ups, or use another browser |
| In-app browser (Instagram, LINE, Android WebView…) | Google refuses these; open the page in Safari or Chrome |
| Firebase SDK blocked, or not loaded after 20 s | A content blocker or slow network is likely; reload or continue as a guest. It loads by itself when the connection returns |
| Address not in Authorized domains | Not switched on for this address, with a line for maintainers |
| Pressed twice | One pop-up: both presses share the same sign-in |

A learner who was already signed in and opens the Academy with no connection keeps full access to their own copy on the device (`offlineMember`).

`account.onChange` reports sign-in and access changes, which redraw pages. `account.onSync` reports sync news, which updates a label in place. Don't redraw a page from `onSync`.

### Data model and rules

| Path | Contents | Who can access |
|---|---|---|
| `users/{uid}` | `{ schema: 2, rev, updatedAt, state }`: progress, completed lessons, assessments, practice history, notes, bookmarks, recently viewed, lab state, preferences (theme), display name and copies of the learner's certificates | Only the signed-in owner. Writes must have exactly these keys, `updatedAt` = server time, a known `state` shape with size caps, and `rev` exactly one higher than the stored document. |
| `users/{uid}/awards/{courseId}` | The certificate issued to this account for one course | Only the signed-in owner. Can be created only when `users/{uid}` shows the course completed and its final assessment passed, with the exact shape and `issuedAt` = server time. Never updated. |
| `certificates/{certId}` | Server-verified certificate records | Public read. **No client writes.** |

### Sync behaviour

- **Identity:** the Firebase Auth UID. Each account has its own cache on the device (`devfoundy-academy:v2:u:<uid>`), separate from guest data (`devfoundy-academy:v2`), so one learner's data never appears in another's account on a shared computer.
- **Sign-in:** a loading state shows until the account copy has loaded (or, offline, until the device cache is used). Local and cloud copies are merged.
- **Sign-in with guest progress:** it is merged into the account automatically, the guest copy is cleared (so it can't be merged into a second account), and a message says so. If the browser's storage is full, the guest copy is kept. On a shared computer this means guest progress goes to whoever signs in next. Earlier versions asked first; an earlier "keep it separate" answer is respected until more guest progress is made.
- **Writes:** about 1.5 s after the last change, inside a Firestore **transaction** that reads the cloud copy, merges, and writes `rev + 1`. If two devices write at once, the loser's transaction re-runs against the winner's data, so neither is overwritten. Nothing is written if the merge adds nothing (no loops).
- **Live updates:** a Firestore snapshot listener merges other devices' changes in within seconds.
- **Merging (`mergeStates`, commutative and idempotent):** completed lessons stay completed unless explicitly un-marked later (tombstone); best assessment score and "passed" win; newest note, bookmark, milestone, position and preference win, with deterministic tie-breaks; recent and practice lists are unioned; the first-issued certificate is kept.
- **Merging labs:** Prompt Lab versions are unioned (newest 20 kept), solved, fixed and passed exercises are unioned, and Code Lab drafts are merged per language (newest edit wins). For the prompt being written and the selected language, the newest save wins. There are no tombstones for versions or finished exercises, because no lab can delete them; a delete button would need one, or the next merge would bring the item back.
- **Limit of note protection:** both texts are kept only while the page they were typed on is still open. If a learner writes a note offline and leaves the page before it syncs, the newest note wins.
- **Offline:** every change is saved on the device first and flagged as unsynced (the flag survives reloads). Uploads retry with backoff, when the connection returns, and when the tab regains focus. A request that hasn't answered after 25 s counts as offline and is retried. If the live listener stops, it is started again after the next successful sync.
- **Status:** one wording everywhere, from `describeSync()`: **Synced 5 min ago**, **Saved on this device, syncing…**, **Offline, will sync later**, **Can't reach your account** and **Sync failed**. The last two have **Retry now**. An error stays on screen until a sync succeeds.
- **Size:** Firestore documents max out at 1 MiB, and the Academy stops at 900 KB. 3,000 review questions take about 285 KB, so long notes are the usual cause (one note can hold 50,000 characters). Past the limit, sync stops and says how much space notes and review questions take, and Account and data links to the longest notes. Nothing is trimmed or deleted.
- **Tabs still running an older version:** versions before per-card merging replace the whole of `labs.review` and `labs.activity` with the newer copy. An old tab normally holds an older copy, so it loses and nothing is dropped. If its copy has exactly the same `updatedAt` as the account's, it can drop cards from the account. Any up-to-date device puts them back on its next sync, but a card that exists only in the account could be lost. Reloading the old tab ends this. `tests/sync.test.mjs` covers both cases.
- **Sign-out:** pending changes are uploaded first; then this device's copy of the account is removed. If the upload fails, the copy is kept (not discarded) and syncs at the next sign-in.

### Export and deletion

- **Export:** a JSON file with everything stored (same format as before; old exports still import).
- **Import:** the file is checked first (`src/core/backup.js`). Files that aren't Academy exports, or come from a newer version, are refused with a reason; malformed entries are left out and counted. The learner sees what the file contains and what it would add, then chooses **Merge into my data**. Merging never replaces newer work, and the result syncs when signed in.
- **Delete:** the learner types DELETE. Profile photos and offline copies on the device are removed too.
- **Delete (signed in):** Google re-authentication first. If it's cancelled, nothing is deleted. Then the account's certificate records, `users/{uid}`, the Firebase Auth user, and this device's account copy are deleted. Guest data kept separate is untouched.
- **Delete (accounts off):** clears this browser's data.

### Offline copies

`sw.js` (registered by `src/services/offline.js`) lets opened pages work without a connection.

- **Network first, always.** Online learners never get a saved file. Code is revalidated on every load, and when one saved file has changed, all saved code is fetched again and replaced together, so old and new modules don't mix. `core/stale-modules.js` still handles a deploy that lands while a page is open; its clean reload passes through the worker untouched.
- **What is saved:** the app's own code, the 40 most recently opened course files and pages, and courses chosen with **Keep for offline** in Account and data. Only successful same-origin responses are saved.
- **Never touched:** other origins (Firebase, Google, jsDelivr), `/__/` and any request with a query string except the app page. Python and SQL engines come from jsDelivr, so those exercises may not run offline.
- **Not opened before:** the app shows its own offline message. A static `course/…` page shows a small offline page, not the app.
- **Localhost:** off by default. `?sw=1` turns it on; `?sw=0` removes the worker and its files, on any address.
- **To switch it off for everyone:** set `ENABLED = false` in `sw.js` and deploy. Each browser then deletes its saved files and removes the worker on its next visit. Don't delete `sw.js` instead: browsers would keep running their copy.

### Tests

- `npm run check` runs the content checks and all unit tests, including `tests/sync.test.mjs`, which simulates several devices against an in-memory Firestore stand-in: cross-device sync, live updates, concurrent transactions, stale devices, offline and retry, size limits, guest migration, account switching, sign-out with unsynced data, deletion and legacy migration. `tests/rules.test.mjs` statically checks the rules.
- `tests/guest-access.test.mjs` runs the real `services/account.js` against a stand-in for the Firebase SDK: guest persistence, blocked or slow sign-in, automatic migration, claiming certificates, sign-out, account switching, and accounts that are still initialising.
- `tests/account-backup.test.mjs` covers import checks, sync and sign-in wording, the certificate checklist and old fingerprints. `tests/account-offline.test.mjs` runs `sw.js` in a sandbox with a fake network.
- `npm run test:rules` runs behavioural rules tests (`tests/rules/rules.emulator.mjs`) against the Firestore emulator. It needs a Java JDK (11+) and downloads `firebase-tools` and `@firebase/rules-unit-testing` into `tests/rules/` on first run.
- The real Firebase SDK and the real Google pop-up can only be tested against a real project: use the production checklist above.

## Certificates

### Criteria

A certificate can be issued only when all of the following are true:

- the learner is signed in
- the course is published
- every lesson is marked complete
- every module assessment is passed
- the final assessment is passed (it unlocks once all module assessments are passed)
- every capstone milestone is checked

A completion recorded earlier still counts if the course has gained lessons since.

### Issuing

`claimCertificate()` uploads the learner's progress, then creates `users/{uid}/awards/{courseId}` in a transaction, or returns the one that already exists. There is no manual review, email or waiting period.

The Firestore rules decide, not the page: they refuse the record unless the request comes from the account's owner and the progress saved in that account shows the course finished. If the record can't be created, no certificate is shown and the completion is kept. The rules check `completedAt` and the final assessment, not a list of lesson IDs, so publishing or revising a course never needs a rules deployment.

**Deploy order:** the rules must be deployed (`firebase deploy --only firestore:rules`) before a version of the site that uses them. Until then every claim is refused.

**What this doesn't prove:** answers are marked in the learner's browser and progress is reported by it, so a signed-in learner who edits their own saved data could claim a certificate. Closing that gap needs a server that marks the work; see the last section.

`certificateStatus` (`core/progress.js`) decides. `certificateChecklist` (`core/certificate.js`) lists what is left with links, and a test keeps the two in agreement.

How each part is judged is shown next to it: assessments are marked automatically; lessons are marked complete by the learner after trying an activity; capstone milestones are **self-assessed**.

### Record

Each record contains:

- the DevFoundy Academy brand and issuer
- the course title
- the learner's chosen display name
- the completion date
- a unique ID such as `DFA-XXXXX-XXXXX-XXXXX` (Crockford base32 from 75 random bits)
- the topics in the course
- since December 2026, what was completed: lessons, practice, assessments with the best final score and number of attempts, and self-reported milestones
- the record type
- a SHA-256 **fingerprint** of the contents

### Honest labelling

Certificates are titled **Course completion record**. Ones claimed by a signed-in learner have the record type **Account completion record**. Older ones, created entirely in the browser, say **Self-issued** and stay valid and unchanged. Both state that this isn't a qualification, that they haven't been independently verified and that DevFoundy Academy isn't an accredited institution.

The summary of what was completed is taken from the learner's own progress when the certificate is claimed. It is part of the certificate and its fingerprint, not of the record the Firestore rules check.

The fingerprint only shows whether a record was edited after issue. It is **not** a signature and doesn't prove identity or authorship. Project milestones are self-reported, because the Academy can't inspect external work.

The verify page says what was found and what that doesn't prove. Older records, without the completion details, still verify: don't change `canonicalPayload`.

A certificate prints on one landscape A4 page. The page size is set by the certificate view itself, so other pages print in portrait.

### Verification architecture (for future server-backed certificates)

The client side is already in place: `#/verify/<id>` looks up `certificates/{id}` in Firestore, and `firestore.rules` forbids client writes. A trusted issuer still needs to be added:

1. Write a callable Cloud Function, for example `issueCertificate({ courseId })`, that:
   - requires `context.auth`
   - loads `users/{uid}` and recomputes completion from the stored state with the same logic as `core/progress.js` `certificateStatus`, run server-side against the course content
   - optionally requires extra evidence for the capstone, such as a repository URL that a reviewer checks
   - writes `certificates/{id}` = `{ name, courseId, courseTitle, issuedAt, skills, uid, kind: "verified" }` using the Admin SDK, then returns the ID.
2. Have the certificate page call that function when a learner is signed in, and show "Server-verified record" for IDs found in `certificates/`.
3. For tamper-evident records that hold up outside the Academy, sign the record with a server-held private key. Ed25519 is one option. Publish the public key on the verify page.

A record written by a server that checked completion is stronger than either of these. However, it still reflects self-reported project milestones unless a reviewer assesses the capstone. Say so on the certificate.

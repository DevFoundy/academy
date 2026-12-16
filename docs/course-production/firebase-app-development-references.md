# Firebase Application Development: references and verification

Course file: `content/courses/firebase-app-development.js` (status `draft`). All sources were accessed on **2026-12-16**. The Firebase developer-knowledge MCP tools were unavailable because the session wasn't logged in to the Firebase CLI, and we don't log in by policy, so every page was fetched directly from the web.

## Sources

| # | URL | Claim(s) supported |
|---|---|---|
| 1 | https://firebase.google.com/docs/projects/api-keys | Firebase API keys only identify the project and app and are OK in code and checked-in config. Authorisation is handled by IAM, Security Rules and App Check. Firebase-provisioned keys are auto-restricted to Firebase APIs; check restrictions. Use separate restricted keys for other APIs, and never allow the Gemini Developer API on a public key (L2) |
| 2 | https://firebase.google.com/docs/firestore/quotas | 1 MiB maximum document size; subcollection depth 100; document name 6 KiB; map/array depth 20; 40,000 index entries per document; composite indexes 200 without billing and 1000 with; rules access-call limits of 10 for single-document requests and queries and 20 for multi-document reads, transactions and batches (each operation still capped at 10); no-cost quota of 1 GiB stored, 50,000 reads/day, 20,000 writes/day, 20,000 deletes/day (L8, L9, L11, L13, M4 assessment) |
| 3 | https://firebase.google.com/docs/firestore/query-data/queries | `in` up to 30 equality clauses; `array-contains-any` up to 30; `not-in` up to 10 values; OR queries max 30 disjunctions in DNF (fixed); `!=`/`not-in` exclude documents without the field; `not-in` combination restrictions. The page lists these limits for Firestore **Standard edition**, and the course says so (L9, M3 assessment) |
| 4 | https://firebase.google.com/docs/firestore/query-data/index-overview | Automatic single-field indexes; manual (composite) indexes needed for range comparisons or sorts on a different field; error message links to create the index; equality index merging; index exemptions (L9) |
| 5 | https://firebase.google.com/docs/firestore/security/rules-query | "Rules are not filters"; queries are evaluated against their potential result set; the `author` example (L14) |
| 6 | https://firebase.google.com/docs/firestore/security/rules-conditions | `get()`/`exists()` reads are billed even if the request is denied; access-call limits; `resource` vs `request.resource`; role-check example with `get()` (L13) |
| 7 | https://firebase.google.com/docs/firestore/security/rules-structure | Version 2 recursive wildcards match zero or more segments; collection group queries require v2; rules apply only at the matched path (no cascade); overlapping matches allow if any is true (L12) |
| 8 | https://firebase.google.com/docs/rules/rules-language | `rules_version = '2'` (otherwise v1); default deny; any allow wins; granular methods get/list/create/update/delete; functions have a single return, no recursion, and up to 10 `let` bindings in v2; advice against recursive wildcards (L12) |
| 9 | https://firebase.google.com/docs/firestore/pricing | Listener billing: a read per document added or updated in the result set; removal by change billed, deletions not; re-listen after more than 30 minutes disconnected billed as a new query; minimum one read per query; rules dependent reads billed once per evaluation; composite indexes count towards storage (L11, L13, M3 assessment) |
| 10 | https://firebase.google.com/docs/firestore/manage-data/enable-offline | Web offline persistence disabled by default, enabled by default on Android/Apple; `initializeFirestore` with `persistentLocalCache({ tabManager: persistentMultipleTabManager() })` (L11) |
| 11 | https://firebase.google.com/docs/firestore/manage-data/transactions | Reads before writes; transaction functions may re-run and shouldn't modify app state; transactions fail offline; batched writes execute offline; `runTransaction`/`writeBatch` modular code (L10). The page cites a 10 MiB request size in an error example, while the quotas page lists an 18 MiB maximum API request size. Because the two disagree, the course states no number. |
| 12 | https://firebase.google.com/docs/firestore/best-practices | Monotonically increasing IDs can cause hotspots that affect latency; exempt unqueried sequential fields from indexing; the single-document update rate depends on the workload, so load test (L8, L10) |
| 13 | https://firebase.google.com/docs/emulator-suite/connect_firestore | `demo-` projects have no live resources and talk to the emulators only, and calls without a running emulator fail. The Firestore emulator doesn't track composite indexes, doesn't implement all transaction behaviour, and doesn't enforce all limits (L3, L9) |
| 14 | https://firebase.google.com/docs/emulator-suite/install_and_configure | Default ports (Firestore 8080, Auth 9099, Storage 9199, Functions 5001, Hosting 5000, UI 4000); `emulators:exec` behaviour; JDK 11+ and Node 16+ listed as prerequisites. The course avoids quoting these minimum versions and links the page instead, because the CLI itself warns about newer Java requirements (see "Observed" below) |
| 15 | https://firebase.google.com/docs/emulator-suite/connect_and_prototype | `connectFirestoreEmulator` modular usage; UI default port 4000 (L3) |
| 16 | https://firebase.google.com/docs/web/modular-upgrade | The modular API enables tree-shaking; compat libraries are a temporary path. The page's prediction of removal "in version 10 or 11" is outdated and is **not** repeated in the course (L3) |
| 17 | https://firebase.google.com/support/release-notes/js | Latest JS SDK 13.5.1, released 14 December 2026 (L3). Compat was observed still shipping in the installed 13.5.1 package (`node_modules/firebase/compat`) |
| 18 | https://firebase.google.com/docs/auth/web/password-auth | Modular email/password code; email enumeration protection on by default for projects created on or after 15 September 2023; password policy Require/Notify modes; new users must always comply (L4, L7) |
| 19 | https://docs.cloud.google.com/identity-platform/docs/admin/email-enumeration-protection | With protection on, invalid sign-ins return `INVALID_LOGIN_CREDENTIALS`; `fetchSignInMethodsForEmail` no longer returns methods; reset flows don't reveal existence; default date (L4, L7) |
| 20 | https://firebase.google.com/docs/auth/web/google-signin | `GoogleAuthProvider`, `signInWithPopup`, `signInWithRedirect`; redirect preferred on mobile; a redirect best-practices guide exists (L4) |
| 21 | https://firebase.google.com/docs/auth/web/multi-factor | SMS MFA needs the Identity Platform upgrade; MFA requires email verification and why; TOTP appears in the sign-in examples; advise users that standard SMS rates apply (L7) |
| 22 | https://firebase.google.com/docs/auth | Identity Platform upgrade unlocks MFA, blocking functions, SAML/OIDC, audit logging, multi-tenancy and SLA; Spark limit of 3,000 DAU for most providers; Blaze MAU pricing with a no-cost tier; understand billing before upgrading (L7) |
| 23 | https://firebase.google.com/docs/auth/admin/verify-id-tokens | `verifyIdToken` usage; it doesn't check revocation; required header and payload claims (`aud`, `iss`, `sub`, `exp`, `iat`) (L5) |
| 24 | https://firebase.google.com/docs/auth/admin/custom-claims | `setCustomUserClaims`; 1000-byte payload limit; reserved names; claims propagate on the next token and `getIdToken(true)` forces a refresh; use claims for access control only (L6) |
| 25 | https://firebase.google.com/docs/app-check | What App Check does; protected products (Firestore, RTDB, Storage, callable Functions, Auth in preview, among others); complements Auth; debug providers exist (L7) |
| 26 | https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider | `initializeAppCheck` with `ReCaptchaEnterpriseProvider`; `isTokenAutoRefreshEnabled` must be set; assessments above the no-cost quota are charged; review metrics before enforcing (L7, M2 assessment) |
| 27 | https://firebase.google.com/docs/projects/billing/firebase-pricing-plans | Cloud Functions is a Blaze feature with a no-cost quota; Spark behaviour; budget alerts don't cap usage or charges; spend caps recommended for some products, including Cloud Functions (L16, L19) |
| 28 | https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024 | New default buckets need Blaze; since 3 February 2026, Blaze is required to use Cloud Storage for Firebase and keep access to `*.appspot.com` buckets; Spark buckets become inaccessible but data isn't deleted; new buckets are named `PROJECT_ID.firebasestorage.app` (L18). **Conflict:** the pricing-plans page (source 27) lists Cloud Storage as having a no-cost quota on both plans. The course leads with the dated, more specific FAQ statement and notes that Blaze includes a no-cost quota. |
| 29 | https://firebase.google.com/docs/storage/security/rules-conditions | `request.resource.size` and `contentType.matches('image/.*')` validation; owner path example; `service firebase.storage` with `match /b/{bucket}/o` (L18) |
| 30 | https://firebase.google.com/docs/storage/web/download-files | `getDownloadURL`; `getBytes`/`getBlob`/`getStream` allow finer-grained access control via rules (L18) |
| 31 | https://firebase.google.com/docs/functions/firestore-events | v2 Firestore triggers (`onDocumentCreated`, `onDocumentWritten` and others); at-least-once delivery, so make functions idempotent; ordering not guaranteed; infinite-loop warning (L16) |
| 32 | https://firebase.google.com/docs/functions/callable | `onCall`, `request.auth`, `HttpsError`; client `httpsCallable`; non-`HttpsError` errors reach the client as `internal`/`INTERNAL`; enable App Check for callables (L5, L16) |
| 33 | https://firebase.google.com/docs/functions/config-env | `defineSecret`/`defineString`/`defineInt` from `firebase-functions/params`; the `secrets` binding; `.value()` only at runtime; `.env`/`.env.<projectId>` and prompting; `functions:secrets:set`; Secret Manager is paid with a free tier, and secrets are read at cold start; `.secret.local` emulator overrides (L17) |
| 34 | https://firebase.google.com/docs/hosting/manage-hosting-resources | Preview channels expire after 7 days by default and can be set up to 30 days; `--expires` (L19) |
| 35 | https://firebase.google.com/docs/hosting/test-preview-deploy | `firebase hosting:channel:deploy CHANNEL_ID`; preview channels are public (L19) |
| 36 | https://extensions.dev/extensions/firebase/delete-user-data | What Delete User Data does and its scope; installing extensions requires Blaze; "Firebase Extensions will shut down on March 31, 2027" (L19, M5 assessment, final) |
| 37 | npm registry (`npm view firebase-functions version`, `npm view firebase-admin version`), run 2026-12-16 | `firebase-functions` 7.4.1 and `firebase-admin` 14.7.0 were the latest releases, and were used in verification (L16) |
| 38 | `@firebase/auth` 13.5.1 source in `verify/node_modules/@firebase/auth/dist` | The server error `INVALID_LOGIN_CREDENTIALS` maps to `auth/invalid-credential` (L4, M2 assessment) |

Unique sources: **38** (36 official documentation pages, plus the npm registry query and the installed SDK source).

## Verified examples

Everything lives in `/private/tmp/claude-501/s/335189533464/scratchpad/verify/firebase-app-development/`. The tools were `firebase-tools` 15.40.0, `firebase` 13.5.1 and `@firebase/rules-unit-testing` 6.0.0 from `../node_modules`, plus `firebase-functions` 7.4.1 and `firebase-admin` 14.7.0 installed in `functions/`. Java was OpenJDK 21 and the project was `demo-dfa-course`, with no login.

`firebase.json` uses custom ports to avoid clashing with other agents: Firestore 8180, Auth 9199, Storage 9299, Functions 5101, hub 4410 and logging 4510, with the UI disabled. **These are not the defaults.** The lessons state the documented defaults.

Commands:

```bash
PATH=/opt/homebrew/opt/openjdk@21/bin:$PATH npx firebase emulators:exec --only firestore,auth,storage,functions --project demo-dfa-course "node test.mjs"   # 36/36 rules + 26/26 client
PATH=/opt/homebrew/opt/openjdk@21/bin:$PATH npx firebase emulators:exec --only firestore,storage --project demo-dfa-course "node debug.mjs"               # 17/17
```

`functions` was added to the `--only` list (beyond the brief's firestore,auth,storage) so that the trigger and callables could run.

1. **`firestore.rules`**: the capstone rules, used verbatim in L13, L14 and the capstone. `test.mjs` runs 30 Firestore cases with `@firebase/rules-unit-testing` (project `demo-dfa-rules`). They cover owner-only users; notes queries with and without `where` (rules are not filters); board read for members, non-members and admins; board create for self and for another user; a batch board+member create through `getAfter()`; editor self-promotion denied; owner adds a member; member list; task create by editor, viewer and non-member; extra key, bad status, empty title, 201-character title, number title, client timestamp, spoofed `createdBy` and missing key; update OK, createdBy change denied and stale `updatedAt` denied; delete of another's task denied and admin delete. All pass. These back L12, L13, L14 and L15 (including "30 Firestore cases and 6 Storage cases").
2. **`storage.rules`**: 6 Storage cases: owner PNG upload, other user denied, `text/html` denied, more than 2 MiB denied, signed-in read, owner delete. All pass (L18).
3. **`debug.mjs`**: faulty and fixed variants of every rules debug question:
   - D1: `allow write: if request.auth != null` lets Bob write Alice's profile (M4 assessment).
   - D2: `resource.data` on create denies the owner (M4 assessment).
   - D3: the `/{document=**}` catch-all lets Bob read Alice's profile (L12 check and body).
   - D5: `hasAll` lets an extra key through and `hasOnly` blocks it (L14 check; the final's variant uses the same semantics).
   - D6: `request.auth.role` denies admins and `request.auth.token.role` allows them (M2 assessment, L13 body).
   - D7: literal `boardId` versus `$(boardId)` in `exists()` (L13 check).
   - D8: an `allow write` Storage rule using `request.resource.size` denies owner delete, and the emulator logged "Null value error" (L18 check and body).
   - D9: with no `contentType` check, an HTML upload is allowed (L18, M5 assessment).
   - D10: without the immutability condition, `createdBy` can be rewritten (L13, M4 assessment).
   - L12: `request.auth.uid` on a signed-out request is denied.
4. **`client.mjs`**: modular client SDK samples against the emulators, 26/26:
   - placeholder config and `connect*Emulator` (L2, L3);
   - `createUserWithEmailAndPassword`, `signOut`, `signInWithEmailAndPassword` and the `onAuthStateChanged` sequence `[null, user, null, user]`; a failed sign-in doesn't sign the user out (L4);
   - Admin `verifyIdToken`, which returned `aud = demo-dfa-course` and `iss = https://securetoken.google.com/demo-dfa-course` (L5);
   - the `whoAmI` callable; the HTTP `requireUser` pattern, which gave 200 with a Bearer token and 401 with none or a forged token (L5);
   - `setCustomUserClaims`: `getIdTokenResult()` showed no role, and `getIdTokenResult(true)` showed `admin` (L6);
   - `setCustomUserClaims` replaces the whole claims object: setting `{role}` and then `{team}` left only `{"team":"x"}`. This verifies the L6 multi-select option and the L6 body sentence, neither of which is attributed to the docs;
   - the `setRole` callable: non-admin got `functions/permission-denied`, admin succeeded, and a bad role got `functions/invalid-argument` (L6, L16);
   - a batch board and owner member (L10, L13); `serverTimestamp` task creates;
   - `onSnapshot` showing `added:t1, modified:t1` (latency compensation) and `removed:t1` after a status change (L11);
   - `addDoc` with `hasPendingWrites` flags `[false, true, false]` (L8, L11);
   - the `in` + `orderBy` + `limit` query (L9);
   - the idempotent `onTaskCreated` trigger, giving `taskCount` 3 (L10, L16);
   - a `runTransaction` reassign (L10);
   - the real client SDK rejecting an extra field with `permission-denied`;
   - a fan-out `writeBatch` (L10);
   - the `webhook` HTTP function with `defineSecret` from `.secret.local` (401 for a wrong token, 200 for the right one) and `defineInt` from `.env` (L17);
   - a non-`HttpsError` throw reaching the client as `functions/internal` "INTERNAL" (L16);
   - Storage `uploadBytes`, `getDownloadURL` and an HTML upload denied with `storage/unauthorized` (L18);
   - Admin `recursiveDelete` plus `deleteUser` (L19).
5. **`functions/index.js`**: `onTaskCreated` (L16 sample verbatim), `setRole` (L6 sample verbatim), `webhook` (the L17 sample plus a `maxTitleLength` field), `whoAmI` (L5), `api` with `requireUser` (L5 sample) and `boom`.
6. **In-app code exercises**: all 14 JavaScript solutions are executed by `check-backend-cloud-course.mjs` and pass their tests.

### Observed (not from documentation)

- The Auth emulator returned `auth/wrong-password` for a bad password. This is emulator behaviour; production with enumeration protection returns `auth/invalid-credential` (sources 18, 19 and 38). The course tells learners not to rely on the specific code.
- The callable verification log shows `{"app":"MISSING","auth":"VALID"}`, meaning App Check was not configured or enforced locally (L16).
- The CLI warned: "firebase-tools will drop support for Java version < 25 soon in firebase-tools@16". This is an observed CLI warning from firebase-tools 15.40.0. The course doesn't state Java minimums and links the install page instead.

## Not executed

| Item | Reason |
|---|---|
| Composite index requirements (L9 table, the M3 multi-select, the final question) | The emulator doesn't track composite indexes (source 13); our `in` + `orderBy` query ran locally with no index. The claims rest on source 4 |
| Billing of listener reads, rules `get()`/`exists()` reads, the 30-minute re-listen rule and the read totals in worked examples | The emulator doesn't bill. The figures come from sources 2 and 9; the worked-example arithmetic is checked by the L11 exercise tests |
| Rules access-call limits (10/20) | Not exercised; from sources 2 and 6 |
| Production auth error codes under enumeration protection | No real project (see "Observed") |
| `signInWithPopup`/`signInWithRedirect` (L4) | Needs a browser and a real provider; code from source 20 |
| MFA, password policy, Identity Platform upgrade, App Check enforcement and the `initializeAppCheck` sample | Require a real project or reCAPTCHA keys, and some require billing |
| `initializeFirestore` with `persistentLocalCache` (L11) | IndexedDB isn't available in Node; code from source 10 |
| `getIdToken()` Bearer `fetch` from a browser to an Express route (L5 "bad" and "fixed" snippets) | The equivalent was executed as the `api` onRequest function with Node `fetch` |
| JavaScript debug questions: `createBoard` body-UID bug (L5), leaking `onSnapshot` (M3), `touchTask` trigger loop (L16), secret `.value()` at module load (L17), `deleteBoard` missing authorisation (M5) | Illustrative bug patterns. The loop would run indefinitely, and the module-load secret behaviour is from source 33 |
| `firebase use --add`, `firebase deploy --only hosting`, `hosting:channel:deploy --expires 7d`, `functions:secrets:set` | Deploy and real-project commands are prohibited for this work; syntax from sources 33–35 |
| Delete User Data extension | Requires Blaze and a real project; the extension is being shut down (source 36) |
| Preview channel expiry and publicity; budget alerts and spend caps; Storage plan requirements; Secret Manager billing | Account and billing behaviour; from sources 27, 28 and 33–35 |
| Distributed counters (L10 mention) | Mentioned only as a pointer to Firestore best practices; no sample |

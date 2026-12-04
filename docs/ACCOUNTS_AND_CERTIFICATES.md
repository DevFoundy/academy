# Accounts, sync and certificates

## Current state

The integration is fully implemented (`src/services/account.js`, `src/views/account.js`, `firestore.rules`), but it stays **dormant until you configure a Firebase project**. Until then the Academy runs in guest mode. The Account page says that accounts aren't enabled yet, and it still offers export, import and deletion of local data.

## Enabling Google sign-in and sync

1. **Create a project.** In the [Firebase console](https://console.firebase.google.com/), add a project. Google Analytics isn't needed.
2. **Register a web app.** Go to **Project settings → General → Your apps → Web**. Register a web app and skip Hosting. Copy the config object.
3. **Paste the config** into `src/config/firebase-config.js`. Only these keys are needed:

   ```js
   export const FIREBASE_CONFIG = {
     apiKey: "AIza…",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project",
     appId: "1:…:web:…",
   };
   ```

   These values aren't secrets. Firebase web config only identifies the project; access is enforced by the security rules and the authorised-domains list.
4. **Enable Google sign-in.** Go to **Authentication → Sign-in method → Add provider → Google → Enable** and set a support email.
5. **Authorise the domains.** Under **Authentication → Settings → Authorised domains**, add `devfoundy.github.io`. `localhost` is there by default for local testing.
6. **Create the database.** Under **Firestore Database → Create database**, choose production mode and a region near your learners.
7. **Deploy the rules** from this repository. Install the Firebase CLI first if you haven't (`npm i -g firebase-tools`).

   ```bash
   firebase login
   ```

   ```bash
   firebase deploy --only firestore:rules --project your-project
   ```

   You can also paste the contents of `firestore.rules` into **Firestore → Rules** and publish.
8. **Ship it.** Commit the config file and push. Signing in now works on the live site.

### Data model and rules

| Path | Contents | Who can access |
|---|---|---|
| `users/{uid}` | `{ schema: 2, updatedAt, state }`: the learner's progress, notes, bookmarks and self-issued certificates | Only the signed-in owner (read, write, delete). Writes are shape-checked. |
| `certificates/{certId}` | Server-verified certificate records | Public read. **No client writes.** |

### Sync behaviour

- **On sign-in:** the account copy and this device's copy are merged field by field (`mergeStates`). Guest progress migrates into the account and nothing newer is lost.
- **Local changes:** pushed about 1.5 s after the last change.
- **Other devices:** their changes arrive through a snapshot listener and are merged in.
- **Offline:** progress is always saved locally first. Sync errors show on the Account page and never block learning.

### Export and deletion

- **Export:** a JSON file containing everything stored.
- **Import:** merges a JSON export into the current state.
- **Delete:** with an account, this deletes `users/{uid}` and then the Firebase Auth user (re-authenticating if Firebase requires it), then clears local data. Without an account, it clears local data only.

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

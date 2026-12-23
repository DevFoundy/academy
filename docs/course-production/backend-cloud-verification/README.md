# Backend and cloud verification builds

These are the reference builds the course authors used before publication on 2026-12-23. They record what was tested then. They are not the current course code.

The December 2026 curriculum audit corrected the four courses afterwards, and these folders were not updated to match. Known differences:

- `firebase-app-development`: `firestore.rules` and `storage.rules` hold the earlier policy. The rules in the course replaced it and were run against the Firestore emulator during the audit.
- `cloudflare-workers-edge`: the shortener uses the deprecated `unstable_dev` and does not send the `WWW-Authenticate` header that the capstone now asks for.
- `rest-api-design`: still has the idempotency and webhook code that could book twice and accept a replayed event. The course has the corrected versions.

Copy code from the course, not from here.

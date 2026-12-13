# Design refinement (Academy 2.0 pass)

Evolution, not rebrand. The Academy tokens already derive from the main DevFoundy site (paper `#faf8f1`, ink `#212023`, studio blue `#3339a9`, orange mark, Helvetica display, Iowan serif italics, mono labels; dark `#1a191e`). Those are untouched.

## Changes in this pass
- **Account menu** (`src/components/account-menu.js`): the signed-in chip is now a keyboard-operable menu (My learning, Account & data, Sync now, Sign out) showing email and sync state with a colour + text indicator. Uses the existing `account.signOut()` / `syncNow()` flows.
- **Offline banner**: a polite `role="status"` bar when the browser goes offline; progress still saves locally.
- **Prose spacing bug**: `.prose p { margin: 0 }` out-ranked the sibling rule, so a paragraph after a list or heading had no gap. Fixed.
- **Mobile lesson bar**: course title (always truncated) hidden under 560px; Contents / Notes buttons share the bar with icons.
- **Performance**: sticky headers no longer use `backdrop-filter` blur (solid paper); off-screen course cards use `content-visibility: auto` (catalogue is 70+ cards).
- **Tokens**: motion (`--dur-*`) and spacing (`--space-*`) scales; `forced-colors` support.

## Not done (remaining)
Catalogue pagination/virtual list, certificate redesign, lab/assessment visual pass, full axe/Lighthouse audit, and live signed-in verification (needs a real Google sign-in; covered only by `tests/sync.test.mjs`).

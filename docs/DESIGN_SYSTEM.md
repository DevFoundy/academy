# Design system

The rules behind the Academy interface. Tokens are in `assets/css/tokens.css`; shared parts are in `assets/css/components.css`, `src/components/ui.js` and `src/components/bloom.js`.

## Idea

DevFoundy's mark is an eight-armed asterisk, and the mascot is that mark with a face. The Academy uses the same shape to show learning: **the bloom**. A course is a flower with eight petals that fill as you learn. A week is a flower with seven, one per day. Petals only ever fill.

The arm of the mark is a capsule, so buttons, bars, chips and tabs are capsules too.

## Colour

| Role | Token | Rule |
| --- | --- | --- |
| Next step, progress | `--orange` | One `.btn-primary` per view. Text on orange is always ink (`#1d1a1f`); white on it fails AA. |
| Orange as text | `--orange-text` | Only this token, never `--orange`, for small text. |
| Quiet highlight | `--orange-soft` | Selected rows, today, current lesson. |
| Links, focus, code | `--blue` | Not for progress or main buttons. |
| Ground, surface | `--paper`, `--surface`, `--panel` | Neutral stone and white. |
| Subjects | `--school-*` | Cover art and subject swatches only. |

Both themes must reach WCAG AA. Colour never carries meaning alone.

## Type

One self-hosted variable family, Archivo (SIL OFL, `assets/fonts/`). Contrast comes from width and weight: headings are wide (`font-stretch: var(--wide)`) and heavy, reading text is normal width at 400. Monospace is for code only. Sentence case everywhere: no all-caps labels, no italic accent words, no small label above every heading.

Reading text is at least 17px with a line length of 60 to 72 characters. Nothing is smaller than 12px.

## Layout

- Lead with one next action. Counts support it; they are not the headline.
- Prefer one strong composition with rows and rules to a grid of equal cards.
- Radius: `--radius` for inputs and code, `--radius-lg` for surfaces, `--pill` for controls. Don't nest cards.
- Every page works at 360px with no sideways scroll. Touch targets are at least 44px on touch layouts.
- Phones have a bottom tab bar (`.tabbar`) except in lessons, which have their own bar.

## Motion

One meaningful movement per event: a petal filling, an answer settling. 120 to 500 ms, `--ease`. Everything collapses under `prefers-reduced-motion`. Nothing loops except a loader and the mascot.

## Dialogs

Use a native `<dialog>` with `showModal()`: it keeps focus inside, closes on Escape and gives focus back. When the content is a message, put focus on its title, not on the first button, so that phones and screen readers start at the top. Let the whole dialog scroll on short screens. Animate with transitions and `@starting-style`, never by delaying `close()`. See `dialog.founder-note` in `components.css`.

## Words

Plain, specific, sentence case. Buttons say what happens ("Resume lesson 8", not "Go"). Errors say what happened and what to do. Progress language is never punitive: no "you lost your streak", no countdowns, no guilt.

## States

Each data view needs: loading (skeleton shapes or the mascot loader), empty (what goes here and one action), error (what failed and a retry), offline (what still works), and signed-out where it differs.

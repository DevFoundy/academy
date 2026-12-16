# Version-dependent frontend facts (verified 2026-12-16)

Method: every claim below was read on the cited page on 2026-12-16 (WebFetch or curl). Items not found on an official page are marked **UNCONFIRMED**. npm check (`npm view`, 2026-12-16): react 19.3.1, typescript 7.0.2 (`bin` = `{ tsc }` only).

---

## 1. React

### Version timeline
| Version | Date | Source |
|---|---|---|
| 19.0.0 | 5 Dec 2024 | https://react.dev/blog/2024/12/05/react-19 |
| 19.1.0 | 28 Mar 2025 | https://raw.githubusercontent.com/react/react/main/CHANGELOG.md (also listed at https://react.dev/versions) |
| 19.2.0 | 1 Oct 2025 | https://react.dev/blog/2025/10/01/react-19-2 |
| 19.3.0 | 9 Sep 2026 | https://react.dev/blog/2026/09/09/react-19-3 |
| React Compiler 1.0 | 7 Oct 2025 | https://react.dev/blog/2025/10/07/react-compiler-1 |

- react.dev/versions: "Latest version: 19.3"; react.dev documents the latest version only. https://react.dev/versions
- The changelog repo is now `github.com/react/react` (links on react.dev/versions point there).
- **19.3.1** (current npm): not present in CHANGELOG.md (top entry is 19.3.0) nor on react.dev/versions. Contents of 19.3.1: **UNCONFIRMED**.
- Security: 3 Dec 2025 critical unauthenticated RCE in React Server Components, fixed in 19.0.1 / 19.1.2 / 19.2.1; 11 Dec 2025 follow-up DoS + source-code-exposure advisory (patches 19.x.2/19.x.3); further RSC hardening patches through 19.2.7 / 19.1.8 / 19.0.7 (1 Jun 2026). https://react.dev/blog (posts /blog/2025/12/03/critical-security-vulnerability-in-react-server-components and /blog/2025/12/11/denial-of-service-and-source-code-exposure-in-react-server-components) and CHANGELOG.md.
- React Foundation launched under the Linux Foundation, 24 Feb 2026. Create React App sunset post 14 Feb 2025. https://react.dev/blog

### 19.0 (https://react.dev/blog/2024/12/05/react-19)
- **Actions**: async functions used in transitions; React manages pending state, errors, optimistic updates, sequential requests.
- **useActionState** returns `[state, submitAction, isPending]`; replaces Canary `ReactDOM.useFormState` (deprecated).
- **`<form action={fn}>`**, `formAction` on `<input>`/`<button>`; uncontrolled forms auto-reset after success; `requestFormReset` API.
- **useFormStatus** (from `react-dom`) reads parent form pending state.
- **useOptimistic** for optimistic UI during async requests.
- **use()** reads promises (suspends) and context; may be called conditionally; promises created during render not supported.
- **ref as a prop** for function components; `forwardRef` "will be deprecated in a future version".
- **`<Context value>` as provider**; `Context.Provider` "will be deprecated in a future version".
- Ref callback cleanup functions (TS rejects implicit returns from ref callbacks).
- `useDeferredValue(value, initialValue)`.
- Document metadata (`<title>`, `<meta>`, `<link>`) hoisted to `<head>`; stylesheet `precedence`; async scripts dedupe; `preload`/`preinit`/`preconnect`/`prefetchDNS`.
- Full custom elements support; Server Components and Server Actions stable; `react-dom/static` `prerender`.
- Hydration errors: single diff error; root options `onCaughtError`, `onUncaughtError`, `onRecoverableError`.

### 19.0 removals/breaking (https://react.dev/blog/2024/04/25/react-19-upgrade-guide)
- Removed: `propTypes` and `defaultProps` on function components (class `defaultProps` still work; propTypes silently ignored), legacy context (`contextTypes`/`getChildContext`), string refs, module pattern factories, `React.createFactory`, `react-test-renderer/shallow`, `act` from `react-dom/test-utils` (use `act` from `react`), `ReactDOM.render`, `ReactDOM.hydrate`, `unmountComponentAtNode`, `ReactDOM.findDOMNode`.
- Deprecated: `element.ref` (use `element.props.ref`), `react-test-renderer`, `MutableRefObject`.
- Modern JSX transform required.
- StrictMode: during double render, `useMemo`/`useCallback` reuse first-render results; ref callbacks double-invoked on initial mount.
- TypeScript (@types/react 19): `useRef` requires an argument; ref callbacks can't implicitly return; `ReactElement["props"]` is `unknown` not `any`; global `JSX` namespace replaced by `React.JSX`. Codemod: `npx types-react-codemod@latest preset-19`.

### 19.1 (CHANGELOG.md, 19.1.0 section)
- **Owner Stack** + `captureOwnerStack()` (dev-only).
- Suspense boundaries usable anywhere (client, server, hydration), hydration scheduling improvements.
- `useId` format changed `:r123:` -> `«r123»`.
- Dev warning for null/undefined returned from effect creation; `React.act` not available in production builds; `<dialog>` `beforetoggle`/`toggle` events; HTML comments no longer allowed as DOM container; `react-server-dom-parcel` added.
- 19.1 has no react.dev blog post (only changelog) - confirmed via https://react.dev/versions blog list.

### 19.2 (https://react.dev/blog/2025/10/01/react-19-2)
- **`<Activity mode="visible|hidden">`**: hidden = children hidden, effects unmounted, updates deferred; state preserved.
- **useEffectEvent**: extract non-reactive "event" logic out of Effects; not listed in deps; "only for logic that is conceptually an event".
- **cacheSignal** (RSC only): signal when the `cache()` lifetime ends.
- **Performance Tracks** (Scheduler + Components tracks in Chrome DevTools).
- React DOM **Partial Pre-rendering**: `prerender` returns `prelude` + `postponed`; `resume`, `resumeAndPrerender` (+ Node stream variants).
- SSR batches Suspense boundary reveals; Web Streams APIs available in Node (Node Streams still recommended).
- `eslint-plugin-react-hooks` v6: flat config default in `recommended`; legacy = `recommended-legacy`.
- `useId` prefix now `_r_` (valid for `view-transition-name` and XML names).

### 19.3 (https://react.dev/blog/2026/09/09/react-19-3 + CHANGELOG.md 19.3.0)
- **`<ViewTransition>` now stable** + **`addTransitionType`**. Animates on Transitions (`startTransition`, Suspense reveal, `useDeferredValue`), not urgent updates. Types: enter/exit/update/share. DOM only for now.
- **Fragment refs stable**: `<Fragment ref>` gives a `FragmentInstance` (addEventListener, focus/focusLast/blur, observeUsing, getClientRects, scrollIntoView, ...).
- **`browser()`** (react-dom): `use(browser())` opts a subtree out of SSR (suspends on server, not in browser); `onBrowserBailout` server option.
- **Trusted Types** integration.
- Server Components can render `<Context value>` imported from a `'use client'` module directly.
- Transitions render independently (a slow one no longer blocks unrelated ones).
- StrictMode: effects now double-invoked during hydration too (matching client roots); also after Fast Refresh.
- Fix: `useSyncExternalStore` no longer misses mutations while an `<Activity>` is hidden.
- Dev warning for conditional `use()` unblocking; `onFullscreenChange`/`onFullscreenError`; `submitter` in submit events; `onReset` fires on auto form reset.
- Blog post mentions no deprecations and no React Compiler changes.

### React Compiler
- **v1.0 stable, 7 Oct 2025**, "production-ready"; works with React and React Native; compatible with **React 17+** (17/18 need `target` config + `react-compiler-runtime`). https://react.dev/blog/2025/10/07/react-compiler-1
- Enable: `npm install -D babel-plugin-react-compiler@latest`; Babel plugin must run first. Vite with `@vitejs/plugin-react` 6.0.0+: `@rolldown/plugin-babel` + `reactCompilerPreset()` (6.0 removed inline `babel` option). Next.js: `reactCompiler` config option. Expo SDK 54+ enabled by default. swc plugin experimental. Verify via "Memo ✨" badge in React DevTools. Opt-out directive: `"use no memo"`. https://react.dev/learn/react-compiler/installation
- Lint: compiler-powered rules live in `eslint-plugin-react-hooks` (`recommended` / `recommended-latest`); `eslint-plugin-react-compiler` should be removed. https://react.dev/blog/2025/10/07/react-compiler-1
- useMemo/useCallback/memo guidance: new code - rely on the compiler, use `useMemo`/`useCallback` as escape hatches (e.g. effect dependencies); existing code - leave memoization in place or test carefully before removing (removal can change compiler output). Pin exact version if test coverage is low. https://react.dev/blog/2025/10/07/react-compiler-1
- react.dev/learn/react-compiler: compiler "eliminat[es] the need for manual useMemo, useCallback, and React.memo". https://react.dev/learn/react-compiler
- useMemo reference callout: compiler "automatically memoizes values and functions, reducing the need for manual useMemo calls". https://react.dev/reference/react/useMemo

### StrictMode (https://react.dev/reference/react/StrictMode)
- Dev only: extra render of pure functions, one extra setup+cleanup cycle for every Effect, one extra setup+cleanup for every callback ref, deprecated API warnings. "All of these checks are development-only and do not impact the production build." No opt-out inside a StrictMode tree.
- 19.0: memo reuse during double render (upgrade guide). 19.3: effects double-invoked during hydration (19.3 post).

### useSyncExternalStore (https://react.dev/reference/react/useSyncExternalStore)
- Prefer `useState`/`useReducer`; uSES "is mostly useful if you need to integrate with existing non-React code" (third-party stores, browser APIs e.g. `navigator.onLine`).
- `useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?)`; omitting `getServerSnapshot` makes server rendering throw.
- `getSnapshot` must return a cached/immutable value (else "should be cached" error / infinite loop); a new `subscribe` identity causes resubscribe (define outside component or `useCallback`); store mutations during a Transition fall back to blocking; don't suspend on store values. Wrap in a custom hook.

---

## 2. TypeScript

### TypeScript 6.0 - announced 23 Mar 2026 (https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/)
Bridge release between 5.9 and 7.0; last JS-based compiler.
- **New defaults**: `strict: true`; `module: esnext`; `target`: latest ES (currently `es2025`); `noUncheckedSideEffectImports: true`; `libReplacement: false`; `rootDir` = directory containing tsconfig.json; `types: []` (was all `@types/*`; `"types": ["*"]` restores old behavior).
- **Deprecated (error, silence with `"ignoreDeprecations": "6.0"`, removed in 7.0)**: `target: es5` (min ES2015); `--downlevelIteration`; `--moduleResolution node`/`node10`; `--baseUrl` (no longer a lookup root; prefix `paths`); `esModuleInterop: false` and `allowSyntheticDefaultImports: false`; `alwaysStrict: false`; import `asserts` (use `with`); `module` keyword for namespaces; `/// <reference no-default-lib>`.
- **Removed**: `--moduleResolution classic`; `--outFile`; `--module amd|umd|system|none`; `tsc file.ts` inside a folder with tsconfig.json errors (TS5112) unless `--ignoreConfig`.
- **Lib**: `dom.iterable`/`dom.asynciterable` merged into `dom`; `es2025` target/lib (RegExp.escape, Promise.try, Iterator helpers, Set methods); Temporal types (`esnext.temporal`); `Map.getOrInsert[Computed]`.
- Other: `#/` subpath imports under nodenext/bundler; `bundler` + `module commonjs` allowed; `--stableTypeOrdering` (matches 7.0 ordering; up to 25% slower).
- Release notes page also exists: https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html (200).

### TypeScript 7.0 - 8 Jul 2026 (https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)
- Native port of the compiler to **Go**; ~10x faster (8x-12x typical full builds; vscode 125.7s -> 10.6s); memory 6-26% lower. Beta 21 Apr 2026, RC 18 Jun 2026 (search result listing on devblogs).
- Install: `npm install -D typescript`; binary is still **`tsc`** (npm registry `bin` for 7.0.2 = `tsc` only). Earlier previews were `@typescript/native-preview`; nightlies return as `typescript@next`. "tsgo" binary name: not mentioned in the post.
- Parallelism: `--checkers` (default 4), `--builders` (with `--build`), `--singleThreaded`; `--checkers`/`--builders` labelled experimental. Watch mode rebuilt on a Go port of Parcel's watcher.
- Compatibility: designed to match 6.0 type-checking/CLI; code clean under 6.0 with `stableTypeOrdering` on and no `ignoreDeprecations` should compile identically. Everything deprecated in 6.0 is a hard error. `stableTypeOrdering` always on. Template-literal inference now treats Unicode code points as single units (breaking). JS/JSDoc support reworked (e.g. `@enum`, Closure function types dropped).
- **No API in 7.0**; 7.1 expected to ship "a new (and different) API". `@typescript/typescript6` provides `tsc6` and the 6.0 API for tools (e.g. typescript-eslint) via npm aliases.
- Editor: LSP-based language server; VS Code extension `TypeScriptTeam.native-preview` (built-in VS Code support "in the coming weeks" as of July); Vue, MDX, Astro, Svelte embedded tooling must stay on TS 6.0 for now; Angular template checking on 6.0.
- Differences catalogue: `CHANGES.md` in the typescript-go repo (not read: **UNCONFIRMED** details).
- No typescriptlang.org 7.0 release-notes page: https://www.typescriptlang.org/docs/handbook/release-notes/typescript-7-0.html returns **404**.

### Feature history
| Feature | Version | URL |
|---|---|---|
| `satisfies` - validate an expression's type without changing its inferred type | 4.9 | https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html |
| `const` type parameters (`<const T>`) - const-like inference without `as const`; use `readonly` constraints | 5.0 | https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html |
| Also 5.0: standard decorators, `--verbatimModuleSyntax`, `--moduleResolution bundler`, `allowImportingTsExtensions` (needs noEmit/emitDeclarationOnly) | 5.0 | same |
| `NoInfer<T>`; preserved narrowing in closures after last assignment; `Object.groupBy`/`Map.groupBy` types | 5.4 | https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-4.html |
| Inferred type predicates (no explicit return type, single return, no param mutation, boolean tied to param refinement; e.g. `.filter(x => x !== undefined)`); constant indexed access narrowing; `--isolatedDeclarations` | 5.5 | https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html |
| `--erasableSyntaxOnly` - errors on enums, namespaces/modules with runtime code, parameter properties, `import =`/`export =`; motivated by Node 23.6 unflagging type stripping; pair with `--verbatimModuleSyntax`; also `--module node18` | 5.8 | https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-8.html |

### Node.js native type stripping (https://nodejs.org/api/typescript.html - official Node docs, outside the requested domain list)
- History: added v22.6.0; `--experimental-transform-types` v22.7.0; **enabled by default v23.6.0 / v22.18.0**; no experimental warning v24.3.0 / v22.18.0; **stable v25.2.0 / v24.12.0**; `--experimental-transform-types` removed v26.0.0. Disable with `--no-strip-types`.
- Unsupported: `enum`, `namespace` with runtime code, parameter properties, import aliases; decorators (parse error); tsconfig `paths` (use `#` subpath imports); `.tsx`; TS in REPL/`--check`/inspect. tsconfig.json not read; no type checking; explicit `.ts` extensions required; `import type` required for types; files in `node_modules` refused (except `--experimental-strip-private-modules` for private packages).
- Recommended tsconfig: `noEmit`, `target: esnext`, `module: nodenext`, `rewriteRelativeImportExtensions`, `erasableSyntaxOnly`, `verbatimModuleSyntax`.

---

## 3. Accessibility

### WCAG 2.2
- W3C Recommendation first published 5 Oct 2023 (https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/); current TR version dated **12 Dec 2024** (https://www.w3.org/TR/WCAG22/, "This version" = /TR/2024/REC-WCAG22-20241212/).
- 9 new SC (https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/):

| SC | Name | Level |
|---|---|---|
| 2.4.11 | Focus Not Obscured (Minimum) | AA |
| 2.4.12 | Focus Not Obscured (Enhanced) | AAA |
| 2.4.13 | Focus Appearance | AAA |
| 2.5.7 | Dragging Movements | AA |
| 2.5.8 | Target Size (Minimum) | AA |
| 3.2.6 | Consistent Help | A |
| 3.3.7 | Redundant Entry | A |
| 3.3.8 | Accessible Authentication (Minimum) | AA |
| 3.3.9 | Accessible Authentication (Enhanced) | AAA |

- "4.1.1 Parsing is obsolete and removed from WCAG 2.2" (new-in-22 page); TR TOC labels it "4.1.1 Parsing (Obsolete and removed)"; Understanding page: "Assistive technology no longer has any need to directly parse HTML." https://www.w3.org/WAI/WCAG22/Understanding/parsing.html
- ISO status of WCAG 2.2: **UNCONFIRMED** (not on pages read).

### WCAG 3
- Still a **W3C Working Draft**, latest dated **10 Sep 2026** (https://www.w3.org/TR/wcag-3.0/). Intro page (updated 16 Nov 2026): "not expected to be a completed W3C standard for a few more years"; "WCAG 3 will not supersede WCAG 2 and WCAG 2 will not be deprecated for several years after WCAG 3 is finalized." https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/

### ARIA
- APG: https://www.w3.org/WAI/ARIA/apg/ (sections: Patterns, Practices). "No ARIA is better than Bad ARIA" section is at https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/ (it does not itself state the first rule).
- First rule of ARIA use (https://www.w3.org/TR/using-aria/): "If you can use a native HTML element or attribute with the semantics and behavior you require already built in, instead of re-purposing an element and adding an ARIA role, state or property to make it accessible, then do so."
- **Caveat**: "Using ARIA" is now a **W3C Discontinued Draft (24 Feb 2026)**, no longer maintained; the page points to APG for current guidance. Cite it as historical/still-quoted guidance.

---

## 4. Core Web Vitals
- Metrics (all Stable): LCP, INP, CLS. https://web.dev/articles/vitals (last updated 31 Oct 2024)
- Thresholds (75th percentile of page loads, segmented mobile/desktop; must pass all three):
  - LCP good <= 2.5 s, poor > 4.0 s - https://web.dev/articles/lcp (updated 4 Sep 2025)
  - INP good <= 200 ms, poor > 500 ms - https://web.dev/articles/inp (updated 2 Sep 2025)
  - CLS good <= 0.1, poor > 0.25 - https://web.dev/articles/cls
- INP: longest interaction ignoring outliers (one highest ignored per 50 interactions); counts click, tap, keypress (not hover/scroll/zoom). https://web.dev/articles/inp
- INP replaced FID on **12 March 2024**; FID removed from Search Console that day, 6-month deprecation in PSI/CrUX. https://web.dev/blog/inp-cwv-march-12
- Lifecycle: experimental -> pending (min 6 months) -> stable; stable metrics change at most once per year. https://web.dev/articles/vitals
- 2025-2026:
  - **LCP and INP Baseline Newly available** with Safari 26.2 (12 Dec 2025), post dated 17 Dec 2025; CLS still Chromium-only, proposed for Interop 2026. https://web.dev/blog/lcp-and-inp-are-now-baseline-newly-available
  - CrUX: Sep 2026 release added experimental LCP/INP/CLS variants incl. soft-navigation metrics; Oct/Nov 2026 added FCP + navigation types; soft navigations planned for inclusion from **May 2027**. No threshold changes. https://developer.chrome.com/docs/crux/release-notes

---

## 5. Baseline (MDN badges read 2026-12-16)
Definitions (https://web.dev/baseline): Newly available = supported in all core browsers (Chrome, Edge, Firefox, Safari, desktop + mobile); Widely available = 30 months after newly interoperable date; "Baseline YYYY" = year it became Newly available.

| Feature | MDN badge | Newly-available date (MDN text "available across browsers since") | MDN URL |
|---|---|---|---|
| Container size queries (`@container`) | Widely available (* partial) | Feb 2023 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@container |
| `:has()` | Widely available | Dec 2023 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has |
| `@layer` | Widely available | Mar 2022 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer |
| `oklch()` | Widely available (*) | May 2023 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch |
| `color-mix()` | Widely available (*) | May 2023 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix |
| Subgrid | Widely available | Sep 2023 | https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid |
| Same-document view transitions (`document.startViewTransition`) | **Baseline 2025 Newly available** | 2025 | https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition |
| Cross-document `@view-transition` | Baseline 2026 Newly available | 2026 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@view-transition |
| `popover` attribute | Widely available (*) | Apr 2024 | https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover |
| Anchor positioning (`anchor-name`, `position-anchor`) | **Baseline 2026 Newly available** (anchor-name * partial) | 2026 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/anchor-name |
| `field-sizing` | **Baseline 2026 Newly available** | 2026 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/field-sizing |
| `prefers-reduced-motion` | Widely available | Jan 2020 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion |
| `:focus-visible` | Widely available | Mar 2022 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible |
| `content-visibility` | **Baseline 2024 Newly available** (*) | 2024 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility |
| Scroll-driven animations (`animation-timeline`) | **Baseline 2026 Newly available** | 2026 | https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline |

Notes: MDN guide pages (View_Transition_API, Anchor_positioning, Scroll-driven_animations) carry no badge; use the property/method pages above. Exact month for 2024-2026 Newly-available items: **UNCONFIRMED** (MDN badge shows year only). "*" = MDN note "Some parts of this feature may have varying levels of support". MDN URLs have moved to `/Web/CSS/Reference/...` and `/Web/CSS/Guides/...`; old paths redirect (e.g. CSS_containment/Container_queries -> /Web/CSS/Guides/Containment/Container_queries).

---

## 6. URL checks (curl -sIL, 2026-12-16)
| URL | Status |
|---|---|
| https://react.dev/reference/react | 200 |
| https://react.dev/learn | 200 |
| https://react.dev/learn/you-might-not-need-an-effect | 200 |
| https://react.dev/reference/react/useSyncExternalStore | 200 |
| https://react.dev/learn/react-compiler | 200 |
| https://www.typescriptlang.org/docs/handbook/intro.html | 200 |
| https://www.typescriptlang.org/tsconfig/ | 200 |
| https://www.typescriptlang.org/docs/handbook/2/narrowing.html | 200 |
| https://www.w3.org/TR/WCAG22/ | 200 |
| https://www.w3.org/WAI/WCAG22/quickref/ | 200 |
| https://www.w3.org/WAI/ARIA/apg/ | 200 |
| https://web.dev/articles/vitals | 200 |
| https://web.dev/articles/inp | 200 |
| https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries | 200 after 1 redirect -> https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries (use the new URL) |
| https://web.dev/baseline | 200 |
| https://www.w3.org/WAI/standards-guidelines/act/rules/ | 200 |
| https://www.designtokens.org/ | 200 |
| https://developer.mozilla.org/en-US/docs/Web/Performance | 200 |
| Extra: https://react.dev/reference/react/{Activity,useEffectEvent,cacheSignal,ViewTransition,Fragment}, https://react.dev/reference/react-dom/browser, https://www.w3.org/TR/wcag-3.0/, https://web.dev/blog/inp-cwv-march-12, typescript-6-0 release notes | 200 |
| https://www.typescriptlang.org/docs/handbook/release-notes/typescript-7-0.html | **404** |

### Design Tokens (W3C DTCG)
- **Yes: first stable version 2025.10, published 28 Oct 2025.** https://www.designtokens.org/technical-reports/ and announcement https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/
- Modules: Format https://www.designtokens.org/TR/2025.10/format/, Color https://www.designtokens.org/TR/2025.10/color/, Resolver https://www.designtokens.org/TR/2025.10/resolver/
- Status: "Final Community Group Report", 28 Oct 2025; "It is not a W3C Standard nor is it on the W3C Standards Track"; "considered stable". https://www.designtokens.org/TR/2025.10/
- No version newer than 2025.10 listed; living draft at https://www.designtokens.org/TR/drafts/ (experimental). Format module recommends extensions `.tokens` and `.tokens.json`; media type SHOULD be `application/design-tokens+json` (MAY use `application/json`). https://www.designtokens.org/TR/2025.10/format/

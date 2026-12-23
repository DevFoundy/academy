export default {
  id: "web-accessibility-performance",
  version: 1,
  status: "published",
  title: "Web Accessibility and Performance Engineering",
  subtitle: "Build interfaces that everyone can use and every device can run fast",
  summary: "An engineering course in WCAG 2.2 AA accessibility and Core Web Vitals: the accessibility tree, focus management, live regions, inclusive visual design, rendering, measurement and optimisation, ending in a full audit and remediation.",
  description: `Accessibility and performance fail in the same places: a page that only works with a mouse, a screen and a fast phone. This course treats both as engineering disciplines with standards, measurements and repeatable fixes. You learn how browsers expose your markup to assistive technology through the accessibility tree, what WCAG 2.2 Level AA actually requires, and how to build keyboard-operable dialogs, forms, live regions and custom widgets that behave like their native equivalents.

The second half moves to speed. You learn how a browser turns bytes into pixels, what Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift measure, how lab and field data differ, and how to set and enforce a performance budget. You then fix real causes: oversized images, render-blocking fonts, long JavaScript tasks, layout shifts and poor caching.

Every module has runnable exercises that grade your code in the browser: contrast maths, percentile and session-window calculations, roving tabindex logic, budget checks and accessible markup. The capstone is a portfolio-ready audit and remediation of a community events page, with a WCAG 2.2 AA report, test scripts, before-and-after metrics and a CI plan.

You should already build pages with HTML, CSS and JavaScript. Basics such as alt text, headings and labels are covered in [HTML and CSS Foundations](#/course/html-css-foundations) and, for educators, [Digital Classroom Accessibility](#/course/digital-classroom-accessibility); this course goes further and deeper. Some worked examples use React with TypeScript.`,
  school: "programming",
  level: "advanced",
  audience: "Frontend developers who ship production interfaces and want to meet WCAG 2.2 AA and Core Web Vitals with evidence, not guesswork.",
  updated: "2026-12",
  tags: [
    "accessibility",
    "a11y",
    "wcag",
    "aria",
    "performance",
    "core web vitals",
    "lcp",
    "inp",
    "cls",
    "focus management",
    "lighthouse",
    "axe-core",
  ],
  skills: [
    "Audit an interface against WCAG 2.2 Level AA and record evidence-based findings",
    "Build keyboard-operable dialogs, forms, live regions and APG widget patterns",
    "Design for contrast, reflow, reduced motion and target size",
    "Measure LCP, INP and CLS in the lab and the field and interpret p75 data",
    "Diagnose and fix slow loading, long tasks and layout shifts",
    "Set performance budgets and enforce accessibility and performance checks in CI",
  ],
  objectives: [
    "Explain how markup becomes the accessibility tree and which name, role, value and state each control exposes",
    "Apply WCAG 2.2 Level AA criteria, including the nine criteria new in 2.2, to real components",
    "Manage focus correctly for dialogs, route changes and composite widgets, and announce dynamic changes with status messages",
    "Interpret Core Web Vitals thresholds at the 75th percentile and distinguish lab data from field data",
    "Remove the main causes of slow LCP, poor INP and high CLS with targeted, measurable changes",
    "Run a combined accessibility and performance audit and turn it into a prioritised remediation plan and CI gate",
  ],
  prerequisites: {
    courses: ["html-css-foundations", "javascript-fundamentals"],
    knowledge: [
      "Builds web pages with HTML, CSS and JavaScript",
      "Can read React function components that use hooks (useState, useEffect, useRef) and basic TypeScript types",
      "Can use browser developer tools to inspect elements and network requests",
    ],
  },
  resources: [
    {
      title: "Web Content Accessibility Guidelines (WCAG) 2.2",
      url: "https://www.w3.org/TR/WCAG22/",
      note: "The W3C Recommendation, current version dated 12 December 2024",
    },
    {
      title: "How to Meet WCAG (Quick Reference)",
      url: "https://www.w3.org/WAI/WCAG22/quickref/",
      note: "Filterable list of success criteria with techniques",
    },
    {
      title: "ARIA Authoring Practices Guide (APG)",
      url: "https://www.w3.org/WAI/ARIA/apg/",
      note: "Keyboard and ARIA patterns for custom widgets",
    },
    {
      title: "Web Vitals",
      url: "https://web.dev/articles/vitals",
      note: "Definitions and thresholds for LCP, INP and CLS",
    },
    {
      title: "MDN: Web performance",
      url: "https://developer.mozilla.org/en-US/docs/Web/Performance",
      note: "Reference guides for loading, rendering and measurement APIs",
    },
    {
      title: "ACT Rules",
      url: "https://www.w3.org/WAI/standards-guidelines/act/rules/",
      note: "W3C rules that describe how automated and manual tests check WCAG",
    },
  ],
  glossary: [
    {
      term: "Accessibility tree",
      definition: "The structure a browser builds from the DOM and CSS and exposes to assistive technology through platform accessibility APIs.",
    },
    {
      term: "Accessible name",
      definition: "The text assistive technology announces to identify an element, computed from content, labels or ARIA attributes.",
    },
    {
      term: "Success criterion (SC)",
      definition: "A testable WCAG requirement at Level A, AA or AAA, such as 2.4.11 Focus Not Obscured (Minimum).",
    },
    {
      term: "Conformance",
      definition: "A claim that complete pages meet every success criterion at a chosen level, including all lower levels.",
    },
    {
      term: "Roving tabindex",
      definition: "A technique where only one item in a composite widget has tabindex=\"0\" and arrow keys move focus between items.",
    },
    {
      term: "Live region",
      definition: "An element whose content changes are announced by screen readers without moving focus, set with role=\"status\", role=\"alert\" or aria-live.",
    },
    {
      term: "Reflow",
      definition: "Presenting content in one column without two-dimensional scrolling at a width equivalent to 320 CSS pixels.",
    },
    {
      term: "Largest Contentful Paint (LCP)",
      definition: "The time from navigation start until the largest image or text block in the viewport is rendered.",
    },
    {
      term: "Interaction to Next Paint (INP)",
      definition: "A responsiveness metric: roughly the longest delay between a click, tap or key press and the next frame, across a page visit.",
    },
    {
      term: "Cumulative Layout Shift (CLS)",
      definition: "The largest burst of unexpected layout-shift scores during a page's life, grouped into session windows.",
    },
    {
      term: "75th percentile (p75)",
      definition: "The value that 75% of measured page loads meet or beat; Core Web Vitals are assessed at this point.",
    },
    {
      term: "Field data",
      definition: "Measurements from real users on real devices and networks, also called real-user monitoring (RUM).",
    },
    {
      term: "Lab data",
      definition: "Measurements from a controlled, repeatable test run, such as Lighthouse or a DevTools performance trace.",
    },
    {
      term: "Long task",
      definition: "A main-thread task that runs for more than 50 milliseconds and can delay responses to input.",
    },
    {
      term: "Performance budget",
      definition: "An agreed limit on a metric or resource size that a build must not exceed.",
    },
    {
      term: "Render-blocking resource",
      definition: "A stylesheet or synchronous script the browser must fetch and process before it can render content.",
    },
  ],
  modules: [
    {
      id: "accessibility-engineering-foundations",
      title: "Accessibility engineering foundations",
      summary: "How browsers expose your markup to assistive technology, what WCAG 2.2 requires, when ARIA helps, and how to test honestly.",
      lessons: [
        {
          id: "accessibility-tree",
          title: "Disability, assistive technology and the accessibility tree",
          objectives: [
            "Describe disability as a mismatch between a person and an interface's demands",
            "Explain how the DOM becomes the accessibility tree and what name, role, value and state mean",
            "Predict the accessible name of an element from its markup",
          ],
          keyTerms: [
            {
              term: "Accessibility tree",
              definition: "The browser's model of the page exposed to assistive technology through platform APIs.",
            },
            {
              term: "Accessible name",
              definition: "The announced label of an element, computed from aria-labelledby, aria-label, native labels or content.",
            },
            {
              term: "Role",
              definition: "The kind of object an element is, such as button, link, heading or checkbox.",
            },
            {
              term: "State",
              definition: "A changeable condition such as expanded, checked, selected, disabled or invalid.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "A button contains the visible text \"Search\" and has `aria-label=\"Find events\"`. What accessible name does a screen reader announce?",
              options: ["Find events", "Search", "Search, Find events", "Nothing, the two sources conflict"],
              answer: 0,
              feedback: [
                "Correct. aria-label comes before the element's own content in the name computation, so it replaces \"Search\". This also breaks voice control, as users will say the visible word.",
                "The visible text is only used when no higher-priority source such as aria-label or aria-labelledby exists.",
                "The name computation picks the first source that produces text; it does not concatenate content with aria-label.",
                "There is no conflict state. The computation has a defined order and always produces one name.",
              ],
              explain: "aria-label outranks the element's text content, so the name is \"Find events\". That mismatch with the visible label fails 2.5.3 Label in Name.",
            },
            {
              type: "multi",
              prompt: "Which of these remove an element from the accessibility tree?",
              options: [
                "`display: none`",
                "`visibility: hidden`",
                "`opacity: 0`",
                "Positioning it off-screen with a visually-hidden class",
              ],
              answers: [0, 1],
              feedback: [
                "Correct. Elements with display: none are not rendered and are not exposed.",
                "Correct. visibility: hidden removes the element from the tree as well as from view.",
                "Transparent content is still exposed and still focusable, which can confuse keyboard users.",
                "This is the standard way to keep text available to screen readers while hiding it visually; it stays in the tree.",
              ],
              explain: "display: none and visibility: hidden remove content from the tree. Opacity and off-screen positioning hide it visually only.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each assistive technology to what it relies on",
            prompt: "Pair each user setup with the property of your code it depends on most.",
            pairs: [
              ["Screen reader with a braille display", "Correct names, roles and states in the accessibility tree"],
              ["Voice control software", "Accessible names that contain the visible label text"],
              ["Screen magnifier at 400%", "Layouts that reflow and keep related content close together"],
              ["Switch access device", "Every action reachable in a logical keyboard focus order"],
            ],
            explain: "Each technology consumes a different aspect of the same interface. Screen readers and braille read the tree; voice control matches spoken words to names; magnification needs reflow and proximity; switch users step through focusable elements one at a time.",
          },
          takeaways: [
            "Assistive technology reads the accessibility tree, not the screen.",
            "Every interactive element must expose a name, a role and any relevant value and state.",
            "aria-label overrides visible text; keep the visible label inside the accessible name.",
          ],
          resources: [
            {
              title: "MDN: Accessibility tree",
              url: "https://developer.mozilla.org/en-US/docs/Glossary/Accessibility_tree",
              note: "Glossary entry with the name, role, state and description model",
            },
            {
              title: "Accessible Name and Description Computation 1.2",
              url: "https://www.w3.org/TR/accname-1.2/",
              note: "The specification for how names are computed",
            },
          ],
          body: `Accessibility work goes wrong when developers think of "accessible" as a property of how a page looks. Assistive technology does not read your pixels. It reads a separate structure that the browser builds for it. If you understand that structure, most accessibility bugs become predictable.

## Disability is a mismatch, not a user type

A useful engineering definition: disability happens when a person's abilities and an interface's demands do not match. A blind user and a mouse-only drag interaction do not match. A user with a tremor and a 12-pixel close button do not match. Some mismatches are permanent, some temporary (a broken wrist) and some situational (bright sunlight on a phone). You design for the permanent cases, and the temporary and situational ones benefit too.

That framing matters because it tells you where to look for bugs: in the *demands* your interface makes. Does it demand a mouse? Perfect colour vision? Precise timing? A memory for a code shown on another screen?

## The assistive technologies you are building for

| Technology | What it needs from your code |
|---|---|
| Screen readers (NVDA, JAWS, VoiceOver, TalkBack, Narrator) | Correct names, roles, states and reading order in the accessibility tree |
| Screen magnifiers and browser zoom | Layouts that reflow and keep focus and context visible |
| Voice control | Visible labels that match the accessible name, so "click Save" works |
| Switch access and keyboard-only use | Every action reachable and operable from the keyboard, in a logical order |
| Braille displays | The same tree as screen readers, read line by line |

Notice that most rows depend on the same thing: what the browser exposes about each element.

## From DOM to accessibility tree

The browser parses HTML into the DOM, applies CSS, and derives an **accessibility tree**. Each node in it carries four facts that assistive technology relies on:

- **Name**: what the thing is called ("Search", "Close dialog").
- **Role**: what kind of thing it is (button, link, checkbox, heading level 2).
- **Value**: its current value, for things like sliders and text fields.
- **State**: changeable conditions such as expanded, checked, selected, disabled or invalid.

The operating system then exposes the tree through a platform accessibility API (for example UI Automation on Windows, NSAccessibility on macOS, UIAccessibility on iOS, AT-SPI on Linux). The screen reader talks to that API, not to your DOM.

Compare two "buttons":

\`\`\`html
<!-- Role: button. Name: "Save draft". Focusable, activates with Enter and Space. -->
<button type="button">Save draft</button>

<!-- Role: generic. Name: none exposed as a control. Not focusable. Ignores the keyboard. -->
<div class="btn" onclick="save()">Save draft</div>
\`\`\`

They look identical once styled. In the tree, the first is a button with a name; the second is anonymous text. A screen reader user hears "Save draft" with no hint that it does anything, and a keyboard user cannot reach it at all.

## How the accessible name is computed

The name comes from a defined order of sources, simplified here:

1. \`aria-labelledby\` (text of the referenced elements)
2. \`aria-label\`
3. The native labelling mechanism: \`<label for>\`, \`alt\`, \`<caption>\`, \`<legend>\`
4. The element's own text content, for roles that allow it (buttons, links, headings)
5. \`title\`, as a last resort

The first source that produces text wins. That is why \`aria-label="Menu"\` on a button with visible text "Navigation" makes voice control users fail: they say what they see, and the name does not match. WCAG 2.5.3 Label in Name exists for exactly this.

## CSS changes the tree too

\`display: none\` and \`visibility: hidden\` remove content from the tree. \`opacity: 0\` and off-screen positioning do not, which is why a "visually hidden" utility class works for screen-reader-only text. Pseudo-element content from \`::before\` can become part of a name. Setting \`display: contents\` on some elements has historically removed their semantics in some browsers, so test table and list markup carefully if you use it.

## Inspect it, do not guess

Every major browser's developer tools include an accessibility panel that shows the computed name, role and states of the selected element, and Chromium can show the full tree. Make it a habit: after building a component, inspect each interactive part and read out its name, role, value and state. If you cannot state all four, neither can the screen reader.

:::tip
A fast smoke test: tab through the component and, at each stop, check the accessibility panel. Missing name, wrong role or a missing state (such as \`aria-expanded\` on a disclosure button) shows up in seconds.
:::

If the basic patterns here (alt text, labels, headings) are new to you, revise them in [HTML and CSS Foundations](#/course/html-css-foundations) before moving on.
`,
        },
        {
          id: "wcag-22-conformance",
          title: "WCAG 2.2: structure, levels and what changed",
          objectives: [
            "Navigate WCAG 2.2 from principles to success criteria and Understanding documents",
            "Explain what a Level AA conformance claim requires",
            "Name the success criteria added in 2.2 and why 4.1.1 Parsing was removed",
          ],
          keyTerms: [
            {
              term: "Success criterion",
              definition: "A testable WCAG requirement with a number and a level.",
            },
            {
              term: "Conformance level",
              definition: "A, AA or AAA; meeting a level requires meeting all lower levels too.",
            },
            {
              term: "Understanding document",
              definition: "W3C's informative explanation of a criterion's intent, examples and exceptions.",
            },
            {
              term: "Complete process",
              definition: "A sequence of pages that achieves one task; all pages must conform for any to conform.",
            },
          ],
          check: [
            {
              type: "scenario",
              prompt: "Is the site's claim valid?",
              scenario: "A ticket shop claims WCAG 2.2 Level AA conformance for its checkout. The cart, details and review pages pass every A and AA criterion. The payment step is an embedded third-party form whose card fields have no labels.",
              options: [
                "Yes, the claim covers the pages the shop itself builds",
                "No, every page in a complete process has to conform",
                "Yes, if the shop links to an accessibility statement",
                "No, as the shop did not test the AAA criteria",
              ],
              answer: 1,
              feedback: [
                "Conformance is about the content users meet, regardless of who built it. Third-party parts of a process count.",
                "Correct. The complete processes requirement means one failing step makes the whole checkout non-conforming.",
                "An accessibility statement can disclose known issues, but it does not turn a failure into conformance.",
                "AAA is not required for an AA claim. The failure here is at Level A (labels and names).",
              ],
              explain: "Under the complete processes requirement, a checkout conforms only if every step does, including embedded third-party content.",
            },
            {
              type: "fill",
              prompt: "WCAG 2.2 removed success criterion ____ Parsing, because assistive technology no longer parses HTML directly.",
              accept: ["4.1.1"],
              explain: "4.1.1 Parsing is marked obsolete and removed in WCAG 2.2. Markup problems that matter now show up as failures of criteria such as 4.1.2 Name, Role, Value.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Sort the WCAG 2.2 additions by level",
            prompt: "Place each criterion added in WCAG 2.2 under its conformance level.",
            categories: ["Level A", "Level AA", "Level AAA"],
            items: [
              {
                text: "3.2.6 Consistent Help",
                category: "Level A",
              },
              {
                text: "3.3.7 Redundant Entry",
                category: "Level A",
              },
              {
                text: "2.4.11 Focus Not Obscured (Minimum)",
                category: "Level AA",
              },
              {
                text: "2.5.7 Dragging Movements",
                category: "Level AA",
              },
              {
                text: "2.5.8 Target Size (Minimum)",
                category: "Level AA",
              },
              {
                text: "3.3.8 Accessible Authentication (Minimum)",
                category: "Level AA",
              },
              {
                text: "2.4.12 Focus Not Obscured (Enhanced)",
                category: "Level AAA",
              },
              {
                text: "2.4.13 Focus Appearance",
                category: "Level AAA",
              },
              {
                text: "3.3.9 Accessible Authentication (Enhanced)",
                category: "Level AAA",
              },
            ],
            explain: "Two additions are Level A, four are AA and three are AAA. An AA audit therefore gains six new criteria: the two at A and the four at AA.",
          },
          takeaways: [
            "Test, report and fix at the level of individual success criteria, and read the Understanding document for exceptions.",
            "AA conformance means every A and AA criterion on full pages and complete processes.",
            "WCAG 2.2 adds nine criteria (six at A or AA) and removes 4.1.1 Parsing; WCAG 3 is still a draft.",
          ],
          resources: [
            {
              title: "What's New in WCAG 2.2",
              url: "https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/",
              note: "W3C overview of the nine new criteria and the removal of 4.1.1",
            },
            {
              title: "WCAG 3 Introduction",
              url: "https://www.w3.org/WAI/standards-guidelines/wcag/wcag3-intro/",
              note: "Status and timeline of WCAG 3",
            },
          ],
          body: `Teams often say "we are WCAG compliant" after running one automated tool. To make a claim you can defend, you need to know how the standard is built, what a conformance claim covers, and what changed in the version you are targeting.

## How WCAG 2.2 is structured

WCAG 2.2 has four layers:

1. **Principles**: Perceivable, Operable, Understandable, Robust (POUR).
2. **Guidelines**: 13 goals under the principles, such as 2.4 Navigable. Guidelines are not testable on their own.
3. **Success criteria (SC)**: testable statements, each numbered (for example 1.4.3 Contrast (Minimum)) and assigned a level: A, AA or AAA.
4. **Techniques and failures**: informative documents describing ways to meet a criterion and common ways to fail it.

The success criterion is the unit you test, report and fix. The Understanding documents explain the intent of each criterion and its exceptions, and they are where you settle arguments.

## Levels and conformance

Level A covers the most severe barriers. Level AA adds criteria such as contrast and resize text. Level AAA is stricter and W3C does not recommend requiring it as a general policy for entire sites, because some content cannot meet every AAA criterion. Most laws, procurement rules and company policies point to **Level AA**.

Conformance has requirements beyond the criteria themselves:

- **Full pages**: a page conforms only if all of it does. A conforming page with a non-conforming chat widget does not conform.
- **Complete processes**: if a checkout spans five pages, all five must conform.
- **Accessibility-supported technologies**: the techniques you rely on must work with users' assistive technologies.
- **Non-interference**: content that is not relied upon must not block the rest (for example, it must not trap focus).

Conforming at AA means meeting every A and AA criterion. There is no partial AA, though you can honestly report partial conformance with a list of known failures.

## What is new in WCAG 2.2

:::note Version note
WCAG 2.2 became a W3C Recommendation on 5 October 2023; the current published version is dated 12 December 2024. It adds nine success criteria and removes one. Content that conforms to 2.2 also conforms to 2.1 and 2.0.
:::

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

So an AA audit under 2.2 includes six new criteria: 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7 and 3.3.8. You will meet each of them in this course.

**4.1.1 Parsing was removed.** It required well-formed markup (no duplicate IDs, properly nested elements). W3C judged it obsolete because browsers and assistive technology no longer parse HTML directly; problems it used to catch now surface through other criteria such as 1.3.1 Info and Relationships and 4.1.2 Name, Role, Value. Duplicate IDs still matter in practice: a duplicated ID referenced by \`aria-labelledby\` produces the wrong name, which fails 4.1.2.

## WCAG 3 is not a target yet

:::note Version note
As of December 2026, WCAG 3 is still a W3C Working Draft (latest dated 10 September 2026). W3C says it is not expected to be a completed standard for a few more years, that it will not supersede WCAG 2, and that WCAG 2 will not be deprecated for several years after WCAG 3 is finalised. Build and test against WCAG 2.2.
:::

Read WCAG 3 drafts for direction, not for conformance. Its scoring model and structure are still changing between drafts.

## A worked example: reading a criterion precisely

Take 2.4.11 Focus Not Obscured (Minimum), Level AA. It says that when a component receives keyboard focus, it is not *entirely* hidden by author-created content. A sticky cookie banner that covers half of a focused link passes the minimum criterion; one that covers the whole link fails. The AAA version, 2.4.12, requires that no part is hidden.

Three lessons follow from that one example:

1. Words like "entirely" carry the test. Read the normative text, then the Understanding document.
2. Levels change the bar for the same idea. Know which level your policy targets.
3. Record the SC number in every finding. "Focus hidden by sticky header, fails 2.4.11 (AA)" is actionable; "focus problems" is not.

Accessibility law is outside the scope of this course and varies by country, but nearly every regime you will meet references WCAG 2.x Level AA, either directly or through a harmonised standard.
`,
        },
        {
          id: "semantic-html-and-aria",
          title: "Semantic HTML first, ARIA second",
          objectives: [
            "Apply the native-first rule and the practical rules of ARIA use",
            "Structure a page with named landmarks, a heading outline and a skip link",
            "Choose the minimum ARIA needed to express state and relationships",
          ],
          keyTerms: [
            {
              term: "ARIA",
              definition: "Attributes that change an element's role, states and properties in the accessibility tree without changing its behaviour.",
            },
            {
              term: "Landmark",
              definition: "A region role such as banner, navigation, main or contentinfo that users can jump between.",
            },
            {
              term: "Skip link",
              definition: "A first-in-order link that moves focus past repeated content to the main region.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "A developer adds `role=\"button\"` and `tabindex=\"0\"` to a `div`. What still does not work compared with a native `<button>`?",
              options: [
                "Screen readers announce it as generic text",
                "It cannot receive keyboard focus at all",
                "Pressing Enter or Space does nothing unless scripted",
                "Its accessible name is empty",
              ],
              answer: 2,
              feedback: [
                "role=\"button\" does change the announced role; the role is correct.",
                "tabindex=\"0\" puts it in the tab order, so it can be focused.",
                "Correct. ARIA changes semantics only. Keyboard activation must be added with key handlers, which a native button provides for free.",
                "Its text content still provides a name, because the button role allows naming from content.",
              ],
              explain: "ARIA roles never add behaviour. The div is focusable and announced as a button, but Enter and Space do nothing without script.",
            },
            {
              type: "debug",
              prompt: "This page has two navigation regions. Click the line that makes the landmark list confusing.",
              language: "html",
              code: `<header>
  <nav aria-label="Primary">
    <a href="/events" aria-current="page">Events</a>
  </nav>
</header>
<main id="main">...</main>
<footer>
  <nav>
    <a href="/privacy">Privacy</a>
  </nav>
</footer>`,
              answerLine: 8,
              fix: "  <nav aria-label=\"Footer\">",
              explain: "With two navigation landmarks, each needs a distinct accessible name; otherwise the landmark list shows two identical \"navigation\" entries.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Repair a community page's structure",
            prompt: `Rewrite the starter with native semantics. You need:

- a skip link to \`#main\` as the first link, with text that starts "Skip"
- a \`<header>\` with a \`<nav aria-label="Primary">\` whose current link has \`aria-current="page"\`
- exactly one \`<main id="main">\` containing exactly one \`<h1>\`
- the "More info" control as a \`<button>\` with \`aria-expanded\` and \`aria-controls\`
- a \`<footer>\` with its own named \`<nav>\`
- no \`onclick\` attributes on non-interactive elements`,
            starter: `<div class="top">
  <div class="links">
    <a href="/">Home</a>
    <a href="/events">Events</a>
  </div>
</div>
<div class="content">
  <div class="title">Spring market</div>
  <p>Stalls, music and food on the green.</p>
  <span class="more" onclick="toggle()">More info</span>
  <div id="details" hidden>Saturday 10:00 to 16:00.</div>
</div>
<div class="bottom">
  <a href="/privacy">Privacy</a>
</div>`,
            solution: `<a class="skip-link" href="#main">Skip to main content</a>
<header>
  <nav aria-label="Primary">
    <a href="/">Home</a>
    <a href="/events" aria-current="page">Events</a>
  </nav>
</header>
<main id="main" tabindex="-1">
  <h1>Spring market</h1>
  <p>Stalls, music and food on the green.</p>
  <button type="button" aria-expanded="false" aria-controls="details">More info</button>
  <div id="details" hidden>Saturday 10:00 to 16:00.</div>
</main>
<footer>
  <nav aria-label="Footer">
    <a href="/privacy">Privacy</a>
  </nav>
</footer>`,
            checks: [
              {
                description: "A skip link points to #main",
                selector: "a[href=\"#main\"]",
                text: "skip",
              },
              {
                description: "No link to #main comes after another link, the navigation or the header",
                selector: "a ~ a[href=\"#main\"], nav ~ a[href=\"#main\"], header ~ a[href=\"#main\"], header ~ * a[href=\"#main\"]",
                min: 0,
                max: 0,
              },
              {
                description: "The header contains a nav named Primary",
                selector: "header nav[aria-label=\"Primary\"]",
              },
              {
                description: "The current page link has aria-current=\"page\"",
                selector: "nav a[aria-current=\"page\"]",
              },
              {
                description: "Exactly one main landmark with id main",
                selector: "main#main",
                min: 1,
                max: 1,
              },
              {
                description: "Exactly one h1, inside main",
                selector: "main h1",
                min: 1,
                max: 1,
              },
              {
                description: "More info is a button with aria-expanded and aria-controls",
                selector: "button[aria-expanded][aria-controls=\"details\"]",
              },
              {
                description: "The footer contains a named nav",
                selector: "footer nav[aria-label]",
                attr: {
                  name: "aria-label",
                  nonEmpty: true,
                },
              },
              {
                description: "No onclick handlers on generic elements",
                selector: "div[onclick], span[onclick]",
                min: 0,
                max: 0,
              },
            ],
            hints: [
              "Start by wrapping the links in <header><nav aria-label=\"Primary\">.",
              "The skip link goes before the header, and main needs id=\"main\".",
              "Replace the span with <button type=\"button\" aria-expanded=\"false\" aria-controls=\"details\">.",
            ],
          },
          takeaways: [
            "ARIA changes semantics only; it never adds focus or keyboard behaviour.",
            "Prefer native elements, then add the minimum ARIA to express state and relationships.",
            "Name repeated landmarks and give keyboard users a skip link to main content.",
          ],
          resources: [
            {
              title: "APG: Read Me First",
              url: "https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/",
              note: "Includes \"No ARIA is better than Bad ARIA\"",
            },
            {
              title: "APG: Landmark regions",
              url: "https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/",
              note: "How HTML elements map to landmarks and when to name them",
            },
          ],
          body: `ARIA (Accessible Rich Internet Applications) lets you change what the accessibility tree says about an element. That power is exactly why it causes so many bugs. ARIA changes *semantics only*: it never adds keyboard behaviour, focusability or styling. A \`div\` with \`role="button"\` announces as a button and then ignores the Enter key.

## Native first

The most quoted guidance on ARIA is the "first rule of ARIA use":

> If you can use a native HTML element or attribute with the semantics and behavior you require already built in [...] then do so.

:::note Version note
That rule comes from the W3C document "Using ARIA", which became a Discontinued Draft on 24 February 2026 and is no longer maintained. The rule is still widely quoted and still sound; for current guidance W3C points to the ARIA Authoring Practices Guide (APG), whose "No ARIA is better than Bad ARIA" section makes the same argument.
:::

The other practical rules that follow from it:

1. Do not change native semantics unless you must (no \`<h2 role="tab">\`; wrap or restructure instead).
2. All interactive ARIA controls must be keyboard operable.
3. Do not use \`role="presentation"\` or \`aria-hidden="true"\` on a focusable element. Users can tab to something that does not exist in the tree.
4. All interactive elements must have an accessible name.

## What native elements give you for free

| Need | Native element | What you would otherwise rebuild |
|---|---|---|
| Action | \`<button>\` | focus, Enter and Space, role, disabled state |
| Navigation | \`<a href>\` | focus, Enter, role link, history and "open in new tab" |
| On/off choice | \`<input type="checkbox">\` | checked state, Space, label association |
| Show/hide | \`<details>\` and \`<summary>\` | expanded state, toggle keys |
| Modal | \`<dialog>\` with \`showModal()\` | focus move and return, inert background, Escape |
| Grouping a form | \`<fieldset>\` and \`<legend>\` | group role and group name |

## Landmarks and the page outline

Screen reader users navigate by landmarks and headings far more than by tabbing. HTML sectioning elements map to landmark roles: \`<header>\` at page level becomes banner, \`<nav>\` navigation, \`<main>\` main, \`<aside>\` complementary, \`<footer>\` at page level contentinfo, and \`<form>\` or \`<section>\` become landmarks only when they have an accessible name.

Two practical rules: put all content inside some landmark, and when you have more than one landmark of the same type, name each one (\`<nav aria-label="Primary">\`, \`<nav aria-label="Footer">\`). Otherwise the landmark list shows "navigation, navigation".

Declare the page's language too, for example \`<html lang="en">\`, so that screen readers can choose the right pronunciation. This is 3.1.1 Language of Page (A).

## Skip links

A skip link lets keyboard users jump past repeated navigation, supporting 2.4.1 Bypass Blocks. It must be the first focusable element, point at the main content and become visible on focus:

\`\`\`html
<a class="skip-link" href="#main">Skip to main content</a>
<header>...</header>
<main id="main" tabindex="-1">...</main>
\`\`\`

This CSS moves the link off-screen until it receives focus. Do not hide it with \`display: none\`, which would also remove it from the tab order:

\`\`\`css
.skip-link {
  position: absolute; left: 0; top: 0; z-index: 1;
  padding: 0.5rem 1rem; background: #fff; color: #1d4ed8;
  transform: translateY(-110%);
}
.skip-link:focus { transform: none; }
\`\`\`

The \`tabindex="-1"\` makes the target focusable by script and by fragment navigation without adding it to the tab order, so focus reliably lands on it in all browsers.

## When ARIA is the right tool

Use ARIA when HTML has no native element for the pattern or when you need to express a relationship HTML cannot:

- **States on native elements**: \`aria-expanded\` on a disclosure button, \`aria-current="page"\` on the active nav link, \`aria-invalid\` on a field with an error.
- **Relationships**: \`aria-describedby\` to attach hint or error text, \`aria-controls\` to point a tab at its panel.
- **Widgets HTML lacks**: tabs, tree views, menus in application-like interfaces, following APG patterns.

## A worked repair

Here is a fragment that looks fine and fails several criteria:

\`\`\`html
<div class="top">
  <div class="links"><a href="/">Home</a><a href="/events">Events</a></div>
</div>
<div class="content">
  <div class="title">Spring market</div>
  <span class="more" onclick="openDetails()">More info</span>
</div>
\`\`\`

Problems: no landmarks; a heading that is only bold text (1.3.1); a clickable \`span\` with no role, no focus and no keyboard support (2.1.1 and 4.1.2); the nav does not indicate the current page. The repair uses no ARIA except \`aria-current\`:

\`\`\`html
<header>
  <nav aria-label="Primary">
    <a href="/">Home</a>
    <a href="/events" aria-current="page">Events</a>
  </nav>
</header>
<main id="main" tabindex="-1">
  <h1>Spring market</h1>
  <button type="button" aria-expanded="false" aria-controls="details">More info</button>
  <div id="details" hidden>...</div>
</main>
\`\`\`

The button now has a role, a name, focus, keyboard activation and an expanded state that your script toggles along with \`hidden\`. That is the pattern for nearly every repair in this course: reach for the native element, then add the minimum ARIA to express state.

For a refresher on headings and landmarks, see [HTML and CSS Foundations](#/course/html-css-foundations).
`,
        },
        {
          id: "testing-strategy",
          title: "An honest accessibility testing strategy",
          objectives: [
            "Distinguish what automated checks can decide from what needs human judgement",
            "Plan keyboard, screen reader, zoom and preference testing with repeatable scripts",
            "Compute sequential focus order and flag focus-order defects in code",
          ],
          keyTerms: [
            {
              term: "Automated check",
              definition: "A rule a machine can evaluate on the DOM and styles, such as a missing accessible name.",
            },
            {
              term: "Test script",
              definition: "Numbered steps with observable expected results that another tester can repeat.",
            },
            {
              term: "Positive tabindex",
              definition: "A tabindex above 0; such elements are visited first, overriding DOM order.",
            },
          ],
          check: [
            {
              type: "multi",
              prompt: "Which of these can an automated engine such as axe-core decide reliably on its own?",
              options: [
                "An input with no accessible name",
                "Whether alt text accurately describes the image",
                "A positive tabindex value on a link",
                "Whether an error message explains how to fix the problem",
              ],
              answers: [0, 2],
              feedback: [
                "Correct. A missing name is a clear structural fact.",
                "A machine can see that alt exists, not whether it is accurate or useful in context.",
                "Correct. The attribute value is in the DOM and the rule is unambiguous.",
                "Whether text is understandable and helpful needs human judgement.",
              ],
              explain: "Automation decides structural facts. Accuracy, meaning and usability need people.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Compute and validate focus order",
            prompt: `Each item is \`{ id, tabindex, ariaHidden }\` in DOM order (\`ariaHidden\` may be missing). Write:

1. \`focusOrder(items)\`: ids in the order Tab visits them. Positive tabindex values come first, ascending, ties in DOM order. Then items with tabindex 0, in DOM order. Items with a negative tabindex are skipped.
2. \`focusIssues(items)\`: an array of strings: \`"positive-tabindex:<id>"\` for each positive tabindex, and \`"hidden-focusable:<id>"\` for each item with \`ariaHidden: true\` that Tab can reach. Keep DOM order, positive-tabindex issue first when an item has both.`,
            starter: `function focusOrder(items) {
  // Bug: ignores positive tabindex rules
  return items.filter((i) => i.tabindex >= 0).map((i) => i.id);
}

function focusIssues(items) {
  return [];
}`,
            solution: `function focusOrder(items) {
  const positive = items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => item.tabindex > 0)
    .sort((a, b) => a.item.tabindex - b.item.tabindex || a.index - b.index)
    .map(({ item }) => item.id);
  const zero = items.filter((i) => i.tabindex === 0).map((i) => i.id);
  return [...positive, ...zero];
}

function focusIssues(items) {
  const issues = [];
  for (const item of items) {
    if (item.tabindex > 0) issues.push("positive-tabindex:" + item.id);
    if (item.ariaHidden === true && item.tabindex >= 0) issues.push("hidden-focusable:" + item.id);
  }
  return issues;
}`,
            tests: [
              {
                name: "positive tabindex goes first",
                check: "JSON.stringify(focusOrder([{id:'a',tabindex:0},{id:'b',tabindex:2},{id:'c',tabindex:-1},{id:'d',tabindex:0}])) === JSON.stringify(['b','a','d'])",
              },
              {
                name: "positive values sort ascending, ties keep DOM order",
                check: "JSON.stringify(focusOrder([{id:'x',tabindex:3},{id:'y',tabindex:1},{id:'z',tabindex:3},{id:'w',tabindex:0}])) === JSON.stringify(['y','x','z','w'])",
              },
              {
                name: "no positive values keeps DOM order",
                check: "JSON.stringify(focusOrder([{id:'a',tabindex:0},{id:'b',tabindex:0}])) === JSON.stringify(['a','b'])",
              },
              {
                name: "flags positive tabindex",
                check: "JSON.stringify(focusIssues([{id:'a',tabindex:0},{id:'b',tabindex:4}])) === JSON.stringify(['positive-tabindex:b'])",
              },
              {
                name: "flags focusable elements hidden from the tree",
                check: "JSON.stringify(focusIssues([{id:'m',tabindex:0,ariaHidden:true},{id:'n',tabindex:-1,ariaHidden:true}])) === JSON.stringify(['hidden-focusable:m'])",
              },
              {
                name: "reports both issues in order",
                check: "JSON.stringify(focusIssues([{id:'q',tabindex:2,ariaHidden:true}])) === JSON.stringify(['positive-tabindex:q','hidden-focusable:q'])",
              },
            ],
            hints: [
              "Keep each item's DOM index so ties between equal positive values can be broken by it.",
              "Sort positives with (a, b) => a.tabindex - b.tabindex || a.index - b.index.",
            ],
          },
          takeaways: [
            "Automated checks find only a subset of WCAG failures; a clean report is not a conformance claim.",
            "Layer automated, keyboard, screen reader, zoom and preference testing, plus sessions with disabled users.",
            "Write test scripts with observable expected results, and record the scope of what you tested.",
          ],
          resources: [
            {
              title: "W3C: Evaluating Web Accessibility Overview",
              url: "https://www.w3.org/WAI/test-evaluate/",
              note: "Easy checks, tools and the conformance evaluation methodology",
            },
            {
              title: "ACT Rules",
              url: "https://www.w3.org/WAI/standards-guidelines/act/rules/",
              note: "Precise test rules, many of which need manual checking",
            },
          ],
          body: `A green automated accessibility report is one of the most misleading artefacts in frontend work. It is useful evidence, but it answers a narrow question: did the page break any rule that a machine can decide? Many WCAG criteria need human judgement, so an honest strategy layers several kinds of testing.

## What automation can and cannot decide

Automated engines such as axe-core apply rules to the DOM and computed styles. They are reliable for things with a clear right answer:

- An \`<img>\` with no \`alt\` attribute at all.
- A form field with no accessible name.
- Text whose computed contrast is below 4.5:1 against a solid background.
- An \`aria-*\` attribute that is not valid on the element's role.
- A positive \`tabindex\` value.

They cannot decide whether something is *right for people*:

- Is this alt text an accurate description, or just the file name?
- Does the reading and focus order make sense?
- Is the error message understandable, and does it say how to fix the problem?
- Does the custom combobox actually work with a screen reader?
- Is the focus indicator visible against this particular background image?

Avoid quoting a percentage for "how much automation catches". Published figures vary widely depending on how they count issues and pages, and none of them changes the practical conclusion: automated checks find only a subset, so a clean report is a starting point, not a conformance claim. W3C's ACT Rules describe test procedures precisely, and you will see that many of them are labelled as needing manual or semi-automated testing.

## The layers of a credible test plan

1. **Automated checks in development and CI**: catch regressions cheaply on every change.
2. **Keyboard pass**: unplug the mouse. Tab through every interactive element, operate each one with Enter, Space, arrows and Escape, and watch the focus indicator. This alone finds a large share of serious bugs.
3. **Screen reader pass**: test with at least one desktop pair (for example NVDA with Firefox or Chrome, or VoiceOver with Safari) and one mobile pair (VoiceOver on iOS or TalkBack on Android). Navigate by headings, landmarks and form controls, not only by tabbing.
4. **Zoom, reflow and text spacing**: zoom to 200% and 400%, set a 320 CSS pixel viewport, and apply the text-spacing overrides from 1.4.12.
5. **Preference checks**: reduced motion, forced colours (Windows contrast themes), dark mode.
6. **Testing with disabled people**: usability sessions with people who use assistive technology daily. They find problems no checklist describes, such as a technically valid pattern that is tiring to use. Pay participants and recruit through disability-led organisations where you can.

## Writing test scripts others can repeat

A test script is a sequence of steps with an expected result, written so another engineer gets the same outcome:

\`\`\`text
Test: Keyboard, filter panel
1. Load /events. Press Tab until "Filters" has focus.
   Expect: visible focus ring; name "Filters", role button, collapsed.
2. Press Enter.
   Expect: panel opens; button state expanded; focus stays on the button.
3. Press Tab.
   Expect: focus moves to "Date from" field inside the panel.
\`\`\`

Each expectation names an observable fact: the announced name, role or state, where focus is, and what is visible.

## Focus order you can check by machine

Some orders are wrong in ways a script *can* detect. A common bug is a positive \`tabindex\` (such as \`tabindex="3"\`). Elements with positive values are visited first, in numeric order, before every element with \`tabindex="0"\` or native focusability, so the order no longer follows the DOM. Another is a focusable element that is hidden from the accessibility tree.

Given a list of elements in DOM order, you can compute the sequential focus order the browser uses:

\`\`\`javascript
// Browser rule: positive tabindex first (ascending, ties in DOM order),
// then tabindex 0 or natively focusable elements in DOM order.
// tabindex -1 is focusable by script but skipped by Tab.
const items = [
  { id: "search", tabindex: 0 },
  { id: "promo", tabindex: 2 },
  { id: "logo", tabindex: -1 },
  { id: "menu", tabindex: 0 },
];
// Tab order: promo, search, menu
\`\`\`

In the exercise you will write that ordering function and a validator that flags positive tabindex values and focusable elements hidden with \`aria-hidden\`. That is the kind of rule worth adding to your own tooling: precise, cheap and impossible to argue with.

## Reporting what you tested

An audit report must say what was tested, how and with what: pages and states covered, browsers and assistive technology versions, and which criteria were checked manually. Without that scope, "no issues found" means nothing.
`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "What is the most serious problem with this component?",
            scenario: "A card grid uses `<div class=\"card\" onclick=\"open(id)\">` for each event. Each card has a heading and an image with good alt text. Hover styles show a pointer cursor.",
            options: [
              "Keyboard users cannot reach or activate the cards",
              "The headings inside the cards are announced twice",
              "The pointer cursor misleads screen reader users",
              "The alt text duplicates the heading for every card",
            ],
            answer: 0,
            feedback: [
              "Correct. A div with a click handler has no role, no focus and no keyboard activation. This fails 2.1.1 Keyboard and 4.1.2 Name, Role, Value.",
              "Nothing in the markup causes double announcement. Headings are read once.",
              "Screen readers do not perceive the cursor; it is a visual affordance only.",
              "The scenario says the alt text is good. Duplication would be a minor verbosity issue at worst.",
            ],
            explain: "Clickable divs are invisible to the keyboard. Use a link inside the card (with the heading as its text) and, if needed, extend its hit area with CSS.",
          },
          {
            type: "single",
            prompt: "Under WCAG 2.2 Level AA, a sticky footer covers about a third of a focused link. Which statement is correct?",
            options: [
              "It fails 2.4.11, because the link is partly hidden",
              "It passes 2.4.11, because the link is not entirely hidden",
              "It fails 2.4.7 Focus Visible, as any overlap does",
              "It is not covered by any success criterion",
            ],
            answer: 1,
            feedback: [
              "2.4.11 (AA) fails only when the focused component is entirely hidden. Partial hiding is addressed by 2.4.12 at AAA.",
              "Correct. The Minimum criterion is about being entirely hidden. It still hurts usability and is worth fixing.",
              "2.4.7 requires a visible focus indicator; it does not address overlap by other content.",
              "2.4.11 and 2.4.12 were added in 2.2 precisely for content that obscures focus.",
            ],
            explain: "2.4.11 Focus Not Obscured (Minimum) fails only when the focused item is entirely hidden; 2.4.12 (AAA) requires no part to be hidden.",
          },
          {
            type: "multi",
            prompt: "Which WCAG 2.2 criteria are new requirements for a Level AA audit that previously targeted WCAG 2.1 AA?",
            options: [
              "2.5.8 Target Size (Minimum)",
              "3.3.7 Redundant Entry",
              "2.4.13 Focus Appearance",
              "1.4.10 Reflow",
              "3.2.6 Consistent Help",
            ],
            answers: [0, 1, 4],
            feedback: [
              "Correct. New in 2.2 at Level AA.",
              "Correct. New in 2.2 at Level A, so it is part of an AA audit.",
              "New in 2.2, but at Level AAA, so not required for AA.",
              "Reflow was added in WCAG 2.1, so it was already part of a 2.1 AA audit.",
              "Correct. New in 2.2 at Level A.",
            ],
            explain: "The six A and AA additions are 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7 and 3.3.8.",
          },
          {
            type: "code",
            prompt: "Complete the attribute so this disclosure button exposes its state: `<button type=\"button\" ____=\"false\" aria-controls=\"filters\">Filters</button>`",
            language: "html",
            code: "<button type=\"button\" ____=\"false\" aria-controls=\"filters\">Filters</button>",
            accept: ["aria-expanded"],
            explain: "aria-expanded tells assistive technology whether the controlled region is shown. Your script must update it when the panel opens and closes.",
          },
          {
            type: "single",
            prompt: "A team's axe-core scan of 40 pages reports zero violations. What can they truthfully claim?",
            options: [
              "The pages conform to WCAG 2.2 Level AA",
              "The pages pass the rules the engine evaluated",
              "The pages conform at Level A, as AA needs people",
              "The pages are usable with screen readers",
            ],
            answer: 1,
            feedback: [
              "Many criteria need human judgement, so no automated scan alone supports a conformance claim.",
              "Correct. The report is evidence that those specific rules passed on those pages, nothing more.",
              "Level A also contains criteria that need judgement, such as meaningful alt text and logical order.",
              "Screen reader usability needs testing with screen readers.",
            ],
            explain: "Automated results show which machine-checkable rules passed. Conformance needs manual testing of the remaining criteria.",
          },
          {
            type: "order",
            prompt: "Put the accessible name sources in the order the computation tries them for a button (highest priority first).",
            items: ["aria-labelledby", "aria-label", "The element's text content", "The title attribute"],
            explain: "aria-labelledby outranks aria-label, which outranks content; title is a last-resort fallback.",
          },
        ],
      },
    },
    {
      id: "accessible-interaction",
      title: "Accessible interaction",
      summary: "Keyboard operability, focus management, forms, status messages and custom widgets that behave as users expect.",
      lessons: [
        {
          id: "keyboard-and-focus-management",
          title: "Keyboard operability and focus management",
          objectives: [
            "Explain how DOM order and tabindex determine sequential focus order",
            "Keep focus visible and unobscured under 2.4.7 and 2.4.11",
            "Move and return focus correctly for route changes, deletions and modal dialogs",
          ],
          keyTerms: [
            {
              term: ":focus-visible",
              definition: "A CSS pseudo-class that matches when the browser decides a focus indicator should be shown.",
            },
            {
              term: "Modal dialog",
              definition: "A dialog that makes the rest of the page inert until it closes; opened with showModal() on a <dialog>.",
            },
            {
              term: "inert",
              definition: "An HTML attribute that makes a subtree unfocusable, unclickable and hidden from assistive technology.",
            },
            {
              term: "Focus return",
              definition: "Moving focus back to the control that opened a dialog or menu when it closes.",
            },
          ],
          check: [
            {
              type: "scenario",
              prompt: "What should happen to focus after the route change?",
              scenario: "In a single-page app, a user activates the \"Events\" link in the navigation. The router swaps the main content and updates the URL. No full page load happens.",
              options: [
                "Leave focus on the link so the user can choose again",
                "Move focus to the new view's h1",
                "Move focus to the first link inside the new content",
                "Reload the page so the browser resets focus naturally",
              ],
              answer: 1,
              feedback: [
                "Screen reader users then get no signal that the content changed, and the link may no longer be meaningful.",
                "Correct. Focusing the new heading announces the change and puts the user at the start of the new content. Update document.title too.",
                "This skips the heading and any content before that link, and announces only the link text.",
                "A reload throws away the benefits of client-side routing; you can manage focus directly instead.",
              ],
              explain: "After a client-side route change, move focus to the new view's main heading (or a skip target) and update the document title.",
            },
            {
              type: "single",
              prompt: "Why does the example ConfirmDialog call `event.preventDefault()` in its `onCancel` handler?",
              options: [
                "It stops Escape from scrolling the page underneath",
                "It keeps React state and the dialog in sync",
                "It prevents screen readers announcing the dialog twice",
                "It is required for showModal() to trap focus at all",
              ],
              answer: 1,
              feedback: [
                "Escape does not scroll the page; it fires the dialog's cancel event.",
                "Correct. Without it the browser closes the dialog while the parent still thinks it is open. The handler lets the parent change state, and the effect then closes the dialog and returns focus.",
                "Announcement is unaffected by the cancel event.",
                "showModal() makes the page inert regardless of the cancel handler.",
              ],
              explain: "Letting the parent close the dialog through state keeps one source of truth, so focus return and state never disagree.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Turn a fake modal into a native dialog",
            prompt: `The starter builds a delete confirmation from \`div\`s and a clickable \`×\`. Rewrite it so that:

- the trigger is a \`<button type="button">\` with the text "Delete event"
- the modal is a \`<dialog>\` with \`aria-labelledby="delete-title"\`, pointing at an \`<h2 id="delete-title">\` inside it
- the dialog contains a \`<form method="dialog">\` with a "Cancel" button and a "Delete" button
- no \`div\` or \`span\` has an \`onclick\` attribute

Your script would call \`showModal()\` on the trigger's click; only the markup is graded here.`,
            starter: `<span class="link" onclick="openModal()">Delete event</span>
<div class="overlay">
  <div class="modal">
    <div class="modal-title">Delete Spring market?</div>
    <p>This removes the event for everyone.</p>
    <span class="close" onclick="closeModal()">×</span>
    <div class="btn danger" onclick="remove()">Delete</div>
  </div>
</div>`,
            solution: `<button type="button" id="delete-trigger">Delete event</button>
<dialog id="delete-dialog" aria-labelledby="delete-title" aria-describedby="delete-desc">
  <h2 id="delete-title">Delete Spring market?</h2>
  <p id="delete-desc">This removes the event for everyone.</p>
  <form method="dialog">
    <button value="cancel" autofocus>Cancel</button>
    <button value="delete">Delete</button>
  </form>
</dialog>`,
            checks: [
              {
                description: "The trigger is a button labelled Delete event",
                selector: "button[type=\"button\"]",
                text: "Delete event",
              },
              {
                description: "A dialog element is labelled by its heading",
                selector: "dialog[aria-labelledby=\"delete-title\"]",
              },
              {
                description: "The heading inside the dialog has id delete-title",
                selector: "dialog h2#delete-title",
              },
              {
                description: "The dialog contains a form with method=dialog",
                selector: "dialog form[method=\"dialog\"]",
              },
              {
                description: "The form has a Cancel button",
                selector: "dialog form button",
                text: "Cancel",
              },
              {
                description: "The form has a Delete button",
                selector: "dialog form button",
                text: "Delete",
              },
              {
                description: "No clickable div or span",
                selector: "div[onclick], span[onclick]",
                min: 0,
                max: 0,
              },
            ],
            hints: [
              "Buttons inside <form method=\"dialog\"> close the dialog and set its returnValue to the button's value.",
              "aria-labelledby takes the id of the h2, not its text.",
            ],
          },
          takeaways: [
            "Focus order follows the DOM; fix source order instead of using positive tabindex.",
            "Keep focus visible with :focus-visible and unobscured by sticky content (2.4.11).",
            "Move focus when context changes: into dialogs, to new views, and back to the trigger on close.",
          ],
          resources: [
            {
              title: "MDN: <dialog>",
              url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog",
              note: "showModal(), the cancel event and accessibility notes",
            },
            {
              title: "APG: Dialog (Modal) pattern",
              url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
              note: "Keyboard interaction and focus rules for modal dialogs",
            },
            {
              title: "Understanding 2.4.11 Focus Not Obscured (Minimum)",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html",
              note: "Intent and examples, including sticky headers",
            },
          ],
          body: `Keyboard access is the foundation every other assistive technology builds on. Switch devices, voice control and screen readers all drive the page through focus. If focus goes somewhere unexpected, every one of those users is lost.

## Tab order follows the DOM

Sequential focus order is DOM order, adjusted by \`tabindex\`:

- \`tabindex="0"\` adds a non-native element to the order at its DOM position.
- \`tabindex="-1"\` makes an element focusable by script (\`element.focus()\`) but skips it during Tab.
- Positive values jump the queue and almost always create a broken order. Do not use them.

Because order follows the DOM, CSS that visually reorders content (\`order\`, \`flex-direction: row-reverse\`, grid placement) can make focus jump around the screen. 2.4.3 Focus Order requires an order that preserves meaning and operability. Fix the source order rather than patching with tabindex.

## Make focus visible, and keep it uncovered

2.4.7 Focus Visible (AA) requires a visible indicator. The common bug is \`outline: none\` in a reset with no replacement. Use \`:focus-visible\`, which matches when the browser judges that an indicator is needed (keyboard focus, for example) and usually not on mouse click:

\`\`\`css
:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
}
\`\`\`

:::note Version note
\`:focus-visible\` has worked across all major browsers since March 2022 and is now Baseline Widely available, so you no longer need a polyfill. WCAG 2.2 also added 2.4.11 Focus Not Obscured (Minimum) at AA: a focused element must not be *entirely* hidden by author content such as sticky headers, cookie banners or chat launchers.
:::

A reliable fix for sticky headers is \`scroll-padding-top\` on the scrolling container, set to the header's height, so the browser scrolls focused elements clear of it.

## Managing focus on purpose

Sometimes you must move focus yourself. The rule of thumb: move focus when the user's context changes, and only then.

**Single-page route changes.** A full page load resets focus to the top of the document. A client-side route change does not, so a screen reader user who activated a link hears nothing and stays on a link that may no longer exist. After the new view renders, move focus to its \`<h1>\` (with \`tabindex="-1"\`) or to a skip target, and update \`document.title\`.

**Removing the focused element.** If a user deletes a list item while its delete button has focus, focus falls back to \`<body>\`. Move it to a sensible neighbour, such as the next item or the list heading.

**Dialogs.** A modal dialog must take focus when it opens, keep it inside while open, close with Escape, and return focus to the control that opened it.

## Dialogs: native first

The \`<dialog>\` element opened with \`showModal()\` gives you most of the dialog contract: it is placed in the top layer, the rest of the page becomes inert (not focusable or clickable, and hidden from assistive technology), focus moves into the dialog, and Escape fires a \`cancel\` event that closes it. Closing it also returns focus to the element that was focused before it opened. You still decide *which* element gets initial focus. You must also handle focus return yourself when a framework removes the dialog without calling \`close()\`, or when the trigger no longer exists.

Here is a confirmation dialog for deleting an event. It focuses the safe action (Cancel) first, keeps React state in sync when the user presses Escape, and returns focus to whatever opened it:

\`\`\`typescript
// file: ConfirmDialog.tsx
import { useEffect, useId, useRef } from "react";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({ open, title, message, confirmLabel, onConfirm, onCancel }: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const messageId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      const active = document.activeElement;
      returnTo.current = active instanceof HTMLElement ? active : null;
      dialog.showModal();
      cancelRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
      if (returnTo.current?.isConnected) returnTo.current.focus();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={messageId}
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
    >
      <h2 id={titleId}>{title}</h2>
      <p id={messageId}>{message}</p>
      <button ref={cancelRef} type="button" onClick={onCancel}>Cancel</button>
      <button type="button" onClick={onConfirm}>{confirmLabel}</button>
    </dialog>
  );
}
\`\`\`

Walk through it. When \`open\` becomes true, the effect remembers the focused element, opens the dialog modally and focuses Cancel, because for a destructive action the safe choice should be the default. Escape triggers \`cancel\`; the handler prevents the browser from closing the dialog on its own and asks the parent to set \`open\` to false, so state and DOM never disagree. When \`open\` becomes false, the effect closes the dialog and returns focus, but only if the trigger still exists (\`isConnected\`). \`close()\` already restores focus in browsers; the explicit call makes the target clear and easy to test. If the event was deleted, the parent should move focus somewhere meaningful instead.

## \`inert\` for non-modal cases

The global \`inert\` attribute makes a subtree unfocusable, unclickable and hidden from assistive technology. Use it when you build an off-canvas menu or drawer that is not a \`<dialog>\`: set \`inert\` on the main content while the drawer is open. Never put \`inert\` or \`aria-hidden\` on a container that holds the focused element.
`,
        },
        {
          id: "accessible-forms",
          title: "Forms, errors and accessible authentication",
          objectives: [
            "Connect labels, hints and errors so they are announced in a useful order",
            "Design error identification, suggestion and summaries that meet 3.3.1 and 3.3.3",
            "Apply 3.3.7 Redundant Entry and 3.3.8 Accessible Authentication (Minimum)",
          ],
          keyTerms: [
            {
              term: "aria-describedby",
              definition: "Points to elements whose text is read as the description after the name.",
            },
            {
              term: "aria-invalid",
              definition: "Exposes that a field's value failed validation.",
            },
            {
              term: "Error summary",
              definition: "A list of all errors at the top of a form, with links to each field, focused on submit.",
            },
            {
              term: "Cognitive function test",
              definition: "A task such as remembering a password or solving a puzzle; 3.3.8 limits requiring one to log in.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "A login form disables paste in the password field \"for security\". Which WCAG 2.2 criterion does this most directly put at risk?",
              options: [
                "3.3.8 Accessible Authentication (Minimum)",
                "3.3.4 Error Prevention (Legal, Financial, Data)",
                "1.3.5 Identify Input Purpose",
                "3.3.1 Error Identification",
              ],
              answer: 0,
              feedback: [
                "Correct. Blocking paste defeats password managers, the usual mechanism that removes the memory test from logging in.",
                "3.3.4 is about reviewing, confirming or reversing important submissions, not about how credentials are entered.",
                "1.3.5 concerns autocomplete purposes; blocking paste does not change them.",
                "This criterion is about describing errors, not about how values are entered.",
              ],
              explain: "3.3.8 allows a password only if a mechanism such as a password manager or copy and paste can help. Blocking paste removes that help.",
            },
            {
              type: "fill",
              prompt: "To have a hint read before an error message, set `aria-describedby=\"email-hint email-error\"`. To expose the failed state itself, set `____=\"true\"` on the input.",
              accept: ["aria-invalid"],
              explain: "aria-invalid=\"true\" exposes the invalid state. Set it only after submission or when the user leaves the field.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Make the booking form recoverable",
            prompt: `The form below was submitted with an invalid email. Fix the markup so that:

- the name field has a real \`<label for="name">\` and \`autocomplete="name"\`
- the email input \`#email\` has \`autocomplete="email"\`, \`aria-invalid="true"\` and \`aria-describedby="email-hint email-error"\`
- a \`<p id="email-hint">\` and a \`<p id="email-error">\` exist, and the error text starts "Enter an email address"
- the ticket choice is a \`<fieldset>\` with a \`<legend>\` and at least two radio inputs named \`ticket\`
- the email field has a real \`<label for="email">\`, and no input has a \`placeholder\` attribute`,
            starter: `<form>
  <input id="name" placeholder="Your name">
  <input id="email" placeholder="Email" class="red-border">
  <div>Ticket</div>
  <input type="radio" name="ticket" value="adult"> Adult
  <input type="radio" name="ticket" value="child"> Child
  <button>Book</button>
</form>`,
            solution: `<form novalidate>
  <label for="name">Full name</label>
  <input id="name" name="name" autocomplete="name">

  <label for="email">Email address</label>
  <p id="email-hint">We send your ticket here.</p>
  <input id="email" name="email" type="email" autocomplete="email"
         aria-invalid="true" aria-describedby="email-hint email-error">
  <p id="email-error" class="error">Enter an email address in the format name@example.com</p>

  <fieldset>
    <legend>Ticket type</legend>
    <input type="radio" id="t-adult" name="ticket" value="adult">
    <label for="t-adult">Adult</label>
    <input type="radio" id="t-child" name="ticket" value="child">
    <label for="t-child">Child</label>
  </fieldset>
  <button>Book</button>
</form>`,
            checks: [
              {
                description: "Name has a label and autocomplete=name",
                selector: "input#name[autocomplete=\"name\"]",
              },
              {
                description: "A label points to the name field",
                selector: "label[for=\"name\"]",
              },
              {
                description: "A label points to the email field",
                selector: "label[for=\"email\"]",
              },
              {
                description: "Email has autocomplete=email",
                selector: "input#email[autocomplete=\"email\"]",
              },
              {
                description: "Email exposes its invalid state",
                selector: "input#email[aria-invalid=\"true\"]",
              },
              {
                description: "Email is described by hint then error",
                selector: "input#email[aria-describedby=\"email-hint email-error\"]",
              },
              {
                description: "The hint paragraph exists",
                selector: "#email-hint",
              },
              {
                description: "The error explains how to fix it",
                selector: "#email-error",
                text: "Enter an email address",
              },
              {
                description: "Ticket choices are grouped with a legend",
                selector: "fieldset legend",
              },
              {
                description: "At least two ticket radios in the fieldset",
                selector: "fieldset input[type=\"radio\"][name=\"ticket\"]",
                min: 2,
              },
              {
                description: "No input has a placeholder attribute",
                selector: "input[placeholder]",
                min: 0,
                max: 0,
              },
            ],
            hints: [
              "Put the hint paragraph between the label and the input, and the error after the input.",
              "aria-describedby lists ids separated by spaces; the order is the reading order.",
            ],
          },
          takeaways: [
            "Use real labels, connect hints and errors with aria-describedby, and add autocomplete tokens.",
            "Describe errors in text with a suggested fix, and give long forms an error summary that receives focus.",
            "Do not make users re-enter earlier information (3.3.7) or pass memory tests without help to log in (3.3.8).",
          ],
          resources: [
            {
              title: "Understanding 3.3.7 Redundant Entry",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html",
              note: "Intent, exceptions and examples",
            },
            {
              title: "Understanding 3.3.8 Accessible Authentication (Minimum)",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html",
              note: "What counts as a cognitive function test and the allowed alternatives",
            },
            {
              title: "MDN: autocomplete attribute",
              url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/autocomplete",
              note: "Token list including current-password and one-time-code",
            },
          ],
          body: `Forms are where accessibility failures cost people the most: a missed booking, a rejected application, a locked account. Basic labelling is covered in [HTML and CSS Foundations](#/course/html-css-foundations). Here you engineer the full cycle: instructions, validation, error recovery, and the two form criteria new in WCAG 2.2.

## Labels and instructions that survive

Every field needs a programmatic label (1.3.1, 4.1.2) and visible instructions where input has a required format (3.3.2 Labels or Instructions). Two common failures:

- **Placeholder as label.** The placeholder vanishes as soon as the user types, often has low contrast, and is not a reliable accessible name. Use a real \`<label>\`.
- **Hint text that is not connected.** A format hint sitting under a field is invisible to a screen reader user who tabs straight into it. Connect it with \`aria-describedby\` so it is read after the label.

Use \`autocomplete\` tokens on fields that collect the user's own data (\`name\`, \`email\`, \`tel\`, \`postal-code\`). That meets 1.3.5 Identify Input Purpose and lets browsers and password managers fill fields for people who find typing hard.

Group related controls (radio buttons, a date split into parts) in a \`<fieldset>\` with a \`<legend>\`, so each option is announced with its question.

## Errors: identify, describe, suggest

When validation fails, three criteria apply:

- **3.3.1 Error Identification (A)**: the field in error is identified and the error is described in text.
- **3.3.3 Error Suggestion (AA)**: if you know how to fix it, say so ("Enter a date like 14/06/2027", not "Invalid input").
- **3.3.4 Error Prevention (AA)**: for legal, financial or data-changing submissions, let users review, confirm or reverse.

A robust error pattern for a single field:

\`\`\`html
<label for="email">Email address</label>
<p id="email-hint">We send your ticket here.</p>
<input id="email" name="email" type="email" autocomplete="email"
       aria-describedby="email-hint email-error" aria-invalid="true">
<p id="email-error" class="error">Enter an email address in the format name@example.com</p>
\`\`\`

The order of IDs in \`aria-describedby\` sets the reading order: hint, then error. \`aria-invalid="true"\` exposes the invalid state. Only set it after the user has submitted or left the field, never on page load.

For a long form, also show an **error summary** at the top on submit: a heading such as "There are 2 problems", a list of links to each field, and move focus to the summary's heading. That gives screen reader users an overview and a route to each problem.

Do not rely on colour alone to mark errors (1.4.1). Pair the red border with text and, ideally, an icon with a text alternative.

## Native validation, with care

The browser's built-in constraint validation (\`required\`, \`type="email"\`, \`pattern\`) is keyboard accessible, but its bubble messages disappear, cannot be styled, and vary across browsers. A common production approach: keep the attributes for semantics, add \`novalidate\` to the form, and render your own text errors connected as above on submit.

## 3.3.7 Redundant Entry (Level A)

:::note Version note
New in WCAG 2.2. Information the user already entered in the same process must be auto-populated or available to select, unless re-entering is essential (such as a memory game), needed for security (such as confirming a new password), or the earlier information is no longer valid.
:::

Typical fix: a "Billing address is the same as delivery address" checkbox, or pre-filling step three with the email from step one. This reduces errors for everyone and is critical for people with cognitive or motor disabilities.

## 3.3.8 Accessible Authentication (Minimum) (Level AA)

:::note Version note
New in WCAG 2.2. A cognitive function test (remembering a password, transcribing a code, solving a puzzle) must not be required at any step of authentication unless an alternative method, a mechanism to help (such as copy and paste or a password manager), object recognition, or recognition of the user's own content is available.
:::

In practice this means three engineering rules:

1. **Never block paste** in password or one-time code fields. Blocking paste breaks password managers, which are the "mechanism" the criterion relies on.
2. **Use correct \`autocomplete\`**: \`username\`, \`current-password\`, \`new-password\` and \`one-time-code\`. Browsers and password managers depend on them.
3. **Offer alternatives** to puzzles. If you must use a CAPTCHA, provide a non-cognitive route. Passkeys and email magic links also avoid memory tests.

\`\`\`html
<label for="otp">Six-digit code from your authenticator app</label>
<input id="otp" inputmode="numeric" autocomplete="one-time-code">
\`\`\`

## A worked failure

A community booking form has placeholder-only labels, a red border on errors, a "Re-type your email" field, and a submit button that does nothing visible when validation fails. Map each to its criterion: 3.3.2 for the labels (browsers may use a placeholder as a fallback name, so a scanner can pass the field under 4.1.2 even though the visible label disappears), 1.4.1 and 3.3.1 for colour-only errors, the email confirmation field under 3.3.7 (the Understanding document's advice is not to ask for the same information twice in the same activity, and the security exception covers things like confirming a new password, not an email address), and the silent failure breaks 3.3.1 because no error is described in text. Precise mapping keeps your fixes focused and your report credible.
`,
        },
        {
          id: "live-regions-and-status",
          title: "Live regions, status messages and loading states",
          objectives: [
            "Identify status messages under 4.1.3 and choose between polite and assertive regions",
            "Build live regions that announce reliably by updating content in a region that already exists",
            "Decide when to move focus and when to announce",
          ],
          keyTerms: [
            {
              term: "Status message",
              definition: "A change in content that tells the user about a result, progress or error without taking focus.",
            },
            {
              term: "role=\"status\"",
              definition: "A polite live region for advisory information.",
            },
            {
              term: "role=\"alert\"",
              definition: "An assertive live region for important, time-sensitive messages.",
            },
            {
              term: "aria-busy",
              definition: "Marks a region as being updated so assistive technology can wait for the final content.",
            },
          ],
          check: [
            {
              type: "scenario",
              prompt: "Why might nothing be announced?",
              scenario: "After a filter changes, a React component renders `{count !== null && <p role=\"status\">{count} events found</p>}`. Before the first filter, `count` is null. Screen reader users report hearing nothing the first time they filter.",
              options: [
                "role=\"status\" is not a live region, so it needs aria-live",
                "The region and its text appear at the same moment",
                "The count must be wrapped in an element with role=\"alert\"",
                "React escapes the text, and screen readers skip escaped text",
              ],
              answer: 1,
              feedback: [
                "role=\"status\" has an implicit aria-live value of polite; adding it again is harmless but does not fix this bug.",
                "Correct. Live regions announce changes to existing regions. Render the empty region from the start and update its text.",
                "An alert region created at the same moment has the same problem, and the message is not urgent.",
                "Escaping does not affect what the accessibility tree contains.",
              ],
              explain: "Mount the live region empty on first render and change only its content. Regions inserted along with their text are often not announced.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Prepare a results page for announcements",
            prompt: `The events page shows a hidden toast when filtering finishes. Rewrite it so that:

- an **empty** \`<p role="status">\` exists on load for result counts
- an **empty** element with \`role="alert"\` exists on load for load errors
- the results list has \`aria-labelledby="results-heading"\` pointing at an \`<h2 id="results-heading">\`
- the toast that uses inline \`display:none\` is gone`,
            starter: `<h2>Results</h2>
<div class="toast" style="display:none">12 events found</div>
<ul id="results">
  <li>Spring market</li>
  <li>Repair café</li>
</ul>`,
            solution: `<h2 id="results-heading">Results</h2>
<p role="status" class="visually-hidden"></p>
<p role="alert"></p>
<ul id="results" aria-labelledby="results-heading">
  <li>Spring market</li>
  <li>Repair café</li>
</ul>`,
            checks: [
              {
                description: "An empty status region exists on load",
                selector: "[role=\"status\"]:empty",
                min: 1,
                max: 1,
              },
              {
                description: "An empty alert region exists on load",
                selector: "[role=\"alert\"]:empty",
                min: 1,
                max: 1,
              },
              {
                description: "The heading has id results-heading",
                selector: "h2#results-heading",
              },
              {
                description: "The list is labelled by the heading",
                selector: "ul#results[aria-labelledby=\"results-heading\"]",
              },
              {
                description: "No inline display:none toast",
                selector: "[style*=\"display:none\"], [style*=\"display: none\"]",
                min: 0,
                max: 0,
              },
            ],
            hints: [
              "Leave the regions empty in the markup; script fills them later.",
              "A visually-hidden class keeps the status available to screen readers without showing it.",
            ],
          },
          takeaways: [
            "4.1.3 requires status messages to be exposed through roles or properties without moving focus.",
            "Mount live regions empty and update their text; regions inserted with their text often stay silent.",
            "Use role=\"status\" for most updates and role=\"alert\" only for messages that need immediate action.",
          ],
          resources: [
            {
              title: "Understanding 4.1.3 Status Messages",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html",
              note: "What counts as a status message, with examples",
            },
            {
              title: "MDN: ARIA live regions",
              url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions",
              note: "Politeness, aria-atomic and aria-relevant",
            },
          ],
          body: `Modern interfaces change without a page load: a filter updates a list, a save succeeds, an upload fails. Sighted users notice the change. Screen reader users hear nothing unless you tell assistive technology about it, and moving focus to every change would be worse than silence.

## 4.1.3 Status Messages

Success criterion 4.1.3 Status Messages (AA) says that a status message (a result, progress, success or error message that does not take focus) must be programmatically determinable through role or properties, so assistive technology can present it *without receiving focus*. The mechanism for that is a **live region**.

Status messages include: "12 events match your filters", "Saved", "Uploading, 60%", "3 items in your basket". They do not include a dialog that opens (that takes focus) or a new page.

## The live region toolkit

| Markup | Politeness | Typical use |
|---|---|---|
| \`role="status"\` | polite (implicit \`aria-live="polite"\`) | Results counts, "Saved", non-urgent progress |
| \`role="alert"\` | assertive (implicit \`aria-live="assertive"\`) | Errors that need immediate attention |
| \`aria-live="polite"\` | polite | Custom regions without a semantic role |
| \`<output>\` | has an implicit status role in current specs | Results of a calculation |

Polite announcements wait until the screen reader finishes its current speech. Assertive ones can interrupt. Overusing \`role="alert"\` is a real usability problem: users get cut off mid-sentence for messages that were not urgent.

## The rule that causes most bugs

A live region announces **changes to its content**. It must already exist in the accessibility tree before the change happens. These patterns fail in many browser and screen reader combinations:

- Rendering \`<div role="status">Saved</div>\` for the first time at the moment of saving. The region and its text arrive together, so there is no "change" to announce.
- Toggling a region from \`display: none\` to visible with the text already inside.

The reliable pattern: render an empty region on page load, then set its text.

\`\`\`html
<!-- Present from the start, empty -->
<p role="status" id="results-status" class="visually-hidden"></p>
\`\`\`

The \`visually-hidden\` class is not built in; you write it yourself. It hides the text on screen but keeps it in the accessibility tree, which \`display: none\` would not:

\`\`\`css
.visually-hidden {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0;
}
\`\`\`

\`\`\`javascript
// Later, after filtering
document.getElementById("results-status").textContent = "12 events match your filters";
\`\`\`

Two more details matter in practice. Repeating the same text ("Saved" twice) may not be announced the second time, because nothing changed. Clear the region first or make the message specific ("Saved at 14:02"). And keep messages short: a region that re-announces a whole list on every keystroke is noise.

## Loading states

Loading needs both visual and programmatic feedback:

- Put \`aria-busy="true"\` on a region while its content is being replaced, and remove it when done. Some screen readers wait to announce changes inside a busy region.
- Announce the start of a slow operation only if it takes noticeable time, and always announce the end ("Loaded 12 events" or "Could not load events. Try again.").
- Disabled submit buttons give no explanation. Prefer leaving the button enabled and showing a text status, or keep it focusable and use \`aria-disabled="true"\` with a description.

## A React status hook

In React, the main trap is the first one above: conditionally rendering the region. Keep it mounted and change its text. This save button announces its progress through a region that always exists:

\`\`\`typescript
// file: SaveStatus.tsx
import { useState } from "react";

type SaveState = "idle" | "saving" | "saved" | "error";

const messages: Record<SaveState, string> = {
  idle: "",
  saving: "Saving your event…",
  saved: "Event saved",
  error: "Could not save. Check your connection and try again.",
};

export function SaveStatus({ save }: { save: () => Promise<void> }) {
  const [state, setState] = useState<SaveState>("idle");

  async function handleClick() {
    if (state === "saving") return; // aria-disabled does not block clicks
    setState("saving");
    try {
      await save();
      setState("saved");
    } catch {
      setState("error");
    }
  }

  return (
    <div>
      <button type="button" onClick={handleClick} aria-disabled={state === "saving"}>
        Save event
      </button>
      <p role="status">{state === "error" ? "" : messages[state]}</p>
      <p role="alert">{state === "error" ? messages.error : ""}</p>
    </div>
  );
}
\`\`\`

Both regions are rendered from the first paint, initially empty. Success goes to the polite status region; failure goes to the assertive alert region, because the user needs to act. To test it, render the component and check that the text appears in the right region after a successful and a failed save. Notice what the component does *not* do: it never moves focus. The user stays on the button and can press it again.

## Choosing between focus and announcement

Use this decision rule:

1. If the user must act on new content now (a dialog, an error summary on submit), **move focus** to it.
2. If the user only needs to know something happened, **announce** it in a live region.
3. If nothing meaningful changed for the user, do neither.

Getting this right is most of the difference between an interface that feels calm with a screen reader and one that feels chaotic.
`,
        },
        {
          id: "custom-widgets-apg",
          title: "Custom widgets with APG patterns",
          objectives: [
            "Decide whether a custom widget is needed or a native element will do",
            "Implement roving tabindex for a composite widget",
            "Build the APG tabs pattern with the correct roles, states and keys",
          ],
          keyTerms: [
            {
              term: "APG",
              definition: "The W3C ARIA Authoring Practices Guide, which documents roles, states and keyboard behaviour for widget patterns.",
            },
            {
              term: "Composite widget",
              definition: "A single control containing several focusable parts, such as a tab list or toolbar.",
            },
            {
              term: "aria-activedescendant",
              definition: "Keeps DOM focus on a container while pointing assistive technology at the active child.",
            },
            {
              term: "Automatic activation",
              definition: "A tabs behaviour where moving focus to a tab also selects it.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "A tab list has four tabs and uses roving tabindex. The second tab is selected. How many stops do the tab list and its visible panel add to the page's Tab sequence, as in this lesson's example?",
              options: ["Five", "Two", "Four", "One"],
              answer: 1,
              feedback: [
                "That would be the count if every tab and the panel were separate tab stops.",
                "Correct. The selected tab is the only tab with tabindex=\"0\", and the panel has tabIndex 0 as APG recommends, so the widget adds two stops.",
                "Only one tab is in the Tab sequence with roving tabindex.",
                "The tab list is one stop, but the focusable panel adds a second.",
              ],
              explain: "With roving tabindex the whole tab list is one stop. In this course's example, the panel (tabIndex 0) is the next stop, then the element after it.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Roving tabindex logic",
            prompt: `Write the pure logic behind a roving tabindex widget.

1. \`moveIndex(current, key, count, orientation)\` returns the new active index. For \`"horizontal"\`, \`ArrowRight\` moves forward and \`ArrowLeft\` back; for \`"vertical"\`, \`ArrowDown\` and \`ArrowUp\`. Movement wraps at the ends. \`Home\` goes to 0 and \`End\` to the last index in both orientations. Any other key returns \`current\`.
2. \`tabIndexes(count, active)\` returns an array of \`count\` numbers: \`0\` for the active index and \`-1\` for every other.`,
            starter: `function moveIndex(current, key, count, orientation) {
  if (key === "ArrowRight") return current + 1;
  if (key === "ArrowLeft") return current - 1;
  return current;
}

function tabIndexes(count, active) {
  return new Array(count).fill(0);
}`,
            solution: `function moveIndex(current, key, count, orientation) {
  const next = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
  const prev = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
  if (key === next) return (current + 1) % count;
  if (key === prev) return (current - 1 + count) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return current;
}

function tabIndexes(count, active) {
  return Array.from({ length: count }, (_, i) => (i === active ? 0 : -1));
}`,
            tests: [
              {
                name: "ArrowRight moves forward",
                check: "moveIndex(0, 'ArrowRight', 4, 'horizontal') === 1",
              },
              {
                name: "ArrowRight wraps from the last item",
                check: "moveIndex(3, 'ArrowRight', 4, 'horizontal') === 0",
              },
              {
                name: "ArrowLeft wraps from the first item",
                check: "moveIndex(0, 'ArrowLeft', 4, 'horizontal') === 3",
              },
              {
                name: "Vertical widgets ignore ArrowRight",
                check: "moveIndex(1, 'ArrowRight', 4, 'vertical') === 1",
              },
              {
                name: "ArrowDown moves forward in vertical widgets",
                check: "moveIndex(1, 'ArrowDown', 4, 'vertical') === 2",
              },
              {
                name: "Home and End jump to the ends",
                check: "moveIndex(2, 'Home', 5, 'horizontal') === 0 && moveIndex(2, 'End', 5, 'vertical') === 4",
              },
              {
                name: "Exactly one item is in the tab order",
                check: "JSON.stringify(tabIndexes(3, 1)) === JSON.stringify([-1, 0, -1])",
              },
            ],
            hints: [
              "Pick the forward and backward keys from the orientation first.",
              "Adding count before taking the remainder keeps (current - 1) from going negative.",
            ],
          },
          takeaways: [
            "Prefer native elements; a partial APG pattern makes promises the keyboard cannot keep.",
            "Composite widgets are one Tab stop; arrow keys move within them using roving tabindex or aria-activedescendant.",
            "Keep key-handling logic in pure functions you can unit test, and test the widget with screen readers.",
          ],
          resources: [
            {
              title: "APG: Tabs pattern",
              url: "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/",
              note: "Roles, states, automatic and manual activation",
            },
            {
              title: "APG: Developing a keyboard interface",
              url: "https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/",
              note: "Roving tabindex and aria-activedescendant",
            },
          ],
          body: `Sometimes HTML has no element for the interaction you need. Tabs, tree views, toolbars and comboboxes are the usual examples. The ARIA Authoring Practices Guide (APG) documents a pattern for each: the roles, states and keyboard behaviour users of assistive technology expect. Following a pattern is not optional decoration; it is how your widget becomes predictable.

## First, try not to build one

Before you write a custom widget, check whether a native or simpler alternative meets the need:

- A "dropdown" that just navigates is a list of links in a disclosure (\`<details>\` or a button with \`aria-expanded\`), not an ARIA menu.
- A select box with a dozen options is a \`<select>\`.
- A set of filters is a group of checkboxes in a \`<fieldset>\`.
- An accordion is a series of disclosure buttons, or \`<details>\` elements.

APG patterns are demanding, and partial implementations are often worse than none, because the role makes a promise the keyboard support does not keep. Treat APG examples as reference implementations to learn from, and still test your own version with real assistive technology.

## Composite widgets and the single tab stop

A **composite widget** is one control made of several focusable parts, such as a tab list. Users expect it to be one stop in the Tab order: Tab moves into the widget and out again, and arrow keys move between its parts. That keeps the Tab sequence short.

The common implementation is **roving tabindex**:

1. Exactly one item has \`tabindex="0"\` (the active one); all others have \`tabindex="-1"\`.
2. Arrow keys move focus to the next or previous item, wrapping at the ends, and update which item has \`tabindex="0"\`.
3. \`Home\` and \`End\` move to the first and last item.
4. When the user tabs back in, focus returns to the last active item.

The alternative, \`aria-activedescendant\`, keeps DOM focus on the container and points to the active item by ID. It suits comboboxes and grids where focus must stay in a text input.

## The tabs pattern

APG tabs need three roles and a few states:

- \`role="tablist"\` on the container, with an accessible name.
- \`role="tab"\` on each tab, \`aria-selected="true"\` on the selected one, and \`aria-controls\` pointing at its panel.
- \`role="tabpanel"\` on each panel, labelled by its tab with \`aria-labelledby\`.

APG describes two activation models. With **automatic activation**, moving focus with arrows also selects the tab. With **manual activation**, arrows move focus and Enter or Space selects. Use automatic activation when panels are already rendered and switching is instant; use manual when showing a panel is slow, so users are not forced to wait on every arrow press.

Here is an automatic-activation tabs component with roving tabindex:

\`\`\`typescript
// file: Tabs.tsx
import { useId, useRef, useState, type KeyboardEvent } from "react";

export type Tab = { id: string; label: string; content: string };

export function nextIndex(current: number, key: string, count: number): number {
  if (key === "ArrowRight") return (current + 1) % count;
  if (key === "ArrowLeft") return (current - 1 + count) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return current;
}

export function Tabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const [selected, setSelected] = useState(0);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const base = useId();

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault(); // stop Home and End scrolling the page
    const next = nextIndex(selected, event.key, tabs.length);
    setSelected(next);
    refs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={label}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => { refs.current[i] = el; }}
            id={\`\${base}-tab-\${tab.id}\`}
            type="button"
            role="tab"
            aria-selected={i === selected}
            aria-controls={\`\${base}-panel-\${tab.id}\`}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={onKeyDown}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          id={\`\${base}-panel-\${tab.id}\`}
          role="tabpanel"
          aria-labelledby={\`\${base}-tab-\${tab.id}\`}
          tabIndex={0}
          hidden={i !== selected}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
\`\`\`

Points to notice. The key logic lives in a pure function, \`nextIndex\`, which you can test without a DOM (and will write yourself in the exercise). The tab elements are real \`<button>\`s, so clicks and focus work natively; ARIA only adds the tab semantics. The ref callback uses a block body, because React 19's types reject a ref callback that implicitly returns a value. The panel gets \`tabIndex={0}\` so keyboard users can reach panel content that contains no focusable elements, as APG recommends. To test it, render the component and check that arrow keys move both focus and selection and that only one tab is in the Tab order.

## Combobox caveats

The combobox (a text input with a popup list of suggestions) is the hardest common pattern. Its ARIA has changed significantly between ARIA 1.0, 1.1 and 1.2, and support varies across screen readers. If you need one, follow the current APG combobox pattern exactly, use a well-tested library where possible, and budget time for screen reader testing on several platforms. Often a plain \`<select>\`, or a text input with a search button and a list of results, is good enough. A native \`<input>\` with \`<datalist>\` is simpler to build than a combobox, but test it before you rely on it. MDN warns that its options do not grow with page zoom, and that some screen reader and browser pairs, including NVDA with Firefox, do not announce them.

Building component libraries with these patterns is covered further in [UI/UX and Design Systems](#/course/uiux-design-systems) and, for React state, [Advanced React and State Management](#/course/advanced-react-state-management).
`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Where should focus go after the deletion?",
            scenario: "A list shows five saved events, each with a \"Remove\" button. A keyboard user removes the third event. The item and its button are removed from the DOM.",
            options: [
              "Nowhere; the browser will move it to the next button",
              "To the page's h1, so the user can start again",
              "To the next item's Remove button or the heading",
              "To a toast message that confirms the removal",
            ],
            answer: 2,
            feedback: [
              "When the focused element is removed, focus usually falls back to the body, and keyboard users lose their place.",
              "This sends the user far from where they were working in the list.",
              "Correct. Keep the user close to where they were. Announce the removal with a status message too.",
              "Toasts are usually not focusable and disappear; use a live region to announce instead.",
            ],
            explain: "When you remove the focused element, move focus to a logical neighbour and announce the change through a live region.",
          },
          {
            type: "multi",
            prompt: "Which of these does a `<dialog>` opened with `showModal()` provide without extra code?",
            options: [
              "Content outside the dialog becomes inert",
              "Escape fires a cancel event that closes it",
              "Focus returns to the trigger when React unmounts it",
              "It is placed in the top layer above other content",
              "The safest button is chosen for initial focus",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. The rest of the document is inert while a modal dialog is open.",
              "Correct. The default action of cancel closes the dialog.",
              "If the dialog element is removed from the DOM, there is no close step to restore focus; you must handle it.",
              "Correct. Modal dialogs render in the top layer.",
              "The browser focuses the first focusable element (or one with autofocus); it cannot know which action is safest.",
            ],
            explain: "showModal() handles inertness, the top layer and Escape, and close() returns focus. Choosing the initial focus is still your job, and so is focus return when a framework removes the dialog without closing it.",
          },
          {
            type: "debug",
            prompt: "Click the line that breaks the reading order of the email field's description.",
            language: "html",
            code: `<label for="email">Email address</label>
<p id="email-hint">We send your ticket here.</p>
<input id="email" type="email" autocomplete="email"
       aria-describedby="email-error email-hint" aria-invalid="true">
<p id="email-error">Enter an email address in the format name@example.com</p>`,
            answerLine: 4,
            fix: "       aria-describedby=\"email-hint email-error\" aria-invalid=\"true\">",
            explain: "The order of IDs in aria-describedby is the reading order. Users should hear the hint, then the error, matching the visual order.",
          },
          {
            type: "single",
            prompt: "A multi-step volunteer sign-up asks for a postal address in step 1 and again for \"Where should we post your badge?\" in step 3. What does 3.3.7 Redundant Entry require?",
            options: [
              "Nothing, as long as step 3 has its own clear label",
              "Combining steps 1 and 3 onto one page",
              "Pre-filling it or offering the earlier address",
              "Removing the address question from step 1",
            ],
            answer: 2,
            feedback: [
              "A label does not reduce re-entry; 3.3.7 is about not making users type it again.",
              "The criterion does not require restructuring the process, only avoiding redundant typing.",
              "Correct. Auto-populate it or offer it for selection, unless an exception applies.",
              "The information is needed; the fix is reuse, not removal.",
            ],
            explain: "3.3.7 requires previously entered information to be auto-populated or available to select within the same process.",
          },
          {
            type: "fill",
            prompt: "An inline success message such as \"Event saved\" should be placed in an element with `role=\"____\"`, which is a polite live region.",
            accept: ["status"],
            explain: "role=\"status\" is a polite live region suitable for advisory messages under 4.1.3.",
          },
          {
            type: "single",
            prompt: "In the APG tabs pattern with automatic activation, what happens when focus is on the first tab and the user presses ArrowRight?",
            options: [
              "Focus and selection both move to the second tab",
              "Focus moves to the second tab; Enter is needed to select it",
              "Focus moves into the first tab's panel",
              "Nothing, as Tab is used to move between tabs",
            ],
            answer: 0,
            feedback: [
              "Correct. Automatic activation selects a tab when it receives focus.",
              "That describes manual activation, used when showing a panel is slow.",
              "Arrow keys move between tabs; Tab moves to the panel.",
              "In the tabs pattern, Tab leaves the tab list; arrows move within it.",
            ],
            explain: "Automatic activation couples focus and selection; manual activation separates them and needs Enter or Space.",
          },
          {
            type: "short",
            prompt: "A teammate proposes an ARIA `menu` with `menuitem` roles for the site's main navigation drop-downs. Explain what you would recommend instead and why.",
            modelAnswer: "Use a disclosure pattern: a button with aria-expanded that shows a list of ordinary links, inside a named nav landmark. ARIA menus are for application-style command menus and promise arrow-key navigation, type-ahead and different screen reader modes. Site navigation users expect links and Tab, and a menu role that is only partly implemented is worse than plain links.",
            keyPoints: [
              "Recommends a disclosure button with aria-expanded and a list of links",
              "Explains that the menu role implies application-style keyboard behaviour that must be fully implemented",
              "Notes that navigation links are expected to behave as links in a nav landmark",
            ],
          },
        ],
      },
    },
    {
      id: "inclusive-visual-content-design",
      title: "Inclusive visual and content design",
      summary: "Contrast, colour independence, zoom and reflow, text spacing, motion, target size, dragging alternatives, media and cognitive accessibility.",
      lessons: [
        {
          id: "contrast-and-colour",
          title: "Contrast, non-text contrast and colour independence",
          objectives: [
            "Compute WCAG contrast ratios from relative luminance",
            "Apply the 4.5:1, 3:1 and non-text 3:1 thresholds to real states and components",
            "Convey information without relying on colour alone, including in forced colours mode",
          ],
          keyTerms: [
            {
              term: "Relative luminance",
              definition: "The brightness of a colour from 0 (black) to 1 (white), computed from linearised sRGB channels.",
            },
            {
              term: "Contrast ratio",
              definition: "(L1 + 0.05) / (L2 + 0.05) with L1 the lighter colour; ranges from 1:1 to 21:1.",
            },
            {
              term: "Large text",
              definition: "At least 18 point, or 14 point bold; needs 3:1 instead of 4.5:1.",
            },
            {
              term: "Forced colours",
              definition: "A mode such as Windows contrast themes where the user's palette replaces author colours.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "A tool shows \"4.5:1\" for grey body text, but the unrounded ratio is 4.47:1. Does it meet 1.4.3 at normal size?",
              options: [
                "Yes, ratios are rounded to one decimal place",
                "No, the threshold is exact and 4.47 is below it",
                "Yes, if the text is also bold",
                "No, body text needs 7:1 at Level AA",
              ],
              answer: 1,
              feedback: [
                "WCAG does not allow rounding up to reach a threshold; compare the unrounded value.",
                "Correct. 4.47 is below 4.5, so it fails for normal-size text.",
                "Bold only counts as large text from 14 point; ordinary bold body text still needs 4.5:1.",
                "7:1 is the AAA requirement (1.4.6), not AA.",
              ],
              explain: "Thresholds are exact. Round only for display, never for the pass or fail decision.",
            },
            {
              type: "multi",
              prompt: "Which of these must meet 3:1 under 1.4.11 Non-text Contrast?",
              options: [
                "The border that shows where a text input is",
                "The keyboard focus indicator around a button",
                "A decorative wave illustration in the page header",
                "The line in a chart that carries the data",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Correct. If the border is the only visual cue identifying the input, it needs 3:1 against adjacent colours.",
                "Correct. Focus indicators are visual information required to identify a state.",
                "Purely decorative graphics are not required to meet non-text contrast.",
                "Correct. Graphical objects required to understand content need 3:1.",
              ],
              explain: "1.4.11 covers what is needed to identify components and their states, and meaningful parts of graphics. Decoration is exempt.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Build a WCAG contrast checker",
            prompt: `\`luminance(hex)\` is done. Write:

1. \`contrastRatio(a, b)\`: the WCAG ratio for two \`#rrggbb\` colours, in either order (always ≥ 1).
2. \`checkPair(fg, bg, kind)\`: returns \`{ ratio, pass }\`. \`kind\` is \`"text"\` (4.5), \`"large-text"\` (3) or \`"non-text"\` (3). \`ratio\` is rounded to 2 decimals for display; \`pass\` must use the **unrounded** ratio.`,
            starter: `function channel(v) {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

function contrastRatio(a, b) {
  return (luminance(a) + 0.05) / (luminance(b) + 0.05);
}

function checkPair(fg, bg, kind) {
  const ratio = Math.round(contrastRatio(fg, bg) * 10) / 10;
  return { ratio, pass: ratio >= 4.5 };
}`,
            solution: `function channel(v) {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

function contrastRatio(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  const light = Math.max(la, lb);
  const dark = Math.min(la, lb);
  return (light + 0.05) / (dark + 0.05);
}

const THRESHOLDS = { text: 4.5, "large-text": 3, "non-text": 3 };

function checkPair(fg, bg, kind) {
  const exact = contrastRatio(fg, bg);
  return { ratio: Math.round(exact * 100) / 100, pass: exact >= THRESHOLDS[kind] };
}`,
            tests: [
              {
                name: "black on white is 21:1",
                check: "Math.abs(contrastRatio('#000000', '#ffffff') - 21) < 1e-9",
              },
              {
                name: "order does not matter",
                check: "Math.abs(contrastRatio('#ffffff', '#767676') - contrastRatio('#767676', '#ffffff')) < 1e-12 && contrastRatio('#ffffff', '#767676') > 1",
              },
              {
                name: "#767676 on white passes for text at 4.54",
                check: "JSON.stringify(checkPair('#767676', '#ffffff', 'text')) === JSON.stringify({ ratio: 4.54, pass: true })",
              },
              {
                name: "#777777 on white fails for text despite rounding near 4.5",
                check: "checkPair('#777777', '#ffffff', 'text').pass === false && checkPair('#777777', '#ffffff', 'text').ratio === 4.48",
              },
              {
                name: "#777777 on white passes as large text",
                check: "checkPair('#777777', '#ffffff', 'large-text').pass === true",
              },
              {
                name: "a light border fails non-text contrast",
                check: "checkPair('#cccccc', '#ffffff', 'non-text').pass === false",
              },
            ],
            hints: [
              "Put the lighter luminance on top: Math.max and Math.min.",
              "Keep the exact ratio for the comparison and round a copy for display.",
            ],
          },
          takeaways: [
            "Text needs 4.5:1 (3:1 if large); UI component boundaries, states and meaningful graphics need 3:1.",
            "Compute contrast with the exact WCAG formula and never round to reach a threshold.",
            "Never use colour as the only cue, and use outline-based focus rings that survive forced colours.",
          ],
          resources: [
            {
              title: "WCAG 2.2: relative luminance definition",
              url: "https://www.w3.org/TR/WCAG22/#dfn-relative-luminance",
              note: "The normative formula, including the 0.04045 threshold",
            },
            {
              title: "Understanding 1.4.11 Non-text Contrast",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html",
              note: "What counts as a component, state or graphical object",
            },
            {
              title: "MDN: forced-colors",
              url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors",
              note: "Media feature and system colour keywords",
            },
          ],
          body: `Contrast failures are among the most common issues found in audits, and they are completely preventable. They are also one of the few areas where WCAG gives you an exact formula, so you can compute pass or fail in code and stop arguing about it in design reviews.

## The criteria

- **1.4.3 Contrast (Minimum), AA**: text and images of text need a contrast ratio of at least **4.5:1**, or **3:1** for large text. Large means at least 18 point, or 14 point bold. In CSS pixels that is roughly 24px regular or about 18.66px bold.
- **1.4.11 Non-text Contrast, AA**: visual information needed to identify user interface components and their states (input borders, focus indicators, checkbox ticks, the selected state of a toggle) and meaningful parts of graphics (chart lines, icons without text) need **3:1** against adjacent colours.
- **1.4.1 Use of Color, A**: colour must not be the only visual means of conveying information, indicating an action or distinguishing an element.

Exceptions to 1.4.3 include disabled controls, pure decoration, text that is part of a logo, and text in pictures that contain significant other visual content.

## The formula

Contrast ratio is defined from **relative luminance**, a measure of how bright a colour is on a scale from 0 (black) to 1 (white):

1. Convert each 8-bit sRGB channel to 0–1: \`c = value / 255\`.
2. Linearise: if \`c <= 0.04045\`, then \`c / 12.92\`; otherwise \`((c + 0.055) / 1.055) ** 2.4\`.
3. Luminance \`L = 0.2126 * R + 0.7152 * G + 0.0722 * B\`.
4. Ratio = \`(L1 + 0.05) / (L2 + 0.05)\`, where \`L1\` is the lighter colour.

The ratio runs from 1:1 (identical colours) to 21:1 (black on white). Notice the weights: green contributes most to perceived brightness and blue least, which is why pure blue \`#0000ff\` on black has poor contrast even though it looks vivid.

\`\`\`javascript
function channel(v) {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}
// #767676 on white is about 4.54:1, just above the 4.5:1 line
\`\`\`

:::note Version note
Older documents (and the WCAG 2.0 text) give the linearisation threshold as 0.03928. WCAG 2.2 uses 0.04045, the value from the sRGB standard. The difference cannot change a pass or fail result for 8-bit colours, but use 0.04045 in new code. WCAG 3 drafts have explored a different contrast model; it is not a conformance requirement, so test against the WCAG 2.2 ratio.
:::

## Do not round your way to a pass

The thresholds are exact. A ratio of 4.48:1 fails 4.5:1 even though a tool might display "4.5". Compare the unrounded value, and round only for display. In the exercise you will write a checker that reports both.

## Where contrast bugs hide

The obvious case is light grey body text. The less obvious ones are where automated tools struggle:

- **Text over images or gradients.** The ratio varies across the background. Test the worst point, or add a solid or semi-opaque backing behind the text.
- **States.** Hover, focus, visited, selected and disabled each have their own colours. A design may pass in its default state and fail on hover.
- **Placeholders.** If a placeholder conveys information, it must meet 4.5:1. Many default placeholder colours do not.
- **Focus indicators.** Under 1.4.11 the indicator must reach 3:1 against the adjacent colours. A 1px light-blue ring on a white page often fails.
- **Dark mode.** Every pair has to be checked again; design tokens should encode tested pairs, not single colours. See [UI/UX and Design Systems](#/course/uiux-design-systems) for token-based colour systems.

## Colour independence in practice

A form that marks errors only with a red border fails 1.4.1 for people who cannot distinguish red, and also on monochrome screens. A chart with five coloured lines and a colour-only legend fails too. Fixes are additive: text error messages, icons with text alternatives, patterns or direct labels on chart lines, and underlined links in body text. Links distinguished only by colour need a 3:1 contrast against surrounding text plus a non-colour cue on hover and focus, according to the WCAG technique; underlines are simpler and clearer.

## Forced colours

Windows contrast themes replace your colours with a user-chosen palette, exposed in CSS as \`@media (forced-colors: active)\`. Backgrounds and box shadows may disappear, so a focus ring made from \`box-shadow\` can vanish. Use \`outline\` for focus indicators (it is preserved and recoloured), and use system colour keywords such as \`CanvasText\` and \`Highlight\` where you need to restore a meaningful border. Test this mode during your preference checks.
`,
        },
        {
          id: "resize-reflow-text-spacing",
          title: "Resize, reflow at 320 CSS pixels and text spacing",
          objectives: [
            "Test and fix layouts for 200% text resize and 400% zoom reflow",
            "Apply the 1.4.12 text-spacing values and find what they break",
            "Use intrinsic CSS sizing so layouts depend on their content",
          ],
          keyTerms: [
            {
              term: "Reflow",
              definition: "Content adapting to a 320 CSS pixel wide viewport without two-dimensional scrolling.",
            },
            {
              term: "Two-dimensional scrolling",
              definition: "Needing to scroll both horizontally and vertically to read content.",
            },
            {
              term: "Intrinsic sizing",
              definition: "Letting content determine size with min-height, max-width, min() and auto-fit instead of fixed dimensions.",
            },
          ],
          check: [
            {
              type: "scenario",
              prompt: "Does this page fail 1.4.10 Reflow?",
              scenario: "At 320 CSS pixels wide, an event page shows everything in one column. A 9-column ticket price table scrolls horizontally inside its own bordered container. Nothing else scrolls sideways.",
              options: [
                "Yes, any horizontal scrolling fails reflow",
                "No, data tables are an allowed exception",
                "Yes, unless the table is replaced with an image",
                "No, reflow is a mobile-device requirement",
              ],
              answer: 1,
              feedback: [
                "Content that needs two-dimensional layout for its meaning, such as data tables, may scroll inside its container.",
                "Correct. The table needs its columns to make sense. The rest of the page reflows, so the page passes.",
                "An image of a table would create new failures, such as images of text and missing structure.",
                "Reflow is defined in CSS pixels and applies to desktop zoom as much as to small screens.",
              ],
              explain: "1.4.10 allows two-dimensional scrolling for parts of content that require it, such as data tables, as long as the rest of the page reflows.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which criterion does each failure break?",
            prompt: "Sort each observed problem under the success criterion it most directly fails.",
            categories: ["1.4.4 Resize Text", "1.4.10 Reflow", "1.4.12 Text Spacing"],
            items: [
              {
                text: "Card titles are clipped by a fixed-height box at 200% zoom",
                category: "1.4.4 Resize Text",
              },
              {
                text: "Form labels overlap their inputs when text is enlarged to 200%",
                category: "1.4.4 Resize Text",
              },
              {
                text: "The whole page scrolls sideways in a 320 CSS pixel wide window",
                category: "1.4.10 Reflow",
              },
              {
                text: "At 400% zoom a sticky header covers most of the viewport",
                category: "1.4.10 Reflow",
              },
              {
                text: "A button label is cut off once letter spacing is 0.12em",
                category: "1.4.12 Text Spacing",
              },
              {
                text: "Paragraphs overlap the next section when line height is set to 1.5",
                category: "1.4.12 Text Spacing",
              },
            ],
            explain: "Resize Text is about scaling text to 200%. Reflow is about a 320 CSS pixel viewport (400% zoom) without two-dimensional scrolling. Text Spacing is about user-applied line, paragraph, letter and word spacing.",
          },
          takeaways: [
            "Text (except captions and images of text) must resize to 200%, and pages must reflow at 320 CSS pixels without two-dimensional scrolling.",
            "Users may apply 1.5 line height, 2× paragraph spacing, 0.12em letter and 0.16em word spacing; nothing may break.",
            "Fixed heights, fixed widths and overflow: hidden cause most failures; prefer intrinsic sizing.",
          ],
          resources: [
            {
              title: "Understanding 1.4.10 Reflow",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
              note: "The 320 CSS pixel width and its exceptions",
            },
            {
              title: "Understanding 1.4.12 Text Spacing",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html",
              note: "The four spacing values and testing approach",
            },
          ],
          body: `Many people with low vision use browser zoom, larger default text sizes or their own style overrides. Three AA criteria protect them, and all three are really about one engineering habit: layouts that adapt to their content instead of assuming a fixed size.

## 1.4.4 Resize Text (AA)

Text, except captions and images of text, must be resizable up to 200% without assistive technology and without loss of content or functionality. (Images of text are covered by 1.4.5 Images of Text.) Browser zoom usually satisfies this if the layout survives it. The failures come from fixed heights and clipping:

\`\`\`css
/* Fails at 200%: text overflows a fixed box and is clipped */
.card-title { height: 48px; overflow: hidden; }

/* Adapts: the box grows with its text */
.card-title { min-height: 3rem; }
\`\`\`

Set font sizes in \`rem\` or \`em\` so they also respect a user's default font size setting, which browser zoom does not change. A \`font-size: 14px\` root overrides the user's preference; leave the root at the browser default (\`100%\`).

## 1.4.10 Reflow (AA)

Content must be presented without loss of information or functionality, and without scrolling in two dimensions, at a width equivalent to **320 CSS pixels** for vertically scrolling content (or a height of 256 CSS pixels for horizontally scrolling content). 320 CSS pixels is what a 1280px-wide desktop window shows at 400% zoom. In other words: at 400% zoom, a page must collapse into a single column that only scrolls vertically.

Exceptions: content that genuinely needs two-dimensional layout for its meaning or use, such as maps, diagrams, video, games, presentations and data tables. A wide data table may scroll horizontally *inside its own container*; the rest of the page must not.

\`\`\`css
.table-wrap {
  overflow-x: auto;   /* only the table scrolls sideways */
}
.layout {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
}
\`\`\`

The \`min(100%, 18rem)\` trick stops a grid track from forcing overflow when the viewport is narrower than 18rem. Common reflow failures:

- Fixed-width containers (\`width: 960px\`) and long unbroken strings such as URLs. Use \`max-width\` and \`overflow-wrap: anywhere\` for user-generated text.
- Sticky headers and footers that, at 400% zoom, cover most of the viewport. Make them static below a height threshold with a media query on height, or reduce them.
- Off-canvas menus whose close button ends up off-screen.
- Toolbars of icons that do not wrap.

Phones need one more thing: \`<meta name="viewport" content="width=device-width, initial-scale=1">\` in the head. Without it, many mobile browsers lay the page out at a desktop width and shrink it, so your narrow layout never appears.

Test it in your browser by setting the window to 1280px wide and zooming to 400%, or by using responsive mode at 320px wide. Responsive design basics are covered in [HTML and CSS Foundations](#/course/html-css-foundations); here the point is that responsiveness is an accessibility requirement, not only a mobile convenience.

## 1.4.12 Text Spacing (AA)

People with dyslexia and low vision often apply their own spacing with a browser extension or user stylesheet. Content must not lose information or functionality when users set:

| Property | Value |
|---|---|
| Line height | at least 1.5 times the font size |
| Spacing after paragraphs | at least 2 times the font size |
| Letter spacing | at least 0.12 times the font size |
| Word spacing | at least 0.16 times the font size |

You do not have to use these values in your design. You have to make sure nothing breaks when a user applies them. The usual breakage is again fixed heights: buttons whose labels get clipped, cards with \`overflow: hidden\`, and labels positioned absolutely over inputs. This bookmarklet-style stylesheet is a quick test:

\`\`\`css
* {
  line-height: 1.5 !important;
  letter-spacing: 0.12em !important;
  word-spacing: 0.16em !important;
}
p { margin-bottom: 2em !important; }
\`\`\`

## A worked review

A community events card has a fixed 380px width, a 40px-tall title box with \`overflow: hidden\`, an icon-only "Share" toolbar laid out with \`white-space: nowrap\`, and an event description in \`font-size: 12px\` set on \`html\`. Review it criterion by criterion:

1. **1.4.4**: the title is clipped at 200% zoom. Replace the height with \`min-height\`.
2. **1.4.10**: the fixed width and non-wrapping toolbar force horizontal scrolling at 320px. Use \`max-width: 100%\` and \`flex-wrap: wrap\`.
3. **1.4.12**: added letter spacing clips the title further. The same \`min-height\` fix resolves it.
4. The pixel root font size ignores the user's preferred text size. That is not a separate failure of a single criterion in every case, but it makes 1.4.4 harder to meet and defeats a setting people rely on. Set the root to \`100%\` and size text in \`rem\`.

Each fix makes the layout *depend on its content*. That is the habit that prevents all three classes of failure at once.
`,
        },
        {
          id: "motion-and-pointer",
          title: "Motion, target size and dragging alternatives",
          objectives: [
            "Respect prefers-reduced-motion and provide controls for auto-moving content",
            "Apply 2.5.8 Target Size (Minimum), including the spacing exception geometry",
            "Provide single-pointer alternatives to dragging under 2.5.7",
          ],
          keyTerms: [
            {
              term: "prefers-reduced-motion",
              definition: "A CSS media feature reflecting the user's operating-system request for less motion.",
            },
            {
              term: "Undersized target",
              definition: "A pointer target smaller than 24 by 24 CSS pixels.",
            },
            {
              term: "Spacing exception",
              definition: "An undersized target passes if a 24 CSS pixel circle centred on it intersects no other target or undersized-target circle.",
            },
            {
              term: "Single pointer",
              definition: "Input with one point of contact, such as a mouse click or a single tap, without a path or multiple fingers.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "A sortable list supports drag-and-drop with the mouse and Alt+Arrow keys on the keyboard. Does it meet 2.5.7 Dragging Movements?",
              options: [
                "Yes, the keyboard method is the required alternative",
                "No, it also needs a non-drag pointer method",
                "Yes, sorting is an essential use of dragging",
                "No, drag-and-drop is not allowed at Level AA",
              ],
              answer: 1,
              feedback: [
                "Keyboard support satisfies 2.1.1 Keyboard, but 2.5.7 asks for a pointer alternative such as Move up and Move down buttons.",
                "Correct. Add a click or tap method, for example buttons or a Move to menu.",
                "Reordering can be done without dragging, so dragging is not essential.",
                "Dragging is allowed; it just cannot be the only pointer method.",
              ],
              explain: "2.5.7 requires a single-pointer alternative that does not involve dragging. Keyboard support is a separate requirement.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check 2.5.8 target size with the spacing exception",
            prompt: `Each target is \`{ id, x, y, width, height }\` in CSS pixels (top-left corner and size). Write \`targetSizeFailures(targets)\` that returns the ids of targets failing 2.5.8, in input order, considering only size and the Spacing exception:

- A target at least 24×24 passes.
- An undersized target passes if a circle of **diameter 24** centred on its bounding box does not intersect any **other target's rectangle** and does not intersect the circle of any **other undersized target**.
- Treat touching (distance exactly equal) as not intersecting.

\`distToRect(px, py, t)\` is provided.`,
            starter: `function distToRect(px, py, t) {
  const dx = Math.max(t.x - px, 0, px - (t.x + t.width));
  const dy = Math.max(t.y - py, 0, py - (t.y + t.height));
  return Math.hypot(dx, dy);
}

function targetSizeFailures(targets) {
  // Bug: ignores the spacing exception
  return targets.filter((t) => t.width < 24 || t.height < 24).map((t) => t.id);
}`,
            solution: `function distToRect(px, py, t) {
  const dx = Math.max(t.x - px, 0, px - (t.x + t.width));
  const dy = Math.max(t.y - py, 0, py - (t.y + t.height));
  return Math.hypot(dx, dy);
}

const RADIUS = 12;
const isSmall = (t) => t.width < 24 || t.height < 24;
const centre = (t) => [t.x + t.width / 2, t.y + t.height / 2];

function targetSizeFailures(targets) {
  return targets
    .filter((t) => {
      if (!isSmall(t)) return false;
      const [cx, cy] = centre(t);
      return targets.some((o) => {
        if (o === t) return false;
        if (distToRect(cx, cy, o) < RADIUS) return true;
        if (!isSmall(o)) return false;
        const [ox, oy] = centre(o);
        return Math.hypot(cx - ox, cy - oy) < 2 * RADIUS;
      });
    })
    .map((t) => t.id);
}`,
            tests: [
              {
                name: "24 by 24 targets pass even when adjacent",
                check: "targetSizeFailures([{id:'a',x:0,y:0,width:24,height:24},{id:'b',x:24,y:0,width:24,height:24}]).length === 0",
              },
              {
                name: "16px icons 20px apart fail (circles overlap)",
                check: "JSON.stringify(targetSizeFailures([{id:'a',x:0,y:0,width:16,height:16},{id:'b',x:20,y:0,width:16,height:16}])) === JSON.stringify(['a','b'])",
              },
              {
                name: "16px icons 24px apart pass (circles touch)",
                check: "targetSizeFailures([{id:'a',x:0,y:0,width:16,height:16},{id:'b',x:24,y:0,width:16,height:16}]).length === 0",
              },
              {
                name: "a lone small target passes",
                check: "targetSizeFailures([{id:'solo',x:100,y:100,width:10,height:10}]).length === 0",
              },
              {
                name: "a small target too close to a large one fails, the large one passes",
                check: "JSON.stringify(targetSizeFailures([{id:'big',x:0,y:0,width:40,height:40},{id:'tiny',x:42,y:12,width:16,height:16}])) === JSON.stringify(['tiny'])",
              },
              {
                name: "a small target far enough from a large one passes",
                check: "targetSizeFailures([{id:'big',x:0,y:0,width:40,height:40},{id:'tiny',x:52,y:12,width:16,height:16}]).length === 0",
              },
            ],
            hints: [
              "A circle of diameter 24 has radius 12. It intersects a rectangle when the distance from its centre to the rectangle is less than 12.",
              "Two undersized targets' circles intersect when their centres are less than 24 apart.",
            ],
          },
          takeaways: [
            "Treat motion as an enhancement inside prefers-reduced-motion: no-preference, and give auto-moving content a pause control.",
            "Pointer targets need 24×24 CSS pixels, or enough spacing that 24px circles do not reach other targets.",
            "Every dragging interaction needs a single-pointer alternative; keyboard support alone does not meet 2.5.7.",
          ],
          resources: [
            {
              title: "Understanding 2.5.8 Target Size (Minimum)",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html",
              note: "Exceptions and the spacing circle explained with diagrams",
            },
            {
              title: "Understanding 2.5.7 Dragging Movements",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html",
              note: "Examples of single-pointer alternatives",
            },
            {
              title: "MDN: prefers-reduced-motion",
              url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion",
              note: "Media feature reference and examples",
            },
          ],
          body: `Motion and pointer criteria protect two different groups: people for whom movement on screen causes nausea, dizziness, distraction or seizures, and people whose hands do not move precisely. Both groups are large, and both are poorly served by "delightful" interfaces built on parallax, auto-playing carousels, tiny icon buttons and drag-only interactions.

## Flashing and auto-moving content

- **2.3.1 Three Flashes or Below Threshold (A)**: nothing flashes more than three times in any one-second period, unless the flash is below the general and red flash thresholds. This is a safety requirement: flashing can trigger seizures. Avoid flashing effects entirely rather than measuring them.
- **2.2.2 Pause, Stop, Hide (A)**: moving, blinking or scrolling content that starts automatically, lasts more than five seconds and is shown alongside other content needs a way to pause, stop or hide it. Auto-advancing carousels and animated backgrounds need a visible pause button, reachable by keyboard.
- **2.3.3 Animation from Interactions (AAA)**: motion animation triggered by interaction can be disabled, unless essential. It is AAA, but its practical fix, honouring the reduced-motion preference, is cheap and widely expected.

## \`prefers-reduced-motion\`

Operating systems let users ask for reduced motion, and CSS exposes that setting as a media feature. The safest pattern treats motion as an enhancement that you add only when the user has not asked for less:

\`\`\`css
.panel { transition: opacity 150ms ease; }

@media (prefers-reduced-motion: no-preference) {
  .panel { transition: opacity 150ms ease, transform 300ms ease; }
  .hero { animation: drift 20s linear infinite; }
}
\`\`\`

Reduced motion does not mean *no* change. Fades and colour transitions are usually fine; large movements, zooms, parallax, spinning and scroll-linked effects are what to remove. In JavaScript, check the same preference with \`matchMedia\`:

\`\`\`javascript
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
element.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
\`\`\`

:::note Version note
\`prefers-reduced-motion\` has been supported across major browsers since January 2020 and is Baseline Widely available. Scroll-driven animations (\`animation-timeline\`) became Baseline Newly available in 2026; wrap them in the \`no-preference\` query too, as they tie motion directly to scrolling.
:::

## 2.5.8 Target Size (Minimum) (AA)

:::note Version note
New in WCAG 2.2. The size of the target for pointer inputs is at least 24 by 24 CSS pixels, with five exceptions: **Spacing**, **Equivalent** (another control on the same page does the same thing and meets the criterion), **Inline** (the target is in a sentence or constrained by the line height of non-target text), **User agent control** (sized by the browser and not modified by the author) and **Essential**.
:::

The Spacing exception is the one engineers must compute. An undersized target (smaller than 24 by 24) passes if, when a circle with a **24 CSS pixel diameter** is centred on the bounding box of each undersized target, the circles do not intersect another target or the circle for another undersized target. In plain terms: small targets are fine if there is enough empty space around them that a 24px "finger" on one cannot land on another.

Worked example: a row of 16×16 icon buttons. Their centres are 20px apart. Each one's 24px circle has radius 12, so two neighbouring circles overlap (20 < 24). They fail. Increase the gap so the centres are at least 24px apart, or better, pad each button out to at least 24×24 so it is not undersized at all.

\`\`\`css
.icon-button {
  min-inline-size: 24px;
  min-block-size: 24px;
  display: inline-grid;
  place-items: center;   /* the 16px icon sits inside a 24px target */
}
\`\`\`

The AAA criterion 2.5.5 Target Size (Enhanced) asks for 44 by 44 CSS pixels. Many platform guidelines recommend larger targets than 24px for touch; treat 24 as the floor, not the goal.

## 2.5.7 Dragging Movements (AA)

:::note Version note
New in WCAG 2.2. All functionality that uses a dragging movement must be achievable by a single pointer without dragging, unless dragging is essential or the functionality is determined by the user agent and not modified by the author.
:::

Dragging requires pressing, holding and moving accurately, which is hard with a tremor, a head pointer or some switch setups. Note that this is about *pointer* alternatives: keyboard support (2.1.1) is a separate requirement, and keyboard support alone does not satisfy 2.5.7. Typical fixes:

- A sortable list gets "Move up" and "Move down" buttons on each item, or a menu with "Move to position".
- A slider's track can be clicked at a point to set the value, as well as dragged.
- A map can be panned with on-screen arrow buttons.
- A kanban board lets users choose the target column from a menu.

Relatedly, 2.5.1 Pointer Gestures (A) requires single-pointer alternatives to multipoint or path-based gestures such as pinch and swipe paths, and 2.5.2 Pointer Cancellation (A) requires that single-pointer actions can be aborted or undone, usually by completing them on the up-event so users can slide off a target before releasing.

In the exercise you will write a target-size checker that applies the Spacing exception geometry to a list of bounding boxes, the kind of check you can run against a component library's rendered output.
`,
        },
        {
          id: "media-cognitive-consistent-help",
          title: "Media alternatives, cognitive accessibility and consistent help",
          objectives: [
            "Provide captions, transcripts and audio description for pre-recorded media",
            "Apply predictability, consistency and timing criteria that support cognitive accessibility",
            "Meet 3.2.6 Consistent Help with a shared layout",
          ],
          keyTerms: [
            {
              term: "Captions",
              definition: "Synchronised text of dialogue plus speaker identification and meaningful sounds.",
            },
            {
              term: "Audio description",
              definition: "Narration of important visual information that the soundtrack does not convey.",
            },
            {
              term: "Change of context",
              definition: "A major change such as opening a new window, moving focus or navigating, which users must not get unexpectedly.",
            },
            {
              term: "Help mechanism",
              definition: "Contact details, a contact form or chat, or a self-help option such as an FAQ.",
            },
          ],
          check: [
            {
              type: "scenario",
              prompt: "Which change is needed for 3.2.6 Consistent Help?",
              scenario: "Every page of a community site has \"Help and FAQs\" as the last item in the header. On the three booking pages, a redesigned layout moves it to the bottom of the footer instead.",
              options: [
                "Add a second help link so both positions are covered",
                "Keep its relative order the same there",
                "Nothing; help just has to be present on each page",
                "Replace the link with a chat widget on booking pages",
              ],
              answer: 1,
              feedback: [
                "Two links in different places still leaves help out of its consistent order on those pages.",
                "Correct. Repeated help mechanisms must appear in the same relative order across the set of pages.",
                "3.2.6 is specifically about the position of help that is repeated across pages.",
                "Swapping the mechanism on some pages makes help less consistent, not more.",
              ],
              explain: "3.2.6 does not require help, but help that appears on multiple pages must keep its relative order. A shared layout component prevents drift.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Make the event video and help links inclusive",
            prompt: `Fix the markup so that:

- the video has \`controls\`, explicit \`width\` and \`height\`, and **no** \`autoplay\`
- it has a captions \`<track>\` with \`kind="captions"\`, \`srclang\` and \`label\`
- it sits in a \`<figure>\` whose \`<figcaption>\` links to a transcript (link text includes "transcript")
- the footer has \`<nav aria-label="Help">\` with a link to \`/help\`

Assume the tour's narration already describes everything important on screen, so no separate audio description is needed.`,
            starter: `<video src="market-tour.mp4" autoplay loop></video>
<p>Watch our market tour!</p>
<footer>
  <a href="/privacy">Privacy</a>
</footer>`,
            solution: `<figure>
  <video controls preload="metadata" width="1280" height="720">
    <source src="market-tour.mp4" type="video/mp4">
    <track kind="captions" src="market-tour.en.vtt" srclang="en" label="English" default>
  </video>
  <figcaption>A tour of the spring market (2 minutes). <a href="market-tour-transcript.html">Read the transcript</a></figcaption>
</figure>
<footer>
  <nav aria-label="Help">
    <a href="/help">Help and FAQs</a>
  </nav>
  <a href="/privacy">Privacy</a>
</footer>`,
            checks: [
              {
                description: "The video has controls",
                selector: "video[controls]",
              },
              {
                description: "The video has width and height",
                selector: "video[width][height]",
              },
              {
                description: "The video does not autoplay",
                selector: "video[autoplay]",
                min: 0,
                max: 0,
              },
              {
                description: "A captions track with language and label",
                selector: "video track[kind=\"captions\"][srclang][label]",
              },
              {
                description: "The figure caption links to a transcript",
                selector: "figure figcaption a",
                text: "transcript",
              },
              {
                description: "The footer has a Help navigation with /help",
                selector: "footer nav[aria-label=\"Help\"] a[href=\"/help\"]",
              },
            ],
            hints: [
              "Move the src into a <source> element so you can add a <track> next to it.",
              "Wrap the video and its description in <figure> and <figcaption>.",
            ],
          },
          takeaways: [
            "For Level AA, pre-recorded video needs captions and audio description, unless the soundtrack already conveys all important visuals; a text alternative is enough only at Level A.",
            "Avoid unexpected changes of context and keep navigation and labels consistent across pages.",
            "Place repeated help in the same relative order on every page, ideally from a shared layout.",
          ],
          resources: [
            {
              title: "Understanding 3.2.6 Consistent Help",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html",
              note: "Which help mechanisms are covered",
            },
            {
              title: "Making Content Usable for People with Cognitive and Learning Disabilities",
              url: "https://www.w3.org/TR/coga-usable/",
              note: "W3C design patterns beyond WCAG",
            },
            {
              title: "W3C: Making Audio and Video Media Accessible",
              url: "https://www.w3.org/WAI/media/av/",
              note: "Planning captions, transcripts and description",
            },
          ],
          body: `The last group of inclusive design criteria covers time-based media and the cognitive load your interface places on people. Captions and transcripts are well known; consistent help and predictable behaviour are less known and just as important for people with cognitive and learning disabilities, who are a large share of disabled users.

## Media alternatives

For pre-recorded media, the Level A and AA requirements stack up like this:

| SC | Level | Requirement |
|---|---|---|
| 1.2.1 Audio-only and Video-only (Prerecorded) | A | A transcript for audio-only; a transcript or audio track for video-only |
| 1.2.2 Captions (Prerecorded) | A | Synchronised captions for all audio content in video |
| 1.2.3 Audio Description or Media Alternative | A | Audio description or a full text alternative for video |
| 1.2.4 Captions (Live) | AA | Captions for live audio in synchronised media |
| 1.2.5 Audio Description (Prerecorded) | AA | Audio description for pre-recorded video |
| 1.4.2 Audio Control | A | Audio that plays automatically for more than 3 seconds can be paused or stopped, or its volume controlled independently |

**Captions** are not subtitles of dialogue only: they include speaker identification and meaningful sounds ("[door slams]"). **Audio description** narrates important visual information that the soundtrack does not convey. If the video's narration already describes everything that matters on screen, you may not need a separate description track. This is worth planning at script stage: a presenter who says "as you can see here" creates an audio description obligation; one who says "the chart shows attendance doubling" does not.

Markup for a native player with captions and a transcript:

\`\`\`html
<figure>
  <video controls preload="metadata" width="1280" height="720" poster="market-poster.jpg">
    <source src="market-tour.mp4" type="video/mp4">
    <track kind="captions" src="market-tour.en.vtt" srclang="en" label="English" default>
  </video>
  <figcaption>
    A tour of the spring market (2 minutes).
    <a href="market-tour-transcript.html">Read the transcript</a>
  </figcaption>
</figure>
\`\`\`

Two engineering notes. Do not autoplay video with sound; if you autoplay muted video, it is still moving content under 2.2.2 and needs a pause control when it runs longer than five seconds. And \`preload="metadata"\` avoids downloading the video before the user asks for it, which matters for performance as well.

For deeper coverage of captioning and description workflows, see [Digital Classroom Accessibility](#/course/digital-classroom-accessibility).

## Cognitive accessibility

WCAG covers only part of what helps people with cognitive and learning disabilities. W3C's "Making Content Usable for People with Cognitive and Learning Disabilities" collects further design patterns. The engineering-relevant ones:

- **Predictability**: 3.2.1 On Focus and 3.2.2 On Input (A) forbid unexpected changes of context when a control receives focus or a setting changes. A select that navigates the moment you choose an option fails 3.2.2 unless users were warned.
- **Consistency**: 3.2.3 Consistent Navigation and 3.2.4 Consistent Identification (AA) require repeated navigation to stay in the same relative order and components with the same function to be identified consistently. A search icon labelled "Search" on one page and "Find" on another fails 3.2.4.
- **Time**: 2.2.1 Timing Adjustable (A) requires users to be able to turn off, adjust or extend time limits, with exceptions. Session timeouts should warn and let users extend with a simple action.
- **Clear language**: plain words, short sentences, and instructions placed where they are needed.

## 3.2.6 Consistent Help (A)

:::note Version note
New in WCAG 2.2. If a web page contains help mechanisms (human contact details, a human contact mechanism such as a chat, a self-help option such as an FAQ, or a fully automated contact mechanism) and they are repeated on multiple pages within a set of pages, they appear in the same order relative to other page content, unless a change is initiated by the user.
:::

The criterion does not require you to provide help. It requires that help you do provide is in a consistent place. A "Contact us" link in the header on most pages but buried in the footer on the booking pages fails. The fix is architectural: put help in a shared layout component so its position cannot drift.

\`\`\`html
<footer>
  <nav aria-label="Help">
    <a href="/help">Help and FAQs</a>
    <a href="/contact">Contact the events team</a>
  </nav>
</footer>
\`\`\`

## Putting it together

A community association page might embed a two-minute event video, a booking form with a 20-minute session timeout, and a help link. An inclusive version captions the video, scripts the narration to describe what is shown (or adds audio description) and links a transcript. It avoids autoplay, warns before the timeout and offers "Extend session" as one button, and places "Help and FAQs" in the same footer region on every page, including the booking steps. None of those changes is expensive. All of them are cheaper to build in than to retrofit after an audit.
`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "A primary button has white text on `#2f80ed` (ratio about 3.87:1). The text is 16px regular. What is the correct finding?",
            options: [
              "Pass, as buttons count as non-text and need 3:1",
              "Fail 1.4.3: normal-size text needs 4.5:1",
              "Pass: blue is exempt as a brand colour",
              "Fail 1.4.11: button backgrounds need 4.5:1",
            ],
            answer: 1,
            feedback: [
              "The label is text, so 1.4.3 applies to it. Non-text contrast covers the button's boundary and states.",
              "Correct. 16px regular is normal-size text, so the label needs 4.5:1 against the button colour.",
              "Only text that is part of a logo or brand name is exempt, not brand colours in general.",
              "1.4.11 requires 3:1 for component boundaries where needed, not 4.5:1.",
            ],
            explain: "Button labels are text under 1.4.3. At 16px regular they need 4.5:1; darken the background or enlarge and embolden the text.",
          },
          {
            type: "multi",
            prompt: "Which changes help a page pass 1.4.10 Reflow?",
            options: [
              "Replacing `width: 960px` with `max-width: 60rem`",
              "Adding `overflow-x: auto` to a wrapper around a wide data table",
              "Setting `overflow-x: hidden` on the body",
              "Using `repeat(auto-fit, minmax(min(100%, 18rem), 1fr))` for a card grid",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. A max-width lets the container shrink with the viewport.",
              "Correct. The table may scroll inside its container while the page reflows.",
              "Hiding overflow conceals content instead of reflowing it; that loses information.",
              "Correct. Columns collapse to one when there is no room, without overflowing.",
            ],
            explain: "Reflow means content adapts; hiding overflow only hides the failure.",
          },
          {
            type: "debug",
            prompt: "The reduced-motion query is meant to stop the hero's drift animation but has no effect on it. Click the line that explains why.",
            language: "css",
            code: `.hero {
  background: url(market.jpg) center / cover;
  animation: drift 20s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .hero-caption { transition: none; }
}`,
            answerLine: 6,
            fix: "  .hero { animation: none; }",
            explain: "The reduce query targets .hero-caption, so the infinite drift animation on .hero still runs for users who asked for less motion. Target .hero there, or better, move the animation into a prefers-reduced-motion: no-preference query.",
          },
          {
            type: "scenario",
            prompt: "Which finding is accurate for 2.5.8 Target Size (Minimum)?",
            scenario: "A footer contains a sentence: \"Read our privacy notice before booking.\" The words \"privacy notice\" are a link with a 17px tall hit area. Elsewhere, a toolbar has 20×20 icon buttons placed edge to edge.",
            options: [
              "Both fail and need 24px targets",
              "The link fails; the toolbar passes",
              "The link passes; the toolbar fails",
              "Both pass under the Inline exception",
            ],
            answer: 2,
            feedback: [
              "The link is in a sentence, so the Inline exception applies to it.",
              "The reverse: inline links are excepted, while undersized buttons touching each other fail the spacing test.",
              "Correct. Inline links are excepted. Edge-to-edge 20px buttons have centres 20px apart, so their 24px circles overlap.",
              "The Inline exception covers targets in sentences, not toolbar buttons.",
            ],
            explain: "Inline targets are exempt. Undersized toolbar buttons need 24px size or spacing that keeps their 24px circles apart.",
          },
          {
            type: "single",
            prompt: "A training video's narrator says \"Click here, then drag this over there\" while the screen shows which buttons are used. Which requirement does this create at Level AA?",
            options: [
              "Only captions, as the narration is already spoken",
              "Audio description of the on-screen actions",
              "A sign language version of the narration",
              "Nothing, if the video has a transcript of the audio",
            ],
            answer: 1,
            feedback: [
              "Captions convey the audio; they do not explain which button \"here\" refers to.",
              "Correct. 1.2.5 (AA) requires audio description for visual information the narration does not convey. A full text alternative satisfies only 1.2.3 at Level A.",
              "Sign language is 1.2.6 at Level AAA.",
              "A transcript does not meet 1.2.5. Even a full text alternative that describes the visuals satisfies only 1.2.3 at Level A.",
            ],
            explain: "When narration depends on what is shown, blind users miss essential information. Script the narration to describe it, or add audio description.",
          },
          {
            type: "fill",
            prompt: "Under 1.4.12 Text Spacing, users may set letter spacing to at least ____ times the font size, and content must not lose information.",
            accept: ["0.12", ".12"],
            explain: "The four values are line height 1.5, paragraph spacing 2, letter spacing 0.12 and word spacing 0.16 times the font size.",
          },
        ],
      },
    },
    {
      id: "performance-fundamentals",
      title: "Performance fundamentals",
      summary: "How browsers load and render, what Core Web Vitals measure at the 75th percentile, how lab and field data differ, and how to set budgets.",
      lessons: [
        {
          id: "how-browsers-render",
          title: "How browsers load and render a page",
          objectives: [
            "Describe the critical rendering path from HTML bytes to composited pixels",
            "Identify render-blocking and parser-blocking resources and choose defer, async or module scripts",
            "Explain why long tasks on the main thread delay input and rendering",
          ],
          keyTerms: [
            {
              term: "Critical rendering path",
              definition: "The steps from HTML, CSS and JavaScript to the first rendered frame: DOM, CSSOM, style, layout, paint, composite.",
            },
            {
              term: "Parser-blocking script",
              definition: "A classic script without defer or async; the HTML parser stops until it is fetched and run.",
            },
            {
              term: "Preload scanner",
              definition: "A secondary parser that discovers and fetches resources in the HTML while the main parser is blocked.",
            },
            {
              term: "Main thread",
              definition: "The thread that runs JavaScript, handles input, and computes style and layout.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "A team animates a side panel by changing its `left` property every frame. Switching to `transform: translateX()` makes the animation smoother. Why?",
              options: [
                "transform is skipped when the user prefers reduced motion",
                "transform changes can skip layout and paint",
                "left is applied only after all scripts have finished running",
                "transform runs the animation in a Web Worker thread",
              ],
              answer: 1,
              feedback: [
                "Reduced motion is an author decision; the browser does not skip transforms on its own.",
                "Correct. Layout-affecting properties like left rerun layout and paint each frame; transform on a composited layer can be handled at the composite step.",
                "left is applied like any other style; the cost is the layout and paint it triggers.",
                "Workers cannot touch the DOM or styles; compositing happens in the browser's compositor, not a Web Worker.",
              ],
              explain: "Each pipeline step rerun per frame costs time. transform and opacity changes can often be handled by the compositor alone.",
            },
          ],
          exercise: {
            type: "order",
            title: "Order the rendering pipeline",
            prompt: "Put the steps the browser takes to show the first frame of a page in order.",
            items: [
              "Parse HTML into the DOM",
              "Fetch and parse CSS into the CSSOM",
              "Compute styles for each element",
              "Lay out the size and position of boxes",
              "Paint layers into drawing instructions",
              "Composite layers and present the frame",
            ],
            explain: "DOM and CSSOM come first (CSS must be ready before rendering), then style, layout, paint and composite. Later updates rerun only the steps they affect.",
          },
          takeaways: [
            "Stylesheets in the head block rendering; classic scripts block parsing; use defer, async or modules.",
            "Resources in HTML are found early by the preload scanner; resources referenced only from CSS or injected by JS are found late.",
            "Long tasks over 50 ms block input handling and rendering on the single main thread.",
          ],
          resources: [
            {
              title: "MDN: Critical rendering path",
              url: "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path",
              note: "DOM, CSSOM, render tree, layout and paint",
            },
            {
              title: "MDN: <script> defer and async",
              url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script",
              note: "Attribute reference with loading behaviour",
            },
          ],
          body: `You cannot fix what you cannot explain. Most performance advice ("defer your scripts", "inline critical CSS", "avoid layout thrashing") makes sense only once you know what the browser is doing between receiving bytes and showing pixels, and which of those steps compete for the same thread.

## From bytes to pixels

When a navigation response arrives, the browser works through a pipeline often called the **critical rendering path**:

1. **Parse HTML into the DOM.** Parsing is incremental: the browser builds the DOM as bytes stream in.
2. **Parse CSS into the CSSOM.** Every stylesheet that applies to the page must be fetched and parsed.
3. **Compute style.** Match selectors to elements and compute final values.
4. **Layout.** Work out the size and position of every box.
5. **Paint.** Record drawing instructions for each layer: text, colours, borders, images.
6. **Composite.** Combine layers, often on the GPU, and show the frame.

After the first frame, changes rerun some or all of steps 3 to 6. Changing \`transform\` or \`opacity\` on an element in its own layer may need only compositing. Changing \`width\` needs layout, then paint, then composite. That is why animations on \`transform\` are cheaper than animations on \`top\` or \`height\`.

## What blocks rendering

Some resources stop the browser from showing anything until they are ready:

- **Stylesheets in the \`<head>\`** are render-blocking. The browser will not paint content without the CSS that might style it, to avoid a flash of unstyled content.
- **Classic \`<script>\` tags without \`defer\` or \`async\`** are parser-blocking. The parser stops, fetches and runs the script, then continues, because the script might call \`document.write\` or read the DOM built so far. A blocking script also waits for preceding stylesheets, since it may read computed styles.

\`\`\`html
<!-- Blocks parsing, and waits for styles.css before running -->
<link rel="stylesheet" href="styles.css">
<script src="analytics.js"></script>

<!-- Fetched in parallel, runs after parsing, in order -->
<script src="app.js" defer></script>

<!-- Module scripts are deferred by default -->
<script type="module" src="main.js"></script>

<!-- Fetched in parallel, runs as soon as it arrives, order not guaranteed -->
<script src="widget.js" async></script>
\`\`\`

Use \`defer\` (or modules) for application code that needs the DOM, and \`async\` for independent scripts such as some third-party tags. Keep render-blocking CSS small: if a stylesheet only applies to print or wide screens, a \`media\` attribute lets the browser fetch it without blocking rendering for other conditions.

## The preload scanner

Browsers run a lightweight **preload scanner** ahead of the main parser. While the parser is blocked on a script, the scanner reads the rest of the HTML and starts fetching images, stylesheets and scripts it finds in the markup. This is why resources declared in HTML are discovered early, and resources injected by JavaScript, or referenced only from CSS (such as background images and fonts), are discovered late. Late discovery is one of the most common causes of a slow Largest Contentful Paint.

## One main thread

The main thread runs your JavaScript, handles input events, computes style and layout, and paints. It does one thing at a time. A **long task** is any task that occupies the main thread for more than 50 milliseconds. While a long task runs:

- clicks and key presses wait in a queue, so the page feels unresponsive;
- the browser cannot render a new frame, so animations stutter and visual feedback is delayed.

Parsing a large JavaScript bundle, running framework hydration, and executing third-party scripts are typical sources of long tasks. Image decoding, network fetches and some compositing happen off the main thread, so they do not block input directly, but their results still need main-thread work to show.

## Reading a performance trace

The Performance panel in Chromium DevTools records a trace you can read with this model in mind:

- The **Network** track shows when each resource was requested, revealing late discovery and blocking chains.
- The **Main** track shows tasks as bars. Long tasks are flagged. Expand one to see which function, style recalculation or layout took the time.
- **Frames** and timing markers show when first paint and the largest contentful paint happened.

Start every investigation with a question tied to a step in the pipeline: "Why does the hero image start downloading at 1.8 seconds?" is answerable from the Network track. "Why does the filter button take 400 milliseconds to respond?" is answerable from the Main track.

## A worked example

An events page includes, in its \`<head>\`, a 180 KB stylesheet, a synchronous 90 KB analytics script and a web font referenced from CSS. Its hero image is set as a CSS background. Applying the pipeline:

1. The analytics script blocks parsing and waits for the stylesheet: move it to \`async\` or \`defer\`.
2. The stylesheet blocks rendering: split out non-critical rules and keep the blocking part small.
3. The font and hero image are discovered only after CSS is parsed: declare the hero as an \`<img>\` in HTML, and preload the font (module 5 shows how).

Each fix maps to a step, and each can be confirmed in a trace. That is the method for the rest of this course.
`,
        },
        {
          id: "core-web-vitals",
          title: "Core Web Vitals and the 75th percentile",
          objectives: [
            "Define LCP, INP and CLS and the user experience each represents",
            "Apply the good and poor thresholds with exact boundaries",
            "Compute p75 from samples and decide whether a page passes the assessment",
          ],
          keyTerms: [
            {
              term: "LCP",
              definition: "Largest Contentful Paint: render time of the largest image or text block in the viewport.",
            },
            {
              term: "INP",
              definition: "Interaction to Next Paint: roughly the worst input-to-next-frame latency of a visit, ignoring outliers.",
            },
            {
              term: "CLS",
              definition: "Cumulative Layout Shift: the largest session window of unexpected layout-shift scores.",
            },
            {
              term: "p75",
              definition: "The 75th percentile value; Core Web Vitals pass when all three p75 values are good.",
            },
          ],
          check: [
            {
              type: "scenario",
              prompt: "Does the page pass the Core Web Vitals assessment on mobile?",
              scenario: "Mobile field data at p75: LCP 2.4 s, INP 230 ms, CLS 0.04. Desktop p75: LCP 1.6 s, INP 90 ms, CLS 0.02.",
              options: [
                "Yes, two of three mobile metrics are good",
                "No, mobile INP is above 200 ms",
                "Yes, the desktop results compensate",
                "No, LCP must be under 2.0 s on mobile",
              ],
              answer: 1,
              feedback: [
                "All three metrics must be good at p75; there is no majority rule.",
                "Correct. 230 ms is in the needs-improvement band, so mobile fails the assessment.",
                "Mobile and desktop are assessed separately; one cannot offset the other.",
                "The LCP good threshold is 2.5 s, so 2.4 s is good.",
              ],
              explain: "The assessment passes only if LCP, INP and CLS are all good at p75 for that device type.",
            },
            {
              type: "fill",
              prompt: "Core Web Vitals are assessed at the ____th percentile of page loads.",
              accept: ["75", "75th"],
              explain: "p75 balances most users having a good experience against a few extreme outliers deciding the result.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Classify Core Web Vitals at p75",
            prompt: `Write:

1. \`p75(samples)\`: the nearest-rank 75th percentile. Sort a **copy** ascending and return the value at 1-based position \`Math.ceil(0.75 * n)\`.
2. \`rate(metric, value)\`: \`"good"\`, \`"needs-improvement"\` or \`"poor"\` for \`"lcp"\` (ms: 2500, 4000), \`"inp"\` (ms: 200, 500) and \`"cls"\` (0.1, 0.25). Good includes the lower threshold; poor starts strictly above the upper one.
3. \`assess(data)\`: given \`{ lcp: [...], inp: [...], cls: [...] }\`, return \`{ lcp, inp, cls, passes }\` where each metric is \`{ p75, rating }\` and \`passes\` is true only if all three are good.`,
            starter: `function p75(samples) {
  const sorted = samples.sort();
  return sorted[Math.floor(0.75 * sorted.length)];
}

function rate(metric, value) {
  return value < 2500 ? "good" : "poor";
}

function assess(data) {
  return { passes: true };
}`,
            solution: `const THRESHOLDS = { lcp: [2500, 4000], inp: [200, 500], cls: [0.1, 0.25] };

function p75(samples) {
  const sorted = [...samples].sort((a, b) => a - b);
  return sorted[Math.ceil(0.75 * sorted.length) - 1];
}

function rate(metric, value) {
  const [good, poor] = THRESHOLDS[metric];
  if (value <= good) return "good";
  if (value <= poor) return "needs-improvement";
  return "poor";
}

function assess(data) {
  const result = { passes: true };
  for (const metric of ["lcp", "inp", "cls"]) {
    const value = p75(data[metric]);
    const rating = rate(metric, value);
    result[metric] = { p75: value, rating };
    if (rating !== "good") result.passes = false;
  }
  return result;
}`,
            tests: [
              {
                name: "p75 of 8 samples is the 6th value",
                check: "p75([3900, 1800, 2200, 5200, 2100, 2400, 3100, 2600]) === 3100",
              },
              {
                name: "p75 sorts numerically and does not mutate input",
                check: "(() => { const s = [900, 80, 100, 200]; return p75(s) === 200 && s[0] === 900; })()",
              },
              {
                name: "boundaries: 2500 good, 4000 needs improvement, 4001 poor",
                check: "rate('lcp', 2500) === 'good' && rate('lcp', 4000) === 'needs-improvement' && rate('lcp', 4001) === 'poor'",
              },
              {
                name: "INP and CLS thresholds",
                check: "rate('inp', 201) === 'needs-improvement' && rate('inp', 501) === 'poor' && rate('cls', 0.1) === 'good' && rate('cls', 0.26) === 'poor'",
              },
              {
                name: "assessment fails if any metric is not good",
                check: "(() => { const r = assess({ lcp: [1200, 1500, 2000, 2400], inp: [80, 120, 240, 260], cls: [0, 0.02, 0.05, 0.08] }); return r.passes === false && r.inp.rating === 'needs-improvement' && r.inp.p75 === 240 && r.lcp.rating === 'good'; })()",
              },
              {
                name: "assessment passes when all are good",
                check: "assess({ lcp: [1000, 2000], inp: [50, 150], cls: [0.01, 0.05] }).passes === true",
              },
            ],
            hints: [
              "Array.prototype.sort() without a comparator sorts as strings and mutates the array.",
              "Position ceil(0.75 * n) is 1-based; subtract 1 for the array index.",
            ],
          },
          takeaways: [
            "LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at p75 are good; all three must be good to pass.",
            "p75 moves only when you improve the slower quarter of experiences, not the fastest users.",
            "INP replaced FID on 12 March 2024; LCP and INP APIs are now Baseline, while CLS remains Chromium-only.",
          ],
          resources: [
            {
              title: "web.dev: Web Vitals",
              url: "https://web.dev/articles/vitals",
              note: "Metric definitions, thresholds and lifecycle",
            },
            {
              title: "web.dev: Interaction to Next Paint",
              url: "https://web.dev/articles/inp",
              note: "INP phases, outlier handling and thresholds",
            },
            {
              title: "web.dev: INP becomes a Core Web Vital on 12 March 2024",
              url: "https://web.dev/blog/inp-cwv-march-12",
              note: "The FID replacement announcement",
            },
            {
              title: "web.dev: LCP and INP are now Baseline Newly available",
              url: "https://web.dev/blog/lcp-and-inp-are-now-baseline-newly-available",
              note: "Safari 26.2 support and CLS status",
            },
          ],
          body: `Core Web Vitals are three user-centred metrics that summarise loading, responsiveness and visual stability. They are useful because they measure what users experience, not what servers report, and because their thresholds are fixed and public. They are also easy to misread, mainly because of how they are aggregated.

## The three metrics

**Largest Contentful Paint (LCP)** measures loading: the time from the start of navigation until the largest image or text block visible in the viewport is rendered. Candidates include \`<img>\` elements, \`<image>\` inside SVG, video poster images, elements with a CSS \`url()\` background image, and block-level elements containing text. The candidate can change as the page loads; the last candidate before the user interacts is reported.

**Interaction to Next Paint (INP)** measures responsiveness across the whole visit. For each click, tap or key press, it measures the time from the input until the next frame is presented. That time has three parts:

1. **Input delay**: waiting for the main thread to be free.
2. **Processing time**: running your event handlers.
3. **Presentation delay**: style, layout, paint and compositing for the next frame.

INP reports roughly the worst interaction of the visit. To avoid one random hiccup dominating on interaction-heavy pages, it ignores the single highest interaction for every 50 interactions. Hover and scrolling are not interactions for INP.

**Cumulative Layout Shift (CLS)** measures visual stability: how much visible content moves unexpectedly. Each unexpected shift gets a score (the impact fraction multiplied by the distance fraction), shifts are grouped into **session windows**, and CLS is the score of the worst window. You will compute those windows yourself in module 5.

## Thresholds

| Metric | Good | Needs improvement | Poor |
|---|---|---|---|
| LCP | ≤ 2.5 s | 2.5 s to 4.0 s | > 4.0 s |
| INP | ≤ 200 ms | 200 ms to 500 ms | > 500 ms |
| CLS | ≤ 0.1 | 0.1 to 0.25 | > 0.25 |

A page passes the Core Web Vitals assessment when all three are "good" at the 75th percentile.

:::note Version note
INP replaced First Input Delay (FID) as a Core Web Vital on 12 March 2024. FID measured only the input delay of the *first* interaction; INP covers every interaction and includes processing and presentation time. You will still see FID in older dashboards and articles. Stable Core Web Vitals change at most once a year, after an experimental and pending phase.
:::

## The 75th percentile rule

Core Web Vitals are assessed at the **75th percentile (p75)** of page loads, measured separately for mobile and desktop. p75 is the value that 75% of experiences meet or beat. It is chosen so that most visits are good while a small fraction of extreme cases (a user on a broken train connection) does not decide the result.

Three consequences surprise teams:

1. **Averages hide problems.** A mean LCP of 2.1 s can coexist with a p75 of 3.2 s if a quarter of users are on slow devices.
2. **Improving the fastest users does nothing.** Making already-fast loads faster does not move p75. Work on the slow quarter: low-end phones, slow networks, cold caches.
3. **Each metric has its own p75.** The p75 LCP and p75 INP can come from completely different visits. A page passes only if all three p75 values are good.

## Computing p75 from samples

There are several percentile definitions. This course uses the **nearest-rank** method for exercises: sort the samples ascending and take the value at position \`ceil(0.75 × n)\`, counting from 1.

\`\`\`javascript
// 8 LCP samples in milliseconds
const lcp = [1800, 2100, 2200, 2400, 2600, 3100, 3900, 5200];
// sorted already; n = 8; ceil(0.75 * 8) = 6; the 6th value is 3100
// p75 = 3100 ms -> "needs improvement", even though 4 of 8 loads were good
\`\`\`

Real tools use larger samples and sometimes interpolate between neighbouring values, so their p75 may differ slightly from nearest-rank on tiny samples. The decision rule is the same.

Classifying a value is a boundary question. "Good" includes the threshold itself (2500 ms is good), and "poor" starts strictly above the upper threshold (4000 ms is needs improvement; 4001 ms is poor). Get the boundaries right in code, or your dashboard will disagree with official tools at exactly the values that matter.

## Browser support

:::note Version note
With Safari 26.2 (December 2025), the LCP and INP measurement APIs became Baseline Newly available, so you can collect them from all major browser engines. The Layout Instability API behind CLS is still Chromium-only, and was proposed for Interop 2026. Field CLS data therefore comes from Chromium-based browsers only.
:::

This matters for interpretation. The Chrome UX Report (CrUX), the public dataset behind many tools, collects data from eligible Chrome users only. Your own real-user monitoring can now include Safari and Firefox users for LCP and INP, so your numbers and CrUX's may differ, and both can be correct.

In the exercise you will compute p75 from sample arrays and classify each metric with exact boundaries, then decide whether a page passes the assessment.
`,
        },
        {
          id: "lab-vs-field-data",
          title: "Lab data, field data and real-user monitoring",
          objectives: [
            "Choose lab or field data for a given performance question",
            "Collect performance entries with PerformanceObserver and explain what the web-vitals library adds",
            "Compute an INP value from event timing entries",
          ],
          keyTerms: [
            {
              term: "RUM",
              definition: "Real-user monitoring: collecting performance data from actual visits.",
            },
            {
              term: "CrUX",
              definition: "The Chrome UX Report, a public field dataset from eligible Chrome users over a rolling 28-day window.",
            },
            {
              term: "Total Blocking Time (TBT)",
              definition: "A lab metric summing the blocking portion of long tasks during load; a proxy for responsiveness.",
            },
            {
              term: "interactionId",
              definition: "An Event Timing field that groups the events belonging to one user interaction.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "A fix for slow LCP shipped yesterday. The lab LCP dropped from 3.8 s to 2.1 s, but PageSpeed Insights' field section still shows p75 LCP of 3.4 s. What is the most likely explanation?",
              options: [
                "The lab test is wrong and the fix did not work",
                "Field data covers 28 days and has not caught up",
                "Field data counts desktop visits by default",
                "PageSpeed Insights caches lab results for a month",
              ],
              answer: 1,
              feedback: [
                "The lab measurement is evidence the change helped under test conditions; wait for field data before concluding.",
                "Correct. CrUX aggregates the previous 28 days, so most of the data still predates the fix.",
                "CrUX reports mobile and desktop separately.",
                "The lab section reruns Lighthouse; the delay is in the field data.",
              ],
              explain: "Field data lags. Confirm fixes in your own RUM by release, or wait for the CrUX window to roll over.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Compute INP from event entries",
            prompt: `Each entry is \`{ name, interactionId, duration }\` from one visit. Write \`computeInp(entries)\`:

1. Ignore entries whose \`interactionId\` is 0 or missing.
2. Group by \`interactionId\`; an interaction's latency is the **maximum** \`duration\` in its group.
3. Sort latencies from highest to lowest and return the one at index \`Math.min(count - 1, Math.floor(count / 50))\`, where \`count\` is the number of interactions.
4. Return \`null\` when there are no interactions.`,
            starter: `function computeInp(entries) {
  let worst = 0;
  for (const e of entries) worst = Math.max(worst, e.duration);
  return worst;
}`,
            solution: `function computeInp(entries) {
  const latency = new Map();
  for (const e of entries) {
    if (!e.interactionId) continue;
    latency.set(e.interactionId, Math.max(latency.get(e.interactionId) || 0, e.duration));
  }
  const sorted = [...latency.values()].sort((a, b) => b - a);
  if (sorted.length === 0) return null;
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length / 50))];
}`,
            tests: [
              {
                name: "takes the max duration per interaction and the worst interaction",
                check: "computeInp([{name:'pointerdown',interactionId:7,duration:40},{name:'click',interactionId:7,duration:96},{name:'keydown',interactionId:8,duration:210},{name:'click',interactionId:9,duration:64}]) === 210",
              },
              {
                name: "ignores non-interaction events",
                check: "computeInp([{name:'mouseover',interactionId:0,duration:900},{name:'click',interactionId:3,duration:120}]) === 120",
              },
              {
                name: "returns null with no interactions",
                check: "computeInp([{name:'mousemove',interactionId:0,duration:300}]) === null",
              },
              {
                name: "with 50 interactions, the single worst is ignored",
                check: "computeInp(Array.from({length:50}, (_, i) => ({name:'click', interactionId:i+1, duration: i === 0 ? 900 : 100 + i}))) === 149",
              },
              {
                name: "with 49 interactions, the worst counts",
                check: "computeInp(Array.from({length:49}, (_, i) => ({name:'click', interactionId:i+1, duration: i === 0 ? 900 : 100 + i}))) === 900",
              },
            ],
            hints: [
              "A Map from interactionId to the largest duration seen so far does the grouping.",
              "Math.floor(count / 50) is 0 below 50 interactions, 1 from 50 to 99, and so on.",
            ],
          },
          takeaways: [
            "Use field data to choose what to fix and confirm results; use lab data to diagnose and test changes.",
            "Lab navigation runs cannot measure INP; TBT is a proxy, and timespan recordings capture real interactions.",
            "Prefer the web-vitals library over hand-rolled observers, and send attribution data with each metric.",
          ],
          resources: [
            {
              title: "MDN: PerformanceObserver",
              url: "https://developer.mozilla.org/en-US/docs/Web/API/PerformanceObserver",
              note: "observe(), entry types and the buffered option",
            },
            {
              title: "CrUX release notes",
              url: "https://developer.chrome.com/docs/crux/release-notes",
              note: "Monthly dataset changes, including soft navigations",
            },
            {
              title: "web-vitals library",
              url: "https://github.com/GoogleChrome/web-vitals",
              note: "Official open-source implementation of the metrics",
            },
          ],
          body: `"Lighthouse gives us 98, but Search Console says our pages are slow." This is one of the most common performance conversations, and both tools are telling the truth. They measure different things in different conditions. Knowing which data answers which question is the core skill of performance work.

## Lab data

**Lab data** comes from a controlled test: one page load (or a scripted user flow) on a defined device profile and network, run by a tool such as Lighthouse, the DevTools Performance panel or a synthetic monitoring service.

Strengths:

- **Repeatable.** The same build gives similar numbers, so you can compare before and after a change.
- **Diagnosable.** A trace shows exactly which request, task or layout caused a problem.
- **Available before release.** You can test a pull request that no user has seen.

Limits:

- **One device and network.** Lighthouse's default mobile run simulates a mid-range phone on a throttled connection. Your real users may be faster or much slower.
- **Cold, empty state.** Usually no cache, no logged-in session, no cookie banner choice, no personalised content.
- **Interaction is missing.** A navigation run does not click anything, so it cannot measure INP. Lighthouse reports Total Blocking Time (TBT), the sum of the blocking portion of long tasks during load, as a lab proxy for responsiveness. Lighthouse's timespan mode and DevTools recordings can capture real interactions you perform.

## Field data

**Field data**, or real-user monitoring (RUM), comes from actual visits. The Chrome UX Report (CrUX) is a public field dataset that aggregates data from eligible Chrome users over a rolling 28-day window; PageSpeed Insights and Search Console show it. You can also collect your own.

Strengths: it reflects real devices, networks, caches, content and behaviour, and it is what the Core Web Vitals assessment uses. Limits: it lags (a 28-day window takes weeks to reflect a fix), it tells you *that* something is slow more readily than *why*, and it needs enough traffic to be meaningful.

The working rule: **use field data to decide what to fix and to confirm the fix worked; use lab data to find the cause and to test the change.**

:::note Version note
CrUX added experimental LCP, INP and CLS variants, including soft-navigation metrics, in its September 2026 release, and plans to include soft navigations (route changes in single-page apps) from May 2027. Until then, standard CrUX metrics are attributed to the initial page load, so a single-page app's route changes may be under-represented in public data. No thresholds changed.
:::

## Collecting field data yourself

Browsers expose the raw entries through \`PerformanceObserver\`. The \`buffered: true\` option delivers entries recorded before your observer started, which matters because your script may load after the LCP happened.

\`\`\`javascript
new PerformanceObserver((list) => {
  const entries = list.getEntries();
  const last = entries[entries.length - 1]; // latest LCP candidate
  console.log("LCP candidate", last.startTime, last.element);
}).observe({ type: "largest-contentful-paint", buffered: true });

new PerformanceObserver((list) => {
  for (const e of list.getEntries()) {
    if (e.interactionId) console.log("interaction", e.interactionId, e.name, e.duration);
  }
}).observe({ type: "event", durationThreshold: 40, buffered: true });
\`\`\`

Turning these raw entries into correct metric values is harder than it looks. LCP must stop at the first input and ignore background tabs. INP must group several events (for example \`pointerdown\`, \`pointerup\` and \`click\`) that share one \`interactionId\`, take the longest event duration per interaction, and apply the outlier rule. CLS needs session windows and must exclude shifts shortly after user input.

For that reason most teams use Google's open-source \`web-vitals\` JavaScript library, which implements these rules and exposes callbacks such as \`onLCP\`, \`onINP\` and \`onCLS\`. Its attribution build also reports *why*: the LCP element and its resource timing, the slow interaction's target and its input delay, processing and presentation breakdown. Send those values with a page type, device class and connection type to your analytics, then compute p75 per segment.

## The INP calculation, step by step

Given the event entries of one visit:

1. Ignore entries without an \`interactionId\` (they are not discrete interactions).
2. Group the rest by \`interactionId\` and take the **maximum duration** in each group. That is the interaction's latency.
3. Sort interaction latencies from highest to lowest.
4. Skip one highest value for every 50 interactions: with fewer than 50, take the highest; with 50 to 99, the second highest; and so on.

\`\`\`javascript
// 3 interactions: ids 7, 8, 9. Id 7 has pointerdown 40 ms and click 96 ms.
// Latencies: 7 -> 96, 8 -> 210, 9 -> 64. Fewer than 50, so INP = 210 ms.
\`\`\`

You will implement exactly this in the exercise. It is a useful habit: when a dashboard shows a surprising INP, you can reason about which interaction produced it.

## Making lab and field agree

When lab and field disagree, ask what differs. Is the field slower because users have weaker devices? Then lab-test with stronger CPU throttling. Is the field LCP element different from the lab one (personalised hero, consent banner)? Then test the variant users actually see. Is INP poor in the field but not reproducible in the lab? Use attribution data to find which interaction and which element, then record that interaction in DevTools with CPU throttling enabled.

Lab and field are not competitors. They are two halves of one loop: field data finds and validates; lab data explains and tests.
`,
        },
        {
          id: "performance-budgets",
          title: "Performance budgets that hold",
          objectives: [
            "Distinguish milestone, quantity and rule-based budgets",
            "Derive budget values from targets and measured data",
            "Write a budget check that produces actionable CI output",
          ],
          keyTerms: [
            {
              term: "Milestone budget",
              definition: "A limit on a user-centred timing such as p75 LCP.",
            },
            {
              term: "Quantity budget",
              definition: "A limit on sizes or counts such as JavaScript kilobytes or font files.",
            },
            {
              term: "Rule-based budget",
              definition: "An audit that must pass, such as no render-blocking scripts.",
            },
            {
              term: "Transfer size",
              definition: "Bytes sent over the network after compression.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "Why do budgets often track JavaScript by uncompressed size as well as transfer size?",
              options: [
                "Compressed size is not shown in DevTools",
                "Parsing cost follows decompressed size",
                "CDNs charge by uncompressed size",
                "Gzip cannot compress JavaScript efficiently",
              ],
              answer: 1,
              feedback: [
                "DevTools shows both transferred and resource sizes.",
                "Correct. CPU cost on the main thread scales with the code to parse and run, not with the compressed bytes.",
                "Billing is not a performance concern, and it varies by provider.",
                "JavaScript compresses well; that is precisely why transfer size understates CPU cost.",
              ],
              explain: "Transfer size predicts download time; uncompressed size predicts parse, compile and execution cost.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check a resource budget",
            prompt: `Resources are \`{ url, type, transferKB }\`. A budget maps types to KB limits and may include \`total\`. Write \`checkBudget(resources, budget)\` returning \`{ pass, over }\`:

- Sum \`transferKB\` per type, and overall.
- For each key in \`budget\` (in the budget's own key order), if the actual sum is greater than the limit, add \`{ type, actual, limit, overBy }\` to \`over\` (\`type\` is \`"total"\` for the total).
- Types without a budget entry are not reported (but still count towards \`total\`).
- \`pass\` is true when \`over\` is empty. A type with a budget but no resources has an actual of 0.`,
            starter: `function checkBudget(resources, budget) {
  const over = [];
  for (const r of resources) {
    if (r.transferKB > budget[r.type]) over.push({ type: r.type });
  }
  return { pass: over.length === 0, over };
}`,
            solution: `function checkBudget(resources, budget) {
  const sums = { total: 0 };
  for (const r of resources) {
    sums[r.type] = (sums[r.type] || 0) + r.transferKB;
    sums.total += r.transferKB;
  }
  const over = [];
  for (const [type, limit] of Object.entries(budget)) {
    const actual = sums[type] || 0;
    if (actual > limit) over.push({ type, actual, limit, overBy: actual - limit });
  }
  return { pass: over.length === 0, over };
}`,
            tests: [
              {
                name: "sums scripts across files",
                check: "JSON.stringify(checkBudget([{url:'/app.js',type:'script',transferKB:96},{url:'/vendor.js',type:'script',transferKB:88},{url:'/hero.avif',type:'image',transferKB:74}], {script:170,image:300,total:450})) === JSON.stringify({pass:false,over:[{type:'script',actual:184,limit:170,overBy:14}]})",
              },
              {
                name: "within budget passes",
                check: "checkBudget([{url:'/a.js',type:'script',transferKB:50}], {script:170,total:450}).pass === true",
              },
              {
                name: "unbudgeted types count towards the total only",
                check: "JSON.stringify(checkBudget([{url:'/v.mp4',type:'media',transferKB:500},{url:'/a.js',type:'script',transferKB:20}], {script:100,total:450}).over) === JSON.stringify([{type:'total',actual:520,limit:450,overBy:70}])",
              },
              {
                name: "reports in budget key order",
                check: "checkBudget([{url:'/f.woff2',type:'font',transferKB:90},{url:'/a.js',type:'script',transferKB:200}], {script:170,font:60}).over.map(o => o.type).join() === 'script,font'",
              },
              {
                name: "a budgeted type with no resources is fine",
                check: "checkBudget([], {font:60,total:100}).pass === true",
              },
            ],
            hints: [
              "Build an object of sums first, then loop over Object.entries(budget).",
              "Use sums[type] || 0 for budgeted types that have no resources.",
            ],
          },
          takeaways: [
            "Combine milestone, quantity and rule-based budgets; the cheap proxies protect the user-centred targets.",
            "Derive budgets from targets and measurements, set them to prevent regression, and revisit them.",
            "Enforce budgets where changes happen: CI on pull requests, size diffs in review, field alerts in production.",
          ],
          resources: [
            {
              title: "web.dev: Performance budgets 101",
              url: "https://web.dev/articles/performance-budgets-101",
              note: "Kinds of budget and how to choose values",
            },
            {
              title: "Lighthouse CI",
              url: "https://github.com/GoogleChrome/lighthouse-ci",
              note: "Assertions for metrics and resource sizes in CI",
            },
          ],
          body: `Performance rarely collapses in one release. It erodes: a new carousel library here, an extra font weight there, a tag added by marketing. Each change is small and each pull request looks reasonable. A **performance budget** turns that slow erosion into a visible, reviewable decision.

## Kinds of budget

There are three useful kinds, and mature teams use all three:

1. **Milestone timings**: user-centred outcomes such as "p75 LCP ≤ 2.5 s on mobile" or "p75 INP ≤ 200 ms". These are what you actually care about, but they are measured late (in the field) and are noisy in the lab.
2. **Quantity budgets**: sizes and counts you control directly, such as "JavaScript on the events page ≤ 170 KB compressed", "hero image ≤ 120 KB", "no more than 2 font files before first render", "third-party requests ≤ 6".
3. **Rule-based budgets**: audits that must pass, such as "no render-blocking scripts", "every image has width and height", "no accessibility violations of serious or critical impact".

Quantity and rule-based budgets are proxies. You choose them because they are cheap to check on every build and they *predict* the milestone timings.

## Setting the numbers

Budgets that are invented in a meeting get ignored. Derive them:

1. **Start from the target.** For example: p75 LCP ≤ 2.5 s on mobile for the events listing.
2. **Measure the current state.** Field p75 values from your RUM or CrUX, lab traces on a representative mid-range device profile, and a list of resources by type and size.
3. **Find what dominates.** If the LCP image starts downloading at 1.2 s because it waits for JavaScript, the budget that matters is "LCP image discoverable in HTML" plus a JavaScript size cap, not a smaller image.
4. **Set the budget at or slightly below today's value** where you are already good, so it prevents regression, and at the target where you are not, with a plan to get there.
5. **Re-evaluate** after major changes, and when field data shows the proxy no longer predicts the outcome.

Compare with similar pages you consider fast, but do not copy someone else's numbers: your users' devices and networks decide what is affordable.

## Compressed or uncompressed?

Measure network cost with **transfer size** (compressed bytes over the wire) and CPU cost with **uncompressed size** for JavaScript, since the browser has to parse and compile every decompressed byte. A 100 KB gzip bundle may be 350 KB of JavaScript to parse; on a low-end phone, that parsing and execution often costs more time than downloading.

## Checking a budget

A budget check is simple data processing. Given resources and limits:

\`\`\`javascript
const resources = [
  { url: "/app.js", type: "script", transferKB: 96 },
  { url: "/vendor.js", type: "script", transferKB: 88 },
  { url: "/hero.avif", type: "image", transferKB: 74 },
  { url: "/inter.woff2", type: "font", transferKB: 31 },
];
const budget = { script: 170, image: 300, font: 60, total: 450 };
// script total 184 > 170 -> over by 14 KB; total 289 is within 450
\`\`\`

Your checker should report every type that is over, by how much, and fail the build if anything is over. Reports must be actionable: "scripts 184 KB / 170 KB (+14 KB)" points straight at the problem. In the exercise you will build this function, including a total budget and types that have no limit.

## Enforcing budgets

Budgets work only when breaking them is visible at the moment of the change:

- **In CI**: run Lighthouse CI (or a similar tool) against preview builds, with assertions for metrics and resource sizes; use your bundler's size reporting or a bundle-size check for JavaScript. Fail or warn on the pull request.
- **In code review**: show the size difference in the pull request, so reviewers see "+38 KB" next to a new dependency.
- **In production**: alert when field p75 crosses a threshold for a page group.

Decide in advance what happens when a budget is exceeded: the change is reworked, something else is removed to make room, or the budget is consciously raised with a recorded reason. A budget that is silently raised every time it fails is not a budget.

## Budgets and accessibility together

Treat accessibility rules as budgets too: "zero serious or critical automated violations on key pages" is a rule-based budget that fits the same CI step. Module 5 ends with a combined workflow. Performance and accessibility checks share infrastructure, reporting and the same cultural goal: making regressions visible before users meet them.

For how budgets connect to component libraries and design decisions, see [UI/UX and Design Systems](#/course/uiux-design-systems).
`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "What is the main cause of the late LCP?",
            scenario: "A trace shows the HTML arriving at 300 ms. The hero image, the LCP element, is set with `background-image` in `main.css`. `main.css` finishes at 2.0 s, and the image request starts at 2.05 s and finishes at 2.6 s.",
            options: [
              "The server's HTML response is too slow",
              "The image is discovered only after the CSS is parsed",
              "The image format is too large for the network",
              "The main thread is blocked by long JavaScript tasks",
            ],
            answer: 1,
            feedback: [
              "HTML at 300 ms is not the bottleneck here.",
              "Correct. CSS background images are invisible to the preload scanner, so the request waits for main.css. An <img> in HTML would start much earlier.",
              "The download takes only 0.55 s. The 1.75 s wait before the request starts is the bigger delay.",
              "Nothing in the trace points to script blocking; the delay is in resource discovery.",
            ],
            explain: "Late discovery is a classic LCP problem. Put the LCP image in HTML (or preload it) so the request starts as soon as the HTML arrives.",
          },
          {
            type: "single",
            prompt: "Which script tag lets the HTML parser continue and runs the script after parsing, in document order?",
            options: [
              "`<script src=\"app.js\" async>`",
              "`<script src=\"app.js\" defer>`",
              "`<script src=\"app.js\">` at the end of head",
              "`<link rel=\"preload\" href=\"app.js\" as=\"script\">` alone",
            ],
            answer: 1,
            feedback: [
              "async scripts run as soon as they download, possibly before parsing ends and out of order.",
              "Correct. defer fetches in parallel and runs after parsing, preserving order. Module scripts behave this way by default.",
              "A classic script in the head blocks the parser.",
              "preload fetches the file but never executes it.",
            ],
            explain: "defer (and type=\"module\") scripts are fetched in parallel and executed in order after the document is parsed.",
          },
          {
            type: "multi",
            prompt: "Which statements about p75 are true?",
            options: [
              "Making the fastest 50% of loads faster lowers p75",
              "A good mean LCP can coexist with a poor p75 LCP",
              "p75 for each metric can come from different visits",
              "Mobile and desktop are assessed separately",
            ],
            answers: [1, 2, 3],
            feedback: [
              "The fastest half is already below the 75th percentile; improving it does not change p75.",
              "Correct. A slow quarter can push p75 up while the mean stays low.",
              "Correct. Each metric's distribution is independent.",
              "Correct. The assessment is segmented by device type.",
            ],
            explain: "p75 is driven by the slower quarter of experiences, and is computed independently per metric and per device type.",
          },
          {
            type: "fill",
            prompt: "The lab metric that sums the blocking portion of long tasks during page load, used as a proxy for responsiveness, is Total ____ Time.",
            accept: ["Blocking"],
            explain: "Total Blocking Time (TBT) approximates how much the main thread was unavailable during load.",
          },
          {
            type: "single",
            prompt: "A visit has 120 interactions. The three slowest latencies are 640 ms, 410 ms and 380 ms. What INP is reported?",
            options: ["640 ms", "410 ms", "380 ms", "477 ms"],
            answer: 2,
            feedback: [
              "With 120 interactions, two outliers are ignored (one per 50).",
              "That skips only one outlier; 120 interactions skip two.",
              "Correct. floor(120 / 50) = 2, so the third-highest latency is reported.",
              "INP picks an observed latency; it is not an average.",
            ],
            explain: "INP ignores one highest interaction per 50 interactions. With 120, it skips two and reports the third-highest.",
          },
          {
            type: "short",
            prompt: "Your team's Lighthouse score is 95 but field p75 INP on mobile is 420 ms. Describe how you would find and confirm the cause.",
            modelAnswer: "Lighthouse navigation runs do not interact, so a high score says little about INP. Use field attribution from the web-vitals library to find which interactions and elements are slow and whether input delay, processing or presentation dominates. Reproduce that interaction in DevTools with CPU throttling, find the long task in the Main track, fix it, and confirm with field p75 by release.",
            keyPoints: [
              "Recognises that lab navigation tests do not measure INP",
              "Uses field attribution to identify the slow interaction and its phase",
              "Reproduces in a trace with CPU throttling and confirms the fix in field data",
            ],
          },
        ],
      },
    },
    {
      id: "optimisation-engineering",
      title: "Optimisation engineering",
      summary: "Fix loading, JavaScript cost, layout shift and caching, then run a combined accessibility and performance audit with CI checks.",
      lessons: [
        {
          id: "images-fonts-resource-hints",
          title: "Images, fonts and resource hints for fast LCP",
          objectives: [
            "Break LCP into its four sub-parts and pick the fix that matches the slow part",
            "Serve responsive, modern-format images with correct priority and dimensions",
            "Load fonts and use resource hints without creating new bottlenecks",
          ],
          keyTerms: [
            {
              term: "srcset and sizes",
              definition: "Attributes that list image candidates by width and tell the browser the displayed size so it can choose one.",
            },
            {
              term: "fetchpriority",
              definition: "A hint that raises or lowers a resource's fetch priority, such as high for the LCP image.",
            },
            {
              term: "font-display",
              definition: "Controls how text renders while a web font loads: swap, optional, fallback, block or auto.",
            },
            {
              term: "preload",
              definition: "A link hint that fetches a specific late-discovered resource early for the current page.",
            },
          ],
          check: [
            {
              type: "scenario",
              prompt: "Which change most directly reduces this LCP?",
              scenario: "LCP is 3.6 s. Breakdown: TTFB 0.5 s, resource load delay 1.9 s, resource load duration 0.6 s, element render delay 0.6 s. The LCP image is an `<img>` with `loading=\"lazy\"` produced by an image component.",
              options: [
                "Compress the image to half its current size",
                "Remove lazy-loading and add fetchpriority=\"high\"",
                "Move the site to a faster hosting provider",
                "Preconnect to every third-party origin",
              ],
              answer: 1,
              feedback: [
                "Download takes only 0.6 s; halving it saves far less than fixing the 1.9 s delay.",
                "Correct. Lazy-loading delays the request until layout; high priority starts it early. This targets the dominant 1.9 s load delay.",
                "TTFB is 0.5 s, already a small part of the total.",
                "Extra preconnects compete for bandwidth and do not address a same-origin lazy image.",
              ],
              explain: "Fix the largest sub-part. Here resource load delay dominates, caused by lazy-loading the LCP image.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Optimise the events page hero and gallery",
            prompt: `Rewrite the starter so that:

- the hero is a \`<picture>\` with an AVIF \`<source>\` (with \`srcset\`) and an \`<img class="hero">\` with \`srcset\`, \`sizes\`, \`width\`, \`height\`, non-empty \`alt\` and \`fetchpriority="high"\`, and **no** \`loading="lazy"\`
- no element uses an inline \`background-image\`
- the two gallery images (\`img.gallery\`) have \`loading="lazy"\`, \`width\` and \`height\`
- the heading font is preloaded with \`<link rel="preload" as="font" type="font/woff2" crossorigin>\``,
            starter: `<link rel="stylesheet" href="site.css">
<div class="hero" style="background-image: url(market-1600.jpg)"></div>
<h1>Spring market</h1>
<img class="gallery" src="stall-1.jpg" alt="Bread stall">
<img class="gallery" src="stall-2.jpg" alt="Plant swap table">`,
            solution: `<link rel="preload" href="/fonts/community-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="site.css">
<picture>
  <source type="image/avif" srcset="market-800.avif 800w, market-1600.avif 1600w" sizes="100vw">
  <img class="hero" src="market-800.jpg"
       srcset="market-800.jpg 800w, market-1600.jpg 1600w" sizes="100vw"
       width="1600" height="900" fetchpriority="high"
       alt="Stalls and visitors on the village green at the spring market">
</picture>
<h1>Spring market</h1>
<img class="gallery" src="stall-1.jpg" alt="Bread stall" loading="lazy" width="600" height="400">
<img class="gallery" src="stall-2.jpg" alt="Plant swap table" loading="lazy" width="600" height="400">`,
            checks: [
              {
                description: "An AVIF source with srcset inside picture",
                selector: "picture source[type=\"image/avif\"][srcset]",
              },
              {
                description: "The hero img has srcset and sizes",
                selector: "picture img.hero[srcset][sizes]",
              },
              {
                description: "The hero img has width and height",
                selector: "img.hero[width][height]",
              },
              {
                description: "The hero img has high fetch priority",
                selector: "img.hero[fetchpriority=\"high\"]",
              },
              {
                description: "The hero img has non-empty alt text",
                selector: "img.hero",
                attr: {
                  name: "alt",
                  nonEmpty: true,
                },
              },
              {
                description: "The hero is not lazy-loaded",
                selector: "img.hero[loading=\"lazy\"]",
                min: 0,
                max: 0,
              },
              {
                description: "No inline background-image",
                selector: "[style*=\"background-image\"]",
                min: 0,
                max: 0,
              },
              {
                description: "Both gallery images are lazy with dimensions",
                selector: "img.gallery[loading=\"lazy\"][width][height]",
                min: 2,
              },
              {
                description: "The font is preloaded with crossorigin",
                selector: "link[rel=\"preload\"][as=\"font\"][crossorigin]",
              },
            ],
            hints: [
              "The hero must be an <img> in HTML so the preload scanner can find it.",
              "Lazy-load only images below the fold, never the LCP image.",
            ],
          },
          takeaways: [
            "Diagnose LCP by sub-part; resource load delay is often the real problem.",
            "Give images srcset, sizes, width and height; prioritise the LCP image and never lazy-load it.",
            "Preload only critical late-discovered resources such as above-the-fold fonts, with crossorigin for fonts.",
          ],
          resources: [
            {
              title: "web.dev: Optimize Largest Contentful Paint",
              url: "https://web.dev/articles/optimize-lcp",
              note: "The four LCP sub-parts and fixes for each",
            },
            {
              title: "MDN: Responsive images",
              url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images",
              note: "srcset, sizes and picture",
            },
            {
              title: "MDN: font-display",
              url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-display",
              note: "Font loading behaviours",
            },
          ],
          body: `On most content pages the LCP element is an image or a block of text in a web font. That makes images and fonts the first place to look when loading is slow. The goal is simple to state: start the right bytes early, send fewer of them, and never let them move the layout.

## Break LCP into parts

web.dev breaks LCP into four sub-parts, and each points to a different fix:

1. **Time to First Byte**: server and network until the HTML starts arriving.
2. **Resource load delay**: from first byte until the LCP resource *starts* downloading.
3. **Resource load duration**: downloading the resource.
4. **Element render delay**: from download finished until the element is painted.

Teams often shrink the image (part 3) when the real problem is part 2: the image was discovered late or queued behind less important requests. Measure before you optimise.

## Responsive images

Serve each device an image close to the size it displays. \`srcset\` lists candidates with their intrinsic widths; \`sizes\` tells the browser how wide the image will be in CSS pixels, so it can choose before layout:

\`\`\`html
<img
  src="market-800.jpg"
  srcset="market-480.jpg 480w, market-800.jpg 800w, market-1200.jpg 1200w, market-1600.jpg 1600w"
  sizes="(min-width: 60rem) 50vw, 100vw"
  width="1600" height="900"
  alt="Stalls and visitors on the village green at the spring market"
  fetchpriority="high">
\`\`\`

\`width\` and \`height\` give the browser the aspect ratio before the image loads, so it reserves space and avoids a layout shift. With CSS \`img { max-width: 100%; height: auto; }\` the image still scales responsively.

For modern formats, use \`<picture>\` with \`type\` so browsers choose the best format they support and fall back safely:

\`\`\`html
<picture>
  <source type="image/avif" srcset="market-800.avif 800w, market-1600.avif 1600w" sizes="100vw">
  <source type="image/webp" srcset="market-800.webp 800w, market-1600.webp 1600w" sizes="100vw">
  <img src="market-800.jpg" srcset="market-800.jpg 800w, market-1600.jpg 1600w" sizes="100vw"
       width="1600" height="900" alt="Stalls and visitors on the village green">
</picture>
\`\`\`

AVIF and WebP usually produce noticeably smaller files than JPEG at similar visual quality, but results vary by image. Compare files for your own content rather than trusting a rule of thumb.

## Priority and lazy-loading

- \`fetchpriority="high"\` on the LCP image tells the browser to fetch it ahead of other images. Without it, images often start at a lower priority until layout shows they are in the viewport. Browsers that do not support the attribute ignore it.
- \`loading="lazy"\` defers off-screen images until the user scrolls near them. It is excellent for images below the fold and **harmful for the LCP image**: the browser waits for layout before it decides to fetch, which adds load delay to the most important resource.
- \`decoding="async"\` lets decoding happen off the critical path; useful for large non-LCP images.

A common bug is a framework image component that lazy-loads every image by default, including the hero. Check the rendered HTML of your LCP element.

## Fonts

Web fonts affect both LCP (text cannot paint until a font is available, depending on settings) and CLS (swapping fonts can resize text).

\`\`\`css
@font-face {
  font-family: "Community Sans";
  src: url("/fonts/community-sans.woff2") format("woff2");
  font-display: swap;
}
\`\`\`

- \`font-display: swap\` shows fallback text immediately and swaps when the font arrives: good for LCP, but it can shift layout. \`optional\` uses the font only if it arrives very quickly, otherwise keeps the fallback: best for stability, at the cost of sometimes not showing the brand font on first view.
- Fonts are discovered late (after CSS is parsed and the browser knows text uses them). Preload the one or two fonts needed above the fold. Font preloads need \`crossorigin\`, even on your own origin, because fonts are fetched in CORS mode:

\`\`\`html
<link rel="preload" href="/fonts/community-sans.woff2" as="font" type="font/woff2" crossorigin>
\`\`\`

- Self-host fonts where licensing allows, subset them to the characters you need, and ship WOFF2 only.

## Resource hints

| Hint | What it does | Use for |
|---|---|---|
| \`preconnect\` | Opens the connection (DNS, TCP, TLS) to an origin early | A critical third-party origin, such as an image CDN |
| \`dns-prefetch\` | Resolves DNS only | Less critical origins; cheap fallback |
| \`preload\` | Fetches a specific resource for this page at high priority | Late-discovered critical resources: LCP background image, fonts |
| \`modulepreload\` | Fetches and prepares a JavaScript module and its graph | Critical modules loaded later |
| \`prefetch\` | Fetches a likely next-navigation resource at low priority | The next page's script or data |

Every hint has a cost. Preloading five resources makes them compete with each other; preconnecting to six origins wastes connection setup. Preload only what is both critical and discovered late, and confirm in a trace that it helped.

## A worked sequence

For an events page whose LCP is a CSS background hero: move the hero into an \`<img>\` (or \`<picture>\`) in the HTML with \`width\`, \`height\`, \`srcset\`, \`sizes\` and \`fetchpriority="high"\`; remove \`loading="lazy"\` from it; preload the heading font with \`crossorigin\`; preconnect to the image CDN. Then rerun the trace and compare the four LCP sub-parts, not just the total.
`,
        },
        {
          id: "javascript-cost-and-inp",
          title: "JavaScript cost, long tasks and INP",
          objectives: [
            "Reduce JavaScript cost with code splitting, dependency audits and native features",
            "Break up long tasks by yielding to the main thread, with a scheduler.yield() fallback",
            "Debug a slow interaction from field attribution to a fix",
          ],
          keyTerms: [
            {
              term: "Code splitting",
              definition: "Dividing a bundle so code loads only for the route or interaction that needs it, often with dynamic import().",
            },
            {
              term: "Yielding",
              definition: "Ending the current task so the browser can handle input and render before work continues.",
            },
            {
              term: "scheduler.yield()",
              definition: "An API that returns a promise resolved in a new, prioritised task; limited availability as of December 2026.",
            },
            {
              term: "Total Blocking Time",
              definition: "The sum of each long task's time beyond 50 ms during a lab load.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "A click handler filters 5,000 events (about 300 ms of work) and then updates the list. Which change gives the best INP without dropping functionality?",
              options: [
                "Wrap the whole handler in requestAnimationFrame",
                "Show feedback, yield, then filter in chunks",
                "Move the handler from click to pointerdown",
                "Debounce the click by 300 ms",
              ],
              answer: 1,
              feedback: [
                "The 300 ms of work still runs in one task, just slightly later; the next frame is still blocked.",
                "Correct. The first frame shows feedback quickly, and chunked work leaves room for further input and rendering.",
                "This changes when the work starts, not how long the main thread is blocked.",
                "Debouncing adds delay before the work and makes responsiveness worse for a single click.",
              ],
              explain: "INP ends at the next paint. Give feedback, yield so it paints, then do heavy work in chunks that yield between them.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Measure blocking time and plan work slices",
            prompt: `Write:

1. \`blockingTime(durations)\`: Total Blocking Time for a list of task durations in ms: the sum of \`duration - 50\` for every task over 50 ms.
2. \`planSlices(durations, budget)\`: group consecutive work items (by index) into slices whose total duration is at most \`budget\`. Fill each slice greedily in order; start a new slice when adding the next item would exceed the budget. An item longer than the budget gets a slice of its own. Return an array of arrays of indices.`,
            starter: `function blockingTime(durations) {
  return durations.filter((d) => d > 50).reduce((a, d) => a + d, 0);
}

function planSlices(durations, budget) {
  return [durations.map((_, i) => i)];
}`,
            solution: `function blockingTime(durations) {
  return durations.reduce((sum, d) => sum + Math.max(0, d - 50), 0);
}

function planSlices(durations, budget) {
  const slices = [];
  let current = [];
  let total = 0;
  durations.forEach((d, i) => {
    if (current.length > 0 && total + d > budget) {
      slices.push(current);
      current = [];
      total = 0;
    }
    current.push(i);
    total += d;
  });
  if (current.length > 0) slices.push(current);
  return slices;
}`,
            tests: [
              {
                name: "only time beyond 50 ms counts",
                check: "blockingTime([70, 40, 120, 50]) === 90",
              },
              {
                name: "no long tasks means zero",
                check: "blockingTime([10, 49, 50]) === 0",
              },
              {
                name: "slices stay within budget",
                check: "JSON.stringify(planSlices([20, 20, 20, 20, 20], 50)) === JSON.stringify([[0, 1], [2, 3], [4]])",
              },
              {
                name: "an exact fit stays in one slice",
                check: "JSON.stringify(planSlices([25, 25, 10], 50)) === JSON.stringify([[0, 1], [2]])",
              },
              {
                name: "an oversized item gets its own slice",
                check: "JSON.stringify(planSlices([10, 80, 10], 50)) === JSON.stringify([[0], [1], [2]])",
              },
              {
                name: "empty input gives no slices",
                check: "planSlices([], 50).length === 0",
              },
            ],
            hints: [
              "Math.max(0, d - 50) handles short tasks without an if.",
              "Close the current slice before adding an item that would overflow it, but only if the slice is not empty.",
            ],
          },
          takeaways: [
            "Ship less JavaScript and load it later: split by route and interaction, audit dependencies and third parties.",
            "Keep tasks short: give feedback first, yield, then process in time-budgeted chunks.",
            "scheduler.yield() has limited availability as of December 2026; feature-detect and fall back to setTimeout.",
          ],
          resources: [
            {
              title: "web.dev: Optimize long tasks",
              url: "https://web.dev/articles/optimize-long-tasks",
              note: "Yielding strategies and scheduler.yield()",
            },
            {
              title: "MDN: Scheduler.yield()",
              url: "https://developer.mozilla.org/en-US/docs/Web/API/Scheduler/yield",
              note: "Reference, feature detection and compatibility",
            },
            {
              title: "web.dev: Optimize Interaction to Next Paint",
              url: "https://web.dev/articles/optimize-inp",
              note: "Input delay, processing and presentation fixes",
            },
          ],
          body: `JavaScript is the most expensive resource per byte you ship. An image is decoded and painted; a script must be downloaded, parsed, compiled and executed on the main thread, and then it keeps running in event handlers for the rest of the visit. That makes JavaScript the main cause of poor INP, and a frequent cause of slow LCP on client-rendered pages.

## Ship less, later

Start by reducing what runs at all:

- **Split bundles by route and by interaction.** Code for the booking dialog does not need to load with the events list. A dynamic \`import()\` loads it when the user opens the dialog, or when the browser is idle.
- **Remove unused code.** Use your bundler's analysis to find large dependencies. A date library imported for one formatting call is a common culprit; the built-in \`Intl\` APIs often replace it.
- **Audit third parties.** Tag managers, chat widgets and A/B testing scripts run on your main thread with your users' battery. Load them with \`async\` or after user consent and interaction, and measure what each one costs.
- **Prefer HTML and CSS for UI.** \`<details>\`, \`<dialog>\`, CSS \`:has()\` and native form validation replace code you would otherwise ship and execute.

\`\`\`javascript
const button = document.querySelector("#book");
button.addEventListener("click", async () => {
  const { openBookingDialog } = await import("./booking-dialog.js");
  openBookingDialog();
});
\`\`\`

## Long tasks and why they hurt INP

Recall the INP phases: input delay, processing time and presentation delay. A long task can inflate all three:

- If a long task is already running when the user clicks, the click waits: **input delay**.
- If your handler does a lot of work synchronously, that is **processing time**.
- If the handler causes a large DOM update, style and layout work grows: **presentation delay**.

The fix for all three is the same principle: keep each task short and let the browser render between tasks. For long work, split it into chunks and **yield** to the main thread between them, so pending input can be handled and a frame can be painted.

## Yielding to the main thread

The classic way to yield is to schedule the rest of the work in a new task with \`setTimeout\`. The newer \`scheduler.yield()\` returns a promise that resolves in a new task, and the continuation is given priority over other queued tasks of the same priority, so your work tends to resume sooner than after \`setTimeout\`, where it joins the back of the queue.

:::note Version note
As of December 2026, MDN marks \`scheduler.yield()\` as **Limited availability**: it is not Baseline because it does not work in some widely used browsers. Feature-detect it and fall back to \`setTimeout\`, as below. Check MDN's compatibility table before relying on its prioritisation.
:::

\`\`\`typescript
// file: yieldToMain.ts
type YieldingScheduler = { yield?: () => Promise<void> };

export function yieldToMain(): Promise<void> {
  const scheduler = (globalThis as { scheduler?: YieldingScheduler }).scheduler;
  if (scheduler && typeof scheduler.yield === "function") return scheduler.yield();
  return new Promise((resolve) => setTimeout(resolve, 0));
}

export async function processInChunks<T>(
  items: readonly T[],
  work: (item: T) => void,
  budgetMs = 50,
  now: () => number = () => performance.now(),
): Promise<number> {
  let yields = 0;
  let sliceStart = now();
  for (const item of items) {
    work(item);
    if (now() - sliceStart >= budgetMs) {
      await yieldToMain();
      yields += 1;
      sliceStart = now();
    }
  }
  return yields;
}
\`\`\`

Read \`processInChunks\` line by line. It runs items one by one, checking elapsed time after each. Once the current slice reaches the budget, it awaits \`yieldToMain()\`, which ends the current task; the browser can then handle input and paint before the loop resumes. Yielding on a time budget, rather than after every item, avoids paying the yield overhead thousands of times. The \`now\` parameter exists so tests can inject a fake clock. With one, you can prove that 10 items costing 20 ms each yield three times with a 50 ms budget. Each full slice there lasts 60 ms, because time is checked only after an item finishes, so a slice can overshoot the budget by up to one item. To keep tasks under 50 ms, choose a smaller budget, such as 25 ms.

## Respond first, then do the rest

For an interaction, the order of work matters as much as the amount. Do the minimum that gives visual feedback, yield so the browser can paint it, then do the rest:

\`\`\`javascript
filterButton.addEventListener("click", async () => {
  filterButton.setAttribute("aria-pressed", "true"); // immediate feedback
  statusRegion.textContent = "Filtering events…";
  await yieldToMain();                               // give the browser a chance to paint
  const results = filterEvents(allEvents, criteria); // heavy work afterwards
  renderResults(results);
});
\`\`\`

The latency of this click now runs to the next frame the browser paints, which normally shows the pressed state. Yielding gives the browser a chance to paint but does not guarantee it; when you must be certain, wait for \`requestAnimationFrame\` and then a \`setTimeout\` before starting the heavy work. The heavy work still happens, but the user sees an immediate response. In React, transitions (\`startTransition\`, \`useDeferredValue\`) give you a similar split between urgent and non-urgent updates; see [Advanced React and State Management](#/course/advanced-react-state-management).

## Debugging a slow interaction

1. From field attribution, identify the interaction target and which phase dominates.
2. In DevTools, enable CPU throttling, start a Performance recording, perform the interaction and stop.
3. Find the interaction in the Interactions track and the long task beneath it in the Main track.
4. Expand the task: is it your handler, a framework re-render, a forced layout, or a third-party listener on the same event?
5. Fix the biggest contributor, then re-record. Confirm later with field p75.

**Total Blocking Time** helps in lab load tests: it sums, for each long task, the time beyond 50 ms. A 70 ms task contributes 20 ms; a 40 ms task contributes nothing. In the exercise you will compute it and plan work into slices under a budget.
`,
        },
        {
          id: "rendering-cls-content-visibility",
          title: "Layout shift, layout thrashing and content-visibility",
          objectives: [
            "Compute CLS from layout-shift entries using session windows",
            "Fix the common causes of layout shift, including font swaps",
            "Avoid forced synchronous layout and use content-visibility safely",
          ],
          keyTerms: [
            {
              term: "Session window",
              definition: "A burst of layout shifts less than 1 s apart, lasting at most 5 s; CLS is the largest window's total.",
            },
            {
              term: "hadRecentInput",
              definition: "A layout-shift flag for shifts within 500 ms of discrete input; such shifts are excluded.",
            },
            {
              term: "Forced synchronous layout",
              definition: "Layout computed immediately because a script read geometry after changing styles.",
            },
            {
              term: "content-visibility: auto",
              definition: "Lets the browser skip rendering work for off-screen content while keeping it accessible.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "A page has two separate bursts of layout shift: 0.06 at load and 0.07 thirty seconds later. Nothing else shifts. What is CLS?",
              options: ["0.13", "0.07", "0.065", "0.06"],
              answer: 1,
              feedback: [
                "Summing every shift was the original CLS definition; it now uses the largest session window.",
                "Correct. The bursts are far apart, so they form separate windows, and CLS is the larger one.",
                "CLS does not average windows.",
                "CLS takes the largest window, not the first.",
              ],
              explain: "Shifts more than 1 s apart start new windows; CLS reports the largest window's sum.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Compute CLS with session windows",
            prompt: `Entries are layout-shift records \`{ startTime, value, hadRecentInput }\`, sorted by \`startTime\` (ms). Write:

1. \`sessionWindows(entries)\`: ignore entries with \`hadRecentInput: true\`. Add an entry to the current window if it starts **less than 1000 ms** after the previous entry in the window **and less than 5000 ms** after the window's first entry; otherwise start a new window. Return the window totals, in order.
2. \`cls(entries)\`: the largest window total, or 0 when there are none.`,
            starter: `function sessionWindows(entries) {
  return [entries.reduce((sum, e) => sum + e.value, 0)];
}

function cls(entries) {
  return Math.max(...sessionWindows(entries));
}`,
            solution: `function sessionWindows(entries) {
  const windows = [];
  let first = null;
  let prev = null;
  for (const e of entries) {
    if (e.hadRecentInput) continue;
    if (first !== null && e.startTime - prev < 1000 && e.startTime - first < 5000) {
      windows[windows.length - 1] += e.value;
    } else {
      windows.push(e.value);
      first = e.startTime;
    }
    prev = e.startTime;
  }
  return windows;
}

function cls(entries) {
  const windows = sessionWindows(entries);
  return windows.length ? Math.max(...windows) : 0;
}`,
            tests: [
              {
                name: "a gap of 1 s or more starts a new window",
                check: "JSON.stringify(sessionWindows([{startTime:100,value:0.05},{startTime:600,value:0.04},{startTime:2200,value:0.08}]).map(v => +v.toFixed(4))) === JSON.stringify([0.09, 0.08])",
              },
              {
                name: "CLS is the largest window",
                check: "+cls([{startTime:100,value:0.05},{startTime:600,value:0.04},{startTime:2200,value:0.08}]).toFixed(4) === 0.09",
              },
              {
                name: "shifts after recent input are excluded",
                check: "+cls([{startTime:100,value:0.02},{startTime:400,value:0.3,hadRecentInput:true}]).toFixed(4) === 0.02",
              },
              {
                name: "a window closes at 5 seconds",
                check: "JSON.stringify(sessionWindows([0,900,1800,2700,3600,4500,5400].map(t => ({startTime:t,value:0.01}))).map(v => +v.toFixed(4))) === JSON.stringify([0.06, 0.01])",
              },
              {
                name: "exactly 1000 ms apart is a new window",
                check: "sessionWindows([{startTime:0,value:0.1},{startTime:1000,value:0.1}]).length === 2",
              },
              {
                name: "no shifts means CLS 0",
                check: "cls([]) === 0 && cls([{startTime:5,value:0.4,hadRecentInput:true}]) === 0",
              },
            ],
            hints: [
              "Track the window's first startTime and the previous entry's startTime.",
              "Skip excluded entries before comparing times, so they do not affect gaps.",
            ],
          },
          takeaways: [
            "CLS is the largest session window of unexpected shifts, not the sum of all shifts.",
            "Reserve space for images, embeds and banners, animate transforms, and match fallback font metrics.",
            "Batch layout reads before writes; content-visibility: auto skips off-screen rendering but keeps content accessible.",
          ],
          resources: [
            {
              title: "web.dev: Cumulative Layout Shift",
              url: "https://web.dev/articles/cls",
              note: "Scoring, session windows and expected shifts",
            },
            {
              title: "web.dev: Optimize CLS",
              url: "https://web.dev/articles/optimize-cls",
              note: "Common causes and fixes",
            },
            {
              title: "MDN: content-visibility",
              url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/content-visibility",
              note: "Values, accessibility notes and Baseline status",
            },
          ],
          body: `Once resources arrive, the browser still has to turn them into frames. Two rendering problems dominate real audits: content that jumps around (layout shift) and scripts that force the browser to do layout work over and over (layout thrashing). A third tool, \`content-visibility\`, lets you skip rendering work for content the user cannot see yet.

## How CLS is scored

Each unexpected movement of visible content produces a **layout shift** entry with a score:

\`layout shift score = impact fraction × distance fraction\`

The impact fraction is the share of the viewport affected by the unstable elements (before and after positions combined). The distance fraction is the largest distance any unstable element moved, divided by the viewport's largest dimension. A banner that pushes the whole page down by a quarter of the screen produces a large score; a small badge nudging sideways produces a tiny one.

Shifts are grouped into **session windows**: a window is a burst of shifts with less than 1 second between consecutive shifts and a maximum total duration of 5 seconds. CLS is the score of the **largest** window, not the sum of every shift in the page's life. That definition stops long-lived pages, such as single-page apps open for an hour, from accumulating an unfair score.

Shifts that occur within 500 milliseconds of a discrete user input (click, tap or key press) are flagged with \`hadRecentInput\` and excluded, because the user expects the page to change when they act. Scrolling does not count as recent input.

\`\`\`javascript
// shifts: [startTime ms, value]
// [100, 0.05], [600, 0.04]   -> window A = 0.09 (gap 500 ms)
// [2200, 0.08]               -> gap 1600 ms, new window B = 0.08
// CLS = max(0.09, 0.08) = 0.09
\`\`\`

In the exercise you will implement the windowing rules exactly.

## Causes and fixes

| Cause | Fix |
|---|---|
| Images and video without dimensions | Set \`width\` and \`height\` attributes, or CSS \`aspect-ratio\` |
| Ads, embeds and iframes that resize when loaded | Reserve space with \`min-height\` (or \`aspect-ratio\`) on the slot, sized for the most likely content |
| Banners and notices injected above content | Reserve their space in the initial layout, overlay them, or place them below the fold |
| Web fonts swapping and changing text size | Match fallback metrics with \`size-adjust\`, \`ascent-override\` and \`descent-override\` in a fallback \`@font-face\`, or use \`font-display: optional\` |
| Animating \`top\`, \`height\` or \`margin\` | Animate \`transform\` instead; transforms do not move other content |

The font fix deserves an example, because it is often missed:

\`\`\`css
@font-face {
  font-family: "Community Sans Fallback";
  src: local("Arial");
  size-adjust: 104%;
  ascent-override: 92%;
  descent-override: 24%;
}
body { font-family: "Community Sans", "Community Sans Fallback", sans-serif; }
\`\`\`

The override values are specific to each pair of fonts; tools can compute them from the font files. Done well, the swap changes the letter shapes but barely moves any line.

## Layout thrashing

Reading a layout property such as \`offsetHeight\` or \`getBoundingClientRect()\` forces the browser to compute layout if styles have changed since the last layout. Interleaving reads and writes in a loop forces layout on every iteration:

\`\`\`javascript
// Thrashes: write, then read, each iteration forces a new layout
for (const card of cards) {
  card.style.width = container.offsetWidth / 3 + "px";
}

// Batched: one read, then all writes
const width = container.offsetWidth / 3;
for (const card of cards) card.style.width = width + "px";
\`\`\`

In a trace, thrashing shows as many purple "Layout" blocks inside one task, often flagged as forced reflow. The rule is: read everything first, then write everything. Better still, let CSS do it (here, a grid with three columns needs no script at all).

## \`content-visibility\`

\`content-visibility: auto\` lets the browser skip style, layout and paint for an element's contents while it is off-screen, and do the work when it approaches the viewport. On long pages, such as a listing with hundreds of event cards, this can cut initial rendering time significantly.

\`\`\`css
.event-card {
  content-visibility: auto;
  contain-intrinsic-size: auto 320px;
}
\`\`\`

\`contain-intrinsic-size\` gives the skipped element a placeholder size, so the scrollbar and layout stay stable. The \`auto\` keyword lets the browser remember the real size once it has rendered the element, which avoids shifts when the user scrolls back.

:::note Version note
\`content-visibility\` became Baseline Newly available in 2024, and MDN notes that some parts of the feature have varying support. Browsers that do not support it simply render the content normally, so it is a safe progressive enhancement.
:::

Accessibility note: with \`auto\`, skipped content stays in the DOM and remains available to find-in-page, keyboard navigation and the accessibility tree. That is not true of \`content-visibility: hidden\`, which behaves more like \`display: none\` for its contents. Test heading navigation with a screen reader on long pages after adding it, and do not use \`hidden\` for content users should be able to reach.

## Verifying a fix

Use the DevTools Performance panel's layout shift track to see which elements moved and when, and the Rendering tool's "Layout Shift Regions" overlay while you load the page. Then confirm with field CLS, remembering that field CLS currently comes only from Chromium-based browsers.
`,
        },
        {
          id: "caching-and-delivery",
          title: "Caching, compression and delivery",
          objectives: [
            "Set Cache-Control policies for versioned assets and HTML",
            "Apply compression and CDN configuration to reduce transfer and latency",
            "Choose a service worker caching strategy and keep pages bfcache-eligible",
          ],
          keyTerms: [
            {
              term: "Cache-Control",
              definition: "The HTTP header that sets freshness and storage rules for a response.",
            },
            {
              term: "Revalidation",
              definition: "A conditional request that returns 304 Not Modified when a cached response is still valid.",
            },
            {
              term: "Content hashing",
              definition: "Putting a hash of a file's content in its name so the URL changes whenever the file changes.",
            },
            {
              term: "bfcache",
              definition: "The back/forward cache that restores a page from memory on history navigation.",
            },
          ],
          check: [
            {
              type: "single",
              prompt: "What does `Cache-Control: no-cache` on an HTML response do?",
              options: [
                "Prevents the browser from storing the response",
                "Stores it but revalidates it before each use",
                "Caches it on CDNs but not in the browser",
                "Caches it for the length of the session",
              ],
              answer: 1,
              feedback: [
                "That is no-store. no-cache allows storage.",
                "Correct. The browser must check with the server, often getting a cheap 304.",
                "That would be closer to `max-age=0, s-maxage=600`; no-cache applies to all caches.",
                "Session-length caching is not what no-cache means.",
              ],
              explain: "no-cache means \"revalidate before use\"; no-store means \"never store\".",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each response to its caching policy",
            prompt: "Pair each resource with the most appropriate `Cache-Control` value.",
            pairs: [
              ["/assets/app.3f9a1c.js (content-hashed)", "public, max-age=31536000, immutable"],
              ["/events (HTML listing, same URL every deploy)", "no-cache, with an ETag"],
              ["/account/tickets (personal booking details)", "no-store"],
              ["/api/events.json (shared, may be a minute old)", "public, max-age=60, stale-while-revalidate=300"],
            ],
            explain: "Hashed assets never change at a given URL, so cache them for a year. HTML must be revalidated. Personal data should not be stored. Shared data that can be slightly stale can use a short max-age with stale-while-revalidate.",
          },
          takeaways: [
            "Cache content-hashed assets for a year with immutable; revalidate HTML with no-cache and an ETag.",
            "Compress text with Brotli or gzip, not already-compressed formats; serve from a CDN close to users.",
            "Add a service worker only when you need its control, and avoid unload listeners to keep bfcache working.",
          ],
          resources: [
            {
              title: "MDN: HTTP caching",
              url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
              note: "Freshness, validation and Cache-Control directives",
            },
            {
              title: "web.dev: Back/forward cache",
              url: "https://web.dev/articles/bfcache",
              note: "Eligibility and how to test it",
            },
            {
              title: "MDN: Service Worker API",
              url: "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API",
              note: "Lifecycle, fetch handling and caches",
            },
          ],
          body: `The fastest request is the one the browser does not have to make. Caching and delivery decisions are often made by whoever configures the server or CDN, but they shape every metric in this course: Time to First Byte, LCP on repeat visits, and how much a deploy costs your users.

## HTTP caching in one model

When a browser has a cached response, two questions decide what happens next:

1. **Is it fresh?** If yes, use it with no network request at all.
2. **If stale, is it still valid?** Ask the server with a conditional request (\`If-None-Match\` with the \`ETag\`, or \`If-Modified-Since\`). The server replies \`304 Not Modified\` with no body if nothing changed.

\`Cache-Control\` sets the rules. The directives you need most:

| Directive | Meaning |
|---|---|
| \`max-age=N\` | Fresh for N seconds |
| \`no-cache\` | May be stored, but must be revalidated before every use |
| \`no-store\` | Must not be stored at all |
| \`immutable\` | Will not change while fresh; do not revalidate even on reload |
| \`private\` | Only the browser may cache it, not shared caches such as CDNs |
| \`public\` | Shared caches may store it |
| \`s-maxage=N\` | Freshness for shared caches, overriding \`max-age\` there |
| \`stale-while-revalidate=N\` | After \`max-age\` expires, a cache may serve the stale copy for up to N more seconds while it revalidates in the background |

Note the trap: \`no-cache\` does **not** mean "do not cache". It means "check before using". Use \`no-store\` for responses that must never be kept, such as pages with personal data.

## The two-tier strategy

Most sites need two policies:

**Versioned static assets** (JavaScript, CSS, fonts, images with a content hash in the file name such as \`app.3f9a1c.js\`): the URL changes whenever the content changes, so the response for a given URL never changes.

\`\`\`http
Cache-Control: public, max-age=31536000, immutable
\`\`\`

**HTML and other unversioned URLs**: the URL stays the same across deploys, so the browser must check for updates.

\`\`\`http
Cache-Control: no-cache
ETag: "b7c1e"
\`\`\`

With this split, a returning user revalidates one small HTML document, gets \`304\` if nothing changed, and loads every asset from cache. After a deploy, the new HTML references new hashed URLs, and only changed files are downloaded. Never give long \`max-age\` to HTML: users would keep stale pages that point to assets you have deleted.

## Compression

Text resources (HTML, CSS, JavaScript, JSON, SVG) compress very well. Servers negotiate with the \`Accept-Encoding\` request header and respond with \`Content-Encoding\`, typically Brotli (\`br\`) or gzip. Pre-compress static assets at build time at a high compression level, and let the server or CDN compress dynamic responses at a faster level. Do not compress formats that are already compressed (JPEG, PNG, AVIF, WebP, WOFF2, MP4); it wastes CPU for no gain.

## CDNs and connection cost

A content delivery network (CDN) serves cached responses from locations close to users, cutting round-trip time, which dominates Time to First Byte on distant or mobile connections. Configure it so hashed assets are cached at the edge for a long time and HTML is either cached briefly with revalidation or passed through. Keep critical resources on as few origins as possible: every new origin costs DNS, TCP and TLS setup before the first byte, which is why self-hosting fonts and images often beats a separate third-party host.

## Service worker basics

A **service worker** is a script that sits between your pages and the network for its scope. It can serve responses from the Cache Storage API, which enables offline pages and instant repeat loads. Common strategies:

- **Cache first** for versioned static assets: serve from cache, fall back to network.
- **Network first** for HTML: try the network for freshness, fall back to a cached copy or an offline page.
- **Stale-while-revalidate** for content where slightly old data is acceptable: serve the cached copy now and update the cache in the background.

This example is cache first. The \`install\` handler fills the cache; without it, every request would fall through to the network:

\`\`\`javascript
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("static-v1").then((cache) =>
      cache.addAll(["/assets/app.3f9a1c.js", "/assets/site.8b2d4e.css"]),
    ),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.destination === "style" || event.request.destination === "script") {
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request)),
    );
  }
});
\`\`\`

Service workers add real complexity: a buggy one can keep serving broken files to users until it updates, and they need a startup cost on navigation if the worker is not already running. Start with good HTTP caching, which needs no code, and add a service worker when you need offline support or fine-grained control. Never cache personalised or authenticated responses in a shared cache, and be deliberate about what you store per user.

## The back/forward cache

Browsers can keep a whole page in memory when the user navigates away, and restore it instantly on Back or Forward. This **bfcache** gives near-zero LCP on history navigations. Some patterns make pages ineligible, notably \`unload\` event listeners. Use \`pagehide\` instead, and check eligibility in the DevTools Application panel's back/forward cache section.

## A worked review

An events site sends \`Cache-Control: max-age=86400\` on HTML and \`no-cache\` on hashed bundles. Users see yesterday's listings for up to a day, and every asset is revalidated on each visit. Swapping the two policies fixes both problems at once: fresh HTML on every visit and zero asset requests on return visits.
`,
        },
        {
          id: "audit-workflow-ci",
          title: "A combined audit workflow and CI gate",
          objectives: [
            "Scope and run a layered accessibility and performance audit",
            "Write findings with location, criterion or metric, severity, evidence and fix",
            "Design a CI gate that blocks new serious problems and tracks a baseline",
          ],
          keyTerms: [
            {
              term: "WCAG-EM",
              definition: "W3C's WCAG Evaluation Methodology for scoping and running audits.",
            },
            {
              term: "Impact",
              definition: "axe-core's rating of a violation: minor, moderate, serious or critical.",
            },
            {
              term: "Baseline",
              definition: "A tracked list of known issues the CI gate tolerates while they are being fixed.",
            },
            {
              term: "Severity",
              definition: "An audit rating of user impact, independent of WCAG level.",
            },
          ],
          check: [
            {
              type: "scenario",
              prompt: "Which finding should be rated most severe?",
              scenario: "An audit of a booking flow found: (1) the Book button's label has 4.1:1 contrast; (2) a footer logo image is missing alt text; (3) the payment step's card fields cannot be reached by keyboard; (4) a heading level skips from h2 to h4 in the FAQ.",
              options: [
                "The low-contrast Book button label",
                "The keyboard-inaccessible card fields",
                "The footer logo without alt text",
                "The skipped heading level in the FAQ",
              ],
              answer: 1,
              feedback: [
                "This is a real AA failure and should be fixed, but most users can still complete the task.",
                "Correct. Keyboard users cannot pay, so they cannot complete the core task at all. That is critical.",
                "A Level A failure, but on a peripheral image, with little effect on completing the task.",
                "Heading order affects navigation and is a 1.3.1 consideration, but it does not block the task.",
              ],
              explain: "Rate severity by impact on completing tasks. A blocked core task is critical whatever the WCAG level.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write the CI accessibility gate",
            prompt: `Violations are \`{ id, impact, target }\` (impact is \`minor\`, \`moderate\`, \`serious\` or \`critical\`). A violation's key is \`id + "|" + target\`. \`baseline\` is an array of keys for known, tracked issues. Write \`ciGate(violations, baseline, budgetPass)\` returning \`{ pass, blocking, warnings, fixed }\`:

- \`blocking\`: keys of **new** (not in baseline) violations with impact \`serious\` or \`critical\`.
- \`warnings\`: keys of new violations with impact \`minor\` or \`moderate\`.
- \`fixed\`: baseline keys with no matching current violation, in baseline order.
- \`pass\`: true only if \`blocking\` is empty **and** \`budgetPass\` is true.

Keep the input order of violations in \`blocking\` and \`warnings\`.`,
            starter: `function ciGate(violations, baseline, budgetPass) {
  const blocking = violations.map((v) => v.id);
  return { pass: blocking.length === 0, blocking, warnings: [], fixed: [] };
}`,
            solution: `const BLOCKING = new Set(["serious", "critical"]);

function ciGate(violations, baseline, budgetPass) {
  const known = new Set(baseline);
  const current = new Set();
  const blocking = [];
  const warnings = [];
  for (const v of violations) {
    const key = v.id + "|" + v.target;
    current.add(key);
    if (known.has(key)) continue;
    (BLOCKING.has(v.impact) ? blocking : warnings).push(key);
  }
  const fixed = baseline.filter((key) => !current.has(key));
  return { pass: blocking.length === 0 && budgetPass === true, blocking, warnings, fixed };
}`,
            tests: [
              {
                name: "new serious violations block",
                check: "JSON.stringify(ciGate([{id:'label',impact:'critical',target:'#email'}], [], true)) === JSON.stringify({pass:false,blocking:['label|#email'],warnings:[],fixed:[]})",
              },
              {
                name: "baselined issues do not block",
                check: "ciGate([{id:'color-contrast',impact:'serious',target:'.btn'}], ['color-contrast|.btn'], true).pass === true",
              },
              {
                name: "minor and moderate issues warn",
                check: "JSON.stringify(ciGate([{id:'region',impact:'moderate',target:'.promo'}], [], true).warnings) === JSON.stringify(['region|.promo'])",
              },
              {
                name: "reports fixed baseline items",
                check: "JSON.stringify(ciGate([], ['a|#x','b|#y'], true).fixed) === JSON.stringify(['a|#x','b|#y'])",
              },
              {
                name: "a failed budget fails the gate",
                check: "ciGate([], [], false).pass === false",
              },
              {
                name: "same rule on a new target is new",
                check: "JSON.stringify(ciGate([{id:'color-contrast',impact:'serious',target:'.btn'},{id:'color-contrast',impact:'serious',target:'.link'}], ['color-contrast|.btn'], true).blocking) === JSON.stringify(['color-contrast|.link'])",
              },
            ],
            hints: [
              "Turn the baseline into a Set for lookups, and collect current keys in another Set.",
              "fixed is the baseline filtered to keys that are not current.",
            ],
          },
          takeaways: [
            "Scope audits by pages, states, standard, environment and method before testing.",
            "Findings need location, criterion or metric, user-impact severity, evidence and a concrete fix.",
            "Gate CI on new serious problems and budgets, baseline tracked issues, and never present automation as conformance.",
          ],
          resources: [
            {
              title: "WCAG-EM Overview",
              url: "https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/",
              note: "W3C methodology for conformance evaluation",
            },
            {
              title: "axe-core",
              url: "https://github.com/dequelabs/axe-core",
              note: "Open-source accessibility rules engine and impact levels",
            },
            {
              title: "Lighthouse CI",
              url: "https://github.com/GoogleChrome/lighthouse-ci",
              note: "Running Lighthouse with assertions in CI",
            },
          ],
          body: `An audit is useful once. A workflow is useful every week. This lesson combines what you have learned into a repeatable process: a structured audit of a page, a findings format people can act on, and CI checks that stop known classes of regression from coming back.

## 1. Scope the audit

Before testing anything, write down:

- **Pages and states**: for example the events listing, an event detail page, the booking form including its error state, and the confirmation page. Include complete processes, since conformance covers them.
- **Standard and level**: WCAG 2.2 Level AA; Core Web Vitals thresholds for performance.
- **Environment**: browsers, assistive technology and versions, device profiles, throttling settings.
- **Method**: which checks are automated, which manual, and whether people with disabilities take part.

The W3C's WCAG Evaluation Methodology (WCAG-EM) describes this scoping in detail. Version 2, published in July 2026, also covers apps and other digital products.

## 2. Collect evidence in layers

Run the layers in order of cost, cheapest first:

1. **Automated accessibility scan** of each page and state, for example with axe-core in a browser automation tool.
2. **Lab performance run**: Lighthouse or a DevTools trace on a throttled mobile profile, recording LCP, CLS, TBT and the LCP element and sub-parts.
3. **Field data**: p75 LCP, INP and CLS from CrUX or your RUM, by device type.
4. **Manual keyboard pass**, with your test scripts.
5. **Screen reader pass** on one desktop and one mobile combination.
6. **Zoom, reflow, text spacing, reduced motion and forced colours** checks.

## 3. Record findings that can be fixed

Each finding needs enough information that someone who was not there can reproduce and fix it:

| Field | Example |
|---|---|
| ID | A11Y-07 |
| Location | /book, email field, error state |
| Issue | Error text is not associated with the field; screen reader announces only "Email address, invalid entry" |
| Criterion | 3.3.1 Error Identification (A); 1.3.1 Info and Relationships (A) |
| Severity | High: blocks completing the booking for screen reader users |
| Evidence | NVDA with Firefox transcript; screenshot; axe rule result if any |
| Fix | Add \`aria-describedby="email-error"\`; render the error in a persistent element |

For performance findings, swap the criterion for the metric and its evidence: "LCP 3.9 s (lab, Moto-class profile); resource load delay 1.4 s; hero discovered via CSS".

Rate severity by user impact, not by WCAG level. A Level AA contrast failure on the "Book" button can matter more than a Level A failure on an image in the footer. A simple scale works: **Critical** (blocks a core task), **High** (major difficulty), **Medium** (workaround exists), **Low** (minor friction).

## 4. Automate what can be automated

In CI, run checks on every pull request against a preview build:

\`\`\`javascript
// Playwright test using @axe-core/playwright (conceptual)
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("events page has no serious accessibility violations", async ({ page }) => {
  await page.goto("/events.html");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  expect(blocking).toEqual([]);
});
\`\`\`

axe-core has no rule for a \`div\` with a click handler, so add keyboard tests for core tasks too: tab to an event card, press Enter and check the result.

For performance, Lighthouse CI can run several times per URL (to reduce noise) and assert thresholds and resource sizes. It uses the best run unless you ask for the median. This \`lighthouserc.json\` tests a static site in \`public\`; script size is in bytes:

\`\`\`json
{
  "ci": {
    "collect": {
      "staticDistDir": "./public",
      "url": ["http://localhost/events.html"],
      "numberOfRuns": 3
    },
    "assert": {
      "assertions": {
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500, "aggregationMethod": "median" }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1, "aggregationMethod": "median" }],
        "total-blocking-time": ["error", { "maxNumericValue": 200, "aggregationMethod": "median" }],
        "resource-summary:script:size": ["error", { "maxNumericValue": 170000, "aggregationMethod": "median" }]
      }
    }
  }
}
\`\`\`

One GitHub Actions job can run both tools, with \`@playwright/test\`, \`@axe-core/playwright\` and \`@lhci/cli\` as dev dependencies and a \`webServer\` and \`baseURL\` in your Playwright config:

\`\`\`yaml
name: quality
on: pull_request
jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with:
          node-version: 22
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test
      - run: npx lhci autorun
        if: success() || failure()
\`\`\`

The last line runs the budget check even when an accessibility test fails, so one run reports both. Run browsers headless in CI, and keep the device profile fixed so results are comparable over time.

Decide the policy carefully:

- **Block on new serious and critical accessibility violations**, and on budget overruns for key pages.
- **Warn on minor and moderate violations** at first, then tighten.
- **Baseline known issues** that are already tracked, so the gate catches *new* problems without blocking all work. Each baselined item needs an owner and a ticket, and the gate should report when a baselined issue is fixed so it can be removed.

In the exercise you will write this gate logic: compare current violations with a baseline, decide what blocks the build, and report fixed items.

## 5. Report and retest

The final report has: an executive summary with the conformance status (for example "does not conform; 4 critical issues"), scope and method, the findings table, before-and-after metrics, and a remediation plan ordered by severity and effort. After fixes land, retest each finding with its original steps and record the result. Then move the checks that caught real problems into CI and the manual scripts into the release checklist.

:::warning
Never present an automated score, a Lighthouse number or a green CI run as proof of WCAG conformance. State what was tested and how, and what was not.
:::

This workflow is the shape of the capstone project: you will audit a seeded page, fix it, measure the difference and leave behind the CI plan that keeps it fixed.
`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This hero is the LCP element. Click the line that delays it most.",
            language: "html",
            code: `<picture>
  <source type="image/avif" srcset="hero-800.avif 800w, hero-1600.avif 1600w" sizes="100vw">
  <img src="hero-800.jpg" srcset="hero-800.jpg 800w, hero-1600.jpg 1600w" sizes="100vw"
       loading="lazy"
       width="1600" height="900" alt="Volunteers setting up market stalls">
</picture>`,
            answerLine: 4,
            fix: "       fetchpriority=\"high\"",
            explain: "Lazy-loading the LCP image makes the browser wait for layout before fetching it. Remove it and add fetchpriority=\"high\".",
          },
          {
            type: "single",
            prompt: "Fonts load from your own origin. Why does `<link rel=\"preload\" as=\"font\">` still need `crossorigin`?",
            options: [
              "Font files are fetched in CORS mode",
              "Without it the font is fetched as an image",
              "It marks the font as safe to cache publicly",
              "It allows the font to be used on other sites",
            ],
            answer: 0,
            feedback: [
              "Correct. Fonts are requested in CORS mode, and a preload without crossorigin does not match that request, so the font is downloaded twice.",
              "The as attribute sets the destination; crossorigin sets the request mode.",
              "Caching rules come from Cache-Control, not crossorigin.",
              "Whether other sites may use the font depends on the server's CORS headers, not on this attribute.",
            ],
            explain: "A preload must match the real request, including CORS mode, or the browser cannot reuse it.",
          },
          {
            type: "multi",
            prompt: "Which changes are likely to improve INP for a slow \"Add to calendar\" button?",
            options: [
              "Updating the button state first, then yielding before heavy work",
              "Loading a third-party analytics library synchronously on click",
              "Splitting a 250 ms loop into chunks that yield every 50 ms",
              "Avoiding layout reads after style writes in the handler",
              "Adding loading=\"lazy\" to images on the page",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Correct. The next paint shows feedback sooner.",
              "Synchronous work on click adds processing time.",
              "Correct. Chunking with yields keeps each task short.",
              "Correct. Forced synchronous layout inflates processing and presentation time.",
              "Lazy-loading affects loading, not the latency of this interaction.",
            ],
            explain: "INP improves when the input-to-paint path is short: feedback first, short tasks and no forced layout.",
          },
          {
            type: "scenario",
            prompt: "What is the best fix for the layout shift?",
            scenario: "An events listing shows a sponsored slot at the top. The slot is empty on first paint and an ad script fills it with a 250px-tall banner about 1.2 s later, pushing the listing down.",
            options: [
              "Reserve the slot's space with min-height in CSS",
              "Load the ad script with async instead of defer",
              "Hide the listing until the banner has arrived",
              "Animate the banner in with a 300 ms slide-down",
            ],
            answer: 0,
            feedback: [
              "Correct. A min-height of 250px keeps the space from first paint, so nothing moves when the banner arrives.",
              "Changing script timing changes when the shift happens, not whether it happens.",
              "This trades the shift for a slower LCP and a worse experience.",
              "An animated height change still moves the content below it.",
            ],
            explain: "Reserve space for late content. Timing tweaks and animations do not remove the shift.",
          },
          {
            type: "single",
            prompt: "After a deploy, some users see the new HTML but old, cached JavaScript and the page breaks. The bundle is served from `/app.js` with `max-age=31536000`. What is the root cause?",
            options: [
              "A one-year max-age on an unversioned URL",
              "The HTML should also have a one-year max-age",
              "The bundle needs no-store so it is never cached",
              "The CDN is not compressing the new bundle",
            ],
            answer: 0,
            feedback: [
              "Correct. The URL does not change when the content does, so long caching serves stale code. Add a content hash to the file name.",
              "Long-caching HTML would make the mismatch worse.",
              "no-store would fix staleness by throwing away all caching benefits.",
              "Compression does not affect which version a cache returns.",
            ],
            explain: "Long-lived caching is safe only for URLs whose content never changes: hash asset file names.",
          },
          {
            type: "order",
            prompt: "Order the steps of a combined audit, from first to last.",
            items: [
              "Define scope: pages, states, standard and environment",
              "Run automated accessibility and lab performance checks",
              "Collect field data and run manual keyboard and screen reader tests",
              "Record findings with criterion, severity, evidence and fix",
              "Remediate, retest and add regression checks to CI",
            ],
            explain: "Scope first, cheap automated evidence next, then field and manual evidence, then findings, then fixes, retests and CI.",
          },
          {
            type: "code",
            prompt: "Complete the CSS so off-screen event cards skip rendering work but keep an estimated size: `.event-card { content-visibility: ____; contain-intrinsic-size: auto 320px; }`",
            language: "text",
            code: `.event-card {
  content-visibility: ____;
  contain-intrinsic-size: auto 320px;
}`,
            accept: ["auto"],
            explain: "content-visibility: auto skips rendering off-screen content while keeping it in the accessibility tree; hidden would remove it from users.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Audit and remediate a community events listing",
    brief: `The Larkfield Green Residents' Association (a fictional neighbourhood group) runs a small website where volunteers publish local events: repair cafés, litter picks, market days. Residents complain that the events page is slow on their phones and hard to use with a keyboard, and a member who uses a screen reader cannot book places. You have been asked to audit the page against **WCAG 2.2 Level AA** and **Core Web Vitals**, fix it, and leave behind checks that stop the problems returning.

Recreate the page below as \`events.html\` in a new repository (add your own placeholder images of realistic sizes, for example a 2400×1350 JPEG hero of about 900 KB, and a web font file). It contains seeded defects. Some are obvious, some are not; part of the task is finding them all.

Also write the missing supporting files, so that the defects are real and can be measured:

- \`styles.css\`: about 140 KB with padding rules, an \`@font-face\` for your font, \`.modal\` hidden until opened, and \`.sticky-bottom { position: fixed; bottom: 0; }\` tall enough to cover a focused link completely.
- \`carousel-lib.js\`: about 210 KB with padding, rotating three slides every 4 seconds with no pause control.
- \`tracking.js\`: a small script.
- Page scripts for \`filter()\`, \`openEvent()\`, \`share()\`, \`save()\`, \`submitBooking()\`, \`ok()\` and Load more. Leave the click handlers mouse-only, as in the markup.

Pad with varied content, such as random strings in comments. Repeated text compresses to almost nothing, so it would not slow the page.

\`\`\`html
<!doctype html>
<html>
<head>
  <title>Events</title>
  <link rel="stylesheet" href="styles.css">          <!-- 140 KB, includes print and unused rules -->
  <script src="carousel-lib.js"></script>             <!-- 210 KB, synchronous -->
  <script src="tracking.js"></script>
  <style>
    html { font-size: 13px; }
    * { outline: none; }
    .hero { height: 60vh; background-image: url(hero.jpg); }
    .card-title { height: 40px; overflow: hidden; color: #9a9a9a; }
    .tag { color: #fff; background: #f28c28; }
    .icon-btn { display: inline-block; width: 16px; height: 16px; margin: 1px; }
  </style>
</head>
<body>
  <div class="header">
    <div class="nav"><a href="/">Home</a> <a href="/events">Events</a> <a href="/help">Help</a></div>
  </div>
  <div class="hero"><div class="slides auto-rotate"></div></div>
  <div class="title">What's on</div>
  <input placeholder="Search events" oninput="filter(this.value)">
  <div id="count" style="display:none"></div>
  <div class="grid">
    <div class="card" onclick="openEvent(1)">
      <img src="repair-cafe.jpg" loading="lazy">
      <div class="card-title">Repair café at the community hall</div>
      <span class="tag">Free</span>
      <span class="icon-btn" onclick="share(1)">⤴</span><span class="icon-btn" onclick="save(1)">★</span>
    </div>
    <!-- 40 more cards; a "Load more" button appends 40 more without announcing anything -->
  </div>
  <div class="modal" id="book">
    <div class="modal-title">Book a place</div>
    <input placeholder="Name"> <input placeholder="Email"> <input placeholder="Confirm email">
    <div class="btn" onclick="submitBooking()">Book</div>
  </div>
  <div class="cookie-banner sticky-bottom">We use cookies. <span onclick="ok()">OK</span></div>
  <div class="footer"><a href="/contact">Contact</a></div>
</body>
</html>
\`\`\`

The booking flow has a second page (\`booking-confirm.html\`) that asks for the email address again and moves "Help" from the header to the footer. Build that page too.

Deliver a public repository containing: the original page tagged \`before\`, your fixed page, an audit report, test scripts, metrics, a performance budget and a CI configuration. This is a portfolio piece: write the report for a non-specialist committee as well as for developers.`,
    requirements: [
      "An audit report listing every finding with location, WCAG 2.2 success criterion (or metric), severity by user impact, evidence and the fix applied",
      "Findings cover at least these criteria where applicable: 1.1.1, 1.3.1, 1.3.5, 1.4.3, 1.4.4, 1.4.11, 1.4.12, 2.1.1, 2.2.2, 2.4.1, 2.4.7, 2.4.11, 2.5.8, 3.1.1 (Language of Page), 3.2.6, 3.3.7, 4.1.2 and 4.1.3",
      "Keyboard and screen reader test scripts with numbered steps and observable expected results, run before and after the fixes on at least one desktop and one mobile screen reader",
      "Before and after lab metrics (LCP with its four sub-parts, CLS and TBT) from at least three runs each on a fixed throttled mobile profile, reported as medians",
      "A field-measurement plan using the web-vitals library with attribution, stating segments, p75 reporting and how results will be compared by release",
      "A written performance budget with milestone, quantity and rule-based limits derived from your measurements",
      "Fixed HTML, CSS and JavaScript that pass the keyboard and screen reader scripts and meet the budget",
      "A CI configuration (for example GitHub Actions) that runs axe-core checks, at least one keyboard test and Lighthouse CI assertions headlessly on every pull request, with a documented baseline policy",
    ],
    milestones: [
      {
        id: "baseline-audit",
        title: "Baseline audit and measurements",
        description: "Recreate the seeded pages, scope the audit, and collect automated, lab and manual evidence before changing anything.",
        checks: [
          "The original pages are committed and tagged before",
          "The scope lists pages, states, standard, browsers, assistive technology and device profile",
          "Three lab runs are recorded with median LCP, CLS and TBT and the LCP element identified",
          "At least 15 findings are recorded with criterion, severity and evidence",
        ],
      },
      {
        id: "test-scripts",
        title: "Keyboard and screen reader test scripts",
        description: "Write repeatable scripts for browsing events, filtering, opening an event and completing a booking.",
        checks: [
          "Each script has numbered steps and observable expected results (focus, name, role, state, announcement)",
          "Scripts have been run on the original pages with pass or fail recorded per step",
        ],
      },
      {
        id: "accessibility-remediation",
        title: "Accessibility remediation",
        description: "Fix structure, focus, forms, live regions, contrast, target size, motion and consistent help.",
        checks: [
          "The html element has a lang attribute, and the head has a viewport meta tag so phones lay the page out at their own width",
          "The page has named landmarks, a skip link and one h1, and cards use real links or buttons",
          "Booking uses a native dialog with focus moved in and returned, labelled fields, described errors and no redundant email entry across steps",
          "Filtering and Load more announce results through a status region",
          "Colour pairs, focus indicators and icon buttons meet 1.4.3, 1.4.11, 2.4.7 and 2.5.8, and the carousel can be paused and honours reduced motion",
        ],
      },
      {
        id: "performance-remediation",
        title: "Performance remediation and budget",
        description: "Fix LCP discovery and priority, JavaScript cost, layout shifts and caching, then set the budget.",
        checks: [
          "The hero is a responsive image in HTML with dimensions and high fetch priority, not lazy-loaded",
          "No synchronous scripts block parsing, and the carousel library is loaded only when needed or replaced",
          "Lab CLS is at or below 0.1 and median lab LCP improves measurably on the same profile",
          "The budget document lists limits with the measurement that justifies each",
        ],
      },
      {
        id: "ci-and-report",
        title: "CI checks and final report",
        description: "Automate the checks, rerun every script and finding, and write the report.",
        checks: [
          "CI runs headless axe-core, a keyboard test and Lighthouse CI on pull requests and fails on new serious or critical violations, a card that cannot be opened by keyboard, or budget overruns",
          "Every finding is retested and marked fixed, partially fixed or deferred with a reason",
          "The report states conformance status honestly, including what automated testing cannot show",
        ],
      },
    ],
    testCases: [
      {
        name: "Keyboard-only booking",
        steps: "With no mouse, load the events page, use the skip link, find the repair café, open booking, fill the form with an invalid email, submit, fix the error and submit again.",
        expected: "Every control is reachable in a logical order with a visible, unobscured focus indicator; focus enters the dialog, the error is announced and linked to the field, and focus returns to the trigger after booking.",
      },
      {
        name: "Screen reader filtering",
        steps: "With NVDA and Firefox (or VoiceOver and Safari), type \"repair\" into the search field, then activate Load more.",
        expected: "The field is announced with its label; the number of matching events is announced without focus moving; Load more announces how many events were added.",
      },
      {
        name: "Reflow and text spacing",
        steps: "Set the window to 1280px wide and zoom to 400%, then apply the 1.4.12 text-spacing stylesheet.",
        expected: "Content is in one column with no horizontal page scrolling; no card titles or buttons are clipped; the cookie banner does not hide focused content.",
      },
      {
        name: "Lab performance on a throttled mobile profile",
        steps: "Run Lighthouse three times on the before and after pages with the same mobile throttling profile and record medians.",
        expected: "After-page median LCP meets your budget, CLS is at or below 0.1, TBT is lower than before, and the LCP image request starts with the HTML rather than after CSS.",
      },
      {
        name: "CI regression guard",
        steps: "On a branch, reintroduce a clickable div card and an input with no label and no placeholder, and add a script that is still about 200 KB after compression; open a pull request.",
        expected: "The CI run fails. axe-core reports the unlabelled input as a critical violation, and Lighthouse CI reports the script budget overrun by name. axe-core does not report the clickable div; your keyboard test, which tabs to the card and presses Enter, catches it.",
      },
    ],
    rubric: [
      {
        criterion: "Audit accuracy and evidence",
        levels: {
          excellent: "Findings are complete, mapped to the correct WCAG 2.2 criteria or metrics, rated by user impact, and each has reproducible evidence.",
          proficient: "Most seeded defects are found and correctly mapped, with evidence for the significant ones.",
          developing: "Findings rely mainly on an automated tool, with missing criteria mappings or unsupported claims.",
        },
      },
      {
        criterion: "Quality of accessibility fixes",
        levels: {
          excellent: "Fixes use native elements first, manage focus and announcements correctly, and pass every test script on desktop and mobile screen readers.",
          proficient: "Fixes resolve the main barriers and pass the keyboard scripts, with minor screen reader issues remaining.",
          developing: "Fixes add ARIA without behaviour, or leave core tasks blocked for keyboard or screen reader users.",
        },
      },
      {
        criterion: "Performance diagnosis and results",
        levels: {
          excellent: "Each change is tied to a measured cause (LCP sub-part, long task, shift source) and before and after medians show the effect.",
          proficient: "Key causes are fixed and metrics improve, with some changes not individually measured.",
          developing: "Generic optimisations are applied without diagnosis, or results are reported from single noisy runs.",
        },
      },
      {
        criterion: "Measurement plan, budget and CI",
        levels: {
          excellent: "The field plan, derived budget and CI gate form a coherent system with a clear baseline and escalation policy.",
          proficient: "A budget and CI checks exist and run, but the field plan or baseline policy is thin.",
          developing: "Budgets are arbitrary or CI is missing or not enforced.",
        },
      },
      {
        criterion: "Communication",
        levels: {
          excellent: "The report is clear for both the committee and developers, states conformance honestly, and prioritises remaining work.",
          proficient: "The report is clear for developers and mostly accurate about conformance.",
          developing: "The report overclaims conformance or is hard to act on.",
        },
      },
    ],
    estimatedMinutes: 900,
    stretch: [
      "Run a usability session with a screen reader or switch user from a disability-led organisation, paid for their time, and report what the audit missed",
      "Add field data collection to a deployed version and compare one week of p75 LCP and INP by device type before and after",
      "Add content-visibility to the card grid and measure rendering time with and without it on a low-end device profile",
      "Add a service worker that serves an offline events page and document its caching strategy",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        prompt: "Which criterion does this most directly fail?",
        scenario: "A toolbar button shows the visible text \"Share\". Its markup is `<button aria-label=\"Send to a friend\">Share</button>`. A voice control user says \"click Share\" and nothing happens.",
        options: [
          "2.4.7 Focus Visible",
          "1.4.3 Contrast (Minimum) for the label",
          "2.5.3 Label in Name",
          "4.1.3 Status Messages after sharing completes",
        ],
        answer: 2,
        feedback: [
          "The focus indicator is unrelated to which words voice control matches.",
          "Contrast concerns how the label looks, not what name is exposed.",
          "Correct. The accessible name must contain the visible label text; aria-label replaced it entirely.",
          "Status messages concern announcements after an action, not activating the button.",
        ],
        explain: "aria-label overrides visible text in the name computation. Keep the visible words in the accessible name, or drop the aria-label.",
      },
      {
        type: "single",
        prompt: "A client asks you to audit their site \"against WCAG 3, the newest version\" in December 2026. What is the accurate advice?",
        options: [
          "WCAG 3 replaced WCAG 2.2 in 2026, so audit against it",
          "Use WCAG 3 for AAA and WCAG 2.2 for Level A and AA",
          "Use WCAG 2.2; WCAG 3 is still a Working Draft",
          "Audit against WCAG 2.1, since 2.2 is not yet final",
        ],
        answer: 2,
        feedback: [
          "WCAG 3 is a Working Draft and W3C says it will not supersede WCAG 2.",
          "WCAG 3 is not a standard yet, so it is not a conformance target at any level.",
          "Correct. WCAG 2.2 is the current Recommendation; WCAG 3 drafts are still changing.",
          "WCAG 2.2 has been a W3C Recommendation since October 2023.",
        ],
        explain: "WCAG 2.2 is the current W3C Recommendation. WCAG 3 remains a Working Draft and is not a conformance target.",
      },
      {
        type: "single",
        prompt: "In React, an empty `role=\"status\"` region is mounted from the first render. The first save sets its text to `Saved`, which is announced. A second save sets the same text, and nothing is heard. What is the best fix?",
        options: [
          "Render a new status region with its text for each save",
          "Make each message specific, such as Saved at 14:02",
          "Change the region to role=\"alert\" for save messages",
          "Move focus to the status region after every save",
        ],
        answer: 1,
        feedback: [
          "A region inserted together with its text is often not announced at all.",
          "Correct. The text now changes on every save, so the region has something to announce.",
          "The text would still not change, and a successful save is not urgent.",
          "Moving focus for a non-actionable message disrupts the user; 4.1.3 asks for announcement without focus.",
        ],
        explain: "Live regions announce changes. Setting identical text changes nothing, so make each message specific or clear the region first.",
      },
      {
        type: "scenario",
        prompt: "What should happen to focus when the dialog closes?",
        scenario: "A \"Report a problem\" button opens a modal dialog. The user submits the report, the dialog closes, and the button is still on the page.",
        options: [
          "Focus moves to the top of the document",
          "Focus stays on the dialog's last button",
          "Focus returns to the Report a problem button",
          "Focus moves to the page's main heading",
        ],
        answer: 2,
        feedback: [
          "The user loses their place and must navigate back through the page.",
          "The dialog is closed; its buttons are no longer available to focus.",
          "Correct. Return focus to the trigger so the user continues where they were; announce the outcome in a status region.",
          "Moving to the h1 suits route changes, not closing a dialog launched from within the page.",
        ],
        explain: "Closing a dialog should return focus to the control that opened it, if it still exists.",
      },
      {
        type: "multi",
        prompt: "Which login designs are consistent with 3.3.8 Accessible Authentication (Minimum)?",
        options: [
          "A password field with autocomplete=\"current-password\" that allows paste",
          "A one-time code field that blocks paste to stop bots",
          "A passkey sign-in option alongside the password",
          "An email magic link as an alternative to the password",
          "A puzzle CAPTCHA as the only way to continue",
        ],
        answers: [0, 2, 3],
        feedback: [
          "Correct. Password managers and paste provide the mechanism that removes the memory test.",
          "Blocking paste forces users to transcribe the code, which is a cognitive function test without help.",
          "Correct. A passkey is an alternative method that needs no memory or transcription.",
          "Correct. A link sent by email avoids remembering a password.",
          "A puzzle with no alternative fails the criterion.",
        ],
        explain: "Users must not face a cognitive function test without an alternative or a mechanism to help, such as a password manager.",
      },
      {
        type: "single",
        prompt: "A 24px bold heading uses `#8a8a8a` on white, a ratio of about 3.45:1. What is the result under 1.4.3 Contrast (Minimum)?",
        options: [
          "Fail: all text needs at least 4.5:1",
          "Fail: headings need 7:1 at Level AA",
          "Pass: it is large text, which needs 3:1",
          "Pass: headings are exempt from contrast",
        ],
        answer: 2,
        feedback: [
          "Large text (18pt, or 14pt bold) has a lower requirement of 3:1.",
          "7:1 is the AAA enhanced requirement for normal text, not AA for headings.",
          "Correct. 24px bold is well above the 14pt bold threshold, so 3:1 applies and 3.45:1 passes.",
          "Headings are text and are covered by 1.4.3.",
        ],
        explain: "Large text needs 3:1 at AA. 24px bold qualifies as large, so 3.45:1 passes.",
      },
      {
        type: "scenario",
        prompt: "Does the pagination meet 2.5.8 Target Size (Minimum)?",
        scenario: "Pagination links are 18×18 CSS pixels. Their centres are 30 CSS pixels apart in a single row, and nothing else is nearby.",
        options: [
          "No, every target must be 24×24",
          "No, pagination must be 44×44 at AA",
          "Yes, under the Spacing exception",
          "Yes, under the Inline exception",
        ],
        answer: 2,
        feedback: [
          "Undersized targets can pass through the Spacing exception.",
          "44×44 is the AAA criterion 2.5.5, not AA.",
          "Correct. 24px circles centred 30px apart do not intersect each other, and with nothing else nearby the links pass.",
          "Pagination links are not inside a sentence, so the Inline exception does not apply.",
        ],
        explain: "Each undersized target's 24px circle (radius 12) must not intersect other targets or circles. Centres 30px apart leave a gap.",
      },
      {
        type: "single",
        prompt: "Using nearest rank, what is the p75 of these INP samples in ms: 80, 120, 150, 180, 210, 260, 300, 900?",
        options: ["260 ms", "210 ms", "300 ms", "275 ms"],
        answer: 0,
        feedback: [
          "Correct. n = 8, ceil(0.75 × 8) = 6, and the 6th sorted value is 260 ms: needs improvement.",
          "That is the 5th value; p75 at nearest rank is the 6th.",
          "That is the 7th value.",
          "Nearest rank returns an observed value, not an interpolated one.",
        ],
        explain: "Sort ascending and take position ceil(0.75 × n). Here that is the 6th of 8 values, 260 ms.",
      },
      {
        type: "single",
        prompt: "A dashboard still reports First Input Delay as the responsiveness Core Web Vital. What changed?",
        options: [
          "FID was renamed to INP with the same definition",
          "INP replaced FID on 12 March 2024",
          "FID moved to the lab, INP to the field",
          "Both remain Core Web Vitals with equal weight",
        ],
        answer: 1,
        feedback: [
          "INP is a different metric: all interactions, including processing and presentation time.",
          "Correct. INP covers every interaction and the full latency to the next paint; FID measured only the first input's delay.",
          "Both are field metrics; neither moved to the lab.",
          "FID is no longer a Core Web Vital.",
        ],
        explain: "INP became the responsiveness Core Web Vital on 12 March 2024, replacing FID.",
      },
      {
        type: "scenario",
        prompt: "What is the most targeted fix for this CLS?",
        scenario: "Field CLS is 0.18. Traces show the largest shift happens when the brand font replaces the fallback about 800 ms after load, reflowing every paragraph. Images all have width and height.",
        options: [
          "Add width and height to all images again",
          "Match fallback font metrics with overrides",
          "Lazy-load the font after the first scroll",
          "Move all CSS into a single blocking stylesheet",
        ],
        answer: 1,
        feedback: [
          "Images already have dimensions; they are not the cause here.",
          "Correct. Matching fallback metrics makes the swap change letter shapes without moving lines. font-display: optional is another option.",
          "The swap would still shift content, just later.",
          "Stylesheet structure does not change how much the font swap moves text.",
        ],
        explain: "Font swaps shift layout when fallback and web font metrics differ. Metric overrides on the fallback remove most of the shift.",
      },
      {
        type: "single",
        prompt: "How should production code use `scheduler.yield()` as of December 2026?",
        options: [
          "Call it directly; it is Baseline Widely available",
          "Avoid it entirely; it has been deprecated",
          "Feature-detect it with a setTimeout fallback",
          "Use it inside Web Workers instead",
        ],
        answer: 2,
        feedback: [
          "MDN marks it Limited availability, not Baseline.",
          "It is not deprecated; it is simply not supported everywhere yet.",
          "Correct. Use it where available for better prioritisation and fall back to setTimeout elsewhere.",
          "It is available on the main thread where supported; yielding there is its main purpose.",
        ],
        explain: "With limited availability, feature-detect scheduler.yield() and fall back to a setTimeout-based yield.",
      },
      {
        type: "fill",
        prompt: "For a content-hashed bundle such as `app.3f9a1c.js`, a good policy is `Cache-Control: public, max-age=31536000, ____`, so browsers do not revalidate it even on reload.",
        accept: ["immutable"],
        explain: "immutable tells caches the response will not change while fresh, which is true for content-hashed URLs.",
      },
      {
        type: "short",
        prompt: "You have two days to audit a community site's booking flow for WCAG 2.2 AA and Core Web Vitals. Outline your plan and what your report will contain.",
        modelAnswer: "Scope the pages and states of the whole booking process, the standard, browsers, assistive technology and device profiles. Run automated accessibility checks and a throttled lab trace, pull field p75 data, then do keyboard, screen reader, zoom and reflow, text spacing and reduced-motion checks with written scripts. Record each finding with location, criterion or metric, user-impact severity, evidence and fix. The report states scope and method, conformance status, findings, before-and-after metrics and a prioritised remediation and CI plan, and says that automated results alone do not prove conformance.",
        keyPoints: [
          "Scopes complete processes, states, standard and test environment",
          "Combines automated, lab, field and manual assistive technology testing",
          "Records findings with criterion or metric, severity, evidence and fix",
          "Reports scope, status and a prioritised remediation and CI plan without overclaiming",
        ],
      },
    ],
  },
};

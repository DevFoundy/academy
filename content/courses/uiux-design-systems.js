export default {
  id: "uiux-design-systems",
  version: 1,
  status: "published",
  title: "UI/UX and Design Systems",
  subtitle: "Turn good UX practice into tokens, components and shared rules",
  summary:
    "Plan, build and govern a design system: audits and principles, DTCG design tokens, themes, intrinsic layout, component APIs, cascade layers, accessible native patterns, versioning and adoption.",
  description: `Most teams reach a point where every new screen reinvents the same button, the same spacing and the same error message, and every fix has to be made five times. A design system is the shared answer: named design decisions (tokens), reusable components, layout rules, writing guidance and the process that keeps them alive.

This course builds on [UI/UX Design Fundamentals](#/course/uiux-fundamentals) and [HTML and CSS Foundations](#/course/html-css-foundations). You will audit an existing interface, write principles and decision records, and measure whether the system helps. Then you will write tokens in the Design Tokens Community Group format and turn them into CSS custom properties, build contrast-safe colour themes with \`oklch()\`, fluid type with \`clamp()\`, and layouts that respond to their container rather than the screen.

The second half is about components that last: clear APIs, cascade layers that end specificity wars, interaction states and motion that respect user settings, and accessible patterns built on native \`<button>\`, \`<details>\`, \`<dialog>\` and \`popover\`. You finish with governance: documentation, semantic versioning, contribution, testing and adoption.

You practise with runnable JavaScript exercises (token resolution, contrast maths, fluid type, semantic versioning) and graded HTML exercises, and the capstone is an original, portfolio-ready design system for a fictional public-library network.`,
  school: "creative",
  level: "intermediate",
  audience:
    "Designers and front-end developers who know UX basics and can write HTML, CSS and basic JavaScript, and now need to build or run a shared design system.",
  updated: "2026-12",
  tags: [
    "design systems",
    "design tokens",
    "dtcg",
    "css custom properties",
    "oklch",
    "theming",
    "container queries",
    "cascade layers",
    "components",
    "accessibility",
    "semver",
    "governance",
  ],
  skills: [
    "Audit an interface and decide what a design system should contain",
    "Write three-tier design tokens in the DTCG 2025.10 format and generate CSS custom properties",
    "Build contrast-checked colour themes, type scales and fluid type",
    "Compose responsive layouts from intrinsic layout primitives and container queries",
    "Design component APIs and CSS architecture with cascade layers",
    "Govern a system with documentation, semantic versioning, contribution and testing",
  ],
  objectives: [
    "Decide whether a team needs a design system, and scope one from an interface audit",
    "Write design principles and decision records that settle real disagreements",
    "Measure usability and system impact with task success, time on task, error rate and SUS",
    "Model primitive, semantic and component tokens in the DTCG format and transform them to CSS",
    "Build light, dark and forced-colours themes whose text pairs pass WCAG 2.2 contrast",
    "Create layout primitives and components that adapt to their container",
    "Build accessible components on native HTML elements with clear, versioned APIs",
  ],
  prerequisites: {
    courses: ["uiux-fundamentals", "html-css-foundations"],
    knowledge: [
      "Can write basic HTML and CSS, including flexbox and grid",
      "Can write basic JavaScript functions that use arrays, objects and loops; some examples use TypeScript and React, which you only need to read",
      "Familiarity with a design tool is helpful but not required",
    ],
  },
  resources: [
    {
      title: "Design Tokens Format Module 2025.10",
      url: "https://www.designtokens.org/TR/2025.10/format/",
      note: "The stable DTCG token file format (a Final Community Group Report)",
    },
    {
      title: "Web Content Accessibility Guidelines (WCAG) 2.2",
      url: "https://www.w3.org/TR/WCAG22/",
      note: "The current W3C Recommendation for accessibility requirements",
    },
    {
      title: "ARIA Authoring Practices Guide (APG)",
      url: "https://www.w3.org/WAI/ARIA/apg/",
      note: "Patterns and keyboard behaviour for accessible widgets",
    },
    {
      title: "Baseline (web.dev)",
      url: "https://web.dev/baseline",
      note: "How browser support for web features is summarised",
    },
    {
      title: "CSS cascade layers (MDN)",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer",
      note: "Reference for @layer, with support data",
    },
    {
      title: "Semantic Versioning 2.0.0",
      url: "https://semver.org/",
      note: "The versioning specification used by most component libraries",
    },
  ],
  glossary: [
    { term: "Design system", definition: "A shared, maintained set of design decisions, components, patterns, guidance and processes that teams use to build consistent products." },
    { term: "Design token", definition: "A named design decision, such as a colour or spacing value, stored once and referenced by design tools and code." },
    { term: "Primitive token", definition: "A token that names a raw value in the palette or scale, such as blue-600 or space-4, without saying what it is for." },
    { term: "Semantic token", definition: "A token named for its purpose, such as color-text-danger, that refers to a primitive token." },
    { term: "Component token", definition: "A token scoped to one component, such as button-primary-background, that usually refers to a semantic token." },
    { term: "Alias", definition: "A token whose value is a reference to another token, written {group.token} in the DTCG format." },
    { term: "DTCG", definition: "The W3C Design Tokens Community Group, which publishes the design token format; version 2025.10 is a stable Final Community Group Report, not a W3C Standard." },
    { term: "Interface inventory", definition: "A collected, categorised record of every instance of each UI element in a product, used to find duplication and inconsistency." },
    { term: "Design decision record", definition: "A short document that captures one design decision: its context, the options considered, the decision and its consequences." },
    { term: "SUS (System Usability Scale)", definition: "A ten-item questionnaire about perceived usability, scored from 0 to 100; the score is not a percentage." },
    { term: "Relative luminance", definition: "The WCAG measure of a colour's brightness, from 0 for black to 1 for white, used to compute contrast ratios." },
    { term: "Fluid type", definition: "Font sizes that grow smoothly between a minimum and maximum as the viewport changes, usually written with clamp()." },
    { term: "Intrinsic layout", definition: "Layout that adapts to the space and content available, using rules such as minmax() and flex-wrap instead of fixed breakpoints." },
    { term: "Layout primitive", definition: "A small, reusable layout component, such as a stack or cluster, that solves one layout problem and can be composed with others." },
    { term: "Container query", definition: "A CSS rule that applies styles based on the size of an ancestor container rather than the viewport." },
    { term: "Cascade layer", definition: "A named group of styles, declared with @layer, whose priority in the cascade is set by layer order rather than selector specificity." },
    { term: "Semantic versioning (semver)", definition: "A MAJOR.MINOR.PATCH version scheme where the number you increase tells consumers whether a release breaks, adds or fixes." },
    { term: "Codemod", definition: "A script that rewrites source code automatically, used to migrate consumers across a breaking change." },
    { term: "Visual regression testing", definition: "Automated comparison of screenshots against approved baselines to catch unintended visual changes." },
  ],
  modules: [
    {
      id: "ux-practice-to-system",
      title: "From UX practice to a system",
      summary: "Decide when a design system pays off, audit what exists, write principles and decision records, measure impact, and treat content as part of the system.",
      lessons: [
        {
          id: "when-you-need-a-system",
          title: "When a team needs a design system (and when it doesn't)",
          objectives: [
            "Describe what a design system contains beyond a component library",
            "Weigh the ongoing cost of a system against the problems it solves",
            "Choose a starting scope that matches a team's maturity",
          ],
          body: `A design system is not a file of pretty components. It is a **product whose users are other teams**: named design decisions (tokens), components with documented states, layout and content patterns, usage guidance, and the people and process that keep all of that correct over time. If any of those parts is missing, teams stop trusting it and quietly go back to copying code.

You already know the case for consistency from [UI/UX Design Fundamentals](#/course/uiux-fundamentals). This lesson is about the harder question: **is a system worth what it costs for this team, right now?**

## A running example

Throughout this course you will meet **Kestrel Valley Transit**, a fictional community transport co-operative. It has three digital products built by three small teams: a public journey planner, a ticket kiosk app in stations, and a staff rota tool. Last year an accessibility review found the same focus-visibility defect in all three. Each team fixed it separately, in different ways, over four months.

## What a system costs

The cost is not the first build. It is the **maintenance that never stops**:

- Someone has to own it: review contributions, fix bugs, answer questions and release new versions.
- Every component needs documentation, accessibility testing and examples, or nobody can use it confidently.
- Breaking changes have to be versioned and migrated, which means release notes, deprecation periods and support.
- Consumers pay too: they must upgrade, and they lose some freedom to do things their own way.

A system with no owner decays. Teams copy components out of it to make urgent changes, the copies drift, and you end up with more inconsistency than you started with plus a library nobody believes in.

## Signals that a system will pay off

- **Several products or teams build the same things.** Kestrel Valley has three teams building buttons, form fields and alerts.
- **The same defect appears in many places.** A focus-ring bug fixed once in a shared component is fixed everywhere.
- **Inconsistency is hurting users.** If "Cancel" means "discard changes" on one screen and "cancel ticket" on another, people make mistakes.
- **The interface is reasonably stable.** You can only standardise patterns that have settled.

## Signals to wait

- **One small product and one team.** A shared stylesheet and a short style guide may give most of the benefit.
- **Early discovery work.** If the product changes direction every few weeks, components built now will be thrown away.
- **No one can own it.** A part-time volunteer effort tends to produce a library that is out of date within a year.

:::warning Misconception: build the system first, then the product
A system extracted from real, repeated product needs fits those needs. A system designed in isolation, before the patterns exist, encodes guesses. Start from what teams have already built several times, which is why the next lesson is an audit.
:::

## Grow it in stages

You don't have to choose between "nothing" and "a full system". Match the scope to the team's maturity:

1. **Shared foundations.** A token file for colour, type and spacing, plus a short style guide. Cheap, and it removes the most common drift.
2. **Core components.** The handful of components every product uses: button, text field, alert, link, dialog. Each one accessible, documented and versioned.
3. **Patterns and guidance.** Combinations of components that solve whole tasks, such as "ask for a date" or "confirm a destructive action", with content guidance.
4. **Governance.** A contribution model, release process, support channel and adoption measures.

Kestrel Valley should start at stage 1 and 2 for the three components behind last year's defects, with one engineer and one designer owning them part of each week, rather than announcing a complete system that nobody has time to maintain.

## Making the case

Write the case in terms of problems the organisation already feels: repeated defects, duplicated effort, inconsistent behaviour that confuses users. Avoid promising percentage savings you cannot measure yet. Instead, say what you will measure (lesson 4 of this module) and when you will decide whether to continue.`,
          keyTerms: [
            { term: "Design system", definition: "Tokens, components, patterns, guidance and the people and process that maintain them, used by many teams." },
            { term: "Consumer", definition: "A team or product that uses the design system's tokens and components." },
            { term: "Maintenance cost", definition: "The ongoing work of owning, fixing, documenting, versioning and supporting a system after it is built." },
          ],
          exercise: {
            type: "classify",
            title: "Invest now or wait?",
            prompt: "Each statement describes a team's situation. Decide whether it is a signal to invest in a shared design system now, or a signal to wait and use something lighter.",
            categories: ["Signal to invest now", "Signal to wait"],
            items: [
              { text: "Four teams each maintain their own date picker, and all four failed the same keyboard test", category: "Signal to invest now" },
              { text: "A single team is still testing three very different product concepts with users", category: "Signal to wait" },
              { text: "Support tickets show users confusing two buttons that look identical but do different things in two apps", category: "Signal to invest now" },
              { text: "Nobody can be given time to review contributions or publish releases", category: "Signal to wait" },
              { text: "A new product will reuse the sign-in, form and alert patterns of two existing ones", category: "Signal to invest now" },
              { text: "There is one small marketing site that changes twice a year", category: "Signal to wait" },
            ],
            explain: "Systems pay off when the same patterns are rebuilt by several teams, when defects repeat, and when inconsistency causes user errors. They struggle when patterns have not settled, when there is only one small consumer, or when nobody can own the maintenance.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A two-person start-up is building its first app. Screens change weekly after user interviews. A new designer proposes spending the next six weeks building a complete component library before any more product work.",
              prompt: "What is the most sensible response?",
              options: [
                "Agree, as a full library now will be cheaper than retrofitting one later",
                "Start with a small token file and extract components as patterns repeat",
                "Adopt a large open-source component library unchanged and skip design decisions",
                "Postpone all shared styling until the product has several teams",
              ],
              answer: 1,
              feedback: [
                "A library built while the product changes weekly encodes guesses. Much of it would be rebuilt or thrown away.",
                "Right. Cheap shared foundations remove drift now, and components are extracted when real repetition appears.",
                "Borrowing components can help, but it does not remove the need to decide colours, type and content, and it adds its own upgrade costs.",
                "Waiting for several teams is too late for the cheapest step. A shared token file costs little and prevents drift today.",
              ],
              explain: "Match the scope to the maturity of the product: light foundations during discovery, components when patterns settle.",
            },
          ],
          takeaways: [
            "A design system is a product for other teams, including the people and process that maintain it.",
            "The main cost is ongoing ownership, not the first build.",
            "Invest when patterns repeat across teams and defects recur; wait during early discovery or when nobody can own it.",
            "Grow in stages: foundations, core components, patterns, then governance.",
          ],
        },
        {
          id: "interface-inventory-audit",
          title: "Interface inventory and audit",
          objectives: [
            "Run an interface inventory across screens and code",
            "Normalise and count values to expose near-duplicates",
            "Turn audit findings into consolidation proposals",
          ],
          body: `Before you design a system, find out what already exists. An **interface inventory** is a categorised collection of every instance of each UI element in a product: every button, every heading style, every colour, every alert. It turns a vague feeling ("our buttons are inconsistent") into evidence ("we have 14 button styles and 9 greys").

## Step 1: collect from the screens

Pick the key user journeys, not every screen. For Kestrel Valley Transit, that might be "plan a journey", "buy a ticket at a kiosk" and "swap a shift". Walk through each one and capture every element into categories:

- Buttons and links
- Form controls and their error messages
- Headings and body text
- Colours (backgrounds, text, borders)
- Icons
- Alerts, banners and empty states
- Spacing between common elements

Screenshots grouped on a board work well, because seeing 14 buttons side by side makes the problem obvious to non-designers.

## Step 2: collect from the code

Screens show what users see. Code shows what teams maintain. Search the stylesheets for raw values:

\`\`\`bash
# Every hex colour in the journey planner's CSS, counted
grep -rhoiE "#[0-9a-f]{3,6}\\b" src/styles | sort | uniq -c | sort -rn
\`\`\`

The raw count is misleading until you **normalise** values. \`#FFF\`, \`#fff\` and \`#ffffff\` are the same colour written three ways. Lower-case everything and expand three-digit hex to six digits before you count. Then look for **near-duplicates**: \`#1a5fb4\` and \`#1b5fb4\` are almost certainly the same intended blue, copied by hand.

## Step 3: record attributes, not just pictures

For each element, record what matters for consolidation:

| Instance | Where | Size | Colours | States present | Issues |
|---|---|---|---|---|---|
| Primary button A | Planner: search | 44px high | white on #1a5fb4 | hover, focus | none found |
| Primary button B | Kiosk: pay | 56px high | white on #1b5fb4 | hover only | no visible focus |
| Primary button C | Rota: save | 32px high | white on #3584e4 | none | contrast below 4.5:1 |

The "states present" and "issues" columns matter most. An audit is the cheapest accessibility review you will ever do, because each defect you find in an inventory is a defect the shared component must not have.

:::tip Count usage, not just variety
Record how often each variant appears. A style used 200 times is a candidate for the standard; a style used once may be a mistake. Usage counts also help you plan migration later.
:::

## Step 4: propose consolidation

Group the variants and propose a target for each group:

- **Merge** near-duplicates into one token (the two blues become \`blue-600\`).
- **Keep** genuine differences that carry meaning (a destructive button really is different from a primary button).
- **Fix** variants with defects as part of the merge, not later.
- **Question** one-offs: ask the team that made them why. Sometimes a one-off reveals a real need the system should cover.

:::warning Misconception: the audit is just for designers
Engineers find the most valuable evidence in an audit: how many copies of each component exist in code, how they differ, and what it costs to change them. Run it as a joint exercise, and share the results with product managers as a list of concrete problems.
:::

## What you end up with

A good audit produces three things: a picture of the current state that anyone can understand, a list of consolidation proposals with usage counts, and a defect list that becomes the acceptance criteria for the first components. Keep the raw data. Running the same audit a year later is one of the clearest ways to show whether the system is working.`,
          keyTerms: [
            { term: "Interface inventory", definition: "A categorised collection of every instance of each UI element across key journeys." },
            { term: "Normalisation", definition: "Rewriting equivalent values in one canonical form, such as lower-case six-digit hex, so they can be counted." },
            { term: "Near-duplicate", definition: "Two values that differ slightly by accident, such as two hand-copied blues one step apart." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Count colours in an audit",
            prompt: `You have pulled every hex colour out of the journey planner's CSS. Write \`auditColours(values)\` that returns an array of \`{ hex, count }\` objects:

- Normalise each value: trim it, lower-case it, and expand three-digit hex (\`#fa0\`) to six digits (\`#ffaa00\`).
- Count each normalised colour.
- Sort by \`count\` (highest first); break ties by \`hex\` in alphabetical order.

Assume every value is a valid three- or six-digit hex string with a leading \`#\`.`,
            starter: `function auditColours(values) {
  const counts = {};
  for (const v of values) {
    counts[v] = (counts[v] || 0) + 1;
  }
  return Object.keys(counts).map((hex) => ({ hex, count: counts[hex] }));
}`,
            solution: `function normalise(value) {
  const v = value.trim().toLowerCase();
  if (v.length === 4) {
    return "#" + v[1] + v[1] + v[2] + v[2] + v[3] + v[3];
  }
  return v;
}

function auditColours(values) {
  const counts = {};
  for (const v of values) {
    const hex = normalise(v);
    counts[hex] = (counts[hex] || 0) + 1;
  }
  return Object.keys(counts)
    .map((hex) => ({ hex, count: counts[hex] }))
    .sort((a, b) => b.count - a.count || (a.hex < b.hex ? -1 : a.hex > b.hex ? 1 : 0));
}`,
            tests: [
              { name: "merges #FFF, #fff and #ffffff", check: `auditColours(["#FFF", "#fff", "#ffffff"]).length === 1 && auditColours(["#FFF", "#fff", "#ffffff"])[0].count === 3` },
              { name: "expands three-digit hex", check: `auditColours(["#Fa0"])[0].hex === "#ffaa00"` },
              { name: "trims whitespace", check: `auditColours([" #1A5FB4 ", "#1a5fb4"])[0].count === 2` },
              { name: "sorts by count, highest first", check: `JSON.stringify(auditColours(["#000", "#1a5fb4", "#1a5fb4"]).map((r) => r.hex)) === JSON.stringify(["#1a5fb4", "#000000"])` },
              { name: "breaks ties alphabetically", check: `JSON.stringify(auditColours(["#ccc", "#aaa", "#bbb"]).map((r) => r.hex)) === JSON.stringify(["#aaaaaa", "#bbbbbb", "#cccccc"])` },
            ],
            hints: [
              "Write a small normalise(value) helper first and test it on '#Fa0'.",
              "A three-digit hex with its '#' has length 4.",
              "In the sort comparator, compare counts first, and only compare hex strings when the counts are equal.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Your raw search finds 31 distinct colour strings in the kiosk CSS. Why might that overstate the number of colours the team actually uses?",
              options: [
                "Equivalent values such as #FFF and #ffffff are counted as different colours",
                "Search tools cannot read colours that are defined inside media queries or nested rules",
                "Colours used in hover states are not real design colours",
                "Hex values are counted twice when the stylesheet is minified",
              ],
              answer: 0,
              feedback: [
                "Correct. Without normalisation, one colour written three ways looks like three colours.",
                "A text search finds hex values anywhere in the file, including inside media queries.",
                "Hover colours are real design decisions and belong in the audit.",
                "Minification shortens values but does not duplicate them.",
              ],
              explain: "Normalise case and hex length before counting, then look for near-duplicates.",
            },
          ],
          takeaways: [
            "Audit the key journeys in both the screens and the code.",
            "Normalise values before counting, then hunt for near-duplicates.",
            "Record states, issues and usage counts, not just screenshots.",
            "Turn findings into merge, keep, fix and question proposals.",
          ],
        },
        {
          id: "principles-and-decision-records",
          title: "Design principles and decision records",
          objectives: [
            "Write design principles that help choose between real options",
            "Record a design decision with its context, options and consequences",
            "Explain how principles and records reduce repeated debates",
          ],
          body: `Every design system is a long series of decisions: which blue, how many button sizes, whether alerts can be dismissed. Two tools keep those decisions consistent and explainable: **principles**, which guide future decisions, and **decision records**, which remember past ones.

## Principles that actually decide things

Most published principles are too vague to help: "simple", "delightful", "consistent". Nobody argues for complicated or inconsistent, so these words never settle a disagreement.

A useful principle has three properties:

- **It is specific to your users and context.** It mentions something only your product would say.
- **It expresses a trade-off.** It says what you value *more than* something else that is also good.
- **It changes a real decision.** You can point to a debate it would settle.

Compare two principles for Kestrel Valley Transit:

| Weak | Strong |
|---|---|
| "Be clear." | "Next departure first. On every screen that shows journeys, the next departure time and platform come before fares, maps or promotions." |
| "Be accessible." | "Usable at a cold, busy platform. Targets are large, nothing depends on hover, and every task can be completed with one hand and no sound." |

The strong versions settle arguments. When marketing asks for a promotional banner above departure times, "Next departure first" gives the team a shared, pre-agreed answer.

:::tip The test for a principle
Take a real disagreement from the last month. Read the principle aloud. If it does not point to an answer, rewrite it or drop it. Three to five principles that pass this test are worth more than twelve that don't.
:::

## Design decision records

Software teams often keep **architecture decision records**: short documents that capture one decision each. The same format works well for design decisions, and it solves a common problem: six months later, someone asks "why are there only two button sizes?" and nobody remembers.

A design decision record (DDR) has a fixed structure:

\`\`\`markdown
# DDR-007: Two button sizes, not three

Status: Accepted (2026-11-04)

## Context
The audit found 14 button styles in 3 sizes. The 32px size fails
the kiosk's touch needs and is used in only 6 places.

## Options considered
1. Keep three sizes (32, 44, 56px)
2. Two sizes: 44px default, 56px for kiosk
3. One size, 48px everywhere

## Decision
Option 2. Principle "Usable at a cold, busy platform" rules out 32px.
One size would make dense staff rota screens too tall.

## Consequences
- Rota team migrates 6 small buttons (tracked in issue 212)
- Icon-only buttons must also meet the 44px minimum
- Revisit if a dense data-table pattern is added
\`\`\`

Notice what makes it useful:

- **One decision per record**, numbered, so it can be linked from component documentation and code review comments.
- **The options that lost** are written down. That stops the same proposal being raised again without new evidence.
- **Consequences include costs**, not just benefits. Honest records are trusted.
- **Status changes over time.** A later record can mark this one "Superseded by DDR-019" instead of deleting it.

:::warning Misconception: decisions should be final
A record does not freeze a decision forever. It makes the reasoning visible so that when the context changes (a new product, new research), the team can see exactly which assumption no longer holds and supersede the record deliberately.
:::

## Where principles and records live

Keep both next to the system's documentation, in version control if you can, so changes are reviewed like code. Link each component page to the records that shaped it. When a contributor proposes a change, ask which principle it serves and whether it supersedes a record. That turns a debate about taste into a discussion about evidence and trade-offs, which is exactly what governance needs in module 5.`,
          keyTerms: [
            { term: "Design principle", definition: "A short, specific statement of what the team values more than something else, used to settle design decisions." },
            { term: "Design decision record (DDR)", definition: "A numbered document capturing one decision's context, options considered, decision and consequences." },
            { term: "Superseded", definition: "The status of a decision record that a newer record has replaced; it is kept for history, not deleted." },
          ],
          exercise: {
            type: "reflect",
            title: "Write a principle and a record",
            prompt: "Pick a product you know (or Kestrel Valley Transit). Write one design principle that expresses a trade-off, then write a short design decision record for a real decision that principle would settle, such as the number of button sizes, whether alerts can be dismissed, or where help links appear.",
            guidance: `A strong answer:

- States a principle that is specific to the product and says what is valued **more than** something else that is also good.
- Names a real disagreement the principle settles.
- Gives the record a number, a status and a date.
- Describes the context with evidence (an audit finding, research, a defect).
- Lists at least two options considered, including the ones rejected.
- States the decision and links it to the principle.
- Lists consequences, including costs and follow-up work.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which principle would best help a team decide whether a promotional banner may appear above live departure times?",
              options: [
                "Delight riders with a polished, modern and memorable experience",
                "Next departure first: live times come before promotions",
                "Keep every screen consistent with the published brand guidelines",
                "Design for everyone, everywhere, on every device",
              ],
              answer: 1,
              feedback: [
                "Nobody argues against delight, so this cannot settle the banner debate.",
                "Right. It states a priority order that directly answers the question.",
                "The banner could be on-brand and still push live times down; consistency does not decide this.",
                "An inclusive aim, but it does not say what comes first on a screen.",
              ],
              explain: "Useful principles express a trade-off specific enough to settle real disagreements.",
            },
          ],
          takeaways: [
            "Good principles are specific, express a trade-off and change real decisions.",
            "Test each principle against a recent disagreement.",
            "Decision records capture context, rejected options, the decision and its costs.",
            "Supersede records when the context changes instead of deleting them.",
          ],
        },
        {
          id: "measuring-ux-and-system-impact",
          title: "Measuring UX and system impact",
          objectives: [
            "Choose usability measures for effectiveness, efficiency and satisfaction",
            "Score the System Usability Scale correctly and interpret it with care",
            "Define measures of a design system's impact on teams",
          ],
          body: `A design system has two kinds of users, so it needs two kinds of measures: does it help **end users** complete tasks, and does it help **teams** build and fix things? Both matter when you make the case for continuing.

## Usability measures for end users

The ISO 9241-11 definition of usability has three parts: **effectiveness** (can people complete the task?), **efficiency** (how much effort does it take?) and **satisfaction** (how do they feel about it?). Each maps to a common measure.

**Task success rate (effectiveness).** Before testing, write the success criteria for each task: "Buys a return ticket to Harbour Road for tomorrow, with the railcard discount applied." Then count each attempt as success or failure against those criteria, not your impression. With small samples, report counts ("6 of 8 participants") rather than percentages, which suggest more precision than you have.

**Time on task (efficiency).** Record start and end points you defined in advance. Time data is usually skewed: one person who gets lost can take five times longer than everyone else. Report the **median** rather than the mean, and report times for successful attempts separately from failed ones.

**Error rate (effectiveness and efficiency).** Define what counts as an error before the session: selecting the wrong date, submitting an invalid form, tapping a disabled control. Count errors per task attempt. Errors are often the most actionable measure, because each error type points at a specific design problem.

**Satisfaction.** The **System Usability Scale (SUS)** is a widely used ten-item questionnaire. Participants rate statements from 1 (strongly disagree) to 5 (strongly agree). The items alternate between positive (odd-numbered) and negative (even-numbered) wording, so scoring is:

1. For each odd item, subtract 1 from the response.
2. For each even item, subtract the response from 5.
3. Add the ten results (0–40) and multiply by 2.5, giving 0–100.

:::warning Misconception: a SUS of 70 means 70% satisfied
A SUS score is **not a percentage** and not a rate of anything. It is a point on a 0–100 scale. Compare scores for the same tasks before and after a change, or between designs, rather than reading a single number as good or bad in isolation.
:::

For a quick measure after each task, many teams also use a single question such as "Overall, how easy or difficult was this task?" on a seven-point scale.

## Measures for the system itself

Measuring a system's effect on teams is harder, and it is tempting to quote big percentages you cannot support. Use measures you can actually collect:

- **Adoption:** the share of UI instances in each product that come from the system rather than local code (module 5 shows how to count this).
- **Defect recurrence:** how often the same class of accessibility or visual defect appears across products. A fixed shared component should make recurrences fall.
- **Consistency:** rerun the interface inventory. Fewer variants of each element is direct evidence.
- **Team experience:** short surveys or interviews with consuming teams about where the system helps and where it gets in the way.
- **Support load:** questions asked in the system's support channel, grouped by theme. Repeated questions point at missing documentation.

:::tip Measure before you change things
Every measure above needs a baseline. Run task tests and the inventory **before** migrating a product to the system, and repeat the same tasks afterwards with similar participants. Without a baseline, an improvement is a story, not evidence.
:::

If the same people try both versions in one session, practice on the first makes the second look easier. Let half start with the old version and half with the new one, so that this **order effect** does not favour either.

## Reading results honestly

Small usability studies are excellent at finding problems and weak at proving exact sizes of effects. Say what you saw, show the counts, and avoid claiming precise percentage improvements from eight participants. If you need a precise estimate, plan a larger study or use analytics from real use, and state the method alongside the number.`,
          keyTerms: [
            { term: "Task success rate", definition: "The number of task attempts that meet predefined success criteria, out of all attempts." },
            { term: "Time on task", definition: "The time from a predefined start point to a predefined end point; usually reported as a median." },
            { term: "System Usability Scale (SUS)", definition: "A ten-item questionnaire scored from 0 to 100 by adjusting each item and multiplying the sum by 2.5." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Score the System Usability Scale",
            prompt: `Write \`susScore(responses)\` for one participant's ten SUS answers, in question order (question 1 first).

- Each answer is a whole number from 1 to 5.
- Odd-numbered questions (1, 3, 5, 7, 9) contribute \`answer - 1\`.
- Even-numbered questions (2, 4, 6, 8, 10) contribute \`5 - answer\`.
- Return the sum multiplied by 2.5.
- If there are not exactly ten answers, or any answer is not a whole number from 1 to 5, return \`null\`.

Careful: question 1 is at array index 0.`,
            starter: `function susScore(responses) {
  let sum = 0;
  responses.forEach((answer, i) => {
    sum += i % 2 === 1 ? answer - 1 : 5 - answer;
  });
  return sum * 2.5;
}`,
            solution: `function susScore(responses) {
  if (!Array.isArray(responses) || responses.length !== 10) return null;
  let sum = 0;
  for (let i = 0; i < responses.length; i++) {
    const answer = responses[i];
    if (!Number.isInteger(answer) || answer < 1 || answer > 5) return null;
    const questionNumber = i + 1;
    sum += questionNumber % 2 === 1 ? answer - 1 : 5 - answer;
  }
  return sum * 2.5;
}`,
            tests: [
              { name: "best possible answers score 100", check: "susScore([5, 1, 5, 1, 5, 1, 5, 1, 5, 1]) === 100" },
              { name: "worst possible answers score 0", check: "susScore([1, 5, 1, 5, 1, 5, 1, 5, 1, 5]) === 0" },
              { name: "all 3s score 50", check: "susScore([3, 3, 3, 3, 3, 3, 3, 3, 3, 3]) === 50" },
              { name: "a mixed participant scores 77.5", check: "susScore([4, 2, 5, 1, 4, 2, 4, 2, 3, 2]) === 77.5" },
              { name: "rejects the wrong number of answers", check: "susScore([5, 1, 5]) === null" },
              { name: "rejects answers outside 1 to 5", check: "susScore([5, 1, 5, 1, 6, 1, 5, 1, 5, 1]) === null && susScore([5, 1, 5, 1, 0, 1, 5, 1, 5, 1]) === null" },
            ],
            hints: [
              "Question number = index + 1. Decide odd or even from the question number, not the index.",
              "Validate first: Number.isInteger(answer) and the 1 to 5 range.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Eight participants try a ticket-buying task. Seven take between 60 and 90 seconds; one gets lost and takes 9 minutes. How should you report time on task?",
              options: [
                "The mean of all eight times, as it uses every data point",
                "The median, with failed attempts reported separately",
                "The fastest time, as it shows what the design allows",
                "Drop the slow participant and report the mean of seven",
              ],
              answer: 1,
              feedback: [
                "One very long time pulls the mean far above what most people experienced.",
                "Right. The median resists the outlier, and separating failures keeps the measure honest.",
                "The fastest time describes one person, not the design.",
                "Silently dropping data hides a real problem: someone got lost.",
              ],
              explain: "Time data is skewed. Report the median and keep successes and failures apart.",
            },
          ],
          takeaways: [
            "Measure effectiveness, efficiency and satisfaction with predefined criteria.",
            "Report small-sample results as counts and time on task as a median.",
            "SUS is scored by adjusting odd and even items and multiplying by 2.5; it is not a percentage.",
            "Measure the system with adoption, defect recurrence, inventory reruns and team feedback, against a baseline.",
          ],
        },
        {
          id: "content-design-and-voice",
          title: "Content design and voice as part of the system",
          objectives: [
            "Distinguish a consistent voice from a context-dependent tone",
            "Write content rules that belong in component documentation",
            "Design components that survive translation and longer text",
          ],
          body: `Words are part of the interface. A button with the right colour and the wrong label still fails. If the system standardises how a button looks but leaves its label to chance, you will get "Submit", "OK", "Continue" and "Go" for the same action in four places. Content belongs in the system.

The basics of microcopy and error messages are covered in [UI/UX Design Fundamentals](#/course/uiux-fundamentals). Here the focus is on **turning content into shared, reusable rules**.

## Voice and tone

**Voice** is the consistent personality of all your content: for Kestrel Valley Transit, perhaps "plain, calm and direct, like a helpful station guard". It does not change between screens.

**Tone** is how that voice adapts to the situation. The same guard sounds upbeat when your ticket is confirmed and calm and practical when your train is cancelled. Tone varies with the user's state, not with the writer's mood.

Write voice as a short list of "this, not that" pairs, which are much easier to apply than adjectives alone:

| We are | We are not |
|---|---|
| Direct: "Your train is cancelled." | Evasive: "There may be a service disruption." |
| Calm: "Here are two other ways to get there." | Alarmed: "Unfortunately, your journey cannot proceed!" |
| Plain: "Ticket" | Jargon: "Fare product" |

## Content rules that live in components

The most effective content guidance sits **in the component documentation**, next to the code, where people look when they build. For example:

- **Button:** start with a verb that names the outcome ("Buy ticket", "Swap shift"), in sentence case, no more than three or four words. Avoid "Click here" and "Submit".
- **Error message:** say what happened and how to fix it, in that order. "That date has passed. Enter a date that is today or later" rather than "Invalid date".
- **Empty state:** explain why it is empty and offer the next action. "You have no saved journeys. Save a journey from the planner to see it here."
- **Alert:** lead with the consequence for the user, not the system's cause.

A shared **word list** stops terminology drift: one entry per concept, with the preferred term and the terms to avoid ("Ticket", not "fare product" or "pass"). Store it in the system's documentation and link it from every content-heavy component.

## Content and localisation

If your products are translated, content rules affect component design:

- **Text expands.** Translations are often longer than the original language. Components must wrap text rather than truncate it, and must not assume a button label fits on one line.
- **Never build sentences by joining fragments.** \`"You have " + count + " tickets"\` cannot be translated correctly, because word order and plural rules differ between languages. Pass whole messages with variables to a translation library that supports plural forms.
- **Avoid text in images and icons alone.** Text baked into an image cannot be translated, and an icon without a label is often ambiguous.
- **Dates, times and numbers** must be formatted for the user's locale, not hand-assembled.

\`\`\`javascript
// Locale-aware formatting with the built-in Intl API
const departure = new Date(Date.UTC(2026, 11, 16, 14, 5));
const time = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit", minute: "2-digit", timeZone: "UTC",
}).format(departure);
console.log(time); // "14:05"
\`\`\`

:::warning Misconception: content comes last
If labels and messages are written after components are built, the components are sized for the designer's sample text. Real content is longer, translated, or more serious in tone, and the layout breaks. Design components with realistic, worst-case content from the start, and give content designers a seat in component reviews.
:::

## Content components

Some systems go further and provide **content components**: a standard error summary, a standard "service unavailable" page, a standard confirmation message. Each comes with approved wording patterns and slots for the specifics. These are often the most reused parts of a system, because every product has to tell people when things go wrong.`,
          keyTerms: [
            { term: "Voice", definition: "The consistent personality of a product's content, which does not change between screens." },
            { term: "Tone", definition: "How the voice adapts to the user's situation, such as calmer when something has gone wrong." },
            { term: "Word list", definition: "A shared list of preferred terms for each concept, with terms to avoid." },
          ],
          exercise: {
            type: "classify",
            title: "Apply the content rules",
            prompt: "Kestrel Valley's content rules say: buttons start with a verb naming the outcome in sentence case; errors say what happened and how to fix it; use \"ticket\", never \"fare product\"; never join sentence fragments for translation. Classify each piece of content.",
            categories: ["Follows the rules", "Breaks the rules"],
            items: [
              { text: "Button: \"Buy ticket\"", category: "Follows the rules" },
              { text: "Button: \"Submit\"", category: "Breaks the rules" },
              { text: "Error: \"That date has passed. Enter a date that is today or later\"", category: "Follows the rules" },
              { text: "Error: \"Validation failed (code 422)\"", category: "Breaks the rules" },
              { text: "Heading: \"Choose your fare product\"", category: "Breaks the rules" },
              { text: "Code: \"You have \" + n + \" saved journeys\"", category: "Breaks the rules" },
              { text: "Button: \"Swap shift\"", category: "Follows the rules" },
            ],
            explain: "\"Submit\" names no outcome; the 422 error names neither the problem nor the fix; \"fare product\" is on the avoid list; and joining fragments cannot be translated correctly because word order and plurals differ between languages.",
          },
          check: [
            {
              type: "single",
              prompt: "A cancellation alert and a booking confirmation are written by the same team. Which statement describes how voice and tone should differ between them?",
              options: [
                "Both voice and tone stay identical, as consistency matters most",
                "The voice stays the same while the tone becomes calmer for the cancellation",
                "The voice changes to formal for bad news while the tone stays friendly and warm",
                "Each team picks its own voice for alerts and confirmations",
              ],
              answer: 1,
              feedback: [
                "Identical tone ignores the user's situation: cheerful wording about a cancellation feels careless.",
                "Right. Voice is constant; tone adapts to how the user is likely to feel.",
                "This reverses the terms. Voice is the constant personality; tone is what adapts.",
                "Separate voices per team is exactly the drift a system is meant to prevent.",
              ],
              explain: "Voice is who you are everywhere; tone is how you speak in this moment.",
            },
          ],
          takeaways: [
            "Content is part of the interface and belongs in the system.",
            "Voice is constant; tone adapts to the user's situation.",
            "Put content rules in component documentation, with a shared word list.",
            "Design components for longer, translated text and never join sentence fragments.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "Three teams at a housing charity each built their own form fields. An audit finds 11 text-field styles, and two of them have no visible focus indicator. Leadership asks whether a design system is worth it, but nobody can be assigned to maintain one.",
            prompt: "What is the best recommendation?",
            options: [
              "Build the full system anyway, since the audit clearly proves the need for it",
              "Secure part-time ownership first, then start with tokens and a shared field",
              "Ask each team to fix its own focus styles now and revisit the question next year",
              "Buy a commercial UI kit and let each team customise it freely",
            ],
            answer: 1,
            feedback: [
              "The need is real, but a system with no owner decays into copies. Ownership has to come first.",
              "Right. The evidence supports a small start, and the start only lasts if someone owns it.",
              "This repeats the problem: three teams fixing the same defect three ways.",
              "Free customisation by each team recreates the drift the audit found.",
            ],
            explain: "Repeated patterns and defects justify a system, but only with ownership, and the first step should be small.",
          },
          {
            type: "multi",
            prompt: "Which of these belong in a design decision record? Select all that apply.",
            options: [
              "The context and evidence that prompted the decision",
              "The options that were considered and rejected",
              "The consequences, including costs and follow-up work",
              "A status such as Accepted or Superseded",
              "Who disagreed, so they can be left out next time",
            ],
            answers: [0, 1, 2, 3],
            feedback: [
              "Yes. Context explains why the decision was needed.",
              "Yes. Rejected options stop the same debate restarting without new evidence.",
              "Yes. Honest consequences make the record trustworthy.",
              "Yes. Status lets records be superseded rather than deleted.",
              "No. Records capture reasoning, not who to exclude. Disagreement is useful evidence.",
            ],
            explain: "A decision record captures context, options, decision, consequences and status.",
          },
          {
            type: "fill",
            prompt: "One participant answers 4 to every SUS question. Odd items give 3 each and even items give 1 each, so the sum is 20 and the SUS score is ____.",
            accept: ["50", "50.0"],
            explain: "Five odd items × (4 − 1) = 15 and five even items × (5 − 4) = 5. The sum is 20, and 20 × 2.5 = 50.",
          },
          {
            type: "single",
            prompt: "Your colour audit finds #1a5fb4 used 240 times and #1b5fb4 used 9 times, both on primary buttons. What should the consolidation proposal say?",
            options: [
              "Keep both as separate primitive tokens to avoid visual changes",
              "Merge them into one token based on the widely used value",
              "Replace both with a new blue chosen in a fresh design review",
              "Leave them alone, as a tiny difference is invisible to users",
            ],
            answer: 1,
            feedback: [
              "Two tokens for one intended colour preserves the accident and invites more drift.",
              "Right. They are near-duplicates; the usage count shows which value is the de facto standard.",
              "A redesign may be needed later, but the audit's job is to remove accidental variation first.",
              "Invisible differences still cost maintenance and grow into visible drift over time.",
            ],
            explain: "Near-duplicates are merged into one token; usage counts suggest which value to keep.",
          },
          {
            type: "order",
            prompt: "Put the steps of an interface audit in order.",
            items: [
              "Choose the key user journeys to cover",
              "Capture every element instance from screens and code into categories",
              "Normalise and count values, and record each variant's states and defects",
              "Propose merges, keeps, fixes and questions for each group",
            ],
            explain: "Scope the journeys, collect instances, analyse them (normalise, count, record states and defects), then propose consolidation from that evidence.",
          },
          {
            type: "short",
            prompt: "A colleague says \"content can be added once the components are finished\". Explain two problems with this approach.",
            modelAnswer: "Components sized for sample text break with real, longer or translated content, so labels overflow or get truncated. Without content rules in the component documentation, each team writes its own labels and messages, so the same action gets different words and the system's consistency is lost.",
            keyPoints: [
              "Real and translated text is longer than sample text and breaks layouts designed without it",
              "Content rules belong in component documentation, or wording drifts between teams",
              "Content designers should take part in component reviews",
            ],
          },
        ],
      },
    },
    {
      id: "design-tokens",
      title: "Design tokens",
      summary: "Model decisions as primitive, semantic and component tokens; build colour themes, type scales and other foundations; and store them in the DTCG 2025.10 format.",
      lessons: [
        {
          id: "token-tiers-and-aliasing",
          title: "Token tiers: primitive, semantic and component",
          objectives: [
            "Explain the job of primitive, semantic and component tokens",
            "Name tokens so their purpose is clear",
            "Resolve an alias chain to its final value",
          ],
          body: `[UI/UX Design Fundamentals](#/course/uiux-fundamentals) introduced design tokens with two layers: primitives that name raw values and semantic tokens that name purposes. Real systems add a third tier and need firm rules about how tiers refer to each other. Get this structure right and theming, rebranding and accessibility fixes become small edits. Get it wrong and you have a few hundred variables that nobody dares to change.

## The three tiers

**Primitive tokens** are the palette and scales: every colour step, every spacing step, every font size. They say *what a value is*: \`blue-600\`, \`space-4\`, \`font-size-300\`. They are never used directly in components.

**Semantic tokens** say *what a value is for*: \`color-text-default\`, \`color-background-danger\`, \`space-inline-m\`. Each one is an **alias**: its value is a reference to a primitive. Components use semantic tokens.

**Component tokens** say *where* a value is used: \`button-primary-background\`, \`button-primary-background-hover\`. They alias semantic tokens. They exist so that one component can be adjusted, or themed for a sub-brand, without changing every other component that shares the semantic token.

\`\`\`css
/* file: tiers.css */
:root {
  /* Primitive tier: raw values, never used by components */
  --blue-600: #1a5fb4;
  --blue-700: #0b3d91;
  --neutral-0: #ffffff;
  --space-3: 0.75rem;

  /* Semantic tier: purposes, aliasing primitives */
  --color-action-background: var(--blue-600);
  --color-action-background-hover: var(--blue-700);
  --color-text-on-action: var(--neutral-0);
  --space-inline-m: var(--space-3);

  /* Component tier: one component, aliasing semantics */
  --button-primary-background: var(--color-action-background);
  --button-primary-background-hover: var(--color-action-background-hover);
  --button-primary-text: var(--color-text-on-action);
  --button-padding-inline: var(--space-inline-m);
}

.button-primary {
  background: var(--button-primary-background);
  color: var(--button-primary-text);
  padding-inline: var(--button-padding-inline);
}
.button-primary:hover { background: var(--button-primary-background-hover); }
\`\`\`

## Rules for references

- **References point down a tier, never up.** Component → semantic → primitive. A primitive that refers to a semantic token creates confusing loops.
- **Components never use primitives.** If a component needs a value no semantic token describes, that is a signal to add a semantic token, not to reach for \`--blue-600\`.
- **One purpose, one token.** If two semantic tokens always have the same value *and* the same purpose, merge them. If they share a value by coincidence but serve different purposes (link text and focus ring, say), keep both: they may diverge in a future theme.

## Naming

A consistent naming pattern makes tokens predictable. A common order is **category, property, variant, state**:

| Token | Category | Property | Variant | State |
|---|---|---|---|---|
| \`color-background-danger-hover\` | color | background | danger | hover |
| \`color-text-subtle\` | color | text | subtle | |
| \`button-primary-background-hover\` | button (component) | background | primary | hover |

Name semantic tokens by purpose, never by appearance. \`color-text-blue\` breaks the day the brand turns green; \`color-text-link\` stays true.

:::warning Misconception: a component token for every property
Some teams create a component token for every property of every component. A few hundred components later, there are thousands of tokens and nobody can find anything. Add component tokens only where you need a separate control point: a themeable sub-brand, or a component whose values genuinely differ from the semantic default.
:::

## How a value is resolved

When the browser computes \`background\` for \`.button-primary\`, it follows the chain: \`--button-primary-background\` → \`--color-action-background\` → \`--blue-600\` → \`#1a5fb4\`. Build tools do the same with token files, and they need to report two kinds of mistakes clearly:

- **A missing reference:** \`{color.action.backgorund}\` (a typo) points at nothing.
- **A circular reference:** A refers to B, which refers to A. You will handle this in the DTCG lesson.

Resolution also explains why tiers make theming cheap. A dark theme only changes where the **semantic** aliases point. Every component token, and every component, follows automatically, as long as the theme is set on the element that declares the tokens (here \`:root\`).

To theme only part of a page, declare the alias tokens again on that part. Otherwise they keep the value they already resolved to on \`:root\`:

\`\`\`css
.school {
  --color-action-background: var(--orange-700);
  --color-action-background-hover: var(--orange-800);
  /* Declared again, so they resolve here and not on :root */
  --button-primary-background: var(--color-action-background);
  --button-primary-background-hover: var(--color-action-background-hover);
}
\`\`\`

This recolours everything in \`.school\` that uses the action colour. To change only the buttons, leave the action tokens alone and point just the two button tokens at orange semantic tokens. Either way, check the button text against the new background.`,
          keyTerms: [
            { term: "Primitive token", definition: "A token naming a raw palette or scale value, never used directly by components." },
            { term: "Semantic token", definition: "A token named for a purpose that aliases a primitive token." },
            { term: "Component token", definition: "A token scoped to one component that aliases a semantic token." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Resolve an alias chain",
            prompt: `Tokens are stored in a flat object. A value that starts with \`{\` and ends with \`}\` is an alias: the text between the braces is the name of another token.

Write \`resolveToken(tokens, name)\` that returns the final, non-alias value for \`name\`, following as many aliases as needed.

- If \`name\`, or any token in the chain, does not exist, throw an \`Error\` whose message includes the missing name.
- You may assume there are no circular references in this exercise.`,
            starter: `function resolveToken(tokens, name) {
  const value = tokens[name];
  if (value.startsWith("{")) {
    return tokens[value.slice(1, -1)];
  }
  return value;
}`,
            solution: `function resolveToken(tokens, name) {
  if (!(name in tokens)) {
    throw new Error("Unknown token: " + name);
  }
  const value = tokens[name];
  if (typeof value === "string" && value.startsWith("{") && value.endsWith("}")) {
    return resolveToken(tokens, value.slice(1, -1));
  }
  return value;
}`,
            tests: [
              { name: "returns a primitive value directly", check: `resolveToken({ "blue.600": "#1a5fb4" }, "blue.600") === "#1a5fb4"` },
              { name: "follows one alias", check: `resolveToken({ "blue.600": "#1a5fb4", "color.action": "{blue.600}" }, "color.action") === "#1a5fb4"` },
              { name: "follows a three-step chain", check: `resolveToken({ "blue.600": "#1a5fb4", "color.action": "{blue.600}", "button.bg": "{color.action}", "button.bg.focus": "{button.bg}" }, "button.bg.focus") === "#1a5fb4"` },
              { name: "throws for a missing token", check: `(() => { try { resolveToken({}, "space.4"); return false; } catch (e) { return e.message.includes("space.4"); } })()` },
              { name: "names a missing reference inside the chain", check: `(() => { try { resolveToken({ "color.action": "{blue.60}" }, "color.action"); return false; } catch (e) { return e.message.includes("blue.60"); } })()` },
              { name: "keeps non-string values", check: `resolveToken({ "opacity.disabled": 0.4, "button.opacity": "{opacity.disabled}" }, "button.opacity") === 0.4` },
            ],
            hints: [
              "Check that the name exists before reading its value.",
              "If the value is an alias, call resolveToken again with the name inside the braces.",
              "Only strings can be aliases: check typeof before calling startsWith.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A developer styles a new tag component with `background: var(--blue-100)` because no existing token fits. What should the system team suggest?",
              options: [
                "Accept it, since primitives are the source of truth for all colours",
                "Add a semantic token for the purpose and alias it to blue-100",
                "Copy the hex value into the component to avoid a dependency",
                "Rename blue-100 to tag-background so its use is clear",
              ],
              answer: 1,
              feedback: [
                "Primitives are the source of raw values, but a component using one directly bypasses theming: a dark theme cannot remap it.",
                "Right. A missing semantic token is the real gap; once added, themes can remap it.",
                "A raw hex value is the worst option: it escapes every token and theme.",
                "Renaming a primitive after one use breaks the palette and every other use of that value.",
              ],
              explain: "Components use semantic (or component) tokens; a missing purpose means a missing semantic token.",
            },
          ],
          takeaways: [
            "Primitives name values, semantic tokens name purposes, component tokens name places.",
            "References point down the tiers; components never use primitives directly.",
            "Name by purpose and add component tokens only where you need a separate control point.",
            "Themes remap semantic aliases, and everything above them follows.",
          ],
        },
        {
          id: "colour-systems-and-themes",
          title: "Colour systems with oklch(), color-mix() and themes",
          objectives: [
            "Build a colour ramp in oklch() and derive states with color-mix()",
            "Compute WCAG contrast ratios to verify every text pair in a palette",
            "Implement light, dark and forced-colours themes with semantic tokens",
          ],
          body: `A colour system is a set of ramps (steps from light to dark for each hue) plus rules about which steps may be paired. The goal is that **any approved pairing passes contrast by construction**, so product teams cannot pick a failing combination.

## Why oklch()

\`oklch(L C H)\` describes a colour by **lightness** (0 to 1, or a percentage), **chroma** (how colourful, from 0 upwards) and **hue** (an angle in degrees). Its lightness is designed to match perceived lightness much more closely than HSL's. In HSL, yellow and blue at "50% lightness" look very different in brightness; in OKLCH, equal L values look much more alike.

That makes ramps easier: keep hue and chroma roughly constant and step the lightness.

\`\`\`css
/* file: palette.css */
:root {
  --blue-100: oklch(0.95 0.03 255);
  --blue-300: oklch(0.80 0.08 255);
  --blue-500: oklch(0.62 0.14 255);
  --blue-700: oklch(0.45 0.13 255);
  --blue-900: oklch(0.28 0.08 255);

  /* Derived states: mix towards black or white instead of inventing new hexes */
  --color-action-background: var(--blue-700);
  --color-action-background-hover: color-mix(in oklch, var(--blue-700), black 15%);
  --color-action-background-subtle: color-mix(in oklch, var(--blue-700) 12%, white);
}
\`\`\`

\`color-mix(in oklch, A, B 15%)\` blends two colours in the OKLCH space. Mixing in a perceptual space avoids the muddy greys you often get mixing in sRGB.

:::note Version note
\`oklch()\` and \`color-mix()\` are Baseline Widely available: both have worked across the core browsers since May 2023 (MDN marks some parts with varying support). Check MDN before relying on newer colour features such as relative colour syntax.
:::

## Perceptual lightness is not WCAG contrast

:::warning Misconception: equal L steps guarantee contrast
OKLCH lightness is a perceptual model. WCAG contrast is defined by **relative luminance** computed from sRGB values. The two correlate, but a pair that "looks" far apart in L can still fail 4.5:1, especially with saturated hues. Always compute the WCAG ratio on the final sRGB colour.
:::

The WCAG 2.2 calculation, which you will implement in the exercise:

1. Take each sRGB channel (0–255) and divide by 255.
2. Linearise it: if the value is at most 0.04045, divide by 12.92; otherwise compute ((value + 0.055) / 1.055) to the power 2.4.
3. Relative luminance L = 0.2126 R + 0.7152 G + 0.0722 B.
4. Contrast ratio = (L of the lighter + 0.05) / (L of the darker + 0.05).

Older copies of the definition print 0.03928 instead of 0.04045; for 8-bit colours the results are the same. Run this over **every approved pairing** in the build, and fail the build if one drops below its target: 4.5:1 for body text, 3:1 for large text and for UI component boundaries and focus indicators.

Colours with high chroma can also fall outside the sRGB gamut that most screens show; browsers then map them to the nearest displayable colour. Check contrast on the colour that is actually displayed, which is another reason to generate a hex fallback in the build.

## Themes are remapped semantic tokens

A dark theme is not an inverted palette. It is a new mapping from semantic tokens to primitives, chosen and checked pair by pair:

\`\`\`css
/* file: themes.css */
:root {
  color-scheme: light dark;
  --color-surface: var(--neutral-0);
  --color-text-default: var(--neutral-900);
  --color-text-link: var(--blue-700);
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --color-surface: var(--neutral-900);
    --color-text-default: var(--neutral-100);
    --color-text-link: var(--blue-300);
  }
}
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"] {
  color-scheme: dark;
  --color-surface: var(--neutral-900);
  --color-text-default: var(--neutral-100);
  --color-text-link: var(--blue-300);
}
\`\`\`

\`prefers-color-scheme\` follows the operating system setting, and \`data-theme\` lets a user override it in your settings. \`color-scheme\` tells the browser to draw form controls and scrollbars to match. Each override must set \`color-scheme\` too, or the controls keep following the system setting.

## Forced colours

In Windows high-contrast themes, the browser replaces your colours with a small set of user-chosen **system colours**, and \`@media (forced-colors: active)\` matches. Your design must still make sense when backgrounds and shadows disappear:

\`\`\`css
/* file: forced.css */
.button { border: 1px solid transparent; }  /* invisible normally, visible when forced */
.button:focus-visible {
  outline: 2px solid transparent;            /* painted in a system colour when forced */
  outline-offset: 2px;
  box-shadow: 0 0 0 3px var(--color-focus-ring);  /* the visible ring in normal mode */
}
@media (forced-colors: active) {
  .status-dot { background: CanvasText; }    /* a system colour, so it is kept */
}
\`\`\`

The transparent border and outline cost nothing in normal mode, where the box-shadow draws the focus ring. In forced colours the browser drops box-shadows and paints the transparent border and outline in a system colour instead, so buttons keep a visible edge and focus stays visible. System colour keywords such as \`CanvasText\` are kept, so the status dot stays visible, but its original colour is gone: put its meaning in text or shape as well. Opt out with \`forced-color-adjust: none\` only where the exact colour is the content, such as a colour swatch.`,
          keyTerms: [
            { term: "oklch()", definition: "A CSS colour function using perceptual lightness, chroma and hue." },
            { term: "color-mix()", definition: "A CSS function that blends two colours in a chosen colour space by a percentage." },
            { term: "Forced colours mode", definition: "A user setting, such as Windows contrast themes, that replaces page colours with a limited set of system colours." },
          ],
          resources: [
            { title: "oklch() (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch", note: "Syntax and Baseline status" },
            { title: "color-mix() (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/color-mix", note: "Mixing colours in a chosen colour space" },
            { title: "Understanding SC 1.4.3 Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html", note: "WCAG 2.2 contrast thresholds and the relative luminance definition" },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Verify contrast and pick a text colour",
            prompt: `Implement the WCAG 2.2 contrast maths.

1. \`contrastRatio(hexA, hexB)\` takes two six-digit hex colours (such as \`"#1a5fb4"\`) and returns the contrast ratio as a number (unrounded).
2. \`pickTextColour(background, candidates)\` returns the **first** candidate whose ratio with \`background\` is at least 4.5. If none reaches 4.5, return the candidate with the highest ratio.

Use the linearisation threshold 0.04045 and the weights 0.2126, 0.7152 and 0.0722.`,
            starter: `function contrastRatio(hexA, hexB) {
  // Wrong: compares raw brightness, not relative luminance
  const brightness = (hex) => parseInt(hex.slice(1), 16) / 0xffffff;
  const a = brightness(hexA);
  const b = brightness(hexB);
  return Math.max(a, b) / Math.min(a, b);
}

function pickTextColour(background, candidates) {
  return candidates[0];
}`,
            solution: `function channel(hex, start) {
  const c = parseInt(hex.slice(start, start + 2), 16) / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function luminance(hex) {
  return 0.2126 * channel(hex, 1) + 0.7152 * channel(hex, 3) + 0.0722 * channel(hex, 5);
}

function contrastRatio(hexA, hexB) {
  const a = luminance(hexA);
  const b = luminance(hexB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function pickTextColour(background, candidates) {
  let best = candidates[0];
  let bestRatio = -1;
  for (const c of candidates) {
    const ratio = contrastRatio(background, c);
    if (ratio >= 4.5) return c;
    if (ratio > bestRatio) {
      best = c;
      bestRatio = ratio;
    }
  }
  return best;
}`,
            tests: [
              { name: "black on white is 21:1", check: `Math.abs(contrastRatio("#000000", "#ffffff") - 21) < 1e-9` },
              { name: "order of arguments does not matter", check: `Math.abs(contrastRatio("#ffffff", "#1a5fb4") - contrastRatio("#1a5fb4", "#ffffff")) < 1e-9` },
              { name: "#767676 on white is about 4.54", check: `Math.abs(contrastRatio("#767676", "#ffffff") - 4.54) < 0.01` },
              { name: "#777777 on white falls just below 4.5", check: `contrastRatio("#777777", "#ffffff") < 4.5` },
              { name: "picks the first candidate that passes", check: `pickTextColour("#ffd23f", ["#ffffff", "#1b1b1b", "#000000"]) === "#1b1b1b"` },
              { name: "falls back to the best candidate when none pass", check: `pickTextColour("#777777", ["#ffffff", "#5a5a5a"]) === "#ffffff"` },
            ],
            hints: [
              "Write luminance(hex) first: read two hex digits per channel with parseInt(..., 16).",
              "Linearise each channel before weighting it.",
              "In pickTextColour, return as soon as a candidate reaches 4.5, and track the best ratio as you go.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A designer builds a dark theme by inverting every primitive (blue-100 becomes blue-900 and so on), leaving semantic mappings unchanged. What is the main risk?",
              options: [
                "Inverted ramps are not guaranteed to keep each text pair above its contrast target",
                "Browsers ignore custom properties declared inside dark-mode media queries",
                "Semantic tokens stop resolving once their primitives are redefined",
                "Inverting primitives disables forced colours mode for the page",
              ],
              answer: 0,
              feedback: [
                "Right. Perceived and measured contrast change unevenly across a ramp, so each dark-theme pair must be chosen and checked.",
                "Custom properties work normally inside media queries.",
                "Aliases resolve to whatever the primitive currently holds; they do not break.",
                "Forced colours is controlled by the user's system setting, not by your palette.",
              ],
              explain: "A dark theme is a new, checked mapping of semantic tokens, not a mechanical inversion.",
            },
          ],
          takeaways: [
            "Build ramps in oklch() by stepping lightness, and derive states with color-mix().",
            "Perceptual lightness is not WCAG contrast: compute the ratio on the displayed sRGB colour.",
            "Themes remap semantic tokens and are checked pair by pair.",
            "Support forced colours with transparent borders and outlines, and system colours where needed.",
          ],
        },
        {
          id: "type-scales-and-fluid-type",
          title: "Typography scales and fluid type with clamp()",
          objectives: [
            "Generate a modular type scale and turn it into tokens",
            "Derive a clamp() expression from minimum and maximum sizes",
            "Avoid fluid-type choices that break zoom and text resizing",
          ],
          body: `A type system has two parts: a **scale** (the set of sizes you allow) and **roles** (which size each kind of text uses). Fluid type adds a third question: how sizes change between small and large screens.

## Modular scales

A **modular scale** multiplies a base size by a fixed ratio for each step: size(n) = base × ratio^n. With a 16px base and a ratio of 1.25:

| Step | Calculation | Size |
|---|---|---|
| -1 | 16 × 1.25^-1 | 12.8px |
| 0 | 16 | 16px |
| 1 | 16 × 1.25 | 20px |
| 2 | 16 × 1.25^2 | 25px |
| 3 | 16 × 1.25^3 | 31.25px |
| 4 | 16 × 1.25^4 | 39.06px |

The ratio sets the drama: small ratios suit dense interfaces such as Kestrel Valley's staff rota; larger ratios suit editorial pages. Round the results to sensible values and store them as primitive tokens (\`font-size-100\` … \`font-size-600\`), then map semantic **role** tokens to them: \`font-size-body\`, \`font-size-heading-l\`. Store line height and weight with each role, because a size without its line height is only half a decision.

## Fluid type with clamp()

A heading that is 24px on a phone may want to be 40px on a wide screen. Instead of jumping at breakpoints, \`clamp(MIN, PREFERRED, MAX)\` grows smoothly:

\`\`\`css
/* file: fluid.css */
:root {
  /* 16px at a 320px viewport, growing to 24px at 1280px */
  --font-size-heading-s: clamp(1rem, 0.8333rem + 0.8333vw, 1.5rem);
}
\`\`\`

Here is how the preferred value is derived, step by step, for 16px → 24px between 320px and 1280px viewports:

1. **Slope**: (24 − 16) / (1280 − 320) = 8 / 960 ≈ 0.008333 px of font per px of viewport.
2. **As vw**: 1vw is 1% of the viewport, so the slope is 0.008333 × 100 ≈ 0.8333vw.
3. **Intercept**: 16 − 0.008333 × 320 ≈ 13.333px, which is 13.333 / 16 ≈ 0.8333rem.
4. **Result**: \`clamp(1rem, 0.8333rem + 0.8333vw, 1.5rem)\`.

Check it: at 320px, 0.8333rem + 0.8333vw = 13.33 + 2.67 = 16px. At 1280px it is 13.33 + 10.67 = 24px. Below and above, clamp() holds the minimum and maximum.

## The zoom and reflow pitfalls

:::warning Misconception: font-size: 4vw is the simplest fluid type
Viewport units are based on the viewport width in CSS pixels. When a user zooms the page, the viewport gets **narrower** in CSS pixels, so vw-only text stays about the same size on screen instead of growing. That can fail WCAG 2.2 success criterion 1.4.4 Resize Text, which expects text to be resizable to 200% without loss of content or function.
:::

Three habits keep fluid type safe:

- **Always include a rem part in the preferred value** (\`0.8333rem + 0.8333vw\`), and keep minimum and maximum in rem. The rem part grows with zoom and with the user's default font size.
- **Keep the range modest.** The more of the size that comes from vw, the less zoom affects it. Use fluid sizing mainly for large headings, and keep body text at a fixed rem size.
- **Test it.** Zoom to 200% at a few viewport widths and check that text can reach at least 200% of its original size by zooming further if needed: the vw part does not grow, so fluid text grows by less than the zoom level. Also check WCAG 1.4.10 Reflow: content should work at a 320 CSS pixel wide viewport without scrolling in two directions.

Never set the root font size in pixels (\`html { font-size: 16px }\`). It overrides the user's chosen default size in browser settings, and rem then stops respecting that choice.

## Type tokens in practice

\`\`\`css
/* file: type-roles.css */
:root {
  --font-size-body: 1rem;
  --line-height-body: 1.5;
  --font-size-heading-l: clamp(1.5rem, 1.1667rem + 1.6667vw, 2.5rem);
  --line-height-heading: 1.2;
}
h1 { font-size: var(--font-size-heading-l); line-height: var(--line-height-heading); }
\`\`\`

Long headings in narrow columns are where scales fail first. Test every heading role with real, long titles, including translated ones.`,
          keyTerms: [
            { term: "Modular scale", definition: "A set of sizes made by multiplying a base size by a fixed ratio for each step." },
            { term: "clamp()", definition: "A CSS function that returns a preferred value limited between a minimum and a maximum." },
            { term: "Resize Text (WCAG 1.4.4)", definition: "A WCAG success criterion expecting text to be resizable to 200% without loss of content or function." },
          ],
          resources: [
            { title: "clamp() (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/clamp", note: "Syntax and examples" },
            { title: "Understanding SC 1.4.4 Resize Text", url: "https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html", note: "What resizing to 200% requires" },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Generate a fluid clamp()",
            prompt: `Write \`fluidClamp(minPx, maxPx, minViewportPx, maxViewportPx)\` that returns a CSS \`clamp()\` string, with a root font size of 16px:

- slope = (maxPx − minPx) / (maxViewportPx − minViewportPx)
- the vw coefficient is slope × 100
- the intercept is minPx − slope × minViewportPx, converted to rem (divide by 16)
- minimum and maximum are minPx and maxPx in rem

Round every number to at most 4 decimal places with no trailing zeros (use \`Number(x.toFixed(4))\`). The format is exactly:

\`clamp(MINrem, INTERCEPTrem + SLOPEvw, MAXrem)\`

For example \`fluidClamp(16, 24, 320, 1280)\` returns \`"clamp(1rem, 0.8333rem + 0.8333vw, 1.5rem)"\`.`,
            starter: `function fluidClamp(minPx, maxPx, minViewportPx, maxViewportPx) {
  // Wrong: vw-only preferred value ignores zoom
  const vw = (maxPx / maxViewportPx) * 100;
  return "clamp(" + minPx + "px, " + vw + "vw, " + maxPx + "px)";
}`,
            solution: `function round4(x) {
  return Number(x.toFixed(4));
}

function fluidClamp(minPx, maxPx, minViewportPx, maxViewportPx) {
  const slope = (maxPx - minPx) / (maxViewportPx - minViewportPx);
  const intercept = minPx - slope * minViewportPx;
  const min = round4(minPx / 16);
  const max = round4(maxPx / 16);
  const base = round4(intercept / 16);
  const vw = round4(slope * 100);
  return "clamp(" + min + "rem, " + base + "rem + " + vw + "vw, " + max + "rem)";
}`,
            tests: [
              { name: "16px to 24px between 320 and 1280", check: `fluidClamp(16, 24, 320, 1280) === "clamp(1rem, 0.8333rem + 0.8333vw, 1.5rem)"` },
              { name: "20px to 32px between 400 and 1200", check: `fluidClamp(20, 32, 400, 1200) === "clamp(1.25rem, 0.875rem + 1.5vw, 2rem)"` },
              { name: "24px to 40px between 320 and 1280", check: `fluidClamp(24, 40, 320, 1280) === "clamp(1.5rem, 1.1667rem + 1.6667vw, 2.5rem)"` },
              { name: "uses rem for the minimum and maximum", check: `!fluidClamp(16, 24, 320, 1280).includes("px")` },
            ],
            hints: [
              "Work in pixels first, then divide by 16 to get rem.",
              "Round only at the end, when you build the string.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A team sets every heading with `font-size: 5vw`. A tester with low vision zooms the page to 200% on a laptop and reports that headings barely change size.",
              prompt: "What explains the report, and what is the fix?",
              options: [
                "Zoom narrows the viewport in CSS px; add a rem part with clamp()",
                "Browsers cap zoom for headings; set font-size with !important",
                "The laptop's screen is too small; add a breakpoint for 1024px",
                "vw units are not supported on laptops; switch them to vh units",
              ],
              answer: 0,
              feedback: [
                "Right. vw-only text tracks the viewport, which shrinks in CSS pixels as you zoom; a rem component restores scaling.",
                "Browsers do not cap zoom for headings, and !important does not affect how vw values scale.",
                "A breakpoint changes the size at one width but does not make the text respond to zoom.",
                "vw is supported everywhere; vh has the same zoom problem.",
              ],
              explain: "Viewport units do not grow with zoom. Mix rem and vw in clamp() and test at 200%.",
            },
          ],
          takeaways: [
            "A modular scale is base × ratio^n; store sizes as primitives and roles as semantic tokens.",
            "Derive clamp() from a slope in vw and an intercept in rem.",
            "vw-only type fails zoom; always include a rem part and keep the fluid range modest.",
            "Never set the root font size in px, and test at 200% zoom and 320px width.",
          ],
        },
        {
          id: "space-size-elevation-motion",
          title: "Spacing, sizing, radius, elevation and motion tokens",
          objectives: [
            "Design spacing and sizing scales that meet target-size requirements",
            "Express elevation in a way that works in light and dark themes",
            "Define motion tokens that respect reduced-motion preferences",
          ],
          body: `Colour and type get most of the attention, but most visual inconsistency comes from spacing, sizes and small details like corner radius and shadows. These are design decisions too, and they deserve tokens.

## Spacing

A spacing scale is a short list of allowed gaps. Many systems use multiples of 4px (0.25rem), with bigger jumps as values grow, because the difference between 48px and 52px rarely matters but the difference between 4px and 8px does:

\`\`\`css
/* file: space.css */
:root {
  --space-1: 0.25rem;  /*  4px */
  --space-2: 0.5rem;   /*  8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
  --space-12: 3rem;    /* 48px */

  /* Semantic spacing */
  --space-stack-s: var(--space-2);     /* between a label and its field */
  --space-stack-m: var(--space-4);     /* between form fields */
  --space-section: var(--space-12);    /* between page sections */
}
\`\`\`

Use rem so spacing scales with the user's font size. Numbered names (\`space-4\`) are easier to extend than t-shirt sizes (\`m\`, \`l\`), because you can always add \`space-5\` later, whereas there is nothing between \`m\` and \`l\`.

## Sizing and target size

Sizing tokens set heights for controls, icon sizes and maximum line lengths. Controls have an accessibility floor: **WCAG 2.2 success criterion 2.5.8 Target Size (Minimum)**, level AA, expects pointer targets to be at least 24 by 24 CSS pixels, with exceptions, for example when targets have enough spacing around them or are inline in text. Many teams choose a larger default for touch, such as 44px, as their own standard. Write your choice into a token and into a decision record, so that the reason survives.

\`\`\`css
:root {
  --size-control-min: 2.75rem;   /* 44px: our touch standard, above the 24px AA minimum */
  --size-icon-m: 1.25rem;
  --size-measure: 65ch;          /* comfortable line length for body text */
}
\`\`\`

## Radius

Radius tokens are simple but carry brand character. Keep three or four steps (\`radius-s\`, \`radius-m\`, \`radius-full\` for pills) and map semantic tokens such as \`radius-control\` and \`radius-surface\` to them. A rule such as "nested elements use a smaller radius than their container" prevents awkward corners.

## Elevation

Elevation tells users what sits above what: a dialog over the page, a menu over a form. In light themes, shadows do the job. In dark themes, shadows on dark backgrounds are barely visible, so raised surfaces are usually shown with a **lighter surface colour** instead.

That is why elevation should be **semantic**: \`elevation-raised\` and \`elevation-overlay\` map to a shadow in the light theme and to a lighter surface plus a subtle border in the dark theme. Components ask for "overlay", and the theme decides how to show it. Pair elevation with a z-index scale (\`z-dropdown\`, \`z-dialog\`, \`z-toast\`) so layers do not fight.

## Motion

Motion tokens cover **duration** and **easing**:

\`\`\`css
/* file: motion.css */
:root {
  --duration-fast: 120ms;    /* state changes: hover, press */
  --duration-medium: 240ms;  /* entering and leaving: menus, toasts */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-exit: cubic-bezier(0.3, 0, 1, 1);
}
.toast { transition: transform var(--duration-medium) var(--ease-standard),
                     opacity var(--duration-medium) var(--ease-standard); }

@media (prefers-reduced-motion: reduce) {
  .toast { transition: opacity var(--duration-fast) linear; }
}
\`\`\`

:::warning Misconception: reduced motion means no animation at all
\`prefers-reduced-motion: reduce\` asks you to remove **non-essential movement**, especially large movements, zooming and parallax, which can make some people feel unwell. A short fade still tells users that something changed and is usually fine. Replace movement with a gentler cue rather than deleting all feedback.
:::

:::note Version note
\`prefers-reduced-motion\` is Baseline Widely available; it has worked across the core browsers since January 2020, so you can rely on it.
:::

## One file for all of it

Spacing, sizing, radius, elevation and motion all fit the same three-tier model as colour. Keep them in the same token source, so that a theme or a sub-brand can adjust radius and elevation as easily as colour. The next lesson shows how to store sizes, durations and easing curves in the standard format, which also has a type for shadows.`,
          keyTerms: [
            { term: "Spacing scale", definition: "A short, named list of allowed gaps, usually in rem." },
            { term: "Target Size (Minimum)", definition: "WCAG 2.2 SC 2.5.8 (AA): pointer targets at least 24 by 24 CSS pixels, with listed exceptions." },
            { term: "Elevation", definition: "The visual signal of which surface sits above another, shown with shadows or surface colour." },
          ],
          resources: [
            { title: "Understanding SC 2.5.8 Target Size (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html", note: "The 24 by 24 CSS pixel requirement and its exceptions" },
            { title: "prefers-reduced-motion (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion", note: "Media feature reference and support" },
          ],
          exercise: {
            type: "match",
            title: "Match each token to its decision",
            prompt: "Match each semantic token to the design decision it records.",
            pairs: [
              ["--size-control-min", "Smallest height of buttons and inputs, set above the WCAG 2.2 AA target-size minimum"],
              ["--elevation-overlay", "How dialogs and menus show they sit above the page, by shadow or lighter surface"],
              ["--space-stack-m", "The default vertical gap between form fields"],
              ["--duration-medium", "How long menus and toasts take to enter and leave"],
              ["--radius-control", "Corner rounding of buttons and text fields"],
            ],
            explain: "Each semantic token names one decision by purpose. Elevation is semantic so each theme can choose how to show it; the control minimum records an accessibility standard; durations and radii keep motion and shape consistent.",
          },
          check: [
            {
              type: "single",
              prompt: "In the dark theme, dialogs seem to merge with the page even though they use the same shadow token as the light theme. What is the best fix?",
              options: [
                "Make the shadow much darker and wider in both themes",
                "Map elevation-overlay to a lighter surface in the dark theme",
                "Remove elevation in the dark theme and rely on a backdrop alone",
                "Give the dialog a high z-index so it is drawn above the page",
              ],
              answer: 1,
              feedback: [
                "Darker shadows still barely show on dark backgrounds, and they make the light theme heavy.",
                "Right. Semantic elevation lets each theme express 'above' in a way that is visible on its own surfaces.",
                "A backdrop helps for modal dialogs but not for menus and popovers, which also need elevation.",
                "Stacking order is already correct; the problem is visibility, not drawing order.",
              ],
              explain: "Elevation is a semantic decision; each theme chooses a visible way to show it.",
            },
          ],
          takeaways: [
            "Use a rem-based spacing scale with numbered names and semantic aliases.",
            "Record your control-size standard as a token, above the WCAG 2.2 24px minimum.",
            "Make elevation semantic so dark themes can use lighter surfaces instead of shadows.",
            "Reduced motion means replacing large movement with gentler cues, not deleting feedback.",
          ],
        },
        {
          id: "dtcg-format-to-css",
          title: "The DTCG token format and transforming tokens to CSS",
          objectives: [
            "Write tokens, groups and aliases in the DTCG 2025.10 format",
            "Explain type inheritance and why circular references are errors",
            "Transform a token file into CSS custom properties",
          ],
          body: `Tokens become far more useful when design tools, CSS, and native platforms can all read the same file. The **Design Tokens Community Group (DTCG)** at the W3C publishes a shared file format for exactly that.

:::note Version note
The DTCG Format Module reached its first stable version, **2025.10**, on 28 October 2025, alongside Color and Resolver modules. It is a **Final Community Group Report**: the report itself says it is not a W3C Standard and not on the W3C Standards Track, but it is considered stable. Earlier drafts wrote dimensions as strings such as \`"16px"\`; 2025.10 uses objects. Check which version your tools support.
:::

## Tokens and groups

A token is a JSON object with a \`$value\` (the only required property). Optional properties include \`$type\`, \`$description\`, \`$deprecated\` and \`$extensions\` (tool-specific data). Any object without a \`$value\` is a **group**. The format recommends the file extensions \`.tokens\` or \`.tokens.json\`.

\`\`\`json
{
  "color": {
    "$type": "color",
    "blue": {
      "600": {
        "$value": { "colorSpace": "oklch", "components": [0.4923, 0.1506, 256.36], "hex": "#1a5fb4" }
      }
    },
    "action": {
      "background": {
        "$value": "{color.blue.600}",
        "$description": "Background of primary actions"
      }
    }
  },
  "space": {
    "$type": "dimension",
    "3": { "$value": { "value": 0.75, "unit": "rem" } },
    "inline-m": { "$value": "{space.3}" }
  },
  "duration": {
    "fast": { "$type": "duration", "$value": { "value": 120, "unit": "ms" } }
  },
  "ease": {
    "standard": { "$type": "cubicBezier", "$value": [0.2, 0, 0, 1] }
  }
}
\`\`\`

Things to notice:

- **Type inheritance.** \`color.blue.600\` has no \`$type\` of its own; it inherits \`color\` from the closest parent group that declares one. An alias is different: without its own \`$type\`, it takes the type of the token it references, even inside a group that declares another type. A token whose type cannot be determined is invalid.
- **Aliases.** \`"{color.blue.600}"\` is a reference: dot-separated path, wrapped in curly braces. A curly-brace reference must point at a complete token, and it resolves to that token's \`$value\`. The format also defines JSON Pointer references with a \`$ref\` property.
- **Value shapes.** A dimension is \`{ "value": 0.75, "unit": "rem" }\` with \`px\` or \`rem\` as units. A duration uses \`ms\` or \`s\`. A \`cubicBezier\` is an array of four numbers. A colour is an object with a \`colorSpace\` (such as \`srgb\` or \`oklch\`), \`components\`, and optional \`alpha\` and \`hex\` fallback, defined in the Color module.
- **Names.** Token and group names must not start with \`$\` and must not contain \`{\`, \`}\` or \`.\`, because those characters have meaning in references.

## Circular references

If \`a\` refers to \`b\` and \`b\` refers back to \`a\`, neither has a value. The format says references must not be circular, and tools must detect this and report it as an error for every token in the loop. A good error message names the whole chain, such as "Circular reference: button.bg → color.action → button.bg", so the author can see where to break it.

## Transforming to CSS custom properties

A build step walks the tree and writes one custom property per token. Aliases become \`var()\` references, which keeps the tiers alive in the browser, so a theme can remap a semantic property at runtime:

\`\`\`typescript
// file: tokensToCss.ts
type Dimension = { value: number; unit: "px" | "rem" };
type Colour = { colorSpace: string; components: number[]; hex?: string };
type TokenValue = string | number | number[] | Dimension | Colour;
export interface TokenNode {
  $value?: TokenValue;
  $type?: string;
  [key: string]: unknown;
}

const isAlias = (v: unknown): v is string =>
  typeof v === "string" && v.startsWith("{") && v.endsWith("}");

const varName = (path: string[]): string => "--" + path.join("-");

function toCssValue(value: TokenValue): string {
  if (isAlias(value)) return "var(" + varName(value.slice(1, -1).split(".")) + ")";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (Array.isArray(value)) {
    if (typeof value[0] === "number") return "cubic-bezier(" + value.join(", ") + ")";
  } else if ("unit" in value) {
    return String(value.value) + value.unit;
  } else if (value.colorSpace === "oklch") {
    return "oklch(" + value.components.join(" ") + ")";
  } else if (value.hex) {
    return value.hex;
  }
  throw new Error("Unsupported value: " + JSON.stringify(value));
}

export function tokensToCss(tree: TokenNode, path: string[] = []): string[] {
  const lines: string[] = [];
  if (tree.$value !== undefined) {
    lines.push(varName(path) + ": " + toCssValue(tree.$value) + ";");
    return lines;
  }
  for (const [key, child] of Object.entries(tree)) {
    if (key.startsWith("$") || typeof child !== "object" || child === null) continue;
    lines.push(...tokensToCss(child as TokenNode, [...path, key]));
  }
  return lines;
}
\`\`\`

For the file above, this produces \`--color-blue-600: oklch(0.4923 0.1506 256.36);\`, \`--color-action-background: var(--color-blue-600);\`, \`--space-3: 0.75rem;\` and so on. This short version ignores \`alpha\` and the format's reserved \`$root\` tokens (a base value stored inside a group). It also doesn't handle shadow, typography or font-family array values, and throws an error for them. A production build must handle all of these, resolve every alias to check contrast and types, and emit the \`hex\` fallback where needed. Open-source tools can do this for you; check that the one you choose supports the 2025.10 value shapes.

A dimension is one number with one unit, so it cannot hold \`clamp()\`. For fluid sizes, store the minimum and maximum as two tokens and let the build generate the \`clamp()\` expression.

## Storing a second theme

Keep the primitives and the light semantic tokens in \`base.tokens.json\`. In \`dark.tokens.json\`, store **only the semantic tokens that change**, at the same paths. This one assumes the base file also has \`color.blue.100\`, \`color.blue.300\` and \`color.neutral.900\` primitives, a hover background and a white \`color.text.on-action\`:

\`\`\`json
{
  "color": {
    "action": {
      "background": { "$value": "{color.blue.300}" },
      "background-hover": { "$value": "{color.blue.100}" }
    },
    "text": {
      "on-action": { "$value": "{color.neutral.900}" }
    }
  }
}
\`\`\`

Remap both halves of a pair, and every background that shares the text token, including hover: white text on this course's blue-300 is only about 1.9:1.

The build uses the two files in two ways:

\`\`\`typescript
// file: themes.ts
import { tokensToCss, type TokenNode } from "./tokensToCss";

const rule = (selector: string, lines: string[]): string =>
  selector + " {\\n  " + lines.join("\\n  ") + "\\n}";

// CSS: the dark file only needs to override what it changes
export function themesToCss(base: TokenNode, dark: TokenNode): string {
  const darkLines = tokensToCss(dark);
  return [
    rule(":root", ["color-scheme: light dark;", ...tokensToCss(base)]),
    "@media (prefers-color-scheme: dark) {\\n" + rule(':root:not([data-theme="light"])', darkLines) + "\\n}",
    rule(':root[data-theme="light"]', ["color-scheme: light;"]),
    rule(':root[data-theme="dark"]', ["color-scheme: dark;", ...darkLines]),
  ].join("\\n\\n");
}

// Contrast check: merge first, then resolve aliases in the merged tree
export function mergeTokens(base: TokenNode, theme: TokenNode): TokenNode {
  const merged: TokenNode = { ...base };
  for (const [key, value] of Object.entries(theme)) {
    const old = merged[key] as TokenNode | undefined;
    const bothGroups =
      typeof value === "object" && value !== null && !("$value" in value) &&
      typeof old === "object" && old !== null && !("$value" in old);
    merged[key] = bothGroups ? mergeTokens(old, value as TokenNode) : value;
  }
  return merged;
}
\`\`\`

The order matters: \`{color.blue.300}\` does not exist in the dark file, so aliases can only be resolved after merging. Run the contrast script once on the base tree and once on the merged dark tree. To join the two, give every colour token a six-digit \`hex\` value (a colour library can generate it from \`oklch()\`), resolve each approved pair with \`resolveDtcg\` from this lesson's exercise, and pass the two hex values to \`contrastRatio\` from the colour lesson:

\`\`\`javascript
// pairs: [{ text: "color.text.on-action", background: "color.action.background", minimum: 4.5 }]
function failingPairs(tree, pairs) {
  const hex = (path) => resolveDtcg(tree, path).value.hex;
  return pairs.filter((pair) => contrastRatio(hex(pair.text), hex(pair.background)) < pair.minimum);
}
\`\`\`

Call it with the base tree, then with \`mergeTokens(base, dark)\`, and fail the build if either list is not empty.

The DTCG **Resolver Module** standardises this arrangement: **sets** hold shared tokens, a **modifier** such as \`theme\` picks the light or dark files, later files win, and aliases are resolved last.

:::tip Keep the source of truth single
Generate CSS (and design-tool variables, and native code) from the token file. If people edit generated CSS by hand, the file and the product drift apart, and the next build silently overwrites their change.
:::`,
          keyTerms: [
            { term: "$value", definition: "The only required property of a DTCG token: its value or a reference to another token." },
            { term: "Group", definition: "A DTCG object without $value that contains tokens or other groups and can set an inherited $type." },
            { term: "Final Community Group Report", definition: "A stable W3C Community Group publication that is not a W3C Standard." },
          ],
          resources: [
            { title: "Design Tokens Format Module 2025.10", url: "https://www.designtokens.org/TR/2025.10/format/", note: "Tokens, groups, types, aliases and references" },
            { title: "Design Tokens Color Module 2025.10", url: "https://www.designtokens.org/TR/2025.10/color/", note: "Colour value objects and colour spaces" },
            { title: "Design Tokens Resolver Module 2025.10", url: "https://www.designtokens.org/TR/2025.10/resolver/", note: "Sets, modifiers and the order in which theme files are combined" },
            { title: "Design tokens technical reports", url: "https://www.designtokens.org/technical-reports/", note: "Current and draft versions of the specification" },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Resolve DTCG references safely",
            prompt: `Write \`resolveDtcg(tree, path)\` for a nested DTCG token tree. \`path\` is a dot-separated token path such as \`"button.primary.background"\`. Return \`{ type, value }\`:

- Walk the tree along the path. If the path does not reach an object with \`$value\`, throw an \`Error\` whose message includes the path.
- If \`$value\` is an alias (a string that starts with \`{\` and ends with \`}\`), resolve the referenced path instead, and keep going until you reach a non-alias value.
- If a chain revisits a token, throw an \`Error\` whose message starts with \`"Circular reference"\`.
- \`type\` is the token's own \`$type\` if present; otherwise, for an alias, the type of the token it resolves to; otherwise the \`$type\` of the closest group above it.`,
            starter: `function resolveDtcg(tree, path) {
  let node = tree;
  for (const key of path.split(".")) node = node[key];
  const v = node.$value;
  if (typeof v === "string" && v.startsWith("{")) {
    return resolveDtcg(tree, v.slice(1, -1));
  }
  return { type: node.$type, value: v };
}`,
            solution: `function resolveDtcg(tree, path, seen = []) {
  if (seen.includes(path)) {
    throw new Error("Circular reference: " + [...seen, path].join(" -> "));
  }
  let node = tree;
  let inherited;
  for (const key of path.split(".")) {
    if (node && typeof node.$type === "string") inherited = node.$type;
    node = node && typeof node === "object" ? node[key] : undefined;
  }
  if (!node || typeof node !== "object" || !("$value" in node)) {
    throw new Error("Unknown token: " + path);
  }
  const ownType = typeof node.$type === "string" ? node.$type : undefined;
  const v = node.$value;
  if (typeof v === "string" && v.startsWith("{") && v.endsWith("}")) {
    const target = resolveDtcg(tree, v.slice(1, -1), [...seen, path]);
    return { type: ownType || target.type, value: target.value };
  }
  return { type: ownType || inherited, value: v };
}`,
            tests: [
              { name: "reads a token with its own type", check: `JSON.stringify(resolveDtcg({ opacity: { disabled: { $type: "number", $value: 0.4 } } }, "opacity.disabled")) === JSON.stringify({ type: "number", value: 0.4 })` },
              { name: "inherits $type from the closest group", check: `resolveDtcg({ space: { $type: "dimension", "3": { $value: { value: 0.75, unit: "rem" } } } }, "space.3").type === "dimension"` },
              { name: "follows an alias chain", check: `resolveDtcg({ color: { $type: "color", blue: { "600": { $value: "#1a5fb4" } }, action: { $value: "{color.blue.600}" } }, button: { bg: { $value: "{color.action}" } } }, "button.bg").value === "#1a5fb4"` },
              { name: "an alias outside the group takes the target's type", check: `resolveDtcg({ color: { $type: "color", blue: { $value: "#1a5fb4" } }, button: { bg: { $value: "{color.blue}" } } }, "button.bg").type === "color"` },
              { name: "an alias ignores a different $type on its own group", check: `resolveDtcg({ color: { $type: "color", blue: { $value: "#1a5fb4" } }, border: { $type: "dimension", tint: { $value: "{color.blue}" } } }, "border.tint").type === "color"` },
              { name: "reports a missing token by path", check: `(() => { try { resolveDtcg({ color: {} }, "color.red"); return false; } catch (e) { return e.message.includes("color.red"); } })()` },
              { name: "detects a circular reference", check: `(() => { try { resolveDtcg({ a: { $value: "{b}" }, b: { $value: "{a}" } }, "a"); return false; } catch (e) { return e.message.startsWith("Circular reference"); } })()` },
            ],
            hints: [
              "Pass the list of paths already visited as a third parameter, and check it first.",
              "While walking down the path, remember the latest $type you passed through: that is the inherited type, used only when the value is not an alias.",
              "Guard each step: if a key is missing, node becomes undefined and you should throw the 'Unknown token' error.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A teammate writes this token in a DTCG 2025.10 file: `\"gap\": { \"$type\": \"dimension\", \"$value\": \"16px\" }`. A new tool rejects it. Why?",
              options: [
                "Dimension tokens in the format must use em units instead of px",
                "In 2025.10 a dimension value is a value-and-unit object",
                "Tokens named gap are reserved for CSS grid layout properties",
                "A dimension token also needs a $description to be valid",
              ],
              answer: 1,
              feedback: [
                "The format's dimension units are px and rem; em is not one of them.",
                "Right. Earlier drafts used strings; 2025.10 uses { \"value\": 16, \"unit\": \"px\" }.",
                "Token names are free text, apart from the $ prefix and the characters { } and .",
                "$description is optional; only $value is required.",
              ],
              explain: "The stable format represents dimensions as objects with a numeric value and a unit.",
            },
          ],
          takeaways: [
            "DTCG 2025.10 is a stable Final Community Group Report, not a W3C Standard.",
            "$value is required; groups can set an inherited $type; aliases use {group.token}.",
            "Circular references are errors that must name the chain.",
            "Generate CSS custom properties from the file, keeping aliases as var() references.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A sub-brand for school transport needs its primary buttons orange, while links, focus rings and every other blue element stay blue. All of them currently use `--color-action-background`.",
            prompt: "Which change gives the sub-brand orange buttons with the least side effect?",
            options: [
              "Remap --color-action-background to orange for the whole sub-brand",
              "Change the blue-600 primitive to orange for the sub-brand",
              "Point button-primary-background at an orange semantic token",
              "Add a .school class that hard-codes an orange background on buttons",
            ],
            answer: 2,
            feedback: [
              "This would also turn every other element using the semantic token orange.",
              "Changing a primitive changes everything that ultimately resolves to it, which is even wider.",
              "Right. Component tokens exist for exactly this kind of targeted control point.",
              "A hard-coded value escapes the token system and will drift from the rest of the theme.",
            ],
            explain: "Component tokens let one component diverge without changing the shared semantic token.",
          },
          {
            type: "code",
            language: "text",
            prompt: "Complete the DTCG alias so that the token refers to the token at path color.blue.600.",
            code: `"link": { "$value": "____" }`,
            accept: ["{color.blue.600}"],
            explain: "DTCG curly-brace references wrap the dot-separated path to a complete token in braces.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This relative-luminance helper gives wrong contrast ratios. Click the line with the bug.",
            code: `function channel(c255) {
  const c = c255 / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
function luminance(r, g, b) {
  return 0.2126 * channel(r) + 0.0722 * channel(g) + 0.7152 * channel(b);
}`,
            answerLine: 6,
            fix: "  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);",
            explain: "The green and blue weights are swapped. Green contributes 0.7152 and blue 0.0722, because the eye is far more sensitive to green.",
          },
          {
            type: "single",
            prompt: "Which fluid heading size best supports users who zoom to 200%?",
            options: [
              "font-size: 4vw",
              "font-size: clamp(1.5rem, 1.1667rem + 1.6667vw, 2.5rem)",
              "font-size: clamp(24px, 4vw, 40px)",
              "font-size: max(4vw, 24px)",
            ],
            answer: 1,
            feedback: [
              "vw-only sizes shrink in CSS terms as the zoomed viewport narrows.",
              "Right. The rem part grows with zoom and user font settings, and the bounds are in rem.",
              "The preferred value is vw-only, so between the bounds it does not respond to zoom, and px bounds ignore the user's default size.",
              "The 24px floor helps a little, but most of the range is still vw-only.",
            ],
            explain: "Mix rem and vw in the preferred value and keep bounds in rem.",
          },
          {
            type: "multi",
            prompt: "Which statements about the DTCG 2025.10 format are true? Select all that apply.",
            options: [
              "$value is the only required property of a token",
              "A token can inherit $type from its closest parent group",
              "It is a W3C Recommendation on the Standards Track",
              "Tools must report circular references as errors",
              "Token names may contain dots to show nesting",
            ],
            answers: [0, 1, 3],
            feedback: [
              "True. $type, $description and others are optional.",
              "True. A token without $type inherits it from the closest group that has one.",
              "False. It is a Final Community Group Report, stable but not a W3C Standard.",
              "True. Circular references must be detected and reported for every token in the loop.",
              "False. Dots separate path segments in references, so names must not contain them.",
            ],
            explain: "The format requires only $value, supports group type inheritance, forbids circular references and reserves { } and . in names.",
          },
          {
            type: "short",
            prompt: "Explain why a dark theme should be built by remapping semantic tokens rather than by inverting the primitive palette.",
            modelAnswer: "Components use semantic tokens, so remapping them changes every component consistently without touching component code. Inverting primitives changes values mechanically, and contrast does not change evenly across a ramp, so pairs that passed in light mode can fail. Remapping lets each semantic pair be chosen and checked for contrast in the dark theme, and things like elevation can use lighter surfaces instead of shadows.",
            keyPoints: [
              "Components reference semantic tokens, so remapping them themes everything consistently",
              "Inversion does not preserve contrast; each dark pair must be chosen and checked",
              "Some decisions, such as elevation, need a different expression in dark mode",
            ],
          },
        ],
      },
    },
    {
      id: "responsive-layout-systems",
      title: "Responsive layout systems",
      summary: "Build layouts that adapt to their content and container with intrinsic grid and flex rules, reusable layout primitives, container queries, subgrid and responsive media.",
      lessons: [
        {
          id: "intrinsic-layout",
          title: "Intrinsic layout with grid and flexbox",
          objectives: [
            "Write grid and flex rules that adapt without media queries",
            "Explain the difference between auto-fit and auto-fill",
            "Prevent overflow in narrow containers with min()",
          ],
          body: `[HTML and CSS Foundations](#/course/html-css-foundations) taught you how flexbox and grid work. A design system needs something more specific: layouts that **work in any space they are placed in**, because the system does not know whether a component will sit in a full-width page, a narrow sidebar or a dialog.

**Intrinsic layout** means letting the content and the available space decide the layout, using rules rather than fixed breakpoints. You state constraints ("cards are at least 15rem wide, and share the rest") and the browser works out the arrangement.

## The responsive grid in one line

\`\`\`css
/* file: auto-grid.css */
.auto-grid {
  display: grid;
  gap: var(--space-4);
  grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr));
}
\`\`\`

Read it from the inside out:

- \`minmax(15rem, 1fr)\`: each column is at least 15rem and at most an equal share of the free space.
- \`repeat(auto-fit, ...)\`: create as many columns as fit. The browser finds the largest number of columns n where n columns of the minimum width, plus the gaps between them, still fit in the container.
- \`min(15rem, 100%)\`: in a container narrower than 15rem (a phone in a narrow sidebar, or a user zoomed in), the minimum becomes the container width instead of overflowing it.

Worked example: a 1000px container, 240px minimum, 16px gaps. Three columns need 3 × 240 + 2 × 16 = 752px, which fits. Four need 4 × 240 + 3 × 16 = 1008px, which does not. So you get three columns, each stretched to share the remaining space.

## auto-fit or auto-fill?

Both create as many tracks as fit. The difference shows when there are **fewer items than tracks**:

- \`auto-fill\` keeps the empty tracks, so two items in a wide container each stay one column wide, with empty columns beside them.
- \`auto-fit\` collapses the empty tracks to zero, so the two items stretch to fill the row.

Use \`auto-fit\` when items should fill the space (cards on a dashboard). Use \`auto-fill\` when items should keep a consistent size regardless of how many there are (a photo grid where a lone photo should not become huge).

## Flexbox that wraps intelligently

Flexbox is better when items have **different natural widths**, such as tags, buttons or a form field next to its button:

\`\`\`css
/* file: wrap.css */
.search-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}
.search-row > input  { flex: 1 1 18rem; }  /* grow, shrink, ideal width 18rem */
.search-row > button { flex: 0 0 auto; }   /* keep its natural width */
\`\`\`

When there is room, the input and button share a line. When the input cannot have its 18rem beside the button, the button wraps to the next line and the input fills its own line. No media query is involved, so it works the same in a sidebar as on a narrow phone.

:::warning Misconception: responsive means media queries
Media queries respond to the **viewport**, but a component does not live in the viewport; it lives in a container. A card list inside a 300px sidebar on a 1400px screen gets the "desktop" media query and breaks. Intrinsic rules respond to the actual space, so they work wherever the component is placed. Reserve media queries for page-level decisions.
:::

## Content limits matter too

Intrinsic layout is about content, so set limits on content as well:

- **Line length**: \`max-inline-size: 65ch\` on text blocks keeps lines readable at any width.
- **Logical properties**: \`inline-size\`, \`margin-inline\` and \`padding-block\` follow the writing direction, so layouts also work for right-to-left languages.
- **Long words**: \`overflow-wrap: anywhere\` on narrow components stops a long URL or ticket reference from forcing horizontal scroll.

## Why this matters for a system

Every layout component in your system should pass one test: place it in a 320px container, a 600px container and a 1200px container, and check that it is usable in each without any change. Components that pass this test can be used anywhere, which is the whole point of sharing them. The next lesson packages these rules into reusable layout primitives.`,
          keyTerms: [
            { term: "Intrinsic layout", definition: "Layout decided by content and available space through rules such as minmax() and flex-wrap." },
            { term: "auto-fit", definition: "A repeat() keyword that creates as many tracks as fit and collapses empty ones." },
            { term: "auto-fill", definition: "A repeat() keyword that creates as many tracks as fit and keeps empty ones." },
          ],
          resources: [
            { title: "Auto-placement in grid layout (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Auto-placement", note: "How grid places items automatically" },
            { title: "repeat() (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/repeat", note: "auto-fill and auto-fit explained" },
          ],
          exercise: {
            type: "predict",
            title: "How many columns?",
            language: "javascript",
            prompt: "This function models how `repeat(auto-fit, minmax(MIN, 1fr))` chooses a column count. What does the program print?",
            code: `function columns(containerPx, minTrackPx, gapPx) {
  const n = Math.floor((containerPx + gapPx) / (minTrackPx + gapPx));
  return Math.max(1, n);
}

console.log(columns(1000, 240, 16), columns(500, 240, 16), columns(200, 240, 16));`,
            accept: ["3 2 1"],
            explain: "(1000 + 16) / 256 is about 3.97, so 3 columns. (500 + 16) / 256 is about 2.02, so 2. (200 + 16) / 256 is below 1, but there is always at least one column; in real CSS, min(15rem, 100%) is what stops that single column overflowing.",
          },
          check: [
            {
              type: "single",
              prompt: "A photo grid uses `repeat(auto-fit, minmax(12rem, 1fr))`. When a search returns one photo, it stretches across the whole page. What change keeps a single photo at a sensible size?",
              options: [
                "Switch auto-fit to auto-fill so empty tracks are kept",
                "Add a media query that sets one column on wide screens",
                "Replace 1fr with auto so tracks match content size",
                "Set grid-auto-flow: dense on the grid container",
              ],
              answer: 0,
              feedback: [
                "Right. auto-fill keeps the empty tracks, so the lone item stays one track wide.",
                "One column on a wide screen would make the single photo even larger.",
                "auto sizes tracks to content, but with one item there is still only one track taking free space.",
                "Dense packing fills holes in placement; it does not limit track width.",
              ],
              explain: "auto-fit collapses empty tracks and lets items stretch; auto-fill keeps them.",
            },
          ],
          takeaways: [
            "Intrinsic layout states constraints and lets the browser choose the arrangement.",
            "repeat(auto-fit, minmax(min(X, 100%), 1fr)) gives a responsive grid without media queries.",
            "auto-fit stretches items into empty space; auto-fill keeps empty tracks.",
            "Test every layout component in narrow, medium and wide containers.",
          ],
        },
        {
          id: "layout-primitives",
          title: "Layout primitives as reusable components",
          objectives: [
            "Describe the stack, cluster, sidebar, switcher and grid primitives",
            "Build a layout primitive whose spacing comes from tokens",
            "Compose primitives instead of writing one-off layout CSS",
          ],
          body: `Most page layouts are combinations of a few recurring arrangements. **Layout primitives** are small components that each solve one of those arrangements, configured by a few props and spacing tokens. Teams compose them instead of writing new layout CSS for every screen, and spacing becomes consistent almost automatically.

## Five primitives that cover most layouts

**Stack**: children in a vertical column with a consistent gap. Forms, article content, card bodies.

\`\`\`css
/* file: primitives.css */
.stack { display: flex; flex-direction: column; gap: var(--stack-space, var(--space-4)); }

.cluster {
  display: flex; flex-wrap: wrap; align-items: center;
  gap: var(--cluster-space, var(--space-2));
}

.with-sidebar { display: flex; flex-wrap: wrap; gap: var(--space-6); }
.with-sidebar > :first-child { flex-basis: 16rem; flex-grow: 1; }
.with-sidebar > :last-child  { flex-basis: 0; flex-grow: 999; min-inline-size: 60%; }

.switcher { display: flex; flex-wrap: wrap; gap: var(--space-4); }
.switcher > * { flex-grow: 1; flex-basis: calc((40rem - 100%) * 999); }

.grid {
  display: grid; gap: var(--space-4);
  grid-template-columns: repeat(auto-fit, minmax(min(var(--grid-min, 15rem), 100%), 1fr));
}
\`\`\`

**Cluster**: items of different widths that sit in a row and wrap: tags, button groups, filter chips.

**Sidebar**: a narrow element next to a wide one, which stacks when there is not room. The wide side has a huge \`flex-grow\` and a minimum of 60% of the width; when that minimum cannot be met beside the sidebar, it wraps.

**Switcher**: items side by side when the container is wider than a threshold (here 40rem), and all stacked when it is narrower. The \`calc((40rem - 100%) * 999)\` trick produces a huge flex-basis below the threshold (each item takes a full line) and a negative one, treated as zero, above it (items share the line). It switches **all items at once**, which avoids the awkward "two on top, one below" state.

**Grid**: the auto-fit grid from the previous lesson, with the minimum as a custom property.

## Primitives as components

In a component library, each primitive becomes a component whose props only accept **spacing tokens**, so arbitrary values cannot creep in:

\`\`\`typescript
// file: Stack.tsx
import type { CSSProperties, ElementType, ReactNode } from "react";

export type SpaceToken = "space-1" | "space-2" | "space-4" | "space-6" | "space-8";

type StackProps = {
  space?: SpaceToken;
  as?: ElementType;
  children: ReactNode;
};

export function Stack({ space = "space-4", as: Tag = "div", children }: StackProps) {
  const style = { "--stack-space": "var(--" + space + ")" } as CSSProperties;
  return (
    <Tag className="stack" style={style}>
      {children}
    </Tag>
  );
}
\`\`\`

\`\`\`typescript
// file: TicketForm.tsx
import { Stack } from "./Stack";

export function TicketForm() {
  return (
    <Stack as="form" space="space-6">
      <Stack space="space-2">
        <label htmlFor="from">From</label>
        <input id="from" name="from" />
      </Stack>
      <button type="submit">Find tickets</button>
    </Stack>
  );
}
\`\`\`

Because \`space\` is typed as a union of token names, \`<Stack space="13px">\` is a type error, and the system's spacing scale is enforced by the compiler. The \`as\` prop lets the same layout render as a \`<form>\`, \`<ul>\` or \`<section>\`, so layout never forces the wrong semantics.

:::warning Misconception: margins on components
A component that sets its own outer margin (\`.card { margin-bottom: 24px }\`) assumes it knows what comes next. In a different context the margin is wrong, and teams fight it with overrides. Let components have **no outer margin**, and let the parent primitive (a stack or grid) own the space between children with \`gap\`.
:::

## Composing primitives

A journey results page for Kestrel Valley might be: a **sidebar** (filters | results); inside the results, a **stack** of result cards; inside each card, a **cluster** of tags ("Step-free", "Bike space") and a **switcher** for the "Times" and "Fare" sections. No new layout CSS is written; every gap comes from tokens; and each part adapts to the space it gets. When a designer changes the spacing scale, the whole page follows without anyone editing it.

Primitives are not a replacement for all layout CSS, and they should not try to be. Complex, one-of-a-kind pages still need their own grid. But for the common arrangements, primitives remove a large amount of repeated CSS and most spacing inconsistencies.`,
          keyTerms: [
            { term: "Layout primitive", definition: "A small layout component that solves one arrangement and is configured with tokens." },
            { term: "Switcher", definition: "A primitive that places all items in a row above a width threshold and stacks them all below it." },
            { term: "Owning space", definition: "The rule that parents set the gaps between children, and components have no outer margin." },
          ],
          exercise: {
            type: "classify",
            title: "Choose the primitive",
            prompt: "Choose the layout primitive that best fits each part of the Kestrel Valley interface.",
            categories: ["Stack", "Cluster", "Sidebar", "Switcher", "Grid"],
            items: [
              { text: "Label, input and hint text of one form field, one under another", category: "Stack" },
              { text: "Accessibility tags of varied widths on a journey card", category: "Cluster" },
              { text: "Filter panel beside the results list, stacking on narrow screens", category: "Sidebar" },
              { text: "Three fare options side by side, or all stacked when space is tight", category: "Switcher" },
              { text: "Any number of station photos in equal-width columns", category: "Grid" },
              { text: "Save and Cancel buttons that sit together and wrap if needed", category: "Cluster" },
            ],
            explain: "Stacks handle vertical flow, clusters handle wrapping items of varied widths, sidebars pair a narrow and a wide region, switchers flip all items between row and column at once, and grids give equal-width columns of any number.",
          },
          check: [
            {
              type: "single",
              prompt: "A card component has `margin-bottom: 24px`. In a new two-column grid the cards' bottoms no longer line up and the last card adds extra space. What is the best fix?",
              options: [
                "Add a .card:last-child rule that removes the bottom margin",
                "Drop the card's margin; let the parent grid set the gap",
                "Override the margin with !important inside the new grid",
                "Switch the card's margin to padding so the space stays inside",
              ],
              answer: 1,
              feedback: [
                "This patches one symptom; the card still imposes spacing on every context it is placed in.",
                "Right. Components without outer margins fit any layout; the parent owns the spacing.",
                "Specificity overrides add to the problem and must be repeated in each new context.",
                "Padding changes the card's own size and background area; the parent still cannot control spacing.",
              ],
              explain: "Parents own the space between children via gap; components set no outer margins.",
            },
          ],
          takeaways: [
            "Five primitives (stack, cluster, sidebar, switcher, grid) cover most arrangements.",
            "Type primitive props as token names so the spacing scale is enforced.",
            "Components have no outer margin; parent primitives own the gaps.",
            "Compose primitives instead of writing one-off layout CSS.",
          ],
        },
        {
          id: "container-queries-subgrid",
          title: "Container queries, subgrid and breakpoint strategy",
          objectives: [
            "Make a component respond to its container with @container",
            "Align nested content across cards with subgrid",
            "Choose between breakpoint tokens and content-out breakpoints",
          ],
          body: `Intrinsic layout handles many cases, but sometimes a component needs a genuinely different design at different sizes: a journey card that shows times stacked when narrow, and in a row with a map thumbnail when wide. Media queries answer the wrong question (how big is the screen?). **Container queries** answer the right one: how big is the space this component was given?

## Container queries

First mark an ancestor as a **query container**, then write rules for the component based on that container's size:

\`\`\`css
/* file: journey-card.css */
.journey-card-wrapper {
  container-type: inline-size;
  container-name: journey;
}

.journey-card { display: grid; gap: var(--space-3); }
.journey-card__map { display: none; } /* shown when there is room */

@container journey (min-width: 32rem) {
  .journey-card {
    grid-template-columns: 1fr auto;
    align-items: center;
  }
  .journey-card__map { display: block; }
}

.journey-card__title { font-size: clamp(1rem, 0.9rem + 1.5cqi, 1.375rem); }
\`\`\`

Key points:

- \`container-type: inline-size\` lets the element be queried on its inline size (width in horizontal writing). It also applies **size containment** in that direction, so the container's width can no longer depend on its children. That is why you put it on a wrapper, not on the component itself.
- \`container-name\` lets a rule target a specific ancestor rather than the nearest container.
- **Container query units** such as \`cqi\` (1% of the container's inline size) let sizes scale with the container, as \`vw\` does with the viewport. The zoom advice for fluid type still applies: keep a rem part.

Now the same card works in the full-width results list, in a narrow "saved journeys" sidebar and in a dialog, without the card knowing which.

**Try it yourself.** Write the CSS that turns this rule into a container query, then compare it with the example above:

\`\`\`css
@media (min-width: 768px) {
  .stop-card { grid-template-columns: 1fr auto; }
}
\`\`\`

You need a wrapper with a \`container-type\`, and an \`@container\` rule with a width in rem. Choose the width from the card's content: 768px described the screen, not the card.

:::note Version note
Container size queries (\`@container\` with \`container-type\`) are Baseline Widely available: they have worked across the core browsers since February 2023, with MDN noting that some parts have varying support. Container *style* queries are a separate feature; check their MDN support before relying on them.
:::

## Subgrid

Cards in a grid often have parts of different lengths: one title wraps to two lines, so its price sits lower than its neighbours'. **Subgrid** lets each card adopt the rows of the parent grid, so matching parts line up across cards:

\`\`\`css
/* file: fare-cards.css */
.fare-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(14rem, 100%), 1fr));
  gap: var(--space-4);
}
.fare-card {
  display: grid;
  grid-row: span 3;               /* title, details, price */
  grid-template-rows: subgrid;    /* share the parent's row sizes */
  gap: var(--space-2);
}
\`\`\`

Each card spans three rows of the parent and uses those rows for its own title, details and price. The tallest title in a row of cards sets the height for all of them, so prices align.

:::note Version note
Subgrid is Baseline Widely available, across the core browsers since September 2023.
:::

## Breakpoints: tokens or content-out?

Page-level layout still needs some media queries. There are two schools:

**Breakpoint tokens** define a small, shared set of widths (\`bp-medium: 48rem\`, \`bp-wide: 72rem\`). They make cross-team design reviews easier because everyone designs for the same few sizes.

**Content-out breakpoints** add a breakpoint wherever the content starts to look wrong, and nowhere else. They fit the content better but are harder to coordinate.

Many systems combine them: a few shared tokens for page-level layout, and container queries or intrinsic rules, sized by content, inside components.

:::warning Misconception: breakpoint tokens can be custom properties
\`@media (min-width: var(--bp-medium))\` does **not** work: custom properties cannot be used in media query conditions. Breakpoint tokens have to be written into the CSS at build time by your token pipeline, or kept as a documented constant. Use rem or em for breakpoints, so that they respond to users' font-size settings.
:::

## Choosing the tool

| Need | Tool |
|---|---|
| Items that fill available space | Intrinsic grid or flex rules |
| A component whose design changes with its space | Container query |
| Aligning parts across sibling cards | Subgrid |
| Page regions that rearrange at screen sizes | Media query with shared breakpoints |`,
          keyTerms: [
            { term: "Query container", definition: "An element with container-type set, whose size its descendants' @container rules can test." },
            { term: "cqi", definition: "A container query unit equal to 1% of the query container's inline size." },
            { term: "Subgrid", definition: "A grid-template value that lets a nested grid use its parent grid's tracks." },
          ],
          resources: [
            { title: "Container queries (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries", note: "Guide to container size queries and units" },
            { title: "@container (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@container", note: "Reference and Baseline status" },
            { title: "Subgrid (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Subgrid", note: "Guide and Baseline status" },
          ],
          exercise: {
            type: "order",
            title: "Convert a card to container queries",
            prompt: "A journey card switches layout with `@media (min-width: 768px)`, and breaks in the narrow saved-journeys sidebar. Put the steps of converting it to a container query in order.",
            items: [
              "Wrap the card in an element that will act as its container",
              "Give the wrapper container-type: inline-size and a container-name",
              "Resize the new container to find the width at which the wide layout starts to work",
              "Rewrite the media query as @container with that width in rem",
              "Test the card in the results list, the sidebar and a dialog",
            ],
            explain: "The container must exist (on a wrapper, because of size containment) before you can query it. Choose the threshold from the content, express it in rem, and finally test every context the card is used in.",
          },
          check: [
            {
              type: "single",
              prompt: "A developer adds `container-type: inline-size` directly to a card whose width should shrink-wrap its content. The card collapses. What went wrong?",
              options: [
                "Inline-size containment stops its width depending on children",
                "container-type requires the element to be a grid container",
                "The card also needs a container-name before any rules apply",
                "Container queries are ignored unless a media query also matches",
              ],
              answer: 0,
              feedback: [
                "Right. Size containment means the container cannot be sized by its contents, so put it on a wrapper whose width comes from the layout.",
                "Any element can be a query container; it does not need to be a grid.",
                "A name is optional: unnamed rules query the nearest container.",
                "Container queries work independently of media queries.",
              ],
              explain: "Query containers have size containment; place container-type on a wrapper whose size comes from outside.",
            },
          ],
          takeaways: [
            "Container queries let components respond to the space they are given.",
            "Put container-type on a wrapper, because it applies size containment.",
            "Subgrid aligns matching parts across sibling cards.",
            "Custom properties cannot be used in media query conditions; breakpoint tokens are built in.",
          ],
        },
        {
          id: "responsive-images-media",
          title: "Responsive images and media",
          objectives: [
            "Write srcset and sizes so the browser can choose the right file",
            "Use picture for format fallbacks and art direction",
            "Reserve space for media to prevent layout shift",
          ],
          body: `Images are often the heaviest part of a page, and a design system usually ships the components that display them: hero banners, cards with thumbnails, avatars. Getting their markup right once in a component improves performance and accessibility everywhere it is used.

## srcset and sizes: let the browser choose

A single \`src\` forces every device to download the same file. With \`srcset\` you list several widths of the same image, and with \`sizes\` you tell the browser how wide the image will be displayed. The browser then picks the smallest file that looks sharp at the device's pixel density.

\`\`\`html
<!-- file: station-card.html -->
<img
  src="harbour-road-800.jpg"
  srcset="harbour-road-400.jpg 400w, harbour-road-800.jpg 800w, harbour-road-1600.jpg 1600w"
  sizes="(min-width: 60rem) 30rem, 100vw"
  width="1600" height="900"
  alt="Harbour Road station entrance with a step-free ramp beside the stairs"
  loading="lazy">
\`\`\`

- \`400w\` means "this file is 400 pixels wide". It describes the file, not the display.
- \`sizes\` says: on screens at least 60rem wide the image is displayed 30rem wide; otherwise it fills the viewport width. On a phone 400 CSS px wide with a 2× display, the browser needs about 800 real pixels and picks the 800w file.
- \`src\` remains as the fallback.

:::warning Misconception: sizes is optional decoration
Without \`sizes\`, the browser assumes the image is displayed at \`100vw\`. A thumbnail shown 10rem wide on a desktop would then download the 1600w file. A wrong or missing \`sizes\` quietly defeats the whole point of \`srcset\`. In a component, derive \`sizes\` from the layout the component actually uses.
:::

For images displayed at a fixed size, such as a 48px avatar, use **density descriptors** instead: \`srcset="avatar-48.png 1x, avatar-96.png 2x"\`.

## picture: formats and art direction

\`<picture>\` wraps an \`<img>\` and offers alternative sources. The browser uses the first \`<source>\` that matches, and falls back to the \`<img>\`:

\`\`\`html
<!-- file: hero.html -->
<picture>
  <source type="image/avif" srcset="hero-800.avif 800w, hero-1600.avif 1600w" sizes="100vw">
  <source type="image/webp" srcset="hero-800.webp 800w, hero-1600.webp 1600w" sizes="100vw">
  <img src="hero-1600.jpg" srcset="hero-800.jpg 800w, hero-1600.jpg 1600w" sizes="100vw"
       width="1600" height="700" alt="A tram crossing the river bridge at dusk">
</picture>
\`\`\`

- \`type\` offers newer, smaller formats to browsers that support them.
- \`media\` on a \`<source>\` enables **art direction**: a tightly cropped image on small screens and a wide one on large screens, not just the same picture at different resolutions.
- The \`<img>\` inside is required. It carries the \`alt\`, the dimensions and the fallback.

## Reserving space

When an image loads without known dimensions, the content below it jumps down: a **layout shift**, which is disorienting and can cause mis-taps. Give every image \`width\` and \`height\` attributes with its intrinsic size. Browsers use them to compute an aspect ratio and reserve the right space even when CSS makes the image fluid:

\`\`\`css
/* file: media.css */
img, video { max-inline-size: 100%; block-size: auto; }
.card__thumb { aspect-ratio: 16 / 9; object-fit: cover; inline-size: 100%; }
\`\`\`

\`aspect-ratio\` with \`object-fit: cover\` gives every card thumbnail the same shape whatever the source image, which keeps grids tidy.

## Loading priorities

\`loading="lazy"\` delays off-screen images until the user scrolls near them. It is right for thumbnails further down the page and **wrong for the main hero image**, which is often the page's largest content and should load as early as possible. Performance is covered in depth in [Web Accessibility and Performance Engineering](#/course/web-accessibility-performance).

## Alternative text is part of the component API

An image component should make \`alt\` a **required** prop. Decorative images get \`alt=""\` explicitly, which tells screen readers to skip them; informative images describe what matters in context. For video, the component should support caption tracks (\`<track kind="captions">\`) from the start.`,
          keyTerms: [
            { term: "Width descriptor", definition: "A value such as 800w in srcset that states a file's intrinsic width in pixels." },
            { term: "sizes", definition: "An attribute that tells the browser how wide an image will be displayed at different viewport sizes." },
            { term: "Art direction", definition: "Serving differently cropped or composed images at different sizes using picture and media." },
          ],
          resources: [
            { title: "Responsive images (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images", note: "srcset, sizes and picture explained" },
            { title: "Images tutorial (W3C WAI)", url: "https://www.w3.org/WAI/tutorials/images/", note: "Writing alternative text for different kinds of image" },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Build a responsive hero image",
            prompt: `The Kestrel Valley home page hero is a single large JPEG with no alternative text, and it is lazy-loaded even though it is the first thing users see.

Rewrite it so that:

- It is a \`<picture>\` with an AVIF \`<source>\` and a WebP \`<source>\`, each with a \`srcset\`.
- The \`<img>\` has a \`srcset\` that includes an \`800w\` and a \`1600w\` file, and a non-empty \`sizes\` attribute.
- The \`<img>\` has \`width\` and \`height\` attributes and a non-empty \`alt\` that describes the scene.
- The hero is **not** lazy-loaded.`,
            starter: `<section class="hero">
  <img src="hero-1600.jpg" loading="lazy">
  <h1>Getting around the valley, together</h1>
</section>`,
            solution: `<section class="hero">
  <picture>
    <source type="image/avif" srcset="hero-800.avif 800w, hero-1600.avif 1600w" sizes="100vw">
    <source type="image/webp" srcset="hero-800.webp 800w, hero-1600.webp 1600w" sizes="100vw">
    <img src="hero-1600.jpg"
         srcset="hero-800.jpg 800w, hero-1600.jpg 1600w"
         sizes="100vw"
         width="1600" height="700"
         alt="A tram crossing the river bridge at dusk">
  </picture>
  <h1>Getting around the valley, together</h1>
</section>`,
            checks: [
              { description: "An AVIF source with a srcset", selector: "picture source[type='image/avif']", attr: { name: "srcset", nonEmpty: true } },
              { description: "A WebP source with a srcset", selector: "picture source[type='image/webp']", attr: { name: "srcset", nonEmpty: true } },
              { description: "The img is inside the picture and has non-empty alt text", selector: "picture img", attr: { name: "alt", nonEmpty: true } },
              { description: "The img srcset includes an 800w file", selector: "picture img[srcset*='800w']" },
              { description: "The img srcset includes a 1600w file", selector: "picture img[srcset*='1600w']" },
              { description: "The img has a non-empty sizes attribute", selector: "picture img", attr: { name: "sizes", nonEmpty: true } },
              { description: "The img has width and height to reserve space", selector: "picture img[width][height]" },
              { description: "The hero image is not lazy-loaded", selector: "img[loading='lazy']", min: 0, max: 0 },
            ],
            hints: [
              "Sources go inside <picture> before the <img>.",
              "Width descriptors look like 'hero-800.jpg 800w', separated by commas.",
              "Remove loading=\"lazy\" from the hero: it is the first thing users see.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A thumbnail component displays images 10rem wide on desktop, with `srcset` listing 320w, 640w and 1600w files but no `sizes`. What happens on a wide desktop screen?",
              options: [
                "The browser assumes 100vw and may fetch the 1600w file",
                "The browser measures the rendered thumbnail and picks the 320w file",
                "The srcset is ignored and the src file downloads instead",
                "The browser downloads all three files and keeps the sharpest one",
              ],
              answer: 0,
              feedback: [
                "Right. Without sizes, the default is 100vw, so the browser chooses a file for a full-width image.",
                "Browsers choose before layout, so they rely on sizes rather than measuring the rendered image.",
                "With w descriptors, srcset is still used; the missing sizes just defaults to 100vw.",
                "The browser picks one candidate; it does not download every file.",
              ],
              explain: "sizes tells the browser the display width before layout; without it, the browser assumes the full viewport width.",
            },
          ],
          takeaways: [
            "srcset with w descriptors plus an accurate sizes lets the browser pick the right file.",
            "picture offers modern formats and art direction, with img as the required fallback.",
            "width and height attributes reserve space and prevent layout shift.",
            "Do not lazy-load the hero image, and make alt a required prop of image components.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "The same card list appears in a full-width results page and in a 320px sidebar on desktop. It uses `@media (min-width: 64rem)` to switch from one to three columns, and in the sidebar the three columns are unreadably narrow.",
            prompt: "Which change fixes the sidebar without breaking the results page?",
            options: [
              "Add a second media query for screens wider than 80rem",
              "Hide the card list in the sidebar on desktop screens",
              "Use an auto-fit grid with minmax(min(15rem, 100%), 1fr)",
              "Give the sidebar version a separate class with one column",
            ],
            answer: 2,
            feedback: [
              "Another viewport query still cannot tell how wide the sidebar is.",
              "Hiding content removes information from users instead of fixing the layout.",
              "Right. The intrinsic grid responds to the space it actually has, in both places.",
              "A per-context class works once but must be repeated for every new placement.",
            ],
            explain: "Components should respond to their own space; intrinsic rules or container queries do that, viewport media queries do not.",
          },
          {
            type: "fill",
            prompt: "To let descendants query an element's width with @container, without also containing its height, set the element's container-type to ____.",
            accept: ["inline-size"],
            explain: "container-type: inline-size makes the element a query container for its inline size (its width in horizontal writing).",
          },
          {
            type: "debug",
            language: "html",
            prompt: "This responsive image always downloads a file sized for the full viewport, although it is displayed in a narrow column. Click the line with the bug.",
            code: `<img
  src="depot-800.jpg"
  srcset="depot-400.jpg 400w, depot-800.jpg 800w, depot-1600.jpg 1600w"
  sizes="100vw"
  width="1600" height="900"
  alt="Bus depot at night">`,
            answerLine: 4,
            fix: `  sizes="(min-width: 60rem) 20rem, 100vw"`,
            explain: "sizes claims the image is always as wide as the viewport, so the browser picks a large file. It should describe the real display width in each layout.",
          },
          {
            type: "single",
            prompt: "A fare list puts three cards side by side. Their titles wrap to different numbers of lines, so the prices sit at different heights. Which technique aligns the prices?",
            options: [
              "Give each card a fixed height in rem",
              "Make each card a subgrid spanning the parent's rows",
              "Truncate titles to one line with text-overflow: ellipsis",
              "Put each card in its own container query wrapper",
            ],
            answer: 1,
            feedback: [
              "A fixed height breaks when content or text size grows, and clips long titles.",
              "Right. Subgrid shares row sizes across cards, so the tallest title sets the row for all.",
              "Truncation hides information and can hide the difference between two fares.",
              "Container queries change a card's design by its width; they do not align parts across cards.",
            ],
            explain: "Subgrid lets sibling cards share the parent grid's rows, aligning matching parts.",
          },
          {
            type: "order",
            prompt: "Order these layout tools from the most local (inside one component) to the most global (whole page).",
            items: [
              "Flex-wrap rules inside a button group",
              "A container query that changes a card's design",
              "An auto-fit grid of cards in a content region",
              "A media query that rearranges the page's main regions",
            ],
            explain: "Intrinsic rules work inside components; container queries respond to a component's own space; grids arrange groups of components; media queries are for page-level regions.",
          },
          {
            type: "short",
            prompt: "Explain why a design system's card component should not set its own outer margin, and what should provide the spacing instead.",
            modelAnswer: "An outer margin assumes the card knows its context, but the same card is used in grids, stacks, sidebars and dialogs where different spacing is needed, so teams end up fighting the margin with overrides. The card should have no outer margin, and the parent layout primitive (a stack, cluster or grid) should provide spacing with gap, using spacing tokens.",
            keyPoints: [
              "An outer margin is wrong in at least some of the contexts the card is used in",
              "Overrides to remove it add specificity and repeated code",
              "The parent layout primitive should own spacing through gap and tokens",
            ],
          },
        ],
      },
    },
    {
      id: "components-and-styling",
      title: "Components and maintainable styling",
      summary: "Design component APIs, organise CSS with cascade layers and custom properties, specify every interaction state, and build accessible patterns on native HTML.",
      lessons: [
        {
          id: "component-api-design",
          title: "Designing component APIs",
          objectives: [
            "Choose props for variants, sizes and states that prevent impossible combinations",
            "Use slots and composition instead of ever-growing configuration",
            "Keep naming consistent across a component library",
          ],
          body: `A component's **API** is everything a consumer can pass to it: props, children, and the CSS hooks it exposes. Designers face the same question in a design tool, where the API is the component's properties and variants. A good API makes the right thing easy and the wrong thing impossible, or at least obviously wrong.

## Variants, sizes and states

Most components vary along a few independent **axes**:

- **Variant** (or intent): what the component means. Primary, secondary, danger.
- **Size**: how big it is. Medium, large.
- **State**: what is happening now. Disabled, loading, invalid, pressed.

Model each axis as **one prop with a fixed set of values**, not as separate booleans:

\`\`\`typescript
// A boolean per variant allows impossible states:
// <Button primary danger> - which one wins?
type BadButtonProps = { primary?: boolean; secondary?: boolean; danger?: boolean };

// One prop per axis makes them impossible:
type GoodButtonProps = { variant?: "primary" | "secondary" | "danger"; size?: "medium" | "large" };
\`\`\`

The same applies in design tools: one "Variant" property with three values is easier to use than three on/off toggles that can contradict each other.

## Making invalid combinations unrepresentable

Some rules span props. An icon-only button has no visible text, so it **must** have an accessible name. With TypeScript, the API can require it:

\`\`\`typescript
// file: Button.tsx
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "danger";
type Size = "medium" | "large";

type CommonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "aria-label" | "className"> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
};

type TextButtonProps = CommonProps & { children: ReactNode; icon?: ReactNode; label?: never };
type IconButtonProps = CommonProps & { children?: never; icon: ReactNode; label: string };
export type ButtonProps = TextButtonProps | IconButtonProps;

export function Button(props: ButtonProps) {
  const {
    variant = "primary", size = "medium", loading = false, icon, label, children,
    type = "button", onClick, "aria-disabled": ariaDisabled, ...rest
  } = props;
  const blocked = loading || ariaDisabled === true || ariaDisabled === "true";
  return (
    <button
      {...rest}
      type={type}
      className={"button button--" + variant + " button--" + size}
      aria-label={label && loading ? label + " (loading)" : label}
      aria-disabled={blocked || undefined}
      onClick={blocked ? (event) => event.preventDefault() : onClick}
    >
      {icon}
      {children}
      {loading && !label ? <span className="visually-hidden"> (loading)</span> : null}
    </button>
  );
}
\`\`\`

\`\`\`typescript
// file: ButtonExamples.tsx
import { Button } from "./Button";

const CloseIcon = () => <svg aria-hidden="true" width="16" height="16" />;

export function ButtonExamples() {
  return (
    <>
      <Button variant="danger">Cancel ticket</Button>
      <Button icon={<CloseIcon />} label="Close journey details" />
      {/* @ts-expect-error an icon-only button must have a label */}
      <Button icon={<CloseIcon />} />
    </>
  );
}
\`\`\`

Details worth copying:

- **\`type\` defaults to \`"button"\`.** A native \`<button>\` inside a form defaults to \`submit\`, which surprises people when a "Show details" button submits a form.
- **Native attributes pass through** with \`...rest\`, so consumers can set \`form\`, \`name\` or \`aria-describedby\` without the library adding a prop for each. \`aria-label\` is the exception: use \`label\` on icon-only buttons. TypeScript does not flag undeclared hyphenated attributes in JSX, and this component overwrites \`aria-label\`, so one passed directly is silently ignored. \`className\` is left out on purpose, so passing it is a type error: use the public CSS hooks instead.
- **Loading keeps the button focusable.** It sets \`aria-disabled\` and ignores clicks, rather than using \`disabled\`, which would drop keyboard focus from a button the user just pressed. An \`aria-disabled\` passed by the consumer blocks clicks in the same way.
- **The loading state is announced for icon-only buttons too.** \`aria-label\` replaces the button's content as its accessible name, so hidden text inside would never be read. The label itself has to change.

## Slots and composition

Configuration props grow without limit: \`title\`, \`subtitle\`, \`titleIcon\`, \`showCloseButton\`, \`footerAlign\`... Each new need adds a prop. **Slots** accept content instead: \`children\`, or named slots such as \`icon\`, \`actions\` or \`footer\`. **Composition** goes further and splits a complex component into parts that consumers arrange:

\`\`\`typescript
// Configuration: every layout decision is a prop
// <Card title="Harbour Road" subtitle="Step-free" image={...} actions={[...]} />

// Composition: consumers arrange the parts, the system styles them
// <Card>
//   <Card.Media src="..." alt="..." />
//   <Card.Title>Harbour Road</Card.Title>
//   <Card.Actions><Button>Plan journey</Button></Card.Actions>
// </Card>
\`\`\`

Composition is more flexible but gives consumers more ways to build something off-pattern. A common balance: configuration props for small, strict components (button, badge), composition for containers (card, dialog, table).

:::warning Misconception: more props means a more reusable component
Every prop is a promise you must test, document and support across versions. A component with 40 props has a huge number of combinations, most untested. Prefer fewer props, slots for content, and separate components when the behaviour is genuinely different. Removing a prop later is a breaking change, so adding one deserves real scrutiny.
:::

## Naming consistency

Use the same prop name for the same idea in every component: if Button uses \`size="large"\`, Input must not use \`big\`. Keep a short API glossary (variant, size, tone, disabled, invalid) in the system's contribution guide and review new components against it. Consistent names make the library learnable, as consistent visuals make products learnable. For deeper patterns in React component APIs and state, see [Advanced React and State Management](#/course/advanced-react-state-management).`,
          keyTerms: [
            { term: "Component API", definition: "Everything a consumer can pass to or customise on a component: props, slots and exposed CSS hooks." },
            { term: "Slot", definition: "A place where a component accepts content from its consumer, such as children or an icon prop." },
            { term: "Composition", definition: "Building a complex component from smaller parts that consumers arrange themselves." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Validate component props",
            prompt: `The documentation site checks examples against each component's spec. Write \`validateProps(spec, props)\` that returns an array of error strings (empty when the props are valid).

A spec looks like:

\`\`\`javascript
{
  variant: { values: ["primary", "secondary", "danger"] },
  size: { values: ["medium", "large"] },
  label: { required: true },
}
\`\`\`

Rules, checked in this order:

1. For each key in \`props\` (in order): if it is not in \`spec\`, add \`Unknown prop "KEY"\`. If the spec entry has \`values\` and the value is not one of them, add \`Invalid value "VALUE" for KEY\`.
2. Then for each key in \`spec\` (in order) with \`required: true\` that is missing from \`props\`, add \`Missing required prop "KEY"\`.`,
            starter: `function validateProps(spec, props) {
  const errors = [];
  for (const key of Object.keys(props)) {
    if (!spec[key].values.includes(props[key])) {
      errors.push("Invalid value for " + key);
    }
  }
  return errors;
}`,
            solution: `function validateProps(spec, props) {
  const errors = [];
  for (const key of Object.keys(props)) {
    const rule = spec[key];
    if (!rule) {
      errors.push('Unknown prop "' + key + '"');
    } else if (rule.values && !rule.values.includes(props[key])) {
      errors.push('Invalid value "' + props[key] + '" for ' + key);
    }
  }
  for (const key of Object.keys(spec)) {
    if (spec[key].required && !(key in props)) {
      errors.push('Missing required prop "' + key + '"');
    }
  }
  return errors;
}`,
            tests: [
              { name: "valid props give no errors", check: `validateProps({ variant: { values: ["primary", "danger"] }, label: { required: true } }, { variant: "danger", label: "Close" }).length === 0` },
              { name: "reports an invalid value", check: `JSON.stringify(validateProps({ size: { values: ["medium", "large"] } }, { size: "small" })) === JSON.stringify(['Invalid value "small" for size'])` },
              { name: "reports an unknown prop", check: `JSON.stringify(validateProps({ size: { values: ["medium"] } }, { colour: "red" })) === JSON.stringify(['Unknown prop "colour"'])` },
              { name: "reports a missing required prop", check: `JSON.stringify(validateProps({ label: { required: true } }, {})) === JSON.stringify(['Missing required prop "label"'])` },
              { name: "props without a values list accept anything", check: `validateProps({ label: { required: true } }, { label: "Anything at all" }).length === 0` },
              { name: "reports errors in the documented order", check: `JSON.stringify(validateProps({ variant: { values: ["primary"] }, label: { required: true } }, { variant: "ghost", tone: "x" })) === JSON.stringify(['Invalid value "ghost" for variant', 'Unknown prop "tone"', 'Missing required prop "label"'])` },
            ],
            hints: [
              "Look up the rule with spec[key] first, and handle the case where it is undefined.",
              "Only check values when the rule has a values array.",
              "Use the in operator to test whether a required key is present in props.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "An Alert component has boolean props `info`, `warning` and `error`. Bug reports show alerts rendered with two of them set. What API change prevents this?",
              options: [
                "Replace the booleans with one tone prop accepting info, warning or error",
                "Document that the three booleans must not be combined",
                "Add a runtime warning when two booleans are true together",
                "Let the last boolean prop in the JSX win when several are set",
              ],
              answer: 0,
              feedback: [
                "Right. One prop with a fixed set of values makes the contradictory state impossible to express.",
                "Documentation helps, but the impossible state can still be written and shipped.",
                "A warning detects the mistake after it is written; a union type prevents it.",
                "Silent precedence hides the bug and depends on prop order, which is fragile.",
              ],
              explain: "Model each axis as one prop with a set of values, so contradictory combinations cannot be expressed.",
            },
          ],
          takeaways: [
            "Model variant, size and state as single props with fixed values.",
            "Use types to make invalid combinations, such as unnamed icon buttons, unrepresentable.",
            "Prefer slots and composition to an ever-growing list of configuration props.",
            "Use the same prop names for the same ideas across the library.",
          ],
        },
        {
          id: "css-architecture-cascade-layers",
          title: "CSS architecture: cascade layers, specificity and public custom properties",
          objectives: [
            "Order a system's styles with @layer so specificity stops deciding conflicts",
            "Use :where() to write zero-specificity defaults",
            "Expose custom properties as a component's public styling API",
          ],
          body: `A design system's CSS is used inside other people's applications. If its selectors are too strong, consumers cannot adjust anything without \`!important\`. If they are too weak, the app's global styles break the components. Cascade layers, zero-specificity selectors and custom properties give you precise control over who wins.

## The problem with specificity wars

Without a plan, conflicts are decided by **specificity**: IDs beat classes, classes beat elements, and more selectors beat fewer. Teams then escalate: \`.app .sidebar .button\` to beat \`.button\`, then \`#main .button\`, then \`!important\`. Each fix makes the next one harder.

## Cascade layers

\`@layer\` lets you put styles into named layers whose **order**, not specificity, decides conflicts between layers:

\`\`\`css
/* file: system.css */
@layer reset, tokens, base, layouts, components, utilities;

@layer reset {
  *, *::before, *::after { box-sizing: border-box; }
}
@layer base {
  :where(a) { color: var(--color-text-link); }
}
@layer components {
  .button { background: var(--button-background, var(--color-action-background)); }
}
@layer utilities {
  .visually-hidden {
    position: absolute; inline-size: 1px; block-size: 1px;
    overflow: hidden; clip-path: inset(50%); white-space: nowrap;
  }
}
\`\`\`

The rules that matter:

- **Later layers win** over earlier ones for normal declarations, whatever the specificity. A single class in \`utilities\` beats an ID selector in \`base\`.
- **Within a layer**, normal specificity and source order apply.
- **Unlayered styles beat all layered styles** for normal declarations. An app's ordinary CSS, written outside any layer, overrides the whole system without specificity tricks.
- **\`!important\` reverses the order**: important declarations in earlier layers beat important ones in later layers, and layered important declarations beat unlayered ones. That is useful for resets that must hold, and a reason to keep \`!important\` rare.

Declaring the order once at the top (\`@layer reset, tokens, ...;\`) means it does not matter in which order files load.

:::note Version note
\`@layer\` is Baseline Widely available: it has worked across the core browsers since March 2022.
:::

:::warning Misconception: put the system in a high layer so it always wins
A system should usually sit in **low** layers, so that product teams can override it with ordinary, unlayered CSS when they have a good reason. If the system always wins, teams reach for \`!important\` and the problem returns. Make overriding possible, and make it visible in code review.
:::

## :where() for weightless defaults

\`:where()\` matches like \`:is()\` but contributes **zero specificity**. Later layers beat base styles anyway, but inside one layer specificity still counts. There, defaults written with \`:where()\` are easy to override, even with a single element selector:

\`\`\`css
@layer base {
  :where(button, input, select) { font: inherit; }
  :where(ul[role="list"]) { list-style: none; padding: 0; }
}
\`\`\`

By contrast, \`:is()\` takes the specificity of its most specific argument, so \`:is(#nav, .menu) a\` is as strong as an ID selector.

## Custom properties as a public API

Custom properties cross component boundaries and inherit, so they make excellent **styling hooks**. Decide which ones are public, document them like props, and keep the rest private:

\`\`\`css
/* file: button.css */
@layer components {
  .button {
    /* Public hooks: documented and versioned */
    --_bg: var(--button-background, var(--color-action-background));
    --_radius: var(--button-radius, var(--radius-control));

    background: var(--_bg);
    border-radius: var(--_radius);
    min-block-size: var(--size-control-min);
  }
}

/* A consumer adjusts one instance through the public hook */
.checkout .button { --button-radius: var(--radius-full); }
\`\`\`

The fallback chain \`var(--button-radius, var(--radius-control))\` reads: use the consumer's value if they set one, otherwise the system default. The \`--_\` prefix is a naming convention for private properties that consumers should not set. Renaming a public hook is a **breaking change** and needs a major version, exactly like renaming a prop.

## Scoping strategies

Layers solve priority. You still need to stop class names colliding:

- **Naming conventions** prefix and structure class names (\`.kv-button\`, \`.kv-card__title\`). Simple and tool-free, but they rely on discipline.
- **CSS Modules** and similar build tools rewrite class names so they are unique per file.
- **Shadow DOM** in web components encapsulates styles completely; only custom properties and explicitly exposed parts get in.
- The CSS \`@scope\` rule limits selectors to a subtree. Check its current Baseline status on MDN before relying on it.

Pick one approach for the whole system and document it, because mixing them makes overrides unpredictable.`,
          keyTerms: [
            { term: "Cascade layer", definition: "A named group of styles whose priority is set by layer order, declared with @layer." },
            { term: ":where()", definition: "A selector function that matches its arguments with zero specificity." },
            { term: "Styling hook", definition: "A documented custom property that consumers may set to adjust a component." },
          ],
          resources: [
            { title: "@layer (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer", note: "Syntax, ordering rules and Baseline status" },
            { title: ":where() (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/:where", note: "Zero-specificity matching" },
          ],
          exercise: {
            type: "predict",
            title: "Who wins the cascade?",
            language: "css",
            prompt: "The page contains `<div class=\"legacy\"><button id=\"pay\" class=\"button text-yellow\">Pay</button></div>`. What colour is the button's text? Answer with the colour keyword.",
            code: `@layer reset, base, components, utilities;

@layer components {
  .button { color: white; }
}
@layer base {
  button#pay.button { color: black; }
}
@layer utilities {
  .text-yellow { color: yellow; }
}

.legacy .button { color: red; }`,
            accept: ["red"],
            explain: "The last rule is unlayered, and unlayered normal declarations beat every layered one, whatever the specificity. Among the layers, utilities (yellow) would beat base and components, but the unlayered rule wins overall.",
          },
          check: [
            {
              type: "single",
              prompt: "The system's base layer sets `a { color: var(--color-text-link); }`. A product team's `.footer-link` class in the components layer must override it. Which base selector makes that easiest everywhere?",
              options: [
                "`:where(a)` with zero specificity",
                "`:is(a, .link)` covering both cases",
                "`html body a` for a firmer default",
                "`a:not(.footer-link)` to exclude the class",
              ],
              answer: 0,
              feedback: [
                "Right. The components layer beats base whatever the selector, but `:where()` also keeps the default easy to override inside the base layer itself, where layer order does not help.",
                "Layer order still lets `.footer-link` win, but `:is()` takes the specificity of its strongest argument, here a class. Other rules inside the base layer then find it harder to override.",
                "Layer order still lets `.footer-link` win, but the longer selector beats simpler element rules inside the base layer, the opposite of what you want for defaults.",
                "Layer order already lets `.footer-link` win, so the exclusion adds nothing but specificity: `:not()` counts the class inside it.",
              ],
              explain: "Layer order settles conflicts between layers. Within a layer, specificity still counts, so write defaults with :where() to keep them easy to override there too.",
            },
          ],
          takeaways: [
            "Layer order, declared once, decides conflicts between layers; unlayered styles beat layered ones.",
            "Keep the system in low layers so consumers can override it without !important.",
            "Use :where() for zero-specificity defaults.",
            "Treat documented custom properties as public API; renaming one is a breaking change.",
          ],
        },
        {
          id: "interaction-states-and-motion",
          title: "Interaction states and motion",
          objectives: [
            "Specify every interaction state a component needs",
            "Implement focus, disabled, loading and error states accessibly",
            "Apply motion tokens and honour reduced-motion preferences",
          ],
          body: `A component is not finished when its default state looks right. Users meet it while hovering, tabbing, pressing, waiting and making mistakes. The fundamentals of states and feedback are in [UI/UX Design Fundamentals](#/course/uiux-fundamentals); in a system, every state must be **specified, tokenised and tested** once, so every product inherits it.

## The state matrix

Document each component with a matrix of states against variants:

| State | How it is triggered | What must change |
|---|---|---|
| Hover | Pointer over the control | Subtle background change; never the only signal of interactivity |
| Focus visible | Keyboard focus (\`:focus-visible\`) | A clear outline with at least 3:1 contrast against adjacent colours |
| Active | Being pressed | Brief darker or inset look |
| Disabled | Action not available | Reduced emphasis, still readable, with the reason explained nearby |
| Loading | Action in progress | Progress shown, repeat activation blocked, status announced |
| Invalid | Value fails validation | Error colour plus an icon or text, never colour alone |
| Selected or pressed | Toggle is on | Visible and announced with \`aria-pressed\` or \`aria-selected\` |

Designers draw every cell; engineers implement every cell; tests check every cell. Missing cells are where inconsistency creeps back in.

## Focus

\`:focus-visible\` shows focus styles when the browser decides focus should be visible, typically for keyboard users, but not after a mouse click on a button. Never remove outlines without a replacement.

\`\`\`css
/* file: states.css */
@layer components {
  .button:focus-visible {
    outline: 3px solid var(--color-focus-ring);
    outline-offset: 2px;
  }
  .button:hover:not([aria-disabled="true"]) {
    background: var(--button-background-hover, var(--color-action-background-hover));
  }
  .button[aria-disabled="true"] { opacity: 0.6; cursor: not-allowed; }
  .field__input[aria-invalid="true"] { border-color: var(--color-border-danger); }
}
\`\`\`

WCAG 2.2 sets several focus-related requirements: 2.4.7 **Focus Visible** (AA); 2.4.11 **Focus Not Obscured (Minimum)** (AA, new in 2.2), which means a focused element must not be entirely hidden by things like sticky headers or cookie banners; and 2.4.13 **Focus Appearance** (AAA, also new), which sets size and contrast expectations for the indicator itself. Sticky headers in your layout primitives should use \`scroll-padding-top\` so focused elements scroll clear of them.

:::note Version note
\`:focus-visible\` is Baseline Widely available; it has worked across the core browsers since March 2022. WCAG 2.2 has been a W3C Recommendation since October 2023; the current version is dated 12 December 2024.
:::

## Disabled: native or aria-disabled?

The native \`disabled\` attribute removes the control from the tab order and ignores clicks. That is right for controls that truly do not apply. But it has a cost: keyboard and screen-reader users may never discover the control or learn **why** it is unavailable.

\`aria-disabled="true"\` keeps the control focusable and announced as disabled, but **does nothing on its own**: your code must block activation, as the Button in the first lesson of this module does. Use it when users need to find the control and read why it is unavailable, and always show the reason in text.

## Loading and errors

- **Loading:** keep focus where it is, block repeat activation, and announce the outcome in a live region such as \`<p role="status">\` ("Ticket booked"). A spinner alone tells screen-reader users nothing.
- **Errors:** mark the field \`aria-invalid="true"\`, connect the message with \`aria-describedby\`, and write the message as content guidance says: what happened and how to fix it.

\`\`\`html
<!-- file: field-error.html -->
<label for="travel-date">Date of travel</label>
<input id="travel-date" name="date" aria-invalid="true" aria-describedby="date-error">
<p id="date-error" class="field__error">That date has passed. Enter a date that is today or later</p>
\`\`\`

## Motion

State changes are often animated. Use the motion tokens from module 2 so that every component moves with the same rhythm, and give **reduced motion** its own rules:

\`\`\`css
@layer components {
  .disclosure__panel { transition: opacity var(--duration-medium) var(--ease-standard),
                                   transform var(--duration-medium) var(--ease-standard); }
  @media (prefers-reduced-motion: reduce) {
    .disclosure__panel { transition: opacity var(--duration-fast) linear; transform: none; }
  }
}
\`\`\`

:::warning Misconception: hover states make controls discoverable
Touch screens have no hover, and keyboard users never trigger it. If a control only looks interactive on hover, many users will not find it. The default state must already look like a control; hover is an extra confirmation.
:::`,
          keyTerms: [
            { term: "State matrix", definition: "A table documenting how a component looks and behaves in every state for every variant." },
            { term: ":focus-visible", definition: "A pseudo-class that matches focused elements when the browser decides focus should be visibly indicated." },
            { term: "aria-disabled", definition: "An attribute that announces a control as disabled while keeping it focusable; activation must be blocked in code." },
          ],
          resources: [
            { title: "Understanding SC 2.4.11 Focus Not Obscured (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html", note: "New AA requirement in WCAG 2.2" },
            { title: ":focus-visible (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible", note: "Reference and Baseline status" },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Fix the ticket form's actions and error state",
            prompt: `The kiosk ticket form has problems: the Cancel control is a clickable \`<div>\`, neither button declares a \`type\`, and the date error is shown in red text only, with no programmatic link to the field.

Fix the markup so that:

- There is exactly one submit button, labelled "Buy ticket", with \`type="submit"\`.
- Cancel is a real \`<button type="button">\`.
- No \`<button>\` is missing a \`type\`, and nothing uses an \`onclick\` attribute or \`role="button"\`.
- The date input has \`aria-invalid="true"\` and \`aria-describedby="date-error"\`.
- The error message has \`id="date-error"\`.`,
            starter: `<form action="/tickets" method="post">
  <label for="travel-date">Date of travel</label>
  <input id="travel-date" name="date">
  <p class="error">Invalid date</p>
  <div class="actions">
    <button>Buy ticket</button>
    <div class="button" role="button" onclick="history.back()">Cancel</div>
  </div>
</form>`,
            solution: `<form action="/tickets" method="post">
  <label for="travel-date">Date of travel</label>
  <input id="travel-date" name="date" aria-invalid="true" aria-describedby="date-error">
  <p id="date-error" class="error">That date has passed. Enter a date that is today or later</p>
  <div class="actions">
    <button type="submit">Buy ticket</button>
    <button type="button" class="button">Cancel</button>
  </div>
</form>`,
            checks: [
              { description: "Exactly one submit button", selector: "form button[type='submit']", min: 1, max: 1 },
              { description: "The submit button is labelled Buy ticket", selector: "button[type='submit']", text: "Buy ticket" },
              { description: "Cancel is a button with type=button", selector: "button[type='button']", text: "Cancel" },
              { description: "Every button declares a type", selector: "button:not([type])", min: 0, max: 0 },
              { description: "No onclick attributes or role=button", selector: "[onclick], [role='button']", min: 0, max: 0 },
              { description: "The date input is marked invalid and described by the error", selector: "input#travel-date[aria-invalid='true'][aria-describedby='date-error']" },
              { description: "The error message has id date-error", selector: "#date-error" },
            ],
            hints: [
              "A <button> inside a form defaults to type=submit, so Cancel must say type=\"button\".",
              "aria-describedby takes the id of the element that holds the message.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A Book button is unavailable until the user selects a seat. The team uses the native `disabled` attribute. Screen-reader users report that they cannot find the Book button at all and do not know what is missing.",
              prompt: "What is the most helpful change?",
              options: [
                "Use aria-disabled, block activation and show the reason in text",
                "Keep disabled but add a tooltip explaining what is missing on hover",
                "Hide the Book button entirely until a seat has been selected",
                "Keep disabled and lower its opacity further so the state is clearer",
              ],
              answer: 0,
              feedback: [
                "Right. The button stays discoverable and announced as disabled, and the visible reason explains what to do.",
                "Disabled buttons cannot receive focus, so keyboard and touch users never see a hover tooltip.",
                "Hiding it makes the flow harder to understand: users do not know a booking step exists.",
                "Visual emphasis does not help users who cannot reach or perceive the button.",
              ],
              explain: "aria-disabled keeps a control discoverable; it must be paired with blocked activation and a visible reason.",
            },
          ],
          takeaways: [
            "Specify, implement and test a full state matrix for every component.",
            "Style :focus-visible clearly and keep focus clear of sticky elements (WCAG 2.2 SC 2.4.11).",
            "Use aria-disabled with blocked activation when users need to discover an unavailable control.",
            "Announce loading outcomes and errors in text, and replace large motion under reduced-motion settings.",
          ],
        },
        {
          id: "native-accessible-patterns",
          title: "Accessible patterns built on native elements",
          objectives: [
            "Prefer native elements over ARIA re-creations for common widgets",
            "Build disclosures with details/summary and dialogs with dialog",
            "Choose between a modal dialog and the popover attribute",
          ],
          body: `The safest accessible component is one the browser already built. Native HTML elements come with keyboard support, focus behaviour and correct semantics for assistive technology, tested across browsers. Re-creating them from \`<div>\`s and ARIA means re-implementing all of that, and every gap is a bug. Accessibility in depth is the subject of [Web Accessibility and Performance Engineering](#/course/web-accessibility-performance); this lesson is about choosing the right native foundation for system components.

The W3C's "Using ARIA" note put it as its first rule: if a native element with the semantics and behaviour you need exists, use it instead of adding ARIA to something else. That note is now a discontinued draft, and the **ARIA Authoring Practices Guide (APG)** is the maintained reference for widget patterns, but the rule still holds.

## Buttons and links

A \`<button>\` is focusable, activates with Enter and Space, and is announced as a button. A \`<div onclick>\` has none of that. Use \`<a href>\` for navigation to a new place and \`<button>\` for actions on the current page. Styling one to look like the other is fine; swapping their behaviour is not.

## Disclosure with details and summary

A disclosure shows and hides a section of content:

\`\`\`html
<!-- file: disclosure.html -->
<details class="disclosure">
  <summary>What happens to my refund?</summary>
  <p>Refunds go back to the card you paid with, usually within five working days.</p>
</details>
\`\`\`

You get a focusable toggle, Enter and Space support, and the expanded or collapsed state exposed to assistive technology, with no JavaScript. Style the marker and open state with \`details[open]\` and \`summary\` selectors. Keep the summary text short and meaningful, since it is announced as the control's name.

## Modal dialogs with dialog

\`\`\`html
<!-- file: cancel-dialog.html -->
<button type="button" id="open-cancel">Cancel ticket</button>

<dialog id="cancel-dialog" aria-labelledby="cancel-title">
  <h2 id="cancel-title">Cancel this ticket?</h2>
  <p>You will get a refund of the full fare.</p>
  <form method="dialog">
    <button type="submit" value="keep">Keep ticket</button>
    <button type="submit" value="cancel">Cancel ticket</button>
  </form>
</dialog>
\`\`\`

\`\`\`javascript
const dialog = document.getElementById("cancel-dialog");
document.getElementById("open-cancel").addEventListener("click", () => {
  dialog.returnValue = ""; // Escape can leave the last value in place, so clear it first
  dialog.showModal();
});
dialog.addEventListener("close", () => {
  if (dialog.returnValue === "cancel") {
    // call the cancellation API here
  }
});
\`\`\`

Opening with \`showModal()\` gives you a lot for free: the dialog sits in the **top layer** above everything else, the rest of the page becomes **inert** (not focusable or clickable), focus moves into the dialog, and **Escape** closes it. A \`<form method="dialog">\` closes it with the pressed button's \`value\` in \`returnValue\`. Your responsibilities: label the dialog (\`aria-labelledby\` pointing at its heading), check where focus goes when it closes, and test that with a keyboard and a screen reader. The browser returns focus to the element that had it before the dialog opened, so you only need focus code when that element has gone or another place makes more sense.

## popover: non-modal layers

The \`popover\` attribute turns any element into a layer shown in the top layer, toggled by a button, with **light dismiss** (clicking outside or pressing Escape closes it) for \`popover="auto"\`:

\`\`\`html
<!-- file: help-popover.html -->
<button type="button" popovertarget="fare-help">What is a peak fare?</button>
<div id="fare-help" popover>
  <p>Peak fares apply to journeys starting between 06:30 and 09:30 on weekdays.</p>
</div>
\`\`\`

A popover is **not modal**: the rest of the page stays interactive, and focus is not trapped. Use it for menus, toggletips and pickers. Use a modal \`<dialog>\` when the user must respond before continuing.

:::note Version note
The \`popover\` attribute has been Baseline Newly available since January 2025, and is due to become Widely available in July 2027. Check it against the browsers you support. Positioning popovers relative to their button with CSS anchor positioning became Baseline Newly available only in 2026, so check support and provide a fallback position.
:::

:::warning Misconception: native means no testing
Native elements remove most of the work, not all of it. You still need an accessible name for the dialog, sensible focus on close, readable summary text and correct button types. Test every system component with a keyboard and at least one screen reader, and compare its behaviour with the matching APG pattern.
:::

## In the system

Wrap these elements in components that make the right usage easy: a \`Dialog\` component that requires a title and wires up \`aria-labelledby\`; a \`Disclosure\` that renders \`<details>\`; a \`Toggletip\` built on \`popover\`. The native element does the hard work, and the component encodes your team's rules.`,
          keyTerms: [
            { term: "Top layer", definition: "A browser rendering layer above all other content, used by modal dialogs and popovers." },
            { term: "Inert", definition: "A state in which content cannot be focused or interacted with, applied to the page behind a modal dialog." },
            { term: "Light dismiss", definition: "Closing a popover by clicking outside it or pressing Escape." },
          ],
          resources: [
            { title: "ARIA Authoring Practices Guide: Patterns", url: "https://www.w3.org/WAI/ARIA/apg/patterns/", note: "Expected keyboard behaviour for dialogs, disclosures and more" },
            { title: "<dialog> (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog", note: "Modal and non-modal dialogs" },
            { title: "popover (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/popover", note: "The popover attribute and its Baseline status" },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Rebuild a modal and a disclosure natively",
            prompt: `The refunds page uses a \`<div role="dialog">\` modal and a clickable \`<div>\` for a FAQ answer. Rebuild both with native elements:

- A \`<dialog>\` with \`aria-labelledby\` pointing at an \`<h2>\` inside it whose \`id\` is \`refund-title\`.
- Inside the dialog, a \`<form method="dialog">\` containing a button labelled "Close".
- A \`<button type="button">\` labelled "Request refund" to open it (scripting is not graded).
- The FAQ as \`<details>\` with a \`<summary>\` reading "How long do refunds take?".
- No \`role="dialog"\` and no \`onclick\` attributes.`,
            starter: `<div class="link" onclick="openModal()">Request refund</div>

<div class="modal" role="dialog">
  <div class="modal-title">Request a refund</div>
  <p>Refunds go back to the card you paid with.</p>
  <span class="close" onclick="closeModal()">X</span>
</div>

<div class="faq" onclick="toggle(this)">How long do refunds take?</div>
<div class="faq-answer" hidden>Usually within five working days.</div>`,
            solution: `<button type="button" id="open-refund">Request refund</button>

<dialog id="refund-dialog" aria-labelledby="refund-title">
  <h2 id="refund-title">Request a refund</h2>
  <p>Refunds go back to the card you paid with.</p>
  <form method="dialog">
    <button type="submit">Close</button>
  </form>
</dialog>

<details>
  <summary>How long do refunds take?</summary>
  <p>Usually within five working days.</p>
</details>`,
            checks: [
              { description: "A native dialog labelled by refund-title", selector: "dialog[aria-labelledby='refund-title']" },
              { description: "The dialog's heading is an h2 with id refund-title", selector: "dialog h2#refund-title" },
              { description: "A Close button inside a method=dialog form", selector: "dialog form[method='dialog'] button", text: "Close" },
              { description: "A Request refund button with type=button", selector: "button[type='button']", text: "Request refund" },
              { description: "The FAQ uses details and summary", selector: "details summary", text: "How long do refunds take?" },
              { description: "No role=dialog or onclick attributes", selector: "[role='dialog'], [onclick]", min: 0, max: 0 },
            ],
            hints: [
              "Put the heading's id in the dialog's aria-labelledby attribute.",
              "A button inside <form method=\"dialog\"> closes the dialog without any script.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A fare-help bubble should appear when a button is pressed, close when the user clicks elsewhere, and leave the rest of the page usable. Which foundation fits best?",
              options: [
                "A dialog opened with showModal()",
                "An element with the popover attribute",
                "A details element styled as a bubble",
                "A div with role=tooltip shown on hover",
              ],
              answer: 1,
              feedback: [
                "A modal dialog makes the rest of the page inert, which is too heavy for a help bubble.",
                "Right. A popover is non-modal and supports light dismiss when the user clicks outside it.",
                "details toggles inline content in the document flow; it does not float or light-dismiss.",
                "Hover-only content fails touch and keyboard users, and role=tooltip adds no behaviour by itself.",
              ],
              explain: "popover gives a non-modal, light-dismissible layer; showModal() is for content that must be dealt with first.",
            },
          ],
          takeaways: [
            "Prefer native elements; ARIA re-creations must re-implement everything the browser gives you.",
            "Use details/summary for disclosures and dialog with showModal() for modal dialogs.",
            "Label dialogs, check where focus goes on close, and test with a keyboard and screen reader.",
            "Use popover for non-modal layers such as toggletips and menus.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "The system's CSS is unlayered. A product team cannot change a button's radius without writing `.app .page .button { border-radius: 0 !important; }`, and other teams have started copying that pattern.",
            prompt: "Which change gives teams a clean, supported way to adjust the radius?",
            options: [
              "Raise the system's selectors so they are stronger and more predictable",
              "Ship the system in low layers with a --button-radius hook",
              "Ask the team to fork the button component and maintain its own copy",
              "Add an extra utility class for every radius value a team might ask for",
            ],
            answer: 1,
            feedback: [
              "Stronger selectors make overriding even harder and push teams further towards !important.",
              "Right. Layered system styles lose to ordinary app CSS, and a documented hook makes the supported path explicit.",
              "Forking creates a copy that drifts from the system and misses future fixes.",
              "A utility per value multiplies classes without giving teams a principled override point.",
            ],
            explain: "Low layers make overriding possible without specificity tricks; custom-property hooks make it intentional and documented.",
          },
          {
            type: "code",
            language: "html",
            prompt: "Complete the attribute so that this button toggles the popover with the id fare-help.",
            code: `<button type="button" ____="fare-help">What is a peak fare?</button>
<div id="fare-help" popover>Peak fares apply 06:30 to 09:30 on weekdays.</div>`,
            accept: ["popovertarget"],
            explain: "popovertarget on a button names the id of the popover it controls; no script is needed.",
          },
          {
            type: "debug",
            language: "css",
            prompt: "The designers want a visible keyboard focus ring on buttons, but this stylesheet leaves keyboard users with none. Click the line with the bug.",
            code: `@layer components {
  .button { border-radius: var(--radius-control); }
  .button:focus { outline: none; }
  .button:hover { background: var(--color-action-background-hover); }
}`,
            answerLine: 3,
            fix: "  .button:focus-visible { outline: 3px solid var(--color-focus-ring); outline-offset: 2px; }",
            explain: "Removing the outline on :focus with no replacement hides focus from keyboard users. Style :focus-visible with a clear outline instead.",
          },
          {
            type: "multi",
            prompt: "What does opening a dialog with showModal() give you without extra code? Select all that apply.",
            options: [
              "The dialog is placed in the top layer",
              "The rest of the page becomes inert to clicks and focus",
              "Escape closes the dialog",
              "An accessible name taken from the first paragraph",
              "Automatic validation of every form inside it",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes. Modal dialogs render in the top layer above all other content.",
              "Yes. Content outside a modal dialog cannot be focused or clicked.",
              "Yes. Escape triggers the cancel behaviour and closes it.",
              "No. You must label the dialog yourself, usually with aria-labelledby pointing at its heading.",
              "No. Forms validate as usual; the dialog adds no extra validation.",
            ],
            explain: "showModal() provides top-layer rendering, inertness and Escape handling; naming and focus decisions are still yours.",
          },
          {
            type: "single",
            prompt: "A Tag component needs to support an optional icon, a removable state and three tones. Which API is easiest to use correctly?",
            options: [
              "Booleans named info, success and warning, plus icon and removable props",
              "One tone prop with three values, an icon slot and onRemove",
              "A single style string prop that consumers fill with their own CSS",
              "A separate component for every combination of tone, icon and removal",
            ],
            answer: 1,
            feedback: [
              "Separate tone booleans allow contradictory combinations such as info and warning together.",
              "Right. One prop per axis, a slot for content, and removal implied by providing a handler.",
              "Free-form styles bypass tokens and make every tag a one-off.",
              "Combinatorial components multiply maintenance and documentation for no benefit.",
            ],
            explain: "One prop per axis plus slots keeps the API small and prevents impossible states.",
          },
          {
            type: "short",
            prompt: "Explain when you would use aria-disabled instead of the native disabled attribute on a button, and what extra work it requires.",
            modelAnswer: "Use aria-disabled when users need to discover the control and understand why it is unavailable, for example a Book button that needs a seat to be selected first. It keeps the button focusable and announced as disabled. But aria-disabled does not block anything by itself, so the code must ignore activation (clicks and key presses), the styling must show the disabled state, and the reason should be shown in visible text.",
            keyPoints: [
              "aria-disabled keeps the control focusable and discoverable",
              "Activation must be blocked in code because ARIA changes no behaviour",
              "The reason the control is unavailable should be visible in text",
            ],
          },
        ],
      },
    },
    {
      id: "governance-and-adoption",
      title: "Governance and adoption",
      summary: "Keep a system trusted and used: documentation people read, semantic versioning and deprecation, contribution and handoff, testing, and measuring adoption.",
      lessons: [
        {
          id: "documentation-people-use",
          title: "Documentation people actually use",
          objectives: [
            "Structure a component page around the questions people bring to it",
            "Write do and don't guidance with reasons",
            "Keep design-tool and code versions of the system in parity",
          ],
          body: `A component nobody understands will be misused or rebuilt. Documentation is how a system scales beyond the people who made it, and it competes with the easiest alternative: copying something that looks similar from another screen. To win, it must answer people's questions faster than they can work around it.

## The questions people bring

People arrive at a component page with one of a few questions:

1. **Is this the right component for my problem?**
2. **How do I use it?** (code, design file, props)
3. **What are the rules?** (content, accessibility, what not to do)
4. **Can I rely on it?** (status, version, known issues)

Order the page in that sequence:

| Section | What it contains |
|---|---|
| Summary | One sentence on what it is for, and a live example |
| When to use / when not to use | Situations, with links to the right alternative component |
| Examples | Live, copyable examples of each variant and common combinations |
| Do and don't | Paired examples with a one-line reason each |
| Content | Label and message rules from the content guidelines |
| Accessibility | Keyboard behaviour, how it is announced, what the consumer must still do |
| API | Props, slots and public CSS hooks, with types and defaults |
| Status | Version, maturity (experimental, stable, deprecated), changelog link, related decision records |

"When not to use" is the most valuable and most often missing section. For Kestrel Valley's Dialog: "Do not use a dialog for help text that users may want to read while filling in a form; use a toggletip (popover) instead."

## Do and don't with reasons

Paired examples work because people learn from contrast. Each pair needs a **reason**, or readers will treat the rule as taste:

- **Do:** one primary button per view. **Don't:** two primary buttons side by side. *Reason: when everything is emphasised, users cannot tell which action moves them forward.*
- **Do:** "Buy ticket". **Don't:** "Submit". *Reason: the label should name the outcome.*

## Examples that are tested

The fastest way to lose trust is an example that does not work. Generate documentation examples from real component code, and run them in your test suite, so a breaking change fails the build before it breaks the docs. (This course does the same with its own examples: they are extracted and type-checked.)

## Design and code parity

Designers use the design-tool library; engineers use the code library. If they disagree, handoff becomes a negotiation. Keep them in step:

- **One token source.** Generate design-tool variables and CSS from the same DTCG file (module 2).
- **Same names.** A variant called "Danger" in the design tool is \`variant="danger"\` in code, not "Destructive" in one and "error" in the other.
- **Same structure.** Design-tool properties should mirror component props: if code has \`size\` with two values, the design component has a Size property with the same two.
- **Status on both sides.** A component marked deprecated in code should be marked deprecated in the design library at the same release.

:::warning Misconception: documentation is written after the component ships
Documentation written afterwards is written from memory, misses the decisions, and usually never gets written at all. Treat the docs page as part of the component's definition of done: no release without usage guidance, accessibility notes and examples.
:::

## Finding and maintaining

Make docs searchable by task as well as name ("upload a file" should find FileInput). Add a "last reviewed" date and an owner to each page. Watch what people ask in the support channel: every repeated question is a missing paragraph. Good documentation is never finished, but it should always be accurate for the current version.`,
          keyTerms: [
            { term: "Usage guidance", definition: "Documentation of when to use a component, when not to, and how to use it well." },
            { term: "Do and don't", definition: "Paired correct and incorrect examples, each with a reason." },
            { term: "Design-code parity", definition: "The design-tool and code libraries sharing tokens, names, structure and status." },
          ],
          exercise: {
            type: "reflect",
            title: "Outline a component page",
            prompt: "Write the outline of a documentation page for a Kestrel Valley `Alert` component (info, success, warning and error tones; optional dismiss button). Include every section from the lesson, with at least one concrete point under each.",
            guidance: `A strong answer:

- Opens with a one-sentence purpose and a live example.
- Gives at least two "when not to use" cases, each pointing to an alternative (for example a field error message, or a toast for transient confirmation).
- Shows do and don't pairs with one-line reasons (such as: lead with the consequence; don't make critical alerts dismissible).
- States content rules for alert text.
- Describes accessibility: how alerts are announced (and when a live region is appropriate), keyboard behaviour of the dismiss button, and that colour is not the only signal of tone.
- Lists props, slots and public CSS hooks with types and defaults, using the same names as the design-tool component.
- Ends with status, version, changelog and related decision records.`,
          },
          check: [
            {
              type: "single",
              prompt: "Teams keep using the Dialog component to show long help text beside forms, which blocks the form while users read. Which documentation change addresses this most directly?",
              options: [
                "Add more live examples of dialogs with long text",
                "Add a 'when not to use' section that points to the toggletip",
                "List the dialog's props in a clearer, sortable table",
                "Move the accessibility notes to the top of the page",
              ],
              answer: 1,
              feedback: [
                "More dialog examples encourage the same misuse.",
                "Right. The problem is choosing the wrong component; 'when not to use' with an alternative fixes that.",
                "The props are not the issue; the component choice is.",
                "Accessibility notes matter, but they do not redirect people to the right component.",
              ],
              explain: "'When not to use', with a pointer to the right alternative, prevents misuse at the moment of choice.",
            },
          ],
          takeaways: [
            "Order component pages by the questions people bring: fit, usage, rules, reliability.",
            "'When not to use' and reasoned do and don't pairs prevent most misuse.",
            "Generate and test examples from real code so docs cannot drift.",
            "Keep tokens, names, structure and status identical in design and code.",
          ],
        },
        {
          id: "versioning-and-deprecation",
          title: "Versioning, deprecation and migration",
          objectives: [
            "Classify design-system changes as major, minor or patch",
            "Run a deprecation that gives consumers time and tools to migrate",
            "Write migration notes and know when a codemod is worth it",
          ],
          body: `Every product that uses your system depends on it not breaking unexpectedly. **Semantic versioning (semver)** is the contract that tells consumers what each release might do to them.

## Semver in one table

A version is \`MAJOR.MINOR.PATCH\`:

| Change | Bump | Example from 2.4.1 |
|---|---|---|
| Breaks something consumers rely on | MAJOR | 3.0.0 |
| Adds something, backwards-compatible | MINOR | 2.5.0 |
| Fixes a bug, backwards-compatible | PATCH | 2.4.2 |

Bumping a number resets the numbers to its right. A release containing one breaking change is a major release, no matter how many fixes come with it. Under the semver specification, versions below 1.0.0 make no promises: anything may change, so move to 1.0.0 as soon as teams depend on you.

## What counts as breaking in a design system

Code libraries have obvious breaking changes, like removing a function. Design systems have more subtle ones. Treat all of these as **major**:

- Removing or renaming a component, prop, prop value, token, or public CSS custom property.
- Changing a default (\`type\` defaulting to \`submit\` instead of \`button\`).
- Changing the rendered element or structure that consumers may target, such as \`<div>\` becoming \`<section>\`.
- Raising the minimum supported browser or framework version.

**Visual changes** are the grey area. A corrected focus-ring colour is a fix; a new spacing scale that reflows every page is effectively breaking even though no API changed. Decide your policy, write it in a decision record, and apply it consistently.

## Deprecation: never remove without warning

A good deprecation has four parts:

1. **Announce** in a minor release: mark the item deprecated in code, docs and the design library, with the replacement and the planned removal version.
2. **Warn** at development time, without breaking production:

\`\`\`javascript
// Inside the Alert component, in development builds only
if (props.type !== undefined) {
  console.warn(
    "[Kestrel DS] Alert: the 'type' prop is deprecated and will be removed in 4.0. Use 'tone' instead.",
  );
}
\`\`\`

3. **Support** both old and new for at least one documented period, so teams can migrate on their own schedule.
4. **Remove** in the next major release, with migration notes.

Parts 2 and 3 run side by side: the warnings appear for as long as both versions are supported.

Tokens can carry deprecation too. The DTCG format has a \`$deprecated\` property that can be \`true\` or a string explaining what to use instead:

\`\`\`json
{
  "color": {
    "text-blue": {
      "$type": "color",
      "$value": "{color.text.link}",
      "$deprecated": "Use color.text.link. Removed in 4.0."
    }
  }
}
\`\`\`

## Migration notes and codemods

**Migration notes** are written for the person upgrading, ordered by how likely they are to be affected, each with before and after code:

\`\`\`markdown
## Alert: \`type\` renamed to \`tone\`
Before: <Alert type="error">…</Alert>
After:  <Alert tone="error">…</Alert>
Automated: run the alert-tone codemod
\`\`\`

A **codemod** is a script that rewrites consumers' source code automatically, usually by parsing it into a syntax tree and transforming it. Codemods are worth writing when a change is **mechanical** (renames, moved imports, prop value changes) and **widespread**. They are not worth it for changes that need human judgement, such as choosing between two new components. Even with a codemod, consumers should review the diff.

:::warning Misconception: a big-bang major release is efficient
Bundling a year of breaking changes into one major release makes upgrading so expensive that teams stay on the old version for years, and you end up supporting both. Smaller, more frequent major releases, each with clear notes and codemods, keep consumers moving.
:::

## Changelogs

Keep a human-readable changelog grouped by release and by kind (breaking, added, fixed, deprecated). Generate it from structured commit or change-file data if you can, but edit it for readers: "Button focus ring now meets 3:1 contrast in the dark theme" tells consumers more than "fix: ring colour".`,
          keyTerms: [
            { term: "Semantic versioning", definition: "MAJOR.MINOR.PATCH numbering where the bumped part signals breaking changes, additions or fixes." },
            { term: "Deprecation", definition: "Marking something for future removal while it still works, with a named replacement and timeline." },
            { term: "Migration notes", definition: "Upgrade instructions with before and after examples for each breaking change." },
          ],
          resources: [
            { title: "Semantic Versioning 2.0.0", url: "https://semver.org/", note: "The full specification, including pre-1.0 rules" },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Bump the version from a change list",
            prompt: `Write \`nextVersion(current, changes)\`.

- \`current\` is a string like \`"2.4.1"\`.
- \`changes\` is an array of objects with a \`kind\` of \`"breaking"\`, \`"feature"\` or \`"fix"\`.
- Apply the single largest bump: any breaking change → next major (\`3.0.0\`); otherwise any feature → next minor (\`2.5.0\`); otherwise any fix → next patch (\`2.4.2\`).
- With no changes, return \`current\` unchanged.`,
            starter: `function nextVersion(current, changes) {
  const [major, minor, patch] = current.split(".").map(Number);
  return major + "." + minor + "." + (patch + changes.length);
}`,
            solution: `function nextVersion(current, changes) {
  const [major, minor, patch] = current.split(".").map(Number);
  const kinds = changes.map((c) => c.kind);
  if (kinds.includes("breaking")) return major + 1 + ".0.0";
  if (kinds.includes("feature")) return major + "." + (minor + 1) + ".0";
  if (kinds.includes("fix")) return major + "." + minor + "." + (patch + 1);
  return current;
}`,
            tests: [
              { name: "a fix bumps the patch", check: `nextVersion("2.4.1", [{ kind: "fix" }]) === "2.4.2"` },
              { name: "several fixes are still one patch bump", check: `nextVersion("2.4.1", [{ kind: "fix" }, { kind: "fix" }, { kind: "fix" }]) === "2.4.2"` },
              { name: "a feature bumps minor and resets patch", check: `nextVersion("2.4.1", [{ kind: "fix" }, { kind: "feature" }]) === "2.5.0"` },
              { name: "a breaking change bumps major and resets the rest", check: `nextVersion("2.4.1", [{ kind: "feature" }, { kind: "breaking" }, { kind: "fix" }]) === "3.0.0"` },
              { name: "handles multi-digit parts", check: `nextVersion("1.9.12", [{ kind: "feature" }]) === "1.10.0"` },
              { name: "no changes keeps the version", check: `nextVersion("2.4.1", []) === "2.4.1"` },
            ],
            hints: [
              "Collect the kinds first, then check for the biggest bump before the smaller ones.",
              "Be careful with string concatenation: major + 1 + \".0.0\" adds the numbers first because the left side is a number.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A release renames the public CSS hook `--button-corner` to `--button-radius` and fixes two focus bugs. The current version is 3.2.0. What should the next version be?",
              options: [
                "3.2.2, as two bug fixes are included",
                "3.3.0, as a new hook name was added",
                "4.0.0, as a public hook was renamed",
                "3.2.1, as one release contains the fixes",
              ],
              answer: 2,
              feedback: [
                "Fixes alone would be a patch, but the rename breaks consumers who set the old hook.",
                "Adding the new name is a feature, but removing the old one is breaking.",
                "Right. Public custom properties are API; renaming one breaks consumers, so it is a major release.",
                "Patch versions are for backwards-compatible fixes only.",
              ],
              explain: "Any breaking change makes the release major, and renaming a public hook is breaking. To ship it as a minor, keep the old hook working and deprecate it.",
            },
          ],
          takeaways: [
            "MAJOR breaks, MINOR adds, PATCH fixes; one breaking change makes a release major.",
            "Renaming props, tokens or public CSS hooks, and changing defaults, are breaking.",
            "Deprecate first: announce, warn in development, support both, then remove in a major.",
            "Write migration notes for every breaking change and codemods for mechanical, widespread ones.",
          ],
        },
        {
          id: "contribution-and-handoff",
          title: "Contribution models and design–engineering handoff",
          objectives: [
            "Compare centralised, federated and hybrid contribution models",
            "Define a contribution process with a clear definition of done",
            "Hand off components with tokens, states and accessibility annotations",
          ],
          body: `A system owned by a handful of people cannot keep up with every product's needs. A system anyone can change without review loses its consistency. Governance is the set of rules in between: who can change what, how, and how decisions are made.

## Contribution models

**Centralised**: a dedicated system team builds and changes everything; product teams request. Quality and consistency are high, but the team becomes a bottleneck and can drift away from real product needs.

**Federated**: people from product teams build and maintain the system together, often with no dedicated team. It stays close to real needs, but nobody owns quality and priorities, and it can stall when product deadlines win.

**Hybrid**: a small core team owns foundations (tokens, core components, tooling, releases) and reviews all changes, while product teams contribute components and fixes through a defined process. Most mature systems end up here, because it keeps quality ownership while spreading the work.

Kestrel Valley, with three small teams, would start hybrid: one designer and one engineer own the core part-time, and each product team contributes.

## Kinds of contribution

Make the size of the process match the size of the change:

| Contribution | Process |
|---|---|
| Typo or docs fix | Pull request, one reviewer |
| Bug fix | Issue with reproduction, pull request with test, core review |
| Enhancement (new variant or prop) | Proposal with evidence, design and API review, then build |
| New component | Proposal showing the need in two or more products, full review, staged release as experimental |

The **evidence** requirement matters most. A new component proposed because one team needs it once should usually stay in that team's code. When a second product needs the same thing, that repetition is the signal to bring it into the system.

## Definition of done

Publish a checklist that every contribution must meet before release:

- Design: all variants and the full state matrix in the design library, using tokens only.
- Code: implemented with tokens, public API reviewed against the naming glossary.
- Accessibility: keyboard and screen-reader tested; matches the relevant APG pattern where one exists.
- Content: labels and messages follow the content guidelines.
- Tests: unit and interaction tests, visual baselines for each state and theme.
- Docs: usage, when not to use, do and don't, accessibility notes and API.
- Release: changelog entry, correct semver bump, migration notes if breaking.

## Handoff without redlines

Traditional handoff gave engineers "redlines": annotated pixel measurements and hex codes. In a token-based system, handoff should speak the system's language:

- **Tokens, not values.** "Gap: space-stack-m; background: color-surface-raised", not "16px, #f6f5f4".
- **States, not just the default.** The full state matrix, including loading, error and empty states.
- **Accessibility annotations.** Focus order, accessible names for icon buttons, heading levels, landmark regions, what is announced when content changes.
- **Content.** Real labels and messages, including the longest expected strings and translations.
- **Behaviour.** What happens on narrow containers, on zoom, with reduced motion.

\`\`\`markdown
## Handoff: Journey card
- Layout: Stack (space-stack-s) inside Sidebar; switches at container 32rem
- Title: font-size-heading-s, h3 within results list
- Icon-only "Save journey": label "Save journey to Harbour Road"
- States: default, hover, focus-visible, saved (aria-pressed=true), loading
- Longest title tested: "Harbour Road Interchange (Stand F) via Riverside Hospital"
\`\`\`

:::warning Misconception: handoff is a one-way delivery
Handing a finished design over the wall means engineering discovers problems after design has moved on. Work together from the start: engineers review designs for feasibility and states, designers review built components in the browser. Short pairing sessions catch more than long specification documents.
:::

## Decisions and disagreements

Contributions will conflict with each other and with the system's principles. Route disagreements through the design principles and decision records from module 1: which principle does each option serve, and does this supersede an earlier record? The core team decides, and records the decision so it does not need to be argued again.`,
          keyTerms: [
            { term: "Hybrid model", definition: "A core team owns foundations and review, while product teams contribute through a defined process." },
            { term: "Definition of done", definition: "A published checklist every contribution must meet before release." },
            { term: "Accessibility annotation", definition: "Handoff notes on focus order, accessible names, headings and announcements." },
          ],
          exercise: {
            type: "order",
            title: "Order the contribution process",
            prompt: "A product team wants to contribute a new FileUpload component. Put the steps of a hybrid contribution process in order.",
            items: [
              "Open a proposal showing the need in at least two products",
              "Core team reviews the proposal against principles and existing components",
              "Design and API are drafted together and reviewed, including the state matrix",
              "Build with tokens, tests and accessibility checks against the definition of done",
              "Write documentation and a changelog entry",
              "Release as experimental, then promote to stable after feedback",
            ],
            explain: "Evidence comes first, then review against principles, then joint design and API work, then the build to the definition of done, then documentation, and finally a staged release.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A federated system has no dedicated team. Contributions sit unreviewed for months, two near-identical table components have been merged, and nobody publishes releases on a schedule.",
              prompt: "Which change addresses the root cause?",
              options: [
                "Require every contributor to review each other's pull requests",
                "Move to a hybrid model with a small core that owns review and releases",
                "Freeze all contributions until the backlog of reviews is cleared",
                "Let each product team publish its own version of the library",
              ],
              answer: 1,
              feedback: [
                "Mutual review without ownership leaves the same gaps: no one decides between duplicates.",
                "Right. The missing piece is ownership of quality and releases, which a core team provides.",
                "A freeze stops new problems briefly but does not create ownership for the future.",
                "Separate versions fragment the system and multiply the duplication.",
              ],
              explain: "Federated systems often stall without ownership; a hybrid core restores review, decisions and releases.",
            },
          ],
          takeaways: [
            "Centralised is consistent but slow; federated is close to needs but often unowned; hybrid balances both.",
            "Scale the process to the change, and require evidence of repeated need for new components.",
            "Publish a definition of done covering design, code, accessibility, content, tests, docs and release.",
            "Hand off in tokens, states, accessibility annotations and real content, and work together throughout.",
          ],
        },
        {
          id: "testing-and-adoption",
          title: "Testing a system and measuring adoption",
          objectives: [
            "Combine automated, visual, accessibility and usability testing for components",
            "Explain what visual regression testing catches and its common pitfalls",
            "Measure adoption from usage data",
          ],
          body: `A bug in a shared component is a bug in every product that uses it. Testing has to be proportionate to that reach, and it has to cover more than code: appearance, accessibility and real use.

## Layers of testing

**Unit and interaction tests** check behaviour: the loading Button ignores clicks; the Dialog closes on Escape; \`validateProps\` rejects unknown props. Libraries like Testing Library encourage tests that query by role and accessible name (\`getByRole("button", { name: "Buy ticket" })\`), which tests accessibility semantics at the same time.

**Visual regression tests** render each component in each state and theme, take a screenshot, and compare it with an approved **baseline**. Any pixel difference is flagged for a person to review. They catch changes no unit test would: a token edit that shifts every button's padding, or a dark-theme border that disappears.

Common pitfalls:

- **Flaky diffs** from animations, fonts loading late, or dynamic content such as dates. Disable animations in the test environment, wait for fonts, and use fixed test data.
- **Rubber-stamping**: if diffs are approved without reading, the tests protect nothing. Keep each change small so diffs are reviewable.
- **Coverage gaps**: test each state from the state matrix, each theme (light, dark, forced colours if your tool can emulate it), and narrow and wide containers.

**Automated accessibility checks** run rule engines (such as the open-source axe-core) over rendered components. The W3C's ACT Rules describe how many such checks should work. They reliably catch issues like missing accessible names, invalid ARIA or insufficient contrast in many cases, but they **cannot judge everything**: whether alt text is meaningful, whether focus order makes sense, whether an announcement is helpful. Treat a clean automated report as a minimum, not a pass.

**Manual accessibility testing** covers the rest: keyboard-only use, at least one screen reader per platform you support, zoom to 200% and 400%, forced colours and reduced motion.

**Usability testing of components** asks whether people can complete tasks with them, not whether they like them. Test components inside realistic tasks ("change your travel date to Friday"), using the measures from module 1: success, time, errors.

## A worked example: baselines and a scan

[Playwright](https://playwright.dev/docs/test-snapshots) is one tool that can take the screenshots and run axe-core on the same page. This test opens the Button's documentation page in each theme, checks two states against their baselines, and then scans the component:

\`\`\`javascript
// button.spec.mjs
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const colorScheme of ["light", "dark"]) {
  test("Button in the " + colorScheme + " theme", async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("http://localhost:8080/button.html");
    const button = page.getByRole("button", { name: "Buy ticket" });

    await expect(button).toHaveScreenshot("button-default-" + colorScheme + ".png");
    await button.hover();
    await expect(button).toHaveScreenshot("button-hover-" + colorScheme + ".png");

    const scan = await new AxeBuilder({ page }).include(".button").analyze();
    expect(scan.violations).toEqual([]);
  });
}
\`\`\`

To use it:

1. Install both packages, run \`npx playwright install\` to download the browsers, serve your documentation page, and run \`npx playwright test\`. The first run has nothing to compare with, so it saves the screenshots and reports the tests as failed. Look at the images, then commit them: they are your baselines.
2. Later runs compare against them. \`toHaveScreenshot()\` stops CSS animations by default.
3. When you change the design on purpose, review the diff, run \`npx playwright test --update-snapshots\`, and commit the new images with the change.

Fonts and rendering differ between operating systems, so create and compare baselines in the same environment, such as your CI image. Add the remaining states and components by extending the loop. A screenshot of the element alone crops an outline drawn outside it, so capture a padded wrapper for the focus state.

## A test matrix for one component

| Check | Default | Hover | Focus | Loading | Disabled | Dark | Forced colours |
|---|---|---|---|---|---|---|---|
| Visual baseline | yes | yes | yes | yes | yes | yes | yes |
| Automated a11y scan | yes | | yes | yes | yes | yes | |
| Keyboard and screen reader | yes | | yes | yes | yes | | |

## Measuring adoption

Adoption tells you whether the system is actually used. Useful measures you can compute from code:

- **Component share**: of all UI component instances in a product, how many come from the system rather than local code.
- **Token coverage**: how many colour, spacing and font values in stylesheets are token references rather than raw values. A lint rule can count raw hex values and flag new ones.
- **Version spread**: which system versions each product runs. Products stuck on old majors show where migration is too costly.
- **Detachment**: how often designers detach system components in the design tool, which signals missing variants.

\`\`\`javascript
// Count raw hex colours that bypass tokens in one stylesheet
const css = ".card { color: #1a5fb4; background: var(--color-surface); border-color: #ccc; }";
const raw = css.match(/#[0-9a-fA-F]{3,6}/g) || [];
console.log(raw.length); // 2
\`\`\`

:::warning Misconception: 100% adoption is the goal
Some local components are healthy: one-off marketing layouts or experiments that are not yet proven. A product at 100% may be forcing system components into jobs they do not fit. Track trends and investigate low or falling numbers by asking teams why; the answer is often a missing variant or a painful upgrade, which is useful roadmap evidence.
:::

Pair the numbers with conversations. Adoption data says *where* the system is or is not used; only consumers can tell you *why*.`,
          keyTerms: [
            { term: "Visual regression test", definition: "A comparison of new screenshots against approved baselines to flag visual changes." },
            { term: "Baseline", definition: "An approved screenshot that later renders are compared with." },
            { term: "Component share", definition: "The proportion of UI component instances in a product that come from the design system." },
          ],
          resources: [
            { title: "ACT Rules (W3C WAI)", url: "https://www.w3.org/WAI/standards-guidelines/act/rules/", note: "How automated and manual accessibility checks are specified" },
            { title: "Playwright: Visual comparisons", url: "https://playwright.dev/docs/test-snapshots", note: "Creating, comparing and updating screenshot baselines" },
            { title: "Playwright: Accessibility testing", url: "https://playwright.dev/docs/accessibility-testing", note: "Running axe-core scans inside a test" },
            { title: "Testing Library: About queries", url: "https://testing-library.com/docs/queries/about/", note: "Querying by role and accessible name" },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Compute component share per product",
            prompt: `A script has scanned every product's code and produced one record per component instance: \`{ product: "planner", source: "system" }\` or \`{ product: "kiosk", source: "local" }\`.

Write \`adoptionReport(instances)\` that returns an object with one key per product. Each value is the percentage of that product's instances whose \`source\` is \`"system"\`, rounded to the nearest whole number with \`Math.round\`.

Example: 3 system and 1 local instance in "planner" gives \`{ planner: 75 }\`. An empty input returns \`{}\`.`,
            starter: `function adoptionReport(instances) {
  const report = {};
  for (const i of instances) {
    report[i.product] = i.source === "system" ? 100 : 0;
  }
  return report;
}`,
            solution: `function adoptionReport(instances) {
  const totals = {};
  for (const i of instances) {
    if (!totals[i.product]) totals[i.product] = { system: 0, all: 0 };
    totals[i.product].all += 1;
    if (i.source === "system") totals[i.product].system += 1;
  }
  const report = {};
  for (const product of Object.keys(totals)) {
    const t = totals[product];
    report[product] = Math.round((t.system / t.all) * 100);
  }
  return report;
}`,
            tests: [
              { name: "75% for three system and one local", check: `adoptionReport([{ product: "planner", source: "system" }, { product: "planner", source: "system" }, { product: "planner", source: "system" }, { product: "planner", source: "local" }]).planner === 75` },
              { name: "reports each product separately", check: `JSON.stringify(adoptionReport([{ product: "kiosk", source: "local" }, { product: "rota", source: "system" }])) === JSON.stringify({ kiosk: 0, rota: 100 })` },
              { name: "rounds to the nearest whole number", check: `adoptionReport([{ product: "rota", source: "system" }, { product: "rota", source: "local" }, { product: "rota", source: "local" }]).rota === 33` },
              { name: "empty input gives an empty report", check: `JSON.stringify(adoptionReport([])) === "{}"` },
            ],
            hints: [
              "First count system and total instances per product, then compute percentages in a second loop.",
              "Math.round((system / all) * 100) gives a whole-number percentage.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A new Select component passes its automated accessibility scan with zero issues. What is the most accurate conclusion?",
              options: [
                "It meets WCAG 2.2 AA and needs no further accessibility testing",
                "Some issues are ruled out; manual testing is still needed",
                "The scan was misconfigured, as real components tend to have issues",
                "It is accessible for screen readers but may still fail for keyboard users",
              ],
              answer: 1,
              feedback: [
                "Automated rules cannot judge many requirements, such as meaningful names or sensible focus order.",
                "Right. A clean scan is a minimum; manual testing covers what rules cannot judge.",
                "Clean scans are possible and useful; they just do not prove full conformance.",
                "The scan does not prove screen-reader usability either; both need manual testing.",
              ],
              explain: "Automated checks catch a subset of issues; manual keyboard, screen-reader and zoom testing is still required.",
            },
          ],
          takeaways: [
            "Combine interaction tests, visual regression, automated and manual accessibility testing, and task-based usability tests.",
            "Make visual tests stable (no animations, fixed data) and keep diffs small enough to review.",
            "A clean automated accessibility scan is a minimum, not proof of conformance.",
            "Measure adoption with component share, token coverage and version spread, and ask teams why.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "fill",
            prompt: "The system is at version 5.3.2. The next release adds a new Badge component and fixes a bug in Tabs, with no breaking changes. The new version is ____.",
            accept: ["5.4.0"],
            explain: "A backwards-compatible addition is a minor bump, which resets the patch number: 5.4.0.",
          },
          {
            type: "scenario",
            scenario: "Visual regression tests fail on most pull requests with tiny differences around animated spinners and the current date in a header. Reviewers have started approving every diff without looking.",
            prompt: "What should the team do first?",
            options: [
              "Remove visual regression tests from the pipeline until they behave",
              "Raise the pixel-difference threshold until the failures disappear",
              "Disable animations and use fixed dates in the test environment",
              "Run the visual tests just before each major release",
            ],
            answer: 2,
            feedback: [
              "Removing the tests loses the protection they give against real visual regressions.",
              "A high threshold also hides real, small regressions such as a missing focus ring.",
              "Right. Removing the sources of noise makes every remaining diff meaningful again.",
              "Running rarely means regressions pile up and become harder to trace.",
            ],
            explain: "Make the test environment deterministic so that diffs reflect real changes and reviews mean something.",
          },
          {
            type: "multi",
            prompt: "Which of these changes should be released as a major version? Select all that apply.",
            options: [
              "Removing the deprecated 'type' prop from Alert",
              "Changing Button's default type from button to submit",
              "Adding a new 'large' size to Input",
              "Renaming the token color.text.subtle to color.text.muted",
              "Fixing a focus ring that was missing in the dark theme",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes. Removing a prop breaks consumers still using it.",
              "Yes. Changing a default alters behaviour for every consumer who relied on it.",
              "No. A new option is a backwards-compatible addition: minor.",
              "Yes. Renaming a token breaks every reference to the old name.",
              "No. A backwards-compatible fix is a patch.",
            ],
            explain: "Removals, renames and changed defaults are breaking; additions are minor; fixes are patches.",
          },
          {
            type: "single",
            prompt: "Engineers keep asking designers for exact pixel values because handoff files show measurements and hex codes. What would most improve handoff?",
            options: [
              "Annotate designs with token names, full states and accessibility notes",
              "Export more detailed redlines at several screen sizes",
              "Let engineers sample values from the design file with a colour picker",
              "Hold a review meeting once each feature has been built",
            ],
            answer: 0,
            feedback: [
              "Right. Token names map directly to code, and states and accessibility notes remove guesswork.",
              "More measurements produce more hard-coded values that bypass the tokens.",
              "Sampled values are raw numbers again, and colour pickers can be inaccurate.",
              "Reviewing only after the build finds problems late, when they cost most to fix.",
            ],
            explain: "Handoff in the system's language (tokens, states, annotations) keeps design and code aligned.",
          },
          {
            type: "order",
            prompt: "Order the stages of deprecating a component prop.",
            items: [
              "Choose the replacement and the planned removal version",
              "Announce the deprecation in a minor release",
              "Support both props for the documented period, with warnings on the old one",
              "Remove the old prop in the next major release, with migration notes",
            ],
            explain: "The announcement names the replacement and the removal version, so decide those first. Then support both props, with development-time warnings, until a major release removes the old one.",
          },
          {
            type: "short",
            prompt: "Product A uses system components for 45% of its UI, down from 70% a year ago. Describe how you would investigate and what you might find.",
            modelAnswer: "First look at which components were replaced by local ones and which system version product A runs. Then talk to the team. Common findings are a missing variant or state that forced them to build their own, a painful major upgrade that left them on an old version, or components that do not fit a new kind of screen. The findings become roadmap items: add the variant, write a codemod or migration notes, or accept that some local components are reasonable.",
            keyPoints: [
              "Look at which components are local and which system version the product runs",
              "Ask the team why, rather than relying on the number alone",
              "Typical causes are missing variants, costly upgrades or genuine one-off needs",
              "Turn findings into roadmap actions",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Ashgrove Valley Libraries: an original design system",
    brief: `**Ashgrove Valley Libraries** is a fictional network of eleven public libraries, two mobile library vans and an online catalogue. Three teams build its digital services: the catalogue and reservations website, self-service kiosks in branches, and a volunteer rota app. Each has its own buttons, colours and error messages, and an accessibility review found the same keyboard and contrast problems in all three.

Your job is to design and build an **original** design system for the network. Do not imitate any real organisation's brand or design system: invent the visual identity yourself. (If you prefer, invent your own neutral organisation with a similar mix of products.)

The result should be portfolio-ready: a repository and a small documentation site (static HTML is fine) that someone else could pick up and use. It must cover the whole course: an audit, principles and decision records, a three-tier DTCG token file with two themes, generated CSS custom properties, layout primitives, at least six documented components with all their states, a cascade-layer architecture, an accessibility and usability test plan, and a versioning and contribution policy.

You can build components in plain HTML and CSS, or in a framework such as React. The Academy cannot inspect your project: check each milestone against its checks yourself, and ask a peer to try the test cases.`,
    requirements: [
      "An interface audit of at least three fictional screens (one per product) with normalised colour counts, variants per component, and a consolidation proposal",
      "Three to five design principles that each express a trade-off, and at least three numbered design decision records",
      "A DTCG 2025.10 token file (.tokens.json) with primitive, semantic and component tiers, aliases in {group.token} form, and no circular references",
      "Light and dark themes created by remapping semantic tokens, with every approved text pair at 4.5:1 or more and UI boundaries at 3:1 or more, verified by a script",
      "Generated CSS custom properties from the token file, with aliases kept as var() references, and a forced-colours treatment",
      "Stack, cluster, sidebar, switcher and grid layout primitives whose spacing props accept only spacing tokens",
      "At least six components (including button, text field with error state, alert, disclosure using details, dialog using dialog, and one of your choice) with a documented state matrix",
      "A cascade-layer architecture declared once (@layer order) with documented public custom-property hooks for each component",
      "Documentation pages with usage, when not to use, do and don't with reasons, accessibility notes, API and status for every component",
      "A test plan covering visual baselines, automated and manual accessibility checks, and a task-based usability test, plus a semver, deprecation and contribution policy",
    ],
    milestones: [
      {
        id: "audit-and-principles",
        title: "Audit, principles and decisions",
        description: "Create the three fictional screens (or wireframes), run an interface inventory, and write principles and the first decision records.",
        checks: [
          "The audit lists each component's variants with usage counts and defects",
          "Colour values are normalised before counting, and near-duplicates are grouped",
          "Each principle settles a disagreement you can describe",
          "Each decision record has context, options considered, decision, consequences and status",
        ],
      },
      {
        id: "tokens-and-themes",
        title: "Tokens and themes",
        description: "Write the DTCG token file, a build script that produces CSS custom properties, and a contrast check across both themes.",
        checks: [
          "The token file parses as JSON and every token has a resolvable type",
          "Components reference only semantic or component tokens",
          "The build script fails on a missing or circular reference",
          "The contrast script lists every approved pair with its ratio in both themes, and all pass their targets",
          "Fluid type uses clamp() with a rem part, and all text can reach 200% of its size through browser zoom",
        ],
      },
      {
        id: "layout-and-components",
        title: "Layout primitives and components",
        description: "Build the five layout primitives and at least six components inside a declared layer order.",
        checks: [
          "Every component works in 320px, 600px and 1200px containers",
          "At least one component uses a container query placed on a wrapper",
          "Components have no outer margins; parents own spacing with gap",
          "Each component's state matrix is implemented, including focus-visible, disabled or aria-disabled, and loading or error where relevant",
          "Dialog and disclosure use native dialog and details elements",
        ],
      },
      {
        id: "documentation",
        title: "Documentation site",
        description: "Publish a documentation page for every component and foundation, with live examples generated from the real components.",
        checks: [
          "Every page has summary, when to use, when not to use, do and don't, accessibility, API and status sections",
          "Design-tool names (if you use one) and code names match for every variant",
          "Examples on each page are the real components, not screenshots",
        ],
      },
      {
        id: "testing-and-governance",
        title: "Testing, versioning and contribution",
        description: "Write and run the test plan, and publish the versioning, deprecation and contribution policy with a 1.0.0 changelog.",
        checks: [
          "Visual baselines exist for every state of every component in both themes",
          "Automated accessibility scans pass, and manual keyboard and screen-reader results are recorded",
          "A task-based usability test with at least three participants is planned, with success criteria, and ideally run",
          "The policy defines what counts as breaking, the deprecation process and the definition of done",
        ],
      },
    ],
    testCases: [
      {
        name: "Keyboard-only reservation",
        steps: "Using only the keyboard, open the reservation dialog, fill in the form, trigger the date error, fix it and submit. Close the dialog with Escape on a second attempt.",
        expected: "Focus is always visible and never hidden by sticky elements, the error is announced and linked to its field, Escape closes the dialog, and focus returns to the button that opened it.",
      },
      {
        name: "Theme and contrast check",
        steps: "Run the contrast script, then switch the operating system to dark mode, then set the in-page theme override to light, then enable a forced-colours mode.",
        expected: "Every approved pair passes its target in both themes; the page, including its form controls, follows the system setting unless overridden; buttons and focus indicators remain visible in forced colours.",
      },
      {
        name: "Token change propagates",
        steps: "Change the primitive used by the semantic action colour, rebuild the tokens, and reload the documentation site.",
        expected: "Every component using the action colour updates, no component needs editing, and the contrast script re-checks the new pairs.",
      },
      {
        name: "Zoom and narrow container",
        steps: "Zoom the documentation site to 200%, then view the catalogue results page at a 320px viewport width.",
        expected: "Body text doubles in size and fluid headings clearly grow, nothing overlaps or is cut off, and content reflows without horizontal scrolling.",
      },
      {
        name: "Breaking change drill",
        steps: "Rename one component prop following your deprecation policy: add the new prop, warn on the old one, then remove it in a new major version.",
        expected: "The minor release warns in development and keeps working; the major release has migration notes with before and after code; version numbers follow semver.",
      },
    ],
    rubric: [
      {
        criterion: "Evidence and principles",
        levels: {
          excellent: "The audit quantifies variants and defects; principles express real trade-offs and are cited in decision records that list rejected options.",
          proficient: "The audit and principles are present and mostly specific; decision records cover the main choices.",
          developing: "The audit is anecdotal or principles are generic values that would not settle a disagreement.",
        },
      },
      {
        criterion: "Tokens and theming",
        levels: {
          excellent: "A valid three-tier DTCG file with clear names, generated CSS, two themes and forced-colours support, with every pair verified by script.",
          proficient: "Tiers and themes work, with minor naming inconsistencies or some pairs checked by hand.",
          developing: "Components use raw values or primitives directly, or the dark theme is an unchecked inversion.",
        },
      },
      {
        criterion: "Layout and components",
        levels: {
          excellent: "Primitives and components work in any container, have complete state matrices, clean APIs and native accessible foundations.",
          proficient: "Most components adapt and have their key states; a few API or state gaps remain.",
          developing: "Components depend on viewport breakpoints, set outer margins, or miss focus and error states.",
        },
      },
      {
        criterion: "CSS architecture",
        levels: {
          excellent: "One declared layer order, zero-specificity defaults, documented public hooks, and no !important outside resets.",
          proficient: "Layers are used consistently with occasional specificity workarounds.",
          developing: "Conflicts are resolved by specificity escalation or !important.",
        },
      },
      {
        criterion: "Documentation and governance",
        levels: {
          excellent: "Every component page is complete and uses live examples; the versioning, deprecation and contribution policy is clear and demonstrated in the changelog.",
          proficient: "Documentation covers usage and API for each component; the policy exists but some parts are thin.",
          developing: "Documentation is missing for some components, or there is no versioning or contribution policy.",
        },
      },
      {
        criterion: "Testing",
        levels: {
          excellent: "Visual, automated and manual accessibility results are recorded per state and theme, and a usability test plan has clear tasks and success criteria.",
          proficient: "Most testing layers are present with some gaps in coverage.",
          developing: "Testing relies on a single automated scan or on visual inspection alone.",
        },
      },
    ],
    estimatedMinutes: 1800,
    stretch: [
      "Generate design-tool variables from the same token file and show parity in the docs",
      "Add a high-contrast theme alongside light and dark, triggered by an in-page setting",
      "Write a codemod for your breaking-change drill and run it on a sample consumer",
      "Run the usability test with five participants and report task success, median time on task, errors and SUS",
      "Add an adoption script that reports component share and raw colour values for each sample product",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "After migrating the kiosk app to the design system, the team wants to show whether it made buying a ticket easier. They have budget for one round of testing with eight participants.",
        prompt: "Which plan gives the most trustworthy comparison?",
        options: [
          "Test just the new version and report its SUS score as a percentage",
          "Test old and new versions on the same tasks, defining success criteria first",
          "Ask participants which version they prefer after a short demo of both",
          "Count support tickets for one week after launch and compare with last week",
        ],
        answer: 1,
        feedback: [
          "A single score has no baseline, and SUS is not a percentage.",
          "Right. Same tasks, predefined criteria and a baseline make the comparison meaningful.",
          "Stated preference after a demo measures opinion of a demo, not task performance.",
          "One week of tickets is noisy and affected by many factors besides the design.",
        ],
        explain: "Compare like with like: the same tasks, predefined success criteria, and a baseline measurement. If the same people try both versions, let half start with each, so that practice does not favour one.",
      },
      {
        type: "multi",
        prompt: "Which of these token references follow the three-tier rules? Select all that apply.",
        options: [
          "button-primary-background → color-action-background",
          "color-action-background → blue-600",
          "blue-600 → color-action-background",
          "A card's CSS using var(--blue-600) directly",
          "color-text-link → blue-700",
        ],
        answers: [0, 1, 4],
        feedback: [
          "Yes. Component tokens alias semantic tokens.",
          "Yes. Semantic tokens alias primitives.",
          "No. A primitive must not refer up to a semantic token.",
          "No. Components should use semantic or component tokens, never primitives.",
          "Yes. A semantic token aliasing a primitive.",
        ],
        explain: "References point down the tiers: component → semantic → primitive, and components never use primitives directly.",
      },
      {
        type: "code",
        language: "text",
        prompt: "Complete the DTCG group so that every token inside it inherits the dimension type.",
        code: `"space": {
  "____": "dimension",
  "4": { "$value": { "value": 1, "unit": "rem" } }
}`,
        accept: ["$type"],
        explain: "A $type on a group is inherited by tokens inside it that do not declare their own.",
      },
      {
        type: "single",
        prompt: "A palette's blue-500 and white differ by a large step in OKLCH lightness. What should the build do before approving white text on blue-500?",
        options: [
          "Approve it, since a large lightness step guarantees enough contrast",
          "Compute the WCAG contrast ratio on the displayed sRGB colours",
          "Convert both colours to HSL and compare their lightness values",
          "Mix the blue towards white until the pair looks clearer",
        ],
        answer: 1,
        feedback: [
          "Perceptual lightness correlates with contrast but does not guarantee the WCAG ratio.",
          "Right. WCAG contrast is defined on relative luminance from sRGB values, so compute it.",
          "HSL lightness is less perceptually even than OKLCH, and it is still not the WCAG measure.",
          "Lightening the background lowers contrast with white text.",
        ],
        explain: "Always verify pairs with the WCAG relative-luminance formula on the colours actually displayed.",
      },
      {
        type: "scenario",
        scenario: "A promotion card looks right in the main column but cramped in the sidebar of the same desktop page. It currently uses `@media (min-width: 60rem)` to switch to a horizontal layout.",
        prompt: "What is the most robust fix?",
        options: [
          "Add a modifier class for the sidebar that forces the vertical layout",
          "Raise the media query to 80rem so fewer screens get the wide layout",
          "Query a wrapper's inline size with @container instead of the viewport",
          "Shrink the card's text with vw units so it fits in any column width",
        ],
        answer: 2,
        feedback: [
          "A modifier class works for this placement but must be repeated for every new one.",
          "A different viewport width still cannot tell how wide the sidebar is.",
          "Right. A container query responds to the space the card actually has, wherever it is placed.",
          "vw-only text ignores zoom and does not fix the cramped layout.",
        ],
        explain: "Components should respond to their container; container queries do that, viewport media queries cannot.",
      },
      {
        type: "order",
        prompt: "Order these cascade layers from lowest to highest priority, as a design system would usually declare them.",
        items: ["reset", "base", "layouts", "components", "utilities"],
        explain: "Resets come first, then element defaults, layout primitives and components, and finally utilities, which should win when applied.",
      },
      {
        type: "single",
        prompt: "System styles are all in cascade layers. A product team writes `.promo .button { color: red; }` without a layer. What happens to buttons inside `.promo`?",
        options: [
          "The layered component style wins, since layers outrank plain CSS",
          "The rule wins, since unlayered normal styles beat layered ones",
          "It depends on which stylesheet the browser happens to load last",
          "It wins if it is more specific than every layered selector",
        ],
        answer: 1,
        feedback: [
          "The reverse is true for normal declarations: unlayered styles win over layered ones.",
          "Right. Unlayered normal declarations beat all layered ones, regardless of specificity.",
          "Layer priority does not depend on load order once the order is declared.",
          "Specificity only matters within the same layer (or among unlayered styles).",
        ],
        explain: "For normal declarations, unlayered styles outrank every layer, which is why systems sit in layers: consumers can override them simply.",
      },
      {
        type: "scenario",
        scenario: "A team built a confirmation modal from `<div role=\"dialog\">`. Users report that Tab moves focus to links behind the modal and that Escape does nothing.",
        prompt: "What is the best foundation for the fix?",
        options: [
          "A native dialog opened with showModal(), labelled by its heading",
          "Add aria-modal=\"true\" to the existing div and keep the rest",
          "An element with the popover attribute and a close button",
          "Add tabindex=\"-1\" to every link on the page while it is open",
        ],
        answer: 0,
        feedback: [
          "Right. showModal() makes the page inert and handles Escape; you add the label and check focus on close.",
          "aria-modal announces modality but does not stop focus leaving or add Escape handling.",
          "A popover is non-modal, so focus can still reach the page behind it.",
          "Changing every link is fragile and misses other focusable elements and Escape.",
        ],
        explain: "Native dialog with showModal() provides inertness, top layer and Escape; label it and test focus.",
      },
      {
        type: "fill",
        prompt: "WCAG 2.2 success criterion 2.5.8 Target Size (Minimum) expects pointer targets to be at least ____ CSS pixels wide and the same number high, with some exceptions.",
        accept: ["24"],
        explain: "SC 2.5.8 (AA, new in WCAG 2.2) sets a 24 by 24 CSS pixel minimum, with exceptions such as sufficient spacing or inline targets.",
      },
      {
        type: "single",
        prompt: "The system is at version 2.7.3. The next release removes the deprecated `elevated` prop from Card and adds a new `tone` prop. What should its version be?",
        options: [
          "2.8.0",
          "2.7.4",
          "3.0.0",
          "2.8.1",
        ],
        answer: 2,
        feedback: [
          "Adding tone alone would be minor, but removing a prop is breaking.",
          "Patch versions are only for backwards-compatible fixes.",
          "Right. Any breaking change makes the release major, resetting minor and patch.",
          "This both mixes bumps and ignores the removal.",
        ],
        explain: "Removing a prop breaks consumers; one breaking change makes the release major.",
      },
      {
        type: "scenario",
        scenario: "The adoption report shows the volunteer rota app at 40% component share. Interviews reveal the team rebuilt the table because the system's table has no sortable columns.",
        prompt: "What is the most useful response from the system team?",
        options: [
          "Require the rota team to switch back to the system table this quarter",
          "Exclude tables from the adoption figures so the number looks fairer",
          "Ask the rota team to contribute sorting via the enhancement process",
          "Accept the local table and stop tracking adoption for the rota app",
        ],
        answer: 2,
        feedback: [
          "Forcing a switch removes a feature users rely on and damages trust in the system.",
          "Changing the measure hides a real gap instead of fixing it.",
          "Right. The finding is a missing variant; contributing it serves the rota team and every future consumer.",
          "Giving up on the product loses the signal that led you to a real roadmap item.",
        ],
        explain: "Low adoption usually points at a gap; route it into the contribution process so the system improves.",
      },
      {
        type: "short",
        prompt: "A manager asks for a single paragraph explaining what a design system for three small product teams should include in its first six months, and what it should leave until later. Write it.",
        modelAnswer: "Start with an audit of the three products to find repeated patterns and defects. In the first six months, deliver a token file (colour, type, spacing) in a standard format with light and dark themes checked for contrast, plus a small set of core components that every product uses, such as button, text field, alert and dialog, built on native elements, documented, tested and versioned. Give it named part-time owners and a simple contribution process. Leave larger patterns, rarely used components and elaborate governance until real repeated needs and adoption data justify them.",
        keyPoints: [
          "Begin with an audit of what already exists",
          "Deliver foundations (tokens, themes) and a few core, accessible components first",
          "Assign ownership and a lightweight contribution and versioning process",
          "Defer rare components and heavy governance until evidence justifies them",
        ],
      },
    ],
  },
};

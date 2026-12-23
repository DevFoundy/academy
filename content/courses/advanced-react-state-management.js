export default {
  id: "advanced-react-state-management",
  version: 1,
  status: "published",
  title: "Advanced React and State Management",
  subtitle: "Decide where state lives, keep it consistent and keep it fast",
  summary: "Go past useState and useEffect: component identity, reducers and state machines, Context, external stores, server-state caching, Actions and optimistic updates, and measured performance work in React 19.",
  description: `You can already build small React apps with \`useState\` and \`useEffect\`. This course is about what happens when those apps grow: state that disagrees with itself, effects that fire twice or race each other, a Context that re-renders half the page, and a list that stutters when someone types.

Each module answers one practical question. How does React decide what to keep and what to throw away? Where should each piece of state live? How do you talk to systems React does not control? How do you treat data that belongs to a server? And how do you find and fix the slow parts without guessing? You will build the underlying ideas yourself, including a tiny external store, a minimal query cache and an optimistic update with rollback, so that libraries such as TanStack Query, Zustand, Redux Toolkit and XState stop being magic.

The lessons follow React 19.3, with version notes wherever behaviour changed in a recent release. Runnable JavaScript exercises check reducers, selectors, stores and cache logic in the browser. In four more exercises you write React code in your own project: two hooks, a data panel with Suspense and a board you profile and fix. Each comes with tests you run yourself and a model answer. The React examples in the lessons are type-checked and tested outside the app, so the behaviour they describe is the behaviour you will see.

The capstone is a booking board for a community repair café: volunteer fixers, repair slots, item intake and a status workflow, with a server-state cache, optimistic updates, URL filters, tests and a written architecture decision.`,
  school: "programming",
  level: "advanced",
  audience: "Developers who have built small React apps with useState and useEffect and want to structure larger ones with confidence.",
  updated: "2026-12",
  tags: [
    "react",
    "state management",
    "useReducer",
    "context",
    "useSyncExternalStore",
    "suspense",
    "actions",
    "useOptimistic",
    "react compiler",
    "testing library",
    "typescript",
  ],
  skills: [
    "Predict when React preserves or resets component state",
    "Design component APIs with composition, compound components and custom hooks",
    "Model state with reducers and finite state machines that rule out impossible states",
    "Synchronise React with external systems using effects and useSyncExternalStore",
    "Manage server state with caching, invalidation, Suspense and optimistic updates",
    "Measure and improve rendering performance, and test behaviour with Testing Library",
  ],
  objectives: [
    "Explain how rendering, reconciliation and component identity decide which state survives an update",
    "Classify each piece of state and choose where it lives: local, lifted, derived, URL, Context or an external store",
    "Write reducers and state machines with discriminated-union actions and immutable updates",
    "Write effects that clean up, ignore stale responses and survive StrictMode, and remove effects that are not needed",
    "Build and use a minimal server-state cache with deduplication, invalidation, Suspense and error boundaries",
    "Use Actions, useActionState, useOptimistic and useFormStatus with correct rollback on failure",
    "Profile before optimising, and choose between the React Compiler, manual memoisation, transitions and Activity",
    "Record a state architecture decision and test components through their behaviour",
  ],
  prerequisites: {
    courses: ["javascript-fundamentals", "typescript-professional-development"],
    knowledge: [
      "Has built small React apps with useState, useEffect, props and JSX",
      "Comfortable with TypeScript basics: type annotations, union types and interfaces",
    ],
  },
  resources: [
    {
      title: "React documentation: Learn",
      url: "https://react.dev/learn",
      note: "The official guide; the Managing State and Escape Hatches chapters pair with this course",
    },
    {
      title: "React API reference",
      url: "https://react.dev/reference/react",
      note: "Every hook and component, with caveats and troubleshooting",
    },
    {
      title: "You Might Not Need an Effect",
      url: "https://react.dev/learn/you-might-not-need-an-effect",
      note: "The official guide to removing unnecessary effects",
    },
    {
      title: "React Testing Library",
      url: "https://testing-library.com/docs/react-testing-library/intro/",
      note: "Official docs for testing components through what users see",
    },
    {
      title: "TanStack Query overview",
      url: "https://tanstack.com/query/latest/docs/framework/react/overview",
      note: "A widely used server-state library; compare its ideas with the cache you build",
    },
    {
      title: "Redux Toolkit",
      url: "https://redux.js.org/toolkit/",
      note: "Official docs for the recommended way to write Redux",
    },
  ],
  glossary: [
    {
      term: "Render",
      definition: "React calling your component function to work out what the UI should look like.",
    },
    { term: "Commit", definition: "The phase in which React applies the differences from a render to the DOM." },
    {
      term: "Reconciliation",
      definition: "React comparing the new element tree with the previous one to decide what to keep, update or replace.",
    },
    {
      term: "Component identity",
      definition: "A component's type and position (and key) in the tree, which decide whether its state is preserved.",
    },
    {
      term: "Key",
      definition: "A prop that identifies an element among its siblings; changing it makes React treat the element as new.",
    },
    {
      term: "Controlled component",
      definition: "A component whose value is owned by its parent and passed in as a prop, with changes reported through a callback.",
    },
    {
      term: "Derived state",
      definition: "A value calculated from existing state or props during render instead of being stored separately.",
    },
    {
      term: "Reducer",
      definition: "A pure function that takes the current state and an action and returns the next state.",
    },
    {
      term: "Discriminated union",
      definition: "A TypeScript union whose members share a literal field (such as type) that tells them apart.",
    },
    {
      term: "Finite state machine",
      definition: "A model with a fixed set of states and explicit transitions between them, triggered by events.",
    },
    {
      term: "Structural sharing",
      definition: "Building a new immutable value that reuses every unchanged branch of the old one.",
    },
    {
      term: "Effect",
      definition: "Code that runs after commit to synchronise a component with a system outside React.",
    },
    {
      term: "External store",
      definition: "State that lives outside React, which components read with useSyncExternalStore.",
    },
    {
      term: "Snapshot",
      definition: "The immutable value an external store returns for the current moment; it must stay the same object until the data changes.",
    },
    {
      term: "Server state",
      definition: "Data owned by a remote system that the client only caches, so it can become stale.",
    },
    {
      term: "Stale-while-revalidate",
      definition: "Showing cached data immediately while fetching a fresh copy in the background.",
    },
    {
      term: "Suspense",
      definition: "A component that shows a fallback while something inside it is not ready to render.",
    },
    {
      term: "Error boundary",
      definition: "A class component that catches rendering errors in its subtree and shows a fallback UI.",
    },
    {
      term: "Action",
      definition: "In React 19, a function (often async) run inside a transition, for which React tracks pending state.",
    },
    {
      term: "Optimistic update",
      definition: "Showing the expected result of a change before the server confirms it, and undoing it if the change fails.",
    },
    {
      term: "Transition",
      definition: "An update marked as non-urgent so React can keep the UI responsive while it renders.",
    },
    {
      term: "Memoisation",
      definition: "Reusing a previous result when the inputs have not changed, instead of recalculating it.",
    },
    {
      term: "ADR",
      definition: "Architecture decision record: a short document stating a decision, its context, the options and the consequences.",
    },
  ],
  modules: [
    {
      id: "component-architecture",
      title: "Component architecture",
      summary: "How React decides which state survives a render, and how to design component APIs with composition, compound components and custom hooks.",
      lessons: [
        {
          id: "render-commit-identity",
          title: "Render, commit and component identity",
          objectives: [
            "Describe the render and commit phases and what reconciliation compares",
            "Predict when React preserves or resets a component's state",
            "Use a key to reset state deliberately when an identity changes",
          ],
          keyTerms: [
            {
              term: "Reconciliation",
              definition: "Comparing the new element tree with the previous one to decide what to keep, update or replace.",
            },
            {
              term: "Component identity",
              definition: "The type, position and key that decide whether React keeps a component's state.",
            },
            {
              term: "Key",
              definition: "A prop that identifies an element among its siblings; changing it remounts the element.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Same slot, different label",
            language: "javascript",
            code: `function Counter({ label }) {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{label}: {n}</button>;
}

function Panel({ showFixer }) {
  return <div>{showFixer ? <Counter label="Fixer" /> : <Counter label="Visitor" />}</div>;
}

// Panel renders with showFixer = true. The user clicks the button 3 times.
// Then the parent re-renders Panel with showFixer = false.`,
            prompt: "What text does the button show after `showFixer` becomes false?",
            accept: ["Visitor: 3"],
            explain: "Both branches render a `Counter` at the same position with no key, so React keeps the same instance and its state (`n` is 3). Only the `label` prop changes. To give each branch its own count, add `key=\"fixer\"` and `key=\"visitor\"`.",
          },
          check: [
            {
              type: "scenario",
              prompt: "Which change is the idiomatic way to reset the draft when the volunteer switches tickets, without an extra render?",
              scenario: "A `NoteDraft` component holds the text of a note in `useState`. The parent renders `<NoteDraft ticketId={ticketId} />`. When the volunteer selects a different ticket, the old note text stays in the box.",
              options: [
                "Render `<NoteDraft key={ticketId} ticketId={ticketId} />`",
                "Add an effect in `NoteDraft` that clears the draft when `ticketId` changes",
                "Pass `ticketId` as the initial value: `useState(ticketId)`",
                "Wrap `NoteDraft` in `memo` so it only re-renders when `ticketId` changes",
              ],
              answer: 0,
              feedback: [
                "Correct. A new key makes React treat it as a new component, so it mounts with fresh state in the same commit.",
                "This works but is the roundabout route: the stale draft renders first, then the effect clears it and triggers a second render. A key resets it directly.",
                "The `useState` argument is read only on the first render, so later ticket changes are ignored.",
                "`memo` controls whether a re-render is skipped; it never resets state. The same instance keeps its draft.",
              ],
              explain: "State belongs to a position and identity in the tree. Changing the key changes the identity, which is the idiomatic way to reset all state inside a component.",
            },
            {
              type: "single",
              prompt: "A `Row` component is declared inside the body of `Board`. Every time `Board` re-renders, text typed into a row's input disappears. Why?",
              options: [
                "Each `Board` render creates a new `Row` function, so React sees a new type and remounts it",
                "Inputs inside nested components are uncontrolled, and React clears them on every commit",
                "React batches the updates from `Board` and `Row` and applies the parent's state to the child",
                "The input needs a `key` prop, without which React cannot match it between renders",
              ],
              answer: 0,
              feedback: [
                "Correct. Component type is compared by reference. A function created during render is a different reference every time, so the old instance and its state are discarded.",
                "Uncontrolled inputs keep their DOM value across renders as long as the element is preserved. The problem is that the element is not preserved.",
                "Batching groups state updates into one render; it never moves state between components.",
                "A key only helps when the type stays the same. Here the type itself changes, so no key can save the state.",
              ],
              explain: "Define components at module level. A nested definition gives the component a new identity on every parent render.",
            },
          ],
          takeaways: [
            "React renders (calls your components) and then commits (applies the differences to the DOM).",
            "State is attached to a component's type and position in the tree, plus its key, not to its props.",
            "Changing a key is the idiomatic way to reset a component's state.",
            "Never define a component inside another component's body.",
          ],
          resources: [
            {
              title: "Render and Commit",
              url: "https://react.dev/learn/render-and-commit",
              note: "Official explanation of the two phases",
            },
            {
              title: "Preserving and Resetting State",
              url: "https://react.dev/learn/preserving-and-resetting-state",
              note: "Official guide to identity, position and keys",
            },
          ],
          body: `A volunteer at a repair café opens the intake screen, types half a note about a wobbly lamp, then clicks the next ticket in the list. The half-written lamp note is still sitting in the text box, now attached to a toaster. Nothing is broken in the sense of an error message. React did exactly what its rules say. This lesson is about those rules, because almost every "state is wrong" bug in a larger app comes from misunderstanding them.

## Render, then commit

When state changes, React does its work in two phases.

1. **Render.** React calls your component functions to find out what the UI should look like now. The result is a tree of React elements: plain objects that describe types and props. Rendering must be pure. It should not change anything outside the function, because React may render a component more than once, or start a render and throw it away. React then compares this tree with the previous one to work out what changed.
2. **Commit.** React applies only those differences to the DOM. Effects run after this phase.

The comparison step is called **reconciliation**. It is not a deep, clever diff of your intentions. It is a fast walk that asks one question at each place in the tree: is this the same component as last time?

## What "the same component" means

React attaches state to a **position in the tree**, not to a variable or a function call. At each position, it compares two things:

- the element **type** (the component function or the tag name), and
- the **key**, if one is given.

If both match the previous render, React keeps the component instance and its state, and only updates its props. If either differs, React unmounts the old instance, throws its state away and mounts a fresh one.

:::warning Misconception: "Passing a new prop gives the component a fresh start"
A new prop value does not reset state. The \`NoteDraft\` below receives a different \`ticketId\`, but it is still the same type at the same position, so its \`useState\` keeps the old draft. Props flow in; state stays put.
:::

## A worked example

\`\`\`typescript
// file: TicketPanel.tsx
import { useState } from "react";

export function NoteDraft({ ticketId }: { ticketId: string }) {
  const [draft, setDraft] = useState("");
  return (
    <label>
      Notes for {ticketId}
      <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />
    </label>
  );
}

export function TicketPanel({ ticketId, resetOnSwitch }: { ticketId: string; resetOnSwitch: boolean }) {
  return resetOnSwitch ? <NoteDraft key={ticketId} ticketId={ticketId} /> : <NoteDraft ticketId={ticketId} />;
}
\`\`\`

Follow it line by line. With \`resetOnSwitch\` set to false, switching from ticket \`T-12\` to \`T-13\` renders a \`NoteDraft\` at the same position with the same type and no key. React keeps the instance, and the draft survives. That is the lamp-note bug.

With \`resetOnSwitch\` set to true, the key changes from \`"T-12"\` to \`"T-13"\`. React treats it as a different component, unmounts the old one and mounts a new one with an empty draft. This is the idiomatic way to reset state when an identity changes: no effect, no extra state, just a key. The specs for this course render this exact component and assert both behaviours.

Keys are not only for lists. Any element can take a key, and changing it is a deliberate "start again" signal.

## Two traps that follow from the rule

**Same position, different meaning.** \`isEditing ? <Field label="Name" /> : <Field label="Email" />\` renders the same type in the same slot, so both branches share one piece of state. If they should be independent, give them different keys.

**Components defined inside components.** If you write \`function Row() {...}\` inside the body of \`Board\`, every render of \`Board\` creates a new function. The type at that position is now a different function from last time, so React remounts \`Row\` and wipes its state on every parent render. Inputs lose focus and typed text disappears. Define components at the top level of a module.

\`\`\`typescript
// file: NestedDefinition.tsx
import { useState } from "react";

export function Board() {
  const [tick, setTick] = useState(0);
  // A new Row function on every render: React sees a new type each time.
  function Row() {
    const [count, setCount] = useState(0);
    return <button onClick={() => setCount(count + 1)}>Row clicks: {count}</button>;
  }
  return (
    <div>
      <button onClick={() => setTick(tick + 1)}>Refresh board ({tick})</button>
      <Row />
    </div>
  );
}
\`\`\`

Click the row button three times, then refresh the board, and the row count goes back to zero. Move \`Row\` outside \`Board\` and it keeps its count.

## Why it matters for state management

Everything later in this course builds on this model. Lifting state up moves it to a position that survives. Keys let you reset deliberately. Context and external stores keep state outside the positions that come and go. When you can predict what survives a render, you stop reaching for effects to patch over surprises.`,
        },
        {
          id: "composition-patterns",
          title: "Composition over configuration",
          objectives: [
            "Replace configuration flags with children and named slots",
            "Choose between a custom hook and a render prop for sharing behaviour",
            "Explain how passing elements as children can avoid re-rendering work",
          ],
          keyTerms: [
            {
              term: "Slot",
              definition: "A prop of type ReactNode (including children) that lets the caller supply part of a component's content.",
            },
            {
              term: "Render prop",
              definition: "A function prop that a component calls with its internal state to get markup back.",
            },
            {
              term: "Configuration prop",
              definition: "A flag or option prop that switches built-in markup or behaviour on and off.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Pick the sharing pattern",
            prompt: "For each need on the repair café board, choose the pattern that fits best.",
            categories: ["Slot (children or ReactNode prop)", "Custom hook", "Render prop", "Compound component"],
            items: [
              {
                text: "A card layout where each page puts different buttons in the footer",
                category: "Slot (children or ReactNode prop)",
              },
              {
                text: "A dialog shell that wraps whatever form content the caller passes",
                category: "Slot (children or ReactNode prop)",
              },
              { text: "Tracking which slots are selected, used by three different screens", category: "Custom hook" },
              { text: "Reading and updating the current filter from the URL", category: "Custom hook" },
              {
                text: "A virtualised list that decides which rows to render and asks the caller how to draw each one",
                category: "Render prop",
              },
              { text: "An accordion whose headers and panels the caller arranges freely", category: "Compound component" },
              {
                text: "A menu button with a trigger, a popup list and items that share open state",
                category: "Compound component",
              },
            ],
            explain: "Slots share structure with open content. Hooks share stateful logic without markup. A render prop is the right tool when the component must control where or when the caller's markup appears. Compound components share state among parts the caller arranges.",
          },
          check: [
            {
              type: "single",
              prompt: "A `SlotCard` has the props `showBadge`, `badgeText`, `actionLabel`, `onAction` and `actionDisabled`. Which refactor follows composition over configuration?",
              options: [
                "Replace them with `meta` and `actions` props of type `ReactNode`",
                "Group them into a single `config` object prop with the same fields",
                "Split the card into `SlotCardWithBadge` and `SlotCardWithAction` variants",
                "Keep the flags and add a `variant` prop that picks preset combinations",
              ],
              answer: 0,
              feedback: [
                "Correct. The caller now passes the badge or button as elements, so new uses need no new props.",
                "This tidies the signature but keeps every flag. The card still has to anticipate each use.",
                "Variants multiply as needs combine: a card with both a badge and an action needs a third component.",
                "Presets are useful for visual consistency, but the content-switching flags remain underneath.",
              ],
              explain: "Flags that switch markup on and off are usually slots in disguise. Accepting `ReactNode` slots moves those decisions to the caller.",
            },
            {
              type: "single",
              prompt: "When is a render prop still a better choice than a custom hook?",
              options: [
                "When the shared logic needs to call `useState` or `useEffect`",
                "When the component decides where the caller's markup renders",
                "When two components need to read exactly the same state value",
                "When the logic must run on the server as well as in the browser",
              ],
              answer: 1,
              feedback: [
                "Custom hooks can call any hook, so this is no reason to prefer a render prop.",
                "Correct. A hook returns data and leaves rendering to the caller; a render prop lets the component call the caller's markup only where it chooses, as in a virtualised list.",
                "Neither pattern shares state between components by itself. Shared state needs a common owner, such as a parent, Context or a store.",
                "Hooks and render props both run wherever the component runs. Server rendering does not favour either.",
              ],
              explain: "Prefer hooks for sharing logic. Keep render props for cases where the component controls the placement or timing of the caller's output.",
            },
          ],
          takeaways: [
            "Boolean and pass-through props are often slots in disguise; accept ReactNode instead.",
            "Custom hooks share stateful logic without adding components to the tree.",
            "Use a render prop only when the component must control where the caller's markup renders.",
            "Elements passed as children can skip re-rendering when the wrapper's own state changes.",
          ],
          resources: [
            {
              title: "Passing Props to a Component: children",
              url: "https://react.dev/learn/passing-props-to-a-component",
              note: "Official guide, including passing JSX as children",
            },
          ],
          body: `Components rarely start out complicated. A \`SlotCard\` for the repair café's booking board begins with a title and a time. Then someone needs a badge for "electrical", then a warning icon, then a button that only coordinators see, then a compact variant for the phone layout. Each request adds a prop. Six months later the card has \`showBadge\`, \`badgeColour\`, \`hideTime\`, \`compact\`, \`actionLabel\`, \`onAction\` and \`actionDisabled\`, and nobody dares touch it.

This is **configuration over composition**: the component tries to predict every use through flags. The alternative is to let the caller pass in the pieces.

## Children and named slots

\`children\` is the most basic slot. Whatever the parent puts between the tags arrives as a prop. You can add more named slots by accepting \`ReactNode\` props.

\`\`\`typescript
// file: SlotCard.tsx
import type { ReactNode } from "react";

interface SlotCardProps {
  title: string;
  meta?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}

export function SlotCard({ title, meta, actions, children }: SlotCardProps) {
  return (
    <article aria-label={title}>
      <header>
        <h3>{title}</h3>
        {meta}
      </header>
      {children}
      {actions ? <footer>{actions}</footer> : null}
    </article>
  );
}

export function CoordinatorSlot() {
  return (
    <SlotCard
      title="Saturday 10:00 - Electrical"
      meta={<p>2 of 3 places booked</p>}
      actions={<button type="button">Assign fixer</button>}
    >
      <p>Bring the item's charger if it has one.</p>
    </SlotCard>
  );
}
\`\`\`

\`SlotCard\` now owns only layout and semantics: an \`article\` with a heading and an optional footer. It knows nothing about badges, coordinators or bookings. New uses need no new props, because the caller composes them.

:::tip A useful test
If a prop's only job is to switch some markup on or off, or to pass text through to one child element, it is probably a slot in disguise.
:::

Composition is not free. Slots give callers more freedom, which also means less consistency. A design system usually mixes both: a small, fixed set of variants for visual consistency (see [UI/UX and Design Systems](#/course/uiux-design-systems)) and slots for content.

## Sharing behaviour: render props and hooks

Slots share markup. Sometimes you need to share **behaviour** instead, such as "track whether this panel is expanded". There are two patterns.

A **render prop** is a function prop that the component calls with its internal state, and the caller returns the markup.

\`\`\`typescript
// file: Expandable.tsx
import { useState } from "react";
import type { ReactNode } from "react";

export function Expandable({ children }: { children: (open: boolean, toggle: () => void) => ReactNode }) {
  const [open, setOpen] = useState(false);
  return <>{children(open, () => setOpen((o) => !o))}</>;
}

export function useExpandable(initial = false) {
  const [open, setOpen] = useState(initial);
  return { open, toggle: () => setOpen((o) => !o) };
}
\`\`\`

The custom hook \`useExpandable\` does the same job with less nesting. In new code, hooks have replaced most render props, because a hook shares logic without adding a wrapper component to the tree, and several hooks combine in one component without the "pyramid" that nested render props create.

Render props still have a place. Use one when the component needs to **control where or when** the caller's markup appears. A virtualised list must decide which rows exist at all, so it calls \`renderRow(item)\` only for visible rows. A hook cannot do that, because a hook returns data and leaves the rendering to you.

## Choosing between them

| You want to share | Reach for |
|---|---|
| Layout and structure with open content | \`children\` and named \`ReactNode\` slots |
| Stateful logic, no markup | A custom hook |
| Logic plus control over where caller markup renders | A render prop |
| A group of parts that work together | A compound component (next lesson) |

:::warning Misconception: "More props make a component more reusable"
Each flag doubles the combinations you have to test and design. A component with seven boolean props has 128 possible configurations, and most of them have never been seen by anyone. Fewer props and more composition usually mean more reuse, not less.
:::

## What composition does to state

Composition has a quieter benefit for state management. When a parent passes elements as \`children\`, those elements are created by the component that renders the wrapper, not by the wrapper itself. If \`SlotCard\` re-renders because its own state changes, the \`children\` prop is the same object as before, and React can skip work for that subtree. Lifting content up into slots is therefore also one of the cheapest performance patterns there is, long before you need any memoisation.`,
        },
        {
          id: "compound-controlled",
          title: "Compound components and controlled APIs",
          objectives: [
            "Build a compound component whose parts share state through Context",
            "Support both controlled and uncontrolled use without copying props into state",
            "Build keyboard and ARIA behaviour into a component's API",
          ],
          keyTerms: [
            {
              term: "Compound component",
              definition: "A set of components that work together and share state through a common parent, usually via Context.",
            },
            {
              term: "Controlled component",
              definition: "A component whose value comes from props, with changes reported through a callback.",
            },
            {
              term: "Uncontrolled component",
              definition: "A component that owns its value internally, optionally starting from a default.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Roving tab index",
            prompt: `Write \`nextTabIndex(current, key, disabled)\` for a tab list.

- \`disabled\` is an array of booleans, one per tab; \`current\` is the index of the focused tab.
- \`"ArrowRight"\` moves to the next enabled tab and \`"ArrowLeft"\` to the previous one, wrapping around the ends.
- \`"Home"\` goes to the first enabled tab and \`"End"\` to the last enabled tab.
- Any other key, or a list where every other tab is disabled, returns \`current\`.`,
            starter: `function nextTabIndex(current, key, disabled) {
  // your code
  return current;
}`,
            solution: `function nextTabIndex(current, key, disabled) {
  const n = disabled.length;
  if (key === "Home" || key === "End") {
    const order = [...Array(n).keys()];
    if (key === "End") order.reverse();
    const found = order.find((i) => !disabled[i]);
    return found === undefined ? current : found;
  }
  const step = key === "ArrowRight" ? 1 : key === "ArrowLeft" ? -1 : 0;
  if (step === 0) return current;
  for (let k = 1; k < n; k++) {
    const i = (current + step * k + n * k) % n;
    if (!disabled[i]) return i;
  }
  return current;
}`,
            tests: [
              {
                name: "ArrowRight moves to the next tab",
                check: "nextTabIndex(0, 'ArrowRight', [false, false, false]) === 1",
              },
              {
                name: "ArrowRight wraps from the last tab to the first",
                check: "nextTabIndex(2, 'ArrowRight', [false, false, false]) === 0",
              },
              {
                name: "ArrowLeft wraps from the first tab to the last",
                check: "nextTabIndex(0, 'ArrowLeft', [false, false, false]) === 2",
              },
              { name: "disabled tabs are skipped", check: "nextTabIndex(0, 'ArrowRight', [false, true, false]) === 2" },
              {
                name: "Home and End skip disabled tabs at the ends",
                check: "nextTabIndex(1, 'Home', [true, false, false]) === 1 && nextTabIndex(0, 'End', [false, false, true]) === 1",
              },
              {
                name: "other keys leave the index unchanged",
                check: "nextTabIndex(1, 'Enter', [false, false, false]) === 1",
              },
              {
                name: "stays put when every other tab is disabled",
                check: "nextTabIndex(1, 'ArrowRight', [true, false, true]) === 1",
              },
            ],
            hints: [
              "Turn the key into a step of +1, -1 or 0 first.",
              "Adding a multiple of `n` before `%` keeps the index positive when stepping left.",
              "Try at most `n - 1` candidates; if none is enabled, return `current`.",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "What is wrong with this design?",
              scenario: "A `Tabs` component accepts a `value` prop and starts with `const [current, setCurrent] = useState(value)`. Clicking a tab calls `setCurrent`. The parent later changes `value` to open the \"History\" tab after a save, but the tabs do not move.",
              options: [
                "The prop is copied into state once and never re-read",
                "The click handler should call `setCurrent` inside `startTransition`",
                "`value` must be wrapped in `useMemo` before it is passed down",
                "The parent should change the `key` of each `Tab`, not the `value`",
              ],
              answer: 0,
              feedback: [
                "Correct. `useState(value)` reads the prop once. Support controlled mode by reading `value` directly when it is defined.",
                "Transitions change update priority, not which value wins. The prop would still be ignored.",
                "Memoising a string changes nothing; the problem is that the prop is never read after the first render.",
                "Remounting each tab would not change the selection, which lives in `Tabs` state.",
              ],
              explain: "A component must have one owner for each value. In controlled mode the owner is the parent, so the component reads the prop and reports changes through `onValueChange`.",
            },
            {
              type: "multi",
              prompt: "Which statements about the compound `Tabs` in this lesson are true? Select all that apply.",
              options: [
                "Rendering a `Tab` outside `Tabs` throws a descriptive error",
                "When `value` is passed, clicking a tab does not change the selection unless the parent updates `value`",
                "When only `defaultValue` is passed, `onValueChange` is never called",
                "Only the selected tab is reachable with the Tab key; arrow keys move between tabs",
              ],
              answers: [0, 1, 3],
              feedback: [
                "True. `useTabs` checks for a missing context and throws a clear message.",
                "True. In controlled mode `select` only reports the request; the parent decides.",
                "False. `onValueChange` is called in both modes if provided, so a parent can observe changes without controlling them.",
                "True. `tabIndex` is 0 only on the selected tab, and the tab list handles the arrow keys.",
              ],
              explain: "The component reads `value` when it is defined and its own state otherwise, always reports changes, and builds the ARIA tabs keyboard model into its parts.",
            },
          ],
          takeaways: [
            "Compound components share state through Context so callers can arrange the parts freely.",
            "Support controlled (value + onChange) and uncontrolled (defaultValue) modes, but never copy a prop into state.",
            "Throw a clear error when a part is used outside its parent.",
            "Bake accessibility (roles, ARIA attributes, keyboard behaviour) into the component so every caller gets it.",
          ],
          resources: [
            {
              title: "ARIA Authoring Practices: Tabs pattern",
              url: "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/",
              note: "Roles, states and keyboard behaviour for tabs",
            },
            {
              title: "createContext",
              url: "https://react.dev/reference/react/createContext",
              note: "Official reference, including the 19.0 provider syntax",
            },
          ],
          body: `Some components only make sense as a group. Tabs are the classic case: a list of tab buttons and a set of panels, where selecting one tab shows one panel. You could build this as a single component that takes an array of \`{ label, content }\` objects. That works until someone needs an icon in one tab, a counter in another, or a panel that lives somewhere else in the layout. Then the array grows configuration fields, and you are back to the flag problem from the previous lesson.

A **compound component** splits the group into parts that share state through Context, and the caller arranges them like ordinary markup.

## A compound Tabs component

\`\`\`typescript
// file: Tabs.tsx
import { createContext, use, useId, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

interface TabsState {
  value: string;
  select: (value: string) => void;
  baseId: string;
}
const TabsContext = createContext<TabsState | null>(null);

function useTabs(): TabsState {
  const ctx = use(TabsContext);
  if (!ctx) throw new Error("Tab parts must be rendered inside <Tabs>");
  return ctx;
}

type TabsProps = { children: ReactNode } & (
  | { defaultValue: string; value?: undefined; onValueChange?: (value: string) => void }
  | { value: string; defaultValue?: undefined; onValueChange: (value: string) => void }
);

export function Tabs({ children, defaultValue = "", value, onValueChange }: TabsProps) {
  const [internal, setInternal] = useState(defaultValue);
  const baseId = useId();
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const select = (next: string) => {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
  };
  return <TabsContext value={{ value: current, select, baseId }}>{children}</TabsContext>;
}

export function TabList({ label, children }: { label: string; children: ReactNode }) {
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const tabs = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const from = tabs.findIndex((t) => t === document.activeElement);
    const step = e.key === "ArrowRight" ? 1 : -1;
    tabs[(from + step + tabs.length) % tabs.length]?.click();
  };
  return <div role="tablist" aria-label={label} onKeyDown={onKeyDown}>{children}</div>;
}

export function Tab({ value, children }: { value: string; children: ReactNode }) {
  const tabs = useTabs();
  const selected = tabs.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={tabs.baseId + "-tab-" + value}
      aria-selected={selected}
      aria-controls={tabs.baseId + "-panel-" + value}
      tabIndex={selected ? 0 : -1}
      onClick={(e) => { tabs.select(value); e.currentTarget.focus(); }}
    >
      {children}
    </button>
  );
}

export function TabPanel({ value, children }: { value: string; children: ReactNode }) {
  const tabs = useTabs();
  if (tabs.value !== value) return null;
  return (
    <div role="tabpanel" id={tabs.baseId + "-panel-" + value} aria-labelledby={tabs.baseId + "-tab-" + value}>
      {children}
    </div>
  );
}
\`\`\`

The parts find each other through \`TabsContext\`, so the caller can put any markup between them. The \`useTabs\` helper throws a clear error if someone renders a \`Tab\` on its own, which is far easier to debug than a silent \`undefined\`.

:::note Version note
Since React 19.0 you can render \`<TabsContext value={...}>\` directly as the provider, and \`use(TabsContext)\` reads it. Older code writes \`<TabsContext.Provider value={...}>\` and \`useContext(TabsContext)\`; both still work in 19.3, and React's release notes say \`Context.Provider\` will be deprecated in a future version.
:::

## Controlled or uncontrolled

Look at how \`Tabs\` decides which value is current. It supports two modes.

- **Uncontrolled:** the caller passes \`defaultValue\` and lets the component own the state. This is easy to use when nobody else cares which tab is open.
- **Controlled:** the caller passes \`value\` and \`onValueChange\`. The component never changes its own selection; it reports the request, and the parent decides. This is what you need when the selected tab must live in the URL, or when the parent must block a change, for example while a form has unsaved edits.

The same split exists for native inputs: \`<input defaultValue>\` versus \`<input value onChange>\`. The rule that makes it work is that **one owner holds the truth**. \`Tabs\` reads \`value\` when it is defined and its own state otherwise. It never copies the prop into state, because a copy goes stale the moment the parent changes the prop.

The \`TabsProps\` union makes callers choose one mode: a starting \`defaultValue\`, or a \`value\` with its \`onValueChange\`. The types cannot check that the string matches a tab, so that is your job. If it matches none, every tab gets \`tabIndex\` -1 and keyboard users cannot reach the tab list.

:::warning Misconception: "useState(props.value) keeps the component in sync"
The argument to \`useState\` is used only on the first render. If the parent later passes a different \`value\`, the internal state ignores it. Either read the prop directly (controlled) or own the state completely (uncontrolled), and do not switch modes during a component's lifetime.
:::

## Accessibility is part of the API

The roles \`tablist\`, \`tab\` and \`tabpanel\`, \`aria-selected\`, the \`aria-controls\` link and arrow-key movement come from the WAI-ARIA Authoring Practices tabs pattern. Only the selected tab is in the Tab order (\`tabIndex\` 0); the arrow keys move between tabs. Building them into the compound component means every caller gets them for free. The [Web Accessibility and Performance Engineering](#/course/web-accessibility-performance) course covers the pattern in depth. This lesson's exercise asks you to write the wrap-around index maths that the arrow keys depend on, with disabled tabs skipped.`,
        },
        {
          id: "custom-hooks",
          title: "Custom hooks as the unit of reuse",
          objectives: [
            "Explain why two components that call the same hook do not share state",
            "Name and shape a custom hook's return value",
            "Identify what a custom hook must not hide from its callers",
          ],
          keyTerms: [
            {
              term: "Custom hook",
              definition: "A function whose name starts with use and that calls other hooks to package reusable stateful logic.",
            },
            {
              term: "Rules of Hooks",
              definition: "Call hooks only at the top level of components or other hooks, never in conditions, loops or plain functions.",
            },
            {
              term: "Updater function",
              definition: "A function passed to a state setter that receives the previous state and returns the next one.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write a hook with a limit",
            prompt: `A volunteer may sign up for a limited number of repair slots. Write \`useLimitedSelection<T>(max: number)\`, a relative of this lesson's \`useSelection\`. It returns \`{ selected, toggle, clear, count, isFull }\`.

- \`selected\` is a \`ReadonlySet<T>\` that starts empty. \`count\` is its size, and \`isFull\` is true when \`count\` has reached \`max\`.
- \`toggle(item)\` removes an item that is selected. It adds an item only while fewer than \`max\` are selected. Otherwise nothing changes.
- The limit holds even when one click calls \`toggle\` twice.
- \`clear()\` empties the selection.

Work in a React and TypeScript project of your own, for example one made with Vite. The checks are tests. To run them, install \`vitest\`, \`jsdom\`, \`@testing-library/react\`, \`@testing-library/dom\` and \`@testing-library/user-event\`, and set \`test: { environment: "jsdom" }\` in your Vitest configuration. You set this up once; three later exercises use it too.

Write the hook in \`useLimitedSelection.ts\`, save these checks next to it and run \`npx vitest run\`. You are done when all three tests pass and you have not changed them.

\`\`\`typescript
// file: useLimitedSelection.test.tsx
import { StrictMode } from "react";
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useLimitedSelection } from "./useLimitedSelection";

afterEach(cleanup);

function Picks({ label }: { label: string }) {
  const { selected, toggle, clear, count, isFull } = useLimitedSelection<string>(2);
  return (
    <section aria-label={label}>
      <p>{[...selected].join(" ") || "none"}, {count} picked{isFull ? ", full" : ""}</p>
      {["ten", "eleven", "noon"].map((t) => <button key={t} onClick={() => toggle(t)}>{t}</button>)}
      <button onClick={() => { toggle("eleven"); toggle("noon"); }}>last two</button>
      <button onClick={clear}>clear</button>
    </section>
  );
}

function setup() {
  render(<StrictMode><Picks label="Ana" /><Picks label="Ben" /></StrictMode>);
  const user = userEvent.setup();
  const panel = (name: string) => within(screen.getByRole("region", { name }));
  const click = (name: string, button: string) => user.click(panel(name).getByRole("button", { name: button }));
  const text = (name: string) => panel(name).getByText(/picked/).textContent;
  return { click, text };
}

it("refuses a new item when full, but still removes one", async () => {
  const { click, text } = setup();
  await click("Ana", "ten");
  await click("Ana", "eleven");
  await click("Ana", "noon");
  expect(text("Ana")).toBe("ten eleven, 2 picked, full");
  await click("Ana", "ten");
  expect(text("Ana")).toBe("eleven, 1 picked");
  await click("Ana", "clear");
  expect(text("Ana")).toBe("none, 0 picked");
});

it("respects the limit when one click toggles twice", async () => {
  const { click, text } = setup();
  await click("Ana", "ten");
  await click("Ana", "last two");
  expect(text("Ana")).toBe("ten eleven, 2 picked, full");
});

it("keeps a separate selection for each component", async () => {
  const { click, text } = setup();
  await click("Ana", "ten");
  expect(text("Ben")).toBe("none, 0 picked");
});
\`\`\`

Then paste your hook below and compare it with the model.`,
            guidance: `If all three tests pass, the hook behaves as described. Then check the design:

- The limit is checked **inside the updater**, against \`prev\`. If the second test fails with three items, you compared with \`selected\` or \`count\` from the render. Both calls in one click see that same old value.
- When the selection is full, the updater returns \`prev\` itself. Same object, so nothing has changed.
- A new \`Set\` is built for every real change. If the buttons seem to do nothing, you probably changed the old one.
- \`count\` and \`isFull\` are calculated from \`selected\`. Storing them would create copies that can disagree with it.
- The third test passes without any work from you, because each call of a hook has its own state.`,
            modelAnswer: `\`\`\`typescript
import { useState } from "react";

export function useLimitedSelection<T>(max: number) {
  const [selected, setSelected] = useState<ReadonlySet<T>>(() => new Set());
  const toggle = (item: T) =>
    setSelected((prev) => {
      if (!prev.has(item) && prev.size >= max) return prev;
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });
  const clear = () => setSelected(new Set());
  return { selected, toggle, clear, count: selected.size, isFull: selected.size >= max };
}
\`\`\``,
          },
          check: [
            {
              type: "single",
              prompt: "Two sibling components each call `useSelection()`. A user ticks a slot in the first. What does the second component show?",
              options: [
                "The ticked slot, as both calls read one shared state",
                "Nothing new: each call holds its own separate state",
                "The ticked slot, once the second component next re-renders",
                "An error, as a hook can be called by one component only",
              ],
              answer: 1,
              feedback: [
                "Hooks share logic, not state. Each call creates state at its own component's position.",
                "Correct. Calling a custom hook is like calling `useState` directly in each component.",
                "Re-rendering does not connect the two states; they are independent forever.",
                "Any number of components can call the same hook; each gets its own state.",
              ],
              explain: "To share a value, put it in one owner (a parent, Context or an external store) and let the hook read from there.",
            },
            {
              type: "fill",
              prompt: "`toggle` builds a new `Set` instead of mutating the old one. React compares old and new state with ____, so a mutated set would look unchanged.",
              accept: ["Object.is", "Object.is()", "reference equality", "referential equality"],
              explain: "React uses `Object.is` to decide whether state changed. Mutating an object keeps the same reference, so React skips the re-render.",
            },
          ],
          takeaways: [
            "A custom hook packages logic; every call still has its own state.",
            "Start a function's name with use only if it calls hooks.",
            "Keep loading and error states, state copies and global side effects visible to callers.",
            "Give each hook one reason to change.",
          ],
          resources: [
            {
              title: "Reusing Logic with Custom Hooks",
              url: "https://react.dev/learn/reusing-logic-with-custom-hooks",
              note: "Official guide to extracting and naming hooks",
            },
          ],
          body: `A **custom hook** is a function whose name starts with \`use\` and which calls other hooks. It is the main unit of reuse for behaviour in React: the place where you put "select several slots", "read the online status" or "load this fixer's profile" so that components can stay focused on what they show.

That definition hides two facts that trip up experienced developers, and a third that matters more as an app grows.

## Fact 1: hooks share logic, not state

\`\`\`typescript
// file: useSelection.ts
import { useState } from "react";

export function useSelection<T>() {
  const [selected, setSelected] = useState<ReadonlySet<T>>(() => new Set());
  const toggle = (item: T) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });
  const clear = () => setSelected(new Set());
  return { selected, toggle, clear, count: selected.size };
}
\`\`\`

\`\`\`typescript
// file: SlotPicker.tsx
import { useSelection } from "./useSelection";

export function SlotPicker({ label, slots }: { label: string; slots: string[] }) {
  const { selected, toggle, count } = useSelection<string>();
  return (
    <fieldset>
      <legend>{label}: {count} selected</legend>
      {slots.map((slot) => (
        <label key={slot}>
          <input type="checkbox" checked={selected.has(slot)} onChange={() => toggle(slot)} />
          {slot}
        </label>
      ))}
    </fieldset>
  );
}
\`\`\`

Render two \`SlotPicker\` components, one for Saturday and one for Sunday, and each gets its own \`selected\` set. Calling a hook is like calling \`useState\` directly in that component: every call creates separate state at that component's position in the tree. The specs check this by ticking a box in one picker and confirming the other still shows "0 selected".

:::warning Misconception: "Two components using the same hook stay in sync"
They don't. If two components must see the same value, the state has to live in one place: lifted into a common parent, provided through Context, or kept in an external store (Module 3). A custom hook can *wrap* any of those, but it does not create shared state on its own.
:::

Notice also that \`toggle\` uses an **updater function** (\`setSelected(prev => ...)\`) and builds a new \`Set\` instead of mutating the old one. React compares state with \`Object.is\`; a mutated set is the same object, so React would see no change and skip the re-render.

## Fact 2: the \`use\` prefix is a contract

The name tells React's lint rules (in \`eslint-plugin-react-hooks\`) and readers that the function follows the Rules of Hooks: call hooks only at the top level, never inside conditions or loops, and only from components or other hooks. A function that calls no hooks should *not* start with \`use\`; make it a plain function. \`formatSlotTime(date)\` is a utility. \`useSlotTime(date)\` promises that it might hold state or subscribe to something.

## What a custom hook must not hide

A good hook hides *how* something is done, not *what* it does. Three things should stay visible to the component that calls it.

1. **Network requests and their states.** A hook called \`useFixer(id)\` that silently fetches is fine, but it must return the loading and error states. A hook that returns only \`fixer\` (possibly \`undefined\`) forces every caller to guess why it is missing.
2. **Copies of state.** A hook that takes a prop, copies it into \`useState\` and syncs it back with an effect creates two sources of truth. The caller cannot see the second one. Derive values during render instead (Module 2).
3. **Global side effects.** A hook that adds a window listener, starts a timer or writes to storage must clean up after itself and should say so in its name or return value. Otherwise, rendering the component twice doubles the work in a way nobody can trace.

A practical review question is: "Could I explain this component's behaviour from its body and the hook *signatures* alone?" If the answer is no, the hook is hiding something important.

## Designing the return value

Return an object when callers usually use most fields by name (\`{ selected, toggle, clear, count }\`); it is easy to extend later. Return a tuple when there are exactly two values and callers will rename them, like \`useState\`. Keep the return type narrow: \`ReadonlySet<T>\` tells callers they must not mutate the set, and TypeScript enforces it.

Finally, give each hook **one reason to change**. \`useBookingPage\` that fetches slots, tracks the selection, reads the URL and focuses the search box is a component in disguise. Split it into hooks that can be tested, reused and replaced on their own.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Why does the form keep the previous visitor's data, and what is the cleanest fix?",
            scenario: "The intake page shows `<VisitorForm visitor={selected} />`. The form copies `visitor.name` into `useState` for editing. When a coordinator selects another visitor in the sidebar, the form still shows the first visitor's name.",
            options: [
              "Same type at the same position keeps its state; add `key={selected.id}`",
              "Props are cached between renders; pass a fresh object with spread syntax",
              "React skipped the render as an optimisation; wrap the form in `memo`",
              "The state was read too early; move the `useState` call into an effect",
            ],
            answer: 0,
            feedback: [
              "Correct. React preserves the instance, and the `useState` initial value is ignored after mount. A key tied to the visitor's id remounts the form.",
              "React does not cache props; the new visitor arrives. It is the state that was copied once and never re-read.",
              "The form did re-render with the new prop. `memo` would only make re-renders rarer, not reset state.",
              "Hooks cannot be called inside effects, and setting state from an effect would cause an extra render with stale data first.",
            ],
            explain: "State is tied to identity. When an edit form must start fresh for a new record, change its key.",
          },
          {
            type: "multi",
            prompt: "Which changes cause React to discard a component's state? Select all that apply.",
            options: [
              "Its `key` changes",
              "It receives a different value for one of its props",
              "Its parent starts rendering a different component type at the same position",
              "Its parent re-renders because the parent's own state changed",
            ],
            answers: [0, 2],
            feedback: [
              "Discards state. A new key is a new identity.",
              "Keeps state. New props update the existing instance.",
              "Discards state. A different type at a position replaces the subtree.",
              "Keeps state. A parent re-render renders the child again but preserves its instance.",
            ],
            explain: "Identity is type plus position plus key. Re-renders and new props keep the instance; a new type or key replaces it.",
          },
          {
            type: "debug",
            prompt: "Clicking a tab in this uncontrolled-or-controlled `Tabs` component never changes the selection when the caller passes only `defaultValue`. Click the faulty line.",
            language: "javascript",
            code: `function Tabs({ defaultValue = "", value, onValueChange, children }) {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const select = (next) => {
    if (isControlled) setInternal(next);
    onValueChange?.(next);
  };
  return <TabsContext value={{ value: current, select }}>{children}</TabsContext>;
}`,
            answerLine: 6,
            fix: "    if (!isControlled) setInternal(next);",
            explain: "Internal state should change only in uncontrolled mode. The condition is inverted, so uncontrolled tabs never update and controlled tabs update an unused state.",
          },
          {
            type: "single",
            prompt: "`useSlotLabel(slot)` only formats a string and calls no hooks. What should you do?",
            options: [
              "Keep the name; helpers used by a component need the prefix",
              "Rename it to `slotLabel`; the prefix promises hook calls",
              "Add a `useMemo` call to match the name",
              "Keep the name, but call it inside an effect; that is what the prefix means",
            ],
            answer: 1,
            feedback: [
              "Any plain function can be called from a component. The prefix is only for functions that call hooks.",
              "Correct. Without the prefix, it can also be called in a loop or after an early return.",
              "Formatting a string is cheap. Adding a hook only to fit the name brings its rules and no benefit.",
              "It returns a value for rendering, so it belongs in the render. Where you call it does not make the name right.",
            ],
            explain: "The `use` prefix tells readers and lint rules that the function calls hooks and must follow the Rules of Hooks. Plain utilities should not carry it.",
          },
          {
            type: "single",
            prompt: "A card component re-renders whenever its hover state changes. Its body is passed in as `children` by the page. What happens to the `children` subtree on a hover change?",
            options: [
              "It re-renders too, like every descendant of a component that re-renders",
              "React can skip it: the children are the same objects as before",
              "It unmounts and remounts, as the card's state changed",
              "It re-renders only if the children are wrapped in `useMemo` by the card",
            ],
            answer: 1,
            feedback: [
              "Descendants created inside the card's own render would re-render, but children were created by the page, which did not re-render.",
              "Correct. The page created those elements earlier, so the `children` prop is the same reference and React bails out of that subtree.",
              "State changes never remount children; only a change of type or key does.",
              "The card cannot memoise elements it did not create, and it does not need to.",
            ],
            explain: "Lifting content into children or slots is a cheap performance pattern: the wrapper's own updates do not re-render content owned by its parent.",
          },
          {
            type: "order",
            prompt: "Put the steps React takes after `setDraft` is called in an event handler in order.",
            items: [
              "React queues the state update",
              "React calls the component function to render the new tree",
              "React reconciles the new tree with the previous one",
              "React commits the differences to the DOM",
              "React runs effects whose dependencies changed",
            ],
            explain: "Updates are queued, then rendering calculates the new tree, reconciliation finds differences, the commit applies them, and effects run after the commit.",
          },
        ],
      },
    },
    {
      id: "where-state-lives",
      title: "Where state lives",
      summary: "Classify state, keep it minimal and consistent, model workflows as reducers and state machines, update nested data immutably and use Context without needless re-renders.",
      lessons: [
        {
          id: "classify-state",
          title: "Classify state before you store it",
          objectives: [
            "Sort state into UI, server, URL, form and derived kinds",
            "Choose a home for each kind of state",
            "Parse and serialise URL state safely at the boundary",
          ],
          keyTerms: [
            {
              term: "Server state",
              definition: "Data owned by a remote system; the client only holds a cached copy that can go stale.",
            },
            {
              term: "URL state",
              definition: "State kept in the address bar so that refresh, Back and shared links preserve it.",
            },
            {
              term: "Derived state",
              definition: "A value calculated from other state or props during render instead of being stored.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Sort the booking board's state",
            prompt: "Classify each value from the repair café booking board by the kind of state it is.",
            categories: ["UI state", "Server state", "URL state", "Form state", "Derived state"],
            items: [
              { text: "Whether the filter drawer is open on a phone", category: "UI state" },
              { text: "Which slot card currently has its details expanded", category: "UI state" },
              { text: "The list of repair slots and how many places are booked", category: "Server state" },
              { text: "The names and skills of volunteer fixers", category: "Server state" },
              { text: "The selected day, so a coordinator can share a link to Saturday's board", category: "URL state" },
              { text: "The search text typed into the board's search box, kept across refreshes", category: "URL state" },
              { text: "The half-typed description in the item intake form", category: "Form state" },
              { text: "The number of free places on the selected day", category: "Derived state" },
              { text: "Whether the Book button is disabled because the slot is full", category: "Derived state" },
            ],
            explain: "Server data is a cached copy of someone else's truth. Anything that refresh, Back or a shared link should keep belongs in the URL. In-progress input belongs to the form. Values you can calculate are derived and never stored.",
          },
          check: [
            {
              type: "scenario",
              prompt: "Where should the category filter live?",
              scenario: "Coordinators filter the board by category (electrical, textiles, bikes). They often paste the board's link into the volunteers' chat so others see the same view, and they complain that refreshing the page resets the filter.",
              options: [
                "In `useState` in the board component",
                "In the URL's query string",
                "In a Context provider at the app root",
                "In `localStorage`, read on mount",
              ],
              answer: 1,
              feedback: [
                "Local state is lost on refresh and cannot be shared in a link.",
                "Correct. The URL survives refresh, supports Back and travels with a shared link.",
                "Context makes the value available deeper in the tree, but it is still lost on refresh and not part of the link.",
                "Storage survives a refresh but is private to one browser, so a pasted link would not carry the filter.",
              ],
              explain: "If refresh, the Back button or a shared link should keep a value, it is URL state.",
            },
            {
              type: "single",
              prompt: "`parseFilters(\"?category=boats&day=tomorrow\")` runs. What does it return for `category` and `day`?",
              options: [
                "`\"boats\"` and `\"tomorrow\"`",
                "It throws a validation error",
                "`\"all\"` and `null`",
                "`undefined` for both fields",
              ],
              answer: 2,
              feedback: [
                "The parser checks values against the allowed categories and a date pattern before accepting them.",
                "The parser is deliberately forgiving: URLs are edited by people, so bad values fall back to defaults instead of throwing.",
                "Correct. Unknown categories fall back to `\"all\"`, and a value that is not a `YYYY-MM-DD` date becomes `null`.",
                "Every field has a defined fallback, so the return type never contains `undefined`.",
              ],
              explain: "Validate at the boundary and fall back to safe defaults, so the rest of the app can trust the parsed type.",
            },
          ],
          takeaways: [
            "Classify state first: UI, server, URL, form or derived.",
            "Server state is a cache of someone else's truth; do not adopt it into local state.",
            "Put anything that refresh, Back or a shared link should keep into the URL, with a forgiving parser.",
            "Derived values are calculated during render, never stored.",
          ],
          resources: [
            {
              title: "Managing State",
              url: "https://react.dev/learn/managing-state",
              note: "Official overview of structuring and sharing state",
            },
            {
              title: "URLSearchParams (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams",
              note: "Reading and writing query strings",
            },
          ],
          body: `Most state-management arguments ("Context or Redux?", "should this be global?") skip a more useful first step: work out what *kind* of state you are looking at. Different kinds have different owners, lifetimes and failure modes, and the right tool follows from the kind.

## Five kinds of state

Take the repair café booking board and sort what it holds.

| Kind | Examples on the board | Who owns the truth | Typical home |
|---|---|---|---|
| **UI state** | Which card is expanded, whether the filter drawer is open, hover and focus | This browser tab | \`useState\` in the nearest component |
| **Server state** | Slots, bookings, fixers, item statuses | The server and its database | A server-state cache (Module 4) |
| **URL state** | Selected day, category filter, search text, current page | The address bar | The URL's query string |
| **Form state** | The intake form while it is being typed | The form, until it is submitted | Uncontrolled inputs, an Action, or local state |
| **Derived state** | Number of free places, filtered list, "is the day full?" | Nobody: it is calculated | A calculation during render |

Two kinds cause most bugs.

**Server state is not yours.** The list of slots on screen is a *copy* of the server's data, taken at some moment. Another coordinator may book the last place a second later. Treating server data like local state (load it once into \`useState\` and edit it there) means your copy silently drifts from reality. Server state needs caching, refetching and invalidation, which Module 4 builds.

**Derived state should not be stored at all.** If you can calculate a value from other state or props, store the inputs and calculate the output during render. A stored copy can disagree with its inputs; a calculation cannot.

:::warning Misconception: "Global state is for data many components use"
How many components read a value says little about where it belongs. Thirty components may show the slot list, but it is still server state and belongs in a cache. Only one component may read the selected day, but if a coordinator wants to share a link to Saturday's board, it belongs in the URL.
:::

## URL state is state

If a user would expect the browser's Back button, a refresh or a shared link to keep something, it belongs in the URL. Filters, tabs that represent pages, search terms and pagination usually qualify. Keeping them in \`useState\` loses them on refresh and makes Back do something surprising.

The URL holds only strings, so you need a parser and a serialiser at the boundary. Make the parser forgiving: URLs are typed, edited and pasted by people.

\`\`\`typescript
// file: boardFilters.ts
export const CATEGORIES = ["all", "electrical", "textiles", "bikes", "furniture"] as const;
export type Category = (typeof CATEGORIES)[number];

export interface BoardFilters {
  day: string | null;
  category: Category;
  q: string;
}

function isCategory(value: string | null): value is Category {
  return value !== null && (CATEGORIES as readonly string[]).includes(value);
}

// Accepts only real dates: 2026-02-31 has the right digits but no such day exists.
function isDay(value: string | null): value is string {
  if (!value || !/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function parseFilters(search: string): BoardFilters {
  const params = new URLSearchParams(search);
  const day = params.get("day");
  const category = params.get("category");
  return {
    day: isDay(day) ? day : null,
    category: isCategory(category) ? category : "all",
    q: params.get("q") ?? "",
  };
}

export function toSearch(filters: BoardFilters): string {
  const params = new URLSearchParams();
  if (filters.day) params.set("day", filters.day);
  if (filters.category !== "all") params.set("category", filters.category);
  if (filters.q) params.set("q", filters.q);
  const s = params.toString();
  return s ? "?" + s : "";
}
\`\`\`

Read it line by line. An unknown category such as \`?category=boats\` falls back to \`"all"\` instead of crashing a \`switch\` statement later. A malformed or impossible date, such as \`2026-13-45\`, becomes \`null\`. Default values are left out of the URL, so the plain board has a clean address, and \`toSearch(parseFilters(x))\` produces a canonical form of any input. The specs check that round trip.

The parser keeps \`q\` exactly as typed, because the search box shows it. If the parser trimmed it, the space after "desk" would vanish before you could type "lamp". Trim where you match instead: \`filters.q.trim().toLowerCase()\`.

In an app with a router, read the filters through its search-params hook and write them with its navigate function. Without a router, reading \`location.search\` during render is not enough: \`history.pushState\` changes the address but re-renders nothing, and the Back button only fires a \`popstate\` event. You need a subscription, which Module 3 builds with \`useSyncExternalStore\`. Either way, the parsed filters are **derived** from the URL; you never copy them into a second \`useState\`.

## Form state is short-lived

While someone types into the intake form, the half-finished values belong to the form. They are not server state yet, and copying every keystroke into a global store adds re-renders and complexity for no benefit. React 19's form Actions (Module 4) let you read the values once, on submit, with \`FormData\`. Keep form state local and promote it only when the server accepts it.

## A classification habit

Before adding any \`useState\`, ask three questions:

1. Can I calculate it from something I already have? Then derive it.
2. Does a server own it? Then cache it; do not adopt it.
3. Should a refresh, the Back button or a shared link keep it? Then put it in the URL.

Only what is left is genuinely local UI or form state, and that is usually a small amount.`,
        },
        {
          id: "colocate-lift-derive",
          title: "Colocate, lift and derive",
          objectives: [
            "Decide whether state should be colocated or lifted",
            "Replace duplicated and contradictory state with ids and derived values",
            "Apply the principles for choosing a minimal state structure",
          ],
          keyTerms: [
            {
              term: "Colocation",
              definition: "Keeping state in the component that uses it, as low in the tree as possible.",
            },
            {
              term: "Lifting state up",
              definition: "Moving state to the closest common parent of the components that need it.",
            },
            {
              term: "Single source of truth",
              definition: "Storing each fact once, so it cannot disagree with a copy of itself.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Derive the board view",
            prompt: `The board stores only \`slots\`, \`category\` and \`selectedId\`. Write \`deriveBoardView(slots, category, selectedId)\` returning an object with:

- \`visible\`: all slots when \`category\` is \`"all"\`, otherwise only slots in that category (original order).
- \`selected\`: the visible slot whose \`id\` equals \`selectedId\`, or \`null\` if there is none.
- \`freePlaces\`: the sum of \`capacity - booked\` over the visible slots.

Do not modify the input array or its objects.`,
            starter: `function deriveBoardView(slots, category, selectedId) {
  const visible = slots;
  return { visible, selected: null, freePlaces: 0 };
}

const slots = [
  { id: "s1", title: "Lamps", category: "electrical", capacity: 3, booked: 1 },
  { id: "s2", title: "Bike brakes", category: "bikes", capacity: 2, booked: 2 },
  { id: "s3", title: "Toasters", category: "electrical", capacity: 4, booked: 0 },
];`,
            solution: `function deriveBoardView(slots, category, selectedId) {
  const visible = category === "all" ? slots : slots.filter((s) => s.category === category);
  const selected = visible.find((s) => s.id === selectedId) ?? null;
  const freePlaces = visible.reduce((sum, s) => sum + (s.capacity - s.booked), 0);
  return { visible, selected, freePlaces };
}

const slots = [
  { id: "s1", title: "Lamps", category: "electrical", capacity: 3, booked: 1 },
  { id: "s2", title: "Bike brakes", category: "bikes", capacity: 2, booked: 2 },
  { id: "s3", title: "Toasters", category: "electrical", capacity: 4, booked: 0 },
];`,
            tests: [
              { name: "\"all\" shows every slot", check: "deriveBoardView(slots, 'all', null).visible.length === 3" },
              {
                name: "a category filters the slots in order",
                check: "deriveBoardView(slots, 'electrical', null).visible.map((s) => s.id).join() === 's1,s3'",
              },
              {
                name: "free places are summed over visible slots",
                check: "deriveBoardView(slots, 'all', null).freePlaces === 6 && deriveBoardView(slots, 'bikes', null).freePlaces === 0",
              },
              {
                name: "the selected slot is looked up by id",
                check: "deriveBoardView(slots, 'all', 's2').selected === slots[1]",
              },
              {
                name: "a selected slot hidden by the filter is not selected",
                check: "deriveBoardView(slots, 'electrical', 's2').selected === null",
              },
              {
                name: "the input is not modified",
                check: "(deriveBoardView(slots, 'bikes', 's2'), slots.length === 3 && slots[0].booked === 1)",
              },
            ],
            hints: [
              "Filter first; every other value is calculated from `visible`.",
              "`find` returns `undefined` when nothing matches; turn that into `null` with `??`.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A detail panel stores the selected slot as `useState<Slot | null>`. After another coordinator books a place, the list shows 3/3 booked but the panel still says 2/3. What is the best fix?",
              options: [
                "Refetch the slot inside the panel whenever it opens",
                "Copy the slot again in an effect when `slots` changes",
                "Store the selected id and look the slot up during render",
                "Freeze the slot object so it cannot be changed",
              ],
              answer: 2,
              feedback: [
                "A second fetch adds a second copy and more network traffic; the two copies can still disagree.",
                "An effect re-syncs the copy one render late and keeps two sources of truth.",
                "Correct. With only the id stored, the panel always reads the current slot from the list.",
                "Freezing prevents mutation but does nothing about a stale copy.",
              ],
              explain: "Store ids, not copies of objects that live elsewhere. Look the object up from its single source on every render.",
            },
            {
              type: "single",
              prompt: "A send button uses `const [isSending, setIsSending] = useState(false)` and `const [isSent, setIsSent] = useState(false)`. What problem does this structure allow?",
              options: [
                "Two `useState` calls in one component render twice",
                "The flags reset whenever the parent re-renders",
                "Both flags can end up true at the same time",
                "React batches the two setters in the wrong order",
              ],
              answer: 2,
              feedback: [
                "Several `useState` calls are fine; updates in one event are batched into one render.",
                "State survives parent re-renders; the issue is the combinations this structure allows.",
                "Correct. Replace the pair with one `status` field such as `\"idle\" | \"sending\" | \"sent\"`.",
                "Batching applies updates in the order they were queued, so order is not the issue.",
              ],
              explain: "Independent booleans that describe one process allow contradictory combinations. A single status value rules them out.",
            },
          ],
          takeaways: [
            "Colocate state by default; lift it only when siblings must agree.",
            "Store ids, not copies of objects owned elsewhere.",
            "Calculate derived values during render instead of syncing them with effects.",
            "Replace sets of related booleans with one status value.",
          ],
          resources: [
            {
              title: "Choosing the State Structure",
              url: "https://react.dev/learn/choosing-the-state-structure",
              note: "Official principles for minimal, consistent state",
            },
            {
              title: "Sharing State Between Components",
              url: "https://react.dev/learn/sharing-state-between-components",
              note: "Official guide to lifting state up",
            },
          ],
          body: `Once you know what kind of state you have, the next question is where in the tree it should live. Three moves cover almost every case: **colocate** state as close as possible to where it is used, **lift** it to the closest common parent when siblings need it, and **derive** anything you can calculate instead of storing it.

## Colocate first

State that only one component uses belongs in that component. An "expanded" flag on one slot card lives in the card. Moving it up "just in case" makes the parent re-render on every toggle and couples components that did not need to know about each other. Colocation is the default; you move state only when a concrete need appears.

## Lift when siblings must agree

When the slot list and the detail panel both need to know which slot is selected, neither can own it. Move the state to their closest common parent and pass it down as props, with a callback for changes. This is "lifting state up", and it is how React keeps siblings consistent without any library.

## Duplicated and contradictory state

The most expensive state bugs come from storing the same fact twice. Here is a version of the board that a busy developer might write.

\`\`\`typescript
// file: SlotBoardBuggy.tsx
import { useEffect, useState } from "react";
import type { Slot } from "./SlotBoard";

export function SlotBoardBuggy({ slots }: { slots: Slot[] }) {
  const [selected, setSelected] = useState<Slot | null>(null);
  const [visible, setVisible] = useState<Slot[]>(slots);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    setVisible(category === "all" ? slots : slots.filter((s) => s.category === category));
  }, [slots, category]);

  return (
    <div>
      <button onClick={() => setCategory("bikes")}>Bikes only</button>
      {visible.map((s) => (
        <button key={s.id} onClick={() => setSelected(s)}>{s.title}</button>
      ))}
      <p>Selected: {selected ? selected.title : "none"}</p>
    </div>
  );
}
\`\`\`

It has three problems.

1. \`selected\` holds a **copy of a slot object**. When the server renames the slot or books a place in it, the list shows the new data but the detail panel keeps the old copy.
2. \`visible\` is **derived state stored in state**, kept in sync by an effect. Every change renders twice: once with the stale list, then again after the effect runs.
3. The two can **contradict each other**. Filter to bikes while an electrical slot is selected, and the panel shows a slot that is no longer on screen.

The fix is to store the minimum: the selected **id** and the filter. Everything else is calculated.

\`\`\`typescript
// file: SlotBoard.tsx
import { useState } from "react";

export interface Slot {
  id: string;
  title: string;
  category: string;
  capacity: number;
  booked: number;
}

export function SlotBoard({ slots }: { slots: Slot[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [category, setCategory] = useState("all");

  const visible = category === "all" ? slots : slots.filter((s) => s.category === category);
  const selected = visible.find((s) => s.id === selectedId) ?? null;
  const freePlaces = visible.reduce((sum, s) => sum + (s.capacity - s.booked), 0);

  return (
    <div>
      <button onClick={() => setCategory("bikes")}>Bikes only</button>
      <p>{freePlaces} free places</p>
      {visible.map((s) => (
        <button key={s.id} aria-pressed={s.id === selectedId} onClick={() => setSelectedId(s.id)}>
          {s.title}
        </button>
      ))}
      <p>Selected: {selected ? selected.title + " (" + selected.booked + "/" + selected.capacity + ")" : "none"}</p>
    </div>
  );
}
\`\`\`

Now \`selected\` is looked up from the current \`slots\` on every render, so a rename or a new booking appears immediately. \`visible\` is a calculation, so there is no extra render and no effect. If the filter hides the selected slot, \`selected\` becomes \`null\` and the panel says "none": the contradiction cannot happen. The specs render both versions with the same updates and show the buggy one holding a stale title.

:::warning Misconception: "Calculating during render is slow, so store the result"
Filtering a few hundred items takes microseconds. Measure before you worry (Module 5). If a calculation really is expensive, cache it with \`useMemo\` or let the React Compiler do it; that is still derivation, with a cache, not a second source of truth.
:::

## Rules for minimal state

The official React guide on choosing state structure boils down to a few rules you can apply in review:

- **Group related state** that always changes together, such as \`{ x, y }\`.
- **Avoid contradictions.** Two booleans \`isSending\` and \`isSent\` allow the impossible combination of both being true. A single \`status\` field does not. The next lesson turns this into a state machine.
- **Avoid redundancy.** If you can calculate it, do not store it.
- **Avoid duplication.** Store ids, not copies of objects that live elsewhere.
- **Avoid deep nesting** where you can; flat, id-keyed data is easier to update (more on this in the lesson on immutable updates).

## Derived does not mean "computed once"

A common half-fix is to calculate the derived value in an effect or in the event handler that changes the filter and store it. That still creates a second copy that can drift. The point of derivation is that the value is recalculated from the current inputs *every time it is read*, so it cannot be out of date.`,
        },
        {
          id: "reducers-state-machines",
          title: "Reducers and state machines",
          objectives: [
            "Model a workflow as a discriminated union of states and events",
            "Write a reducer that ignores invalid transitions",
            "Derive the allowed actions in the UI from the current state",
          ],
          keyTerms: [
            { term: "Reducer", definition: "A pure function (state, action) => nextState." },
            {
              term: "Discriminated union",
              definition: "A union of object types that share a literal tag field, such as status or type.",
            },
            {
              term: "Finite state machine",
              definition: "A fixed set of states with explicit transitions between them, triggered by events.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A booking state machine",
            prompt: `A repair booking moves through these states: \`requested\` → \`confirmed\` → \`checked-in\` → \`done\`. A booking can also be cancelled while it is \`requested\` or \`confirmed\`.

Write \`transition(state, event)\` where \`state\` is \`{ status }\` and \`event\` is \`{ type }\`:

- \`requested\` + \`confirm\` → \`confirmed\`
- \`confirmed\` + \`check-in\` → \`checked-in\`
- \`checked-in\` + \`complete\` → \`done\`
- \`requested\` or \`confirmed\` + \`cancel\` → \`cancelled\`

For any other combination, return the **same state object** so React can skip the update. Never modify the input.`,
            starter: `function transition(state, event) {
  // your code
  return { ...state };
}`,
            solution: `const TRANSITIONS = {
  requested: { confirm: "confirmed", cancel: "cancelled" },
  confirmed: { "check-in": "checked-in", cancel: "cancelled" },
  "checked-in": { complete: "done" },
  done: {},
  cancelled: {},
};

function transition(state, event) {
  const next = TRANSITIONS[state.status]?.[event.type];
  return next ? { ...state, status: next } : state;
}`,
            tests: [
              {
                name: "confirm moves requested to confirmed",
                check: "transition({ status: 'requested' }, { type: 'confirm' }).status === 'confirmed'",
              },
              {
                name: "the full happy path reaches done",
                check: "['confirm', 'check-in', 'complete'].reduce((s, t) => transition(s, { type: t }), { status: 'requested' }).status === 'done'",
              },
              {
                name: "cancel works from requested and confirmed",
                check: "transition({ status: 'requested' }, { type: 'cancel' }).status === 'cancelled' && transition({ status: 'confirmed' }, { type: 'cancel' }).status === 'cancelled'",
              },
              {
                name: "cannot cancel after check-in (same object returned)",
                check: "(() => { const s = { status: 'checked-in' }; return transition(s, { type: 'cancel' }) === s; })()",
              },
              {
                name: "unknown events return the same object",
                check: "(() => { const s = { status: 'done' }; return transition(s, { type: 'confirm' }) === s; })()",
              },
              {
                name: "the input state is not modified",
                check: "(() => { const s = { status: 'requested' }; transition(s, { type: 'confirm' }); return s.status === 'requested'; })()",
              },
            ],
            hints: [
              "A lookup table of `{ [status]: { [eventType]: nextStatus } }` keeps every transition in one place.",
              "Optional chaining (`?.`) handles statuses with no entry.",
            ],
          },
          check: [
            {
              type: "debug",
              prompt: "This reducer lets an item be collected while it is still being diagnosed. Click the faulty line.",
              language: "javascript",
              code: `function repairReducer(state, event) {
  switch (state.status) {
    case "diagnosing":
      if (event.type === "start-repair") return { status: "repairing", fixerId: state.fixerId };
      if (event.type === "collect") return { status: "collected", outcome: "fixed" };
      return state;
    case "repairing":
      return event.type === "finish" ? { status: "fixed", fixerId: state.fixerId } : state;
    default:
      return state;
  }
}`,
              answerLine: 5,
              fix: "      if (event.type === \"give-up\") return { status: \"unrepairable\", reason: event.reason };",
              explain: "Collection is only valid from `fixed` or `unrepairable`. Accepting `collect` while diagnosing creates a transition the workflow does not allow.",
            },
            {
              type: "single",
              prompt: "Why does `repairReducer` return the same `state` object for an event that is not allowed?",
              options: [
                "It lets TypeScript narrow the event type",
                "React sees no change and skips the update",
                "It resets the component's other hooks",
                "It makes the reducer run only once in StrictMode",
              ],
              answer: 1,
              feedback: [
                "Narrowing comes from the `switch` on `status`, not from the return value.",
                "Correct. `Object.is(prev, next)` is true, so React bails out of the update.",
                "A reducer's return value affects only its own state.",
                "StrictMode still calls reducers twice in development; returning the same object does not change that.",
              ],
              explain: "Returning the identical object is the conventional \"nothing happened\" signal, and React uses it to skip work.",
            },
          ],
          takeaways: [
            "Model each real state as a member of a discriminated union, carrying only the data it needs.",
            "Invalid events return the same state object, which lets React skip the update.",
            "Derive the UI's available actions from the state, but keep the guards in the reducer.",
            "Reducers are pure functions, so you can test them without rendering.",
          ],
          resources: [
            {
              title: "Extracting State Logic into a Reducer",
              url: "https://react.dev/learn/extracting-state-logic-into-a-reducer",
              note: "Official guide to useReducer",
            },
            {
              title: "XState documentation",
              url: "https://stately.ai/docs/xstate",
              note: "A statechart library for larger machines",
            },
          ],
          body: `Every item brought to the repair café goes through a lifecycle: received at the desk, diagnosed by a fixer, perhaps waiting for a part, repaired or declared unrepairable, and finally collected. A first version usually models this with flags.

\`\`\`typescript
// file: flags.ts
export interface ItemFlags {
  isAssigned: boolean;
  isWaitingForPart: boolean;
  isFixed: boolean;
  isUnrepairable: boolean;
  isCollected: boolean;
  fixerId?: string;
  partNeeded?: string;
}
\`\`\`

Five booleans allow 32 combinations, and only a handful are real. Nothing stops \`isFixed\` and \`isUnrepairable\` from both being true, or \`isWaitingForPart\` being true with no \`partNeeded\`. Each event handler must remember to flip the right set of flags, and one forgotten line produces a state the UI was never designed for.

## Make impossible states impossible

A **discriminated union** describes each real state as its own type, carrying only the data that state needs.

\`\`\`typescript
// file: repairMachine.ts
export type ItemState =
  | { status: "received" }
  | { status: "diagnosing"; fixerId: string }
  | { status: "awaiting-part"; fixerId: string; part: string }
  | { status: "repairing"; fixerId: string }
  | { status: "fixed"; fixerId: string }
  | { status: "unrepairable"; reason: string }
  | { status: "collected"; outcome: "fixed" | "unrepairable" };

export type ItemEvent =
  | { type: "assign"; fixerId: string }
  | { type: "need-part"; part: string }
  | { type: "part-arrived" }
  | { type: "start-repair" }
  | { type: "finish"; success: true }
  | { type: "finish"; success: false; reason: string }
  | { type: "give-up"; reason: string }
  | { type: "collect" };

export function repairReducer(state: ItemState, event: ItemEvent): ItemState {
  switch (state.status) {
    case "received":
      return event.type === "assign" ? { status: "diagnosing", fixerId: event.fixerId } : state;
    case "diagnosing":
      if (event.type === "need-part") return { status: "awaiting-part", fixerId: state.fixerId, part: event.part };
      if (event.type === "start-repair") return { status: "repairing", fixerId: state.fixerId };
      if (event.type === "give-up") return { status: "unrepairable", reason: event.reason };
      return state;
    case "awaiting-part":
      return event.type === "part-arrived" ? { status: "repairing", fixerId: state.fixerId } : state;
    case "repairing":
      if (event.type !== "finish") return state;
      return event.success
        ? { status: "fixed", fixerId: state.fixerId }
        : { status: "unrepairable", reason: event.reason };
    case "fixed":
    case "unrepairable":
      return event.type === "collect" ? { status: "collected", outcome: state.status } : state;
    case "collected":
      return state;
  }
}

export function allowedEvents(state: ItemState): ItemEvent["type"][] {
  switch (state.status) {
    case "received": return ["assign"];
    case "diagnosing": return ["need-part", "start-repair", "give-up"];
    case "awaiting-part": return ["part-arrived"];
    case "repairing": return ["finish"];
    case "fixed":
    case "unrepairable": return ["collect"];
    case "collected": return [];
  }
}
\`\`\`

This is a **finite state machine**: a fixed set of states, and explicit transitions triggered by events. Look at what the types now guarantee.

- \`fixerId\` exists exactly in the states that have a fixer. Code that reads it must first check \`status\`, and TypeScript narrows the type for you inside each \`case\`.
- "Fixed and unrepairable" cannot be written down at all.
- An event that makes no sense in the current state (collecting an item that is still being diagnosed) returns the **same state object**. React compares with \`Object.is\`, sees no change and skips the update. It may still call this component once to find that out, but it does not re-render the children or run effects.
- Because the \`switch\` covers every status and the function's return type is \`ItemState\`, adding a new status without handling it is a compile error.

The two \`finish\` event shapes are a small but useful trick: a failed repair *must* carry a reason, and TypeScript enforces it.

## Wiring it to a component

\`\`\`typescript
// file: RepairCard.tsx
import { useReducer } from "react";
import { allowedEvents, repairReducer } from "./repairMachine";

export function RepairCard({ item }: { item: string }) {
  const [state, dispatch] = useReducer(repairReducer, { status: "received" });
  const can = allowedEvents(state);
  return (
    <section aria-label={item}>
      <p>Status: {state.status}</p>
      {state.status === "awaiting-part" ? <p>Waiting for: {state.part}</p> : null}
      {can.includes("assign") ? <button onClick={() => dispatch({ type: "assign", fixerId: "fixer-7" })}>Assign fixer</button> : null}
      {can.includes("need-part") ? <button onClick={() => dispatch({ type: "need-part", part: "fuse" })}>Order part</button> : null}
      {can.includes("part-arrived") ? <button onClick={() => dispatch({ type: "part-arrived" })}>Part arrived</button> : null}
      {can.includes("start-repair") ? <button onClick={() => dispatch({ type: "start-repair" })}>Start repair</button> : null}
      {can.includes("finish") ? <button onClick={() => dispatch({ type: "finish", success: true })}>Mark fixed</button> : null}
      {can.includes("collect") ? <button onClick={() => dispatch({ type: "collect" })}>Collected</button> : null}
    </section>
  );
}
\`\`\`

The component asks the machine which events are allowed and renders only those buttons. The reducer still guards every transition, so a stale click cannot push the item into a state the machine does not allow. A second browser tab has its own copy of the state, so the server must check transitions too.

## Why a reducer, and when to stop

\`useReducer\` moves update logic out of event handlers into one pure function. Pure means it can be tested with plain function calls, without rendering anything; the specs call \`repairReducer\` directly. Reach for a reducer when several pieces of state change together, when the next state depends on the previous one in non-trivial ways, or when the same transitions are triggered from many places. For one independent value, \`useState\` is simpler.

Purity is a hard requirement, not a style preference. A reducer must not fetch, write to storage, read the clock or generate random ids. In development, StrictMode calls your reducer twice with the same arguments to expose exactly these mistakes. If a transition needs a side effect, such as notifying the visitor that their item is fixed, perform it in the event handler that dispatches the event, or in an effect that reacts to the new status.

:::tip Libraries for larger machines
Hand-written machines like this one scale to a dozen states. Beyond that, or when you need nested and parallel states, delayed transitions or a visual editor, a statechart library such as XState gives you those features. The model you have just written is the same one it formalises.
:::`,
        },
        {
          id: "immutable-nested",
          title: "Immutable updates of nested data",
          objectives: [
            "Explain why mutating state fails to update the UI and corrupts snapshots",
            "Update nested data with structural sharing",
            "Recognise when to normalise data instead of nesting it",
          ],
          keyTerms: [
            {
              term: "Structural sharing",
              definition: "Creating new objects only along the path to a change and reusing every other branch.",
            },
            {
              term: "Shallow copy",
              definition: "A copy of one level of an object; nested objects are still shared with the original.",
            },
            {
              term: "Normalisation",
              definition: "Storing each entity once in an id-keyed lookup and referring to it by id.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Cancel a booking immutably",
            prompt: `Write \`cancelBooking(board, dayId, slotId, visitor)\` that returns a new board with that visitor's booking removed from the slot.

- Do not modify \`board\` or anything inside it.
- Reuse every day and slot that did not change (same reference).
- If the day, slot or visitor is not found, return the original \`board\` object.`,
            starter: `function cancelBooking(board, dayId, slotId, visitor) {
  const day = board.days.find((d) => d.id === dayId);
  const slot = day && day.slots.find((s) => s.id === slotId);
  if (slot) slot.bookings = slot.bookings.filter((b) => b.visitor !== visitor);
  return board;
}

const board = {
  days: [
    { id: "sat", slots: [
      { id: "s1", bookings: [{ visitor: "Ana", item: "lamp" }, { visitor: "Ben", item: "radio" }] },
      { id: "s2", bookings: [{ visitor: "Cy", item: "bike" }] },
    ] },
    { id: "sun", slots: [{ id: "s3", bookings: [] }] },
  ],
};`,
            solution: `function cancelBooking(board, dayId, slotId, visitor) {
  const day = board.days.find((d) => d.id === dayId);
  const slot = day && day.slots.find((s) => s.id === slotId);
  if (!slot || !slot.bookings.some((b) => b.visitor === visitor)) return board;
  return {
    ...board,
    days: board.days.map((d) =>
      d.id !== dayId ? d : {
        ...d,
        slots: d.slots.map((s) =>
          s.id !== slotId ? s : { ...s, bookings: s.bookings.filter((b) => b.visitor !== visitor) },
        ),
      },
    ),
  };
}

const board = {
  days: [
    { id: "sat", slots: [
      { id: "s1", bookings: [{ visitor: "Ana", item: "lamp" }, { visitor: "Ben", item: "radio" }] },
      { id: "s2", bookings: [{ visitor: "Cy", item: "bike" }] },
    ] },
    { id: "sun", slots: [{ id: "s3", bookings: [] }] },
  ],
};`,
            tests: [
              {
                name: "the booking is removed in the result",
                check: "cancelBooking(board, 'sat', 's1', 'Ana').days[0].slots[0].bookings.map((b) => b.visitor).join() === 'Ben'",
              },
              {
                name: "the original board is unchanged",
                check: "(cancelBooking(board, 'sat', 's1', 'Ana'), board.days[0].slots[0].bookings.length === 2)",
              },
              {
                name: "a new board, day and slot are created on the path",
                check: "(() => { const n = cancelBooking(board, 'sat', 's1', 'Ana'); return n !== board && n.days[0] !== board.days[0] && n.days[0].slots[0] !== board.days[0].slots[0]; })()",
              },
              {
                name: "unchanged days and slots keep their identity",
                check: "(() => { const n = cancelBooking(board, 'sat', 's1', 'Ana'); return n.days[1] === board.days[1] && n.days[0].slots[1] === board.days[0].slots[1]; })()",
              },
              {
                name: "an unknown visitor returns the same board",
                check: "cancelBooking(board, 'sat', 's1', 'Zed') === board",
              },
              {
                name: "an unknown slot returns the same board",
                check: "cancelBooking(board, 'sun', 's9', 'Ana') === board",
              },
            ],
            hints: [
              "Check first whether there is anything to remove; if not, return `board` itself.",
              "Use `map` at each level and return the original element whenever its id does not match.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A reducer does `state.days[0].slots.push(newSlot); return { ...state };`. The new slot appears, but a memoised `DayColumn` for day 0 does not update. Why?",
              options: [
                "Spread makes a deep copy, so `DayColumn` got a stale clone",
                "Day 0 is the same object as before, so the column skips",
                "`push` is not allowed inside reducers and throws in development",
                "Memoised components never re-render when state changes",
              ],
              answer: 1,
              feedback: [
                "Spread copies only the top level, which is exactly why day 0 is still the old object.",
                "Correct. The day and its slots array were mutated in place, so their references did not change and `memo` sees equal props.",
                "React does not inspect reducer bodies; mutation fails silently rather than throwing.",
                "Memoised components re-render when their props change by reference; here the reference did not change.",
              ],
              explain: "Shallow-copying the top level while mutating below it hides the change from every reference comparison beneath.",
            },
            {
              type: "multi",
              prompt: "Which expressions update `slot.bookings` without mutating the original array? Select all that apply.",
              options: [
                "`[...slot.bookings, booking]`",
                "`slot.bookings.toSorted(byTime)`",
                "`slot.bookings.sort(byTime)`",
                "`slot.bookings.with(0, booking)`",
                "`slot.bookings.splice(0, 1, booking)`",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Immutable: spread builds a new array.",
                "Immutable: `toSorted` returns a sorted copy.",
                "Mutating: `sort` reorders the array in place and returns the same array.",
                "Immutable: `with` returns a copy with one element replaced.",
                "Mutating: `splice` edits the original array in place and returns the removed items, not a new array.",
              ],
              explain: "`toSorted`, `toSpliced` and `with` are the copying counterparts of `sort`, `splice` and index assignment.",
            },
          ],
          takeaways: [
            "React compares state by reference, so mutation is invisible to it and corrupts older snapshots.",
            "Copy objects along the path to the change and reuse everything else.",
            "Spread is shallow: nested arrays and objects need their own copies.",
            "When updates get deep, normalise the data into id-keyed lookups.",
          ],
          resources: [
            {
              title: "Updating Objects in State",
              url: "https://react.dev/learn/updating-objects-in-state",
              note: "Official guide to immutable updates",
            },
            {
              title: "Immer documentation",
              url: "https://immerjs.github.io/immer/",
              note: "A helper library for writing immutable updates",
            },
          ],
          body: `React decides whether state changed by comparing references with \`Object.is\`. It never looks inside an object. That one rule explains why mutating state fails silently, and why updating nested data needs a particular technique.

## Why mutation fails

\`\`\`typescript
// file: mutationBug.ts
export interface Booking { visitor: string; item: string }
export interface Slot { id: string; fixerId: string | null; bookings: Booking[] }
export interface Day { id: string; slots: Slot[] }
export interface Board { days: Day[] }

// Wrong: changes the existing objects in place and returns the same board.
export function assignFixerMutating(board: Board, dayId: string, slotId: string, fixerId: string): Board {
  const slot = board.days.find((d) => d.id === dayId)?.slots.find((s) => s.id === slotId);
  if (slot) slot.fixerId = fixerId;
  return board;
}
\`\`\`

If a reducer returns this board, \`Object.is(oldBoard, newBoard)\` is true, so React assumes nothing changed and may skip the render. Worse, any earlier render, memoised selector or undo history that kept a reference to the old board now sees the new value too, because it is the same object. Mutation does not just fail to update the screen; it corrupts every snapshot that shared the object.

## Copy the path, share the rest

The correct update creates new objects **only along the path to the change**: a new board, a new days array, a new day, a new slots array and a new slot. Every other day and slot is reused as-is. This is **structural sharing**.

\`\`\`typescript
// file: boardUpdates.ts
import type { Board, Booking } from "./mutationBug";

export function assignFixer(board: Board, dayId: string, slotId: string, fixerId: string): Board {
  return {
    ...board,
    days: board.days.map((day) =>
      day.id !== dayId
        ? day
        : {
            ...day,
            slots: day.slots.map((slot) => (slot.id !== slotId ? slot : { ...slot, fixerId })),
          },
    ),
  };
}

export function addBooking(board: Board, dayId: string, slotId: string, booking: Booking): Board {
  return {
    ...board,
    days: board.days.map((day) =>
      day.id !== dayId
        ? day
        : {
            ...day,
            slots: day.slots.map((slot) =>
              slot.id !== slotId ? slot : { ...slot, bookings: [...slot.bookings, booking] },
            ),
          },
    ),
  };
}
\`\`\`

Trace \`assignFixer(board, "sat", "s2", "fixer-7")\`. The spread \`{ ...board }\` copies the top level. \`days.map\` returns the *same* object for every day except Saturday, and for Saturday it builds a new day whose \`slots.map\` returns the same object for every slot except \`s2\`. The result shares Sunday, and every other Saturday slot, with the old board by reference. The specs check exactly that: the Sunday object is identical (\`toBe\`) and the changed slot is not.

Sharing matters for performance as well as correctness. A memoised component that receives Sunday's day object can skip rendering because its prop is the same reference. Deep-cloning the whole board with \`structuredClone\` or \`JSON.parse(JSON.stringify(...))\` would be "immutable" but would give every day and slot a new identity, so every memoised child would re-render.

:::warning Misconception: "Spread makes a deep copy"
\`{ ...slot }\` copies one level. The new slot's \`bookings\` is still the same array as the old slot's. Pushing into it would mutate the old state. To change a nested array, create a new one as well: \`[...slot.bookings, booking]\`.
:::

## Reading the update operators

The immutable versions of common operations are worth memorising.

| Mutating | Immutable equivalent |
|---|---|
| \`arr.push(x)\` | \`[...arr, x]\` |
| \`arr.splice(i, 1)\` | \`arr.filter((_, j) => j !== i)\` or \`arr.toSpliced(i, 1)\` |
| \`arr[i] = x\` | \`arr.map((y, j) => (j === i ? x : y))\` or \`arr.with(i, x)\` |
| \`arr.sort()\` | \`arr.toSorted()\` or \`[...arr].sort()\` |
| \`obj.key = v\` | \`{ ...obj, key: v }\` |
| \`delete obj.key\` | \`const { key, ...rest } = obj\` |

\`toSorted\`, \`toSpliced\` and \`with\` are newer array methods that return copies; they are part of ES2023, which this course's TypeScript setup targets.

## Flatten when nesting hurts

When updates reach four or five levels deep, the shape of the data is usually the problem. **Normalising** stores each entity once in a lookup keyed by id, and replaces nesting with id references: \`slotsById\`, \`bookingsById\`, and each slot holding \`bookingIds\`. Then an update touches one entry in one table. Redux Toolkit's entity adapter uses exactly this layout, and Apollo Client's cache also stores each object once and refers to it by id. Other server-state caches, including TanStack Query and the one you build in Module 4, store each response whole under its key.

## Helpers that hide the copying

Libraries such as Immer let you write code that *looks* like mutation against a draft, and produce a structurally shared immutable result. Redux Toolkit uses Immer inside its reducers. It is a convenience, not a different model: the rules above still decide what changes identity. Learn the manual version first so you can recognise when a helper is not doing what you expect.`,
        },
        {
          id: "context-performance",
          title: "Context without the re-render tax",
          objectives: [
            "Decide when Context is the right delivery mechanism",
            "Split state and dispatch into separate contexts",
            "Predict which components re-render when a provided value changes",
          ],
          keyTerms: [
            {
              term: "Context",
              definition: "A way to deliver a value to any descendant without passing it through props.",
            },
            { term: "Provider", definition: "The component that supplies a context value to its subtree." },
            {
              term: "Selector",
              definition: "A function that picks the slice of state a component needs, so it can ignore other changes.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Count the renders",
            language: "javascript",
            code: `const BoardContext = createContext(null);

function BoardProvider({ children }) {
  const [state, dispatch] = useReducer(boardReducer, { bookings: 0 });
  return <BoardContext value={{ state, dispatch }}>{children}</BoardContext>;
}

let renders = 0;
function BookButton() {
  const { dispatch } = use(BoardContext);
  renders++;
  return <button onClick={() => dispatch({ type: "book" })}>Book</button>;
}

// App renders <BoardProvider><BookButton /></BoardProvider> without StrictMode.
// The user clicks Book twice. Each click changes state.
console.log(renders);`,
            prompt: "What number is logged after the two clicks?",
            accept: ["3"],
            explain: "The provider creates a new `{ state, dispatch }` object on every render. Each click changes state, so the value changes and every reader re-renders, even though `BookButton` only uses `dispatch`: one mount plus two updates. With a separate dispatch context it would render once.",
          },
          check: [
            {
              type: "scenario",
              prompt: "Which change stops the cards re-rendering on every keystroke?",
              scenario: "The board keeps `searchText` in a Context at the root, next to `theme` and `currentUser`, all in one value object. Two hundred slot cards read the context to get `theme`. Typing in the search box makes every card re-render.",
              options: [
                "Wrap every card in `memo`",
                "Move `searchText` out of the shared context",
                "Use `useContext` instead of `use`",
                "Read the context in the parent and pass `theme` down",
              ],
              answer: 1,
              feedback: [
                "`memo` does not stop re-renders caused by a context the component reads.",
                "Correct. Keep the fast-changing search text local or in the URL, and leave rarely changing values like theme in their own context.",
                "Both read the same context with the same re-render behaviour.",
                "The parent would re-render on each keystroke and pass the prop down, so the cards would still re-render.",
              ],
              explain: "Every reader of a context re-renders when its value changes. Keep fast-changing values out of contexts that many components read.",
            },
            {
              type: "single",
              prompt: "Why can `dispatch` from `useReducer` go into its own context without causing re-renders?",
              options: [
                "Context ignores function values when comparing",
                "React keeps `dispatch` stable across every render",
                "`dispatch` is wrapped in `useCallback` by the provider",
                "Components that only call functions never re-render",
              ],
              answer: 1,
              feedback: [
                "Context compares any value, functions included, with `Object.is`.",
                "Correct. The dispatch function's identity is stable, so the context value never changes.",
                "No `useCallback` is needed; the stability comes from React itself.",
                "Re-rendering depends on state, props and context changes, not on what the component does with them.",
              ],
              explain: "A stable `dispatch` makes the dispatch context's value constant, so components that only dispatch are unaffected by state changes.",
            },
          ],
          takeaways: [
            "Context delivers a value; it is not a store and has no selectors.",
            "Every reader re-renders when the provided value changes, even inside memo.",
            "Split state from dispatch, and keep fast-changing values out of widely read contexts.",
            "Since React 19.0, render <MyContext value> directly as the provider.",
          ],
          resources: [
            {
              title: "Scaling Up with Reducer and Context",
              url: "https://react.dev/learn/scaling-up-with-reducer-and-context",
              note: "Official guide to splitting state and dispatch contexts",
            },
            {
              title: "Passing Data Deeply with Context",
              url: "https://react.dev/learn/passing-data-deeply-with-context",
              note: "When to use Context and alternatives to it",
            },
          ],
          body: `Context lets a component read a value provided by any ancestor, without passing it through every level as props. It is often described as React's "global state" tool. That description causes two kinds of trouble: Context gets used for things it is bad at, and it gets blamed for re-renders it did not cause.

## What Context is for

Context is a **delivery mechanism**, not a store. It carries a value down the tree. It does not hold state on its own, it has no selectors, and every component that reads it re-renders when the provided value changes (by \`Object.is\`). It is excellent for values that:

- many components at different depths need, and
- change rarely, or change in ways that all readers care about.

Theme, locale, the signed-in user, feature flags and a reducer's \`dispatch\` function are good fits. A fast-changing value that only a few readers care about, such as the text in a search box or a cursor position, is a poor fit.

:::warning Misconception: "Context replaces prop drilling everywhere"
Passing a prop through two or three levels is not a problem to solve. It is explicit and easy to trace. Reach for Context when the same value must reach many places at different depths, or when composition (passing elements as children) cannot remove the drilling.
:::

## The re-render rule

When a provider's \`value\` changes, React re-renders every component that reads that context, even if the part of the value it uses did not change. It also re-renders those readers if they are wrapped in \`memo\`. A common mistake is to put state and the functions that change it in one object.

\`\`\`typescript
const value = { state, dispatch };
return <BoardContext value={value}>{children}</BoardContext>;
\`\`\`

A new \`value\` object is created on every render, so a button that only needs \`dispatch\` re-renders whenever *any* board state changes.

## Split state from dispatch

The pattern from the official "Scaling Up with Reducer and Context" guide is to provide two contexts: one for state and one for \`dispatch\`. React guarantees that \`dispatch\` from \`useReducer\` keeps the same identity for the component's lifetime, so the dispatch context never changes and its readers never re-render because of it.

\`\`\`typescript
// file: BoardProvider.tsx
import { createContext, use, useReducer } from "react";
import type { Dispatch, ReactNode } from "react";

export interface BoardState { bookings: number; capacity: number }
export type BoardAction = { type: "book" } | { type: "cancel" };

function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case "book":
      return state.bookings < state.capacity ? { ...state, bookings: state.bookings + 1 } : state;
    case "cancel":
      return state.bookings > 0 ? { ...state, bookings: state.bookings - 1 } : state;
  }
}

const BoardStateContext = createContext<BoardState | null>(null);
const BoardDispatchContext = createContext<Dispatch<BoardAction> | null>(null);

export function BoardProvider({ capacity, children }: { capacity: number; children: ReactNode }) {
  const [state, dispatch] = useReducer(boardReducer, { bookings: 0, capacity });
  return (
    <BoardStateContext value={state}>
      <BoardDispatchContext value={dispatch}>{children}</BoardDispatchContext>
    </BoardStateContext>
  );
}

export function useBoardState(): BoardState {
  const state = use(BoardStateContext);
  if (!state) throw new Error("useBoardState must be used inside <BoardProvider>");
  return state;
}

export function useBoardDispatch(): Dispatch<BoardAction> {
  const dispatch = use(BoardDispatchContext);
  if (!dispatch) throw new Error("useBoardDispatch must be used inside <BoardProvider>");
  return dispatch;
}
\`\`\`

\`\`\`typescript
// file: BoardWidgets.tsx
import { useBoardDispatch, useBoardState } from "./BoardProvider";

// Test instrumentation only: impure on purpose, to count renders.
export const renderLog: string[] = [];

export function PlacesLeft() {
  const { bookings, capacity } = useBoardState();
  renderLog.push("PlacesLeft");
  return <p>{capacity - bookings} places left</p>;
}

export function BookButton() {
  const dispatch = useBoardDispatch();
  renderLog.push("BookButton");
  return <button onClick={() => dispatch({ type: "book" })}>Book a place</button>;
}
\`\`\`

Render \`<BoardProvider capacity={3}><PlacesLeft /><BookButton /></BoardProvider>\` and click the button twice. \`PlacesLeft\` renders three times (mount plus two updates). \`BookButton\` renders once. It is not wrapped in \`memo\`; it simply is not affected. The two widgets are created by the code that renders the provider and passed in as \`children\`, so when the provider's state changes, React only re-renders components that read a context whose value changed. The specs count these renders. (The \`renderLog\` push is a side effect during render, which you would never ship; it is there only to make render counts visible in a test.)

:::note Version note
Since React 19.0 you render the context object itself as the provider, \`<BoardStateContext value={state}>\`, and you can read it with \`use()\`, which, unlike \`useContext\`, may be called inside conditions. \`<Context.Provider>\` still works in 19.3, but the React team has said it will be deprecated in a future version, so new code should use the shorter form.
:::

## When Context is not enough

Splitting helps, but a state context still re-renders *all* of its readers on *any* state change. If a large board has hundreds of cards each reading one slot, every booking re-renders every card. At that point you need **subscriptions with selectors**: each component subscribes to the slice it reads and re-renders only when that slice changes. That is what external stores give you. Module 3 builds one with \`useSyncExternalStore\`, which is the mechanism libraries such as Zustand and React Redux use.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Which state structure fixes the bug?",
            scenario: "An item card stores `const [status, setStatus] = useState(\"received\")` and `const [fixerId, setFixerId] = useState(null)`. A bug report shows an item in \"repairing\" status with no fixer, which breaks the fixer's avatar component.",
            options: [
              "Add an effect that resets the status when `fixerId` is null",
              "Default `fixerId` to an empty string",
              "Use a union where only fixer states carry `fixerId`",
              "Wrap the avatar in an error boundary",
            ],
            answer: 2,
            feedback: [
              "An effect patches the symptom one render late; the impossible combination can still be created.",
              "An empty id is still not a real fixer; the avatar would still break.",
              "Correct. If `fixerId` is part of the `repairing` state's type, \"repairing without a fixer\" cannot be represented.",
              "A boundary hides the crash but leaves the invalid state in place.",
            ],
            explain: "Make impossible states unrepresentable: each status carries exactly the data it needs.",
          },
          {
            type: "multi",
            prompt: "Which of these should normally be derived during render instead of stored in state? Select all that apply.",
            options: [
              "The list of slots after applying the category filter",
              "Whether the Book button is disabled for a full slot",
              "The text a visitor is currently typing into the search box",
              "The total number of bookings across the selected day",
              "The ID of the slot the visitor has selected",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Derived: it is a calculation from slots and the filter.",
              "Derived: it follows from capacity and booked count.",
              "Stored: user input is a source of truth, not a calculation (in state or the URL).",
              "Derived: it is a sum over data you already have.",
              "Stored: which slot the visitor picked is a choice they made, and nothing else in state can produce it.",
            ],
            explain: "If a value can be calculated from existing state or props, store the inputs and calculate the output.",
          },
          {
            type: "code",
            prompt: "Complete the immutable update so that only the matching slot gets a new object, with `fixerId` set to the given fixer.",
            language: "javascript",
            code: `function assignFixer(day, slotId, fixerId) {
  const slots = day.slots.map((slot) =>
    slot.id !== slotId ? slot : ____
  );
  return { ...day, slots };
}`,
            accept: [
              "{ ...slot, fixerId }",
              "{...slot, fixerId}",
              "{ ...slot, fixerId: fixerId }",
              "{...slot,fixerId:fixerId}",
            ],
            explain: "Spread the old slot into a new object and override the changed field. Unchanged slots are returned as-is, keeping their identity.",
          },
          {
            type: "single",
            prompt: "A `PlacesLeft` component reads the board state context, and a `BookButton` reads only the dispatch context. Both are passed as children to the provider. After one booking, which components re-render?",
            options: [
              "Both, as they sit under the same provider",
              "Only `PlacesLeft`",
              "Neither, unless they are wrapped in `memo`",
              "Only `BookButton`, which triggered the update",
            ],
            answer: 1,
            feedback: [
              "Sitting under a provider does not cause re-renders; reading a context whose value changed does.",
              "Correct. Only the state context's value changed, and `PlacesLeft` reads it.",
              "Context readers re-render on value changes with or without `memo`.",
              "Triggering an update does not re-render the caller unless it reads changed state or context.",
            ],
            explain: "Children created outside the provider re-render only if they read a context whose value changed.",
          },
          {
            type: "fill",
            prompt: "Storing the same fact in two places, such as a copy of the selected slot next to the slot list, breaks the principle of a single source of ____.",
            accept: ["truth"],
            explain: "Each fact should be stored once. Copies drift apart, and the UI shows whichever copy a component happens to read.",
          },
          {
            type: "single",
            prompt: "A coordinator filters the board to Saturday, refreshes the page and is back on Monday's board. Which kind of state should the selected day have been?",
            options: [
              "The day is UI state",
              "The day is server state",
              "The day is URL state",
              "The day is derived state",
            ],
            answer: 2,
            feedback: [
              "That is how it was treated, which is why a refresh lost it.",
              "The server does not own which day a coordinator is viewing.",
              "Correct. The day should have been treated as URL state, so that refresh and shared links keep it.",
              "The selected day is a user choice, not a calculation from other data.",
            ],
            explain: "A view selection that should survive refresh and be shareable is URL state.",
          },
        ],
      },
    },
    {
      id: "effects-external-systems",
      title: "Effects and external systems",
      summary: "Remove effects you do not need, write the ones you do so they clean up and ignore stale results, separate events from effects, and read external stores safely.",
      lessons: [
        {
          id: "might-not-need-effect",
          title: "You might not need an effect",
          objectives: [
            "Explain why computing state in an effect costs an extra render and a stale frame",
            "Replace unnecessary effects with derivation, keys and event handlers",
            "Recognise when an effect is the right tool",
          ],
          keyTerms: [
            {
              term: "Effect",
              definition: "Code that runs after commit to synchronise a component with a system outside React.",
            },
            {
              term: "Chain of effects",
              definition: "Effects that set state which triggers further effects, adding a render per link.",
            },
            {
              term: "Event-specific logic",
              definition: "Work caused by a particular user interaction, which belongs in that interaction's handler.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Effect or not?",
            prompt: "For each piece of logic on the booking board, decide where it belongs.",
            categories: ["Effect", "Calculate during render", "Event handler or Action", "Reset with a key"],
            items: [
              { text: "Keep a live WebSocket subscription to the selected day's bookings", category: "Effect" },
              { text: "Attach a third-party map widget to a div and destroy it on unmount", category: "Effect" },
              { text: "Show \"Fully booked\" when booked equals capacity", category: "Calculate during render" },
              { text: "Sort the visible slots by start time", category: "Calculate during render" },
              { text: "Send an analytics event when the visitor presses Book", category: "Event handler or Action" },
              { text: "Show a confirmation message after a booking request succeeds", category: "Event handler or Action" },
              {
                text: "Clear the intake form when the coordinator switches to another visitor",
                category: "Reset with a key",
              },
              { text: "Start a fixer's comment box empty for each new item", category: "Reset with a key" },
            ],
            explain: "Effects are for synchronising with systems outside React for as long as a component is shown. Calculations belong in render, consequences of a user action belong in its handler, and resetting a subtree's state is a key change.",
          },
          check: [
            {
              type: "single",
              prompt: "`FullDayBadgeEffect` mounts with `booked={3}` and `capacity={3}` outside StrictMode. What does the render log contain?",
              options: [
                "`effect:true`",
                "`effect:false`, then `effect:true`",
                "`effect:true`, then `effect:true` again",
                "`effect:false`",
              ],
              answer: 1,
              feedback: [
                "That is what the derived version logs. The effect version starts from `useState(false)`.",
                "Correct. The first render uses the initial `false`; the effect then sets `true`, causing a second render.",
                "The first render cannot know the answer: the flag is only updated after commit.",
                "The effect does run after the commit and sets the flag, so there is a second render.",
              ],
              explain: "State computed in an effect is always one render behind its inputs, and costs an extra render.",
            },
            {
              type: "scenario",
              prompt: "What is the better design?",
              scenario: "After a booking succeeds, the code sets `setJustBooked(true)`. An effect watches `justBooked`, shows a toast and sends an analytics event. When the visitor navigates away and back, the toast and analytics event fire again.",
              options: [
                "Add a ref that records whether the effect has already run",
                "Show the toast and send the event in the booking handler",
                "Move the effect into a parent that never unmounts",
                "Reset `justBooked` to false at the end of the effect",
              ],
              answer: 1,
              feedback: [
                "A ref hides the double run in one place but keeps the work tied to rendering rather than to the action that caused it.",
                "Correct. The booking caused the toast and the event, so they belong where the booking is handled.",
                "Moving it up changes when it remounts but still ties an action's consequences to rendering.",
                "This adds another render and still re-runs the work if the component remounts with the flag set.",
              ],
              explain: "Logic caused by a specific interaction belongs in that interaction's handler or Action, not in an effect that reacts to a flag.",
            },
          ],
          takeaways: [
            "Effects synchronise with external systems; without one, you probably need no effect.",
            "State computed in an effect shows a stale frame and costs an extra render.",
            "Use render-time calculation, keys and event handlers instead of most effects.",
          ],
          resources: [
            {
              title: "You Might Not Need an Effect",
              url: "https://react.dev/learn/you-might-not-need-an-effect",
              note: "Official catalogue of unnecessary effects and their replacements",
            },
          ],
          body: `\`useEffect\` is the hook most often reached for and most often misused. Its real job is narrow: **synchronise a component with a system outside React**, such as a network connection, a browser API, a third-party widget or a timer. Everything else, the React team argues in its guide "You Might Not Need an Effect", is usually better done without one.

The reason is how effects run. An effect runs *after* React has committed a render to the screen. If the effect then sets state, React has to render again. So an effect that computes something from props or state can show the user a stale frame first and then correct it, and it costs an extra render every time.

## Measuring the extra render

\`\`\`typescript
// file: FullDayBadge.tsx
import { useEffect, useState } from "react";

// Test instrumentation only: pushing to an array during render is impure on purpose, to count renders.
export const badgeRenders: string[] = [];

// With an effect: the stored flag lags one render behind its inputs.
export function FullDayBadgeEffect({ booked, capacity }: { booked: number; capacity: number }) {
  const [isFull, setIsFull] = useState(false);
  useEffect(() => {
    setIsFull(booked >= capacity);
  }, [booked, capacity]);
  badgeRenders.push("effect:" + String(isFull));
  return <p>{isFull ? "Fully booked" : "Places available"}</p>;
}

// Derived: correct on the first render, and only one render.
export function FullDayBadge({ booked, capacity }: { booked: number; capacity: number }) {
  const isFull = booked >= capacity;
  badgeRenders.push("derived:" + String(isFull));
  return <p>{isFull ? "Fully booked" : "Places available"}</p>;
}
\`\`\`

Mount both with \`booked={3}\` and \`capacity={3}\`. The derived badge renders once, showing "Fully booked". The effect badge renders "Places available" first, then the effect runs, sets \`isFull\`, and it renders again. The specs record exactly this sequence: \`effect:false\` followed by \`effect:true\`. On a slow device, users can see the wrong text flash.

## Five common unnecessary effects

**1. Deriving data.** Filtering a list, counting free places, formatting a name. Calculate it during render (Module 2). If it is expensive, cache it with \`useMemo\`.

**2. Resetting state when a prop changes.** An effect that clears the draft when \`ticketId\` changes renders the old draft first. Give the component \`key={ticketId}\` instead (Module 1).

**3. Logic that belongs to an event.** "When the booking succeeds, show a confirmation and send an analytics event" is caused by a click, not by a render. Put it in the click handler or the form Action. A common anti-pattern stores a \`submitted\` flag in state and lets an effect notice it and do the work. That splits one cause across two places and makes the work rerun if the component remounts.

\`\`\`typescript
// file: BookButton.tsx
import { useState } from "react";

export function BookButton({ onBook }: { onBook: () => Promise<void> }) {
  const [message, setMessage] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  async function handleClick() {
    setIsBooking(true);
    setMessage("");
    try {
      // The click causes the booking, so the follow-up lives here too.
      await onBook();
      setMessage("Booked. We have emailed your confirmation.");
    } catch {
      setMessage("We could not book this slot. Please try again.");
    }
    setIsBooking(false);
  }
  return (
    <>
      <button onClick={handleClick} disabled={isBooking}>Book this slot</button>
      <p role="status">{message}</p>
    </>
  );
}
\`\`\`

The handler covers the whole story of the click: the button is disabled while the request runs, and the visitor hears about success and failure alike.

**4. Chains of effects.** One effect sets \`day\`, which triggers an effect that sets \`slots\`, which triggers an effect that sets \`selected\`. Each link adds a render and a chance for the links to run in an unexpected order. Compute what you can during render and do the rest in the event that started the chain.

**5. Notifying a parent about a state change.** An effect that calls \`onChange(value)\` after every change runs one render late and can loop if the parent sets state in response. Call \`onChange\` in the same event handler that updates the local state, or make the component controlled.

:::warning Misconception: "Effects are lifecycle methods for functional components"
Thinking "run this after mount" leads to effects that should be events or calculations. Think instead "keep this external thing in sync with these values". If there is no external thing, there should be no effect.
:::

## When an effect is right

Keep an effect when the component must stay in sync with something React does not control, for as long as it is on screen:

- subscribing to a WebSocket channel for a slot's live bookings,
- connecting a map or chart widget to a DOM node,
- listening to \`window\` events such as \`online\` and \`offline\` (or better, using \`useSyncExternalStore\`, later in this module),
- fetching data when there is no framework or cache to do it (and then with the cleanup rules in the next lesson).

A good effect has a clear setup and a matching cleanup, and running setup, cleanup and setup again would be harmless. That property matters because React does exactly that in development, as you will see next.`,
        },
        {
          id: "effects-cleanup-races",
          title: "Effects that clean up and ignore stale results",
          objectives: [
            "Write effects whose setup and cleanup are symmetric",
            "Explain what StrictMode's extra setup and cleanup cycle reveals",
            "Prevent out-of-order responses from overwriting newer data",
          ],
          keyTerms: [
            {
              term: "Cleanup function",
              definition: "The function an effect returns, run before the next setup and on unmount.",
            },
            {
              term: "Race condition",
              definition: "A bug where the result depends on which of several asynchronous operations finishes first.",
            },
            {
              term: "AbortController",
              definition: "A browser API that can cancel an in-flight fetch by aborting its signal.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write a search hook that cleans up",
            prompt: `The hook below searches past repairs on the server while a coordinator types. It has three faults: it sends a request for every keystroke, a late answer can replace a newer one, and a failed request is never reported. Fix it.

- Call \`search\` only when \`query\` has stayed the same for \`delayMs\` milliseconds.
- When \`query\` changes or the component unmounts, cancel the wait, abort the running request and ignore its answer.
- Report \`"loading"\` until the current query has its own answer. Never show one query's results under another.
- Report a rejected request as \`"error"\` with its message.

Work in a React and TypeScript project of your own, for example one made with Vite. The checks are tests. Use the test set-up from the "Custom hooks as the unit of reuse" exercise. Start from this code in \`useRepairSearch.ts\`, and keep the types and the signature.

\`\`\`typescript
import { useEffect, useState } from "react";

export type SearchRepairs = (query: string, signal: AbortSignal) => Promise<string[]>;
export type SearchState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; results: string[] };

export function useRepairSearch(query: string, search: SearchRepairs, delayMs: number): SearchState {
  const [state, setState] = useState<SearchState>({ status: "loading" });
  useEffect(() => {
    setTimeout(() => {
      search(query, new AbortController().signal).then((results) => setState({ status: "success", results }));
    }, delayMs);
  }, [query, search, delayMs]);
  return state;
}
\`\`\`

Save these checks next to it and run \`npx vitest run\`. All four tests fail at first. You are done when they pass and you have not changed them. They use fake timers, so the waits take no real time.

\`\`\`typescript
// file: useRepairSearch.test.tsx
import { StrictMode } from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useRepairSearch } from "./useRepairSearch";
import type { SearchRepairs } from "./useRepairSearch";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { cleanup(); vi.useRealTimers(); });

function Search({ query, search }: { query: string; search: SearchRepairs }) {
  const state = useRepairSearch(query, search, 300);
  if (state.status === "error") return <p role="alert">{state.message}</p>;
  return <p role="status">{state.status === "loading" ? "loading" : state.results.join()}</p>;
}

function fakeSearch() {
  const calls: { query: string; signal: AbortSignal; resolve: (r: string[]) => void; reject: (e: Error) => void }[] = [];
  const search: SearchRepairs = (query, signal) =>
    new Promise((resolve, reject) => { calls.push({ query, signal, resolve, reject }); });
  return { calls, search };
}
const show = (query: string, search: SearchRepairs) => <StrictMode><Search query={query} search={search} /></StrictMode>;
const pass = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });
const text = () => screen.getByRole("status").textContent;

it("sends one request, 300 ms after the last change", async () => {
  const { calls, search } = fakeSearch();
  const { rerender } = render(show("l", search));
  await pass(200);
  rerender(show("la", search));
  await pass(200);
  rerender(show("lamp", search));
  await pass(299);
  expect(calls).toHaveLength(0);
  await pass(1);
  expect(calls.map((c) => c.query)).toEqual(["lamp"]);
  await act(async () => calls[0]?.resolve(["Desk lamp"]));
  expect(text()).toBe("Desk lamp");
});

it("aborts the old request and ignores its late answer", async () => {
  const { calls, search } = fakeSearch();
  const { rerender } = render(show("lamp", search));
  await pass(300);
  rerender(show("bike", search));
  expect(calls[0]?.signal.aborted).toBe(true);
  await pass(300);
  await act(async () => calls[1]?.resolve(["Red bike"]));
  await act(async () => calls[0]?.resolve(["Desk lamp"]));
  expect(text()).toBe("Red bike");
  rerender(show("kettle", search));
  expect(text()).toBe("loading"); // never the bike under the word kettle
});

it("sends nothing if the component unmounts during the wait", async () => {
  const { calls, search } = fakeSearch();
  const { unmount } = render(show("lamp", search));
  await pass(100);
  unmount();
  await pass(1000);
  expect(calls).toHaveLength(0);
});

it("reports a failed request", async () => {
  const { calls, search } = fakeSearch();
  render(show("lamp", search));
  await pass(300);
  await act(async () => calls[0]?.reject(new Error("Search is down")));
  expect(screen.getByRole("alert").textContent).toBe("Search is down");
});
\`\`\`

Then paste your hook below and compare it with the model.`,
            guidance: `If all four tests pass, the hook behaves as described. Then check the design:

- One effect starts two things, a timer and a request, so its cleanup stops both: \`clearTimeout\` and \`controller.abort()\`.
- The \`ignore\` flag is still needed. The fake \`search\` in the tests never looks at the signal, and a real one may already have its answer when you abort.
- \`"loading"\` is derived: each result is stored with its query and shown only while the two match. Setting it at the top of the effect instead would show the old results for one commit.
- The tests run in StrictMode, and there is still one request. The first setup's timer is cleared before it fires.
- \`search\` is a dependency, so callers must pass a stable function.`,
            modelAnswer: `\`\`\`typescript
import { useEffect, useState } from "react";

export type SearchRepairs = (query: string, signal: AbortSignal) => Promise<string[]>;
export type SearchState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; results: string[] };

export function useRepairSearch(query: string, search: SearchRepairs, delayMs: number): SearchState {
  const [result, setResult] = useState<{ query: string; state: SearchState } | null>(null);
  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();
    const settle = (state: SearchState) => { if (!ignore) setResult({ query, state }); };
    const timer = setTimeout(() => {
      search(query, controller.signal).then(
        (results) => settle({ status: "success", results }),
        (error: unknown) => settle({ status: "error", message: error instanceof Error ? error.message : "Request failed" }),
      );
    }, delayMs);
    return () => {
      ignore = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, search, delayMs]);
  return result?.query === query ? result.state : { status: "loading" };
}
\`\`\``,
          },
          check: [
            {
              type: "single",
              prompt: "In `useFixerProfile`, the user selects Ana, then Ben. Ben's response arrives first, then Ana's. What prevents Ana's profile from replacing Ben's?",
              options: [
                "React discards state updates from promises that settle late",
                "The `AbortController` makes Ana's promise resolve to `undefined`",
                "Ana's effect run has its own `ignore`, set to true by cleanup",
                "The dependency array stops the first effect from completing",
              ],
              answer: 2,
              feedback: [
                "React applies any state update you make; it has no idea the response is stale.",
                "Aborting makes a real `fetch` reject, not resolve to `undefined`; and an injected fetcher may ignore the signal entirely. The `ignore` flag is what guarantees correctness.",
                "Correct. Each effect run closes over its own `ignore` variable, and the cleanup that runs when `fixerId` changes sets it to true.",
                "Dependencies decide when the effect re-runs; they cannot stop a promise that has already started.",
              ],
              explain: "A per-run flag set by cleanup makes late results harmless. Aborting the request is a bandwidth bonus on top.",
            },
            {
              type: "single",
              prompt: "A developer sees a booking posted twice in development and adds `if (hasRun.current) return;` to the effect. Why is this a poor fix?",
              options: [
                "Refs cannot be read inside effects, just in event handlers",
                "It hides a missing cleanup that will still bite in production",
                "StrictMode will throw an error when it detects the ref",
                "The effect will now stop running in production builds",
              ],
              answer: 1,
              feedback: [
                "Refs can be read in effects; that is one of their main uses.",
                "Correct. Remounts happen in production too. Posting a booking is caused by a user action and belongs in a handler.",
                "StrictMode does not look for refs; the effect simply runs once less in development.",
                "It would still run once in production. The problem is what it hides, not that it stops working.",
              ],
              explain: "StrictMode's double run exposes effects that are not safe to restart. Fix the effect, or move action-driven work to its event handler.",
            },
          ],
          takeaways: [
            "Every effect setup needs a cleanup that undoes it.",
            "In development StrictMode runs setup, cleanup, setup; production remounts do the same.",
            "Guard async results with a per-run ignore flag, and abort requests when you can.",
            "Since React 19.3, StrictMode also double-invokes effects during hydration.",
          ],
          resources: [
            {
              title: "Synchronizing with Effects",
              url: "https://react.dev/learn/synchronizing-with-effects",
              note: "Official guide, including cleanup and data fetching races",
            },
            {
              title: "StrictMode",
              url: "https://react.dev/reference/react/StrictMode",
              note: "What the development-only checks do",
            },
          ],
          body: `When an effect *is* the right tool, it has to be written so that it can start, stop and start again at any moment. Two problems show up when it is not: work that never gets cleaned up, and responses that arrive in the wrong order.

## Setup and cleanup are a pair

An effect's function is the **setup**. The function it returns is the **cleanup**. React runs the cleanup before running the setup again with new dependencies, and when the component unmounts. Think of every effect as "start synchronising with these values" and "stop synchronising with the old values".

\`\`\`typescript
// file: channel.ts
export interface Channel {
  connect(room: string, onMessage: (text: string) => void): () => void;
}

export const connectionLog: string[] = [];

export const fakeChannel: Channel = {
  connect(room) {
    connectionLog.push("connect:" + room);
    return () => connectionLog.push("disconnect:" + room);
  },
};
\`\`\`

\`\`\`typescript
// file: SlotFeed.tsx
import { useEffect, useState } from "react";
import type { Channel } from "./channel";

export function SlotFeed({ day, channel }: { day: string; channel: Channel }) {
  const [messages, setMessages] = useState<{ day: string; text: string }[]>([]);
  useEffect(() => {
    const disconnect = channel.connect("slots-" + day, (text) => setMessages((m) => [...m, { day, text }]));
    return disconnect;
  }, [day, channel]);
  const shown = messages.filter((m) => m.day === day);
  return <ul aria-label={"Updates for " + day}>{shown.map((m, i) => <li key={i}>{m.text}</li>)}</ul>;
}
\`\`\`

The cleanup is the function \`connect\` returns. Switch \`day\` from Saturday to Sunday and React disconnects from \`slots-sat\` before connecting to \`slots-sun\`. Without the cleanup, every day you visited would stay connected, and going back to Saturday would open a second connection and show each new message twice.

Each message records its day, and the visible list is derived during render. Calling \`setMessages([])\` in the effect instead would show Saturday's messages under Sunday's label for one commit, which is the state reset the previous lesson told you to avoid.

## StrictMode runs setup, cleanup, setup

In development, \`<StrictMode>\` deliberately mounts each component, unmounts it and mounts it again. For effects, that means one extra **setup → cleanup** cycle before the real setup. With \`SlotFeed\` inside StrictMode, the log after mounting is:

\`\`\`text
connect:slots-sat
disconnect:slots-sat
connect:slots-sat
\`\`\`

The specs assert this exact sequence. If your effect misbehaves when run twice, for example by opening two connections or posting a booking twice, the bug is in the effect: in production, the same sequence happens whenever a component is hidden and shown again, or remounted after navigation.

:::warning Misconception: "Use a ref to stop the effect running twice"
A \`hasRun\` ref silences the symptom in development and leaves the missing cleanup in place. Fix the effect so that setup followed by cleanup leaves nothing behind. For work that truly must happen once per app load, such as initialising an analytics library, run it outside components, at module level.
:::

:::note Version note
StrictMode's extra checks are development-only; production builds are unaffected. Since React 19.0, during StrictMode's double render, \`useMemo\` and \`useCallback\` reuse the result of the first call. Since React 19.3, effects are also double-invoked when a StrictMode tree is **hydrated** from server-rendered HTML, and after Fast Refresh, matching what client-only roots already did. If an app that uses server rendering started showing double effect logs in development after upgrading to 19.3, this is why.
:::

## Race conditions in data fetching

Fetching in an effect has a subtle bug. A volunteer clicks fixer Ana, then quickly clicks fixer Ben. Two requests are in flight. If Ana's response arrives *after* Ben's, a naive effect sets Ana's profile last, and the page shows Ana under Ben's name.

\`\`\`typescript
// file: useFixerProfile.ts
import { useEffect, useState } from "react";

export interface Fixer { id: string; name: string; skills: string[] }
export type FetchFixer = (id: string, signal: AbortSignal) => Promise<Fixer>;

export type ProfileState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; fixer: Fixer };

export function useFixerProfile(fixerId: string, fetchFixer: FetchFixer): ProfileState {
  const [result, setResult] = useState<{ id: string; state: ProfileState } | null>(null);
  useEffect(() => {
    let ignore = false;
    const controller = new AbortController();
    const settle = (state: ProfileState) => { if (!ignore) setResult({ id: fixerId, state }); };
    fetchFixer(fixerId, controller.signal).then(
      (fixer) => settle({ status: "success", fixer }),
      (error: unknown) => settle({ status: "error", message: error instanceof Error ? error.message : "Request failed" }),
    );
    return () => {
      ignore = true;
      controller.abort();
    };
  }, [fixerId, fetchFixer]);
  return result?.id === fixerId ? result.state : { status: "loading" };
}
\`\`\`

\`\`\`typescript
// file: FixerProfile.tsx
import { useFixerProfile } from "./useFixerProfile";
import type { FetchFixer } from "./useFixerProfile";

export function FixerProfile({ fixerId, fetchFixer }: { fixerId: string; fetchFixer: FetchFixer }) {
  const profile = useFixerProfile(fixerId, fetchFixer);
  if (profile.status === "loading") return <p role="status">Loading fixer...</p>;
  if (profile.status === "error") return <p role="alert">Could not load fixer: {profile.message}</p>;
  return <h2>{profile.fixer.name}</h2>;
}
\`\`\`

Each run of the effect gets its own \`ignore\` variable, captured by its closures. When \`fixerId\` changes, React runs the old cleanup first, which sets the *old* run's \`ignore\` to true. Ana's late response then reaches a closure that ignores it. The \`AbortController\` goes further and tells the network layer to cancel the request, which saves bandwidth; \`fetch\` rejects with an \`AbortError\`, which the \`ignore\` check also swallows. The specs resolve Ben's request first and Ana's second, and the heading still says Ben.

Loading is derived too: the hook stores each result with the id it belongs to, and reports "loading" until that id matches \`fixerId\`. Many examples call \`setState({ status: "loading" })\` at the top of the effect instead. That shows the old profile for one commit, and the \`set-state-in-effect\` rule in \`eslint-plugin-react-hooks\` flags it.

The \`fetchFixer\` function is injected rather than imported. That keeps the hook testable, and it is a hint: it belongs in a dependency array, so callers must pass a stable function (defined at module level, or memoised). Module 4 replaces hand-written fetching effects like this with a cache, which also deduplicates requests and keeps data between screens.`,
        },
        {
          id: "effect-events",
          title: "Separating events from effects",
          objectives: [
            "Distinguish reactive from non-reactive logic inside an effect",
            "Use useEffectEvent to read the latest values without re-synchronising",
            "Apply the rules that limit where Effect Events may be called",
          ],
          keyTerms: [
            {
              term: "Reactive value",
              definition: "A prop, state or value calculated from them, which an effect must list as a dependency if it reads it.",
            },
            {
              term: "Effect Event",
              definition: "A function from useEffectEvent that reads the latest props and state but is not a dependency.",
            },
            {
              term: "Re-synchronisation",
              definition: "Running an effect's cleanup and setup again because a dependency changed.",
            },
          ],
          exercise: {
            type: "predict",
            title: "How many connections?",
            language: "javascript",
            code: `// LiveAlerts from this lesson, rendered with a fresh channel.
// <LiveAlerts day="sat" muted={false} channel={channel} onAlert={show} />

// Then, one re-render at a time:
//   muted={true}
//   muted={false}
//   muted={true}
//   day="sun"

console.log(channel.log.join(","));`,
            prompt: "No StrictMode. What is logged?",
            accept: ["connect:bookings-sat,disconnect:bookings-sat,connect:bookings-sun"],
            explain: "`muted` is read inside the Effect Event, so changing it never re-runs the effect. Only the change of `day` runs the cleanup for Saturday and the setup for Sunday.",
          },
          check: [
            {
              type: "multi",
              prompt: "Which uses of an Effect Event returned by `useEffectEvent` follow the rules? Select all that apply.",
              options: [
                "Calling it inside a message callback registered by an effect",
                "Passing it as an `onClick` prop to a child button",
                "Listing it in the effect's dependency array",
                "Calling it from inside another Effect Event",
              ],
              answers: [0, 3],
              feedback: [
                "Allowed. This is the intended use: logic triggered from an effect that needs the latest values.",
                "Not allowed. Effect Events must not be passed to other components; a click handler already sees the latest values.",
                "Not allowed. Its identity is intentionally unstable, and it is excluded from dependencies by design.",
                "Allowed. Effect Events may be called from effects or from other Effect Events.",
              ],
              explain: "Effect Events are local helpers for effects: call them from effects, never during render, never pass them on, never list them as dependencies.",
            },
            {
              type: "single",
              prompt: "An effect connects to `\"bookings-\" + day` and its callback reads `fixerFilter`. Changing the filter should change which alerts are shown, not reconnect. Where should `fixerFilter` be read?",
              options: [
                "In the effect, with `fixerFilter` in the dependency array",
                "In the effect, leaving `fixerFilter` out of the dependencies",
                "In an Effect Event called from the message callback",
                "In a `useCallback` that the effect lists as a dependency",
              ],
              answer: 2,
              feedback: [
                "This is correct-but-wasteful: every filter change disconnects and reconnects, and messages can be lost.",
                "The callback would keep reading the filter from the render in which the effect ran, so it would go stale.",
                "Correct. The Effect Event reads the latest filter without making it a reason to reconnect.",
                "The callback's identity would change with the filter, so the effect would reconnect just as before.",
              ],
              explain: "Values that affect what happens to an event, but not what you are connected to, belong in an Effect Event.",
            },
          ],
          takeaways: [
            "Split effect logic into reactive (re-synchronise) and non-reactive (read the latest) parts.",
            "useEffectEvent, stable since React 19.2, extracts the non-reactive part.",
            "Call Effect Events only from effects; never pass them on or list them as dependencies.",
            "Never use an Effect Event to silence a dependency that should re-synchronise.",
          ],
          resources: [
            {
              title: "useEffectEvent",
              url: "https://react.dev/reference/react/useEffectEvent",
              note: "Official reference and caveats",
            },
            {
              title: "Separating Events from Effects",
              url: "https://react.dev/learn/separating-events-from-effects",
              note: "Official guide to reactive and non-reactive logic",
            },
          ],
          body: `The repair café board has a live alert: when someone books a place in the day you are viewing, a short message appears, with a sound unless the coordinator has muted alerts. The effect that subscribes to the booking channel needs to read \`muted\`. If you list \`muted\` as a dependency, toggling the mute switch disconnects and reconnects the channel, and any booking that arrives during the reconnect is lost. If you leave it out of the dependencies, the handler keeps reading the value of \`muted\` from the render in which the effect was set up, and the switch appears to do nothing.

Neither is right, because the effect mixes two kinds of logic.

## Reactive and non-reactive logic

- **Reactive logic** should re-run when its values change. *Which channel to connect to* depends on \`day\`; a new day must mean a new connection.
- **Non-reactive logic** should read the *latest* values but must not cause anything to re-run. *What to do with a message* depends on \`muted\`, but changing \`muted\` is no reason to reconnect.

The second kind is conceptually an **event**: something that happens at a moment (a message arrives) and uses whatever the settings are at that moment. React's \`useEffectEvent\` hook lets you pull that logic out of the effect.

\`\`\`typescript
// file: liveChannel.ts
export type Disconnect = () => void;

export function createLiveChannel() {
  const listeners = new Map<string, (text: string) => void>();
  const log: string[] = [];
  return {
    log,
    connect(room: string, onMessage: (text: string) => void): Disconnect {
      log.push("connect:" + room);
      listeners.set(room, onMessage);
      return () => {
        log.push("disconnect:" + room);
        listeners.delete(room);
      };
    },
    emit(room: string, text: string) {
      listeners.get(room)?.(text);
    },
  };
}

export type LiveChannel = ReturnType<typeof createLiveChannel>;
\`\`\`

\`\`\`typescript
// file: LiveAlerts.tsx
import { useEffect, useEffectEvent } from "react";
import type { LiveChannel } from "./liveChannel";

interface LiveAlertsProps {
  day: string;
  muted: boolean;
  channel: LiveChannel;
  onAlert: (alert: { text: string; sound: boolean }) => void;
}

export function LiveAlerts({ day, muted, channel, onAlert }: LiveAlertsProps) {
  // Non-reactive: always sees the latest muted and onAlert, never triggers a reconnect.
  const onBooking = useEffectEvent((text: string) => {
    onAlert({ text, sound: !muted });
  });

  // Reactive: reconnects only when the day or the channel changes.
  useEffect(() => {
    return channel.connect("bookings-" + day, (text) => onBooking(text));
  }, [day, channel]);

  return <p>Live alerts for {day}{muted ? " (muted)" : ""}</p>;
}
\`\`\`

Walk through it. The effect depends on \`day\` and \`channel\` only. Inside, the message callback calls \`onBooking\`, the **Effect Event**. Every time it is called, it runs with the \`muted\` and \`onAlert\` values from the latest committed render. So the coordinator can mute and unmute as often as they like: the connection log shows a single \`connect:bookings-sat\`, and the next booking message arrives with \`sound: false\`. Change \`day\` to Sunday and the effect reconnects, as it should. The specs check both.

:::note Version note
\`useEffectEvent\` is stable as of React 19.2. It is not available in the stable releases before that, so older code solves this problem with a "latest ref": a \`useRef\` updated on every render and read inside the effect's callback. That works, but the ref has to be kept up to date by hand. On React 19.2 or later, prefer \`useEffectEvent\`.
:::

## Rules for Effect Events

The React reference for \`useEffectEvent\` is strict about how the returned function may be used, and the lint rules in \`eslint-plugin-react-hooks\` enforce it.

1. **Call it only from inside effects** (or other Effect Events), never during rendering and never from ordinary event handlers. A click handler already sees the latest values; it needs no wrapper.
2. **Do not pass it to other components or hooks.** Its identity is intentionally not stable, which is why it is also never listed in a dependency array.
3. **Do not use it to silence the dependency linter.** If a value *should* re-synchronise the effect, it belongs in the dependency array. Wrapping it in an Effect Event to make a warning go away reintroduces the stale-value bugs the linter exists to catch.

:::warning Misconception: "useEffectEvent is a better useCallback"
\`useCallback\` returns a function with a stable identity that you may pass anywhere and list as a dependency. An Effect Event is the opposite: an unstable function, usable only inside effects, whose purpose is to read fresh values without being a dependency.
:::

## Deciding which side a value goes on

Ask one question about each value an effect reads: "If this value changes, should the external system be re-synchronised?"

| Value | Re-synchronise? | Where it goes |
|---|---|---|
| \`day\` (which room to join) | Yes | Effect dependencies |
| \`channel\` (which server) | Yes | Effect dependencies |
| \`muted\` (how to present an alert) | No | Read inside the Effect Event |
| \`onAlert\` (parent's callback) | No | Read inside the Effect Event |
| Visitor's display name for a log line | No | Read inside the Effect Event |

Getting this split right is what keeps effects from reconnecting too often while still behaving correctly. It also makes effects simpler to read: the dependency array now lists exactly the things that define *what* you are connected to.`,
        },
        {
          id: "external-store",
          title: "External stores with useSyncExternalStore",
          objectives: [
            "Read browser APIs and external stores with useSyncExternalStore",
            "Build a minimal store with subscribe, getState and setState",
            "Write selectors that return cached snapshots",
          ],
          keyTerms: [
            { term: "External store", definition: "State held outside React that components subscribe to." },
            {
              term: "Snapshot",
              definition: "The value getSnapshot returns; it must stay the same until the data changes.",
            },
            {
              term: "Subscribe function",
              definition: "A function that registers a change listener and returns a function that removes it.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A store with selector subscriptions",
            prompt: `Complete \`createStore(initial)\` so it returns \`{ getState, setState, subscribe, subscribeTo }\`:

- \`setState(update)\` calls \`update(prev)\`. If the result is the same object (\`Object.is\`), do nothing. Otherwise store it and call every listener.
- \`subscribe(listener)\` adds a listener and returns a function that removes it.
- \`subscribeTo(selector, onSliceChange)\` calls \`onSliceChange(next, prev)\` only when \`selector(state)\` changes (by \`Object.is\`). It returns an unsubscribe function.`,
            starter: `function createStore(initial) {
  let state = initial;
  const listeners = new Set();
  return {
    getState: () => state,
    setState(update) {
      state = update(state);
    },
    subscribe(listener) {
      listeners.add(listener);
    },
    subscribeTo(selector, onSliceChange) {
      return () => {};
    },
  };
}`,
            solution: `function createStore(initial) {
  let state = initial;
  const listeners = new Set();
  const store = {
    getState: () => state,
    setState(update) {
      const next = update(state);
      if (Object.is(next, state)) return;
      state = next;
      listeners.forEach((listener) => listener());
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    subscribeTo(selector, onSliceChange) {
      let prev = selector(state);
      return store.subscribe(() => {
        const next = selector(state);
        if (Object.is(next, prev)) return;
        const old = prev;
        prev = next;
        onSliceChange(next, old);
      });
    },
  };
  return store;
}`,
            tests: [
              {
                name: "setState replaces state and notifies listeners",
                check: "(() => { const s = createStore({ n: 0 }); let calls = 0; s.subscribe(() => calls++); s.setState((p) => ({ n: p.n + 1 })); return s.getState().n === 1 && calls === 1; })()",
              },
              {
                name: "returning the same object notifies nobody",
                check: "(() => { const s = createStore({ n: 0 }); let calls = 0; s.subscribe(() => calls++); s.setState((p) => p); return calls === 0; })()",
              },
              {
                name: "unsubscribe stops notifications",
                check: "(() => { const s = createStore({ n: 0 }); let calls = 0; const off = s.subscribe(() => calls++); off(); s.setState((p) => ({ n: 1 })); return calls === 0; })()",
              },
              {
                name: "subscribeTo fires only when the slice changes",
                check: "(() => { const s = createStore({ a: 0, b: 0 }); const seen = []; s.subscribeTo((st) => st.a, (next, prev) => seen.push(prev + '>' + next)); s.setState((p) => ({ ...p, b: 5 })); s.setState((p) => ({ ...p, a: 2 })); return seen.join() === '0>2'; })()",
              },
              {
                name: "subscribeTo returns a working unsubscribe",
                check: "(() => { const s = createStore({ a: 0 }); let calls = 0; const off = s.subscribeTo((st) => st.a, () => calls++); off(); s.setState(() => ({ a: 1 })); return calls === 0; })()",
              },
            ],
            hints: [
              "Guard `setState` with `Object.is(next, state)` before notifying.",
              "`subscribeTo` can be built on `subscribe`: remember the previous slice in a closure.",
            ],
          },
          check: [
            {
              type: "debug",
              prompt: "This hook causes an infinite render loop and a warning that `getSnapshot` should be cached. Click the faulty line.",
              language: "javascript",
              code: `function useSlotSummary(id) {
  return useSyncExternalStore(
    slotStore.subscribe,
    () => ({ booked: slotStore.getState().booked[id] }),
  );
}`,
              answerLine: 4,
              fix: "    () => slotStore.getState().booked[id],",
              explain: "The snapshot function builds a new object on every call, so React always sees a changed value. Return a primitive or an existing object from the state instead.",
            },
            {
              type: "single",
              prompt: "Two `SlotCardLive` components read `s1` and `s2` through `useStore`. `book(\"s1\")` runs. Which cards re-render?",
              options: [
                "Both, as both are subscribed to the store",
                "Neither, until a parent re-renders",
                "Only the `s1` card",
                "Only cards inside a Context provider",
              ],
              answer: 2,
              feedback: [
                "Both are notified, but React compares each card's selected snapshot and re-renders only where it changed.",
                "Store updates schedule re-renders directly; no parent is involved.",
                "Correct. The `s2` selector still returns `0`, so React skips that card.",
                "The store does not use Context at all.",
              ],
              explain: "Selector-based subscriptions re-render only components whose selected value changed, which is what Context cannot do.",
            },
          ],
          takeaways: [
            "Prefer useState and useReducer; use useSyncExternalStore to integrate with state outside React.",
            "subscribe returns an unsubscribe function and should keep a stable identity.",
            "getSnapshot must return the same value until the data changes.",
            "Selector subscriptions re-render only components whose slice changed.",
          ],
          resources: [
            {
              title: "useSyncExternalStore",
              url: "https://react.dev/reference/react/useSyncExternalStore",
              note: "Official reference, including the caching rule",
            },
            {
              title: "Zustand documentation",
              url: "https://zustand.docs.pmnd.rs/",
              note: "A small store library built on the same subscribe-and-select idea",
            },
          ],
          body: `Context re-renders every reader when its value changes. For a busy board with hundreds of cards, you want each card to re-render only when *its* slot changes. That needs **subscriptions with selectors**: state kept outside React, and each component subscribing to the slice it reads. React's hook for reading such state safely is \`useSyncExternalStore\`.

## When to use it

The official reference is clear that \`useState\` and \`useReducer\` should be your first choice, and that \`useSyncExternalStore\` is mostly useful for integrating with code outside React. Two situations qualify:

- **Browser APIs** whose values change on their own, such as \`navigator.onLine\`, \`matchMedia\` or the URL.
- **A store that lives outside the component tree**, whether a library (Zustand, Redux) or a small one you write because many distant components need fine-grained subscriptions.

## A browser API first

\`\`\`typescript
// file: useOnlineStatus.ts
import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

export function useOnlineStatus(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
}
\`\`\`

The hook takes three functions. \`subscribe\` registers React's change callback and returns an unsubscribe function. \`getSnapshot\` returns the current value. The optional \`getServerSnapshot\` supplies a value during server rendering; without it, server rendering throws. \`subscribe\` is defined at module level on purpose: if you pass a new function on every render, React unsubscribes and resubscribes every time.

## The URL as a store

The same hook completes the URL state from Module 2. The Back button fires \`popstate\`, but \`pushState\` and \`replaceState\` fire no event, so the function that writes the URL must notify the subscribers itself.

\`\`\`typescript
// file: useBoardFilters.ts
import { useSyncExternalStore } from "react";
// The parser and serialiser from "Classify state before you store it".
import { parseFilters, toSearch } from "../classify-state/boardFilters";
import type { BoardFilters } from "../classify-state/boardFilters";

const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("popstate", onChange);
  };
}

export function setBoardFilters(next: BoardFilters, mode: "push" | "replace" = "push") {
  const url = location.pathname + toSearch(next) + location.hash;
  if (mode === "push") history.pushState(null, "", url);
  else history.replaceState(null, "", url);
  listeners.forEach((listener) => listener());
}

export function useBoardFilters(): BoardFilters {
  const search = useSyncExternalStore(subscribe, () => location.search, () => "");
  return parseFilters(search);
}
\`\`\`

The snapshot is the query string, not the parsed object. A string compares equal until the URL changes, while \`parseFilters\` returns a new object on every call. Use \`"push"\` for a day or category, so Back undoes the choice. Use \`"replace"\` for each keystroke in the search box, so Back does not step through single letters.

## A tiny store of your own

\`\`\`typescript
// file: createStore.ts
export interface Store<T> {
  getState: () => T;
  setState: (update: (prev: T) => T) => void;
  subscribe: (listener: () => void) => () => void;
}

export function createStore<T>(initial: T): Store<T> {
  let state = initial;
  const listeners = new Set<() => void>();
  return {
    getState: () => state,
    setState(update) {
      const next = update(state);
      if (Object.is(next, state)) return;
      state = next;
      listeners.forEach((listener) => listener());
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
\`\`\`

\`\`\`typescript
// file: useStore.ts
import { useCallback, useSyncExternalStore } from "react";
import type { Store } from "./createStore";

export function useStore<T, S>(store: Store<T>, selector: (state: T) => S): S {
  const getSnapshot = useCallback(() => selector(store.getState()), [store, selector]);
  return useSyncExternalStore(store.subscribe, getSnapshot, getSnapshot);
}
\`\`\`

The store is about twenty lines. State is replaced, never mutated, and \`setState\` notifies listeners only when the new state is a different object. \`useStore\` turns any selector into a subscription. When the store changes, React calls \`getSnapshot\` for each subscribed component and re-renders only those whose selected value changed by \`Object.is\`.

\`\`\`typescript
// file: SlotCards.tsx
import { createStore } from "./createStore";
import { useStore } from "./useStore";

export interface SlotsState { booked: Record<string, number> }
export const slotStore = createStore<SlotsState>({ booked: { s1: 0, s2: 0 } });
// Test instrumentation only: impure on purpose, to count renders.
export const cardRenders: string[] = [];

const selectBooked = (id: string) => (state: SlotsState) => state.booked[id] ?? 0;
const selectors = { s1: selectBooked("s1"), s2: selectBooked("s2") };

export function SlotCardLive({ id }: { id: "s1" | "s2" }) {
  const booked = useStore(slotStore, selectors[id]);
  cardRenders.push(id);
  return <p>{id}: {booked} booked</p>;
}

export function book(id: string) {
  slotStore.setState((s) => ({ booked: { ...s.booked, [id]: (s.booked[id] ?? 0) + 1 } }));
}
\`\`\`

Render two cards and call \`book("s1")\`. The \`s1\` card re-renders; the \`s2\` card's selector still returns \`0\`, so it does not. The specs check this with the render log, and also check that unmounting a card removes its listener.

## The snapshot rule

\`getSnapshot\` must return the **same value** when nothing has changed. React may call it many times per render, and if it returns a different object each time, React concludes that the store keeps changing. The result is an infinite render loop, and React warns that the result of \`getSnapshot\` should be cached.

:::warning Misconception: "A selector can build whatever object it needs"
\`(state) => ({ count: state.booked.s1, label: "Lamps" })\` returns a new object on every call, so it breaks the snapshot rule. Select primitives or existing objects from the state. If you need a derived object, select its inputs and build it in render, or memoise the selector so that it returns the previous result when its inputs are unchanged. This lesson's exercise and Module 5 return to memoised selectors.
:::

## Libraries in the same shape

Zustand's stores have essentially this interface: create a store, read slices with a selector hook. Redux adds a reducer and dispatched actions in front of \`setState\`, and React Redux's \`useSelector\` subscribes the same way. Knowing the twenty-line version means you can read their documentation as variations on a theme, and you can decide whether a library's extra features (middleware, devtools, persistence) are worth a dependency for your app.

One caveat from the reference: if a store changes during a non-blocking transition, React falls back to a blocking update, because an external store cannot keep several versions of its state. Keep that in mind when combining stores with the transition features in Module 5.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Which effect, if any, is needed?",
            scenario: "A `SlotList` receives `slots` and `sortBy` props. The current code keeps `sortedSlots` in state and updates it in an effect whenever `slots` or `sortBy` changes.",
            options: [
              "Keep the effect, but add `sortedSlots` to its dependencies",
              "No effect: sort during render, with `useMemo` if it is slow",
              "Use `useLayoutEffect` so the sort happens before paint",
              "Move the effect to the parent and pass `sortedSlots` down",
            ],
            answer: 1,
            feedback: [
              "Adding the state it sets to its own dependencies creates a loop risk and keeps the extra render.",
              "Correct. Sorting is a calculation from props, so it belongs in render.",
              "A layout effect hides the stale frame but still renders twice and keeps two sources of truth.",
              "Moving the effect does not remove it; the parent would render twice instead.",
            ],
            explain: "Derived values never need an effect. Calculate them during render and cache them only if profiling shows a cost.",
          },
          {
            type: "order",
            prompt: "`useFixerProfile` runs for Ana, then the user selects Ben. Put the events in order.",
            items: [
              "Effect for Ana starts the request with its own ignore = false",
              "The user selects Ben and React re-renders",
              "Cleanup for Ana sets Ana's ignore to true and aborts her request",
              "Effect for Ben starts a new request",
              "Ana's request settles and the result is ignored",
            ],
            explain: "When a dependency changes, React runs the previous cleanup before the next setup, so the old run is marked stale before any late result can arrive.",
          },
          {
            type: "single",
            prompt: "After upgrading a server-rendered app to React 19.3, a developer sees an effect's setup log twice in development on the first page load, which did not happen on 19.2. What explains it?",
            options: [
              "A regression in 19.3 that also double-mounts components in production",
              "StrictMode now also double-invokes effects during hydration",
              "The React Compiler is now running each effect twice per render",
              "Hydration now ignores effect cleanup functions",
            ],
            answer: 1,
            feedback: [
              "The extra checks are development-only; production builds are unaffected.",
              "Correct. Since 19.3, StrictMode's extra setup and cleanup also applies to hydrated roots, matching client-only roots.",
              "The compiler memoises values; it does not change how often React runs effects.",
              "Cleanup still runs between the two setups; that is the point of the check.",
            ],
            explain: "19.3 made hydrated StrictMode trees behave like client roots: one extra setup and cleanup in development.",
          },
          {
            type: "multi",
            prompt: "Which situations are good uses of `useSyncExternalStore`? Select all that apply.",
            options: [
              "Reading `navigator.onLine` and updating on online and offline events",
              "Holding the open/closed state of a single dropdown",
              "Subscribing cards to slices of a store shared across the app",
              "Reading the result of `matchMedia` for a reduced-motion preference",
              "Fetching the list of slots from the server when the page first loads",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Good use: a browser value that changes on its own, with events to subscribe to.",
              "Poor fit: local UI state belongs in `useState`.",
              "Good use: fine-grained subscriptions to a store outside React.",
              "Good use: `matchMedia` exposes a value and change events.",
              "Poor fit: a one-off request is not a subscription to a changing source. Use your framework's data loading, a data-fetching library or `use` with a cached promise.",
            ],
            explain: "Use it for state outside React: browser APIs and stores. Local state stays in `useState` or `useReducer`.",
          },
          {
            type: "fill",
            prompt: "The hook added in React 19.2 that lets an effect read the latest props without listing them as dependencies is called ____.",
            accept: ["useEffectEvent", "useEffectEvent()"],
            explain: "`useEffectEvent` extracts non-reactive logic from an effect. The function it returns may only be called from effects.",
          },
          {
            type: "single",
            prompt: "A component calls `useSyncExternalStore((cb) => store.subscribe(cb), getSnapshot)` with an inline arrow function. What happens?",
            options: [
              "React throws an error about unstable functions",
              "React resubscribes to the store on every render",
              "The component never receives updates",
              "Nothing different from passing `store.subscribe`",
            ],
            answer: 1,
            feedback: [
              "React accepts it; it is a performance problem, not an error.",
              "Correct. A new `subscribe` function on each render makes React unsubscribe and subscribe again.",
              "Updates still arrive; the subscription is merely recreated each time.",
              "Identity matters here: a stable `store.subscribe` avoids the repeated resubscription.",
            ],
            explain: "Define `subscribe` outside the component, or keep it stable, so React subscribes once.",
          },
        ],
      },
    },
    {
      id: "async-server-state",
      title: "Async and server state",
      summary: "Cache server data with deduplication and invalidation, design loading, error, empty and success states with Suspense and error boundaries, and submit changes with Actions and optimistic updates.",
      lessons: [
        {
          id: "server-state-cache",
          title: "Server state and a minimal query cache",
          objectives: [
            "Explain why server state needs caching, deduplication, staleness and invalidation",
            "Build a query cache keyed by arrays and read it with useSyncExternalStore",
            "Map the cache's concepts onto TanStack Query's API",
          ],
          keyTerms: [
            { term: "Query key", definition: "An array that identifies a cached request, such as [\"slots\", day]." },
            {
              term: "Deduplication",
              definition: "Sharing one in-flight request between every caller that asks for the same key.",
            },
            { term: "Invalidation", definition: "Marking cached entries as stale so that they are refetched." },
            {
              term: "Stale-while-revalidate",
              definition: "Showing cached data while a fresh copy is fetched in the background.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Stable keys and prefix invalidation",
            prompt: `Write two functions for a query cache.

1. \`hashKey(key)\` turns a key array into a string. Objects inside the key must hash the same regardless of property order, so \`["slots", { day: "sat", cat: "bikes" }]\` and \`["slots", { cat: "bikes", day: "sat" }]\` give the same hash.
2. \`invalidate(entries, prefix)\` takes an array of \`{ key, stale, data }\` and returns a new array in which every entry whose key starts with \`prefix\` (compare each position with \`hashKey([part])\`) has \`stale: true\`. Entries that do not match must be the **same objects**. Do not modify the input.`,
            starter: `function hashKey(key) {
  return JSON.stringify(key);
}

function invalidate(entries, prefix) {
  return entries;
}`,
            solution: `function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === "object") {
    return Object.keys(value).sort().reduce((out, k) => ({ ...out, [k]: sortKeys(value[k]) }), {});
  }
  return value;
}

function hashKey(key) {
  return JSON.stringify(sortKeys(key));
}

function invalidate(entries, prefix) {
  const matches = (key) => prefix.every((part, i) => i < key.length && hashKey([part]) === hashKey([key[i]]));
  return entries.map((e) => (matches(e.key) ? { ...e, stale: true } : e));
}`,
            tests: [
              {
                name: "property order does not change the hash",
                check: "hashKey(['slots', { day: 'sat', cat: 'bikes' }]) === hashKey(['slots', { cat: 'bikes', day: 'sat' }])",
              },
              {
                name: "different values give different hashes",
                check: "hashKey(['slots', 'sat']) !== hashKey(['slots', 'sun'])",
              },
              {
                name: "a prefix marks every matching entry stale",
                check: "(() => { const es = [{ key: ['slots', 'sat'], stale: false }, { key: ['slots', 'sun'], stale: false }, { key: ['fixers'], stale: false }]; return invalidate(es, ['slots']).map((e) => e.stale).join() === 'true,true,false'; })()",
              },
              {
                name: "object parts match regardless of property order",
                check: "(() => { const es = [{ key: ['slots', { day: 'sat', cat: 'bikes' }], stale: false }]; return invalidate(es, ['slots', { cat: 'bikes', day: 'sat' }])[0].stale === true; })()",
              },
              {
                name: "non-matching entries keep their identity and inputs are untouched",
                check: "(() => { const a = { key: ['fixers'], stale: false }; const b = { key: ['slots', 'sat'], stale: false }; const out = invalidate([a, b], ['slots']); return out[0] === a && out[1] !== b && b.stale === false; })()",
              },
              {
                name: "a prefix longer than the key does not match",
                check: "invalidate([{ key: ['slots'], stale: false }], ['slots', 'sat'])[0].stale === false",
              },
            ],
            hints: [
              "Sort object keys recursively before calling JSON.stringify.",
              "Compare one position at a time by hashing a one-element array, so objects compare by content.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Two `SlotCount` components for the same day mount at the same time. How many times does the fetcher run?",
              options: [
                "Twice, once for each component that mounts at the same time",
                "Once: the second caller gets the in-flight promise",
                "Four times under StrictMode in development",
                "Never, until one of the components is clicked or focused",
              ],
              answer: 1,
              feedback: [
                "Without deduplication that would happen; `fetchQuery` checks `inFlight` first.",
                "Correct. Both observers share one request for the same hashed key.",
                "StrictMode re-runs the effect, but the request is already in flight, so it is deduplicated too.",
                "`observe` fetches on mount whenever the entry is missing or stale.",
              ],
              explain: "Deduplication by key means many readers cost one request.",
            },
            {
              type: "scenario",
              prompt: "What does the panel show while the refetch runs?",
              scenario: "Saturday's free places were loaded a minute ago and show \"6 free places\". A coordinator books a place, and the code calls `invalidate([\"slots\"])`. The refetch takes two seconds.",
              options: [
                "\"Loading slots...\" until the new count arrives",
                "\"6 free places (refreshing)\", then the new count",
                "An empty panel until the new count arrives",
                "\"6 free places\" with no sign of the refetch",
              ],
              answer: 1,
              feedback: [
                "Invalidation keeps the old data: status stays `success` while `isFetching` is true.",
                "Correct. Stale-while-revalidate: the old value stays visible with a refresh indicator.",
                "The entry is never cleared, so the old data stays available.",
                "`isFetching` is true during the refetch, and the component shows it.",
              ],
              explain: "Marking an entry stale and refetching it keeps the old data on screen, which avoids a flash of loading state.",
            },
          ],
          takeaways: [
            "Server state is a cache of someone else's data: cache it, dedupe it, refetch it.",
            "Key queries with arrays so that prefixes can invalidate groups of entries.",
            "Keep stale data on screen while revalidating, with a subtle indicator.",
            "Know what a library adds (retries, focus refetch, cancellation, garbage collection) before adopting or rejecting it.",
          ],
          resources: [
            {
              title: "TanStack Query overview",
              url: "https://tanstack.com/query/latest/docs/framework/react/overview",
              note: "The concepts this lesson's cache implements in miniature",
            },
          ],
          body: `The slot list on the booking board does not belong to your app. It belongs to the server, and the browser holds a copy. That copy can be out of date the moment it arrives. Treating it like local state (fetch once in an effect, keep it in \`useState\`) leads to a familiar set of bugs: the same request sent by five components, a spinner every time you return to a screen, and data that never refreshes after someone else changes it.

## What server state needs

Server state has requirements that UI state does not:

- **Caching.** Keep each response, keyed by what was asked for, so returning to a screen shows data instantly.
- **Deduplication.** If five components ask for Saturday's slots at once, send one request.
- **Staleness.** Know how old each cached response is, and treat it as **stale** after a while.
- **Stale-while-revalidate.** Show stale data immediately and refetch in the background, rather than replacing it with a spinner.
- **Invalidation.** After a mutation, mark the affected queries stale and refetch the ones on screen.

Libraries such as TanStack Query implement all of this, plus retries, garbage collection, pagination and more. Building the core yourself takes about a hundred lines and makes their concepts (query keys, \`staleTime\`, invalidation) concrete.

## A minimal query cache

\`\`\`typescript
// file: queryCache.ts
export type QueryKey = readonly (string | number)[];
export type QueryState<T> =
  | { status: "pending"; isFetching: boolean }
  | { status: "error"; error: Error; isFetching: boolean }
  | { status: "success"; data: T; updatedAt: number; isFetching: boolean; refreshError?: Error };
export type Fetcher<T> = (key: QueryKey) => Promise<T>;

export const hashKey = (key: QueryKey) => JSON.stringify(key);
const startsWith = (key: QueryKey, prefix: QueryKey) => prefix.every((part, i) => key[i] === part);
const PENDING: QueryState<never> = { status: "pending", isFetching: false };

export function createQueryClient({ staleTime = 30_000, now = () => Date.now() } = {}) {
  const entries = new Map<string, QueryState<unknown>>();
  const inFlight = new Map<string, Promise<unknown>>();
  const observers = new Map<string, { key: QueryKey; fetcher: Fetcher<unknown>; count: number }>();
  const listeners = new Set<() => void>();

  function set(hash: string, state: QueryState<unknown>) {
    entries.set(hash, state);
    listeners.forEach((l) => l());
  }

  function get<T>(key: QueryKey): QueryState<T> {
    return (entries.get(hashKey(key)) ?? PENDING) as QueryState<T>;
  }

  function isStale(key: QueryKey): boolean {
    const entry = entries.get(hashKey(key));
    return !entry || entry.status !== "success" || now() - entry.updatedAt > staleTime;
  }

  function fetchQuery<T>(key: QueryKey, fetcher: Fetcher<T>): Promise<T> {
    const hash = hashKey(key);
    const running = inFlight.get(hash);
    if (running) return running as Promise<T>; // deduplicate
    set(hash, { ...(entries.get(hash) ?? PENDING), isFetching: true });
    // False once invalidate or setData has dropped this request.
    const isCurrent = () => inFlight.get(hash) === tracked;
    const tracked: Promise<T> = fetcher(key).then(
      (data) => {
        if (isCurrent()) set(hash, { status: "success", data, updatedAt: now(), isFetching: false });
        return data;
      },
      (error: unknown) => {
        const failure = error instanceof Error ? error : new Error(String(error));
        const latest = entries.get(hash);
        if (isCurrent()) set(hash, latest?.status === "success"
          ? { ...latest, isFetching: false, refreshError: failure } // keep the old data on screen
          : { status: "error", error: failure, isFetching: false });
        throw error;
      },
    ).finally(() => { if (isCurrent()) inFlight.delete(hash); });
    tracked.catch(() => {});
    inFlight.set(hash, tracked);
    return tracked;
  }

  function observe<T>(key: QueryKey, fetcher: Fetcher<T>): () => void {
    const hash = hashKey(key);
    const current = observers.get(hash) ?? { key, fetcher: fetcher as Fetcher<unknown>, count: 0 };
    observers.set(hash, { ...current, count: current.count + 1 });
    if (isStale(key)) fetchQuery(key, fetcher).catch(() => {});
    return () => {
      const o = observers.get(hash);
      if (o && o.count > 1) observers.set(hash, { ...o, count: o.count - 1 });
      else observers.delete(hash);
    };
  }

  function invalidate(prefix: QueryKey) {
    for (const [hash, entry] of entries) {
      if (!startsWith(JSON.parse(hash) as QueryKey, prefix)) continue;
      inFlight.delete(hash); // a response already on its way may predate the change
      set(hash, entry.status === "success"
        ? { ...entry, updatedAt: -Infinity, isFetching: false }
        : { ...entry, isFetching: false });
    }
    for (const { key, fetcher } of observers.values()) {
      if (startsWith(key, prefix)) fetchQuery(key, fetcher).catch(() => {});
    }
  }

  function setData<T>(key: QueryKey, update: (data: T) => T) {
    const hash = hashKey(key);
    const entry = get<T>(key);
    if (entry.status !== "success") return; // nothing on screen to update
    inFlight.delete(hash); // an older response must not overwrite this value
    set(hash, { ...entry, data: update(entry.data), isFetching: false });
  }

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  };

  return { get, fetchQuery, observe, invalidate, setData, subscribe };
}

export type QueryClient = ReturnType<typeof createQueryClient>;
\`\`\`

\`\`\`typescript
// file: useQuery.ts
import { useEffect, useSyncExternalStore } from "react";
import type { Fetcher, QueryClient, QueryKey, QueryState } from "./queryCache";
import { hashKey } from "./queryCache";

export function useQuery<T>(client: QueryClient, key: QueryKey, fetcher: Fetcher<T>): QueryState<T> {
  const hash = hashKey(key);
  const read = () => client.get<T>(JSON.parse(hash) as QueryKey);
  const state = useSyncExternalStore(client.subscribe, read, read);
  useEffect(() => client.observe(JSON.parse(hash) as QueryKey, fetcher), [client, hash, fetcher]);
  return state;
}
\`\`\`

Walk through the important decisions.

- **Keys are arrays**, hashed to strings. \`["slots", "2026-12-19"]\` and \`["slots", "2026-12-20"]\` are different entries, and the prefix \`["slots"]\` matches both for invalidation. The hook depends on the *hash*, not the array, because a new array literal on every render would otherwise re-run the effect.
- **Deduplication** lives in \`fetchQuery\`: a second request for a key that is already in flight gets the same promise. Once that request settles, the next call sends a new one and returns a new promise.
- **Snapshots are stable.** \`get\` returns the stored entry object, which changes only when \`set\` replaces it, so \`useSyncExternalStore\` re-renders exactly when an entry changes.
- **Stale-while-revalidate** falls out of the state shape. Refetching keeps \`status: "success"\` and the old \`data\`, and only flips \`isFetching\` to true. The UI can show the old list with a small "Refreshing" note. If a refetch fails, the old data stays and \`refreshError\` records why. The \`error\` status is only for a query that has no data to show.
- **Invalidation** marks matching entries stale and refetches those that a mounted component is observing. Unobserved entries refetch the next time something mounts and finds them stale. It also drops any request that started before the invalidation. That response may predate the change, so storing it would mark old data as fresh.
- **Retrying** is invalidation too. To offer Try again for a query in the \`error\` state, call \`client.invalidate(key)\`. The mounted component still observes the key, so it is fetched again. The status stays \`error\` until the new answer arrives, so use \`isFetching\` to show that a retry is running.
- **Direct writes** go through \`setData\`, which replaces the data of a loaded entry and drops any older request for it. The optimistic updates later in this module use it. Call \`invalidate\` afterwards, so the server's value replaces yours.

\`\`\`typescript
// file: SlotCount.tsx
import { useQuery } from "./useQuery";
import type { QueryClient, QueryKey } from "./queryCache";

export function SlotCount({ client, day, fetchCount }: { client: QueryClient; day: string; fetchCount: (key: QueryKey) => Promise<number> }) {
  const q = useQuery(client, ["slots", day], fetchCount);
  if (q.status === "pending") return <p role="status">Loading slots...</p>;
  if (q.status === "error") return <p role="alert">Could not load slots. {q.error.message}</p>;
  const note = q.isFetching ? " (refreshing)" : q.refreshError ? " (could not refresh)" : "";
  return <p>{q.data} free places{note}</p>;
}
\`\`\`

The specs render two \`SlotCount\` components for the same day and confirm that the fetcher runs once, then invalidate \`["slots"]\` and watch the old number stay visible with "(refreshing)" until the new one arrives.

:::warning Misconception: "A global store is the right home for API data"
Copying responses into Redux or Context makes you rebuild caching, staleness and invalidation by hand, usually partially. Keep server state in a server-state cache and keep your client store for genuinely client-owned state.
:::

## Mapping to TanStack Query

| This lesson | TanStack Query |
|---|---|
| \`createQueryClient\` | \`new QueryClient()\` and \`QueryClientProvider\` |
| \`useQuery(client, key, fetcher)\` | \`useQuery({ queryKey, queryFn })\` |
| \`staleTime\` | the \`staleTime\` option |
| \`invalidate(prefix)\` | \`queryClient.invalidateQueries({ queryKey })\` |
| \`setData(key, update)\` | \`queryClient.cancelQueries({ queryKey })\`, then \`queryClient.setQueryData(queryKey, update)\` |
| \`isFetching\` with old \`data\` | background refetch with \`isFetching\` |

What the minimal version leaves out is exactly what makes a library worth adopting: retries with back-off, refetch on window focus, aborting superseded requests on the network, garbage-collecting unused entries, and devtools. The capstone uses your version so you can see every moving part; in production you would weigh it against the library.`,
        },
        {
          id: "suspense-use-errors",
          title: "Suspense, use() and error boundaries",
          objectives: [
            "Read a promise with use() inside a Suspense boundary",
            "Write an error boundary with a reset action",
            "Design accessible loading, error, empty and success states",
          ],
          keyTerms: [
            {
              term: "Suspend",
              definition: "Stop rendering a component until a promise it reads has settled, showing the nearest Suspense fallback meanwhile.",
            },
            {
              term: "Error boundary",
              definition: "A class component that catches render errors below it and renders a fallback.",
            },
            { term: "Empty state", definition: "What a screen shows when a request succeeded but returned nothing." },
          ],
          exercise: {
            type: "reflect",
            title: "Build a panel for any day",
            prompt: `\`SlotsPanel\` shows only Saturday. Write \`DayPanel({ cache, day })\`, which shows the slots of whichever day it is given and reads them from a promise cache.

- An \`h2\` says "Slots for" and the day, and stays on screen in every state.
- While the request runs, a \`role="status"\` message says "Loading slots...".
- If it fails, a \`role="alert"\` gives the error's message and a "Try again" button. The button sends one new request for that day.
- An error on one day never shows under another day.
- Each day is requested once, however often the user switches back to it.

Work in a React and TypeScript project of your own, for example one made with Vite. The checks are tests. Use the test set-up from the "Custom hooks as the unit of reuse" exercise. Copy \`SlotList.tsx\`, \`ErrorBoundary.tsx\`, \`promiseCache.ts\` and \`CachedSlots.tsx\` from this lesson, then write \`DayPanel.tsx\` with this signature:

\`\`\`typescript
export function DayPanel({ cache, day }: { cache: PromiseCache<SlotSummary[]>; day: string })
\`\`\`

Save these checks next to it and run \`npx vitest run\`. You are done when all three tests pass and you have not changed them.

\`\`\`typescript
// file: DayPanel.test.tsx
import { StrictMode } from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { DayPanel } from "./DayPanel";
import { createPromiseCache } from "./promiseCache";
import type { SlotSummary } from "./SlotList";

// React logs every error a boundary catches; keep the test output readable.
beforeEach(() => { vi.spyOn(console, "error").mockImplementation(() => {}); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function setup() {
  const requests: { day: string; resolve: (slots: SlotSummary[]) => void; reject: (e: Error) => void }[] = [];
  const cache = createPromiseCache<SlotSummary[]>(
    (day) => new Promise((resolve, reject) => { requests.push({ day, resolve, reject }); }),
  );
  const view = (day: string) => <StrictMode><DayPanel cache={cache} day={day} /></StrictMode>;
  return { requests, view };
}
const lamps = [{ id: "s1", title: "Lamps", free: 2 }];
const bikes = [{ id: "s2", title: "Bikes", free: 1 }];

it("loads each day once, and keeps it when you come back", async () => {
  const { requests, view } = setup();
  const { rerender } = await act(async () => render(view("Saturday")));
  expect(screen.getByRole("status").textContent).toBe("Loading slots...");
  expect(screen.getByRole("heading").textContent).toBe("Slots for Saturday");
  await act(async () => requests[0]?.resolve(lamps));
  expect(screen.getByRole("list").textContent).toBe("Lamps: 2 free");
  expect(screen.queryByRole("status")).toBeNull();
  await act(async () => rerender(view("Sunday")));
  await act(async () => requests[1]?.resolve([]));
  expect(screen.getByText(/No repair slots on this day yet/)).toBeTruthy();
  await act(async () => rerender(view("Saturday")));
  expect(screen.getByRole("list").textContent).toBe("Lamps: 2 free");
  expect(requests.map((r) => r.day)).toEqual(["Saturday", "Sunday"]);
});

it("explains a failure, and Try again sends one new request", async () => {
  const { requests, view } = setup();
  await act(async () => { render(view("Saturday")); });
  await act(async () => requests[0]?.reject(new Error("timeout")));
  expect(screen.getByRole("alert").textContent).toContain("timeout");
  expect(screen.getByRole("heading").textContent).toBe("Slots for Saturday");
  await act(async () => screen.getByRole("button", { name: "Try again" }).click());
  expect(requests).toHaveLength(2);
  await act(async () => requests[1]?.resolve(lamps));
  expect(screen.getByRole("list").textContent).toBe("Lamps: 2 free");
  expect(screen.queryByRole("alert")).toBeNull();
});

it("does not show Saturday's error under Sunday", async () => {
  const { requests, view } = setup();
  const { rerender } = await act(async () => render(view("Saturday")));
  await act(async () => requests[0]?.reject(new Error("timeout")));
  await act(async () => rerender(view("Sunday")));
  expect(screen.queryByRole("alert")).toBeNull();
  await act(async () => requests[1]?.resolve(bikes));
  expect(screen.getByRole("list").textContent).toBe("Bikes: 1 free");
});
\`\`\`

Then paste your component below and compare it with the model.`,
            guidance: `If all three tests pass, the panel behaves as described. Then check the design:

- The heading is outside both boundaries, so neither fallback can replace it.
- "Try again" does two jobs, in this order: \`cache.clear(day)\` forgets the failed promise, and \`reset()\` renders the children again. Without the first, the panel reads the same rejected promise and shows the same error.
- The promise is read **inside** the boundaries, by \`CachedSlots\`. If you call \`cache.read(day)\` in \`DayPanel\` and pass the promise down, the second test fails. \`reset()\` re-renders the boundary but not the panel above it, so the old promise is passed again.
- \`key={day}\` on the error boundary gives each day a fresh one. Without it, Saturday's error stays on screen when the user moves to Sunday (Module 1's identity rule).
- The empty state needs no extra code here, because \`SlotList\` already handles it.`,
            modelAnswer: `\`\`\`typescript
import { Suspense } from "react";
import { CachedSlots } from "./CachedSlots";
import { ErrorBoundary } from "./ErrorBoundary";
import type { PromiseCache } from "./promiseCache";
import type { SlotSummary } from "./SlotList";

export function DayPanel({ cache, day }: { cache: PromiseCache<SlotSummary[]>; day: string }) {
  return (
    <section aria-label={"Slots for " + day}>
      <h2>Slots for {day}</h2>
      <ErrorBoundary
        key={day}
        fallback={(error, reset) => (
          <div role="alert">
            <p>We could not load the slots: {error.message}</p>
            <button onClick={() => { cache.clear(day); reset(); }}>Try again</button>
          </div>
        )}
      >
        <Suspense fallback={<p role="status">Loading slots...</p>}>
          <CachedSlots cache={cache} day={day} />
        </Suspense>
      </ErrorBoundary>
    </section>
  );
}
\`\`\``,
          },
          check: [
            {
              type: "single",
              prompt: "A component calls `use(fetch(\"/api/slots\").then((r) => r.json()))` directly in its body. What happens?",
              options: [
                "It works, as `use` caches promises by URL",
                "It suspends again on every render and never settles",
                "It throws an error because `use` must be awaited",
                "It renders `undefined` until the data arrives",
              ],
              answer: 1,
              feedback: [
                "`use` caches nothing; it reads whichever promise it is given.",
                "Correct. Each render creates a new promise, which suspends, and the retry creates another one.",
                "`use` is called synchronously; React handles the suspension.",
                "A pending promise suspends the component; it never renders with `undefined`.",
              ],
              explain: "The promise passed to `use` must be stable: from a cache that keeps it, a loader, or state in a parent that has already rendered.",
            },
            {
              type: "multi",
              prompt: "Which errors does the `ErrorBoundary` in this lesson catch? Select all that apply.",
              options: [
                "A rejected promise read with `use` in a child",
                "An exception thrown while a child component renders",
                "An exception thrown inside a child's click handler",
                "A failed request awaited inside an async event handler",
              ],
              answers: [0, 1],
              feedback: [
                "Caught: `use` throws the rejection during rendering.",
                "Caught: render errors are exactly what boundaries handle.",
                "Not caught: event handlers run outside rendering. Use try/catch and state.",
                "Not caught: code after an `await` in your own async function is outside React's rendering.",
              ],
              explain: "Error boundaries catch errors during rendering (including `use`). Handle event and async errors yourself.",
            },
          ],
          takeaways: [
            "use(promise) suspends until the promise settles; the promise must be stable.",
            "Error boundaries are still class components; give them a reset path.",
            "Put the error boundary outside the Suspense boundary, and keep the promise in state above both or in a cache.",
            "Design every state: loading, error, empty and success.",
          ],
          resources: [
            {
              title: "use",
              url: "https://react.dev/reference/react/use",
              note: "Official reference, including the stable-promise caveat",
            },
            {
              title: "Suspense",
              url: "https://react.dev/reference/react/Suspense",
              note: "Official reference for fallbacks and revealing content",
            },
            {
              title: "Catching rendering errors with an error boundary",
              url: "https://react.dev/reference/react/Component",
              note: "The Component reference documents error boundaries",
            },
          ],
          body: `Every screen that shows server data has four states, and users notice when one is missing:

1. **Loading:** the data is on its way.
2. **Error:** the request failed, and the user needs to know what to do next.
3. **Empty:** the request worked, and there is nothing to show.
4. **Success:** there is data.

The previous lesson handled them with \`if\` statements on a status field. React offers a second, declarative way: **Suspense** for loading and **error boundaries** for errors. The component that needs the data just reads it, and boundaries higher in the tree decide what to show while it is not ready or when it fails.

## Reading a promise with \`use\`

\`\`\`typescript
// file: SlotList.tsx
import { use } from "react";

export interface SlotSummary { id: string; title: string; free: number }

export function SlotList({ slotsPromise }: { slotsPromise: Promise<SlotSummary[]> }) {
  const slots = use(slotsPromise);
  if (slots.length === 0) {
    return <p>No repair slots on this day yet. Check another day or ask a coordinator to open one.</p>;
  }
  return (
    <ul aria-label="Repair slots">
      {slots.map((s) => <li key={s.id}>{s.title}: {s.free} free</li>)}
    </ul>
  );
}
\`\`\`

:::note Version note
\`use\` arrived in React 19.0. It reads a promise or a context, and unlike other hooks it may be called inside conditions. Code written for React 18 usually loads data with an effect and status state, as in Module 3, or through a framework's data API.
:::

\`use(promise)\` returns the resolved value. If the promise is still pending, the component **suspends**: React stops rendering it and shows the nearest \`<Suspense>\` fallback instead. When the promise settles, React tries again. If the promise rejects, \`use\` throws the error to the nearest error boundary. Notice that \`SlotList\` handles only the empty and success states; loading and error are someone else's job.

:::warning Misconception: "use() lets you fetch inside a component"
\`use\` reads a promise; it does not cache one. If you write \`use(fetch(url).then(r => r.json()))\` in a client component, every render creates a new promise, which suspends again, forever. The promise must come from somewhere stable: a cache that keeps returning the same promise for a key, a framework loader, or state in a parent that has already rendered.

Last lesson's \`fetchQuery\` is not such a cache. It shares a promise only while the request is in flight. If a component calls \`use(client.fetchQuery(key, fetcher))\`, each retry after a request settles sends another request, and the loading message never goes away.
:::

## Error boundaries are still classes

An error boundary is a component that catches errors thrown while rendering its children and shows a fallback. The React reference still states that there is currently no way to write one as a function component, so it is one of the few places where you write a class.

\`\`\`typescript
// file: ErrorBoundary.tsx
import { Component } from "react";
import type { ReactNode } from "react";

interface Props {
  fallback: (error: Error, reset: () => void) => ReactNode;
  children: ReactNode;
}
interface State { error: Error | null }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: unknown): State {
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }

  reset = () => this.setState({ error: null });

  render() {
    if (this.state.error) return this.props.fallback(this.state.error, this.reset);
    return this.props.children;
  }
}
\`\`\`

Error boundaries catch errors during rendering, in lifecycle methods and from \`use\` on a rejected promise. They do **not** catch errors in event handlers or in code that runs after an \`await\` in your own async functions; handle those with \`try\`/\`catch\` and state, as the next two lessons do.

## Putting the boundaries together

\`\`\`typescript
// file: SlotsPanel.tsx
import { Suspense, useState } from "react";
import { ErrorBoundary } from "./ErrorBoundary";
import { SlotList } from "./SlotList";
import type { SlotSummary } from "./SlotList";

export function SlotsPanel({ load }: { load: () => Promise<SlotSummary[]> }) {
  const [slotsPromise, setSlotsPromise] = useState(load);
  return (
    <section aria-labelledby="slots-heading">
      <h2 id="slots-heading">Saturday's slots</h2>
      <ErrorBoundary
        fallback={(error, reset) => (
          <div role="alert">
            <p>We could not load the slots: {error.message}</p>
            <button onClick={() => { setSlotsPromise(load()); reset(); }}>Try again</button>
          </div>
        )}
      >
        <Suspense fallback={<p role="status">Loading slots...</p>}>
          <SlotList slotsPromise={slotsPromise} />
        </Suspense>
      </ErrorBoundary>
    </section>
  );
}
\`\`\`

Read the structure from the outside in. \`SlotsPanel\` owns the promise in state; \`useState(load)\` calls \`load\` when the panel mounts and keeps that promise for every later render. (In development, StrictMode calls it twice and keeps one of the promises.) The panel itself never suspends, so its state is kept. Inside it, the error boundary wraps the Suspense boundary, so a failed request replaces the loading message with an error message *and* a recovery action. "Try again" creates a fresh promise and resets the boundary. The heading stays on screen in every state, so the page does not jump.

The specs walk through all four states: loading text first, then the list; an empty array shows the empty-state message; a rejected promise shows the alert, and "Try again" with a working loader shows the list.

## Keeping promises in a cache

State in a parent suits one panel with one request. When the user moves between days, or several components need the same data, keep the promises in a small cache outside the components that suspend.

\`\`\`typescript
// file: promiseCache.ts
export function createPromiseCache<T>(load: (key: string) => Promise<T>) {
  const promises = new Map<string, Promise<T>>();
  return {
    read(key: string): Promise<T> {
      const promise = promises.get(key) ?? load(key);
      promises.set(key, promise); // kept after it settles, so every render reads the same one
      return promise;
    },
    clear(key: string) {
      promises.delete(key); // the next read sends a new request
    },
  };
}

export type PromiseCache<T> = ReturnType<typeof createPromiseCache<T>>;
\`\`\`

\`\`\`typescript
// file: CachedSlots.tsx
import type { PromiseCache } from "./promiseCache";
import { SlotList } from "./SlotList";
import type { SlotSummary } from "./SlotList";

export function CachedSlots({ cache, day }: { cache: PromiseCache<SlotSummary[]>; day: string }) {
  return <SlotList slotsPromise={cache.read(day)} />;
}
\`\`\`

Create the cache once, for example at module level. The first read of a day sends the request. Every later read returns the same promise, before and after it settles, so \`CachedSlots\` stops suspending as soon as the data arrives. Failed promises are kept too. If the cache dropped them, the next render would send the request again instead of showing the error. To try again, call \`cache.clear(day)\` and then the boundary's \`reset\`, which is what this lesson's exercise asks you to do.

The specs count one request while the list appears, and a second only after "Try again".

This cache has no staleness or invalidation, so it does not replace the query cache. Do not pass \`fetchQuery\` as its loader either: \`fetchQuery\` updates the query cache at once, and React warns when that updates another component during a render. Read data in the query cache with \`useQuery\` and its \`status\`, as in the last lesson.

## Designing the four states

- **Loading:** reserve the space the content will take, and use \`role="status"\` so screen readers announce it without stealing focus. Avoid flashing a spinner for fast responses; Suspense and transitions help here (Module 5).
- **Error:** say what failed in plain words, keep the rest of the page usable and offer a way forward, such as retrying. Use \`role="alert"\` only for errors that need immediate attention.
- **Empty:** explain why there is nothing and what the person can do. "No slots on this day yet" is helpful; a blank list is not.
- **Success:** the content, with any background refresh shown subtly.

Placing boundaries is a design decision. One boundary around the whole page means one spinner and one error screen. A boundary per panel lets the rest of the board work while one panel retries. The accessible patterns behind these states are covered in [Web Accessibility and Performance Engineering](#/course/web-accessibility-performance).`,
        },
        {
          id: "actions-forms",
          title: "Actions, useActionState and form status",
          objectives: [
            "Submit a form with an Action and useActionState",
            "Show pending state with useFormStatus in a child of the form",
            "Return validation and server errors as state without losing input",
          ],
          keyTerms: [
            {
              term: "Action",
              definition: "A function, often async, that React runs in a transition and tracks as pending.",
            },
            {
              term: "useActionState",
              definition: "A hook that runs an Action with the previous state and returns [state, dispatch, isPending].",
            },
            { term: "useFormStatus", definition: "A react-dom hook that reports the pending status of the parent form." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "The intake reducer action",
            prompt: `Write \`intakeAction(prev, fields)\`, the synchronous core of the intake Action. \`fields\` has \`visitor\`, \`item\` and \`fault\` strings.

- Trim every field first.
- Errors: empty \`visitor\` gives \`"Enter the visitor's name."\`; empty \`item\` gives \`"Enter the item being repaired."\`; a \`fault\` shorter than 10 characters gives \`"Describe the fault in at least 10 characters."\`.
- If there are errors, return \`{ status: "invalid", errors, values }\`, where \`values\` are the trimmed fields and \`errors\` has a key only for each failing field.
- Otherwise return \`{ status: "ready", values, attempt }\`, where \`attempt\` is \`prev.attempt + 1\` (or \`1\` if \`prev\` has no \`attempt\`).`,
            starter: `function intakeAction(prev, fields) {
  return { status: "ready", values: fields, attempt: 1 };
}`,
            solution: `function intakeAction(prev, fields) {
  const values = {
    visitor: fields.visitor.trim(),
    item: fields.item.trim(),
    fault: fields.fault.trim(),
  };
  const errors = {};
  if (!values.visitor) errors.visitor = "Enter the visitor's name.";
  if (!values.item) errors.item = "Enter the item being repaired.";
  if (values.fault.length < 10) errors.fault = "Describe the fault in at least 10 characters.";
  if (Object.keys(errors).length > 0) return { status: "invalid", errors, values };
  return { status: "ready", values, attempt: (prev.attempt ?? 0) + 1 };
}`,
            tests: [
              {
                name: "empty fields produce three errors",
                check: "(() => { const r = intakeAction({ status: 'idle' }, { visitor: '', item: ' ', fault: '' }); return r.status === 'invalid' && Object.keys(r.errors).sort().join() === 'fault,item,visitor'; })()",
              },
              {
                name: "a short fault is rejected with the exact message",
                check: "intakeAction({}, { visitor: 'Ana', item: 'Lamp', fault: 'broken' }).errors.fault === 'Describe the fault in at least 10 characters.'",
              },
              {
                name: "errors only for failing fields",
                check: "Object.keys(intakeAction({}, { visitor: 'Ana', item: '', fault: 'Switch sparks when pressed' }).errors).join() === 'item'",
              },
              {
                name: "values are trimmed and returned with errors",
                check: "intakeAction({}, { visitor: '  Ana ', item: '', fault: '' }).values.visitor === 'Ana'",
              },
              {
                name: "valid input is ready and counts attempts",
                check: "(() => { const a = intakeAction({ status: 'idle' }, { visitor: 'Ana', item: 'Lamp', fault: 'Flickers when moved' }); const b = intakeAction(a, { visitor: 'Ben', item: 'Radio', fault: 'No sound at all' }); return a.status === 'ready' && a.attempt === 1 && b.attempt === 2; })()",
              },
            ],
            hints: [
              "Build the trimmed `values` object first and validate that.",
              "Use `Object.keys(errors).length` to decide which state to return.",
            ],
          },
          check: [
            {
              type: "debug",
              prompt: "The submit button never shows \"Saving...\". Click the faulty line.",
              language: "javascript",
              code: `export function IntakeForm({ createTicket }) {
  const [state, formAction, isPending] = useActionState(intakeAction, { status: "idle" });
  const { pending } = useFormStatus();
  return (
    <form action={formAction}>
      <input name="visitor" />
      <button type="submit" disabled={pending}>{pending ? "Saving..." : "Create ticket"}</button>
    </form>
  );
}`,
              answerLine: 3,
              fix: "  const pending = isPending;",
              explain: "`useFormStatus` reports the status of a parent form, so calling it in the component that renders the form returns `pending: false`. Use `isPending` from `useActionState`, which is already available here, or move the button into a child component that calls `useFormStatus`.",
            },
            {
              type: "single",
              prompt: "The Action returns `{ status: \"invalid\", errors, values }` after a failed validation. What happens to the text the volunteer typed?",
              options: [
                "It is cleared by the automatic form reset",
                "It stays, as React leaves the form untouched",
                "It is restored from `values` via `defaultValue`",
                "It is kept if the inputs are controlled",
              ],
              answer: 2,
              feedback: [
                "React does reset uncontrolled fields after the Action, but it applies the new `defaultValue` props first.",
                "React does reset uncontrolled fields after a successful Action; returning the values is what preserves them.",
                "Correct. The reset restores each field to its `defaultValue`, which now comes from the returned values.",
                "Controlled inputs would work too, but the form here is uncontrolled and keeps the text through `defaultValue`.",
              ],
              explain: "Returning the submitted values and using them as `defaultValue` lets the automatic reset preserve input after a rejected attempt.",
            },
          ],
          takeaways: [
            "Pass an Action to <form action>; React calls it with FormData inside a transition.",
            "useActionState gives you [state, dispatch, isPending] and runs submissions in sequence.",
            "useFormStatus reads the parent form's status, so call it from a child component.",
            "Return expected failures as state; reserve error boundaries for the unexpected.",
          ],
          resources: [
            {
              title: "useActionState",
              url: "https://react.dev/reference/react/useActionState",
              note: "Official reference, including sequencing and errors",
            },
            {
              title: "useFormStatus",
              url: "https://react.dev/reference/react-dom/hooks/useFormStatus",
              note: "Official reference for reading a parent form's status",
            },
            {
              title: "<form>",
              url: "https://react.dev/reference/react-dom/components/form",
              note: "Form Actions and automatic reset",
            },
          ],
          body: `Submitting a form used to mean the same boilerplate every time: \`useState\` for each field, \`isSubmitting\`, \`error\`, an \`onSubmit\` handler that calls \`preventDefault\`, sets pending, awaits the request, catches errors and resets the flags in a \`finally\`. React 19 turned that pattern into a feature called **Actions**.

An **Action** is a function, usually async, that React runs inside a transition. React tracks its pending state for you, can show optimistic results while it runs, and resets the form when it succeeds. Pass an Action to a form's \`action\` prop and React calls it with the form's \`FormData\` on submit.

:::note Version note
Actions, \`useActionState\`, \`useFormStatus\`, \`useOptimistic\` and passing functions to \`<form action>\` arrived in React 19.0. \`useActionState\` replaces \`ReactDOM.useFormState\` from earlier Canary releases, which is deprecated. Older code you meet will use \`onSubmit\` with manual pending and error state; it still works.
:::

## The intake form

The repair café's intake form records the visitor's name, the item and what is wrong with it. Validation is a pure function, so it can be tested on its own and reused on the server.

\`\`\`typescript
// file: intake.ts
export interface IntakeFields { visitor: string; item: string; fault: string }
export type IntakeState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<keyof IntakeFields, string>>; values: IntakeFields }
  | { status: "failed"; message: string; values: IntakeFields }
  | { status: "saved"; ticket: string };

export function readFields(form: FormData): IntakeFields {
  const text = (name: string) => String(form.get(name) ?? "").trim();
  return { visitor: text("visitor"), item: text("item"), fault: text("fault") };
}

export function validate(fields: IntakeFields): Partial<Record<keyof IntakeFields, string>> {
  const errors: Partial<Record<keyof IntakeFields, string>> = {};
  if (!fields.visitor) errors.visitor = "Enter the visitor's name.";
  if (!fields.item) errors.item = "Enter the item being repaired.";
  if (fields.fault.length < 10) errors.fault = "Describe the fault in at least 10 characters.";
  return errors;
}
\`\`\`

\`\`\`typescript
// file: IntakeForm.tsx
import { useActionState, useId } from "react";
import { useFormStatus } from "react-dom";
import { readFields, validate } from "./intake";
import type { IntakeFields, IntakeState } from "./intake";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending}>{pending ? "Saving..." : "Create ticket"}</button>;
}

export function IntakeForm({ createTicket }: { createTicket: (fields: IntakeFields) => Promise<string> }) {
  const [state, formAction, isPending] = useActionState(
    async (_prev: IntakeState, form: FormData): Promise<IntakeState> => {
      const values = readFields(form);
      const errors = validate(values);
      if (Object.keys(errors).length > 0) return { status: "invalid", errors, values };
      try {
        return { status: "saved", ticket: await createTicket(values) };
      } catch (e) {
        return { status: "failed", message: e instanceof Error ? e.message : "Unknown error", values };
      }
    },
    { status: "idle" },
  );
  const values = state.status === "invalid" || state.status === "failed" ? state.values : undefined;
  const errors = state.status === "invalid" ? state.errors : {};
  const baseId = useId();
  // Marks a failing field and points it at its message.
  const errorProps = (field: keyof IntakeFields) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": baseId + field } : {};

  return (
    <form action={formAction} aria-busy={isPending} noValidate>
      <label>Visitor <input name="visitor" defaultValue={values?.visitor} {...errorProps("visitor")} /></label>
      {errors.visitor ? <p id={baseId + "visitor"}>{errors.visitor}</p> : null}
      <label>Item <input name="item" defaultValue={values?.item} {...errorProps("item")} /></label>
      {errors.item ? <p id={baseId + "item"}>{errors.item}</p> : null}
      <label>Fault <textarea name="fault" defaultValue={values?.fault} {...errorProps("fault")} /></label>
      {errors.fault ? <p id={baseId + "fault"}>{errors.fault}</p> : null}
      <SubmitButton />
      <p role="status">
        {state.status === "invalid" && !isPending ? "Not saved. Fields to correct: " + Object.keys(errors).length : ""}
        {state.status === "saved" && !isPending ? "Ticket " + state.ticket + " created." : ""}
        {state.status === "failed" && !isPending ? "Could not save: " + state.message : ""}
      </p>
    </form>
  );
}
\`\`\`

Follow one submission.

1. The volunteer presses "Create ticket". React prevents the page reload and calls \`formAction\` with the form's \`FormData\`.
2. \`useActionState\` calls your function with the **previous state** and the form data, inside a transition. While it runs, \`isPending\` is true, and \`useFormStatus\` reports \`pending: true\` to any component *inside* the form. That is why \`SubmitButton\` is a separate component: \`useFormStatus\` reads the status of the parent \`<form>\`, so it must be called from a child of it.
3. Whatever the function returns becomes the new \`state\`. Validation errors, server failures and success are all just states of one discriminated union, so the UI cannot show "saved" and an error at once.
4. When the Action finishes without throwing, React **resets the uncontrolled form**. It applies the new \`defaultValue\` props first, so after a rejected attempt the fields are restored from the returned \`values\` and nothing the volunteer typed is lost, while after a successful save \`values\` is \`undefined\` and the fields clear for the next visitor.

The specs submit an empty form and see the three messages, then fill it in with a request held open, see "Saving..." on a disabled button, release the request and see "Ticket T-101 created." with the fields cleared.

A red message on screen is not enough for someone who cannot see it. \`aria-describedby\` links each message to its field, so a screen reader can read the reason along with the field. The \`role="status"\` paragraph is there to announce the outcome of each submission, including a rejected one. It is emptied while a submission is pending. Without that, a second identical rejection would leave the text unchanged, and a screen reader would have nothing new to announce.

:::warning Misconception: "useActionState replaces error handling"
If the Action function itself throws, React cancels any queued actions and rethrows the error to the nearest error boundary. For expected failures, such as a validation error or a server rejecting a request, catch them inside the Action and return them as state, as this form does. Reserve error boundaries for the unexpected.
:::

## Sequencing

\`useActionState\` runs repeated submissions **one after another**, each receiving the state returned by the previous one. Two quick clicks on "Create ticket" therefore cannot interleave; the second waits for the first. That matters for workflows where each step depends on the last, but it also means a slow request delays the next one. For independent, fire-and-forget updates such as toggling a favourite, a plain \`startTransition\` with optimistic state (next lesson) may fit better.

## Progressive enhancement

Because the form uses a real \`<form>\` with named inputs, it degrades gracefully: the field values travel as \`FormData\`, the button is a real submit button, and labels wrap their inputs. In frameworks that support Server Functions, the same \`action\` prop can point at a function that runs on the server, and the form can submit before JavaScript has loaded. The client-side version you have written uses the same shape, so moving it later is a small change.`,
        },
        {
          id: "optimistic-rollback",
          title: "Optimistic updates and rollback",
          objectives: [
            "Show optimistic state with useOptimistic inside an Action",
            "Explain why useOptimistic rolls back automatically on failure",
            "Keep overlapping mutations consistent with a pending-mutation queue",
          ],
          keyTerms: [
            {
              term: "Optimistic update",
              definition: "Showing the expected result of a change before the server confirms it.",
            },
            { term: "Rollback", definition: "Returning the UI to the confirmed state when an optimistic change fails." },
            { term: "Pending mutation", definition: "A change that has been sent but not yet confirmed or rejected." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A pending-mutation queue",
            prompt: `Model a slot's booked count as \`{ confirmed, pending }\`, where \`pending\` is an array of \`{ id, delta }\`. Write four pure functions that never modify their input:

- \`view(state)\`: \`confirmed\` plus the sum of pending deltas (what the screen shows).
- \`begin(state, id, delta)\`: add a pending mutation.
- \`succeed(state, id, serverValue)\`: set \`confirmed\` to the server's value and remove that mutation.
- \`fail(state, id)\`: remove that mutation and leave \`confirmed\` alone (the rollback).`,
            starter: `function view(state) {
  return state.confirmed;
}
function begin(state, id, delta) {
  state.pending.push({ id, delta });
  return state;
}
function succeed(state, id, serverValue) {
  return { ...state, confirmed: serverValue };
}
function fail(state, id) {
  return { ...state, confirmed: state.confirmed - 1 };
}`,
            solution: `function view(state) {
  return state.pending.reduce((sum, m) => sum + m.delta, state.confirmed);
}
function begin(state, id, delta) {
  return { ...state, pending: [...state.pending, { id, delta }] };
}
function succeed(state, id, serverValue) {
  return { confirmed: serverValue, pending: state.pending.filter((m) => m.id !== id) };
}
function fail(state, id) {
  return { ...state, pending: state.pending.filter((m) => m.id !== id) };
}`,
            tests: [
              {
                name: "a pending reservation shows immediately",
                check: "view(begin({ confirmed: 2, pending: [] }, 'a', 1)) === 3",
              },
              {
                name: "begin does not modify the input",
                check: "(() => { const s = { confirmed: 2, pending: [] }; begin(s, 'a', 1); return s.pending.length === 0; })()",
              },
              {
                name: "a failure rolls back only its own change",
                check: "(() => { let s = { confirmed: 2, pending: [] }; s = begin(s, 'a', 1); s = begin(s, 'b', 1); s = fail(s, 'a'); return view(s) === 3 && s.confirmed === 2; })()",
              },
              {
                name: "success adopts the server value and keeps other pending changes",
                check: "(() => { let s = { confirmed: 2, pending: [] }; s = begin(s, 'a', 1); s = begin(s, 'b', 1); s = succeed(s, 'a', 4); return s.confirmed === 4 && view(s) === 5; })()",
              },
              {
                name: "settling everything leaves the confirmed value",
                check: "(() => { let s = { confirmed: 2, pending: [] }; s = begin(s, 'a', 1); s = begin(s, 'b', 1); s = fail(s, 'a'); s = succeed(s, 'b', 3); return view(s) === 3 && s.pending.length === 0; })()",
              },
            ],
            hints: [
              "`view` is a `reduce` over `pending`, starting from `confirmed`.",
              "Rollback never subtracts: it simply stops showing the failed guess.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In `ReserveButton`, the request for a reservation fails. Why does the count return to its previous value without any explicit undo code?",
              options: [
                "The `catch` block resets the optimistic state",
                "React retries the request until it succeeds",
                "`booked` never changed, and the guess ends with the Action",
                "The error boundary re-mounts the component",
              ],
              answer: 2,
              feedback: [
                "The `catch` block only sets the error message; it does not touch the count.",
                "React does not retry Actions.",
                "Correct. The optimistic value is layered on the real state only while the Action runs.",
                "The error is caught in the Action, so no boundary is involved.",
              ],
              explain: "`useOptimistic` shows a temporary value during the Action. When it ends, the display follows the real state again, which only changed on success.",
            },
            {
              type: "scenario",
              prompt: "Why is hand-written undo fragile here?",
              scenario: "A developer implements optimism by hand: `setBooked(b => b + 1)` before the request and `setBooked(b => b - 1)` in `catch`. A volunteer clicks Reserve twice. The first request succeeds and the server says 3; the second fails.",
              options: [
                "The undo subtracts from the server's corrected count",
                "React batches the two clicks into one request",
                "`setBooked` cannot be called after `await`",
                "The second click is ignored while the first is pending",
              ],
              answer: 0,
              feedback: [
                "Correct. Mixing guesses into real state means a later undo can subtract from a value that already includes the server's truth.",
                "Each click runs its own handler and request; batching affects renders, not requests.",
                "It can be called after `await`; wrap it in `startTransition` inside an Action.",
                "Nothing in this code blocks a second click.",
              ],
              explain: "Keep guesses separate from confirmed state, and drop a failed guess rather than subtracting it.",
            },
          ],
          takeaways: [
            "useOptimistic layers a guess on real state for the duration of an Action.",
            "Rollback is automatic when the real state changes only on success.",
            "Wrap state updates after an await in startTransition inside an Action.",
            "With overlapping mutations, show confirmed state plus pending changes, and always announce failures.",
          ],
          resources: [
            {
              title: "useOptimistic",
              url: "https://react.dev/reference/react/useOptimistic",
              note: "Official reference and how the final state is determined",
            },
            {
              title: "TanStack Query: Optimistic Updates",
              url: "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates",
              note: "Snapshot, roll back and invalidate in a server-state library",
            },
          ],
          body: `When a volunteer reserves a place in a repair slot, the server usually says yes within a few hundred milliseconds. Making them watch a spinner for that time makes the board feel slow. An **optimistic update** shows the expected result immediately and corrects it if the server disagrees. The hard part is not the optimism; it is the rollback, and keeping several in-flight changes consistent.

## \`useOptimistic\`

\`\`\`typescript
// file: ReserveButton.tsx
import { startTransition, useOptimistic, useState } from "react";

export interface ReserveApi { reserve: (slotId: string) => Promise<number> }

export function ReserveButton({ slotId, capacity, initialBooked, api }: { slotId: string; capacity: number; initialBooked: number; api: ReserveApi }) {
  const [booked, setBooked] = useState(initialBooked);
  const [error, setError] = useState("");
  const [optimisticBooked, addOptimistic] = useOptimistic(booked, (current: number, delta: number) => current + delta);

  function handleReserve() {
    setError("");
    startTransition(async () => {
      addOptimistic(1);
      try {
        const confirmed = await api.reserve(slotId);
        startTransition(() => setBooked(confirmed));
      } catch {
        setError("That place could not be reserved. The slot may have filled up.");
      }
    });
  }

  const full = optimisticBooked >= capacity;
  return (
    <div>
      <p>{optimisticBooked} of {capacity} places booked</p>
      <button onClick={handleReserve} disabled={full}>{full ? "Slot full" : "Reserve a place"}</button>
      {error ? <p role="alert">{error}</p> : null}
    </div>
  );
}
\`\`\`

Trace a reservation with \`booked\` at 2 of 4.

1. \`handleReserve\` starts a transition containing an async Action. Inside it, \`addOptimistic(1)\` runs the update function, so \`optimisticBooked\` becomes 3 at once, while \`booked\` is still 2.
2. The request is in flight. The screen shows "3 of 4". Nothing else has changed.
3. **Success:** the server returns its count, say 3 (or 4, if someone else booked too). \`setBooked(confirmed)\` updates the real state. When the Action finishes, the optimistic value is discarded and \`optimisticBooked\` follows \`booked\` again, now showing the server's number.
4. **Failure:** \`booked\` never changed. When the Action finishes, the optimistic value is discarded and the count falls back to 2. The rollback is automatic, because the optimistic value was never stored anywhere; it was layered on top of the real state for the duration of the Action.

The specs run both paths with a request they control: "3 of 4" while pending, then either the server's count, or "2 of 4" plus the alert.

The \`setBooked\` after the \`await\` is wrapped in its own \`startTransition\`. Updates that happen after an \`await\` inside an Action are not automatically part of the transition, and the React documentation recommends wrapping them so that they are.

:::warning Misconception: "Optimistic means copying the change into state and undoing it on error"
Hand-written rollback (\`setBooked(b + 1)\`, then \`setBooked(b)\` in \`catch\`) breaks as soon as two requests overlap: the second request's "undo" can restore a value from before the first one succeeded. \`useOptimistic\` avoids this by never storing the guess. The real state changes only when the server answers.
:::

## Overlapping mutations

Suppose two volunteers' clicks, or two quick clicks from one volunteer, are in flight at once. Three rules keep the board consistent.

1. **The server is the source of truth.** Prefer responses that return the authoritative new value (the updated count) over responses that say only "OK". Apply that value; do not re-derive it from your guess.
2. **Replay pending guesses on top of confirmed state.** Conceptually, what the user sees is \`confirmed state + every pending optimistic change\`. When one request settles, update the confirmed state and drop *that* change; the others stay layered on top. \`useOptimistic\` gives you the layering, but not the per-request removal. While Actions overlap, React can keep every guess on screen until all of them have settled. Click Reserve twice at 2 booked: if the first request fails, the alert appears but the count can stay at 4 until the second one settles. If each change must disappear as soon as its own request settles, keep a list of pending mutations, each with an id, which is what this lesson's exercise asks you to write.
3. **Ignore stale responses.** If responses can arrive out of order, tag each write with a version or timestamp, and discard a response older than the latest one you have applied, just like the \`ignore\` flag for fetches in Module 3.

## Optimism with a query cache

With the query cache from two lessons ago, the same flow becomes:

1. Record a snapshot of the cached entry, then write the optimistic value into the cache so every component showing it updates.
2. Send the mutation.
3. On error, restore the snapshot (only if nothing newer was written meanwhile) and show the error.
4. Either way, invalidate the affected keys so the cache refetches the server's truth.

\`\`\`typescript
// file: reserveSlot.ts
// The cache from "Server state and a minimal query cache".
import type { QueryClient, QueryKey } from "../server-state-cache/queryCache";

export async function reserveSlot(client: QueryClient, day: string, reserve: (day: string) => Promise<unknown>) {
  const key: QueryKey = ["slots", day];
  const before = client.get<number>(key);
  client.setData<number>(key, (free) => free - 1);
  const written = client.get<number>(key);
  try {
    await reserve(day);
  } catch (error) {
    const untouched = client.get<number>(key) === written;
    if (before.status === "success" && untouched) client.setData<number>(key, () => before.data);
    throw error; // the caller shows the message
  } finally {
    client.invalidate(["slots"]);
  }
}
\`\`\`

The cached value here is the number of free places, as in \`SlotCount\`, so the guess subtracts one. The cache replaces an entry object on every write, so comparing objects tells you whether anything newer was written. If two reservations for one day overlap, the second snapshot already contains the first guess. The refetch corrects the count in the end, but use the pending list from the exercise if it must be right at every moment.

TanStack Query documents the same steps for its mutations: an \`onMutate\` that snapshots and writes optimistic data, \`onError\` that rolls back, and \`onSettled\` that invalidates.

## When not to be optimistic

Optimism suits actions that almost always succeed and are cheap to undo visually: reserving a place, marking an item as collected, adding a note. Be careful with actions whose failure would mislead someone in a costly way, such as confirming a repair is complete when the visitor is about to leave, or anything involving payment. There, a clear pending state ("Saving...") is more honest. Whatever you choose, failures must be announced: the rollback alone can go unnoticed, so pair it with a message in a \`role="alert"\` region.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "What is the main design flaw?",
            scenario: "Each screen of the booking board fetches slots in a `useEffect` and stores them in `useState`. Returning to the board always shows a spinner, three widgets on one screen send three identical requests, and after a booking the counts stay wrong until a full reload.",
            options: [
              "The effects are missing cleanup functions",
              "Server data is handled as local state, without a cache",
              "The components should use `useLayoutEffect`",
              "The slots should be stored in a Context",
            ],
            answer: 1,
            feedback: [
              "Cleanup prevents races and leaks, but it does not add caching, deduplication or invalidation.",
              "Correct. A keyed cache with deduplication and invalidation fixes all three symptoms.",
              "Timing of the effect is not the problem; every screen still refetches and nothing is shared.",
              "Context shares a copy but adds no staleness, deduplication or invalidation.",
            ],
            explain: "Server state needs a cache: shared entries, one request per key, stale-while-revalidate and invalidation after mutations.",
          },
          {
            type: "order",
            prompt: "Put the steps of an optimistic mutation against a query cache in order.",
            items: [
              "Snapshot the current cached value",
              "Write the optimistic value into the cache",
              "Send the mutation to the server",
              "On error, restore the snapshot and show a message",
              "Invalidate the affected keys so the server's truth is refetched",
            ],
            explain: "Snapshot before writing so you can roll back, send the change, roll back on error, and always revalidate afterwards.",
          },
          {
            type: "multi",
            prompt: "Which statements about Actions in React 19 are true? Select all that apply.",
            options: [
              "A function passed to `<form action>` receives the form's `FormData`",
              "`useFormStatus` must be called from a component inside the form",
              "`useActionState` runs overlapping submissions in parallel",
              "Uncontrolled fields are reset after the Action succeeds",
            ],
            answers: [0, 1, 3],
            feedback: [
              "True. React calls the Action with the submitted form data.",
              "True. It reads the status of the parent form.",
              "False. Submissions are queued and run one after another, each receiving the previous state.",
              "True. React applies updated default values, then resets uncontrolled fields.",
            ],
            explain: "Actions receive FormData, run in sequence under useActionState, expose pending state to children through useFormStatus, and reset uncontrolled forms on success.",
          },
          {
            type: "single",
            prompt: "Where should the promise passed to `use` in `SlotList` be created?",
            options: [
              "In `SlotList`'s body, on the line just before the `use` call",
              "In state of a parent that does not suspend",
              "Inside the Suspense fallback",
              "Inside the error boundary's `render` method, before its children",
            ],
            answer: 1,
            feedback: [
              "Without a cache, a promise created during render is new each time, so the component never stops suspending.",
              "Correct. A committed parent keeps the same promise across renders until it deliberately replaces it.",
              "The fallback renders while waiting; it should not create the data.",
              "Boundaries decide what to show; creating data there would recreate it on every render.",
            ],
            explain: "`use` needs a stable promise. Keep it in state above the Suspense boundary, or in a cache that returns the same promise until you clear it.",
          },
          {
            type: "fill",
            prompt: "In the query cache, sharing one in-flight request between every component that asks for the same key is called request ____.",
            accept: ["deduplication", "de-duplication", "deduping", "dedupe", "deduplicating"],
            explain: "Deduplication means many readers of one key cost a single network request.",
          },
          {
            type: "short",
            prompt: "A teammate proposes putting all API responses into one large Redux-style store \"so everything is in one place\". Explain what the store would have to reimplement and what you would recommend instead.",
            modelAnswer: "Server data is a cache of someone else's truth, so the store would need caching by request key, deduplication of identical in-flight requests, staleness tracking, background refetching, invalidation after mutations, error and loading states per request, and probably retries and garbage collection. That is a server-state cache built by hand. I would keep server state in a dedicated query cache (our own minimal one or a library such as TanStack Query) and use a client store only for state the browser owns, such as UI preferences or a multi-step draft.",
            keyPoints: [
              "Server state is a cached copy that goes stale",
              "Names concerns: caching by key, deduplication, staleness, invalidation, loading and error states",
              "Recommends a server-state cache for API data",
              "Keeps a client store only for client-owned state",
            ],
          },
        ],
      },
    },
    {
      id: "performance-and-scale",
      title: "Performance and scale",
      summary: "Measure before optimising, decide between the React Compiler and manual memoisation, keep interactions responsive with transitions and Activity, and record and test your state architecture.",
      lessons: [
        {
          id: "measure-first",
          title: "Measure first: profilers and performance tracks",
          objectives: [
            "Use the React DevTools Profiler to find wide and slow commits",
            "Read React's Performance Tracks alongside browser activity",
            "Follow a reproduce, measure, change, re-measure routine",
          ],
          keyTerms: [
            {
              term: "Commit",
              definition: "One application of rendered changes to the DOM; profilers record work per commit.",
            },
            {
              term: "Performance Tracks",
              definition: "React-specific tracks (Scheduler, Components) in the Chrome DevTools Performance panel, added in React 19.2.",
            },
            {
              term: "INP",
              definition: "Interaction to Next Paint: a Core Web Vital for how quickly a page responds to input.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Measure, change one thing, measure again",
            prompt: `Coordinators say that typing a note on this board lags. Find out how often the 200 cards render, then fix the cause.

1. **Measure.** Wrap \`CardList\` in a \`<Profiler>\` with the id \`cards\` that passes its samples to \`onSample\`. Run the checks. Step 1 passes and step 2 fails. Write down how many \`cards:update\` samples typing "hello" causes.
2. **Change one thing.** Move the note's state so that typing no longer renders the cards. Do not use \`memo\`, \`useMemo\` or \`useCallback\`, and leave the Profiler around \`CardList\`.
3. **Measure again.** Run the checks and write down the new number.

Work in a React and TypeScript project of your own, for example one made with Vite. The checks are tests. Use the test set-up from the "Custom hooks as the unit of reuse" exercise. Start from this code in \`NoteBoard.tsx\`:

\`\`\`typescript
import { useState } from "react";

export interface Card { id: string; title: string }
export interface BoardProps { cards: Card[]; onSample: (id: string, phase: string) => void }

function CardList({ cards }: { cards: Card[] }) {
  return <ul aria-label="Repair slots">{cards.map((c) => <li key={c.id}>{c.title}</li>)}</ul>;
}

export function NoteBoard({ cards }: BoardProps) {
  const [note, setNote] = useState("");
  return (
    <div>
      <label>Coordinator note <input value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <p>{note.length} of 200 characters used</p>
      <CardList cards={cards} />
    </div>
  );
}
\`\`\`

Save these checks next to it and run \`npx vitest run\`. You are done when both tests pass and you have not changed them.

\`\`\`typescript
// file: NoteBoard.test.tsx
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NoteBoard } from "./NoteBoard";

afterEach(cleanup);

const cards = Array.from({ length: 200 }, (_, i) => ({ id: "s" + i, title: "Slot " + i }));

it("step 1: the Profiler reports the cards when they mount and when they change", () => {
  const samples: string[] = [];
  const onSample = (id: string, phase: string) => { samples.push(id + ":" + phase); };
  const { rerender } = render(<NoteBoard cards={cards} onSample={onSample} />);
  expect(samples).toEqual(["cards:mount"]);
  rerender(<NoteBoard cards={cards.slice(1)} onSample={onSample} />);
  expect(samples).toEqual(["cards:mount", "cards:update"]);
  expect(screen.getAllByRole("listitem")).toHaveLength(199);
});

it("step 2: typing a note does not render the cards", async () => {
  const samples: string[] = [];
  render(<NoteBoard cards={cards} onSample={(id, phase) => { samples.push(id + ":" + phase); }} />);
  await userEvent.setup().type(screen.getByRole("textbox", { name: "Coordinator note" }), "hello");
  expect(screen.getByText("5 of 200 characters used")).toBeTruthy();
  expect(samples).toEqual(["cards:mount"]);
});
\`\`\`

Then paste your component below, with a two-line note: the number before and after, and what caused the difference.`,
            guidance: `If both tests pass, the board behaves as described. Then check the rest:

- **Before:** five \`cards:update\` samples, one for each letter. The note's state lived in \`NoteBoard\`, so every keystroke rendered \`NoteBoard\` and everything it returns, cards included.
- **After:** none. The state lives in a small component that holds the input and the character count, so only that component renders when you type.
- The cards still render when they should: step 1 passes a shorter list and expects an update.
- Your note names the cause (state placed too high) and not just the change.

A sample means that React reached the Profiler in that commit, not that every card rendered. With \`memo\` on \`CardList\` you would still get five samples, although the cards were skipped. So in a real investigation, compare the durations too, with a throttled CPU, and keep both recordings.`,
            modelAnswer: `\`\`\`typescript
import { Profiler, useState } from "react";

export interface Card { id: string; title: string }
export interface BoardProps { cards: Card[]; onSample: (id: string, phase: string) => void }

function CardList({ cards }: { cards: Card[] }) {
  return <ul aria-label="Repair slots">{cards.map((c) => <li key={c.id}>{c.title}</li>)}</ul>;
}

function NoteField() {
  const [note, setNote] = useState("");
  return (
    <>
      <label>Coordinator note <input value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <p>{note.length} of 200 characters used</p>
    </>
  );
}

export function NoteBoard({ cards, onSample }: BoardProps) {
  return (
    <div>
      <NoteField />
      <Profiler id="cards" onRender={onSample}><CardList cards={cards} /></Profiler>
    </div>
  );
}
\`\`\`

Note: typing five letters rendered the cards five times before the change and not at all after it. The cause was the note's state, which lived in the component that also renders the cards.`,
          },
          check: [
            {
              type: "single",
              prompt: "A Profiler recording shows that adding one booking re-renders all 200 slot cards, each in about 0.05 ms. Interaction latency is fine. What should you do?",
              options: [
                "Wrap every card in `memo` straight away",
                "Nothing yet: the renders are cheap",
                "Move all slot data into a Context",
                "Virtualise the list so off-screen cards do not render",
              ],
              answer: 1,
              feedback: [
                "Memoisation adds comparisons and complexity for a cost that measurement shows is negligible.",
                "Correct. About 10 ms in total, with good interaction latency, is not a problem worth adding code for. Keep the recording for comparison if the data grows.",
                "Context would make every card re-render on any change, which is the opposite of the goal.",
                "Virtualisation is a real fix for long, slow lists, but the measurement shows no problem to fix yet.",
              ],
              explain: "Re-renders are not a problem in themselves. Optimise when measurement shows slow or user-visible work.",
            },
            {
              type: "single",
              prompt: "Which tool shows React's rendering work on the same timeline as network requests, long tasks and layout?",
              options: [
                "The `<Profiler>` component's `onRender` callback",
                "React Performance Tracks in the browser's Performance panel",
                "`console.time` around the component function",
                "The React DevTools Components tab",
              ],
              answer: 1,
              feedback: [
                "`onRender` reports durations per commit, but not alongside the browser's other activity.",
                "Correct. Since React 19.2 the Scheduler and Components tracks appear in the Chrome DevTools Performance panel.",
                "Timing a component function measures one call, not commits, effects or browser work.",
                "The Components tab inspects the tree, props and state; it does not record timelines.",
              ],
              explain: "Performance Tracks put React's work in context with everything else the browser does during an interaction.",
            },
          ],
          takeaways: [
            "Measure before changing anything, on realistic data and a throttled CPU.",
            "Look for wide commits (too many components) and tall ones (slow components).",
            "React 19.2's Performance Tracks show React work alongside browser activity.",
            "Keep before-and-after numbers for every optimisation.",
          ],
          resources: [
            {
              title: "React Performance Tracks",
              url: "https://react.dev/reference/dev-tools/react-performance-tracks",
              note: "Official guide to the Scheduler and Components tracks",
            },
            {
              title: "<Profiler>",
              url: "https://react.dev/reference/react/Profiler",
              note: "Official reference for measuring commits in code",
            },
          ],
          body: `"The board feels slow" is a symptom, not a diagnosis. It might be a slow network request, a huge list rendered in one go, an expensive calculation on every keystroke, a Context that re-renders two hundred cards, or something outside React entirely, such as a heavy third-party script. Each has a different fix, and the fix for one can make another worse. So the first rule of React performance work is: **measure before you change anything**, and measure again afterwards.

## What "slow" means for users

Users feel two kinds of slowness. **Loading** slowness is how long until useful content appears. **Interaction** slowness is how long the page takes to respond after a click, tap or key press. Google's Core Web Vitals measure the second with Interaction to Next Paint (INP), where a good score is 200 milliseconds or less at the 75th percentile of page visits. Most React-specific problems are interaction problems: a state update triggers more rendering work than the frame budget allows. The [Web Accessibility and Performance Engineering](#/course/web-accessibility-performance) course covers measuring INP in the field; this lesson covers finding the React work behind it.

## Tool 1: the React DevTools Profiler

The Profiler tab in the React Developer Tools browser extension records every commit while you interact with the page. For each commit it shows a flame graph of the components that rendered, how long each took, and, if you enable the setting, **why** each component rendered: which props, state, hooks or context changed. Two patterns are worth looking for:

- **Wide commits:** many components rendering for a small change, such as every card re-rendering when one booking is added. The cause is usually state placed too high, a widely read Context, or new object and function props on every render.
- **Tall bars:** one component taking a long time to render, usually an expensive calculation or a very long list.

## Tool 2: React Performance Tracks

:::note Version note
React 19.2 added **Performance Tracks** to the Chrome DevTools Performance panel. The **Scheduler** track shows what React is working on and at what priority (for example, blocking work for a click versus transition work), and the **Components** track shows the tree of components rendering and their effects as a flame graph. According to the React documentation, the tracks are enabled by default in development builds; in profiling builds only the Scheduler track is on by default, and the instrumentation is disabled in production builds because of its overhead.
:::

The advantage of Performance Tracks is context. You see React's work on the same timeline as network requests, long tasks, layout and paint, so you can tell whether a slow interaction is React rendering, your own event handler, or the browser laying out a giant DOM.

## Tool 3: the \`<Profiler>\` component

For automated or in-app measurement, wrap a subtree in \`<Profiler>\`. React calls \`onRender\` after every commit in that subtree.

\`\`\`typescript
// file: ProfiledBoard.tsx
import { Profiler, useState } from "react";
import type { ProfilerOnRenderCallback } from "react";

export interface RenderSample { id: string; phase: string; actualDuration: number }

export function ProfiledBoard({ onSample }: { onSample: (s: RenderSample) => void }) {
  const [bookings, setBookings] = useState(0);
  const handleRender: ProfilerOnRenderCallback = (id, phase, actualDuration) => {
    onSample({ id, phase, actualDuration });
  };
  return (
    <Profiler id="booking-board" onRender={handleRender}>
      <p>{bookings} bookings today</p>
      <button onClick={() => setBookings((b) => b + 1)}>Add booking</button>
    </Profiler>
  );
}
\`\`\`

\`phase\` is \`"mount"\` for the first commit and \`"update"\` afterwards. \`actualDuration\` is the time spent rendering the subtree for that commit, and \`baseDuration\` (not used here) estimates the cost of rendering the whole subtree without any memoisation, which helps you judge how much memoisation is saving. The specs check that a mount sample is followed by an update sample after a click. Profiling adds overhead, so production builds disable it by default; use it in development, in a profiling build, or in tests that compare render counts.

## A measuring routine

1. **Reproduce** the slow interaction with realistic data. Two hundred slots, not three.
2. **Throttle** the CPU in the browser's Performance panel to approximate a mid-range phone. Your laptop hides problems.
3. **Record** the interaction with the Profiler or a Performance trace.
4. **Find the cause:** which commit is slow, which components rendered, and why.
5. **Change one thing,** such as moving state down, splitting a context or deferring a value.
6. **Record again** and compare. Keep the change only if the numbers improved.

:::warning Misconception: "Re-renders are the problem"
A re-render is React calling a function and comparing the result. Most are cheap, and many are necessary. A component rendering ten times is fine if each render takes a fraction of a millisecond. Optimise renders that are *slow* or that happen *at a scale that adds up*, as shown by measurement, not renders that merely happen.
:::

Write down what you measured and what you changed. The capstone asks for profiling notes for exactly this reason: a performance claim without a before-and-after measurement is a guess.`,
        },
        {
          id: "memo-compiler",
          title: "Memoisation and the React Compiler",
          objectives: [
            "Explain why memo needs stable props to have any effect",
            "Describe what React Compiler 1.0 does and how to verify it",
            "Decide when manual useMemo, useCallback and memo still matter",
          ],
          keyTerms: [
            {
              term: "memo",
              definition: "A wrapper that skips re-rendering a component when its props are unchanged by Object.is.",
            },
            {
              term: "React Compiler",
              definition: "A build-time tool that inserts memoisation into components and hooks automatically.",
            },
            {
              term: "Memoised selector",
              definition: "A selector that returns its previous result when its inputs have not changed.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A memoised selector",
            prompt: `Write \`createSelector(inputs, combine)\`. \`inputs\` is an array of functions that each take \`state\`; \`combine\` receives their results as arguments.

The returned selector must call \`combine\` again **only** when at least one input result has changed (by \`Object.is\`) since the previous call, and otherwise return the previous result, the very same object.`,
            starter: `function createSelector(inputs, combine) {
  return (state) => combine(...inputs.map((fn) => fn(state)));
}`,
            solution: `function createSelector(inputs, combine) {
  let lastArgs = null;
  let lastResult;
  return (state) => {
    const args = inputs.map((fn) => fn(state));
    if (lastArgs && args.every((a, i) => Object.is(a, lastArgs[i]))) return lastResult;
    lastArgs = args;
    lastResult = combine(...args);
    return lastResult;
  };
}`,
            tests: [
              {
                name: "computes the combined value",
                check: "(() => { const sel = createSelector([(s) => s.slots, (s) => s.day], (slots, day) => slots.filter((x) => x.day === day)); return sel({ slots: [{ day: 'sat' }, { day: 'sun' }], day: 'sat' }).length === 1; })()",
              },
              {
                name: "returns the same object when inputs are unchanged",
                check: "(() => { const slots = [{ day: 'sat' }]; const sel = createSelector([(s) => s.slots, (s) => s.day], (sl, d) => sl.filter((x) => x.day === d)); const a = sel({ slots, day: 'sat' }); const b = sel({ slots, day: 'sat', other: 1 }); return a === b; })()",
              },
              {
                name: "does not call combine when inputs are unchanged",
                check: "(() => { let calls = 0; const slots = []; const sel = createSelector([(s) => s.slots], (sl) => { calls++; return sl.length; }); sel({ slots }); sel({ slots }); sel({ slots }); return calls === 1; })()",
              },
              {
                name: "recomputes when an input changes",
                check: "(() => { let calls = 0; const sel = createSelector([(s) => s.n], (n) => { calls++; return { n }; }); const a = sel({ n: 1 }); const b = sel({ n: 2 }); return calls === 2 && a !== b && b.n === 2; })()",
              },
            ],
            hints: [
              "Keep the previous input results and the previous output in closure variables.",
              "Compare each new input result with the previous one using `Object.is`.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "`SlotRow` is wrapped in `memo`, but the parent passes `onReserve={(id) => reserve(id)}`. Typing in an unrelated input in the parent re-renders every row. Why?",
              options: [
                "`memo` is designed for class components",
                "Each render passes a new arrow function",
                "Typing events bypass `memo` by design",
                "`memo` compares props deeply and functions cannot match",
              ],
              answer: 1,
              feedback: [
                "`memo` is for function components.",
                "Correct. `memo` compares props with `Object.is`, and a fresh function is never equal to the old one.",
                "There is no special case for typing; the parent's re-render passes new props.",
                "The comparison is shallow, prop by prop, with `Object.is`, not deep.",
              ],
              explain: "Without the compiler, `memo` needs stable props: `useCallback` for functions, `useMemo` or module-level constants for objects.",
            },
            {
              type: "multi",
              prompt: "According to the React team's guidance for React Compiler 1.0, which statements are true? Select all that apply.",
              options: [
                "In new code, rely on the compiler and use useMemo and useCallback as escape hatches",
                "Remove all existing useMemo and useCallback calls once the compiler is on",
                "Pin the compiler version if your test coverage is low",
                "The \"Memo\" badge in React DevTools shows that a component was compiled",
              ],
              answers: [0, 2, 3],
              feedback: [
                "True. Manual memoisation remains available for precise control, such as stable effect dependencies.",
                "False. Leave existing memoisation in place, or remove it only after careful testing, as removal can change the compiled output.",
                "True. Updates can change memoisation behaviour, so an exact version is safer with weak tests.",
                "True. DevTools marks compiled components with a Memo badge.",
              ],
              explain: "The compiler handles routine memoisation. Keep manual memoisation where identity matters, change existing code carefully and verify with DevTools.",
            },
          ],
          takeaways: [
            "memo skips renders only when every prop is unchanged by Object.is.",
            "React Compiler 1.0 (October 2025) inserts memoisation at build time; verify it with the DevTools Memo badge.",
            "Keep manual memoisation where a stable identity matters, such as effect dependencies and store selectors.",
            "Structural fixes (moving state, children, split contexts) come before memoisation.",
          ],
          resources: [
            {
              title: "React Compiler",
              url: "https://react.dev/learn/react-compiler",
              note: "Official introduction, installation and debugging",
            },
            {
              title: "memo",
              url: "https://react.dev/reference/react/memo",
              note: "Official reference, including when memoisation helps",
            },
            {
              title: "useMemo",
              url: "https://react.dev/reference/react/useMemo",
              note: "Official reference for caching calculations",
            },
          ],
          body: `Once measurement shows that a component re-renders too often *and* that those renders are expensive, memoisation is one of the tools. React has three manual ones, and since October 2025 it also has a compiler that applies memoisation for you. Knowing what each does, and what the compiler changes, saves you from both under- and over-optimising.

## The three manual tools

- \`memo(Component)\` makes a component skip re-rendering when its props are equal to last time (compared one by one with \`Object.is\`).
- \`useMemo(fn, deps)\` caches a calculated **value** between renders until a dependency changes.
- \`useCallback(fn, deps)\` caches a **function** between renders until a dependency changes.

They work as a team, and that is where most mistakes happen. \`memo\` compares props by reference. If the parent passes a new object or a new arrow function on every render, the props are never equal and \`memo\` does nothing except add a comparison.

\`\`\`typescript
// file: SlotRows.tsx
import { memo, useCallback, useState } from "react";

// Test instrumentation only: impure on purpose, to count renders.
export const rowRenders: string[] = [];

export const SlotRow = memo(function SlotRow({ id, title, onReserve }: { id: string; title: string; onReserve: (id: string) => void }) {
  rowRenders.push(id);
  return <li>{title} <button onClick={() => onReserve(id)}>Reserve {title}</button></li>;
});

export function SlotRows({ stableCallback }: { stableCallback: boolean }) {
  const [note, setNote] = useState("");
  const [reserved, setReserved] = useState<string[]>([]);
  const stable = useCallback((id: string) => setReserved((r) => [...r, id]), []);
  const inline = (id: string) => setReserved((r) => [...r, id]);
  const onReserve = stableCallback ? stable : inline;
  return (
    <div>
      <label>Coordinator note <input value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <ul>
        <SlotRow id="s1" title="Lamps" onReserve={onReserve} />
        <SlotRow id="s2" title="Bikes" onReserve={onReserve} />
      </ul>
      <p>{reserved.length} reserved</p>
    </div>
  );
}
\`\`\`

Typing in the note re-renders \`SlotRows\`. With \`stableCallback\` true, \`onReserve\` is the same function each time, so both memoised rows skip. With it false, a new \`inline\` function is created on every render, the rows' props differ, and both rows re-render on every keystroke. The specs type three characters in each mode and count the row renders: none in the first, six in the second. Remember this example when someone says "I wrapped it in \`memo\` and nothing changed".

## The React Compiler

:::note Version note
React Compiler 1.0 was released as stable on 7 October 2025. It is a build-time tool (a Babel plugin, with integrations for Vite, Next.js and Expo) that analyses your components and hooks and inserts memoisation automatically. It works with React 17 and later; React 17 and 18 need extra configuration and a runtime package. You can confirm it is active by the "Memo" badge that React DevTools shows on compiled components, and you can opt a file or function out with the \`"use no memo"\` directive.
:::

The compiler memoises at a finer grain than you would by hand: individual JSX elements and values inside a component, not just whole components. In a compiled app, the inline-callback version above would usually not cause the rows to re-render, because the compiler caches the callback and the elements for you.

What the official guidance says about manual memoisation since the compiler's release:

- **New code:** rely on the compiler for memoisation, and use \`useMemo\` and \`useCallback\` as escape hatches where you need precise control, for example to keep a value used as an effect dependency stable.
- **Existing code:** leave manual memoisation in place, or remove it only after careful testing, because removing it can change what the compiler produces.
- **Low test coverage:** pin the compiler to an exact version, as updates can change its memoisation.

:::warning Misconception: "With the compiler, performance is solved"
The compiler removes the busywork of \`memo\`, \`useMemo\` and \`useCallback\`. It does not move state that is too high in the tree, split a Context that every card reads, virtualise a list of five thousand rows, or make a slow calculation fast. It also relies on your code following the Rules of React, such as pure components and no mutation of props or state; code that breaks them may be skipped. Architecture and measurement still matter.
:::

## When manual memoisation still matters

Even with the compiler available, you will write or keep memoisation by hand when:

1. **The project does not use the compiler**, for build or library reasons. Then the classic rules apply: memoise a component only when profiling shows its renders are slow and its props can be kept stable.
2. **A value should keep a stable identity**, such as an object in an effect's dependency array or one passed to a third-party hook that compares by reference. React treats \`useMemo\` as an optimisation and may discard the cached value, so your code must still work if the effect re-runs. Better still, build the object inside the effect and depend on the simple values it is made from.
3. **A selector feeds \`useSyncExternalStore\`** and builds a derived object. As in Module 3, the snapshot must be cached, and a memoised selector (one that returns its previous result when its inputs are unchanged) is how you do it. This lesson's exercise builds one.

## The cheaper fixes come first

Before reaching for memoisation, try the structural fixes from earlier modules. Move state down so fewer components depend on it. Pass expensive subtrees as \`children\` so they are not re-rendered by their wrapper. Split contexts, or use selector subscriptions. These change *how much* work a state update causes; memoisation only skips some of the work that remains.`,
        },
        {
          id: "transitions-deferred-activity",
          title: "Transitions, deferred values and Activity",
          objectives: [
            "Separate urgent from non-urgent updates with useTransition",
            "Keep input responsive with useDeferredValue and a memoised child",
            "Preserve hidden UI state with Activity",
          ],
          keyTerms: [
            {
              term: "Transition",
              definition: "A non-urgent update that React renders in the background and can interrupt.",
            },
            {
              term: "Deferred value",
              definition: "A copy of a value that lags behind during urgent renders and catches up in the background.",
            },
            {
              term: "Activity",
              definition: "A component (stable in React 19.2) that hides its children and cleans up their effects while keeping their state.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Pick the priority tool",
            prompt: "For each situation on the booking board, choose the most suitable tool.",
            categories: ["Normal (urgent) update", "useTransition", "useDeferredValue", "Activity"],
            items: [
              { text: "Showing each character in the search box as it is typed", category: "Normal (urgent) update" },
              { text: "Ticking a checkbox to select a slot", category: "Normal (urgent) update" },
              { text: "Switching to the large archive tab when the user clicks it", category: "useTransition" },
              {
                text: "Changing the selected week, which re-renders a big calendar you control",
                category: "useTransition",
              },
              { text: "Filtering 2,000 past repairs by a query passed in as a prop", category: "useDeferredValue" },
              { text: "Re-drawing a heavy chart from a slider value it receives as a prop", category: "useDeferredValue" },
              { text: "Keeping a half-written fixer note when switching tabs", category: "Activity" },
              { text: "Pre-rendering the next step of the intake wizard while keeping it hidden", category: "Activity" },
            ],
            explain: "Direct input stays urgent. Use a transition when you own the setter of a heavy update, a deferred value when the heavy part depends on a value you receive, and Activity to hide UI without losing its state.",
          },
          check: [
            {
              type: "single",
              prompt: "`RepairSearch` uses `useDeferredValue`, but typing is still slow. The `Results` component is not wrapped in `memo`. Why does that matter?",
              options: [
                "`useDeferredValue` only works inside `memo` components",
                "Without `memo`, `Results` also re-renders in the urgent pass",
                "`memo` makes the background render run on another thread",
                "Unmemoised components cannot read deferred values",
              ],
              answer: 1,
              feedback: [
                "The hook works anywhere; the benefit depends on what re-renders during the urgent pass.",
                "Correct. The urgent render passes the old deferred value, and only `memo` lets `Results` skip that render.",
                "React renders on the main thread; transitions are interruptible, not parallel.",
                "Any component can receive a deferred value as a prop.",
              ],
              explain: "`useDeferredValue` lets the urgent render reuse old props; `memo` is what turns those unchanged props into a skipped render.",
            },
            {
              type: "single",
              prompt: "A tab inside `<Activity mode=\"hidden\">` holds a subscription in an effect. What happens to the subscription and to the tab's state?",
              options: [
                "Both are kept, and updates keep rendering",
                "The effect is cleaned up; the state is kept",
                "Both are destroyed, as with unmounting",
                "The state is reset; the effect keeps running",
              ],
              answer: 1,
              feedback: [
                "Hidden Activities clean up effects and defer updates; only the state survives.",
                "Correct. Hidden content keeps its state, and its effects re-run when it becomes visible.",
                "Unmounting would destroy state; Activity is designed to keep it.",
                "This is the reverse of how Activity behaves.",
              ],
              explain: "Activity behaves like an unmount for effects and like a preserved component for state.",
            },
          ],
          takeaways: [
            "Transitions change priority, not speed: urgent input stays responsive.",
            "useDeferredValue needs a memoised heavy child to pay off.",
            "Activity (React 19.2) hides UI, cleans up its effects and keeps its state.",
            "If background work is still too slow, reduce the work itself.",
          ],
          resources: [
            {
              title: "useTransition",
              url: "https://react.dev/reference/react/useTransition",
              note: "Official reference, including updates after await",
            },
            {
              title: "useDeferredValue",
              url: "https://react.dev/reference/react/useDeferredValue",
              note: "Official reference and the memo requirement",
            },
            {
              title: "<Activity>",
              url: "https://react.dev/reference/react/Activity",
              note: "Official reference for hiding UI while keeping state",
            },
          ],
          body: `Some rendering work is unavoidable. Filtering two thousand past repairs as a coordinator types, or switching to a tab that renders a large table, takes time no matter how well you memoise. React's concurrent features do not make that work faster. They change its **priority**, so that urgent updates such as typing stay responsive while the heavy update happens in the background.

## Urgent and non-urgent updates

An **urgent** update reflects direct input: a character appearing in a text box, a checkbox ticking, a button looking pressed. Users expect these within a frame. A **non-urgent** update shows the *consequences* of input: the filtered results, the next tab's content. A short delay there is acceptable, as long as the urgent part never freezes.

React lets you mark updates as non-urgent in two ways.

### \`useTransition\`: mark the update

When you own the state setter, wrap the non-urgent update in \`startTransition\`.

\`\`\`typescript
// file: HistoryTabs.tsx
import { useState, useTransition } from "react";
import type { ReactNode } from "react";

export function HistoryTabs({ renderTab }: { renderTab: (tab: string) => ReactNode }) {
  const [tab, setTab] = useState("today");
  const [isPending, startTransition] = useTransition();
  function select(next: string) {
    startTransition(() => setTab(next));
  }
  return (
    <div>
      <button onClick={() => select("today")}>Today</button>
      <button onClick={() => select("archive")}>Archive</button>
      <div aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>{renderTab(tab)}</div>
    </div>
  );
}
\`\`\`

Clicking "Archive" starts rendering the archive in the background. If the archive suspends or is slow, the current tab stays on screen (dimmed by \`isPending\`) instead of being replaced by a loading fallback, and a click on "Today" in the meantime interrupts the transition.

### \`useDeferredValue\`: defer the value

When the value comes from somewhere you do not control, such as a prop or an input's state that must stay urgent, defer a *copy* of it.

\`\`\`typescript
// file: RepairSearch.tsx
import { memo, useDeferredValue, useState } from "react";

// Test instrumentation only: impure on purpose, to record which query rendered.
export const searchRenders: string[] = [];

const Results = memo(function Results({ query, repairs }: { query: string; repairs: string[] }) {
  searchRenders.push(query);
  const matches = repairs.filter((r) => r.toLowerCase().includes(query.toLowerCase()));
  return <ul aria-label="Matching repairs">{matches.map((m) => <li key={m}>{m}</li>)}</ul>;
});

export function RepairSearch({ repairs }: { repairs: string[] }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;
  return (
    <div>
      <label>Search past repairs <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <div style={{ opacity: isStale ? 0.6 : 1 }}>
        <Results query={deferredQuery} repairs={repairs} />
      </div>
    </div>
  );
}
\`\`\`

On each keystroke, React first renders with the new \`query\` (so the input updates immediately) and the *old* \`deferredQuery\`. Because \`Results\` is memoised and its props have not changed, that urgent render is cheap. React then tries a background render with the new \`deferredQuery\`; if another key arrives first, it abandons that render and starts again with the latest value. The \`memo\` is essential here: without it, \`Results\` would re-render in the urgent pass too, and nothing would be gained.

:::note Version note
Since React 19.0, \`useDeferredValue\` accepts an optional second argument, an initial value used on the first render (for example \`useDeferredValue(query, "")\`). Since React 19.3, separate transitions render independently, so a slow transition no longer holds back an unrelated one.
:::

:::warning Misconception: "Transitions are debouncing"
Debouncing waits a fixed time before doing anything. A transition starts rendering immediately and is simply interruptible. On a fast device, results appear almost instantly; on a slow one, they lag without blocking input. You do not choose a delay.
:::

## \`<Activity>\`: hide without losing state

Switching tabs normally unmounts the old tab, which throws away its state: a half-written note, a scroll position, a filled-in form. Rendering every tab and hiding the others with CSS keeps the state but leaves their effects and updates running.

:::note Version note
\`<Activity>\`, stable since React 19.2, sits between the two. With \`mode="hidden"\`, React hides the children (with \`display: none\`), cleans up their effects and defers their updates, while keeping their state. Switching back to \`"visible"\` restores them instantly and re-runs their effects. React 19.3 fixed a bug where \`useSyncExternalStore\` could miss store changes made while an Activity was hidden.
:::

\`\`\`typescript
// file: IntakeTabs.tsx
import { Activity, useState } from "react";

export function DraftNote({ label }: { label: string }) {
  const [text, setText] = useState("");
  return <label>{label} <textarea value={text} onChange={(e) => setText(e.target.value)} /></label>;
}

export function IntakeTabs() {
  const [tab, setTab] = useState<"intake" | "notes">("intake");
  return (
    <div>
      <button onClick={() => setTab("intake")}>Intake</button>
      <button onClick={() => setTab("notes")}>Fixer notes</button>
      <Activity mode={tab === "intake" ? "visible" : "hidden"}>
        <DraftNote label="Intake description" />
      </Activity>
      <Activity mode={tab === "notes" ? "visible" : "hidden"}>
        <DraftNote label="Fixer note" />
      </Activity>
    </div>
  );
}
\`\`\`

Type a description, switch to "Fixer notes" and back, and the description is still there. The specs check that the hidden tab is out of view and that its text survives the round trip. Because hidden Activities clean up their effects, write effects with correct cleanup (Module 3): a video or subscription in a hidden tab should stop, not keep running in the background.

## Choosing

| Situation | Tool |
|---|---|
| You call the setter and the update is heavy | \`startTransition\` / \`useTransition\` |
| The heavy part depends on a value you receive | \`useDeferredValue\` plus \`memo\` on the heavy child |
| Hidden UI should keep its state and resume instantly | \`<Activity>\` |
| The work is slow even in the background | Reduce it: virtualise, paginate, or move it to the server |`,
        },
        {
          id: "architecture-testing",
          title: "Choosing an architecture and testing it",
          objectives: [
            "Choose a home for each kind of state with a decision matrix",
            "Record a state architecture decision as an ADR",
            "Write Testing Library tests that check behaviour rather than implementation",
          ],
          keyTerms: [
            {
              term: "ADR",
              definition: "Architecture decision record: a short document with a decision's context, options, choice and consequences.",
            },
            {
              term: "Implementation detail",
              definition: "Something users cannot observe, such as a state variable's name or how many times a setter ran.",
            },
            {
              term: "Accessible name",
              definition: "The name assistive technology announces for an element, used by getByRole queries.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Draft an ADR",
            prompt: "Draft a short ADR for one state decision in an app you know (or the repair café board): for example, where server data lives, or whether filters go in the URL. Use the sections Title and status, Context, Options considered, Decision and Consequences.",
            guidance: `A strong ADR:

- Names the **kind of state** involved (server, URL, UI, form or workflow) and the concrete problem, with evidence such as bugs or measurements.
- Lists at least **two real options**, including the current approach, with honest costs for each.
- States the **decision** in one or two sentences that a new team member could act on.
- Gives **consequences** in both directions: what gets easier, what gets harder (a new dependency, a migration, team learning) and what would trigger a revisit.
- Fits on one page and avoids restating library documentation.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which assertion best tests the status filter's behaviour?",
              options: [
                "The component's `status` state equals `\"fixed\"`",
                "`setStatus` was called once with `\"fixed\"`",
                "The list then shows only \"Toaster\"",
                "The component re-rendered exactly twice",
              ],
              answer: 2,
              feedback: [
                "State is an implementation detail; a refactor to URL state would break the test without breaking the feature.",
                "Spying on setters ties the test to how the component is written.",
                "Correct. It checks what a user sees after doing what a user does.",
                "Render counts change with refactors and compiler output; they say little about correctness.",
              ],
              explain: "Assert on observable output after realistic interaction, so that tests survive refactoring and catch real regressions.",
            },
            {
              type: "scenario",
              prompt: "Which state architecture fits best?",
              scenario: "A team is building a dashboard where 300 live-updating widgets each show one metric from a WebSocket feed that updates many times per second. Widgets are spread across the page. A Context-based prototype re-renders every widget on every message.",
              options: [
                "Keep the Context and wrap each widget in `memo`",
                "An external store with per-widget selector subscriptions",
                "Lift the feed data into the root component's state",
                "Pass each metric down as props from a layout component",
              ],
              answer: 1,
              feedback: [
                "`memo` does not stop re-renders caused by a context the widget reads.",
                "Correct. Each widget subscribes to its own slice and re-renders only when that slice changes.",
                "Root state re-renders the whole tree on every message.",
                "Every message would re-render the layout and everything below it.",
              ],
              explain: "Frequently changing data read in many slices by distant components is the case external stores with selectors exist for.",
            },
          ],
          takeaways: [
            "Choose a home per kind of state; most apps rightly use several mechanisms.",
            "Record significant decisions in short ADRs stored with the code.",
            "Query by role and accessible name, act like a user and assert on what users see.",
            "Unit-test pure logic, component-test behaviour, and keep a few end-to-end journeys.",
          ],
          resources: [
            {
              title: "React Testing Library",
              url: "https://testing-library.com/docs/react-testing-library/intro/",
              note: "Official introduction and guiding principles",
            },
            {
              title: "About Queries",
              url: "https://testing-library.com/docs/queries/about",
              note: "Query priority: role and accessible name first",
            },
            {
              title: "Redux Toolkit",
              url: "https://redux.js.org/toolkit/",
              note: "Official docs for large shared client state",
            },
          ],
          body: `By now you have a toolbox: local state, lifting, derivation, reducers and machines, Context, external stores, a server-state cache, URL state, Actions and optimistic updates. The last skill is choosing among them deliberately, writing the choice down, and proving with tests that the result behaves as intended.

## A decision matrix

Start from the classification in Module 2, then ask a few questions about scale and team.

| Question | If yes, lean towards |
|---|---|
| Does a server own the data? | A server-state cache (your own or a library such as TanStack Query) |
| Should refresh, Back or a shared link keep it? | The URL, through the router or a small parse/serialise layer |
| Is it used by one component or a small subtree? | \`useState\` or \`useReducer\`, colocated |
| Does it follow a workflow with rules about what can happen next? | A reducer written as a state machine; a statechart library such as XState if it grows large |
| Do many distant components read it, and does it change rarely? | Context, split by how often each part changes |
| Do many components read different slices, and does it change often? | An external store with selector subscriptions (your own or a library such as Zustand or Redux Toolkit) |
| Do several people need conventions, devtools and middleware for a large client state? | Redux Toolkit is designed for this |

Most apps need several of these at once. The repair café board might use the URL for filters, a query cache for slots and bookings, a state machine for each item's lifecycle, a small Context for the signed-in volunteer, and local state for everything else. That is not inconsistency; it is each kind of state in its natural home.

:::warning Misconception: "Pick one state library for the whole app"
A single global store for everything forces server data, URL state and form drafts into a shape built for none of them. Choose per kind of state, and keep the number of mechanisms small enough that the team can explain each one.
:::

## Writing it down: an ADR

An **architecture decision record** (ADR) is a short document that captures one significant decision, so that future readers know what was decided and why. A common shape is:

1. **Title and status:** "Use a query cache for server state", accepted, with the date.
2. **Context:** the forces at play. "Slots and bookings change from several devices; screens refetch the same data; counts were wrong after bookings."
3. **Options considered:** each with honest pros and cons, including "do nothing".
4. **Decision:** what you chose, stated plainly.
5. **Consequences:** what becomes easier, what becomes harder, and what would make you revisit the decision.

ADRs are deliberately short: a page or less. Store them in the repository next to the code, numbered, and never rewrite an accepted one; supersede it with a new record. The capstone asks for one ADR covering your state architecture.

## Testing behaviour, not implementation

The tests that survive refactoring are the ones that interact with the UI the way a person does and check what a person can observe. Testing Library is built around this idea: you find elements by their **role and accessible name** (\`getByRole("button", { name: "Reserve a place" })\`), act with \`userEvent\`, and assert on visible text and states. You do not reach into component state, call hooks directly or assert how many times \`setState\` ran.

\`\`\`typescript
// file: StatusFilter.tsx
import { useId, useState } from "react";

export interface RepairItem { id: string; name: string; status: "waiting" | "repairing" | "fixed" }

export function StatusFilter({ items }: { items: RepairItem[] }) {
  const selectId = useId();
  const [status, setStatus] = useState<"all" | RepairItem["status"]>("all");
  const shown = status === "all" ? items : items.filter((i) => i.status === status);
  return (
    <section aria-label="Repair queue">
      <label htmlFor={selectId}>Show</label>
      <select id={selectId} value={status} onChange={(e) => setStatus(e.target.value as typeof status)}>
        <option value="all">All items</option>
        <option value="waiting">Waiting</option>
        <option value="repairing">Repairing</option>
        <option value="fixed">Fixed</option>
      </select>
      {shown.length === 0 ? <p>No items with this status.</p> : (
        <ul>{shown.map((i) => <li key={i.id}>{i.name}</li>)}</ul>
      )}
    </section>
  );
}
\`\`\`

\`\`\`typescript
// file: StatusFilter.test.tsx
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StatusFilter } from "./StatusFilter";
import type { RepairItem } from "./StatusFilter";

afterEach(cleanup);

const items: RepairItem[] = [
  { id: "1", name: "Desk lamp", status: "waiting" },
  { id: "2", name: "Toaster", status: "fixed" },
];

it("filters the queue by status and explains an empty result", async () => {
  const user = userEvent.setup();
  render(<StatusFilter items={items} />);
  expect(screen.getAllByRole("listitem")).toHaveLength(2);

  await user.selectOptions(screen.getByRole("combobox", { name: "Show" }), "Fixed");
  expect(screen.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Toaster"]);

  await user.selectOptions(screen.getByRole("combobox", { name: "Show" }), "Repairing");
  expect(screen.queryByRole("list")).toBeNull();
  expect(screen.getByText("No items with this status.")).toBeTruthy();
});
\`\`\`

Notice what the test does not know. It does not know that the component uses \`useState\`, that the filter is derived during render, or what the state variable is called. You could move the filter into the URL or a reducer and the test would still pass, which is the point: it protects behaviour and lets you refactor. Querying by role also checks accessibility for free; if the select lost its label, \`getByRole("combobox", { name: "Show" })\` would fail.

## Testing async work

When a request is involved, pass in a fake whose promise the test settles itself. You can then check the pending screen before anything finishes, with no timers. This test covers the failure path of \`ReserveButton\` from Module 4.

\`\`\`typescript
// file: ReserveButton.test.tsx
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ReserveButton } from "../optimistic-rollback/ReserveButton";

afterEach(cleanup);

it("rolls back a failed reservation", async () => {
  let fail!: (error: Error) => void;
  const api = { reserve: () => new Promise<number>((_resolve, reject) => { fail = reject; }) };
  const user = userEvent.setup();
  render(<ReserveButton slotId="s1" capacity={4} initialBooked={2} api={api} />);

  await user.click(screen.getByRole("button", { name: "Reserve a place" }));
  expect(screen.getByText("3 of 4 places booked")).toBeTruthy(); // still pending

  fail(new Error("full"));
  expect(await screen.findByRole("alert")).toBeTruthy();
  expect(await screen.findByText("2 of 4 places booked")).toBeTruthy();
});
\`\`\`

\`getBy\` queries look once, now. \`findBy\` queries return a promise and keep looking for a short time, so use them for anything that appears after a request settles. For a loading-to-success test, keep the \`resolve\` function instead of \`reject\`.

To run these tests, install \`vitest\`, \`jsdom\`, \`@testing-library/react\`, \`@testing-library/dom\` and \`@testing-library/user-event\`, and set \`test: { environment: "jsdom" }\` in your Vitest configuration.

## Where each kind of test fits

- **Pure logic** (reducers, machines, selectors, cache key functions, validation) gets plain unit tests with no rendering. They are fast and precise, like this course's runnable exercises.
- **Components and hooks in context** get Testing Library tests like the two above. Inject dependencies such as API functions as props or through a provider, and control async work with promises you resolve yourself, so tests are deterministic.
- **A few end-to-end tests** in a real browser cover the critical journeys, such as booking a slot.

The course's own specs follow this pattern: the main behavioural claims in these lessons, from key resets to optimistic rollback, are checked by tests that run the lesson's own code, mostly by rendering a component and interacting with it.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "What is the most likely cause, and the first thing to try?",
            scenario: "A Profiler recording of typing in the search box shows one commit per keystroke taking 90 ms. Nearly all of it is in `RepairResults`, which filters and renders 2,000 items. The search text is state in the same component that renders `RepairResults`.",
            options: [
              "Context re-renders; split the context in two",
              "Too many effects; remove the effects in the results",
              "Results render urgently; defer the query, memo them",
              "Slow network; add a cache in front of the search",
            ],
            answer: 2,
            feedback: [
              "The recording shows a single heavy component under local state; no Context is involved.",
              "Nothing in the recording points to effects; the time is spent rendering.",
              "Correct. `useDeferredValue` plus `memo` keeps typing urgent while results render in the background.",
              "The filtering is local and synchronous; there is no request to cache.",
            ],
            explain: "Measurement points to one expensive child rendering on every keystroke. Defer the value it depends on so typing stays responsive.",
          },
          {
            type: "multi",
            prompt: "Which are still good reasons to write `useMemo` or `useCallback` by hand in a project that uses React Compiler 1.0? Select all that apply.",
            options: [
              "Keeping an object stable because an effect lists it as a dependency",
              "Wrapping every inline function out of habit",
              "Caching a derived object returned from a store selector",
              "Fine-grained control where profiling shows the compiler's output is not enough",
              "Memoising a cheap string concatenation that runs on every render",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Good reason: a stable identity stops the effect re-running needlessly, and the guidance names it as an escape hatch.",
              "Not a good reason: the compiler handles routine memoisation.",
              "Good reason: snapshots must be cached for `useSyncExternalStore`.",
              "Good reason: manual memoisation remains the escape hatch for precise control.",
              "Not a good reason: a cheap calculation costs less than the memo bookkeeping, and the compiler memoises where it helps.",
            ],
            explain: "With the compiler, manual memoisation is an escape hatch for identity-sensitive code and measured hot spots, not a default.",
          },
          {
            type: "fill",
            prompt: "The component added in React 19.2 that hides its children, cleans up their effects and keeps their state is called ____.",
            accept: ["Activity", "<Activity>", "React.Activity"],
            explain: "`<Activity mode=\"hidden\">` preserves state while unmounting effects and deferring updates.",
          },
          {
            type: "debug",
            prompt: "This test breaks whenever the component is refactored, although the feature still works. Click the line that tests an implementation detail.",
            language: "javascript",
            code: `it("filters by status", async () => {
  const user = userEvent.setup();
  const spy = vi.spyOn(React, "useState");
  render(<StatusFilter items={items} />);
  await user.selectOptions(screen.getByRole("combobox", { name: "Show" }), "Fixed");
  expect(screen.getAllByRole("listitem")).toHaveLength(1);
});`,
            answerLine: 3,
            fix: "  // No spies on React internals: assert on what the user sees.",
            explain: "Spying on `useState` couples the test to how state is stored. Interacting by role and asserting on visible list items is enough.",
          },
          {
            type: "single",
            prompt: "Which section of an ADR records what becomes harder as a result of the decision?",
            options: ["Context", "Options considered", "Decision", "Consequences"],
            answer: 3,
            feedback: [
              "Context describes the situation and forces before the decision.",
              "This section compares the candidates; the effects of the chosen one belong elsewhere.",
              "The decision states the choice itself.",
              "Correct. Consequences cover what gets easier, what gets harder and when to revisit.",
            ],
            explain: "An honest Consequences section is what makes an ADR useful when someone later asks whether to change course.",
          },
          {
            type: "order",
            prompt: "Order these tests from fastest and most numerous to slowest and fewest in a typical React project.",
            items: [
              "Unit tests of reducers, selectors and cache key functions",
              "Testing Library tests of components with injected fake APIs",
              "End-to-end tests of critical journeys in a real browser",
            ],
            explain: "Pure logic tests are cheap and precise; component tests check behaviour in context; a few end-to-end tests cover the journeys that matter most.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Repair café booking board",
    brief: `A community repair café runs monthly sessions where volunteer fixers mend visitors' lamps, bikes, clothes and toasters. Coordinators currently juggle a spreadsheet and a group chat. Build the **booking board** they use on the day: repair slots by category, volunteer fixers, item intake and a status workflow for every item from the front desk to collection.

Use React 19 with TypeScript. Write a small **in-memory mock API** module (no real backend) that stores slots, fixers and items, returns copies of its data after a configurable delay, and can be told to fail a request so you can exercise error states. Every function returns a promise, and mutation functions return the server's updated record.

The point of the project is the state architecture. You will decide where each kind of state lives, implement the pieces this course built (a state machine, a query cache with invalidation and optimistic updates, URL state), measure performance, record the decision in an ADR and prove behaviour with Testing Library tests. Keep the interface accessible: labelled controls, keyboard support and announced loading, error and empty states. The result is a portfolio piece that shows how you think about state, not just how you write components.`,
    requirements: [
      "Each item follows a lifecycle (received, diagnosing, awaiting part, repairing, fixed or unrepairable, collected) implemented as a reducer over a discriminated union; invalid events leave the state unchanged and only valid actions are offered in the UI.",
      "Slots, fixers and items are read through a query cache keyed by arrays, with request deduplication, stale-while-revalidate and invalidation after every mutation.",
      "Reserving a place in a slot and advancing an item's status update the UI optimistically and roll back with an announced error when the mock API fails.",
      "The selected day, category and search text live in the URL, are parsed with safe fallbacks and survive refresh and the Back button.",
      "The intake form uses a form Action with useActionState, validates input, shows pending state with useFormStatus and keeps the typed values after a failed submission.",
      "Every data view has designed loading, error (with retry) and empty states that are announced to assistive technology.",
      "A profiling note records at least one measured interaction before and after an optimisation, with the tool used and the numbers.",
      "An ADR in the repository explains the state architecture: the kinds of state, the options considered and the consequences.",
      "Testing Library tests cover the item lifecycle, an optimistic rollback, URL filter parsing and one loading-to-success flow, querying by role and accessible name.",
    ],
    milestones: [
      {
        id: "model-and-mock-api",
        title: "Data model and mock API",
        description: "Define TypeScript types for slots, fixers and items, the item state machine and the mock API with configurable delay and failure.",
        checks: [
          "The item reducer has unit tests for every allowed transition and for at least two rejected ones",
          "The mock API can be switched to fail the next request, and returns copies rather than its internal objects",
        ],
      },
      {
        id: "server-state",
        title: "Query cache and data views",
        description: "Build or adapt the query cache, then the slot list, fixer list and item queue with loading, error and empty states. Read the cache with useQuery and its status; do not pass fetchQuery's promise to use(). Try again can invalidate the failed key.",
        checks: [
          "Two components reading the same key trigger one request (visible in the mock API's call log)",
          "After a booking, the affected counts refresh without a full reload while old data stays visible",
        ],
      },
      {
        id: "mutations",
        title: "Intake, reservations and status changes",
        description: "Add the intake form Action, optimistic reservations and optimistic status changes with rollback.",
        checks: [
          "With the API set to fail, a reservation shows the optimistic count, then returns to the confirmed count with an alert",
          "A rejected intake submission keeps every typed value and shows field-level messages",
        ],
      },
      {
        id: "url-and-performance",
        title: "URL state and performance",
        description: "Move filters into the URL, then load a realistic data set, profile the search and filter interactions and improve one.",
        checks: [
          "Refreshing the page and pressing Back restore the same day, category and search",
          "The profiling note shows a before-and-after measurement for one interaction",
        ],
      },
      {
        id: "tests-and-adr",
        title: "Tests and architecture record",
        description: "Write the Testing Library tests and the ADR, and review the app with a keyboard and a screen reader.",
        checks: [
          "The test suite passes and contains no assertions on component state or hook calls",
          "The ADR names the options considered and at least one consequence that makes something harder",
        ],
      },
    ],
    testCases: [
      {
        name: "Item lifecycle",
        steps: "Receive a toaster, assign a fixer, order a part, mark the part arrived, mark it fixed, then collect it.",
        expected: "Each step shows only the valid next actions; the item ends as collected with outcome fixed, and 'Collect' was never offered before the repair finished.",
      },
      {
        name: "Optimistic rollback",
        steps: "Set the mock API to fail, then reserve a place in a slot showing 2 of 4.",
        expected: "The count shows 3 of 4 at once, returns to 2 of 4 when the request fails, and an alert explains that the reservation was not saved.",
      },
      {
        name: "Shareable filters",
        steps: "Choose Saturday and the electrical category, type 'lamp' in search, copy the URL and open it in a new tab.",
        expected: "The new tab shows the same day, category and search results; an invalid category in the URL falls back to all categories.",
      },
      {
        name: "Empty and error states",
        steps: "Open a day with no slots; then set the API to fail and open another day; then press Try again with the API working.",
        expected: "The empty day explains that no slots exist yet; the failed day shows an alert with Try again; retrying shows the slots without reloading the page.",
      },
      {
        name: "Intake validation",
        steps: "Submit the intake form with a visitor name but no item and a three-letter fault.",
        expected: "Messages appear for the item and the fault, the visitor name is still filled in and no request reaches the mock API.",
      },
      {
        name: "Late response",
        steps: "Give the mock API a long delay and start a refresh of Saturday's slots. Reserve a place before the refresh finishes, then let the older response arrive last.",
        expected: "The older response never replaces the newer count, and once every request has settled the board matches the mock API.",
      },
    ],
    rubric: [
      {
        criterion: "State architecture",
        levels: {
          excellent: "Every kind of state has a deliberate home (server cache, URL, machine, local), with no duplicated or derived values stored, and the ADR explains each choice.",
          proficient: "Most state is well placed; one or two derived values or copies remain, and the ADR covers the main decisions.",
          developing: "Server data is copied into local or global state, or filters reset on refresh; the ADR is missing or restates the code.",
        },
      },
      {
        criterion: "Async correctness",
        levels: {
          excellent: "Requests are deduplicated, stale responses cannot overwrite newer ones, optimistic updates roll back cleanly and every failure is announced.",
          proficient: "Caching and rollback work in the main flows, with minor gaps such as one unannounced failure.",
          developing: "Duplicate requests, race conditions or optimistic changes that stay on screen after failure.",
        },
      },
      {
        criterion: "Accessible states and interaction",
        levels: {
          excellent: "All controls are labelled and keyboard operable; loading, error and empty states are designed, announced and offer a way forward.",
          proficient: "Controls are labelled and states exist, with small gaps such as an unannounced loading state.",
          developing: "Missing labels, blank screens while loading, or errors with no recovery action.",
        },
      },
      {
        criterion: "Performance evidence",
        levels: {
          excellent: "A clear before-and-after measurement with tool, conditions and numbers, and an optimisation that targets the measured cause.",
          proficient: "A measurement exists and an improvement is shown, but conditions or the cause are vague.",
          developing: "Optimisations without measurement, or memoisation applied everywhere by default.",
        },
      },
      {
        criterion: "Tests",
        levels: {
          excellent: "Unit tests for pure logic and Testing Library tests for behaviour, querying by role, with controlled async and no implementation-detail assertions.",
          proficient: "Good coverage of the required flows with a few brittle selectors or timing-dependent waits.",
          developing: "Few tests, or tests that assert on state, hook calls or snapshots instead of behaviour.",
        },
      },
    ],
    estimatedMinutes: 960,
    stretch: [
      "Replace your query cache with TanStack Query and note in the ADR what changed in code size and behaviour.",
      "Add a live feed of bookings from a simulated channel using an external store with selector subscriptions.",
      "Keep each tab's draft notes with Activity and confirm with the Profiler that hidden tabs do no work.",
      "Model the whole session day (setup, open, closing, closed) as a second state machine that gates which actions are available.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        prompt: "Why does the half-written comment disappear, and what is the fix?",
        scenario: "A fixer is typing a comment about item A. The queue refreshes every 30 seconds, and each refresh gives item A a new `updatedAt` value. The page renders `<CommentBox key={item.updatedAt} itemId={item.id} />`. After a refresh the box is empty, although the fixer never left item A.",
        options: [
          "The key changes with each refresh; use `key={item.id}`",
          "The refresh creates a new item object; wrap the box in `memo`",
          "Re-rendering the parent clears child state; refresh less often",
          "The box's effects run again; save the text in their cleanup",
        ],
        answer: 0,
        feedback: [
          "Correct. A new key is a new identity, so React unmounts the box and its text. The id stays the same for as long as the item does.",
          "`memo` can skip a render, but it cannot keep a component whose key has changed.",
          "A parent's re-render keeps its children's state. Here the key is what makes React replace the box.",
          "The effects run again because the box was replaced. Saving the text would work around that, not prevent it.",
        ],
        explain: "A key states identity. Choose a value that changes when the subject changes, and at no other time.",
      },
      {
        type: "single",
        prompt: "A component stores `selectedSlot` (a copy of a slot object) and `visibleSlots` (synced in an effect). What is the minimal state instead?",
        options: [
          "The slots, filter and selected slot object",
          "The selected id and the filter; derive the rest",
          "The visible slots only; drop the filter",
          "A Context holding the full board",
        ],
        answer: 1,
        feedback: [
          "Keeping the object copy allows it to go stale when the slot changes.",
          "Correct. The selected slot and the visible list are both calculations from data you already have.",
          "Without the filter you cannot recompute the list when slots change.",
          "Context changes who can read the state, not whether it is duplicated.",
        ],
        explain: "Store inputs once and calculate everything else during render.",
      },
      {
        type: "multi",
        prompt: "Which properties does a reducer written as a state machine over a discriminated union give you? Select all that apply.",
        options: [
          "Data that only exists in some states can only be read after checking the status",
          "Events that are invalid in the current state can return the same object",
          "The reducer may call the API directly during a transition",
          "Adding a status without handling it can be caught by the type checker",
          "The type checker proves that every status can be reached from the initial one",
        ],
        answers: [0, 1, 3],
        feedback: [
          "True. TypeScript narrows the state type inside each status branch.",
          "True. Returning the same object signals \"no change\" and lets React skip the update.",
          "False. Reducers must be pure; side effects belong in handlers or effects.",
          "True. With an exhaustive switch and a declared return type, a missing case is a compile error.",
          "False. Types describe which states exist, not which transitions lead to them. Reachability needs tests or a state chart.",
        ],
        explain: "Discriminated unions make impossible states unrepresentable, and pure reducers keep transitions predictable and testable.",
      },
      {
        type: "code",
        prompt: "Complete the reducer case so a booking is added without mutating the slot.",
        language: "javascript",
        code: `// action: { type: "book", booking: { visitor, item } }
function slotReducer(slot, action) {
  switch (action.type) {
    case "book":
      return { ...slot, bookings: ____ };
    default:
      return slot;
  }
}`,
        accept: [
          "[...slot.bookings, action.booking]",
          "[...slot.bookings,action.booking]",
          "slot.bookings.concat(action.booking)",
          "slot.bookings.concat([action.booking])",
        ],
        explain: "Create a new array containing the old bookings plus the new one. `push` would mutate the old array that other snapshots still reference.",
      },
      {
        type: "single",
        prompt: "Hundreds of cards read a single Context that holds both the booking counts and the theme. Booking anything re-renders every card. Which change helps most?",
        options: [
          "Wrap each card in `memo`",
          "Read the Context with `use` instead of `useContext`",
          "Move counts to a store with per-card selectors",
          "Move the provider lower in the tree",
        ],
        answer: 2,
        feedback: [
          "Context readers re-render on value changes even inside `memo`.",
          "Both read the same value with the same re-render behaviour.",
          "Correct. Each card subscribes to its own count and re-renders only when it changes; the theme can stay in a small Context.",
          "Every card still reads the provider's changing value.",
        ],
        explain: "Context has no selectors. Frequently changing data read in slices belongs in a store with selector subscriptions.",
      },
      {
        type: "order",
        prompt: "In development, `<StrictMode>` mounts a component with one effect, then a dependency changes. Order the calls.",
        items: [
          "Render the component",
          "Run the effect's setup",
          "Run the effect's cleanup (StrictMode check)",
          "Run the effect's setup again",
          "On the dependency change, run the cleanup for the old value",
          "Run the setup for the new value",
        ],
        explain: "StrictMode adds one extra setup and cleanup cycle on mount in development. Dependency changes always run the old cleanup before the new setup.",
      },
      {
        type: "scenario",
        prompt: "Which fix does React recommend on version 19.2 and later?",
        scenario: "An effect subscribes to `\"bookings-\" + day` and its message handler reads `soundEnabled`. With `soundEnabled` in the dependencies, toggling sound reconnects and drops messages. Without it, the handler uses an outdated setting.",
        options: [
          "Keep `soundEnabled` out of the dependencies and disable the lint rule",
          "Read `soundEnabled` from an Effect Event called by the handler",
          "Store `soundEnabled` in a ref updated in a second effect",
          "Reconnect on every render so the handler is always fresh",
        ],
        answer: 1,
        feedback: [
          "Silencing the linter leaves the stale-value bug in place.",
          "Correct. `useEffectEvent` reads the latest value without making it a reason to reconnect.",
          "This is the older workaround; it works but is manual and easy to get wrong. React 19.2 provides `useEffectEvent` for this.",
          "Reconnecting constantly is the problem being solved, made worse.",
        ],
        explain: "Values that affect how an event is handled, but not what you are connected to, belong in an Effect Event.",
      },
      {
        type: "debug",
        prompt: "This component sits inside a Suspense boundary and uses the query cache from Module 4. Its loading message never goes away, and the network panel keeps filling with requests. Click the faulty line.",
        language: "javascript",
        code: `function SlotTotal({ client, day, fetchCount }) {
  const count = use(client.fetchQuery(["slots", day], fetchCount));
  if (count === 0) return <p>Fully booked</p>;
  return <p>{count} free places</p>;
}`,
        answerLine: 2,
        fix: "  const count = use(countPromise); // a prop: the parent keeps this promise in state",
        explain: "`fetchQuery` shares a promise only while its request is in flight. When the request settles, React renders the component again, and the call starts a new request with a new promise. Read a promise that something outside the component keeps, or read the query cache with `useQuery`.",
      },
      {
        type: "single",
        prompt: "After a booking succeeds, which step makes every screen showing slot counts update without a full reload?",
        options: [
          "Clear the whole cache and reload the page",
          "Invalidate the keys under the slots prefix",
          "Ask each component to call its own fetcher",
          "Store the new count in a Context",
        ],
        answer: 1,
        feedback: [
          "That works but throws away all cached data and the user's place on the page.",
          "Correct. Invalidation marks matching entries stale and refetches those on screen.",
          "Components should not need to know about each other's mutations; the cache coordinates it.",
          "A Context copy would drift from the cache, creating two sources of truth.",
        ],
        explain: "Mutations invalidate the cache keys they affect; observers refetch and update automatically.",
      },
      {
        type: "multi",
        prompt: "Which statements about `useOptimistic` in an Action are true? Select all that apply.",
        options: [
          "The optimistic value appears immediately while the Action is pending",
          "If the request fails and real state is unchanged, the display returns to the real state",
          "The optimistic value is permanently stored in component state",
          "State updates after an `await` should be wrapped in `startTransition`",
          "Calling the optimistic setter outside an Action or transition works the same way",
        ],
        answers: [0, 1, 3],
        feedback: [
          "True. That is the purpose of the optimistic setter.",
          "True. The optimistic layer ends with the Action, which is why rollback is automatic.",
          "False. It is temporary; only the real state persists.",
          "True. Updates after `await` are not automatically part of the transition.",
          "False. Outside an Action or transition there is no pending period to show it in, and React warns about the update.",
        ],
        explain: "useOptimistic layers a temporary guess on real state for the duration of an Action.",
      },
      {
        type: "single",
        prompt: "Typing in a search box lags because a large results list renders on every keystroke. The query arrives as a prop. Which change keeps typing responsive?",
        options: [
          "Debounce the input by 500 ms",
          "Defer the query; memoise the list",
          "Wrap the input's onChange in `useCallback`",
          "Move the results into an Activity",
        ],
        answer: 1,
        feedback: [
          "Debouncing adds a fixed delay on every device and still blocks when the render finally runs.",
          "Correct. The urgent render reuses old props and skips the memoised list; the new results render in the background.",
          "A stable handler does not reduce the cost of rendering the list.",
          "Activity hides UI; the visible results would render just as slowly.",
        ],
        explain: "Use `useDeferredValue` for values you receive, paired with `memo` on the expensive child.",
      },
      {
        type: "short",
        prompt: "Your team has just enabled React Compiler 1.0 on an existing app. A colleague opens a pull request that deletes every `useMemo`, `useCallback` and `memo` in the codebase. What do you say in the review, and why?",
        modelAnswer: "I would ask to split this up. The React team's guidance is to leave existing manual memoisation in place, or remove it only with careful testing, because removing it can change what the compiler produces. Some of those calls do more than save render time: they stop effects re-running needlessly, and a memoised selector must return a cached snapshot or `useSyncExternalStore` loops. I would check in DevTools that the components are actually compiled (the Memo badge), keep the identity-sensitive cases, remove the rest gradually with tests and before-and-after profiling, and pin the compiler version if coverage is weak.",
        keyPoints: [
          "Official guidance: keep existing memoisation or remove it carefully with testing",
          "Some memoisation keeps identity stable (effect dependencies) or is required (cached snapshots)",
          "Verify compilation, for example with the DevTools Memo badge",
          "Remove gradually with tests and profiling; consider pinning the compiler version",
        ],
      },
      {
        type: "fill",
        prompt: "A short document in the repository that records one significant decision, its context, the options and its consequences is called an architecture decision ____.",
        accept: ["record", "records", "record (ADR)"],
        explain: "An ADR captures why a decision was made so that future readers can judge whether it still holds.",
      },
    ],
  },
};

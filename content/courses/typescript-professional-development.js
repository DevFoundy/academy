export default {
  id: "typescript-professional-development",
  version: 1,
  status: "published",
  title: "TypeScript for Professional Development",
  subtitle: "Model domains, type boundaries and ship strict TypeScript in a team",
  summary: "Learn TypeScript the way professional teams use it: strict settings, domain models built from unions and branded types, generics with restraint, validated boundaries, typed errors, migration from JavaScript and type tests in CI.",
  description: `TypeScript adds a static type checker to JavaScript. The checker runs before your code does, then the types are erased and plain JavaScript runs. That one fact explains most of what surprises people: why a value typed as \`Member\` can still be \`null\` at runtime, why JSON from an API needs checking even in a fully typed codebase, and why some TypeScript syntax cannot run directly in Node.js.

This course is for developers who already write modern JavaScript and want to use TypeScript to make real code safer, not just to add annotations. You will set up a strict toolchain for TypeScript 6.0 and the native TypeScript 7.0 compiler, model domains with discriminated unions and branded types, write generics that infer well, use type-level features without making code unreadable, and handle the places where types meet reality: network responses, the DOM, errors and old JavaScript.

Every TypeScript example in the lessons is a real file that has been type-checked with TypeScript 7.0.2 under \`strict\` and \`noUncheckedIndexedAccess\`. When a lesson says "this is an error", the error has been verified. You practise both halves of each idea. The exercises you run here are in JavaScript, because the app runs JavaScript: type guards, validators, exhaustive reducers and a \`Result\` helper. In seven more exercises you write the types themselves: annotations, unions, derived types, generics, mapped types, overloads and type tests. You check those with the TypeScript compiler, in the online Playground or your own project, and then compare your code with a model.

The capstone is a migration: you take a small JavaScript module for a community tool-lending library and turn it into strict TypeScript with a typed domain model, a validated API client, typed errors, declaration output and type tests.`,
  school: "programming",
  level: "intermediate",
  audience: "Developers who write modern JavaScript and want to use TypeScript confidently in professional, team-maintained codebases.",
  updated: "2026-12",
  tags: [
    "typescript",
    "type safety",
    "tsconfig",
    "generics",
    "discriminated unions",
    "type narrowing",
    "runtime validation",
    "migration",
    "declaration files",
    "type testing",
  ],
  skills: [
    "Configure a strict TypeScript toolchain for TypeScript 6.0 and 7.0",
    "Model domains with discriminated unions, literal types and branded types",
    "Write generic functions and types that infer well",
    "Validate untrusted data at system boundaries and narrow unknown values",
    "Type asynchronous code, errors, DOM access and fetch responses",
    "Migrate JavaScript to TypeScript incrementally and publish typed packages",
    "Test types and enforce type checking in CI",
  ],
  objectives: [
    "Explain what TypeScript checks at compile time and what it cannot guarantee at runtime",
    "Choose tsconfig settings for a strict, modern project and explain the TypeScript 6.0 and 7.0 changes",
    "Design domain types that make invalid states unrepresentable and check exhaustiveness",
    "Write generics, utility types and mapped types that stay readable for a team",
    "Validate external data with type guards, parsers and branded types instead of type assertions",
    "Plan and carry out an incremental migration from JavaScript with declaration output and type tests",
  ],
  prerequisites: {
    courses: ["javascript-fundamentals"],
    knowledge: [
      "Comfortable with modern JavaScript: modules, arrow functions, destructuring and promises",
      "A code editor and Node.js installed",
    ],
  },
  resources: [
    {
      title: "The TypeScript Handbook",
      url: "https://www.typescriptlang.org/docs/handbook/intro.html",
      note: "The official guide to the language",
    },
    {
      title: "TSConfig Reference",
      url: "https://www.typescriptlang.org/tsconfig/",
      note: "Every compiler option, with defaults",
    },
    {
      title: "Announcing TypeScript 7.0",
      url: "https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/",
      note: "The native (Go) compiler release, its flags and compatibility notes",
    },
    {
      title: "Announcing TypeScript 6.0",
      url: "https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/",
      note: "The bridge release: new defaults and deprecations",
    },
    {
      title: "Modules reference",
      url: "https://www.typescriptlang.org/docs/handbook/modules/reference.html",
      note: "How TypeScript resolves imports, package exports and declaration files",
    },
    {
      title: "Node.js: Modules: TypeScript",
      url: "https://nodejs.org/api/typescript.html",
      note: "Running TypeScript in Node.js with type stripping",
    },
  ],
  glossary: [
    {
      term: "Type checker",
      definition: "The part of the TypeScript compiler that analyses code and reports type errors without running it.",
    },
    {
      term: "Type erasure",
      definition: "Removing type annotations when TypeScript becomes JavaScript, so types have no effect at runtime.",
    },
    {
      term: "Structural typing",
      definition: "Type compatibility decided by the shape of a value (its properties and their types), not by its declared name.",
    },
    {
      term: "Inference",
      definition: "TypeScript working out a type from code, such as a variable's initial value or a function's return statements.",
    },
    {
      term: "Narrowing",
      definition: "Refining a broad type to a more specific one inside a branch, based on a check such as typeof or a discriminant.",
    },
    {
      term: "unknown",
      definition: "The type-safe top type: any value can be assigned to it, but you must narrow it before using it.",
    },
    {
      term: "Discriminated union",
      definition: "A union of object types that share a literal-typed property (the discriminant) used to tell them apart.",
    },
    {
      term: "never",
      definition: "The type with no values, used for impossible states and exhaustiveness checks.",
    },
    {
      term: "Literal type",
      definition: "A type that allows exactly one value, such as \"active\" or 42.",
    },
    {
      term: "Branded type",
      definition: "A primitive type intersected with a unique marker so that values must come through a validating constructor.",
    },
    {
      term: "Generic",
      definition: "A function or type with type parameters, so the same code works for many types while keeping them linked.",
    },
    {
      term: "Constraint",
      definition: "An extends clause that limits what a type parameter may be.",
    },
    {
      term: "Mapped type",
      definition: "A type that builds a new object type by iterating over the keys of another type.",
    },
    {
      term: "Conditional type",
      definition: "A type of the form A extends B ? X : Y, chosen by whether A is assignable to B.",
    },
    {
      term: "Type predicate",
      definition: "A return type of the form value is T, telling the checker what a true result proves.",
    },
    {
      term: "Assertion function",
      definition: "A function whose return type is asserts value is T; if it returns at all, the claim holds.",
    },
    {
      term: "Declaration file",
      definition: "A .d.ts file that describes the types of JavaScript code without containing its implementation.",
    },
    {
      term: "Type stripping",
      definition: "Running TypeScript by deleting type syntax and executing what remains, without type checking.",
    },
  ],
  modules: [
    {
      id: "foundations",
      title: "Foundations for professionals",
      summary: "What TypeScript checks and what it cannot, a strict modern toolchain, where to annotate, and how to narrow unknown values safely.",
      lessons: [
        {
          id: "what-typescript-is",
          title: "What TypeScript is, and what it is not",
          objectives: [
            "Explain type erasure and its consequences for runtime data",
            "Predict compatibility using structural typing and excess property checks",
            "Separate compile-time guarantees from runtime behaviour",
          ],
          keyTerms: [
            {
              term: "Static type checker",
              definition: "A program that analyses code for type errors without running it.",
            },
            {
              term: "Type erasure",
              definition: "The removal of all type syntax when TypeScript becomes JavaScript.",
            },
            {
              term: "Structural typing",
              definition: "Deciding compatibility by the properties a value has, not the name of its type.",
            },
            {
              term: "Excess property check",
              definition: "An error for unknown properties written directly in an object literal assigned to a known type.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Compile time or run time?",
            prompt: "Sort each problem by when a strict TypeScript project would catch it, assuming the code has no type assertions unless one is mentioned.",
            categories: ["Caught by the type checker", "Only visible at run time"],
            items: [
              {
                text: "Passing a string to a parameter typed as number",
                category: "Caught by the type checker",
              },
              {
                text: "An API returning maxLoans: null for a field typed as number",
                category: "Only visible at run time",
              },
              {
                text: "A misspelt property in an object literal passed to a typed function",
                category: "Caught by the type checker",
              },
              {
                text: "Using `value as Member` on an object that has no name property",
                category: "Only visible at run time",
              },
              {
                text: "Calling a method that does not exist on a typed variable",
                category: "Caught by the type checker",
              },
              {
                text: "localStorage holding data saved by an older version of the app",
                category: "Only visible at run time",
              },
            ],
            explain: "The checker sees your source code and the types you declared. It cannot see data that arrives while the program runs, and a type assertion tells it to stop checking. Those cases need runtime validation.",
          },
          check: [
            {
              type: "single",
              prompt: "A file contains only `export interface Tool { id: string; name: string }`. What does its compiled JavaScript export?",
              options: [
                "Nothing: interfaces are erased during compilation",
                "A Tool object listing the property names",
                "A Tool class that can be used with instanceof",
                "A validation function generated for Tool",
              ],
              answer: 0,
              feedback: [
                "Correct. Interfaces and type aliases have no runtime representation, so the module is empty.",
                "TypeScript does not generate runtime metadata for interfaces, so there is nothing to list.",
                "Only a class declaration produces a constructor. An interface describes a shape and disappears.",
                "TypeScript never generates validators. Runtime checks are code you write or a library you add.",
              ],
              explain: "Type erasure removes every interface and type alias. Only enums, namespaces with code and parameter properties emit JavaScript.",
            },
            {
              type: "scenario",
              scenario: "`function lend(item: { id: string; dueDays: number })` is called twice: once with `lend(hammer)`, where `const hammer = { id: \"t-4\", dueDays: 2, weightKg: 1 }`, and once with `lend({ id: \"t-5\", dueDays: 2, weightKg: 1 })`.",
              prompt: "Which calls compile?",
              options: [
                "Both calls compile",
                "Only `lend(hammer)` compiles",
                "Only the literal call compiles",
                "Neither call compiles",
              ],
              answer: 1,
              feedback: [
                "The second call passes a fresh object literal with an unknown property, which triggers an excess property check.",
                "Correct. A variable with extra properties is structurally compatible; a fresh literal with an extra property is flagged as a likely typo.",
                "It is the other way round: the excess property check applies only to fresh object literals.",
                "The variable passes: structural typing allows extra properties on values that are not fresh literals.",
              ],
              explain: "Structural typing accepts extra properties. The excess property check is a narrower rule for object literals written directly where a known type is expected.",
            },
          ],
          takeaways: [
            "The checker analyses code before it runs; afterwards every type is erased.",
            "Compatibility is structural: a value fits a type if it has the required properties.",
            "Data from outside the program needs runtime checks, whatever its declared type.",
          ],
          resources: [
            {
              title: "TypeScript for the New Programmer and JS Programmers (Handbook)",
              url: "https://www.typescriptlang.org/docs/handbook/intro.html",
              note: "Official overview of what TypeScript adds",
            },
            {
              title: "Type Compatibility",
              url: "https://www.typescriptlang.org/docs/handbook/type-compatibility.html",
              note: "How structural typing decides assignability",
            },
          ],
          body: `TypeScript is JavaScript plus a **static type checker**: a program that reads your code, works out what kind of value each expression can hold, and reports mistakes before anything runs. When the checker is happy, the compiler removes every type annotation and hands you ordinary JavaScript. Nothing from the types survives into the running program.

That last sentence is the most useful thing to understand about TypeScript, and the most often forgotten.

## Types are erased

Here are two files from a community tool-lending library. The first contains only types:

\`\`\`typescript
// file: member.ts
export type MemberStatus = "active" | "suspended";

export interface Member {
  id: string;
  name: string;
  status: MemberStatus;
  maxLoans: number;
}
\`\`\`

The second uses them:

\`\`\`typescript
// file: describe.ts
import type { Member } from "./member";

export function describeMember(member: Member): string {
  return \`\${member.name} (\${member.status}), up to \${member.maxLoans} loans\`;
}

// @ts-expect-error maxLoans must be a number, not a string
describeMember({ id: "m1", name: "Ada", status: "active", maxLoans: "3" });
\`\`\`

The checker rejects the call, because \`"3"\` is not a \`number\`. Now look at what the compiler produces for \`member.ts\`: an empty module. An interface or a type alias has no runtime form at all. You cannot loop over the properties of \`Member\`, check \`value instanceof Member\`, or ask at runtime whether a string is a \`MemberStatus\`. (This course's test suite imports the compiled \`member.ts\` and confirms that it exports nothing.)

:::warning Misconception: "TypeScript checks my data"
TypeScript checks your *code*. If \`describeMember\` receives an object parsed from a network response, the compiler took your word that it was a \`Member\`. If the server sends \`maxLoans: null\`, the function runs and prints \`up to null loans\`. Data that crosses into your program from outside (HTTP, \`localStorage\`, files, user input) must be checked by code that runs. Lessons 4, 8 and 19 show how.
:::

There are a few exceptions where TypeScript syntax does emit JavaScript: \`enum\`, \`namespace\` blocks containing code, and constructor parameter properties. Lesson 2 explains why modern projects tend to avoid them.

## Structural typing

Many typed languages are **nominal**: a value is a \`Member\` only if it was declared as one. TypeScript is **structural**: a value is compatible with a type if it has the right shape. Names do not matter.

\`\`\`typescript
// file: structural.ts
interface Loanable {
  id: string;
  dueDays: number;
}

interface PowerTool {
  id: string;
  dueDays: number;
  watts: number;
}

function loanPeriod(item: Loanable): number {
  return item.dueDays;
}

const drill: PowerTool = { id: "t-17", dueDays: 7, watts: 650 };
loanPeriod(drill); // fine: PowerTool has id and dueDays

const ladder = { id: "t-22", dueDays: 3, heightMetres: 2.4 };
loanPeriod(ladder); // fine: extra properties on a variable are allowed

// @ts-expect-error object literals passed directly are checked for unknown properties
loanPeriod({ id: "t-30", dueDays: 5, colour: "red" });

export { loanPeriod };
\`\`\`

\`PowerTool\` never mentions \`Loanable\`, yet a \`PowerTool\` is accepted. That is structural typing, and it matches how JavaScript code is really written: functions care about what an object can do, not about who made it.

The last call shows the one place where extra properties are an error: an **excess property check** on a fresh object literal. TypeScript assumes that a property you typed straight into a literal, which the target type does not know about, is probably a typo. Once the object is stored in a variable, the check no longer applies.

Structural typing has a cost. Two types with the same shape are interchangeable, so a \`MemberId\` string and a \`ToolId\` string are both just \`string\`. Lesson 8 shows how branded types restore the distinction where it matters.

## Compile time and run time

It helps to picture two separate phases:

| Phase | What happens | What can fail |
|---|---|---|
| Compile time | The checker analyses source files; the compiler or a bundler strips types | Type errors, which you fix before shipping |
| Run time | The JavaScript engine runs the stripped code | Anything the checker could not see: bad data, wrong assumptions, assertions that lied |

The checker only knows what you tell it. A type assertion such as \`value as Member\` is you telling it to trust you. An \`any\` turns checking off for that value. The rest of this course is largely about keeping the compile-time picture honest, so the run-time surprises happen at a few well-guarded boundaries instead of everywhere.

## What TypeScript is not

TypeScript is not a different runtime, and it does not make JavaScript faster. It does not add runtime validation, and it does not change how \`this\`, equality or promises behave. It is a tool for describing the JavaScript you already write precisely enough that a machine can check it, and your editor can autocomplete it, rename it and navigate it safely.

## Summary

The checker reasons about code before it runs; then the types disappear. Compatibility is decided by shape, not by name. Every guarantee TypeScript gives you depends on the types matching reality at the edges of your program.`,
        },
        {
          id: "toolchain-and-tsconfig",
          title: "Toolchain and tsconfig for TypeScript 6.0 and 7.0",
          objectives: [
            "Configure a strict tsconfig for a modern project",
            "Describe the TypeScript 6.0 default changes and the TypeScript 7.0 native compiler",
            "Choose erasable syntax so type-stripping runtimes can run your code",
          ],
          keyTerms: [
            {
              term: "tsconfig.json",
              definition: "The project file that lists source files and compiler options.",
            },
            {
              term: "noUncheckedIndexedAccess",
              definition: "An option that adds undefined to the type of index reads on arrays and records.",
            },
            {
              term: "erasableSyntaxOnly",
              definition: "An option (TypeScript 5.8+) that rejects TypeScript syntax which would need code generation.",
            },
            {
              term: "Type stripping",
              definition: "Running TypeScript by deleting the type syntax, with no type checking.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match each option to its effect",
            prompt: "Match each tsconfig option to what it changes.",
            pairs: [
              ["strictNullChecks (part of strict)", "null and undefined no longer fit every type"],
              ["noUncheckedIndexedAccess", "Reading arr[i] or record[key] includes undefined in the type"],
              ["verbatimModuleSyntax", "Type-only imports must be written with import type"],
              ["erasableSyntaxOnly", "enum, parameter properties and runtime namespaces become errors"],
              ["noEmit", "tsc type-checks but writes no output files"],
            ],
            explain: "These options are the core of a strict, modern setup. strict catches unsafe nulls and implicit any, noUncheckedIndexedAccess catches missing keys, and the last three keep the checker compatible with tools that strip types.",
          },
          check: [
            {
              type: "single",
              prompt: "A team moves a project to TypeScript 6.0 and suddenly loses the types of globals from `@types/node`. What is the most likely reason?",
              options: [
                "6.0 removed support for the @types packages",
                "The types option now defaults to an empty list",
                "6.0 turned on strict, which hides Node globals",
                "Node globals now require the Go-based compiler",
              ],
              answer: 1,
              feedback: [
                "@types packages still work; they are just no longer included automatically.",
                "Correct. In 6.0, `types` defaults to `[]`. List the packages you need, for example `\"types\": [\"node\"]`.",
                "strict changes how code is checked, not which declaration packages are loaded.",
                "The 7.0 compiler reads @types packages in the same way; this change arrived in 6.0's defaults.",
              ],
              explain: "TypeScript 6.0 changed the default of `types` from every installed @types package to an empty list.",
            },
            {
              type: "single",
              prompt: "Your team runs `.ts` files directly with Node.js type stripping. Which declaration would fail at runtime?",
              options: [
                "`import type { Tool } from \"./tool.ts\"`",
                "`type Status = \"active\" | \"returned\"`",
                "`enum Status { Active, Returned }`",
                "`const status = \"active\" as const`",
              ],
              answer: 2,
              feedback: [
                "Type-only imports are erasable; Node.js removes them.",
                "Type aliases are pure type syntax and are deleted.",
                "Correct. An enum compiles to a runtime object, so stripping cannot handle it. erasableSyntaxOnly reports it at compile time.",
                "`as const` is a type assertion and is erased, leaving the string.",
              ],
              explain: "Type stripping can only delete syntax. Enums, runtime namespaces and parameter properties need code generation and are unsupported.",
            },
          ],
          takeaways: [
            "Use tsc --noEmit as the checker and let a bundler or runtime strip types.",
            "Start with strict plus noUncheckedIndexedAccess.",
            "TypeScript 6.0 changed defaults and deprecated old options; 7.0 makes those deprecations errors and is much faster.",
            "Prefer erasable syntax, such as as-const objects over enums.",
          ],
          resources: [
            {
              title: "TSConfig Reference",
              url: "https://www.typescriptlang.org/tsconfig/",
              note: "All options with their defaults",
            },
            {
              title: "TypeScript 5.8 release notes (erasableSyntaxOnly)",
              url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-8.html",
              note: "Why the option exists",
            },
            {
              title: "Node.js: Modules: TypeScript",
              url: "https://nodejs.org/api/typescript.html",
              note: "What type stripping supports",
            },
          ],
          body: `A TypeScript project has three moving parts: the compiler (\`tsc\`), a configuration file (\`tsconfig.json\`), and whatever actually runs or bundles your code. Getting these right once saves a team from arguing about them for years.

## The compiler and what changed in 6.0 and 7.0

\`tsc\` does two jobs. It **type-checks** your files, and it can **emit** JavaScript and declaration files. In many modern setups it only does the first: a bundler or runtime strips the types, and \`tsc --noEmit\` runs in the editor and in CI as the type checker.

:::note Version note
TypeScript 6.0 (March 2026) was the last compiler written in JavaScript and a bridge to 7.0. It changed several defaults: \`strict\` is now \`true\`, \`module\` defaults to \`esnext\`, \`target\` defaults to the latest ECMAScript version, and \`types\` defaults to \`[]\`, so \`@types/*\` packages are no longer included automatically. It also deprecated old options such as \`target: es5\`, \`moduleResolution: node\` (\`node10\`) and \`baseUrl\` as a lookup root. Source: [Announcing TypeScript 6.0](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/).
:::

:::note Version note
TypeScript 7.0 (July 2026) is a native port of the compiler to Go. The announcement reports full builds around 10 times faster. You still install the \`typescript\` package and run \`tsc\`. It is designed to type-check like 6.0, but everything deprecated in 6.0 is a hard error, and 7.0 ships without the compiler API that tools such as linters use. Those tools can run against the \`@typescript/typescript6\` package in the meantime. TypeScript 7.1 (December 2026) added a new, different API for tools to move to. Sources: [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) and [Announcing TypeScript 7.1](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/).
:::

If you maintain an older project, the practical upgrade route is: get it compiling cleanly on 6.0 without \`ignoreDeprecations\`, then move to 7.0.

## A strict, modern tsconfig

Here is a sensible starting point for an application whose code is bundled or run by a tool that strips types:

\`\`\`json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "esnext",
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "noEmit": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
\`\`\`

\`strict\` is a family of checks. The two that matter most are \`strictNullChecks\` (without it, \`null\` and \`undefined\` silently fit every type) and \`noImplicitAny\` (without it, an unannotated parameter quietly becomes \`any\`). Turning \`strict\` off to make errors go away hides real bugs; Lesson 20 shows how to adopt it gradually instead.

\`noUncheckedIndexedAccess\` is not part of \`strict\`, but it catches one of the most common runtime crashes: reading an array element or a dictionary key that is not there.

\`\`\`typescript
// file: indexed.ts
const dueDays: Record<string, number> = { drill: 7, ladder: 3 };
const queue: string[] = ["m-104", "m-221"];

const days = dueDays["sander"]; // number | undefined
const next = queue[0]; // string | undefined

// @ts-expect-error days might be undefined, so it cannot be used as a number yet
const doubled: number = days * 2;

export function nextMemberLabel(): string {
  return next === undefined ? "nobody waiting" : \`next: \${next}\`;
}
\`\`\`

Without the flag, both reads are typed as plain \`number\` and \`string\`, and the bug surfaces only when \`sander\` is missing at runtime.

\`exactOptionalPropertyTypes\` makes \`status?: string\` mean "may be absent" rather than "may be absent or explicitly \`undefined\`". \`verbatimModuleSyntax\` requires \`import type\` for type-only imports, so a tool that compiles one file at a time knows which imports to delete.

## Erasable syntax and running TypeScript in Node.js

Some tools run TypeScript by **type stripping**: they delete the type syntax and run what is left, without checking anything. Node.js now does this natively.

:::note Version note
Node.js type stripping is enabled by default from v23.6.0 and v22.18.0 and is marked stable from v25.2.0 and v24.12.0. It does not read \`tsconfig.json\`, does not type-check, requires explicit \`.ts\` extensions in imports, and rejects syntax that needs code generation: \`enum\`, namespaces with runtime code, parameter properties and \`import x = require()\` aliases. Source: [Node.js TypeScript docs](https://nodejs.org/api/typescript.html).
:::

TypeScript 5.8 added \`erasableSyntaxOnly\`, which reports an error for exactly that syntax, so your checker and your runtime agree on what can be stripped.

Imports need the same care. Node.js needs the real file name, as in \`import { x } from "./x.ts"\`. The checker allows that ending only with \`allowImportingTsExtensions\` (when \`tsc\` emits no JavaScript, as in the config above) or \`rewriteRelativeImportExtensions\` (when it does; see Lesson 21). Most examples in this course leave the extension out. That works with a bundler, but Node.js cannot find the file.

Back to syntax: the most common casualty is \`enum\`. An enum is not erased; it compiles to a real object:

\`\`\`typescript
// file: loan-state-enum.ts
export enum LoanState {
  Active,
  Overdue,
  Returned,
}
// At runtime LoanState is an object: LoanState.Overdue === 1
// and the reverse mapping LoanState[1] === "Overdue".
\`\`\`

The erasable alternative is a plain object marked \`as const\`, plus a type derived from it (Lesson 7 explains both pieces):

\`\`\`typescript
// file: loan-state.ts
export const LoanState = {
  Active: "active",
  Overdue: "overdue",
  Returned: "returned",
} as const;

export type LoanState = (typeof LoanState)[keyof typeof LoanState];
// "active" | "overdue" | "returned"

export function isClosed(state: LoanState): boolean {
  return state === LoanState.Returned;
}
\`\`\`

This version is ordinary JavaScript once the types are stripped, its values are readable strings in logs and JSON, and the type is a union you can check exhaustively.

## Summary

Run \`tsc --noEmit\` as your checker, start strict, add \`noUncheckedIndexedAccess\`, and prefer erasable syntax so any type-stripping tool can run your code. Know which compiler version your team is on: 6.0 and 7.0 changed defaults and removed old options.`,
        },
        {
          id: "inference-and-annotations",
          title: "Inference and annotations at boundaries",
          objectives: [
            "Predict the types TypeScript infers for variables, literals and callbacks",
            "Decide where an explicit annotation adds safety",
            "Distinguish annotations from type assertions",
          ],
          keyTerms: [
            {
              term: "Inference",
              definition: "The checker working out a type from code without an annotation.",
            },
            {
              term: "Contextual typing",
              definition: "Inferring a callback parameter's type from where the callback is used.",
            },
            {
              term: "Widening",
              definition: "Inferring a general type such as string instead of a literal type for mutable values.",
            },
            {
              term: "Type assertion",
              definition: "The ‘as’ syntax that overrides the checker's view of a value without checking it.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Annotate the boundary",
            prompt: `Write the annotations for a small reminders module, and predict what inference does with the rest.

This app runs only JavaScript, so the TypeScript compiler checks this exercise. Paste the code into the [TypeScript Playground](https://www.typescriptlang.org/play/), or into a \`.ts\` file in a strict project where you run \`npx tsc --noEmit\`. You are done when no errors are left and nothing below the \`Checks\` line has changed. \`Equal\` and \`Expect\` are ready-made helpers that fail to compile when a type is not exactly right; Lesson 22 explains them.

\`\`\`typescript
export interface Reminder {
  memberId: string;
  message: string;
  urgent: boolean;
}

// 1. Annotate the parameters (a string[] and a number) and the return type.
//    Your return type will then reveal a mistake in the body. Fix it.
export function buildReminders(memberIds, daysLeft) {
  return memberIds.map((memberId) => ({
    memberId,
    message: "Due in " + daysLeft + " days",
    urgant: daysLeft <= 1,
  }));
}

// 2. Annotate this empty list so that it holds reminders.
export const queue = [];

// 3. Replace each unknown with the type you think the checker infers.
let category = "power";
const tool = "drill";
type CategoryType = unknown;
type ToolType = unknown;

// Checks: do not change anything below this line.
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;
export type Checks = [
  Expect<Equal<typeof buildReminders, (memberIds: string[], daysLeft: number) => Reminder[]>>,
  Expect<Equal<typeof queue, Reminder[]>>,
  Expect<Equal<typeof category, CategoryType>>,
  Expect<Equal<typeof tool, ToolType>>,
];
\`\`\`

Then paste your finished code below and compare it with the model.`,
            guidance: `No errors in the compiler means the types are right. Then check what the compiler cannot tell you:

- You wrote the return type as \`Reminder[]\` and saw the \`urgant\` typo reported inside the function. If you fixed the typo without the annotation, delete the annotation, put the typo back and see how the error moves away from its cause.
- You did not annotate \`memberId\` in the callback. Contextual typing already gives it \`string\`.
- You used no \`as\` and no \`any\`.
- You can say why \`category\` is \`string\` but \`tool\` is \`"drill"\`: a \`let\` can be reassigned, so its type widens.`,
            modelAnswer: `\`\`\`typescript
export function buildReminders(memberIds: string[], daysLeft: number): Reminder[] {
  return memberIds.map((memberId) => ({
    memberId,
    message: "Due in " + daysLeft + " days",
    urgent: daysLeft <= 1,
  }));
}

export const queue: Reminder[] = [];

let category = "power";
const tool = "drill";
type CategoryType = string;
type ToolType = "drill";
\`\`\``,
          },
          check: [
            {
              type: "single",
              prompt: "Which annotation is most likely to add real safety in a shared codebase?",
              options: [
                "`const total: number = items.length` inside a helper",
                "`(id: string) => ...` on a callback passed to filter",
                "The declared return type of an exported function",
                "`const status: string = \"active\"` on a local",
              ],
              answer: 2,
              feedback: [
                "The type is already inferred exactly; the annotation only repeats it.",
                "Contextual typing already gives the callback parameter its type.",
                "Correct. A declared return type is a contract: mistakes are reported inside the function instead of at every caller.",
                "This annotation widens the literal type \"active\" to string and loses information.",
              ],
              explain: "Annotate boundaries: parameters, exported return types and values that must match a known shape. Leave local values to inference.",
            },
            {
              type: "single",
              prompt: "`const tool = { id: \"t-9\" } as Tool` compiles, although Tool also requires `name`. What does this mean?",
              options: [
                "The checker added a default name at compile time",
                "The checker will report the missing name when it is read",
                "The assertion is checked again when the code runs",
                "The checker trusted the assertion and did not verify it",
              ],
              answer: 3,
              feedback: [
                "TypeScript never adds values. The object has no name property at runtime.",
                "Reading `tool.name` compiles: the checker now believes tool is a full Tool.",
                "Types are erased, so nothing runs at runtime to check an assertion.",
                "Correct. An assertion overrides the checker. An annotation (`const tool: Tool = ...`) would have reported the missing property.",
              ],
              explain: "Annotations ask the checker to verify a value; assertions tell it to believe you. Prefer annotations, and treat each assertion as a claim that needs a reason.",
            },
          ],
          takeaways: [
            "Let inference type local values and callback parameters.",
            "Annotate parameters, exported return types, empty collections and known shapes.",
            "An annotation checks a value; an `as` assertion switches checking off for it.",
          ],
          resources: [
            {
              title: "Everyday Types",
              url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
              note: "Annotations, inference, contextual typing and assertions",
            },
          ],
          body: `New TypeScript users often annotate everything: every variable, every callback parameter, every return. The code gets noisier but not safer. Experienced teams annotate far less, and they annotate in specific places. The skill is knowing where a type annotation does work and where inference already does it better.

## What inference does

**Inference** means the checker works out a type from the code itself.

\`\`\`typescript
// file: inference.ts
let fee = 2.5; // number
const tool = "drill"; // "drill" (a literal type: a const can never change)
let category = "power"; // string (a let can be reassigned, so the type widens)
const ids = ["t-1", "t-2"]; // string[]
const loan = { toolId: "t-1", days: 7 }; // { toolId: string; days: number }

// @ts-expect-error fee was inferred as number
fee = "free";

const overdue = ids.filter((id) => id.startsWith("t-")); // id is string from context

export { tool, category, loan, overdue };
\`\`\`

Two kinds of inference are at work. Variables get their type from their initial value. The callback parameter \`id\` gets its type from **context**: \`filter\` on a \`string[]\` expects a function that receives a \`string\`, so you do not have to say so.

Notice the difference between \`tool\` and \`category\`. A \`const\` holding a primitive keeps the narrow literal type \`"drill"\`, because it can never hold anything else. A \`let\` widens to \`string\`. Object properties widen too, because objects are mutable: \`loan.toolId\` is \`string\`, not \`"t-1"\`. Lesson 7 shows how to keep literal types when you want them.

## Where annotations earn their keep

Annotate at **boundaries**: the places where one piece of code makes a promise to another.

1. **Function parameters.** There is nothing to infer from, so an unannotated parameter is an error under \`strict\`.
2. **Return types of exported functions.** The return type is a contract with every caller. Writing it down moves errors to the right place.
3. **Empty collections and values filled in later.** \`const waiting: string[] = []\` says what the array is for.
4. **Values that must match a known shape**, such as a configuration object, where you want a typo reported where you wrote it.

Here is why point 2 matters. Without an annotation, a mistake inside a function changes its inferred return type, and the error appears somewhere else, often in a file you were not editing.

\`\`\`typescript
// file: summary.ts
export interface LoanSummary {
  toolId: string;
  daysLeft: number;
  overdue: boolean;
}

export function summarise(toolId: string, dueAt: number, now: number): LoanSummary {
  const daysLeft = Math.ceil((dueAt - now) / 86_400_000);
  return { toolId, daysLeft, overdue: daysLeft < 0 };
}

export function summariseBroken(toolId: string, dueAt: number, now: number): LoanSummary {
  const daysLeft = Math.ceil((dueAt - now) / 86_400_000);
  // @ts-expect-error the contract says overdue, and this object spells it overDue
  return { toolId, daysLeft, overDue: daysLeft < 0 };
}
\`\`\`

With the declared return type, the typo is reported on the \`return\` line. Without it, \`summariseBroken\` would silently return a different shape, and every caller reading \`.overdue\` would get the error instead.

:::tip When not to annotate
Local variables, callback parameters and private helper return types are usually best left to inference. An annotation that merely repeats the inferred type adds noise, and an annotation that is *wider* than the inferred type throws information away. \`const status: string = "active"\` loses the literal type that \`const status = "active"\` would have kept.
:::

## Annotation is not assertion

There are two ways to attach a type to a value, and they behave very differently.

\`\`\`typescript
// file: annotate-vs-assert.ts
interface Tool {
  id: string;
  name: string;
}

// @ts-expect-error an annotation checks the value: name is missing
const annotated: Tool = { id: "t-9" };

const asserted = { id: "t-9" } as Tool; // no error, and no name at runtime

export function label(tool: Tool): string {
  return tool.name.toUpperCase();
}
label(asserted); // compiles, then throws: tool.name is undefined
\`\`\`

An **annotation** (\`: Tool\`) asks the checker to verify the value. An **assertion** (\`as Tool\`) tells the checker to stop verifying and believe you. Assertions have legitimate uses, but each one is a place where the compile-time picture can drift from reality. In code review, treat \`as\` like a comment that says "trust me": it needs a reason.

## A rule of thumb

Let inference handle the inside of your code. Write types where data enters or leaves a unit: parameters, exported return types, and module boundaries. Prefer annotations over assertions, and prefer narrowing (next lesson) over both when the data comes from outside.`,
        },
        {
          id: "unknown-and-narrowing",
          title: "unknown, any and narrowing",
          objectives: [
            "Choose unknown over any for untrusted values",
            "Narrow values with typeof, in, instanceof, equality and control flow",
            "Write and test a user-defined type guard",
            "Recognise when TypeScript 5.5 infers a type predicate",
          ],
          keyTerms: [
            {
              term: "unknown",
              definition: "A type that accepts any value but must be narrowed before use.",
            },
            {
              term: "any",
              definition: "A type that disables checking for a value and spreads to everything read from it.",
            },
            {
              term: "Control-flow analysis",
              definition: "The checker tracking how checks, returns and throws narrow types through a function.",
            },
            {
              term: "Type predicate",
              definition: "A return type of the form ‘value is T’ that tells the checker what a true result proves.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write the runtime half of a type guard",
            prompt: `The TypeScript signature is \`isLoanRecord(value: unknown): value is LoanRecord\`, where a LoanRecord has string \`toolId\`, string \`memberId\` and a finite number \`dueAt\`. Write the JavaScript body so the guard never lies.

Then write \`dueDates(payload)\`: if \`payload\` is an array, return the \`dueAt\` of every valid record in order; otherwise return an empty array.`,
            starter: `function isLoanRecord(value) {
  return typeof value === "object";
}

function dueDates(payload) {
  return payload.map((loan) => loan.dueAt);
}
`,
            solution: `function isLoanRecord(value) {
  if (typeof value !== "object" || value === null) return false;
  return (
    typeof value.toolId === "string" &&
    typeof value.memberId === "string" &&
    typeof value.dueAt === "number" &&
    Number.isFinite(value.dueAt)
  );
}

function dueDates(payload) {
  if (!Array.isArray(payload)) return [];
  return payload.filter(isLoanRecord).map((loan) => loan.dueAt);
}
`,
            tests: [
              {
                name: "accepts a valid record",
                check: "isLoanRecord({ toolId: \"t-1\", memberId: \"m-1\", dueAt: 1700 }) === true",
              },
              {
                name: "rejects null",
                check: "isLoanRecord(null) === false",
              },
              {
                name: "rejects a string dueAt",
                check: "isLoanRecord({ toolId: \"t-1\", memberId: \"m-1\", dueAt: \"1700\" }) === false",
              },
              {
                name: "rejects NaN dueAt",
                check: "isLoanRecord({ toolId: \"t-1\", memberId: \"m-1\", dueAt: NaN }) === false",
              },
              {
                name: "rejects a missing memberId",
                check: "isLoanRecord({ toolId: \"t-1\", dueAt: 5 }) === false",
              },
              {
                name: "dueDates keeps only valid records",
                check: "JSON.stringify(dueDates([{ toolId: \"a\", memberId: \"b\", dueAt: 3 }, null, { toolId: \"c\" }, { toolId: \"d\", memberId: \"e\", dueAt: 9 }])) === \"[3,9]\"",
              },
              {
                name: "dueDates handles a non-array",
                check: "JSON.stringify(dueDates({ loans: [] })) === \"[]\"",
              },
            ],
            hints: [
              "`typeof null` is \"object\", so rule out null explicitly.",
              "`typeof NaN` is \"number\"; `Number.isFinite` rejects NaN and Infinity.",
              "Array.isArray narrows unknown to an array; then filter with the guard.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A function receives `data` from `JSON.parse`. Why type it as `unknown` rather than `any`?",
              options: [
                "unknown makes JSON.parse validate the data",
                "unknown forces a check before data is used",
                "any is slower to type-check in large projects",
                "any is rejected by the strict compiler setting",
              ],
              answer: 1,
              feedback: [
                "Types do nothing at runtime; JSON.parse behaves the same either way.",
                "Correct. With unknown, reading a property or calling a method is an error until you narrow the value.",
                "Checking speed is not the concern; safety is.",
                "strict forbids *implicit* any, but an explicit `any` annotation is still allowed.",
              ],
              explain: "unknown keeps the checker in charge: every use must be preceded by narrowing. any silently disables checking and spreads.",
            },
            {
              type: "code",
              prompt: "Complete the narrowing check so `value.id` is allowed inside the branch.",
              language: "javascript",
              code: `if (typeof value === "object" && value !== null && ____ in value) {
  console.log(value.id);
}`,
              accept: ["\"id\"", "'id'"],
              explain: "The `in` operator narrows an object to one that has the named property. The null check is needed because `typeof null` is \"object\".",
            },
          ],
          takeaways: [
            "Type untrusted values as unknown and narrow them before use.",
            "Narrowing uses real JavaScript checks: typeof, instanceof, in, equality and Array.isArray.",
            "The checker trusts a type guard's body, so test guards like any other code.",
            "Since 5.5, simple filters such as `x !== undefined` infer a type predicate.",
          ],
          resources: [
            {
              title: "Narrowing",
              url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
              note: "Every narrowing form, with examples",
            },
            {
              title: "TypeScript 5.5 release notes",
              url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html",
              note: "Inferred type predicates",
            },
          ],
          body: `Sooner or later you hold a value whose type you do not know: the result of \`JSON.parse\`, a message from a worker, an error in a \`catch\` block. TypeScript gives you two ways to type it, and choosing between them decides whether the checker keeps protecting you.

## any switches checking off; unknown keeps it on

\`\`\`typescript
// file: any-vs-unknown.ts
const fromAny: any = JSON.parse('{"tool":"drill"}');
fromAny.tool.toUpperCase(); // compiles
fromAny.member.name; // also compiles, and throws at runtime

const fromUnknown: unknown = JSON.parse('{"tool":"drill"}');
// @ts-expect-error you must narrow unknown before reading properties
fromUnknown.tool;

export { fromAny, fromUnknown };
\`\`\`

\`any\` is contagious: anything you read from it is also \`any\`, and it can be assigned to every other type. One \`any\` from a parsed response can flow through dozens of functions without a single error. \`unknown\` accepts any value too, but you cannot *do* anything with it until you have proved what it is. That proof is called **narrowing**.

:::tip Professional default
Type untrusted input as \`unknown\`. Under \`strict\`, the \`useUnknownInCatchVariables\` check already types \`catch (error)\` as \`unknown\`, for the same reason: anything can be thrown.
:::

## Narrowing with ordinary JavaScript checks

The checker follows your \`if\` statements, \`return\`s and \`throw\`s. This is **control-flow analysis**: inside each branch, a variable's type is whatever the checks so far allow.

\`\`\`typescript
// file: narrowing.ts
export function describe(value: unknown): string {
  if (typeof value === "string") return \`text: \${value.trim()}\`;
  if (typeof value === "number") return \`number: \${value.toFixed(1)}\`;
  if (value instanceof Date) return \`date: \${value.toISOString()}\`;
  if (Array.isArray(value)) return \`list of \${value.length}\`;
  if (value === null) return "null";
  if (typeof value === "object" && "id" in value) {
    // value is object & Record<"id", unknown>
    return \`object with id \${String(value.id)}\`;
  }
  return "something else";
}
\`\`\`

Each check is a JavaScript expression that really runs. \`typeof\` narrows to primitive types, \`instanceof\` to classes, \`Array.isArray\` to arrays, \`=== null\` removes or selects \`null\`, and \`"id" in value\` tells the checker the property exists. Note the order in the last branch: \`typeof null\` is \`"object"\`, so the \`null\` check must come first or be part of the same condition.

Equality narrows too. If \`status\` is \`"active" | "suspended"\`, then inside \`if (status === "active")\` it is \`"active"\`, and in the \`else\` branch it is \`"suspended"\`.

## Writing your own type guard

When the check is too long to repeat, move it into a function whose return type is a **type predicate**: \`value is Loan\`. A \`true\` result tells the checker the claim holds.

\`\`\`typescript
// file: guards.ts
export interface LoanRecord {
  toolId: string;
  memberId: string;
  dueAt: number;
}

export function isLoanRecord(value: unknown): value is LoanRecord {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.toolId === "string" && typeof v.memberId === "string" && typeof v.dueAt === "number";
}

export function dueDates(payload: unknown): number[] {
  if (!Array.isArray(payload)) return [];
  return payload.filter(isLoanRecord).map((loan) => loan.dueAt);
}
\`\`\`

The checker does **not** verify that the body of a guard matches its predicate. If \`isLoanRecord\` forgot to check \`dueAt\`, it would still compile and would lie to every caller. Guards deserve unit tests, which is exactly what this lesson's exercise asks you to write the runtime half of.

## Inferred type predicates

:::note Version note
Since TypeScript 5.5, the checker can infer a type predicate for simple functions: no declared return type, a single \`return\`, no mutation of the parameter, and a boolean result tied to narrowing the parameter. The classic case is \`.filter((x) => x !== undefined)\`, which now produces a \`string[]\` instead of \`(string | undefined)[]\`. Source: [TypeScript 5.5 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html).
:::

\`\`\`typescript
// file: filter-defined.ts
const waitlist: (string | undefined)[] = ["m-1", undefined, "m-7"];

export const memberIds: string[] = waitlist.filter((id) => id !== undefined);

const truthy = waitlist.filter((id) => !!id);
// @ts-expect-error truthiness does not infer a predicate: "" is falsy but still a string
export const fromTruthy: string[] = truthy;
\`\`\`

The second filter is not inferred as a predicate, because \`!!id\` being false does not prove \`id\` is \`undefined\`: an empty string is also falsy. The checker refuses to infer a claim that is not exactly true.

## Summary

Accept \`unknown\` at the edges, narrow it with real runtime checks, and wrap repeated checks in tested type guards. Reach for \`any\` only as a short, documented escape hatch, never as the type of data you have not checked.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A fully typed front end declares `interface Loan { dueAt: number }` and reads loans with `const loans = (await res.json()) as Loan[]`. In production, a page crashes with `loan.dueAt.toFixed is not a function`.",
            prompt: "What is the most accurate diagnosis?",
            options: [
              "The server sent a value the assertion never checked",
              "The Loan interface was erased, so dueAt was removed",
              "strict mode was off, so the dueAt type was ignored",
              "The compiler emitted the wrong code for toFixed",
            ],
            answer: 0,
            feedback: [
              "Correct. `as Loan[]` checks nothing at runtime. The server sent dueAt in another form, such as a string.",
              "Erasure removes types, not data. The dueAt value is still on the object.",
              "strict would not help: the assertion overrides the checker in either mode.",
              "The emitted code is the same JavaScript you wrote; the data is the problem.",
            ],
            explain: "Types are erased and assertions are unchecked. Data crossing a boundary needs runtime validation.",
          },
          {
            type: "single",
            prompt: "Which tsconfig change would have flagged `const name = names[i]; name.trim()` where `i` may be out of range?",
            options: [
              "Turning on verbatimModuleSyntax",
              "Turning on erasableSyntaxOnly",
              "Turning on noUncheckedIndexedAccess",
              "Setting target to es2025",
            ],
            answer: 2,
            feedback: [
              "verbatimModuleSyntax governs how imports are written, not index reads.",
              "erasableSyntaxOnly rejects enums and similar syntax; it does not affect indexing.",
              "Correct. The read becomes `string | undefined`, so calling trim needs a check first.",
              "target changes which JavaScript features are emitted and which library types exist, not index safety.",
            ],
            explain: "noUncheckedIndexedAccess adds undefined to index reads on arrays and records. It is not included in strict.",
          },
          {
            type: "multi",
            prompt: "Which of these narrow `value: unknown` so that a property can be read safely afterwards? Select all that apply.",
            options: [
              "`if (typeof value === \"object\" && value !== null && \"id\" in value)`",
              "`if (value instanceof Map)`",
              "`if (typeof value === \"object\")` on its own",
              "`const v = value as { id: string }`",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. The combination rules out null and proves the property exists.",
              "Correct. instanceof narrows to the class, so Map methods are available.",
              "On its own this still allows null, so property access remains an error.",
              "An assertion does not narrow; it overrides the checker without any runtime check.",
            ],
            explain: "Narrowing comes from checks that really run. Assertions change only what the checker believes.",
          },
          {
            type: "single",
            prompt: "A team adopts Node.js type stripping to run scripts without a build step. Which tsconfig option keeps the checker in step with what the runtime accepts?",
            options: ["noUncheckedIndexedAccess", "erasableSyntaxOnly", "exactOptionalPropertyTypes", "skipLibCheck"],
            answer: 1,
            feedback: [
              "This tightens index reads but allows enums, which type stripping cannot run.",
              "Correct. It reports enums, runtime namespaces, parameter properties and import aliases: the syntax type stripping rejects.",
              "This changes the meaning of optional properties, not which syntax is erasable.",
              "This skips checking declaration files; it does not restrict your own syntax.",
            ],
            explain: "erasableSyntaxOnly (5.8) matches the limits of type-stripping runtimes such as Node.js.",
          },
          {
            type: "debug",
            prompt: "This guard should return false for anything that is not a member, but one input gets past its object check and causes a crash later. Click the line whose check is incomplete.",
            language: "javascript",
            code: `function isMember(value) {
  if (typeof value !== "object") return false;
  return typeof value.id === "string" && typeof value.name === "string";
}`,
            answerLine: 2,
            fix: "  if (typeof value !== \"object\" || value === null) return false;",
            explain: "`typeof null` is \"object\", so `isMember(null)` reaches line 3 and throws when it reads `value.id`. Rule out null in the first check.",
          },
          {
            type: "single",
            prompt: "Under TypeScript 5.5+, what type does `[\"a\", undefined, \"b\"].filter((x) => x !== undefined)` produce?",
            options: ["`(string | undefined)[]`", "`string[]`", "`unknown[]`", "`never[]`"],
            answer: 1,
            feedback: [
              "That was the result before 5.5, when filter callbacks needed an explicit predicate.",
              "Correct. The callback is inferred as a type predicate, so filter returns string[].",
              "The element type is known, so nothing widens to unknown.",
              "never would mean no element could survive the filter.",
            ],
            explain: "Since 5.5 the checker infers `x is string` for simple callbacks whose boolean result exactly matches a narrowing of the parameter.",
          },
        ],
      },
    },
    {
      id: "modelling-domains",
      title: "Modelling domains",
      summary: "Discriminated unions with exhaustiveness checks, object type choices, literal types with as const and satisfies, and branded types parsed at the boundary.",
      lessons: [
        {
          id: "discriminated-unions",
          title: "Discriminated unions and exhaustiveness",
          objectives: [
            "Model domain states as a discriminated union",
            "Narrow a union by switching on its discriminant",
            "Enforce exhaustive handling with never and assertNever",
          ],
          keyTerms: [
            {
              term: "Union type",
              definition: "A type whose values may be any one of several member types, written A | B.",
            },
            {
              term: "Discriminant",
              definition: "A shared property with a different literal type in each union member, used to tell members apart.",
            },
            {
              term: "never",
              definition: "The type with no values; what remains after every case of a union is handled.",
            },
            {
              term: "Exhaustiveness check",
              definition: "A compile-time check that every member of a union has been handled.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "An exhaustive, immutable loan reducer",
            prompt: `In TypeScript, \`applyEvent(state: LoanState, event: LoanEvent): LoanState\` would switch on \`event.type\` and end with \`assertNever\`. Write the JavaScript version.

\`state\` maps tool IDs to \`{ memberId, dueAt }\`. Events:

- \`{ type: "borrowed", toolId, memberId, dueAt }\` adds the loan.
- \`{ type: "returned", toolId }\` removes it.
- \`{ type: "extended", toolId, extraDays }\` adds \`extraDays * 86400000\` to \`dueAt\`.

Never mutate \`state\`: return a new object. For any other event type, throw an \`Error\` whose message contains \`Unhandled event\`, which is the runtime half of \`assertNever\`.`,
            starter: `function applyEvent(state, event) {
  switch (event.type) {
    case "borrowed":
      state[event.toolId] = { memberId: event.memberId, dueAt: event.dueAt };
      return state;
    default:
      return state;
  }
}
`,
            solution: `const DAY = 86400000;

function assertNever(value) {
  throw new Error("Unhandled event: " + JSON.stringify(value));
}

function applyEvent(state, event) {
  switch (event.type) {
    case "borrowed":
      return { ...state, [event.toolId]: { memberId: event.memberId, dueAt: event.dueAt } };
    case "returned": {
      const { [event.toolId]: _removed, ...rest } = state;
      return rest;
    }
    case "extended": {
      const loan = state[event.toolId];
      if (!loan) return state;
      return { ...state, [event.toolId]: { ...loan, dueAt: loan.dueAt + event.extraDays * DAY } };
    }
    default:
      return assertNever(event);
  }
}
`,
            tests: [
              {
                name: "borrowed adds a loan",
                check: "applyEvent({}, { type: \"borrowed\", toolId: \"t-1\", memberId: \"m-1\", dueAt: 100 })[\"t-1\"].memberId === \"m-1\"",
              },
              {
                name: "borrowed does not mutate the old state",
                check: "(() => { const s = {}; applyEvent(s, { type: \"borrowed\", toolId: \"t-1\", memberId: \"m-1\", dueAt: 1 }); return Object.keys(s).length === 0; })()",
              },
              {
                name: "returned removes the loan",
                check: "!(\"t-1\" in applyEvent({ \"t-1\": { memberId: \"m-1\", dueAt: 1 } }, { type: \"returned\", toolId: \"t-1\" }))",
              },
              {
                name: "returned does not mutate",
                check: "(() => { const s = { \"t-1\": { memberId: \"m-1\", dueAt: 1 } }; applyEvent(s, { type: \"returned\", toolId: \"t-1\" }); return \"t-1\" in s; })()",
              },
              {
                name: "extended moves the due date",
                check: "applyEvent({ \"t-1\": { memberId: \"m-1\", dueAt: 0 } }, { type: \"extended\", toolId: \"t-1\", extraDays: 2 })[\"t-1\"].dueAt === 172800000",
              },
              {
                name: "extended does not mutate the loan object",
                check: "(() => { const loan = { memberId: \"m-1\", dueAt: 0 }; applyEvent({ \"t-1\": loan }, { type: \"extended\", toolId: \"t-1\", extraDays: 1 }); return loan.dueAt === 0; })()",
              },
              {
                name: "an unknown event throws",
                check: "(() => { try { applyEvent({}, { type: \"lost\", toolId: \"t-1\" }); return false; } catch (e) { return /Unhandled event/.test(e.message); } })()",
              },
            ],
            hints: [
              "Spread the old state into a new object: `{ ...state, [key]: value }`.",
              "To remove a key immutably, destructure it out: `const { [key]: _gone, ...rest } = state`.",
              "The default branch should throw, not return the state unchanged.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A colleague adds `{ type: \"lost\"; toolId: string }` to the LoanEvent union. Three functions switch on `event.type`: one ends with `default: return assertNever(event)`, one has `default: return \"\"`, and one has no default but declares a `string` return type.",
              prompt: "Which functions will the checker flag?",
              options: [
                "Only the function that uses assertNever",
                "The assertNever function and the one with no default",
                "All three functions are flagged by the checker",
                "Only the function that has no default branch",
              ],
              answer: 1,
              feedback: [
                "The function with no default is also flagged: it no longer returns a string on every path.",
                "Correct. Both turn a missing case into an error. A default that returns a value silently swallows the new case.",
                "The `default: return \"\"` branch handles every remaining case, so nothing is reported there.",
                "The assertNever function is flagged too: event is no longer never in its default branch.",
              ],
              explain: "A catch-all default that returns a value defeats exhaustiveness checking. End switches over unions with assertNever, or rely on a declared return type with no default.",
            },
          ],
          takeaways: [
            "Model each real state as its own union member with a literal discriminant.",
            "Switching on the discriminant narrows the value to one member per case.",
            "End switches with assertNever: a compile-time check and a runtime guard in one.",
          ],
          resources: [
            {
              title: "Narrowing: discriminated unions and exhaustiveness",
              url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
              note: "Official explanation of discriminated unions and the never type",
            },
          ],
          body: `Most bugs in business software are not typos. They are impossible states that the code allowed: a loan that is both returned and overdue, a request that has data *and* an error, a member with a suspension reason but an "active" status. Unions let you describe a domain so precisely that many of those states cannot be written down at all.

## The problem with a bag of optional fields

Here is a first attempt at modelling a loan in the tool library:

\`\`\`typescript
// file: loose-loan.ts
export interface LooseLoan {
  toolId: string;
  status: "active" | "overdue" | "returned";
  dueAt?: number;
  returnedAt?: number;
  daysOverdue?: number;
}

// Compiles, but makes no sense: returned with no return date, and days overdue too.
export const nonsense: LooseLoan = { toolId: "t-1", status: "returned", daysOverdue: 4 };
\`\`\`

Every field that only applies to some states is optional, so every consumer has to guess which combinations are real and check for \`undefined\` everywhere.

## A discriminated union

A **union type** \`A | B\` means "a value of type A or of type B". A **discriminated union** is a union of object types that share one property with a different literal type in each member. That property is the **discriminant** (often called \`kind\`, \`type\` or \`status\`).

\`\`\`typescript
// file: loan.ts
export type Loan =
  | { status: "active"; toolId: string; dueAt: number }
  | { status: "overdue"; toolId: string; dueAt: number; daysOverdue: number }
  | { status: "returned"; toolId: string; returnedAt: number };

export function headline(loan: Loan): string {
  switch (loan.status) {
    case "active":
      return \`Due \${new Date(loan.dueAt).toDateString()}\`;
    case "overdue":
      return \`\${loan.daysOverdue} days overdue\`;
    case "returned":
      return \`Returned \${new Date(loan.returnedAt).toDateString()}\`;
  }
}

// @ts-expect-error a returned loan must have returnedAt and cannot have daysOverdue
export const invalid: Loan = { status: "returned", toolId: "t-1", daysOverdue: 4 };
\`\`\`

Inside each \`case\`, the checker narrows \`loan\` to the one member with that status, so \`loan.daysOverdue\` is available only where it exists. The nonsense value from before is now a compile error. This idea is often summarised as **make invalid states unrepresentable**.

## Exhaustiveness with never

\`never\` is the type with no values. After a \`switch\` has handled every member of a union, the variable's type in the remaining code is \`never\`. You can use that to make the checker tell you when a new member is added and a \`switch\` somewhere forgot to handle it.

\`\`\`typescript
// file: exhaustive.ts
export type LoanEvent =
  | { type: "borrowed"; toolId: string; memberId: string; dueAt: number }
  | { type: "returned"; toolId: string }
  | { type: "extended"; toolId: string; extraDays: number };

export function assertNever(value: never): never {
  throw new Error(\`Unhandled case: \${JSON.stringify(value)}\`);
}

export function describeEvent(event: LoanEvent): string {
  switch (event.type) {
    case "borrowed":
      return \`\${event.memberId} borrowed \${event.toolId}\`;
    case "returned":
      return \`\${event.toolId} came back\`;
    case "extended":
      return \`\${event.toolId} extended by \${event.extraDays} days\`;
    default:
      return assertNever(event);
  }
}

export function describeIncomplete(event: LoanEvent): string {
  switch (event.type) {
    case "borrowed":
      return "borrowed";
    case "returned":
      return "returned";
    default:
      // @ts-expect-error "extended" is not handled, so event is not never here
      return assertNever(event);
  }
}
\`\`\`

\`assertNever\` does two jobs. At compile time, its \`never\` parameter turns a forgotten case into an error at the exact \`switch\` that needs updating. At run time, it throws a clear error if a value the types did not predict arrives anyway, for example an event type added on the server before the client was updated. That second job matters because, as Lesson 1 showed, types do not stop bad data from arriving.

:::tip Alternative: rely on the return type
If a function has a declared return type and no \`default\`, a missing case also produces an error (TS2366, "Function lacks ending return statement and return type does not include 'undefined'"). The \`assertNever\` pattern is more explicit, works in functions that return nothing, and adds the runtime guard.
:::

## Designing the discriminant

A few habits make unions pleasant to work with:

- Use **string literals** for the discriminant. They read well in logs and JSON, and they survive serialisation.
- Keep the discriminant name **the same** across a codebase (\`type\` for events, \`status\` for lifecycle states) so readers know where to look.
- Put shared fields in every member rather than reaching for inheritance. Duplication in a type is cheap; ambiguity is not.
- Prefer one union with a \`switch\` over a chain of boolean flags (\`isReturned\`, \`isOverdue\`). Two booleans allow four combinations; you usually mean three.

:::warning Misconception: "destructuring keeps narrowing"
If you destructure first, \`const { status, daysOverdue } = loan\`, then \`daysOverdue\` is read before any narrowing and the read is an error. Narrow the object, then read from it. TypeScript does narrow destructured discriminants in some patterns, but switching on \`loan.status\` is the reliable habit.
:::

## Summary

Model each real state as its own member of a union, tag it with a literal discriminant, switch on the tag, and end with \`assertNever\`. The checker then guards the meaning of your domain, not just the spelling of your fields.`,
        },
        {
          id: "object-types-and-interfaces",
          title: "Object types, interfaces and type aliases",
          objectives: [
            "Choose between interface and type alias and state a team convention",
            "Use readonly to express intent and explain what it does not do",
            "Distinguish optional properties from properties that accept undefined",
          ],
          keyTerms: [
            {
              term: "Interface",
              definition: "A named object type that can be extended and reopened by declaration merging.",
            },
            {
              term: "Type alias",
              definition: "A name for any type, including unions, tuples and mapped types.",
            },
            {
              term: "Declaration merging",
              definition: "Combining several interface declarations with the same name into one type.",
            },
            {
              term: "readonly",
              definition: "A modifier that forbids writing to a property or array through that type; erased at runtime.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write a reservation model",
            prompt: `Write the types for a tool reservation. It has three states, told apart by \`status\`:

- \`"waiting"\` has a number \`queuePosition\`.
- \`"ready"\` has \`pickupBy\`, a string that may be \`undefined\` but must always be written.
- \`"collected"\` has a number \`collectedAt\`.

Every reservation also has a string \`id\` that nobody may reassign, and a string \`note\` that may be left out. Decide which parts are interfaces and which must be a type alias.

The TypeScript compiler checks this exercise. Paste the code into the [TypeScript Playground](https://www.typescriptlang.org/play/), or into a \`.ts\` file in a strict project where you run \`npx tsc --noEmit\`. You are done when no errors are left and nothing below the \`Checks\` line has changed.

\`\`\`typescript
// Replace unknown. Add any other types you need.
export type Reservation = unknown;

// Checks: do not change anything below this line.
export const waiting: Reservation = { status: "waiting", id: "r-1", queuePosition: 2 };
export const ready: Reservation = { status: "ready", id: "r-2", pickupBy: undefined, note: "call first" };
export const collected: Reservation = { status: "collected", id: "r-3", collectedAt: 1700 };

// @ts-expect-error pickupBy must be written, even when it is undefined
export const undecided: Reservation = { status: "ready", id: "r-4" };
// @ts-expect-error a waiting reservation has no collectedAt
export const mixed: Reservation = { status: "waiting", id: "r-5", queuePosition: 1, collectedAt: 5 };

export function rename(reservation: Reservation): void {
  // @ts-expect-error id is readonly
  reservation.id = "changed";
}

export function describe(reservation: Reservation): string {
  switch (reservation.status) {
    case "waiting":
      return "Number " + reservation.queuePosition.toFixed(0) + " in the queue";
    case "ready":
      return "Collect by " + (reservation.pickupBy ?? "any day");
    case "collected":
      return "Collected at " + reservation.collectedAt.toFixed(0);
  }
}
\`\`\`

Then paste your finished types below and compare them with the model.`,
            guidance: `No errors in the compiler means the model behaves as described. Then check the design:

- \`Reservation\` is a type alias, because an interface cannot name a union. The shared fields can be an interface or an alias; follow one convention.
- Each state lists only its own fields, instead of one object with many optional ones.
- \`pickupBy: string | undefined\` is required, while \`note?: string\` may be absent. If you wrote \`pickupBy?: string\`, the first \`@ts-expect-error\` was reported as unused.
- \`readonly\` stops reassignment in code that uses this type. It does not freeze the object at run time.`,
            modelAnswer: `\`\`\`typescript
interface ReservationBase {
  readonly id: string;
  note?: string;
}

interface Waiting extends ReservationBase {
  status: "waiting";
  queuePosition: number;
}

interface Ready extends ReservationBase {
  status: "ready";
  pickupBy: string | undefined;
}

interface Collected extends ReservationBase {
  status: "collected";
  collectedAt: number;
}

export type Reservation = Waiting | Ready | Collected;
\`\`\``,
          },
          check: [
            {
              type: "single",
              prompt: "`interface Props { readonly items: string[] }`. Which statement is true?",
              options: [
                "`props.items.push(\"x\")` is a compile error",
                "Assigning `props.items = []` is a compile error",
                "The items array is frozen when the code runs",
                "Every nested object inside props is readonly too",
              ],
              answer: 1,
              feedback: [
                "readonly applies to the property, not the array. Use `readonly string[]` to stop push.",
                "Correct. The property cannot be reassigned through this type; the array itself is still mutable.",
                "readonly is erased. Nothing is frozen at runtime.",
                "readonly is shallow; nested objects keep their own modifiers.",
              ],
              explain: "readonly is a shallow, compile-time restriction on writing through a particular property or array type.",
            },
            {
              type: "single",
              prompt: "Every place that builds a `Reservation` must consciously decide on `pickupBy`, even if the answer is \"not yet\". How should it be declared?",
              options: [
                "`pickupBy?: string`",
                "`pickupBy: string | undefined`",
                "`pickupBy?: string | undefined`",
                "`pickupBy: string`",
              ],
              answer: 1,
              feedback: [
                "An optional property can be left out entirely, so nobody is forced to decide.",
                "Correct. The key is required, so every object literal must mention it, but undefined is an allowed value.",
                "Still optional: the key can be omitted.",
                "This rules out \"not yet\": undefined is not allowed.",
              ],
              explain: "Optional means the key may be absent. A required property whose type includes undefined must always be written.",
            },
          ],
          takeaways: [
            "Interfaces and type aliases overlap for object shapes; pick one convention.",
            "Only type aliases can name unions, tuples, mapped and conditional types.",
            "readonly is shallow and erased; it documents and enforces intent in code.",
            "`key?: T` means may be absent; `key: T | undefined` means must be written.",
          ],
          resources: [
            {
              title: "Object Types",
              url: "https://www.typescriptlang.org/docs/handbook/2/objects.html",
              note: "Optional and readonly properties, index signatures, extending types",
            },
            {
              title: "Declaration Merging",
              url: "https://www.typescriptlang.org/docs/handbook/declaration-merging.html",
              note: "How interfaces merge",
            },
          ],
          body: `Object types are where most of a codebase's types live. TypeScript gives you two ways to name them, several modifiers for their properties, and a handful of rules that trip up even experienced developers. This lesson covers the choices a team actually has to make.

## Interfaces and type aliases

Both of these describe the same shape:

\`\`\`typescript
// file: shapes.ts
export interface MemberI {
  id: string;
  name: string;
}

export type MemberT = {
  id: string;
  name: string;
};

const a: MemberI = { id: "m-1", name: "Ada" };
export const b: MemberT = a; // structurally identical, so assignable both ways
\`\`\`

For plain object shapes they are interchangeable. The differences show up at the edges:

| Capability | interface | type alias |
|---|---|---|
| Describe an object shape | Yes | Yes |
| Extend another shape | \`extends\` | intersection \`&\` |
| Describe a function | Yes, with a call signature: \`{ (id: string): Tool }\` | Yes: \`(id: string) => Tool\` |
| Name a union, tuple or primitive | No | Yes |
| Use mapped or conditional types | No | Yes |
| Declaration merging (reopening to add members) | Yes | No |

**Declaration merging** means two \`interface\` declarations with the same name in the same scope combine into one. Libraries rely on this so you can add properties to, for example, a global \`Window\` interface. In application code it is more often a surprise than a feature.

A common team convention is: use \`interface\` for object shapes that other code may extend, and \`type\` for everything else, especially unions. Another is "use \`type\` everywhere unless you need merging". Either is fine; mixing them at random is not. Pick one and write it down.

:::tip extends versus &
\`MemberI\` above has a string \`id\`. \`interface NumberedMember extends MemberI { id: number }\` is an error at once, because the two \`id\` types conflict. The intersection \`MemberI & { id: number }\` compiles, but silently gives \`id\` the type \`never\`, and the error appears later, where it is harder to understand. Prefer \`extends\` when building on an object shape. An interface cannot extend a union type such as Lesson 5's \`Loan\`; use \`&\` there, or extend the individual members.
:::

## readonly is a compile-time promise

\`\`\`typescript
// file: readonly.ts
export interface Tool {
  readonly id: string;
  name: string;
  tags: readonly string[];
}

export const SHELF: readonly string[] = ["drill", "ladder"];

export function rename(tool: Tool, name: string): Tool {
  // @ts-expect-error id is readonly
  tool.id = "changed";
  // @ts-expect-error readonly arrays have no push method
  tool.tags.push("renamed");
  return { ...tool, name };
}
\`\`\`

\`readonly\` stops *your code* from writing through that type. It does not freeze anything at runtime, and it is shallow: a \`readonly\` property can still point to a mutable object. If you need runtime protection, use \`Object.freeze\`, which is also shallow. (The course's tests confirm that \`SHELF\` can still be mutated at runtime by code that casts the type away.)

Use \`readonly\` on data you receive and should not modify, such as props, state and API results. It documents intent and catches accidental mutation, which is a common source of bugs in code that shares objects.

## Optional versus undefined

These two properties are not the same:

\`\`\`typescript
// file: optional.ts
export interface Reservation {
  note?: string; // the key may be missing
  pickupBy: string | undefined; // the key must be present; its value may be undefined
}

export const r1: Reservation = { pickupBy: undefined };

// @ts-expect-error pickupBy is required, even though undefined is an allowed value
export const r2: Reservation = { note: "call first" };
\`\`\`

An optional property (\`note?\`) says the key can be left out. A required property whose type includes \`undefined\` says the caller must think about it and pass something, even if that is \`undefined\`. The second form is useful when forgetting a field is a bug: every place that builds a \`Reservation\` must decide on \`pickupBy\`.

:::note exactOptionalPropertyTypes
By default, \`note?: string\` also accepts an explicit \`note: undefined\`. With the \`exactOptionalPropertyTypes\` option, it does not: optional then strictly means "absent or a string". This matters when code checks \`"note" in reservation\`, because an explicitly undefined key is still *in* the object. The option is off in many existing projects, so check before relying on it.
:::

## Index signatures and Record

When keys are not known in advance, use an index signature or the \`Record\` utility type:

\`\`\`typescript
// file: records.ts
export type LoanCounts = Record<string, number>;

export function increment(counts: LoanCounts, memberId: string): LoanCounts {
  const current = counts[memberId] ?? 0; // number | undefined under noUncheckedIndexedAccess
  return { ...counts, [memberId]: current + 1 };
}
\`\`\`

\`Record<string, number>\` claims that *every* string key maps to a number, which is never true. \`noUncheckedIndexedAccess\` (Lesson 2) corrects that by adding \`undefined\` to each read. If the keys are a known, finite set, use a union of literal keys instead, \`Record<"drill" | "ladder", number>\`, and the checker will require every key to be present.

## Summary

Choose one convention for interfaces and type aliases. Use \`readonly\` to express intent, knowing it is erased. Decide deliberately between "may be absent" and "must be provided, may be undefined". And keep dictionary types honest with \`noUncheckedIndexedAccess\` or finite key unions.`,
        },
        {
          id: "literal-types-as-const-satisfies",
          title: "Literal types, as const and satisfies",
          objectives: [
            "Explain when TypeScript widens literal types",
            "Derive union types from as-const arrays and objects",
            "Use satisfies to check a value without losing its inferred type",
          ],
          keyTerms: [
            {
              term: "Literal type",
              definition: "A type with exactly one value, such as \"power\" or 7.",
            },
            {
              term: "Const assertion",
              definition: "‘as const’: infer the narrowest readonly literal type for an expression.",
            },
            {
              term: "satisfies",
              definition: "An operator (TypeScript 4.9+) that checks an expression against a type but keeps the expression's own inferred type.",
            },
            {
              term: "Single source of truth",
              definition: "Deriving types from runtime data (or the reverse) so the two cannot drift apart.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Derive a union and check a table",
            prompt: `The library sends reminders by email, text message or post. Make the channel list the single source of truth, then check a settings table against it.

The TypeScript compiler checks this exercise. Paste the code into the [TypeScript Playground](https://www.typescriptlang.org/play/), or into a \`.ts\` file in a strict project where you run \`npx tsc --noEmit\`. You are done when no errors are left and nothing below the \`Checks\` line has changed.

\`\`\`typescript
export type ChannelSettings = { label: string; delayHours: number };

// 1. Make this array keep its literal types.
export const CHANNELS = ["email", "sms", "post"];

// 2. Derive the union from CHANNELS. Do not type the three names again.
export type Channel = unknown;

// 3. Check this object against a record of ChannelSettings for every Channel,
//    and keep its literal types. Your check will reveal a mistake. Fix it.
export const SETTINGS = {
  email: { label: "Email", delayHours: 0 },
  sms: { label: "Text message", delayHours: 24 },
  post: { label: "Letter", delayHour: 48 },
};

// Checks: do not change anything below this line.
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;
export type Checks = [
  Expect<Equal<Channel, "email" | "sms" | "post">>,
  Expect<Equal<typeof SETTINGS.sms.delayHours, 24>>,
  Expect<Equal<typeof SETTINGS.post.delayHours, 48>>,
];
\`\`\`

Then paste your finished code below and compare it with the model.`,
            guidance: `No errors in the compiler means the literals survived. Then check the parts it cannot judge:

- \`Channel\` comes from \`(typeof CHANNELS)[number]\`. If you typed the three names again, the list and the type can drift apart.
- \`SETTINGS\` ends with \`as const satisfies Record<Channel, ChannelSettings>\`. With \`as const\` alone, a missing or misspelt entry would not be reported at the table itself.
- Test your check: add \`"push"\` to \`CHANNELS\`. \`SETTINGS\` should now report a missing entry. The first line of \`Checks\` fails too, because it lists the three names.`,
            modelAnswer: `\`\`\`typescript
export const CHANNELS = ["email", "sms", "post"] as const;

export type Channel = (typeof CHANNELS)[number];

export const SETTINGS = {
  email: { label: "Email", delayHours: 0 },
  sms: { label: "Text message", delayHours: 24 },
  post: { label: "Letter", delayHours: 48 },
} as const satisfies Record<Channel, ChannelSettings>;
\`\`\``,
          },
          check: [
            {
              type: "single",
              prompt: "You annotate `const RULES: Record<Category, Rule> = {...}` and later need `RULES.power.maxDays` to have the literal type 7. What should you change?",
              options: [
                "Replace the annotation with `as Record<Category, Rule>`",
                "Remove the annotation and add `as const` with no check",
                "Use `as const satisfies Record<Category, Rule>` instead",
                "Change the Rule type so maxDays is a number literal",
              ],
              answer: 2,
              feedback: [
                "An assertion also gives the wide type and stops checking. It is worse on both counts.",
                "This keeps the literal but loses the check that every category is present and correct.",
                "Correct. The value is checked against the contract and keeps its narrow, readonly literal type.",
                "Rule describes every category; hard-coding one literal would break the others.",
              ],
              explain: "satisfies checks without replacing the inferred type; as const keeps literals. Together they give a checked, precise configuration object.",
            },
          ],
          takeaways: [
            "Mutable positions (let, properties, array elements) widen literal types.",
            "`as const` keeps literals and makes values readonly; it is still erased.",
            "Derive unions with `(typeof ARR)[number]` and `(typeof OBJ)[keyof typeof OBJ]`.",
            "`satisfies` checks a value against a type without replacing its inferred type.",
          ],
          resources: [
            {
              title: "TypeScript 4.9 release notes (satisfies)",
              url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html",
              note: "The operator's motivation and examples",
            },
            {
              title: "Everyday Types: literal types",
              url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
              note: "Literal types, literal inference and as const",
            },
          ],
          body: `Configuration tables, route lists, permission maps and status labels are some of the most common data in a frontend codebase. They are also where TypeScript's inference most often throws away the precise information you wanted to keep. Three tools fix that: literal types, \`as const\` and \`satisfies\`.

## Literal types and widening

A **literal type** is a type with exactly one value: \`"drill"\`, \`7\`, \`true\`. Unions of literals model small fixed sets of values far better than plain \`string\` or \`number\`.

As Lesson 3 showed, TypeScript widens literals when a value can change. Object properties and array elements are mutable, so they widen:

\`\`\`typescript
// file: widening.ts
const loanRules = {
  power: { maxDays: 7, deposit: 20 },
  garden: { maxDays: 14, deposit: 0 },
};
// typeof loanRules.power.maxDays is number, and the keys are just properties

type Category = "power" | "garden" | "hand";

export function rulesFor(category: Category) {
  // @ts-expect-error "hand" is not a key of loanRules, and the checker noticed
  return loanRules[category];
}
\`\`\`

The checker catches the missing \`hand\` entry here, but only because we indexed with a union. Nothing tied the table itself to \`Category\`.

## as const

A **const assertion** (\`as const\`) tells TypeScript to infer the narrowest type it can: every property becomes \`readonly\`, every string and number stays a literal, and arrays become readonly tuples.

\`\`\`typescript
// file: as-const.ts
export const CATEGORIES = ["power", "garden", "hand"] as const;
// readonly ["power", "garden", "hand"]

export type Category = (typeof CATEGORIES)[number];
// "power" | "garden" | "hand"

export function isCategory(value: string): value is Category {
  return (CATEGORIES as readonly string[]).includes(value);
}
\`\`\`

This pattern gives you a single source of truth: the runtime array (for menus, validation and loops) and the type (for the checker) come from the same line. Add a category to the array and the type updates with it.

Reading the type expression from the inside out: \`typeof CATEGORIES\` is the tuple type, and indexing a tuple type with \`number\` gives the union of its element types. You saw the object version of this trick in Lesson 2: \`(typeof LoanState)[keyof typeof LoanState]\`.

The cast inside \`isCategory\` is a known wrinkle. \`includes\` on a readonly tuple of literals only accepts those literals, so checking an arbitrary string needs the wider view. This is one of the few casts that is safe, because it widens rather than narrows.

## satisfies

Sometimes you want two things at once: check that a value matches a type, and keep the precise type that inference would have given. An annotation does the first but loses the second.

:::note Version note
The \`satisfies\` operator arrived in TypeScript 4.9. It validates that an expression matches a type without changing the expression's inferred type. Source: [TypeScript 4.9 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html).
:::

\`\`\`typescript
// file: satisfies.ts
type Category = "power" | "garden" | "hand";
type Rule = { maxDays: number; deposit: number };

// Annotation: checked, but every key now has the wide type Rule.
const annotated: Record<Category, Rule> = {
  power: { maxDays: 7, deposit: 20 },
  garden: { maxDays: 14, deposit: 0 },
  hand: { maxDays: 10, deposit: 5 },
};

// as const keeps the literal values; satisfies checks them against the same type.
export const RULES = {
  power: { maxDays: 7, deposit: 20 },
  garden: { maxDays: 14, deposit: 0 },
  hand: { maxDays: 10, deposit: 5 },
} as const satisfies Record<Category, Rule>;

export const powerDays: 7 = RULES.power.maxDays;

// @ts-expect-error the annotation widened maxDays to number
export const lost: 7 = annotated.power.maxDays;

export const MISSING = {
  power: { maxDays: 7, deposit: 20 },
  garden: { maxDays: 14, deposit: 0 },
  // @ts-expect-error satisfies still reports the misspelt key
  hnad: { maxDays: 10, deposit: 5 },
} satisfies Record<Category, Rule>;
\`\`\`

With \`satisfies\`, a missing or misspelt category is still an error, and the result keeps the type that inference gave it instead of becoming \`Record<Category, Rule>\`. On its own, \`satisfies\` does not stop widening: \`maxDays\` would still be \`number\`. The literals survive in \`RULES\` because of \`as const\`. Together they give you a readonly, fully literal object that has been checked against the contract.

## Choosing between them

| You want | Use |
|---|---|
| The variable's type to be exactly the declared type | An annotation: \`const x: T = ...\` |
| The value checked against a type, but its own inferred type kept | \`satisfies T\` |
| The narrowest literal, readonly type | \`as const\` |
| Both of the last two | \`as const satisfies T\` |
| To override what the checker thinks | \`as T\`, sparingly and with a reason |

:::warning Misconception: "as const is like as"
Despite the shared keyword, a const assertion is safe: it can only make an inferred type narrower and more readonly, never claim something the value does not have. It does not freeze the object at runtime, though. Like \`readonly\`, it is erased.
:::

## Summary

Keep literal information where it carries meaning. Derive union types from \`as const\` arrays and objects so data and types cannot drift apart, and use \`satisfies\` to check configuration without flattening it.`,
        },
        {
          id: "branded-types-parse-dont-validate",
          title: "Branded types and parsing at the boundary",
          objectives: [
            "Prevent mix-ups between same-shaped primitives with branded types",
            "Apply \"parse, don't validate\" to input at system boundaries",
            "Return parse failures as a discriminated union",
          ],
          keyTerms: [
            {
              term: "Branded type",
              definition: "A primitive intersected with a unique type-level marker so it can only be created deliberately.",
            },
            {
              term: "unique symbol",
              definition: "A symbol type that is distinct from every other symbol, useful as an unforgeable brand key.",
            },
            {
              term: "Parse, don't validate",
              definition: "Turning unstructured input into precise types once, so the type records that checking happened.",
            },
            {
              term: "Smart constructor",
              definition: "The single function allowed to create a branded value, after checking its invariants.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A parsing constructor for member IDs",
            prompt: `In TypeScript, \`parseMemberId(input: string): Parsed<MemberId>\` would be the only place a \`MemberId\` is created. Write the runtime half.

- Trim the input and convert it to lower case.
- A valid ID is \`m-\` followed by 3 to 6 digits.
- Return \`{ ok: true, value }\` with the normalised ID, or \`{ ok: false, error }\` where \`error\` is a non-empty string.

Then write \`parseMemberIds(list)\`: parse every string; if any fails, return the first failure; otherwise return \`{ ok: true, value: [...ids] }\`.`,
            starter: `function parseMemberId(input) {
  return { ok: true, value: input };
}

function parseMemberIds(list) {
  return { ok: true, value: list };
}
`,
            solution: `const MEMBER_PATTERN = /^m-\\d{3,6}$/;

function parseMemberId(input) {
  const id = String(input).trim().toLowerCase();
  if (!MEMBER_PATTERN.test(id)) return { ok: false, error: \`Not a member ID: "\${input}"\` };
  return { ok: true, value: id };
}

function parseMemberIds(list) {
  const ids = [];
  for (const raw of list) {
    const parsed = parseMemberId(raw);
    if (!parsed.ok) return parsed;
    ids.push(parsed.value);
  }
  return { ok: true, value: ids };
}
`,
            tests: [
              {
                name: "normalises a valid ID",
                check: "parseMemberId(\"  M-1042 \").value === \"m-1042\"",
              },
              {
                name: "valid result has ok true",
                check: "parseMemberId(\"m-104\").ok === true",
              },
              {
                name: "rejects too few digits",
                check: "parseMemberId(\"m-12\").ok === false",
              },
              {
                name: "rejects a tool ID",
                check: "parseMemberId(\"t-104\").ok === false",
              },
              {
                name: "failure carries a message",
                check: "typeof parseMemberId(\"nope\").error === \"string\" && parseMemberId(\"nope\").error.length > 0",
              },
              {
                name: "failure has no value",
                check: "parseMemberId(\"nope\").value === undefined",
              },
              {
                name: "list of valid IDs",
                check: "JSON.stringify(parseMemberIds([\"m-100\", \"M-200\"]).value) === '[\"m-100\",\"m-200\"]'",
              },
              {
                name: "list stops at the first failure",
                check: "(() => { const r = parseMemberIds([\"m-100\", \"x\", \"y\"]); return r.ok === false && r.error === parseMemberId(\"x\").error; })()",
              },
            ],
            hints: [
              "A regular expression with anchors: /^m-\\d{3,6}$/.",
              "Normalise before testing the pattern, and return the normalised string.",
              "In parseMemberIds, return the failed result object itself as soon as one parse fails.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "`type MemberId = string & { readonly [brand]: \"MemberId\" }`. What does a MemberId value look like at runtime?",
              options: [
                "An object wrapping the string and its brand",
                "An ordinary string with no extra data",
                "A string with a hidden symbol property",
                "A frozen String object created by new String",
              ],
              answer: 1,
              feedback: [
                "No wrapper exists. The brand lives only in the type system.",
                "Correct. Brands are erased; the value is a plain string with zero runtime cost.",
                "Primitive strings cannot carry properties, and nothing adds one.",
                "Nothing at runtime creates String objects; the cast simply changes what the checker believes.",
              ],
              explain: "A brand is a type-level marker. It costs nothing at runtime, which is why it can only be enforced by keeping the cast in one smart constructor.",
            },
            {
              type: "fill",
              prompt: "The principle of turning unstructured input into precise types once, at the boundary, is summarised as \"____, don't validate\".",
              accept: ["parse"],
              explain: "Parsing returns a more precise type (or a failure), so the type records that the check happened. Validation returns a boolean and forgets.",
            },
          ],
          takeaways: [
            "Structural typing treats all strings alike; brands make chosen primitives distinct.",
            "A brand is erased, so its only guarantee is that one smart constructor makes it.",
            "Parse input at the boundary into precise types and return failures as a union.",
          ],
          resources: [
            {
              title: "Creating Types from Types",
              url: "https://www.typescriptlang.org/docs/handbook/2/types-from-types.html",
              note: "Intersections and the type operators used to build brands",
            },
          ],
          body: `Structural typing has a blind spot. In the tool library, a member ID, a tool ID and an email address are all \`string\`, so the checker happily lets you pass a tool ID to a function that expects a member ID. Branded types close that gap, and they pair naturally with a design principle called "parse, don't validate".

## The bug structural typing allows

\`\`\`typescript
// file: plain-ids.ts
export function lend(memberId: string, toolId: string): string {
  return \`\${memberId} borrows \${toolId}\`;
}

const member = "m-104";
const tool = "t-17";
export const swapped = lend(tool, member); // compiles; the arguments are the wrong way round
\`\`\`

Every string fits every \`string\` parameter. Tests might catch this. The type checker never will.

## Branding a primitive

A **branded type** intersects a primitive with a unique marker property that no ordinary value has:

\`\`\`typescript
// file: ids.ts
declare const brand: unique symbol;
type Brand<T, Name extends string> = T & { readonly [brand]: Name };

export type MemberId = Brand<string, "MemberId">;
export type ToolId = Brand<string, "ToolId">;

export function lend(memberId: MemberId, toolId: ToolId): string {
  return \`\${memberId} borrows \${toolId}\`;
}

export function demo(someMember: MemberId, someTool: ToolId): void {
  lend(someMember, someTool); // fine
  // @ts-expect-error a ToolId is not a MemberId
  lend(someTool, someMember);
  // @ts-expect-error a plain string is not a MemberId either
  lend("m-104", someTool);
}
\`\`\`

The marker exists only in the type system. At runtime a \`MemberId\` is an ordinary string: no wrapper object, no cost. \`declare const brand: unique symbol\` creates a type-level symbol that no other code can produce, so the only way to get a \`MemberId\` is a cast. The trick is to make sure that cast happens in exactly one place.

## Parse, don't validate

Compare two ways to check input:

- **Validate**: a function such as \`isValidMemberId(s: string): boolean\`. The caller checks, then carries on with a plain \`string\`. Nothing records that the check happened, so code further along either checks again or trusts that someone did.
- **Parse**: a function such as \`parseMemberId(s: string)\` that returns either a \`MemberId\` or a failure. The *type* of the result records that the check happened.

The principle "parse, don't validate" says: at the boundary of your system, turn unstructured input into precise types once, and let the types carry the proof through the rest of the program.

\`\`\`typescript
// file: parse-ids.ts
import type { MemberId, ToolId } from "./ids";

export type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

const MEMBER_PATTERN = /^m-\\d{3,6}$/;
const TOOL_PATTERN = /^t-\\d{1,6}$/;

export function parseMemberId(input: string): Parsed<MemberId> {
  const trimmed = input.trim().toLowerCase();
  if (!MEMBER_PATTERN.test(trimmed)) return { ok: false, error: \`Not a member ID: "\${input}"\` };
  return { ok: true, value: trimmed as MemberId }; // the only cast to MemberId in the codebase
}

export function parseToolId(input: string): Parsed<ToolId> {
  const trimmed = input.trim().toLowerCase();
  if (!TOOL_PATTERN.test(trimmed)) return { ok: false, error: \`Not a tool ID: "\${input}"\` };
  return { ok: true, value: trimmed as ToolId };
}
\`\`\`

Now consider a form handler. It receives two strings, parses each once, and from then on every function signature says exactly which kind of ID it needs:

\`\`\`typescript
// file: checkout.ts
import { lend } from "./ids";
import { parseMemberId, parseToolId } from "./parse-ids";

export function checkout(rawMember: string, rawTool: string): string {
  const member = parseMemberId(rawMember);
  if (!member.ok) return member.error;
  const tool = parseToolId(rawTool);
  if (!tool.ok) return tool.error;
  return lend(member.value, tool.value);
}
\`\`\`

The \`Parsed<T>\` result is itself a discriminated union (Lesson 5), so \`member.value\` is only reachable after checking \`member.ok\`. The checker forces the error path to be handled.

:::warning Misconception: "a brand validates the value"
A brand is only as trustworthy as its constructor. If code elsewhere writes \`"oops" as MemberId\`, the checker accepts it. Keep the cast inside the parsing function, export only the parser, and treat any other \`as MemberId\` in review as a bug. Some teams add a lint rule for this.
:::

## Where brands are worth it

Brands add friction: every value must come through a parser. Use them where a mix-up is likely and costly:

- **IDs of different entities** that share a format, especially in functions with several ID parameters.
- **Units**: \`Minutes\` versus \`Milliseconds\`, \`Pence\` versus \`Pounds\`.
- **Trusted versus untrusted strings**: \`SanitisedHtml\` versus raw user input.
- **Values with invariants**: a \`NonEmptyString\`, a \`PositiveInteger\`, an \`Email\` that passed your rules.

Do not brand everything. A \`name: string\` that is only displayed does not need a type of its own.

## The boundary, again

This lesson completes the picture from Lesson 1. Types are erased, so data from outside must be checked at runtime. Parsing at the boundary does that check once and records the result in a type, so the inside of your program can rely on the checker instead of repeating defensive checks. Lessons 17 and 19 scale the same idea up to whole JSON payloads.

## Summary

Brand primitives that are easy to mix up. Create branded values only through parsers that return a result union. Parse once at the boundary, then let precise types carry the proof inward.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A request state is modelled as `{ loading: boolean; data?: Tool[]; error?: string }`. A bug report shows a spinner and an error message on screen at the same time.",
            prompt: "Which redesign removes the possibility of that state?",
            options: [
              "Add a comment saying loading and error are exclusive",
              "A union of states, each tagged by a status field",
              "Make every field required and default them to null",
              "Add a runtime check that clears error whenever loading starts",
            ],
            answer: 1,
            feedback: [
              "Comments are not checked; the impossible state can still be built.",
              "Correct. Each state carries only its own fields, so loading-with-error cannot be written down.",
              "Required fields with null still allow every combination of values.",
              "This patches one code path; other code can still build the bad state.",
            ],
            explain: "Discriminated unions make invalid states unrepresentable, instead of relying on every writer to keep flags consistent.",
          },
          {
            type: "debug",
            prompt: "This function compiles, but a new `\"lost\"` loan status added to the union last week is silently shown as \"Returned\". Click the line that defeats exhaustiveness checking.",
            language: "typescript",
            code: `function label(loan: Loan): string {
  switch (loan.status) {
    case "active": return "On loan";
    case "overdue": return "Overdue";
    default: return "Returned";
  }
}`,
            answerLine: 5,
            fix: `    case "returned": return "Returned";
    default: return assertNever(loan);`,
            explain: "A default branch that returns a value handles every remaining case, including new ones. Handle each status explicitly and end with assertNever.",
          },
          {
            type: "single",
            prompt: "Which declaration gives you both a runtime list of categories for a menu and a `Category` union type that stays in sync with it?",
            options: [
              "`type Category = \"power\" | \"garden\"` plus a separate array",
              "An `as const` array plus `(typeof CATEGORIES)[number]`",
              "`enum Category { Power, Garden }` used for both purposes",
              "`const CATEGORIES: string[] = [\"power\", \"garden\"]` and `typeof CATEGORIES`",
            ],
            answer: 1,
            feedback: [
              "Two declarations can drift apart: adding to one does not update the other.",
              "Correct. One line produces the data and, through as const, the exact union type.",
              "An enum is not erasable syntax and its numeric values are opaque in logs and JSON.",
              "The annotation widens to string[], so the derived type is just string.",
            ],
            explain: "Derive types from as-const data so there is a single source of truth.",
          },
          {
            type: "multi",
            prompt: "Which of these are good candidates for branded types? Select all that apply.",
            options: [
              "Member IDs and tool IDs passed to the same functions",
              "Durations in minutes and in milliseconds",
              "A tool's display name shown on a card",
              "HTML that has passed your sanitiser",
              "A union of string literals for button variants",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. Same-format IDs are easy to swap, and the mistake is costly.",
              "Correct. Unit mix-ups are a classic silent bug.",
              "A display-only string has no invariant to protect; a brand adds friction for nothing.",
              "Correct. A brand separates trusted output from raw user input.",
              "A literal union is already a distinct type: TypeScript rejects any other string without a brand.",
            ],
            explain: "Brand primitives that are easy to confuse or that carry an invariant. Leave plain strings plain when nothing depends on them.",
          },
          {
            type: "single",
            prompt: "`const config = { retries: 3 } satisfies { retries: number }`. What is the type of `config.retries`?",
            options: ["`3`", "`number`", "`unknown`", "`readonly 3`"],
            answer: 1,
            feedback: [
              "Without as const, a mutable property widens to number. satisfies does not add as const.",
              "Correct. satisfies keeps the inferred type, and the inferred type of a mutable property is number.",
              "The value's type is known; nothing becomes unknown.",
              "readonly is a property modifier, not part of a value's type, and as const was not used.",
            ],
            explain: "satisfies checks the value but keeps what inference would have produced. Add as const when you also want literal types.",
          },
          {
            type: "order",
            prompt: "Order the steps for handling a member ID typed into a form, following \"parse, don't validate\".",
            items: [
              "Read the raw string from the form field",
              "Pass it to parseMemberId, the only function that creates a MemberId",
              "Show the error and stop if the result has ok set to false",
              "Pass result.value, typed as MemberId, to the domain functions",
            ],
            explain: "Parse once at the boundary, handle failure there, and let the branded type carry the proof inward.",
          },
        ],
      },
    },
    {
      id: "generics",
      title: "Generics",
      summary: "Generic functions and constraints, const type parameters and NoInfer, generic types with defaults, the built-in utility types, and keyof, indexed access and mapped types.",
      lessons: [
        {
          id: "generic-functions-and-constraints",
          title: "Generic functions, constraints and inference control",
          objectives: [
            "Write generic functions that relate input and output types",
            "Constrain type parameters with extends and keyof",
            "Use const type parameters (5.0) and NoInfer (5.4) to control inference",
          ],
          keyTerms: [
            {
              term: "Type parameter",
              definition: "A placeholder type, such as T, filled in for each use of a generic function or type.",
            },
            {
              term: "Constraint",
              definition: "An extends clause stating what a type parameter must at least be.",
            },
            {
              term: "const type parameter",
              definition: "A type parameter declared <const T> that infers literal, readonly types as if the caller wrote as const.",
            },
            {
              term: "NoInfer",
              definition: "A utility type (5.4+) that stops a position from being used to infer a type parameter.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write two generic signatures",
            prompt: `Both functions below work, but they have no types. Write their generic signatures without changing the bodies.

- \`pluck(items, key)\` returns the value of one property from every item. It must accept a readonly array and only keys that the items have.
- \`nextStep(steps, current)\` returns the step after \`current\`, or \`undefined\` after the last one. Only \`steps\` may decide which names are allowed.

The TypeScript compiler checks this exercise. Paste the code into the [TypeScript Playground](https://www.typescriptlang.org/play/), or into a \`.ts\` file in a strict project where you run \`npx tsc --noEmit\`. You are done when no errors are left and nothing below the \`Checks\` line has changed.

\`\`\`typescript
export function pluck(items, key) {
  return items.map((item) => item[key]);
}

export function nextStep(steps, current) {
  return steps[steps.indexOf(current) + 1];
}

// Checks: do not change anything below this line.
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;
type Tool = { id: string; name: string; watts: number };
declare const tools: readonly Tool[];

const names = pluck(tools, "name");
const watts = pluck(tools, "watts");
const next = nextStep(["reserve", "collect", "return"], "reserve");
export type Checks = [
  Expect<Equal<typeof names, string[]>>,
  Expect<Equal<typeof watts, number[]>>,
  Expect<Equal<typeof next, "reserve" | "collect" | "return" | undefined>>,
];
// @ts-expect-error "colect" is not one of the steps
nextStep(["reserve", "collect", "return"], "colect");
\`\`\`

When it compiles, add one test of your own at the end: call \`pluck\` with a misspelt key, directly below a \`// @ts-expect-error\` comment. Then paste your code below and compare it with the model.`,
            guidance: `No errors in the compiler means the signatures link the right types. Then check:

- \`pluck\` has two type parameters: \`T\` for the item and \`K extends keyof T\` for the key. The result is \`T[K][]\`, so \`"name"\` gives \`string[]\` and \`"watts"\` gives \`number[]\`. With \`key: keyof T\` alone, both would be \`(string | number)[]\`.
- \`nextStep\` wraps \`current\` in \`NoInfer\`. Without it, \`"colect"\` joins the union and the typo compiles.
- Your own test has a real error below the comment. Correct the spelling for a moment: the compiler should report an unused \`@ts-expect-error\`. That shows the test can fail.
- You used no \`any\` and no \`as\`.`,
            modelAnswer: `\`\`\`typescript
export function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

export function nextStep<S extends string>(steps: readonly S[], current: NoInfer<S>): S | undefined {
  return steps[steps.indexOf(current) + 1];
}

// At the end of the file:
// @ts-expect-error "wats" is not a key of Tool
pluck(tools, "wats");
\`\`\``,
          },
          check: [
            {
              type: "single",
              prompt: "`function wrap<T>(value: T): { value: unknown }` has a type parameter. What is wrong with it?",
              options: [
                "T must be constrained before it can be used",
                "T appears once, so it relates nothing",
                "Generic functions must declare a return type",
                "The caller must always pass T explicitly",
              ],
              answer: 1,
              feedback: [
                "Constraints are optional; they are needed only to use properties of T.",
                "Correct. The return type does not mention T, so callers gain nothing over `value: unknown`. Return `{ value: T }` instead.",
                "Return types of generic functions can be inferred like any other.",
                "T is inferred from the argument; explicit type arguments are rarely needed.",
              ],
              explain: "A type parameter should appear in at least two positions. Otherwise it connects nothing and adds only noise.",
            },
            {
              type: "single",
              prompt: "`setDefault<S extends string>(allowed: S[], fallback: S)`. Calling it with `([\"a\", \"b\"], \"c\")` compiles. What fixes this?",
              options: [
                "Change the constraint to `S extends \"a\" | \"b\"`",
                "Type the fallback parameter as `NoInfer<S>`",
                "Add a const modifier to the S type parameter",
                "Annotate the fallback parameter as a string",
              ],
              answer: 1,
              feedback: [
                "That hard-codes one set of values and breaks the function for every other caller.",
                "Correct. S is then inferred only from allowed, and fallback is checked against it.",
                "const keeps literals but still infers S from both arguments, so \"c\" joins the union.",
                "A plain string accepts \"c\" as well, and loses the link to allowed.",
              ],
              explain: "When a parameter should be checked against a type parameter rather than help infer it, wrap it in NoInfer (TypeScript 5.4+).",
            },
          ],
          takeaways: [
            "A useful type parameter links at least two positions.",
            "Constrain with extends to use properties; keep the full type T flowing through.",
            "`<const T>` gives literal inference without callers writing as const.",
            "`NoInfer<T>` chooses which argument decides a type parameter.",
          ],
          resources: [
            {
              title: "Generics",
              url: "https://www.typescriptlang.org/docs/handbook/2/generics.html",
              note: "Generic functions, constraints and type parameters in constraints",
            },
            {
              title: "TypeScript 5.0 release notes",
              url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html",
              note: "const type parameters",
            },
            {
              title: "TypeScript 5.4 release notes",
              url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-4.html",
              note: "The NoInfer utility type",
            },
          ],
          body: `A **generic** function has type parameters: placeholders that are filled in each time the function is called. Generics let one function work with many types while keeping the relationship between its inputs and outputs. That last part is the point. A generic that does not connect anything is just a complicated way to write \`unknown\`.

## Why not unknown or any?

\`\`\`typescript
// file: why-generics.ts
function firstUnknown(items: readonly unknown[]): unknown {
  return items[0];
}

function firstOf<T>(items: readonly T[]): T | undefined {
  return items[0];
}

const a = firstUnknown(["drill", "ladder"]); // unknown: the caller has to narrow again
const b = firstOf(["drill", "ladder"]); // string | undefined
const c = firstOf([3, 7]); // number | undefined

// @ts-expect-error unknown cannot be used as a string without narrowing
a.toUpperCase();

export { b, c };
\`\`\`

\`firstUnknown\` is safe but useless: the information that the array held strings is lost. \`firstOf<T>\` links the element type of the input to the return type. TypeScript **infers** \`T\` from the argument, so callers almost never write \`firstOf<string>(...)\` themselves.

A quick test of whether a type parameter earns its place: does it appear in at least two positions (two parameters, or a parameter and the return type)? If \`T\` appears only once, it is not relating anything, and a plain type would do.

## Constraints

Inside a generic function, you can only do with a \`T\` what is valid for *every* possible \`T\`. To use a property, constrain the parameter with \`extends\`:

\`\`\`typescript
// file: constraints.ts
interface HasId {
  id: string;
}

export function byId<T extends HasId>(items: readonly T[]): Map<string, T> {
  return new Map(items.map((item) => [item.id, item]));
}

const tools = byId([{ id: "t-1", name: "Drill", watts: 650 }]);
export const drill = tools.get("t-1"); // { id: string; name: string; watts: number } | undefined

// @ts-expect-error numbers do not have an id property
byId([1, 2, 3]);

export function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

export const watts = getProp({ id: "t-1", watts: 650 }, "watts"); // number
// @ts-expect-error "colour" is not a key of the object
getProp({ id: "t-1", watts: 650 }, "colour");
\`\`\`

The constraint says "at least this shape". Because \`T\` is still the full type of each item, \`drill\` keeps its \`name\` and \`watts\`. A function typed \`(items: HasId[]) => Map<string, HasId>\` would have thrown that away.

\`getProp\` shows two type parameters working together: \`K\` must be a key of \`T\`, and the return type \`T[K]\` is the type of that particular property. You will meet \`keyof\` and indexed access types properly in Lesson 12.

## const type parameters

:::note Version note
TypeScript 5.0 added \`const\` type parameters. Writing \`<const T>\` asks for const-like inference, as if the caller had written \`as const\`, without the caller having to remember it. Source: [TypeScript 5.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-0.html).
:::

\`\`\`typescript
// file: const-params.ts
function defineSteps<const T extends readonly string[]>(steps: T): T {
  return steps;
}

export const steps = defineSteps(["reserve", "collect", "return"]);
// readonly ["reserve", "collect", "return"]

export type Step = (typeof steps)[number]; // "reserve" | "collect" | "return"

function looseSteps<T extends readonly string[]>(steps: T): T {
  return steps;
}
const loose = looseSteps(["reserve", "collect"]);
// @ts-expect-error without const, the literals widen to string[]
export const exact: readonly ["reserve", "collect"] = loose;
\`\`\`

Prefer a \`readonly\` array constraint with \`const\` type parameters. In TypeScript 5.0, a mutable \`string[]\` constraint defeated the const inference. Current versions keep the literals but infer a mutable tuple, and a mutable constraint also rejects any readonly array a caller already has.

## NoInfer: choosing where inference comes from

Sometimes a type parameter appears in two places, and you want only one of them to decide what it is.

:::note Version note
\`NoInfer<T>\` arrived in TypeScript 5.4. It marks a position that should not be used as an inference site, so \`T\` is inferred from the other positions and then checked here. Source: [TypeScript 5.4 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-4.html).
:::

\`\`\`typescript
// file: no-infer.ts
function pickStatus<S extends string>(allowed: readonly S[], fallback: NoInfer<S>): S {
  return allowed[0] ?? fallback;
}

export const ok = pickStatus(["active", "suspended"], "active");

// @ts-expect-error "archived" is not one of the allowed statuses
pickStatus(["active", "suspended"], "archived");

function pickLoose<S extends string>(allowed: readonly S[], fallback: S): S {
  return allowed[0] ?? fallback;
}
export const surprising = pickLoose(["active", "suspended"], "archived"); // S widened to include "archived"
\`\`\`

Without \`NoInfer\`, the checker infers \`S\` from *both* arguments, so a typo in \`fallback\` silently becomes one more allowed status. With it, \`S\` comes from \`allowed\` alone, and the fallback is checked against that.

## Habits for readable generics

- Let callers rely on inference. If they regularly need to write explicit type arguments, the signature is probably fighting them.
- Name parameters for meaning when there is more than one: \`TItem\`, \`TKey\`, or short names like \`K\` and \`V\` where the convention is clear.
- Constrain as little as possible, but as much as needed.
- Put type parameters on the function that needs them, not on an outer object, so each call infers afresh.

## Summary

Generics connect types across a function's inputs and outputs. Constrain them to use properties, let inference fill them in, and reach for \`const\` type parameters and \`NoInfer\` when you need to control *how* that inference behaves.`,
        },
        {
          id: "generic-types-and-defaults",
          title: "Generic types, defaults and typed protocols",
          objectives: [
            "Declare generic interfaces and type aliases for reusable shapes",
            "Give type parameters sensible defaults",
            "Type a protocol such as an event emitter from a single event map",
          ],
          keyTerms: [
            {
              term: "Generic type",
              definition: "An interface, type alias or class with type parameters, such as Page<T>.",
            },
            {
              term: "Default type parameter",
              definition: "A type used when a generic type is written without that argument, as in Result<T, E = Error>.",
            },
            {
              term: "Event map",
              definition: "An object type linking each event name to the type of its payload.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "The runtime half of a typed emitter",
            prompt: `The TypeScript interface is \`Emitter<Events>\` with \`on(name, listener)\` returning an unsubscribe function, and \`emit(name, payload)\`. Write \`createEmitter()\` in JavaScript.

- \`on\` registers a listener for one event name and returns a function that removes it.
- \`emit\` calls every listener for that name with the payload, in the order they were added, and returns the number of listeners called.
- Emitting a name with no listeners returns 0 and does not throw.`,
            starter: `function createEmitter() {
  const listeners = {};
  return {
    on(name, listener) {
      listeners[name] = listener;
    },
    emit(name, payload) {
      listeners[name](payload);
    },
  };
}
`,
            solution: `function createEmitter() {
  const listeners = new Map();
  return {
    on(name, listener) {
      const list = listeners.get(name) ?? [];
      list.push(listener);
      listeners.set(name, list);
      return () => {
        const current = listeners.get(name) ?? [];
        listeners.set(name, current.filter((l) => l !== listener));
      };
    },
    emit(name, payload) {
      const list = [...(listeners.get(name) ?? [])];
      for (const listener of list) listener(payload);
      return list.length;
    },
  };
}
`,
            tests: [
              {
                name: "a listener receives the payload",
                check: "(() => { const bus = createEmitter(); let got; bus.on(\"returned\", (p) => { got = p.toolId; }); bus.emit(\"returned\", { toolId: \"t-1\" }); return got === \"t-1\"; })()",
              },
              {
                name: "several listeners run in order",
                check: "(() => { const bus = createEmitter(); const log = []; bus.on(\"x\", () => log.push(1)); bus.on(\"x\", () => log.push(2)); bus.emit(\"x\", null); return log.join() === \"1,2\"; })()",
              },
              {
                name: "emit returns the number of listeners called",
                check: "(() => { const bus = createEmitter(); bus.on(\"x\", () => {}); bus.on(\"x\", () => {}); return bus.emit(\"x\", 1) === 2; })()",
              },
              {
                name: "emitting with no listeners returns 0",
                check: "createEmitter().emit(\"nothing\", 1) === 0",
              },
              {
                name: "unsubscribe removes only that listener",
                check: "(() => { const bus = createEmitter(); const log = []; const off = bus.on(\"x\", () => log.push(\"a\")); bus.on(\"x\", () => log.push(\"b\")); off(); bus.emit(\"x\", 1); return log.join() === \"b\"; })()",
              },
              {
                name: "events are kept separate",
                check: "(() => { const bus = createEmitter(); let n = 0; bus.on(\"a\", () => n++); bus.emit(\"b\", 1); return n === 0; })()",
              },
            ],
            hints: [
              "Store an array of listeners per name, for example in a Map.",
              "The unsubscribe function can filter the listener out of its array.",
              "Copy the array before looping in emit, so a listener that unsubscribes does not disturb the loop.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "`type Result<T, E = Error> = ...`. What is `Result<string>`?",
              options: [
                "A type error: E must always be supplied",
                "A Result whose error type is unknown",
                "A Result whose error type is Error",
                "A Result whose error type is string",
              ],
              answer: 2,
              feedback: [
                "A defaulted parameter may be omitted, just like a default function argument.",
                "The default is Error, not unknown.",
                "Correct. The omitted parameter takes its default.",
                "string fills T, the success type. E falls back to its default.",
              ],
              explain: "Default type parameters are used when the argument is left out. They must come after required parameters.",
            },
          ],
          takeaways: [
            "Interfaces, type aliases and classes can be generic; write their arguments in annotations.",
            "Default type parameters cover the common case and must come last.",
            "One event map can type every method of a protocol such as an emitter.",
            "Keep necessary casts inside small implementations behind precise public types.",
          ],
          resources: [
            {
              title: "Generics: generic types and defaults",
              url: "https://www.typescriptlang.org/docs/handbook/2/generics.html",
              note: "Generic interfaces, classes and parameter defaults",
            },
          ],
          body: `Functions are not the only things that can take type parameters. Interfaces, type aliases and classes can too. Generic types are how you describe containers and protocols once, such as a page of results, a cache, or an event bus, and then reuse them for every kind of data that flows through them.

## Generic type aliases and interfaces

\`\`\`typescript
// file: page.ts
export interface Page<T> {
  items: readonly T[];
  nextCursor: string | null;
  total: number;
}

export type Loaded<T> =
  | { status: "loading" }
  | { status: "ready"; data: T }
  | { status: "failed"; message: string };

interface Tool {
  id: string;
  name: string;
}

export const toolPage: Page<Tool> = {
  items: [{ id: "t-1", name: "Drill" }],
  nextCursor: null,
  total: 1,
};

export function countReady<T>(state: Loaded<Page<T>>): number {
  return state.status === "ready" ? state.data.items.length : 0;
}
\`\`\`

Unlike generic functions, generic *types* are not inferred where they are used as annotations: you write \`Page<Tool>\` explicitly. Inference still happens when a generic function returns one, as \`countReady\` shows by accepting any \`Loaded<Page<T>>\`.

\`Loaded<T>\` combines two ideas from earlier lessons: it is a discriminated union, and it is generic. Almost every app needs some version of it for data that arrives asynchronously.

## Default type parameters

A type parameter can have a default, used when the type is written without that argument:

\`\`\`typescript
// file: defaults.ts
export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export type ParseResult = Result<number>; // error type is Error
export type LookupResult = Result<number, "not-found" | "forbidden">;

export function divide(a: number, b: number): Result<number, "divide-by-zero"> {
  return b === 0 ? { ok: false, error: "divide-by-zero" } : { ok: true, value: a / b };
}

export interface ApiError<Code extends string = string> {
  code: Code;
  message: string;
}
export const generic: ApiError = { code: "anything", message: "ok" };
// @ts-expect-error "teapot" is not one of the codes this ApiError allows
export const specific: ApiError<"rate-limited" | "offline"> = { code: "teapot", message: "no" };
\`\`\`

Defaults work like default function arguments: required parameters first, defaulted ones last. A default can refer to earlier parameters (\`<T, K extends keyof T = keyof T>\`), and a constraint plus a default is common: "any string code, unless you say which".

Use defaults for the *common* case. If most uses of a type override the default, it is the wrong default.

Defaults also help when you add a type parameter to a type that is already used widely. If \`Result<T>\` gains an error parameter, giving it a default of \`Error\` means every existing \`Result<User>\` keeps compiling, and only the code that wants a precise error type has to change. That makes defaults a useful tool for evolving shared types without a large, risky refactor.

## A typed event emitter

Here is a generic type doing real work. An event map links each event name to its payload type, and the emitter uses that map in every method:

\`\`\`typescript
// file: emitter.ts
type Listener<P> = (payload: P) => void;

export interface Emitter<Events extends Record<string, unknown>> {
  on<K extends keyof Events>(name: K, listener: Listener<Events[K]>): () => void;
  emit<K extends keyof Events>(name: K, payload: Events[K]): void;
}

export function createEmitter<Events extends Record<string, unknown>>(): Emitter<Events> {
  const listeners = new Map<keyof Events, Set<Listener<never>>>();
  return {
    on(name, listener) {
      const set = listeners.get(name) ?? new Set();
      set.add(listener as Listener<never>);
      listeners.set(name, set);
      return () => {
        set.delete(listener as Listener<never>);
      };
    },
    emit(name, payload) {
      for (const listener of listeners.get(name) ?? []) (listener as Listener<typeof payload>)(payload);
    },
  };
}

type LibraryEvents = {
  borrowed: { toolId: string; memberId: string };
  returned: { toolId: string };
};

const bus = createEmitter<LibraryEvents>();
bus.on("borrowed", (e) => console.log(e.memberId)); // e is { toolId; memberId }
bus.emit("returned", { toolId: "t-1" });
// @ts-expect-error a returned event has no memberId
bus.emit("returned", { toolId: "t-1", memberId: "m-1" });
// @ts-expect-error "lost" is not an event name
bus.on("lost", () => {});

export { bus };
\`\`\`

The public interface is fully typed: names are checked, payloads match their name, and listeners receive the right type without annotations. Inside \`createEmitter\`, the implementation stores listeners of different payload types in one map, which the type system cannot describe precisely, so it uses a few contained casts.

Declare the event map with \`type\`, not \`interface\`. An interface can be reopened, so it has no implicit index signature and does not satisfy \`Record<string, unknown>\` (TS2344).

:::tip Typed outside, pragmatic inside
This is a common and healthy pattern. A small implementation uses casts that are easy to check by reading, and in exchange every caller gets precise types. The opposite trade (an untyped public API with a beautifully typed implementation) helps nobody.
:::

## Generic classes

Classes can take type parameters too, for example \`class Cache<K, V>\`. The same rules apply: the parameters are fixed when an instance is created (\`new Cache<string, Tool>()\`, or inferred from constructor arguments). In modern TypeScript codebases, generic functions returning objects, like \`createEmitter\`, are at least as common as generic classes, and they avoid questions about \`this\`.

## Summary

Generic types describe reusable shapes: pages, loading states, results, emitters. Write their arguments explicitly in annotations, give type parameters sensible defaults, and keep any unavoidable casts inside small, well-tested implementations behind precise public types.`,
        },
        {
          id: "utility-types",
          title: "The built-in utility types",
          objectives: [
            "Reshape object types with Partial, Required, Pick, Omit, Readonly and Record",
            "Filter unions with Exclude, Extract and NonNullable",
            "Derive types from functions with Parameters, ReturnType and Awaited",
            "Decide when deriving a type couples things that should stay separate",
          ],
          keyTerms: [
            {
              term: "Utility type",
              definition: "A generic type in the standard library that transforms another type.",
            },
            {
              term: "Indexed access type",
              definition: "T[K]: the type of property K of type T.",
            },
            {
              term: "Derived type",
              definition: "A type computed from another, so it updates when the source changes.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the utility type to the result",
            prompt: "Given `interface Tool { id: string; name: string; notes?: string }` and `type Status = \"active\" | \"returned\" | \"lost\"`, match each type to what it produces.",
            pairs: [
              ["Partial<Tool>", "Every Tool property optional"],
              ["Pick<Tool, \"id\" | \"name\">", "An object with only id and name"],
              ["Required<Tool>", "notes becomes a required string"],
              ["Exclude<Status, \"lost\">", "\"active\" | \"returned\""],
              ["Awaited<Promise<Tool[]>>", "Tool[]"],
              ["Record<Status, number>", "An object with a number for every status"],
            ],
            explain: "Partial, Required and Pick reshape object types, Exclude filters a union, Awaited unwraps a promise, and Record builds an object from a set of keys.",
          },
          check: [
            {
              type: "single",
              prompt: "A developer writes `Omit<Tool, \"idd\">` by mistake. What happens?",
              options: [
                "A compile error: idd is not a key of Tool",
                "The type equals Tool: nothing is omitted",
                "The type becomes never",
                "The id property is omitted after all",
              ],
              answer: 1,
              feedback: [
                "Omit's key parameter accepts any string-like key, so there is no error. Pick would report it.",
                "Correct. The typo silently omits nothing. A StrictOmit with `K extends keyof T` catches it.",
                "Omit always produces an object type; an unknown key simply matches nothing.",
                "Keys are matched exactly; idd does not match id.",
              ],
              explain: "Omit's keys are not constrained to keyof T. Pick's are. Watch for silent typos with Omit.",
            },
            {
              type: "scenario",
              scenario: "A sign-up form stores the deposit as text in pounds, such as \"12.50\". The API's `Tool` type stores `depositPence: number`. A colleague proposes `type ToolForm = Partial<Tool>` so the form type stays in sync with the API.",
              prompt: "What is the best response?",
              options: [
                "Agree: deriving it keeps both types in sync",
                "Use `Required<Tool>` so no form field is forgotten",
                "Declare the form type separately from Tool",
                "Use `Pick<Tool, \"depositPence\">` for the deposit field",
              ],
              answer: 2,
              feedback: [
                "The form and the API already disagree about the deposit's unit and type; deriving one from the other couples them falsely.",
                "Required changes optionality, not the field's type or unit.",
                "Correct. The shapes have different reasons to change, so the form deserves its own type and an explicit conversion.",
                "That keeps the number type the form does not hold, so the mismatch remains.",
              ],
              explain: "Derive a type only when it should change whenever its source changes. Similar-looking shapes with different meanings should be declared separately.",
            },
          ],
          takeaways: [
            "Utility types keep derived shapes in sync with their source.",
            "Name composed utility types that are used in more than one place.",
            "Omit does not check its keys; Pick does.",
            "Derive only when two types should change together.",
          ],
          resources: [
            {
              title: "Utility Types",
              url: "https://www.typescriptlang.org/docs/handbook/utility-types.html",
              note: "Reference for every built-in utility type",
            },
          ],
          body: `TypeScript ships a set of generic **utility types** that transform one type into another. They save you from redeclaring near-identical shapes, and more importantly, they keep derived types in sync with the type they come from. If \`Tool\` gains a field, \`Partial<Tool>\` and \`Omit<Tool, "id">\` gain it too. If a field's type changes, every \`Pick\` that includes the field follows.

## A domain type to transform

\`\`\`typescript
// file: tool.ts
export interface Tool {
  id: string;
  name: string;
  category: "power" | "garden" | "hand";
  depositPence: number;
  notes?: string;
}
\`\`\`

## Reshaping objects

\`\`\`typescript
// file: reshaping.ts
import type { Tool } from "./tool";

// Every property optional: a patch for an update form.
export type ToolPatch = Partial<Omit<Tool, "id">>;

// Every property required, including notes.
export type CompleteTool = Required<Tool>;

// Only some properties: a list row.
export type ToolRow = Pick<Tool, "id" | "name" | "category">;

// Everything except some properties: data for creating a tool before it has an id.
export type NewTool = Omit<Tool, "id">;

// Nothing writable: a value from the store.
export type FrozenTool = Readonly<Tool>;

export function applyPatch(tool: Tool, patch: ToolPatch): Tool {
  return { ...tool, ...patch };
}

// @ts-expect-error the id cannot be changed through a patch
applyPatch({ id: "t-1", name: "Drill", category: "power", depositPence: 2000 }, { id: "t-2" });
\`\`\`

These compose: \`Partial<Omit<Tool, "id">>\` reads as "an object with any subset of Tool's fields, except id". Composition is where utility types shine, and also where they can become unreadable. If a derived type is used in several places, give it a name, as above, rather than repeating the expression.

:::warning Omit does not check its keys
\`Omit<Tool, "idd">\` is not an error: \`Omit\` accepts any string key, so a typo silently omits nothing. \`Pick\` does check, because its keys are constrained to \`keyof Tool\`. If you rely heavily on \`Omit\`, some teams define a stricter version: \`type StrictOmit<T, K extends keyof T> = Omit<T, K>\`.
:::

## Building objects from keys

\`Record<K, V>\` builds an object type with keys \`K\` and values \`V\`. With a finite union of keys, it requires all of them:

\`\`\`typescript
// file: record.ts
import type { Tool } from "./tool";

export const depositByCategory: Record<Tool["category"], number> = {
  power: 2000,
  garden: 500,
  hand: 0,
};

// @ts-expect-error the "hand" category is missing
export const incomplete: Record<Tool["category"], number> = { power: 2000, garden: 500 };
\`\`\`

\`Tool["category"]\` is an **indexed access type**: the type of the \`category\` property. Deriving keys from the domain type means adding a category is a compile error in every table that forgets it.

## Working with unions

Three utilities filter or adjust union types:

\`\`\`typescript
// file: unions.ts
type Status = "active" | "overdue" | "returned" | "lost";

export type OpenStatus = Exclude<Status, "returned" | "lost">; // "active" | "overdue"
export type ClosedStatus = Extract<Status, "returned" | "lost">; // "returned" | "lost"
export type MaybeNote = NonNullable<string | null | undefined>; // string

type Event =
  | { type: "borrowed"; toolId: string }
  | { type: "returned"; toolId: string }
  | { type: "lost"; toolId: string; feePence: number };

export type LostEvent = Extract<Event, { type: "lost" }>; // the whole union member
\`\`\`

\`Extract<Event, { type: "lost" }>\` is especially handy with discriminated unions: it pulls out the member with a given tag, so you can type a handler for one case without redeclaring it.

\`Exclude\` and \`Extract\` work on each member of a union separately, which is why they can pick members out one by one. Lesson 13 explains the rule behind this, called distribution. For now, remember that they filter unions, while \`Omit\` and \`Pick\` reshape a single object type. Using \`Omit\` on a union is a classic surprise: it flattens the union into one object with only the shared keys.

## Working with functions and promises

\`\`\`typescript
// file: functions.ts
export async function fetchTool(id: string, signal?: AbortSignal) {
  const res = await fetch(\`/api/tools/\${id}\`, signal ? { signal } : {});
  return { id, ok: res.ok };
}

export type FetchToolArgs = Parameters<typeof fetchTool>; // [id: string, signal?: AbortSignal]
export type FetchToolReturn = ReturnType<typeof fetchTool>; // Promise<{ id: string; ok: boolean }>
export type FetchedTool = Awaited<ReturnType<typeof fetchTool>>; // { id: string; ok: boolean }
\`\`\`

\`Parameters\` and \`ReturnType\` let you derive types from a function you do not control, such as one from a library that does not export its types. \`Awaited\` unwraps promises, including nested ones, the way \`await\` does. Lesson 18 returns to it.

## When not to use them

Utility types derive one shape from another. That is right when the two shapes *should* change together. It is wrong when they only happen to look alike today. A form's field values and the API's \`Tool\` may diverge (the form holds the deposit as text in pounds, the API in pence), and deriving one from the other couples them falsely. Ask: "If this source type changes, should this type change too?" If not, declare it separately.

## Summary

Use \`Partial\`, \`Required\`, \`Pick\`, \`Omit\`, \`Readonly\` and \`Record\` to reshape objects, \`Exclude\`, \`Extract\` and \`NonNullable\` to filter unions, and \`Parameters\`, \`ReturnType\` and \`Awaited\` to derive types from functions. Name composed types, watch out for unchecked \`Omit\` keys, and derive only when the types really belong together.`,
        },
        {
          id: "keyof-indexed-mapped-types",
          title: "keyof, indexed access and mapped types",
          objectives: [
            "Use keyof and indexed access types to refer to properties safely",
            "Write mapped types with modifiers",
            "Rename and filter keys with as clauses",
          ],
          keyTerms: [
            {
              term: "keyof",
              definition: "A type operator giving the union of a type's property names.",
            },
            {
              term: "Mapped type",
              definition: "A type that builds properties by iterating over a union of keys: { [K in Keys]: ... }.",
            },
            {
              term: "Key remapping",
              definition: "An as clause in a mapped type that renames keys or drops them by mapping to never.",
            },
            {
              term: "Modifier",
              definition: "readonly or ?, which a mapped type can add with + or remove with -.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write four mapped types",
            prompt: `Replace each \`unknown\` with a mapped type. They go from easy to harder.

1. \`Nullable<T>\`: every property also accepts \`null\`.
2. \`Draft<T>\`: every property is optional and can be written, even if it was \`readonly\`.
3. \`Setters<T>\`: each property becomes a method, so \`email: string\` gives \`setEmail: (value: string) => void\`.
4. \`StringKeys<T>\`: keep only the properties whose type is \`string\`.

The TypeScript compiler checks this exercise. Paste the code into the [TypeScript Playground](https://www.typescriptlang.org/play/), or into a \`.ts\` file in a strict project where you run \`npx tsc --noEmit\`. You are done when no errors are left and nothing below the \`Checks\` line has changed.

\`\`\`typescript
export type Nullable<T> = unknown;
export type Draft<T> = unknown;
export type Setters<T> = unknown;
export type StringKeys<T> = unknown;

// Checks: do not change anything below this line.
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;
type Member = { readonly id: string; name: string; maxLoans: number };
type Contact = { email: string; phone: string; visits: number };
export type Checks = [
  Expect<Equal<Nullable<Contact>, { email: string | null; phone: string | null; visits: number | null }>>,
  Expect<Equal<Draft<Member>, { id?: string; name?: string; maxLoans?: number }>>,
  Expect<
    Equal<
      Setters<Contact>,
      { setEmail: (value: string) => void; setPhone: (value: string) => void; setVisits: (value: number) => void }
    >
  >,
  Expect<Equal<StringKeys<Contact>, { email: string; phone: string }>>,
];
\`\`\`

Then paste your four types below and compare them with the model.`,
            guidance: `No errors in the compiler means all four types are exactly right. If one is still failing, use these prompts:

- \`Nullable\` keeps the keys and changes only the property type: \`T[K] | null\`.
- \`Draft\` needs two modifiers: \`-readonly\` before the key and \`?\` after it. \`Partial<T>\` alone keeps \`readonly\` on \`id\`.
- \`Setters\` renames keys with an \`as\` clause, like \`Getters\` in the lesson, and takes the value as a parameter instead of returning it.
- \`StringKeys\` maps unwanted keys to \`never\` in the \`as\` clause. Mapping the property type to \`never\` would leave the key in place.`,
            modelAnswer: `\`\`\`typescript
export type Nullable<T> = { [K in keyof T]: T[K] | null };
export type Draft<T> = { -readonly [K in keyof T]?: T[K] };
export type Setters<T> = {
  [K in keyof T as \`set\${Capitalize<string & K>}\`]: (value: T[K]) => void;
};
export type StringKeys<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};
\`\`\``,
          },
          check: [
            {
              type: "code",
              prompt: "Complete the mapped type so it removes `readonly` from every property.",
              language: "text",
              code: "type Mutable<T> = { ____ [K in keyof T]: T[K] };",
              accept: ["-readonly"],
              explain: "Prefixing a modifier with - removes it in a mapped type; + (or no sign) adds it.",
            },
            {
              type: "single",
              prompt: "Why is `Object.keys(obj)` typed as `string[]` rather than `(keyof T)[]`?",
              options: [
                "Object.keys predates TypeScript's keyof operator",
                "An object may have more keys than its type lists",
                "keyof cannot describe string keys of an object",
                "The DOM library overrides the standard typing",
              ],
              answer: 1,
              feedback: [
                "The library typing can change at any time; this one is deliberate.",
                "Correct. Structural typing allows extra properties, so the runtime keys are not guaranteed to be exactly keyof T.",
                "keyof describes string keys perfectly well.",
                "Object.keys is typed in the ECMAScript library, not the DOM library.",
              ],
              explain: "A value of type T can carry properties T does not mention. Claiming its keys are exactly keyof T would be unsound.",
            },
          ],
          takeaways: [
            "keyof T lists property names; T[K] gives property types.",
            "Mapped types build object types key by key, adding or removing readonly and ?.",
            "An as clause renames keys; mapping a key to never removes it.",
            "Object.keys is string[] by design, because objects can have extra keys.",
          ],
          resources: [
            {
              title: "Mapped Types",
              url: "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
              note: "Modifiers and key remapping via as",
            },
            {
              title: "Keyof Type Operator",
              url: "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
              note: "keyof on object types and index signatures",
            },
            {
              title: "Indexed Access Types",
              url: "https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html",
              note: "T[K], including number indexes on arrays",
            },
          ],
          body: `The utility types from the previous lesson are not magic. They are built from three type operators you can use yourself: \`keyof\`, indexed access, and mapped types. Understanding them lets you read library types, and occasionally write a small transformation the built-ins do not cover.

## keyof

\`keyof T\` is the union of the property names of \`T\`:

\`\`\`typescript
// file: keyof.ts
export interface Member {
  id: string;
  name: string;
  maxLoans: number;
}

export type MemberKey = keyof Member; // "id" | "name" | "maxLoans"

export function sortBy<T, K extends keyof T>(items: readonly T[], key: K): T[] {
  return [...items].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));
}

const members: Member[] = [{ id: "m-2", name: "Bo", maxLoans: 3 }];
export const sorted = sortBy(members, "name");
// @ts-expect-error "email" is not a key of Member
sortBy(members, "email");
\`\`\`

\`keyof\` turns a typo in a property name, passed as a string, into a compile error. That is valuable anywhere code refers to properties by name: sorting, table columns, form fields.

There is one subtlety. If a type has a string index signature, such as \`{ [id: string]: number }\`, then \`keyof\` gives \`string | number\`, not a list of names, because JavaScript converts numeric keys to strings. (\`Record<string, number>\` is a mapped type, so its \`keyof\` is just \`string\`.) For an object with known, fixed properties, \`keyof\` is exactly the union of those names, which is what makes it so useful for catching typos.

## Indexed access types

\`T[K]\` is the type of property \`K\` of \`T\`. \`K\` can be a union, in which case you get the union of those property types.

\`\`\`typescript
// file: indexed-access.ts
import type { Member } from "./keyof";

export type MemberName = Member["name"]; // string
export type IdOrLimit = Member["id" | "maxLoans"]; // string | number
export type AnyMemberValue = Member[keyof Member]; // string | number

const STATUSES = ["active", "suspended"] as const;
export type Status = (typeof STATUSES)[number]; // "active" | "suspended"
\`\`\`

You have already used \`(typeof X)[number]\` to turn an \`as const\` array into a union. Now you can read it: \`typeof X\` is the tuple type, and \`number\` indexes every element.

## Mapped types

A **mapped type** iterates over a union of keys and produces a property for each one. Its syntax looks like an index signature with \`in\`:

\`\`\`typescript
// file: mapped.ts
import type { Member } from "./keyof";

// A home-made Partial: every key of T, made optional.
export type MyPartial<T> = { [K in keyof T]?: T[K] };

// Every field of a form becomes a string, plus an error message per field.
export type FormValues<T> = { [K in keyof T]: string };
export type FormErrors<T> = { [K in keyof T]?: string };

export const errors: FormErrors<Member> = { maxLoans: "Must be between 1 and 10" };

// Modifiers can be added (+) or removed (-).
export type Mutable<T> = { -readonly [K in keyof T]: T[K] };
export type Filled<T> = { [K in keyof T]-?: T[K] };
\`\`\`

\`Partial\`, \`Required\`, \`Readonly\`, \`Pick\` and \`Record\` in the standard library are all mapped types defined this way.

## Key remapping with as

A mapped type can rename keys with an \`as\` clause. Combined with template literal types (covered fully in Lesson 14), this lets you derive a whole API from a data type:

\`\`\`typescript
// file: remapping.ts
import type { Member } from "./keyof";

export type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

export type MemberGetters = Getters<Member>;
// { getId: () => string; getName: () => string; getMaxLoans: () => number }

// Remapping to never removes a key: keep only number-valued properties.
export type NumericKeys<T> = {
  [K in keyof T as T[K] extends number ? K : never]: T[K];
};
export type MemberNumbers = NumericKeys<Member>; // { maxLoans: number }

export function toGetters<T extends object>(obj: T): Getters<T> {
  const out: Record<string, () => unknown> = {};
  for (const key of Object.keys(obj) as Array<keyof T & string>) {
    out[\`get\${key.charAt(0).toUpperCase()}\${key.slice(1)}\`] = () => obj[key];
  }
  return out as Getters<T>;
}

const g = toGetters({ id: "m-1", name: "Ada", maxLoans: 4 });
export const limit: number = g.getMaxLoans(); // 4

export function misuse(): unknown {
  // @ts-expect-error there is no getEmail on this object
  return g.getEmail();
}
\`\`\`

\`string & K\` is needed because \`keyof T\` can include \`number\` and \`symbol\` keys, and \`Capitalize\` only accepts strings. Remapping a key to \`never\` drops it, which is how \`NumericKeys\` filters properties by their value type.

Notice the shape of \`toGetters\` again: a precise public type, and a small implementation that needs a cast, because the type system cannot follow string concatenation at runtime. That function needs a unit test that checks the generated getter names. In this lesson's exercise you write the type side: four mapped types, including one that renames keys and one that filters them.

:::warning Misconception: "Object.keys returns keyof T"
\`Object.keys(obj)\` is typed as \`string[]\`, not \`(keyof T)[]\`, and that is deliberate. Structural typing means an object can have *more* properties than its type mentions (Lesson 1), so claiming the keys are exactly \`keyof T\` would be a lie. The cast in \`toGetters\` is acceptable because the function only reads values for keys it found on the object itself.
:::

## Summary

\`keyof\` gives property names, \`T[K]\` gives property types, and mapped types build new object types key by key, with modifiers and \`as\` remapping. Use them to keep derived types linked to their source, and keep the runtime code that matches them small and tested.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "`function byId<T extends { id: string }>(items: T[]): Map<string, T>`. A caller passes tools with id, name and watts. What does `.get(\"t-1\")` return?",
            options: [
              "`{ id: string } | undefined`",
              "The full tool type, or undefined",
              "`unknown`",
              "`T | undefined` left unresolved",
            ],
            answer: 1,
            feedback: [
              "The constraint is a minimum, not the result: T is the full element type.",
              "Correct. T is inferred as the whole tool type, so name and watts are kept.",
              "The element type is known, so nothing degrades to unknown.",
              "At the call site T is inferred, so the result is concrete.",
            ],
            explain: "A constraint limits what T may be; inference still makes T the precise argument type.",
          },
          {
            type: "fill",
            prompt: "To stop the second parameter of `pick<S extends string>(options: S[], initial: S)` from adding new members to S, type it as `____<S>`.",
            accept: ["NoInfer"],
            explain: "NoInfer (TypeScript 5.4+) excludes that position from inference, so S is decided by options and initial is checked against it.",
          },
          {
            type: "code",
            prompt: "Complete the mapped type so that `Getters<{ name: string }>` is `{ getName: () => string }`.",
            language: "text",
            code: `type Getters<T> = {
  [K in keyof T ____ \`get\${Capitalize<string & K>}\`]: () => T[K];
};`,
            accept: ["as"],
            explain: "An as clause in a mapped type remaps each key. Here a template literal type builds the new name from the old one.",
          },
          {
            type: "multi",
            prompt: "Which of these are mapped types under the hood? Select all that apply.",
            options: ["`Partial<T>`", "`Pick<T, K>`", "`Readonly<T>`", "`ReturnType<F>`", "`Awaited<T>`"],
            answers: [0, 1, 2],
            feedback: [
              "Correct. `{ [P in keyof T]?: T[P] }`.",
              "Correct. `{ [P in K]: T[P] }`.",
              "Correct. `{ readonly [P in keyof T]: T[P] }`.",
              "ReturnType is a conditional type using infer, covered in the next module.",
              "Awaited is a recursive conditional type that unwraps promise-like values, also covered in the next module.",
            ],
            explain: "The object-reshaping utilities are mapped types; ReturnType, Parameters and Awaited are conditional types.",
          },
          {
            type: "scenario",
            scenario: "A team's `Emitter<Events>` interface has typed `on` and `emit` methods, but its implementation stores listeners in one `Map` and needs three casts. A reviewer asks for the casts to be removed even if the public methods must accept `string` names and `unknown` payloads.",
            prompt: "What is the best trade-off?",
            options: [
              "Remove the casts and accept looser public types",
              "Keep the casts inside and test the implementation",
              "Replace the casts with any throughout the file",
              "Split each event into its own emitter instance",
            ],
            answer: 1,
            feedback: [
              "That moves the risk to every caller: names and payloads would no longer be checked anywhere.",
              "Correct. A few contained, tested casts buy precise types for every caller.",
              "any spreads and removes checking inside the implementation too, without improving the public types.",
              "This multiplies objects and wiring to avoid three readable casts.",
            ],
            explain: "Prefer precise public types with small, tested, contained casts over loose types that push mistakes to callers.",
          },
          {
            type: "debug",
            prompt: "This helper should only accept keys that exist on the object. Click the line that lets typos through.",
            language: "typescript",
            code: `function getProp<T>(
  obj: T,
  key: string,
): unknown {
  return obj[key as keyof T];
}`,
            answerLine: 3,
            fix: "  key: keyof T,",
            explain: "Typing the key as string accepts any name. Constrain it to keyof T (ideally as a second type parameter K extends keyof T, returning T[K]).",
          },
        ],
      },
    },
    {
      id: "type-level-programming",
      title: "Type-level programming with restraint",
      summary: "Conditional types and infer, template literal types, choosing between overloads, unions and generics, type predicates and assertion functions, and knowing when type-level cleverness hurts a team.",
      lessons: [
        {
          id: "conditional-types-and-infer",
          title: "Conditional types and infer",
          objectives: [
            "Read conditional types and the infer keyword",
            "Predict how a conditional type distributes over a union",
            "Switch distribution off with a tuple wrapper",
          ],
          keyTerms: [
            {
              term: "Conditional type",
              definition: "A type of the form T extends U ? X : Y, chosen by assignability.",
            },
            {
              term: "infer",
              definition: "A keyword inside an extends clause that captures part of the matched type into a new type variable.",
            },
            {
              term: "Distributive conditional type",
              definition: "A conditional type on a naked type parameter, applied to each member of a union separately.",
            },
            {
              term: "Naked type parameter",
              definition: "A type parameter used on its own in the checked position, not wrapped in a tuple, array or other type.",
            },
          ],
          exercise: {
            type: "predict",
            title: "Predict a distributive result",
            language: "typescript",
            code: `type ToArray<T> = T extends unknown ? T[] : never;
type R = ToArray<"a" | 1>;`,
            prompt: "What is `R`? Write it as TypeScript displays it.",
            accept: ["\"a\"[] | 1[]", "'a'[] | 1[]", "\"a\"[]|1[]", "1[] | \"a\"[]"],
            explain: "T is a naked type parameter, so the conditional type is applied to \"a\" and to 1 separately, giving \"a\"[] | 1[]. With `[T] extends [unknown]` it would be (\"a\" | 1)[] instead.",
          },
          check: [
            {
              type: "single",
              prompt: "`type IsText<T> = T extends string ? \"yes\" : \"no\"`. What is `IsText<never>`?",
              options: ["`\"yes\"`", "`\"no\"`", "`never`", "`\"yes\" | \"no\"`"],
              answer: 2,
              feedback: [
                "never is assignable to everything, so a non-distributive check would say yes. But this one distributes.",
                "The false branch is never evaluated for never in a distributive conditional type.",
                "Correct. never acts as an empty union, so distribution produces an empty result: never.",
                "That would need both branches to apply to some member; never has no members.",
              ],
              explain: "Distributive conditional types map over union members. never has none, so the result is never. Use [T] extends [never] to test for it.",
            },
            {
              type: "code",
              prompt: "Complete the type so `ElementOf<string[]>` is `string`.",
              language: "text",
              code: "type ElementOf<T> = T extends readonly (____ E)[] ? E : never;",
              accept: ["infer"],
              explain: "infer E captures whatever type sits in that position of the match, here the array's element type.",
            },
          ],
          takeaways: [
            "T extends U ? X : Y picks a type by assignability.",
            "infer captures part of a matched type, as in ReturnType and Awaited.",
            "Naked type parameters distribute over unions; [T] extends [U] does not.",
            "Practise reading conditional types step by step; you will read far more than you write.",
          ],
          resources: [
            {
              title: "Conditional Types",
              url: "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
              note: "infer and distributive conditional types",
            },
          ],
          body: `So far, types have described values. **Conditional types** let a type make a decision: "if this type is assignable to that one, produce X, otherwise Y". They are the machinery behind \`ReturnType\`, \`Awaited\`, \`Exclude\` and much of what libraries do with types. You will read them far more often than you write them, so the goal of this lesson is fluent reading.

## The shape of a conditional type

\`\`\`typescript
// file: conditional.ts
type IsText<T> = T extends string ? "text" : "other";

export type A = IsText<"drill">; // "text"
export type B = IsText<42>; // "other"

type ElementOf<T> = T extends readonly (infer E)[] ? E : never;
export type C = ElementOf<string[]>; // string
export type D = ElementOf<readonly [1, 2]>; // 1 | 2
export type E = ElementOf<number>; // never
\`\`\`

\`T extends U ? X : Y\` reads as: "if \`T\` is assignable to \`U\`, the result is \`X\`, otherwise \`Y\`". The \`extends\` here is the same assignability test the checker uses everywhere; it is not class inheritance.

## infer: capturing part of a type

Inside the \`extends\` clause, \`infer E\` declares a new type variable and asks the checker to fill it in from whatever matches that position. \`ElementOf\` above captures the element type of an array.

The standard library builds several utilities this way. Here are home-made versions:

\`\`\`typescript
// file: infer.ts
export type MyReturnType<F> = F extends (...args: never[]) => infer R ? R : never;
export type MyParameters<F> = F extends (...args: infer P) => unknown ? P : never;
export type Unwrap<T> = T extends PromiseLike<infer V> ? Unwrap<V> : T;

function loanCount(memberId: string, includeReturned: boolean): number {
  return memberId.length + (includeReturned ? 1 : 0);
}

export type Count = MyReturnType<typeof loanCount>; // number
export type CountArgs = MyParameters<typeof loanCount>; // [memberId: string, includeReturned: boolean]
export type Deep = Unwrap<Promise<Promise<string>>>; // string

const n: Count = 3;
// @ts-expect-error Count is number, not string
const s: Count = "three";
export { n, s };
\`\`\`

\`Unwrap\` is recursive: if \`T\` is a promise-like value, it unwraps one level and tries again. The built-in \`Awaited\` does the same, with extra care for edge cases.

## Distribution over unions

Here is the rule that surprises people. When the type being checked is a **naked type parameter** (just \`T\`, not wrapped in anything) and you pass a union, the conditional type is applied to each member separately and the results are combined. This is called **distribution**.

\`\`\`typescript
// file: distributive.ts
type ToArray<T> = T extends unknown ? T[] : never;
export type Spread = ToArray<string | number>; // string[] | number[]

type ToArrayWhole<T> = [T] extends [unknown] ? T[] : never;
export type Whole = ToArrayWhole<string | number>; // (string | number)[]

const mixed: Whole = ["drill", 7];
// @ts-expect-error each array in Spread holds only one kind of element
const notMixed: Spread = ["drill", 7];

type MyExclude<T, U> = T extends U ? never : T;
export type Open = MyExclude<"active" | "overdue" | "returned", "returned">; // "active" | "overdue"

export { mixed, notMixed };
\`\`\`

Distribution is what makes \`Exclude\` work. \`MyExclude\` checks each member of the union: members assignable to \`U\` become \`never\`, and \`never\` vanishes from a union, so they disappear. That is the "filtering" you used in Lesson 11.

Wrapping both sides in a one-element tuple, \`[T] extends [U]\`, switches distribution off, because \`[T]\` is no longer a naked type parameter. Use it when you want to test the union as a whole.

:::warning never is an empty union
Because \`never\` behaves like a union with no members, a distributive conditional type given \`never\` returns \`never\` without evaluating either branch. \`IsText<never>\` is \`never\`, not \`"other"\`. If you write a type like \`IsNever<T>\`, you need the tuple wrapper: \`[T] extends [never] ? true : false\`.
:::

## Reading a library type

Faced with something like this in a library's declarations:

\`\`\`typescript
// file: reading.ts
type Handler<E> = E extends { type: infer K extends string } ? (event: E, kind: K) => void : never;

type LibraryEvent = { type: "borrowed"; toolId: string } | { type: "returned"; toolId: string };
export type Handlers = Handler<LibraryEvent>;
// ((event: { type: "borrowed"; ... }, kind: "borrowed") => void)
// | ((event: { type: "returned"; ... }, kind: "returned") => void)
\`\`\`

read it in steps. First, is the checked type a naked parameter? Yes, so it distributes over each event. Second, what does \`infer\` capture? The \`type\` property, constrained to \`string\`. Third, what comes out for one member? A handler for that event and its kind. The union of those is the result. Hovering over the alias in your editor shows the same answer, and that is always the fastest check.

## When to write one

Conditional types are right when a type genuinely depends on another type: a function's return type that changes with its argument, or a utility that extracts part of a library type you do not control. They are wrong when a union, an overload or a plain generic would do; Lessons 15 and 17 discuss that judgement. A conditional type you cannot explain to a teammate in two sentences is a maintenance cost.

## Summary

\`T extends U ? X : Y\` chooses a type by assignability, \`infer\` captures part of a matched type, and naked type parameters distribute over unions. Wrap in a tuple to stop distribution. Most of the time you will be reading these, so practise reading them step by step.`,
        },
        {
          id: "template-literal-types",
          title: "Template literal types",
          objectives: [
            "Build string unions from patterns with template literal types",
            "Use the intrinsic string manipulation types",
            "Parse string literal types with infer, and write the matching runtime code",
          ],
          keyTerms: [
            {
              term: "Template literal type",
              definition: "A string type built with backtick syntax from other types, such as one combining an entity name, a colon and an action name.",
            },
            {
              term: "Intrinsic string type",
              definition: "One of Uppercase, Lowercase, Capitalize and Uncapitalize, which transform string literal types.",
            },
            {
              term: "Combinatorial explosion",
              definition: "The rapid growth in union size when several unions are combined in one template.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "The runtime half of a route type",
            prompt: `The type \`RouteParams<"/members/:memberId/loans/:loanId">\` is \`{ memberId: string; loanId: string }\`. Write the runtime functions that match it.

1. \`paramNames(pattern)\` returns the parameter names in order: every path segment that starts with \`:\`, without the colon.
2. \`buildPath(pattern, params)\` replaces each \`:name\` segment with \`encodeURIComponent(params[name])\`. If a parameter is missing from \`params\`, throw an \`Error\` whose message includes the parameter name.`,
            starter: `function paramNames(pattern) {
  return pattern.split(":");
}

function buildPath(pattern, params) {
  let path = pattern;
  for (const key of Object.keys(params)) path = path.replace(":" + key, params[key]);
  return path;
}
`,
            solution: `function paramNames(pattern) {
  return pattern
    .split("/")
    .filter((segment) => segment.startsWith(":"))
    .map((segment) => segment.slice(1));
}

function buildPath(pattern, params) {
  return pattern
    .split("/")
    .map((segment) => {
      if (!segment.startsWith(":")) return segment;
      const name = segment.slice(1);
      if (!(name in params)) throw new Error("Missing route parameter: " + name);
      return encodeURIComponent(params[name]);
    })
    .join("/");
}
`,
            tests: [
              {
                name: "finds parameter names in order",
                check: "JSON.stringify(paramNames(\"/members/:memberId/loans/:loanId\")) === '[\"memberId\",\"loanId\"]'",
              },
              {
                name: "no parameters gives an empty list",
                check: "paramNames(\"/tools\").length === 0",
              },
              {
                name: "builds a path",
                check: "buildPath(\"/members/:memberId/loans/:loanId\", { memberId: \"m-104\", loanId: \"l-9\" }) === \"/members/m-104/loans/l-9\"",
              },
              {
                name: "encodes values",
                check: "buildPath(\"/search/:term\", { term: \"saw & drill\" }) === \"/search/saw%20%26%20drill\"",
              },
              {
                name: "does not touch a parameter whose name is a prefix of another",
                check: "buildPath(\"/:idx/:id\", { id: \"a\", idx: \"b\" }) === \"/b/a\"",
              },
              {
                name: "throws for a missing parameter",
                check: "(() => { try { buildPath(\"/members/:memberId\", {}); return false; } catch (e) { return e.message.includes(\"memberId\"); } })()",
              },
            ],
            hints: [
              "Split the pattern on \"/\" and work segment by segment.",
              "A segment is a parameter when it starts with \":\".",
              "Use `name in params` to detect a missing parameter, then join the segments with \"/\".",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "`type Size = \"sm\" | \"md\" | \"lg\"; type Side = \"top\" | \"right\" | \"bottom\" | \"left\";` A template literal type combines them into strings such as \"pad-top-sm\". How many members does that union have?",
              options: ["7", "12", "4", "3"],
              answer: 1,
              feedback: [
                "Adding the counts is a common slip; combinations multiply.",
                "Correct. Every side combines with every size: 4 times 3.",
                "That counts only the sides.",
                "That counts only the sizes.",
              ],
              explain: "A template literal type with union placeholders produces every combination, so sizes multiply.",
            },
          ],
          takeaways: [
            "Template literal types build string unions from patterns.",
            "Unions in placeholders multiply; watch the size.",
            "Uppercase, Lowercase, Capitalize and Uncapitalize transform literal types only.",
            "A type that parses strings still needs tested runtime code that does the same.",
          ],
          resources: [
            {
              title: "Template Literal Types",
              url: "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
              note: "Patterns, inference and intrinsic string types",
            },
          ],
          body: `JavaScript code is full of strings that follow patterns: event names like \`loan:created\`, CSS custom properties like \`--space-2\`, routes like \`/members/:memberId/loans\`. **Template literal types** let the type system describe and build those patterns, so a misspelt event name or a missing route parameter becomes a compile error.

## Building string types

A template literal type uses the same backtick syntax as a template string, but at the type level:

\`\`\`typescript
// file: build-strings.ts
type Entity = "loan" | "member" | "tool";
type Action = "created" | "updated" | "deleted";

export type EventName = \`\${Entity}:\${Action}\`;
// "loan:created" | "loan:updated" | ... nine members in total

export type SpaceToken = \`--space-\${1 | 2 | 3 | 4}\`;
// "--space-1" | "--space-2" | "--space-3" | "--space-4"

export function track(name: EventName): string {
  return name;
}

track("loan:created");
// @ts-expect-error "loan:borrowed" does not match the pattern
track("loan:borrowed");
\`\`\`

When a placeholder holds a union, the result is every combination: three entities times three actions gives nine event names. That is convenient, but it also means the size can multiply quickly. Two unions of 50 members each produce 2,500 strings, and the checker slows down noticeably on very large unions.

A placeholder can also hold a wide type such as \`string\` or \`number\`. The template literal type \`tool-\${number}\` (written between backticks in your code) accepts \`"tool-17"\` but not \`"tool-x"\`, which is a cheap way to type ID formats without branding.

## Intrinsic string manipulation types

Four built-in types transform string literal types: \`Uppercase\`, \`Lowercase\`, \`Capitalize\` and \`Uncapitalize\`. You met \`Capitalize\` in Lesson 12's getters. They exist only in the type system; at runtime, you still call \`toUpperCase()\` yourself.

\`\`\`typescript
// file: handlers.ts
type Entity = "loan" | "member";
export type HandlerName = \`on\${Capitalize<Entity>}Change\`; // "onLoanChange" | "onMemberChange"

export type HandlerProps = { [K in HandlerName]?: () => void };

export const props: HandlerProps = { onLoanChange: () => {} };
// @ts-expect-error onToolChange is not a handler name
export const wrong: HandlerProps = { onToolChange: () => {} };
\`\`\`

## Parsing strings with infer

Template literal types also work in the \`extends\` clause of a conditional type, with \`infer\` capturing pieces. This lets a type *parse* a string literal. A classic example is extracting parameter names from a route pattern:

\`\`\`typescript
// file: route-params.ts
type ParamNames<Path extends string> =
  Path extends \`\${string}:\${infer Param}/\${infer Rest}\`
    ? Param | ParamNames<\`/\${Rest}\`>
    : Path extends \`\${string}:\${infer Param}\`
      ? Param
      : never;

export type RouteParams<Path extends string> = { [K in ParamNames<Path>]: string };

export type LoanRoute = RouteParams<"/members/:memberId/loans/:loanId">;
// { memberId: string; loanId: string }

export function buildPath<Path extends string>(pattern: Path, params: RouteParams<Path>): string {
  let result: string = pattern;
  for (const [key, value] of Object.entries(params) as [string, string][]) {
    // match the whole segment, so :id does not match the start of :idx
    result = result.replace(new RegExp(\`:\${key}(?=/|$)\`), encodeURIComponent(value));
  }
  return result;
}

export const url = buildPath("/members/:memberId/loans/:loanId", { memberId: "m-104", loanId: "l-9" });
// @ts-expect-error loanId is missing
buildPath("/members/:memberId/loans/:loanId", { memberId: "m-104" });
\`\`\`

Read \`ParamNames\` step by step. If the path contains \`:something/\` followed by more, capture \`something\` and recurse on the rest. Otherwise, if it ends with \`:something\`, capture that. Otherwise there are no parameters. The recursion walks the string one segment at a time.

This is impressive, and it is also near the limit of what a team should maintain casually. It works for this one pattern syntax. Optional segments, wildcards or query strings would each add another branch. Many routing libraries ship types like this so that application code does not have to; if yours does, use it rather than writing your own.

:::note Version note
TypeScript 7.0 changed one detail of template literal inference: it now treats a Unicode code point (such as an emoji made of two UTF-16 code units) as a single unit when inferring. Code that inferred single characters from strings containing such characters may infer differently. Source: [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/).
:::

## The runtime half

The route type is a compile-time description of what \`buildPath\` does at runtime. The two must agree, and only one of them is checked by the type checker. The function itself needs tests: does it encode values, replace every parameter, and leave the rest of the path alone? This lesson's exercise asks you to write the runtime parser that matches \`ParamNames\`. If the type and the parser ever disagree, the tests on the parser are what will tell you.

## Summary

Template literal types build string unions from patterns and, combined with \`infer\`, can parse string literals. Use them for event names, token names and IDs with a fixed format. Keep an eye on combinatorial growth, and prefer library-provided types for complex parsing such as routes.`,
        },
        {
          id: "overloads-unions-generics",
          title: "Overloads, unions or generics?",
          objectives: [
            "Choose between a union parameter, a generic and overloads",
            "Explain what the checker does and does not verify about overloads",
            "Recognise when two separate functions are the clearer design",
          ],
          keyTerms: [
            {
              term: "Overload signature",
              definition: "One of several call signatures declared above a function implementation.",
            },
            {
              term: "Implementation signature",
              definition: "The signature on the function body; hidden from callers and required to be compatible with every overload.",
            },
            {
              term: "Union parameter",
              definition: "A single parameter typed as a union of accepted input types.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Choose and write three signatures",
            prompt: `For each function, decide whether a union parameter, a generic or overloads fits best. Then write that signature without changing the body.

- \`toPence(amount)\` accepts a number or a numeric string and always returns a number.
- \`firstMatch(items, test)\` returns the first item that passes the test, with that item's own type, or \`undefined\`. It must accept a readonly array.
- \`label(input)\` is an existing API you cannot split: a \`Tool\` gives one string, and a \`Tool[]\` gives an array of strings.

The TypeScript compiler checks this exercise. Paste the code into the [TypeScript Playground](https://www.typescriptlang.org/play/), or into a \`.ts\` file in a strict project where you run \`npx tsc --noEmit\`. You are done when no errors are left and nothing below the \`Checks\` line has changed.

\`\`\`typescript
export type Tool = { id: string; name: string };

export function toPence(amount) {
  return Math.round(Number(amount) * 100);
}

export function firstMatch(items, test) {
  return items.find(test);
}

export function label(input) {
  return Array.isArray(input) ? input.map((tool) => tool.name) : input.name;
}

// Checks: do not change anything below this line.
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;
declare const tools: readonly Tool[];
declare const drill: Tool;

const pence = [toPence(12.5), toPence("12.50")];
const found = firstMatch(tools, (tool) => tool.name === "Drill");
const one = label(drill);
const many = label([drill, drill]);
export type Checks = [
  Expect<Equal<typeof pence, number[]>>,
  Expect<Equal<typeof found, Tool | undefined>>,
  Expect<Equal<typeof one, string>>,
  Expect<Equal<typeof many, string[]>>,
];
// @ts-expect-error an amount is a number or a string, not a boolean
toPence(true);
// @ts-expect-error a tool ID is not a Tool
label("t-1");
\`\`\`

Then paste your three signatures below, add one sentence on why each style fits, and compare them with the model.`,
            guidance: `No errors in the compiler means callers get the right types. Then check your reasons:

- \`toPence\` takes a **union**: the result is a number whichever input arrives, so nothing needs linking.
- \`firstMatch\` is **generic**: the output follows the element type of the input, and \`T\` appears in both parameters and the result.
- \`label\` needs **overloads**: two input shapes map to two different outputs. With a union parameter alone, every caller would receive \`string | string[]\`.
- The compiler did not check that \`label\` returns the right branch for each overload. That needs a unit test for each one.
- In new code, \`toolLabel\` and \`toolLabels\` would be clearer than one overloaded function.`,
            modelAnswer: `\`\`\`typescript
export function toPence(amount: number | string): number {
  return Math.round(Number(amount) * 100);
}

export function firstMatch<T>(items: readonly T[], test: (item: T) => boolean): T | undefined {
  return items.find(test);
}

export function label(input: Tool): string;
export function label(input: Tool[]): string[];
export function label(input: Tool | Tool[]): string | string[] {
  return Array.isArray(input) ? input.map((tool) => tool.name) : input.name;
}
\`\`\``,
          },
          check: [
            {
              type: "single",
              prompt: "A function has two overloads: `(id: string): Tool | undefined` and `(ids: string[]): Tool[]`. Its implementation mistakenly returns an array for a single ID. What does the checker report?",
              options: [
                "An error on the first overload",
                "An error at each call with one ID",
                "Nothing: overloads are not checked against logic",
                "An error on the implementation's return",
              ],
              answer: 2,
              feedback: [
                "The overload is compatible with the implementation signature, which is all the checker verifies.",
                "Callers see only the overloads, which say a string returns Tool | undefined.",
                "Correct. Only signature compatibility is checked, so overload behaviour must be tested.",
                "Returning Tool[] matches the implementation signature's union return type.",
              ],
              explain: "Overloads are checked for compatibility with the implementation signature, not for which branch returns what. Test each overload.",
            },
          ],
          takeaways: [
            "Union parameter: many input types, one kind of output.",
            "Generic: the output follows the input type.",
            "Overloads: a few distinct mappings; test them, because logic is not checked.",
            "Two clearly named functions often beat any of the three.",
          ],
          resources: [
            {
              title: "More on Functions: overloads",
              url: "https://www.typescriptlang.org/docs/handbook/2/functions.html",
              note: "Overload signatures and guidance on writing good overloads",
            },
          ],
          body: `Many functions accept more than one kind of input. TypeScript gives you three ways to type them: a union parameter, a generic, or overloads. They are not interchangeable, and picking the wrong one produces signatures that are either too loose for callers or too clever for maintainers. This lesson gives you a decision procedure.

## Start with a union

If the return type does **not** depend on which kind of input was passed, a union parameter is the simplest correct answer:

\`\`\`typescript
// file: union-param.ts
export function formatDue(due: Date | number | string): string {
  const date = due instanceof Date ? due : new Date(due);
  return date.toISOString().slice(0, 10);
}

formatDue(new Date());
formatDue(1_700_000_000_000);
formatDue("2026-12-24");
\`\`\`

One signature, one implementation, narrowing inside. Readers understand it at a glance.

## Use a generic when the output follows the input

If the return type is the *same type* as an input, or built from it, use a generic. A union would lose the connection:

\`\`\`typescript
// file: generic-vs-union.ts
export function lastUnion(items: string[] | number[]): string | number | undefined {
  return items[items.length - 1];
}

export function lastOf<T>(items: readonly T[]): T | undefined {
  return items[items.length - 1];
}

const fromUnion = lastUnion(["drill", "ladder"]);
// @ts-expect-error the union version forgot that the input held strings
const asString: string | undefined = fromUnion;

export const fromGeneric: string | undefined = lastOf(["drill", "ladder"]);
export { asString };
\`\`\`

## Overloads: a few distinct, irregular mappings

**Overloads** are several call signatures written above one implementation. Callers see only the overload signatures; the implementation signature is hidden and must be compatible with all of them.

Use overloads when there is a small, fixed number of input shapes and each maps to a *different* output type in a way a generic cannot express simply:

\`\`\`typescript
// file: overloads.ts
export interface Tool {
  id: string;
  name: string;
}

const TOOLS: Tool[] = [
  { id: "t-1", name: "Drill" },
  { id: "t-2", name: "Ladder" },
];

export function findTools(id: string): Tool | undefined;
export function findTools(ids: readonly string[]): Tool[];
export function findTools(query: string | readonly string[]): Tool | Tool[] | undefined {
  if (typeof query === "string") return TOOLS.find((t) => t.id === query);
  return TOOLS.filter((t) => query.includes(t.id));
}

export const one: Tool | undefined = findTools("t-1");
export const many: Tool[] = findTools(["t-1", "t-2"]);

export function lookup(either: string | string[]) {
  // @ts-expect-error no single overload accepts string | string[]
  return findTools(either);
}
\`\`\`

Two things to notice.

First, the overloads give callers precise results: a single ID returns one tool or \`undefined\`, an array returns an array. A union signature would force every caller to narrow a \`Tool | Tool[] | undefined\`.

Second, overloads are **not checked against the implementation's logic**. If the implementation returned an array for a string, the checker would not notice, because it only verifies that each overload is compatible with the implementation *signature*. Overloads are a promise you keep by testing.

The last call shows a common overload pain: a caller holding a \`string | string[]\` cannot call either overload. You would need a third overload accepting the union. Generics and unions do not have this problem.

:::warning A conditional return type is rarely the answer
An alternative to overloads is a generic with a conditional return type, \`T extends string ? Tool | undefined : Tool[]\`. It looks elegant, but TypeScript cannot check that the implementation returns the right branch, so the implementation needs casts. Prefer overloads for a handful of cases, or split the function.
:::

## Often the best answer: two functions

\`findTool(id)\` and \`findTools(ids)\` are simpler than any of the above. Each has one signature, one behaviour and an obvious name. Overloads are most valuable when matching an existing JavaScript API that already behaves this way, such as a library you are typing, or the DOM's \`createElement\`, which returns a different element type for each tag name.

## A decision procedure

1. Does the return type depend on the input type? If not, use a **union** parameter.
2. Is the output the input type, or built from it uniformly? Use a **generic**.
3. Is there a small, fixed set of distinct input-to-output mappings, and is splitting the function not an option? Use **overloads**, and test each one.
4. Are you writing a conditional return type? Stop and reconsider steps 2 and 3, or split the function.

## Summary

Unions for "many inputs, one kind of output", generics for "output follows input", overloads for a few irregular mappings, and separate functions whenever the names would be clearer. The best signature is the one a caller understands from the hover tooltip.`,
        },
        {
          id: "type-predicates-and-assertion-functions",
          title: "Type predicates and assertion functions",
          objectives: [
            "Write assertion functions with asserts value is T and asserts condition",
            "Choose between a type guard and an assertion function",
            "Identify predicates that lie and defend against them",
          ],
          keyTerms: [
            {
              term: "Assertion function",
              definition: "A function with return type asserts value is T (or asserts condition); if it returns, the claim holds.",
            },
            {
              term: "Invariant",
              definition: "A condition that must always hold; breaking it signals a bug rather than bad input.",
            },
            {
              term: "TS2775",
              definition: "The error raised when an assertion function is called through a name without an explicit type annotation.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Assertions that never lie",
            prompt: `Write the runtime halves of three TypeScript functions:

1. \`invariant(condition, message)\`: \`asserts condition\`. Throw an \`Error\` with message \`Invariant failed: \` followed by \`message\` when \`condition\` is falsy.
2. \`assertLoan(value)\`: \`asserts value is Loan\`. A Loan has a string \`toolId\` and a non-negative integer \`depositPence\`. Throw a \`TypeError\` otherwise.
3. \`totalDeposits(values)\`: assert each value is a Loan, then return the sum of \`depositPence\`.`,
            starter: `function invariant(condition, message) {
  if (!condition) console.warn(message);
}

function assertLoan(value) {
  return typeof value === "object";
}

function totalDeposits(values) {
  return values.reduce((sum, v) => sum + v.depositPence, 0);
}
`,
            solution: `function invariant(condition, message) {
  if (!condition) throw new Error("Invariant failed: " + message);
}

function assertLoan(value) {
  if (
    typeof value !== "object" ||
    value === null ||
    typeof value.toolId !== "string" ||
    !Number.isInteger(value.depositPence) ||
    value.depositPence < 0
  ) {
    throw new TypeError("Expected a loan record");
  }
}

function totalDeposits(values) {
  let total = 0;
  for (const value of values) {
    assertLoan(value);
    total += value.depositPence;
  }
  return total;
}
`,
            tests: [
              {
                name: "invariant passes silently when true",
                check: "invariant(true, \"x\") === undefined",
              },
              {
                name: "invariant throws with the message",
                check: "(() => { try { invariant(0, \"no due date\"); return false; } catch (e) { return e.message === \"Invariant failed: no due date\"; } })()",
              },
              {
                name: "assertLoan accepts a valid loan",
                check: "assertLoan({ toolId: \"t-1\", depositPence: 500 }) === undefined",
              },
              {
                name: "assertLoan throws a TypeError for null",
                check: "(() => { try { assertLoan(null); return false; } catch (e) { return e instanceof TypeError; } })()",
              },
              {
                name: "assertLoan rejects a fractional deposit",
                check: "(() => { try { assertLoan({ toolId: \"t\", depositPence: 2.5 }); return false; } catch (e) { return e instanceof TypeError; } })()",
              },
              {
                name: "assertLoan rejects a negative deposit",
                check: "(() => { try { assertLoan({ toolId: \"t\", depositPence: -1 }); return false; } catch (e) { return e instanceof TypeError; } })()",
              },
              {
                name: "totalDeposits sums valid loans",
                check: "totalDeposits([{ toolId: \"a\", depositPence: 500 }, { toolId: \"b\", depositPence: 250 }]) === 750",
              },
              {
                name: "totalDeposits throws on a bad record",
                check: "(() => { try { totalDeposits([{ toolId: \"a\", depositPence: 500 }, { toolId: 7 }]); return false; } catch (e) { return e instanceof TypeError; } })()",
              },
            ],
            hints: [
              "An assertion function returns nothing on success and throws on failure.",
              "Number.isInteger rejects fractions, NaN and non-numbers in one call.",
              "Call assertLoan inside the loop before reading depositPence.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A dashboard loads a list of loans from the server. Some entries may be malformed after a data migration, and the page should show the valid ones and log a count of the rest. Separately, a pricing function should never receive a loan with a negative deposit; if it does, the code has a bug.",
              prompt: "Which tools fit each case?",
              options: [
                "An assertion function in both places",
                "A type guard for the list, an assertion in pricing",
                "An assertion for the list, a type guard in pricing",
                "A type guard in both places",
              ],
              answer: 1,
              feedback: [
                "Asserting on the list would throw on the first malformed entry instead of showing the valid ones.",
                "Correct. Malformed entries are an expected outcome to filter; a negative deposit in pricing is a broken invariant.",
                "This is reversed: the list needs filtering and pricing should stop on a bug.",
                "In pricing, a guard returning false invites code to carry on with a state that should be impossible.",
              ],
              explain: "Use guards when failure is a normal outcome you handle, and assertions when failure means the program is in a state it should never reach.",
            },
          ],
          takeaways: [
            "Guards narrow when they return true; assertions narrow by not throwing.",
            "Assertion functions need an explicitly typed call target; function declarations are simplest.",
            "The checker trusts every hand-written predicate, so test them with good and bad data.",
          ],
          resources: [
            {
              title: "TypeScript 3.7 release notes (assertion functions)",
              url: "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-7.html",
              note: "asserts condition and asserts value is T",
            },
            {
              title: "Narrowing: using type predicates",
              url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
              note: "Type predicates and assertion functions in context",
            },
          ],
          body: `Lesson 4 introduced the type predicate \`value is T\`. This lesson completes the toolkit with **assertion functions**, which narrow by throwing instead of returning \`false\`, and looks at the mistakes that make both kinds of function lie.

## Two ways to narrow with a function

A type guard returns a boolean. The caller decides what to do when it is \`false\`:

\`\`\`typescript
// file: guard.ts
export interface Member {
  id: string;
  name: string;
  maxLoans: number;
}

export function isMember(value: unknown): value is Member {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.id === "string" && typeof v.name === "string" && Number.isInteger(v.maxLoans);
}

export function greet(input: unknown): string {
  return isMember(input) ? \`Hello, \${input.name}\` : "Unknown member";
}
\`\`\`

An **assertion function** has a return type of the form \`asserts value is T\`. If it returns at all, the claim holds for the rest of the scope. If not, it throws:

\`\`\`typescript
// file: assert.ts
import { isMember, type Member } from "./guard";

export function assertMember(value: unknown): asserts value is Member {
  if (!isMember(value)) throw new TypeError("Expected a member record");
}

export function assertDefined<T>(value: T, message: string): asserts value is NonNullable<T> {
  if (value === undefined || value === null) throw new Error(message);
}

export function loanLimit(payload: unknown): number {
  assertMember(payload);
  return payload.maxLoans; // payload is Member from here on
}

export function firstTool(tools: string[]): string {
  const first = tools[0]; // string | undefined
  assertDefined(first, "No tools on the shelf");
  return first.toUpperCase(); // string
}
\`\`\`

There is also a form without a type, \`asserts condition\`, which narrows whatever the condition proves:

\`\`\`typescript
// file: assert-condition.ts
export function invariant(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(\`Invariant failed: \${message}\`);
}

export function daysOverdue(dueAt: number | null, now: number): number {
  invariant(dueAt !== null, "loan has no due date");
  return Math.max(0, Math.floor((now - dueAt) / 86_400_000)); // dueAt is number
}
\`\`\`

**Which to use?** Use a guard when "not a T" is a normal outcome you will handle, such as filtering a list. Use an assertion when "not a T" means something is broken and the right response is to stop, such as a programmer error or corrupt state. Assertions keep the happy path flat, without nesting it inside \`if\` blocks.

Assertions also make failures loud and early. A guard that returns \`false\` deep inside a calculation invites someone to add a quiet fallback, such as returning zero, and the real bug is hidden. An assertion stops at the first wrong value and reports it with a clear message, which is exactly what you want when the cause is a mistake in your own code rather than in the data.

## The rule about explicit types

Assertion functions have one awkward rule: to narrow, the function must be called through a name whose type is **explicitly declared**. A \`function\` declaration is fine. An arrow function stored in a \`const\` without a type annotation does not narrow:

\`\`\`typescript
// file: assert-arrow.ts
type AssertString = (value: unknown) => asserts value is string;

export const assertString: AssertString = (value) => {
  if (typeof value !== "string") throw new TypeError("Expected a string");
};

export function shout(input: unknown): string {
  assertString(input);
  return input.toUpperCase(); // narrowed: assertString has an explicit type
}

const assertNumberLoose = (value: unknown): asserts value is number => {
  if (typeof value !== "number") throw new TypeError("Expected a number");
};

export function check(input: unknown): void {
  // @ts-expect-error the const has no explicit type annotation, so it cannot be used as an assertion
  assertNumberLoose(input);
}
\`\`\`

Without an annotation on the variable, calling an assertion arrow reports error TS2775 ("Assertions require every name in the call target to be declared with an explicit type annotation"). Using \`function\` declarations for assertions avoids the issue entirely.

## How guards lie

The checker takes a predicate's word for it. These are the common ways that goes wrong:

\`\`\`typescript
// file: lying-guards.ts
export interface Loan {
  toolId: string;
  dueAt: number;
}

// Lie 1: checks too little. dueAt is never checked.
export function isLoanLoose(value: unknown): value is Loan {
  return typeof value === "object" && value !== null && "toolId" in value;
}

// Lie 2: wrong logic, same signature. Returns true for anything without toolId.
export function isLoanInverted(value: unknown): value is Loan {
  return !(typeof value === "object" && value !== null && "toolId" in value);
}

// Lie 3: a predicate on a parameter the function never checks.
export function isLoanUnchecked(value: unknown, flag: boolean): value is Loan {
  return flag;
}
\`\`\`

All three compile. Each is a hole in your type safety, and none can be caught by the type checker. The defences are tests that feed each guard both valid and invalid values, and building guards from small, reused checks rather than writing each one freehand. Lesson 17 shows how a schema can generate the guard and the type from one definition, which removes the chance for them to disagree.

:::tip Prefer inferred predicates where they apply
Since TypeScript 5.5, a simple arrow such as \`(x) => x !== null\` gets an inferred predicate (Lesson 4). An inferred predicate cannot lie, because the checker derived it from the code. Write explicit predicates only when the check is too complex to infer.
:::

## Summary

Type guards narrow when they return \`true\`; assertion functions narrow by not throwing. Use guards for expected failures and assertions for broken invariants. Declare assertion functions with explicit types, and test every hand-written predicate, because the checker cannot.`,
        },
        {
          id: "type-level-restraint",
          title: "When type-level cleverness hurts a team",
          objectives: [
            "Weigh the maintenance costs of complex type-level code",
            "Apply a restraint checklist before writing advanced types",
            "Derive types and validators from a single runtime schema",
          ],
          keyTerms: [
            {
              term: "Schema",
              definition: "A runtime description of data that can validate values and, with Infer, produce the matching type.",
            },
            {
              term: "Infer<typeof schema>",
              definition: "A conditional type that extracts the type a schema validates.",
            },
            {
              term: "Single definition",
              definition: "Writing a data shape once so the validator and the type cannot drift apart.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A tiny schema parser",
            prompt: `Build the runtime half of the lesson's schema module. Each schema is an object with a \`parse(input)\` method returning \`{ ok: true, value }\` or \`{ ok: false, error }\`.

- \`string\` accepts strings; error \`expected a string\`.
- \`number\` accepts finite numbers; error \`expected a number\`.
- \`object(shape)\` accepts non-null, non-array objects, parses each key with its schema and returns a new object containing only the keys in \`shape\`. On the first failing key, return an error of the form \`key: inner error\`, for example \`dueAt: expected a number\`. A non-object gives \`expected an object\`.`,
            starter: `const string = { parse: (input) => ({ ok: true, value: input }) };
const number = { parse: (input) => ({ ok: true, value: input }) };

function object(shape) {
  return { parse: (input) => ({ ok: true, value: input }) };
}
`,
            solution: `const string = {
  parse: (input) => (typeof input === "string" ? { ok: true, value: input } : { ok: false, error: "expected a string" }),
};

const number = {
  parse: (input) =>
    typeof input === "number" && Number.isFinite(input) ? { ok: true, value: input } : { ok: false, error: "expected a number" },
};

function object(shape) {
  return {
    parse(input) {
      if (typeof input !== "object" || input === null || Array.isArray(input)) return { ok: false, error: "expected an object" };
      const value = {};
      for (const [key, schema] of Object.entries(shape)) {
        const result = schema.parse(input[key]);
        if (!result.ok) return { ok: false, error: key + ": " + result.error };
        value[key] = result.value;
      }
      return { ok: true, value };
    },
  };
}
`,
            tests: [
              {
                name: "string accepts text",
                check: "string.parse(\"drill\").value === \"drill\"",
              },
              {
                name: "string rejects numbers",
                check: "string.parse(3).error === \"expected a string\"",
              },
              {
                name: "number rejects NaN",
                check: "number.parse(NaN).ok === false",
              },
              {
                name: "object parses a valid loan",
                check: "(() => { const Loan = object({ toolId: string, dueAt: number }); const r = Loan.parse({ toolId: \"t-1\", dueAt: 5 }); return r.ok && r.value.dueAt === 5; })()",
              },
              {
                name: "object reports the failing key",
                check: "object({ toolId: string, dueAt: number }).parse({ toolId: \"t-1\", dueAt: \"soon\" }).error === \"dueAt: expected a number\"",
              },
              {
                name: "object strips unknown keys",
                check: "(() => { const r = object({ toolId: string }).parse({ toolId: \"t\", admin: true }); return r.ok && !(\"admin\" in r.value); })()",
              },
              {
                name: "object rejects null and arrays",
                check: "object({}).parse(null).error === \"expected an object\" && object({}).parse([]).error === \"expected an object\"",
              },
              {
                name: "objects nest",
                check: "object({ member: object({ id: string }) }).parse({ member: { id: 4 } }).error === \"member: id: expected a string\"",
              },
            ],
            hints: [
              "Each primitive schema is an object literal with a parse arrow function.",
              "In object(shape), loop over Object.entries(shape), not over the input's keys.",
              "Nesting works for free: an object schema's parse can be called like any other schema's.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "A colleague proposes a 40-line recursive conditional type that derives form field names, validation rules and API paths from one config object. Which concerns are legitimate? Select all that apply.",
              options: [
                "Errors from it may be hard for others to understand",
                "It may slow down type checking in the editor",
                "Only a few people may be able to change it safely",
                "Type-level code adds weight to the shipped bundle",
                "Recursive conditional types are not allowed under strict mode",
              ],
              answers: [0, 1, 2],
              feedback: [
                "Correct. Failures in deep conditional types produce long, expanded error messages.",
                "Correct. Deep recursion and large unions cost checker time.",
                "Correct. Code that one person understands becomes a bottleneck.",
                "Types are erased; they add nothing to the bundle.",
                "Recursive conditional types are allowed under strict. The compiler stops only at its instantiation depth limit, which strict does not change.",
              ],
              explain: "Type-level code costs readability, checker performance and maintainability, but never runtime size.",
            },
          ],
          takeaways: [
            "Complex types cost readable errors, editor speed and maintainers.",
            "Ask whether a plain type, a split function or a library would do first.",
            "Deriving a type from a runtime schema removes guard and type drift.",
            "Keep cleverness in one tested module behind simple names.",
          ],
          resources: [
            {
              title: "Creating Types from Types",
              url: "https://www.typescriptlang.org/docs/handbook/2/types-from-types.html",
              note: "The type operators and when the handbook suggests using them",
            },
          ],
          body: `You now know enough type-level TypeScript to build almost anything: recursive conditional types, string parsers, mapped types that rename and filter keys. This lesson is about the harder skill of not doing that unless it pays for itself, and about one pattern where a bit of type-level machinery really does: deriving types from a runtime schema.

## The cost of clever types

Type-level code has the same costs as any code, plus a few of its own:

- **Error messages get worse.** When a deeply nested conditional type fails, the message can be dozens of lines of expanded types. A colleague who did not write the type may have no idea which argument is wrong.
- **Hover tooltips stop helping.** If hovering a value shows \`Getters<Pick<Omit<Entity, "id">, KeysOf<...>>>\`, the tooltip is no longer documentation.
- **Compile times grow.** Large unions, deep recursion and big template literal products make the checker work harder. Teams notice when the editor lags.
- **Few people can change it.** A type only one person understands becomes a bottleneck, or gets bypassed with \`as any\`.

None of these show up in the pull request that introduced the clever type. They show up months later.

## A restraint checklist

Before writing a non-trivial type-level construct, ask:

1. **Will a plain type do?** Writing out a union of six strings is clearer than computing it, unless the source of truth really is elsewhere.
2. **Will splitting the function do?** Two functions with simple signatures often beat one function with a conditional return type (Lesson 15).
3. **Does a library already provide it?** Routing, forms and schema libraries ship well-tested types.
4. **Can you test it?** If you cannot write a type test for it (Lesson 22), you cannot safely change it.
5. **Can you explain it in two sentences?** Put those sentences in a comment next to the type.

When the answers point to "yes, it is worth it", keep the clever part in one place, behind a simple name, and make the types that application code sees as plain as possible.

## Where it pays: types from a schema

Lessons 4, 8 and 16 kept running into the same problem: a type guard and the type it guards are written separately, and nothing stops them disagreeing. A small schema can fix that by producing the runtime validator, with the type derived from the schema by one conditional type.

\`\`\`typescript
// file: schema.ts
export type Schema<T> = { parse(input: unknown): { ok: true; value: T } | { ok: false; error: string } };
export type Infer<S> = S extends Schema<infer T> ? T : never;

export const string: Schema<string> = {
  parse: (input) => (typeof input === "string" ? { ok: true, value: input } : { ok: false, error: "expected a string" }),
};

export const number: Schema<number> = {
  parse: (input) =>
    typeof input === "number" && Number.isFinite(input) ? { ok: true, value: input } : { ok: false, error: "expected a number" },
};

export function object<Shape extends Record<string, Schema<unknown>>>(
  shape: Shape,
): Schema<{ [K in keyof Shape]: Infer<Shape[K]> }> {
  return {
    parse(input) {
      if (typeof input !== "object" || input === null || Array.isArray(input)) return { ok: false, error: "expected an object" };
      const out: Record<string, unknown> = {};
      for (const [key, schema] of Object.entries(shape)) {
        const result = schema.parse((input as Record<string, unknown>)[key]);
        if (!result.ok) return { ok: false, error: \`\${key}: \${result.error}\` };
        out[key] = result.value;
      }
      return { ok: true, value: out as { [K in keyof Shape]: Infer<Shape[K]> } };
    },
  };
}
\`\`\`

Using it, you write the shape once:

\`\`\`typescript
// file: loan-schema.ts
import { object, string, number, type Infer } from "./schema";

export const LoanSchema = object({ toolId: string, memberId: string, dueAt: number });
export type Loan = Infer<typeof LoanSchema>; // { toolId: string; memberId: string; dueAt: number }

export function readLoan(json: string): Loan | string {
  const result = LoanSchema.parse(JSON.parse(json));
  return result.ok ? result.value : result.error;
}

const sample: Loan = { toolId: "t-1", memberId: "m-104", dueAt: 0 };
// @ts-expect-error the derived type requires dueAt to be a number
const broken: Loan = { toolId: "t-1", memberId: "m-104", dueAt: "soon" };
export { sample, broken };
\`\`\`

There is now one definition. Add a field to \`LoanSchema\` and both the validator and the \`Loan\` type change together. The type-level parts are two lines (\`Infer\` and the mapped return type of \`object\`), and application code never sees them: it sees \`Loan\`.

This is the idea behind popular open-source schema libraries, which add many more types (optional fields, arrays, unions, transformations), better error reporting and careful performance work. In a real project, use a maintained library rather than growing your own. Building a tiny one, as in this lesson's exercise, is still the best way to understand what those libraries do and why their types look the way they do.

:::tip Make the boring path the typed path
The test of a good type-level design is that application developers do not need to know it exists. They import \`LoanSchema\`, call \`parse\`, and get a precise \`Loan\`. The cleverness sits in one reviewed, tested module.
:::

## Summary

Type-level code is real code with real costs: unreadable errors, slower builds and a small pool of maintainers. Reach for it when it removes duplication that would otherwise drift, keep it in one place behind simple names, and prefer a maintained library for anything large.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "`type NotNull<T> = T extends null ? never : T`. What is `NotNull<string | null | number>`?",
            options: ["`string | number`", "`never`", "`string | null | number`", "`unknown`"],
            answer: 0,
            feedback: [
              "Correct. The type distributes: null becomes never and disappears, the others pass through.",
              "Distribution applies the check per member; only null maps to never.",
              "null is removed, because its branch produces never.",
              "Nothing here widens to unknown.",
            ],
            explain: "Distributive conditional types map over each union member; never vanishes from unions. This is how Exclude and NonNullable work.",
          },
          {
            type: "scenario",
            scenario: "A shared `api.get(path)` returns `Promise<T>` via a conditional type keyed on 40 path literals. New team members report error messages over 30 lines long, and editor hovers show nested conditional types.",
            prompt: "What is the most pragmatic improvement?",
            options: [
              "Add more conditional branches for clearer error text",
              "Replace the return type with `Promise<any>` for speed",
              "Give each endpoint its own small typed function",
              "Ask newcomers to study the type until it makes sense",
            ],
            answer: 2,
            feedback: [
              "More branches make errors and hovers longer, not clearer.",
              "any removes the checking the type was there to provide.",
              "Correct. Plain functions such as getLoans() have simple signatures, readable errors and clear hovers.",
              "Making everyone pay to understand one type is the cost the lesson warns about.",
            ],
            explain: "When a clever type hurts readers, simpler signatures, often separate functions, usually keep the safety and remove the cost.",
          },
          {
            type: "debug",
            prompt: "This guard compiles but lets bad data through. Click the line with the bug.",
            language: "typescript",
            code: `function isTool(value: unknown): value is Tool {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.id === "string" || typeof v.name === "string";
}`,
            answerLine: 4,
            fix: "  return typeof v.id === \"string\" && typeof v.name === \"string\";",
            explain: "With ||, an object with only one valid property passes. The checker cannot see this, because it trusts the predicate.",
          },
          {
            type: "single",
            prompt: "Which declaration lets `assertTool(x)` narrow `x` at the call site?",
            options: [
              "`const assertTool = (v: unknown): asserts v is Tool => { ... }`",
              "`function assertTool(v: unknown): asserts v is Tool { ... }`",
              "`const assertTool = function (v: unknown) { ... } as Assert`",
              "`let assertTool = (v: unknown): asserts v is Tool => { ... }`",
            ],
            answer: 1,
            feedback: [
              "The const itself has no explicit type annotation, so calling it reports TS2775.",
              "Correct. A function declaration has an explicitly declared type, so it can narrow.",
              "An as cast on the value does not give the variable an explicit annotation.",
              "Same problem as the const: the variable is unannotated.",
            ],
            explain: "Assertion functions must be called through a name with an explicitly declared type. Function declarations always qualify.",
          },
          {
            type: "single",
            prompt: "A new function returns one record for a string ID and an array for an array of IDs. You are designing it from scratch. Which design is usually clearest?",
            options: [
              "A generic with a conditional return type",
              "Two overloads above one implementation",
              "Two functions: findTool and findTools",
              "One union parameter and a union return type",
            ],
            answer: 2,
            feedback: [
              "The implementation of a conditional return type needs casts, and callers see a complex signature.",
              "Overloads work, but they are mainly for matching existing APIs; logic between them is unchecked.",
              "Correct. Each function has one simple signature and an obvious name.",
              "Every caller would have to narrow the union result.",
            ],
            explain: "Before reaching for overloads or conditional return types, consider whether the function is really two functions.",
          },
          {
            type: "order",
            prompt: "Order the steps the lesson recommends before writing a complex type-level construct.",
            items: [
              "Check whether a plain written-out type would do",
              "Check whether splitting the function would do",
              "Check whether a maintained library already provides it",
              "Write it in one module with a type test and a two-sentence comment",
            ],
            explain: "Simple options come first. If the complex type is still justified, isolate it, test it and explain it.",
          },
        ],
      },
    },
    {
      id: "professional-practice",
      title: "Professional practice",
      summary: "Typing async code and errors, the DOM and fetch with runtime validation, incremental migration from JavaScript, declaration files and publishing, and testing types in CI.",
      lessons: [
        {
          id: "async-and-errors",
          title: "Typing async code and errors",
          objectives: [
            "Type promises and async functions, including Promise.all and Awaited",
            "Handle unknown errors in catch blocks safely",
            "Model expected failures with a Result type and decide when to throw instead",
          ],
          keyTerms: [
            {
              term: "Promise<T>",
              definition: "The type of a value that will resolve to T, or reject.",
            },
            {
              term: "Floating promise",
              definition: "A promise that is created but neither awaited nor handled, so its rejection is lost.",
            },
            {
              term: "Result type",
              definition: "A discriminated union of success and failure, used to return errors as values.",
            },
            {
              term: "Error cause",
              definition: "The standard cause option on Error, which links a new error to the one that triggered it.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A small Result toolkit",
            prompt: `Write the runtime half of the lesson's Result module. A Result is \`{ ok: true, value }\` or \`{ ok: false, error }\`.

- \`ok(value)\` and \`err(error)\` build Results.
- \`map(result, fn)\` applies \`fn\` to a success value; failures pass through unchanged (the same object).
- \`andThen(result, fn)\` calls \`fn\`, which itself returns a Result, on a success value; failures pass through.
- \`unwrapOr(result, fallback)\` returns the value or the fallback.
- \`tryCatch(fn)\` calls \`fn()\` and returns \`ok(returned value)\`, or \`err(thrown value)\` if it throws.`,
            starter: `function ok(value) {
  return { ok: true, value };
}

function err(error) {
  return { ok: false, error };
}

function map(result, fn) {
  return ok(fn(result.value));
}

function andThen(result, fn) {
  return fn(result.value);
}

function unwrapOr(result, fallback) {
  return result.value;
}

function tryCatch(fn) {
  return ok(fn());
}
`,
            solution: `function ok(value) {
  return { ok: true, value };
}

function err(error) {
  return { ok: false, error };
}

function map(result, fn) {
  return result.ok ? ok(fn(result.value)) : result;
}

function andThen(result, fn) {
  return result.ok ? fn(result.value) : result;
}

function unwrapOr(result, fallback) {
  return result.ok ? result.value : fallback;
}

function tryCatch(fn) {
  try {
    return ok(fn());
  } catch (error) {
    return err(error);
  }
}
`,
            tests: [
              {
                name: "map transforms a success",
                check: "map(ok(2), (n) => n * 10).value === 20",
              },
              {
                name: "map passes a failure through unchanged",
                check: "(() => { const e = err(\"bad\"); return map(e, (n) => n * 10) === e; })()",
              },
              {
                name: "map does not call fn on failure",
                check: "(() => { let called = false; map(err(\"x\"), () => { called = true; }); return called === false; })()",
              },
              {
                name: "andThen chains a success",
                check: "andThen(ok(5), (n) => (n > 0 ? ok(n) : err(\"negative\"))).value === 5",
              },
              {
                name: "andThen returns the inner failure",
                check: "andThen(ok(-1), (n) => (n > 0 ? ok(n) : err(\"negative\"))).error === \"negative\"",
              },
              {
                name: "andThen skips fn on failure",
                check: "(() => { const e = err(\"first\"); return andThen(e, () => ok(1)) === e; })()",
              },
              {
                name: "unwrapOr uses the fallback for failures",
                check: "unwrapOr(err(\"x\"), 0) === 0 && unwrapOr(ok(7), 0) === 7",
              },
              {
                name: "tryCatch captures a thrown error",
                check: "(() => { const r = tryCatch(() => JSON.parse(\"{bad\")); return r.ok === false && r.error instanceof SyntaxError; })()",
              },
              {
                name: "tryCatch wraps a returned value",
                check: "tryCatch(() => 42).value === 42",
              },
            ],
            hints: [
              "Every helper starts by checking result.ok.",
              "Returning the original failure object (not a copy) is what \"passes through\" means.",
              "tryCatch needs a try/catch around the call to fn.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Under `strict`, what is the type of `error` in `catch (error) { ... }`?",
              options: ["`Error`", "`any`", "`unknown`", "`Error | undefined`"],
              answer: 2,
              feedback: [
                "JavaScript can throw any value, such as a string or an object, so Error would be a guess.",
                "That was the old default; strict includes useUnknownInCatchVariables.",
                "Correct. You must narrow it, for example with instanceof Error, before using it.",
                "A thrown value is not necessarily an Error, and undefined is only one of many possibilities.",
              ],
              explain: "strict enables useUnknownInCatchVariables: catch variables are unknown, because anything can be thrown.",
            },
            {
              type: "scenario",
              scenario: "A checkout function can fail in three expected ways: the member is suspended, the tool is already on loan, or the member has reached their limit. It can also fail if an internal map is unexpectedly missing a tool that was just validated.",
              prompt: "How should these failures be represented?",
              options: [
                "Throw one Error subclass for each of the four cases",
                "Return all four in a Result with a string error",
                "Return the three expected cases in a Result; throw on the missing tool",
                "Return null for every failure and log the reason",
              ],
              answer: 2,
              feedback: [
                "Expected outcomes become invisible in the signature, so callers may forget to handle them.",
                "A plain string loses the distinction between cases, and the internal bug is not an outcome to handle.",
                "Correct. Expected failures become typed values; the missing tool is a broken invariant and should stop the program.",
                "null loses the reason, and callers cannot tell the failure kinds apart.",
              ],
              explain: "Return expected failures as a typed Result (ideally with a discriminated error union); throw for bugs and broken invariants.",
            },
          ],
          takeaways: [
            "Annotate async functions as returning Promise<T>; Awaited unwraps promise types.",
            "catch variables are unknown: narrow them and rethrow what you did not expect.",
            "Return expected failures as a Result with a discriminated error type.",
            "Throw for bugs, and keep the original error with the cause option.",
          ],
          resources: [
            {
              title: "Error: cause (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause",
              note: "Chaining errors with the standard cause option",
            },
            {
              title: "Utility Types: Awaited",
              url: "https://www.typescriptlang.org/docs/handbook/utility-types.html",
              note: "Awaited and ReturnType",
            },
          ],
          body: `Asynchronous code and error handling are where TypeScript's guarantees are weakest by default. A function's type says what it returns when it succeeds, but nothing about what it throws. This lesson covers typing promises precisely and then a design choice many teams make: returning errors as values instead of throwing them.

## Typing promises

An \`async\` function always returns a \`Promise\`. Declare the resolved type in the return annotation:

\`\`\`typescript
// file: promises.ts
export interface Tool {
  id: string;
  name: string;
}

export async function loadTool(id: string): Promise<Tool> {
  return { id, name: \`Tool \${id}\` };
}

export async function loadPair(a: string, b: string): Promise<[Tool, Tool]> {
  const pair = await Promise.all([loadTool(a), loadTool(b)]); // [Tool, Tool]
  return pair;
}

export type Loaded = Awaited<ReturnType<typeof loadTool>>; // Tool

export function forgotten(id: string): void {
  const tool = loadTool(id);
  // @ts-expect-error tool is a Promise<Tool>; the await is missing
  console.log(tool.name);
}
\`\`\`

\`Promise.all\` on a tuple of promises produces a tuple of results, each in its own position. \`Awaited\` unwraps a promise type, which is handy for naming the result of a function you did not write.

The last function shows the most common async bug: a missing \`await\`. Here the checker catches it, because \`Promise<Tool>\` has no \`name\`. It cannot catch a promise that is created and then ignored entirely, a **floating promise**, whose rejection nobody handles. A lint rule catches that one (Lesson 22).

## What a function's type does not say

\`\`\`typescript
// file: throws.ts
export function parseDeposit(text: string): number {
  const value = Number(text);
  // Number("") is 0, so rule out blank text first
  if (text.trim() === "" || !Number.isFinite(value) || value < 0) throw new RangeError(\`Bad deposit: \${text}\`);
  return Math.round(value * 100);
}

export function safeDeposit(text: string): number | null {
  try {
    return parseDeposit(text);
  } catch (error) {
    // error is unknown: anything can be thrown in JavaScript
    if (error instanceof RangeError) return null;
    throw error;
  }
}
\`\`\`

\`parseDeposit\` claims to return a \`number\`. It may also throw, and the signature does not say so. TypeScript has no \`throws\` clause, and with \`strict\` the \`catch\` variable is \`unknown\`, because JavaScript lets you throw any value, not only \`Error\` objects. You must narrow it before using it, and rethrow errors you did not expect.

## Errors as values: the Result type

Many teams make expected failures part of the return type. A **Result** is a discriminated union of success and failure, like the \`Parsed<T>\` from Lesson 8:

\`\`\`typescript
// file: result.ts
export type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

export function map<T, U, E>(result: Result<T, E>, fn: (value: T) => U): Result<U, E> {
  return result.ok ? ok(fn(result.value)) : result;
}

export function andThen<T, U, E, F>(result: Result<T, E>, fn: (value: T) => Result<U, F>): Result<U, E | F> {
  return result.ok ? fn(result.value) : result;
}

export async function fromPromise<T>(promise: Promise<T>): Promise<Result<T, unknown>> {
  try {
    return ok(await promise);
  } catch (error) {
    return err(error);
  }
}
\`\`\`

Now failure is visible in the type, and the checker makes callers handle it:

\`\`\`typescript
// file: use-result.ts
import { andThen, err, ok, type Result } from "./result";

type DepositError = { kind: "not-a-number"; input: string } | { kind: "negative"; pence: number };

function toPence(text: string): Result<number, DepositError> {
  const value = Number(text);
  const isAmount = text.trim() !== "" && Number.isFinite(value); // Number("") is 0
  return isAmount ? ok(Math.round(value * 100)) : err({ kind: "not-a-number", input: text });
}

function nonNegative(pence: number): Result<number, DepositError> {
  return pence >= 0 ? ok(pence) : err({ kind: "negative", pence });
}

export function depositMessage(text: string): string {
  const result = andThen(toPence(text), nonNegative);
  if (!result.ok) {
    switch (result.error.kind) {
      case "not-a-number":
        return \`"\${result.error.input}" is not an amount\`;
      case "negative":
        return "A deposit cannot be negative";
    }
  }
  return \`Deposit: \${result.value} pence\`;
}
\`\`\`

The error type is itself a discriminated union, so the \`switch\` is exhaustive, and adding a new error kind produces compile errors wherever it is not handled.

## When to throw and when to return

Results are not a replacement for every exception. A reasonable split:

| Situation | Approach |
|---|---|
| Expected failures a caller should handle: validation, "not found", a declined payment | Return a \`Result\` |
| Bugs and broken invariants: impossible states, programmer errors | Throw (or use an assertion function) |
| Failures inside a framework that expects exceptions, such as an error boundary or a test runner | Throw, and convert to a \`Result\` at your own boundary if needed |

Mixing the two styles randomly is worse than picking either. Convert at the edges: wrap throwing library calls with a helper like \`fromPromise\`, and keep domain code returning Results.

:::tip Error cause
When you rethrow, keep the original: \`throw new Error("Could not load loans", { cause: error })\`. The \`cause\` option is standard JavaScript (ES2022) and is typed in TypeScript's library files, so logs and debuggers can show the whole chain.
:::

## Summary

Annotate async return types as \`Promise<T>\`, treat \`catch\` variables as \`unknown\`, and make expected failures visible with a \`Result\` union whose error side is itself a discriminated union. Throw for bugs; return for outcomes.`,
        },
        {
          id: "dom-events-fetch",
          title: "Typing the DOM, events and fetch responses",
          objectives: [
            "Query and narrow DOM elements without unchecked casts",
            "Type event handlers and read event targets safely",
            "Build a fetch client that validates responses and returns typed failures",
          ],
          keyTerms: [
            {
              term: "Element | null",
              definition: "The return type of querySelector: the element may not exist.",
            },
            {
              term: "event.target",
              definition: "The element where an event started, typed EventTarget | null because events bubble.",
            },
            {
              term: "event.currentTarget",
              definition: "The element whose listener is running.",
            },
            {
              term: "Boundary validation",
              definition: "Checking data at the point it enters the program, before it is trusted.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Decode a fetch response safely",
            prompt: `The lesson's \`getLoan\` turns a response into a \`FetchResult<Loan>\`. Write its decoding step as a pure function, so it can be tested without a network.

\`decodeLoanResponse(status, body)\`:

- If \`status\` is not between 200 and 299, return \`{ ok: false, error: { kind: "http", status } }\`.
- If \`body\` is not a non-null object with a string \`toolId\`, a string \`memberId\` and a finite number \`dueAt\`, return \`{ ok: false, error: { kind: "invalid-body", message } }\`, where \`message\` is a non-empty string.
- Otherwise return \`{ ok: true, value }\`, where \`value\` contains only \`toolId\`, \`memberId\` and \`dueAt\`.`,
            starter: `function decodeLoanResponse(status, body) {
  return { ok: true, value: body };
}
`,
            solution: `function decodeLoanResponse(status, body) {
  if (status < 200 || status > 299) return { ok: false, error: { kind: "http", status } };
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: { kind: "invalid-body", message: "expected an object" } };
  }
  const { toolId, memberId, dueAt } = body;
  if (typeof toolId !== "string") return { ok: false, error: { kind: "invalid-body", message: "toolId: expected a string" } };
  if (typeof memberId !== "string") return { ok: false, error: { kind: "invalid-body", message: "memberId: expected a string" } };
  if (typeof dueAt !== "number" || !Number.isFinite(dueAt)) {
    return { ok: false, error: { kind: "invalid-body", message: "dueAt: expected a number" } };
  }
  return { ok: true, value: { toolId, memberId, dueAt } };
}
`,
            tests: [
              {
                name: "decodes a valid loan",
                check: "decodeLoanResponse(200, { toolId: \"t-1\", memberId: \"m-104\", dueAt: 5 }).value.memberId === \"m-104\"",
              },
              {
                name: "strips unexpected fields",
                check: "!(\"admin\" in decodeLoanResponse(200, { toolId: \"t\", memberId: \"m\", dueAt: 1, admin: true }).value)",
              },
              {
                name: "reports an HTTP error",
                check: "(() => { const r = decodeLoanResponse(404, null); return r.ok === false && r.error.kind === \"http\" && r.error.status === 404; })()",
              },
              {
                name: "a 500 with a valid-looking body is still an HTTP error",
                check: "decodeLoanResponse(500, { toolId: \"t\", memberId: \"m\", dueAt: 1 }).error.kind === \"http\"",
              },
              {
                name: "rejects a string dueAt",
                check: "decodeLoanResponse(200, { toolId: \"t\", memberId: \"m\", dueAt: \"tomorrow\" }).error.kind === \"invalid-body\"",
              },
              {
                name: "rejects null",
                check: "decodeLoanResponse(200, null).error.kind === \"invalid-body\"",
              },
              {
                name: "invalid body has a message",
                check: "decodeLoanResponse(200, {}).error.message.length > 0",
              },
            ],
            hints: [
              "Check the status first: an error page is not a loan, whatever it contains.",
              "Rule out null explicitly; typeof null is \"object\".",
              "Build the value from the three known fields instead of returning body.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which line is the safest way to get a search input's value?",
              options: [
                "`(document.querySelector(\"#q\") as HTMLInputElement).value`",
                "`document.querySelector<HTMLInputElement>(\"#q\")!.value`",
                "`const el = document.querySelector(\"#q\"); if (el instanceof HTMLInputElement) el.value`",
                "`document.querySelector(\"#q\")?.value`",
              ],
              answer: 2,
              feedback: [
                "The cast is unchecked: if #q is missing or not an input, this fails at runtime.",
                "The type argument is an unchecked cast, and ! hides the null case.",
                "Correct. instanceof checks both existence and element type at runtime, and narrows.",
                "This is a type error: Element has no value property.",
              ],
              explain: "Narrow DOM elements with instanceof: it handles null and verifies the element type at runtime.",
            },
            {
              type: "single",
              prompt: "What type does the DOM library give the result of `await response.json()`?",
              options: ["`unknown`", "`any`", "`object`", "`string`"],
              answer: 1,
              feedback: [
                "That would be safer, but the library typing is any. Assign it to unknown yourself.",
                "Correct. json() returns Promise<any>, which silently switches off checking unless you assign it to unknown.",
                "The JSON could be a number, string, array or null, and the library does not use object.",
                "text() returns a string; json() parses it.",
              ],
              explain: "response.json() is typed Promise<any>. Assign it to unknown and parse it, or unchecked data spreads through your code.",
            },
          ],
          takeaways: [
            "Every query may return null; narrow elements with instanceof, not as.",
            "event.target is EventTarget | null because events bubble; narrow it before use.",
            "response.json() is any: assign to unknown and parse it.",
            "Represent network, HTTP and body failures as a typed union.",
          ],
          resources: [
            {
              title: "Using the Fetch API (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
              note: "Requests, responses, errors and aborting",
            },
            {
              title: "Response: json() method (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Web/API/Response/json",
              note: "What json() resolves to and when it rejects",
            },
            {
              title: "Document: querySelector() (MDN)",
              url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector",
              note: "Return value when nothing matches",
            },
          ],
          body: `The browser is the biggest boundary most frontend code crosses. Elements may be missing, events carry loosely typed targets, and every network response is just bytes until you check it. TypeScript's DOM library types are detailed, and used well they catch a lot. Used carelessly, with a few \`as\` casts, they hide exactly the bugs you wanted caught.

## Querying elements

\`\`\`typescript
// file: query.ts
export function readSearch(): string {
  const byTag = document.querySelector("input"); // HTMLInputElement | null
  const bySelector = document.querySelector("#tool-search"); // Element | null

  if (byTag) byTag.value.trim(); // tag-name queries return the specific element type

  // @ts-expect-error a generic Element has no value property
  bySelector?.value;

  const search = document.querySelector("#tool-search");
  if (!(search instanceof HTMLInputElement)) throw new Error("#tool-search must be an <input>");
  return search.value.trim(); // narrowed to HTMLInputElement
}
\`\`\`

Three points matter here.

1. **Every query can return null.** The element may not exist yet, or someone may have renamed the ID. Handle \`null\`; do not paper over it with \`!\`.
2. **Tag-name selectors are typed precisely**, because the library maps \`"input"\` to \`HTMLInputElement\`. Arbitrary selectors return \`Element\`, because the checker cannot read CSS.
3. **Narrow with \`instanceof\`, not \`as\`.** \`querySelector("#tool-search") as HTMLInputElement\` compiles even if the element is a \`<div>\`; the \`instanceof\` check fails loudly at the right place if the markup changes.

The generic form \`querySelector<HTMLInputElement>("#tool-search")\` is the same as a cast: it is not checked. Prefer \`instanceof\`.

## Typing events

\`\`\`typescript
// file: events.ts
export function wireForm(form: HTMLFormElement, onSearch: (query: string) => void): () => void {
  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const data = new FormData(form);
    const query = data.get("q"); // FormDataEntryValue | null, which is string | File | null
    if (typeof query === "string") onSearch(query.trim());
  }

  function handleInput(event: Event) {
    const target = event.target; // EventTarget | null: the event may come from any descendant
    if (target instanceof HTMLInputElement && target.name === "q") onSearch(target.value);
  }

  form.addEventListener("submit", handleSubmit); // the event name selects SubmitEvent
  form.addEventListener("input", handleInput);
  return () => {
    form.removeEventListener("submit", handleSubmit);
    form.removeEventListener("input", handleInput);
  };
}
\`\`\`

\`addEventListener\` is typed through an event map, so \`"submit"\` gives a \`SubmitEvent\` and \`"keydown"\` a \`KeyboardEvent\`. But \`event.target\` is always \`EventTarget | null\`, because with event bubbling the target can be any descendant of the element you listened on. \`event.currentTarget\` is the element the listener is attached to. Narrow the target with \`instanceof\` before reading element properties. \`FormData.get\` can return a \`File\`, so check for \`string\` before calling string methods.

## Fetch: the response is unknown

\`\`\`typescript
// file: fetch-client.ts
import { object, string, number, type Infer } from "./schema-lite";

export const LoanSchema = object({ toolId: string, memberId: string, dueAt: number });
export type Loan = Infer<typeof LoanSchema>;

export type FetchError =
  | { kind: "network"; message: string }
  | { kind: "http"; status: number }
  | { kind: "invalid-body"; message: string };

export type FetchResult<T> = { ok: true; value: T } | { ok: false; error: FetchError };

export async function getLoan(id: string, signal?: AbortSignal): Promise<FetchResult<Loan>> {
  let response: Response;
  try {
    response = await fetch(\`/api/loans/\${encodeURIComponent(id)}\`, signal ? { signal } : {});
  } catch (error) {
    return { ok: false, error: { kind: "network", message: String(error) } };
  }
  if (!response.ok) return { ok: false, error: { kind: "http", status: response.status } };

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    return { ok: false, error: { kind: "invalid-body", message: "Response was not JSON" } };
  }

  const parsed = LoanSchema.parse(body);
  return parsed.ok ? parsed : { ok: false, error: { kind: "invalid-body", message: parsed.error } };
}
\`\`\`

\`response.json()\` is typed as \`Promise<any>\` in the DOM library. That \`any\` is the single most common way unchecked data enters a typed frontend. Assign it to \`unknown\` immediately, as above, and parse it. (\`schema-lite.ts\` here is the same small schema module from Lesson 17, copied into this lesson's folder.)

Every failure mode is now a value with a type: the network failed, the server returned an error status, or the body was not what you expected. Callers \`switch\` on \`error.kind\`, and the checker makes sure they consider all three. The optional \`signal\` parameter lets a component cancel the request with an \`AbortController\` when the user navigates away. The caller should check \`signal.aborted\` before showing an error, because an abort can surface as \`network\` or, if the body was still being read, as \`invalid-body\`. Keeping the decoding separate from the request, as this lesson's exercise does, also means the riskiest part of the client can be unit-tested without any network at all.

:::warning Misconception: "the backend team gave us types, so we can skip validation"
Shared types (generated from an OpenAPI description, for example) tell you what the server *intends* to send. They do not prove what arrives: a deploy may be half-rolled-out, a proxy may return an HTML error page, a field may be \`null\` on old records. Generated types are an excellent starting point for your schema. They do not replace runtime checks at the boundary.
:::

\`\`\`typescript
// file: schema-lite.ts
export type Schema<T> = { parse(input: unknown): { ok: true; value: T } | { ok: false; error: string } };
export type Infer<S> = S extends Schema<infer T> ? T : never;

export const string: Schema<string> = {
  parse: (v) => (typeof v === "string" ? { ok: true, value: v } : { ok: false, error: "expected a string" }),
};
export const number: Schema<number> = {
  parse: (v) => (typeof v === "number" && Number.isFinite(v) ? { ok: true, value: v } : { ok: false, error: "expected a number" }),
};
export function object<S extends Record<string, Schema<unknown>>>(shape: S): Schema<{ [K in keyof S]: Infer<S[K]> }> {
  return {
    parse(input) {
      if (typeof input !== "object" || input === null || Array.isArray(input)) return { ok: false, error: "expected an object" };
      const out: Record<string, unknown> = {};
      for (const [key, schema] of Object.entries(shape)) {
        const r = schema.parse((input as Record<string, unknown>)[key]);
        if (!r.ok) return { ok: false, error: \`\${key}: \${r.error}\` };
        out[key] = r.value;
      }
      return { ok: true, value: out as { [K in keyof S]: Infer<S[K]> } };
    },
  };
}
\`\`\`

## Summary

Treat the DOM and the network as boundaries. Handle \`null\` from queries, narrow elements and event targets with \`instanceof\`, assign \`response.json()\` to \`unknown\`, and parse it into a precise type with every failure represented in a result union.`,
        },
        {
          id: "migrating-from-javascript",
          title: "Migrating from JavaScript incrementally",
          objectives: [
            "Plan an incremental migration with allowJs, checkJs and JSDoc",
            "Choose the order in which to convert files and enable strict flags",
            "Use visible, self-cleaning escape hatches during migration",
          ],
          keyTerms: [
            {
              term: "allowJs",
              definition: "An option that includes .js files in a TypeScript project so .ts files can import them.",
            },
            {
              term: "checkJs / @ts-check",
              definition: "Type-checking JavaScript files, project-wide or per file.",
            },
            {
              term: "JSDoc types",
              definition: "Type annotations written in comments, such as @param {string} name, that TypeScript can check in .js files.",
            },
            {
              term: "Strictness ratchet",
              definition: "Raising type-checking strictness step by step so coverage only increases.",
            },
          ],
          exercise: {
            type: "order",
            title: "Plan the migration",
            prompt: "Put these steps for migrating a working JavaScript app to strict TypeScript in a sensible order.",
            items: [
              "Add a tsconfig with allowJs and strict: false, and run tsc --noEmit in CI",
              "Add // @ts-check and JSDoc types to the most important JavaScript files",
              "Convert leaf modules such as utilities and domain models to .ts",
              "Convert the modules that import them, working inward",
              "Turn on noImplicitAny, then strictNullChecks, then the remaining strict flags",
              "Remove the remaining @ts-expect-error comments and explicit any types",
            ],
            explain: "Start by letting the compiler see the code without changing it, add checking cheaply with JSDoc, convert from the leaves inward so types flow outward, ratchet strictness one flag at a time, and finish by paying down the escape hatches.",
          },
          check: [
            {
              type: "single",
              prompt: "Why is `@ts-expect-error` preferred over `@ts-ignore` during a migration?",
              options: [
                "It suppresses errors on every following line",
                "It errors once the suppressed error is fixed",
                "It is the only directive that works in .js files",
                "It also stops the line from running at runtime",
              ],
              answer: 1,
              feedback: [
                "Both directives apply to the next line only.",
                "Correct. An unused @ts-expect-error is itself an error, so stale suppressions are found and removed.",
                "Both directives work in checked JavaScript files.",
                "Comments never affect runtime behaviour.",
              ],
              explain: "@ts-expect-error is self-cleaning: when the error it expects disappears, the directive reports TS2578.",
            },
          ],
          takeaways: [
            "Migrate incrementally so the app compiles and ships at every step.",
            "JSDoc plus // @ts-check type-checks JavaScript without renaming it.",
            "Convert leaf modules first; ratchet strict flags one at a time.",
            "Prefer @ts-expect-error and explicit, commented any; track them as metrics.",
          ],
          resources: [
            {
              title: "Migrating from JavaScript",
              url: "https://www.typescriptlang.org/docs/handbook/migrating-from-javascript.html",
              note: "Official migration guide",
            },
            {
              title: "JSDoc Reference",
              url: "https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html",
              note: "JSDoc tags TypeScript understands in .js files",
            },
            {
              title: "JS Projects Utilizing TypeScript",
              url: "https://www.typescriptlang.org/docs/handbook/intro-to-js-ts.html",
              note: "checkJs and @ts-check",
            },
          ],
          body: `Most professional TypeScript work happens in codebases that started as JavaScript. A "big bang" rewrite, renaming every file and fixing errors for weeks on a long-lived branch, rarely ends well: the branch drifts from main, reviews become impossible, and the team loses confidence. Successful migrations are incremental. The codebase compiles and ships at every step, and the type checker's coverage grows like a ratchet that only turns one way.

## Step 1: let TypeScript see the JavaScript

Add a \`tsconfig.json\` with \`allowJs: true\`, so \`.js\` files are part of the project and \`.ts\` files can import them. Start with \`checkJs: false\`: nothing changes for the JavaScript yet, but new files can be written in TypeScript straight away, and \`tsc --noEmit\` runs in CI from day one. On TypeScript 6.0 and later, also set \`strict: false\` explicitly, because \`strict\` is now on by default. Step 4 turns it back on in stages.

## Step 2: check JavaScript with JSDoc

You can type-check a JavaScript file without renaming it. Add \`// @ts-check\` at the top of a file (or turn on \`checkJs\` for the whole project) and describe types in **JSDoc** comments:

\`\`\`javascript
// file: loans.js
// @ts-check

/**
 * @typedef {object} Loan
 * @property {string} toolId
 * @property {string} memberId
 * @property {number} dueAt
 */

/**
 * @param {Loan[]} loans
 * @param {number} now
 * @returns {Loan[]}
 */
export function overdue(loans, now) {
  return loans.filter((loan) => loan.dueAt < now);
}

/** @type {Loan} */
const sample = { toolId: "t-1", memberId: "m-104", dueAt: 0 };

// @ts-expect-error dueAt is a number, so this comparison with a string is reported
overdue([sample], "today");

export { sample };
\`\`\`

Every check you learned in this course now applies to this \`.js\` file. JSDoc types are a good fit for code that must stay JavaScript (build scripts, configuration files, a library whose maintainers prefer it), and a gentle first step for files you will convert later. The file runs unchanged, because comments are ignored at runtime.

TypeScript files can import from checked JavaScript and see its types:

\`\`\`typescript
// file: report.ts
import { overdue, type Loan } from "./loans.js";

export function overdueCount(loans: Loan[], now: number): number {
  return overdue(loans, now).length;
}
\`\`\`

:::note Version note
TypeScript 7.0 reworked its JavaScript and JSDoc support and dropped some older patterns, including the JSDoc \`@enum\` tag and Closure-style function type syntax. If a migration relies on those, check the 7.0 announcement before upgrading. Source: [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/).
:::

## Step 3: convert files from the leaves inward

Rename files from \`.js\` to \`.ts\` starting with **leaves**: modules that import nothing else from your project, such as utilities and domain models. Their types then flow outward to every file that imports them. Converting an entry point first gives you a typed file surrounded by untyped dependencies, which helps little.

For each file: rename it, fix the errors, replace JSDoc with TypeScript syntax, and keep the change small enough to review in one sitting. A good pull request converts a handful of related files, not a whole folder.

## Step 4: ratchet strictness

A legacy codebase may produce thousands of errors under \`strict\`. Do not turn strictness off for good, and do not try to fix everything at once. Common ratchets:

- **Turn on strict flags one at a time.** Keep \`strict: false\` and add \`noImplicitAny\` first (it finds the untyped holes), then \`strictNullChecks\` (usually the largest and most valuable), then the rest. When all of them are on, replace them with \`strict: true\`.
- **Strict for new code, tolerated for old.** Some teams keep a list of files that are allowed to fail a flag and make CI reject any *new* entries. The list only ever shrinks.
- **Use project references** (next lesson) to give converted packages a stricter \`tsconfig\` than unconverted ones.

## Step 5: be honest about the gaps

During migration you will need escape hatches. Choose ones that stay visible:

\`\`\`typescript
// file: escape-hatches.ts
function legacyFormat(value: number): string {
  return value.toFixed(2);
}

export function renderPrice(): string {
  // @ts-expect-error legacyFormat takes a number; fix this caller in the date-picker ticket
  return legacyFormat("12");
}

// An @ts-ignore comment would also silence this, but it would keep silencing it
// after the bug is fixed. @ts-expect-error fails the build once the error is gone,
// so stale suppressions get removed.
\`\`\`

\`@ts-expect-error\` is better than \`@ts-ignore\` because it is self-cleaning. An explicit \`any\` with a comment is better than an implicit one, and a lint rule can count them. Track the number of suppressions and \`any\`s as a migration metric, and expect it to fall.

:::warning Misconception: "converting a file to .ts makes it safe"
Renaming a file and sprinkling \`any\` until the errors stop produces a TypeScript file with JavaScript's guarantees. The value of a migration comes from the types being accurate, especially at boundaries: API responses, storage and user input. Prioritise those, using the parsing patterns from Lessons 8 and 19.
:::

## Summary

Migrate incrementally: include JavaScript with \`allowJs\`, check it with JSDoc and \`// @ts-check\`, convert leaf modules first, ratchet strict flags one at a time, and use visible, self-cleaning escape hatches such as \`@ts-expect-error\` while you go.`,
        },
        {
          id: "declarations-and-publishing",
          title: "Declaration files, publishing and project references",
          objectives: [
            "Generate and read declaration files",
            "Describe a package's entry points with exports and a types condition",
            "Structure a larger codebase with project references and tsc --build",
          ],
          keyTerms: [
            {
              term: "Declaration file (.d.ts)",
              definition: "A file of types describing a module's exports without its implementation.",
            },
            {
              term: "exports field",
              definition: "The package.json field listing a package's public entry points, read by Node.js and by TypeScript under node16, nodenext or bundler resolution.",
            },
            {
              term: "isolatedDeclarations",
              definition: "An option (5.5+) requiring exports to be annotated well enough to emit declarations file by file.",
            },
            {
              term: "Project references",
              definition: "Links between tsconfig projects so each builds separately, in order, from its dependencies' declarations.",
            },
          ],
          exercise: {
            type: "match",
            title: "Match the setting to its job",
            prompt: "Match each setting to what it does when publishing or structuring a TypeScript codebase.",
            pairs: [
              ["declaration: true", "Writes .d.ts files next to the compiled output"],
              ["declarationMap: true", "Lets go-to-definition in a consumer jump to your .ts source"],
              ["\"types\" condition in exports", "Points TypeScript at the declarations for an entry point"],
              ["composite: true", "Marks a project that other projects can reference"],
              ["tsc --build", "Builds referenced projects in dependency order, skipping unchanged ones"],
              [
                "isolatedDeclarations",
                "Requires exports to be annotated so declarations can be emitted per file",
              ],
            ],
            explain: "Declarations and their maps describe your code to consumers; the types condition tells TypeScript where to find them; composite projects, references and tsc --build structure larger codebases.",
          },
          check: [
            {
              type: "single",
              prompt: "A package adds an `exports` field listing only `\".\"`. A consumer's existing `import { x } from \"pkg/dist/helpers.js\"` now fails. Why?",
              options: [
                "Deep imports require a types condition of their own",
                "exports hides every path that it does not list",
                "exports only works for consumers using CommonJS",
                "The helpers file was removed from the published tarball",
              ],
              answer: 1,
              feedback: [
                "No types condition can help: the path is not exported at all.",
                "Correct. Once exports exists, only listed paths (or patterns) can be imported. Add the path if it is meant to be public.",
                "exports works for both module systems, through conditions such as import and require.",
                "The file can still be in the package; it just cannot be imported from outside.",
              ],
              explain: "The exports field defines the package's public surface. Unlisted subpaths are not resolvable by consumers.",
            },
          ],
          takeaways: [
            "Consumers read .d.ts files; generate them with declaration and declarationMap.",
            "List entry points in exports and put the types condition first.",
            "Test a packed package from a scratch consumer project before publishing.",
            "Project references split large codebases and enforce dependency direction.",
          ],
          resources: [
            {
              title: "Modules reference: package.json exports",
              url: "https://www.typescriptlang.org/docs/handbook/modules/reference.html",
              note: "How TypeScript resolves exports and the types condition",
            },
            {
              title: "Publishing declaration files",
              url: "https://www.typescriptlang.org/docs/handbook/declaration-files/publishing.html",
              note: "Including declarations in a package",
            },
            {
              title: "Project References",
              url: "https://www.typescriptlang.org/docs/handbook/project-references.html",
              note: "composite, references and tsc --build",
            },
          ],
          body: `When your TypeScript code is used by other code, whether a package on a registry or a shared folder in a monorepo, the consumers do not read your \`.ts\` files. They read compiled JavaScript plus **declaration files** (\`.d.ts\`) that describe its types. Getting declaration output, package metadata and project structure right is what makes a library pleasant to use instead of a source of mysterious "could not find a declaration file" errors.

## What a declaration file is

A \`.d.ts\` file contains only types: the shape of a module's exports without any implementation. Here is one for a small lending module, followed by a consumer that relies on it:

\`\`\`typescript
// file: lending.d.ts
export type MemberId = string & { readonly __brand: "MemberId" };

export interface Loan {
  readonly toolId: string;
  readonly memberId: MemberId;
  readonly dueAt: number;
}

export declare function parseMemberId(input: string): { ok: true; value: MemberId } | { ok: false; error: string };
export declare function overdue(loans: readonly Loan[], now: number): Loan[];
\`\`\`

\`\`\`typescript
// file: consumer.ts
import { overdue, parseMemberId, type Loan } from "./lending";

export function countOverdue(loans: readonly Loan[], now: number): number {
  return overdue(loans, now).length;
}

export function lookup(raw: string): string {
  const id = parseMemberId(raw);
  return id.ok ? id.value : id.error;
}

// @ts-expect-error the declaration says now is a number
overdue([], "today");
\`\`\`

The consumer is fully checked against the declarations, even though no implementation is visible. That is also how \`@types/*\` packages describe libraries written in plain JavaScript.

You rarely write \`.d.ts\` files by hand for your own code. Set \`declaration: true\` and the compiler generates them from your \`.ts\` sources. Add \`declarationMap: true\` so "go to definition" in a consumer's editor jumps to your source rather than the \`.d.ts\`. That works only if you publish the source files too. If a bundler produces the JavaScript, use \`emitDeclarationOnly: true\` so \`tsc\` writes only the declarations.

:::note Version note
TypeScript 5.5 added \`isolatedDeclarations\`. It requires exported functions and values to have explicit enough types that a declaration file can be produced from each file on its own, without running the full type checker. That lets other tools generate declarations quickly and in parallel. Source: [TypeScript 5.5 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html).
:::

In practice, \`isolatedDeclarations\` asks for the same habit Lesson 3 recommended: annotate the return types of exported functions.

## A build config for a library

The tsconfig in Lesson 2 only checks code. When \`tsc\` writes the files that Node.js will load, use a separate \`tsconfig.build.json\` and run \`tsc -p tsconfig.build.json\`:

\`\`\`json
{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "erasableSyntaxOnly": true,
    "rewriteRelativeImportExtensions": true,
    "declaration": true,
    "declarationMap": true,
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src"],
  "exclude": ["src/**/*.test*.ts"]
}
\`\`\`

The \`exclude\` line keeps unit tests and type tests out of \`dist\`. The checking config from Lesson 2 still includes them.

With \`nodenext\`, TypeScript follows Node.js's own rules, so the package needs \`"type": "module"\` in its \`package.json\` to produce ES modules. Write relative imports with their extension, \`import { x } from "./x.ts"\`, and \`rewriteRelativeImportExtensions\` turns them into \`./x.js\` in the emitted JavaScript. Do not emit a Node.js package with \`bundler\` resolution and extensionless imports: \`tsc\` accepts \`"./x"\` and leaves it unchanged, and then Node.js fails with \`ERR_MODULE_NOT_FOUND\`.

## Package metadata: exports and types

Modern packages describe their entry points with the \`exports\` field in \`package.json\`. TypeScript reads it when \`moduleResolution\` is \`node16\`, \`nodenext\` or \`bundler\`. It always matches the \`types\` condition, and conditions are checked in order, so put \`types\` first in each block:

\`\`\`json
{
  "name": "@library-co-op/lending",
  "type": "module",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "default": "./dist/index.js"
    },
    "./schema": {
      "types": "./dist/schema.d.ts",
      "default": "./dist/schema.js"
    }
  },
  "files": ["dist", "src", "!src/**/*.test*.ts"]
}
\`\`\`

\`files\` lists what goes into the published package. It includes \`src\` because the declaration maps in \`dist\` point to those source files. The entry that starts with \`!\` leaves the tests out. Consumers still cannot import them, because \`exports\` does not list them.

Two consequences catch people out. First, once \`exports\` exists, **only the listed paths can be imported**; a consumer can no longer reach into \`dist/internal/helpers.js\`. That is usually what you want, because it makes your public API explicit. Second, consumers using the old \`node10\` resolution do not read \`exports\` at all.

:::note Version note
TypeScript 6.0 deprecated \`moduleResolution: node\` (also called \`node10\`), and TypeScript 7.0 turns that deprecation into an error. Packages that still rely only on the top-level \`types\` and \`main\` fields should add \`exports\`, and consumers should move to \`nodenext\` or \`bundler\`. Sources: [Announcing TypeScript 6.0](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) and the [modules reference](https://www.typescriptlang.org/docs/handbook/modules/reference.html).
:::

Before publishing, test the package as a consumer would: pack it, install the tarball into a scratch project, and import every entry point with a strict \`tsconfig\`. This catches missing files, wrong paths and declarations that reference types you forgot to export.

## Project references for larger codebases

In a monorepo, one huge \`tsconfig.json\` makes every check slow and lets any file import any other. **Project references** split the code into projects with explicit dependencies:

\`\`\`json
{
  "compilerOptions": { "composite": true, "declaration": true, "outDir": "dist", "rootDir": "src" },
  "include": ["src"],
  "references": [{ "path": "../domain" }]
}
\`\`\`

\`composite: true\` marks a project that others can reference. \`references\` lists the projects this one depends on; it consumes their *declaration output* rather than rechecking their sources. \`tsc --build\` (or \`tsc -b\`) builds projects in dependency order and skips those that have not changed. References also enforce architecture: if the domain package does not reference the UI package, the domain code cannot import from it.

:::note Version note
TypeScript 7.0 can build referenced projects in parallel. The \`--builders\` flag (used with \`--build\`) controls how many projects build at once, and \`--checkers\` controls type-checking parallelism; both are labelled experimental. Source: [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/).
:::

References are also a migration tool: a converted package can have a strict \`tsconfig\` while a legacy package next to it keeps a looser one.

## Summary

Build Node.js libraries with \`nodenext\` and explicit import extensions. Generate declarations with \`declaration\` and \`declarationMap\`, annotate exported functions so \`isolatedDeclarations\` can work, describe entry points with \`exports\` and a \`types\` condition listed first, test the packed package as a consumer, and split large codebases with project references and \`tsc --build\`.`,
        },
        {
          id: "testing-types-and-ci",
          title: "Testing types, linting and CI",
          objectives: [
            "Write negative type tests with @ts-expect-error",
            "Write positive type tests with an exact-equality helper",
            "Set up type checking, typed linting and tests as CI checks",
          ],
          keyTerms: [
            {
              term: "Type test",
              definition: "A file checked by the compiler that asserts a type is, or is not, what you expect.",
            },
            {
              term: "TS2578",
              definition: "The error for an unused @ts-expect-error directive.",
            },
            {
              term: "Typed linting",
              definition: "Lint rules that use the type checker's information, such as detecting floating promises.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Write type tests and plan a CI gate",
            prompt: `First write a pair of brands and the tests that protect them. Then plan where those tests run.

The TypeScript compiler checks the first part. Paste the code into the [TypeScript Playground](https://www.typescriptlang.org/play/), or into a \`.ts\` file in a strict project where you run \`npx tsc --noEmit\`.

\`\`\`typescript
// 1. Turn these into branded types, as in Lesson 8.
export type MemberId = string;
export type ToolId = string;

export declare function lend(memberId: MemberId, toolId: ToolId): { memberId: MemberId; dueAt: number };

export function negativeTests(member: MemberId, tool: ToolId): void {
  lend(member, tool); // must compile
  // 2. Add two calls that must be rejected: a plain string as the member ID,
  //    and the two IDs swapped. Put a // @ts-expect-error reason above each.
}

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;
export type Cases = [
  Expect<Equal<Equal<MemberId, string>, false>>, // a brand is not a plain string
  // 3. Add a case: the receipt that lend returns has exactly { memberId: MemberId; dueAt: number }.
];
\`\`\`

4. When it compiles, change \`MemberId\` back to \`string\`. The compiler must now report an unused \`@ts-expect-error\` and a failed \`Expect\`. If it stays quiet, your tests protect nothing. Then restore the brand.
5. For this project or one you work on, write two or three sentences: which checks would you require on every pull request, and which counts should only go down?

Paste your code and your answer to step 5 below, then compare them with the model.`,
            guidance: `A strong answer:

- Compiles with the brands in place and fails when either brand is weakened. You tried this in step 4 instead of assuming it.
- Has one specific error under each \`@ts-expect-error\`, with a reason in the comment.
- Lists \`tsc --noEmit\` (or \`tsc -b\`), typed linting and unit tests as required checks, and says why each catches something the others miss. For example, only typed linting reports a floating promise.
- Tracks counts that should only fall: explicit \`any\`, \`@ts-expect-error\` comments left from a migration, files on loose settings.`,
            modelAnswer: `\`\`\`typescript
declare const brand: unique symbol;
type Brand<T, Name extends string> = T & { readonly [brand]: Name };
export type MemberId = Brand<string, "MemberId">;
export type ToolId = Brand<string, "ToolId">;

export declare function lend(memberId: MemberId, toolId: ToolId): { memberId: MemberId; dueAt: number };

export function negativeTests(member: MemberId, tool: ToolId): void {
  lend(member, tool); // must compile
  // @ts-expect-error a plain string is not a MemberId
  lend("m-104", tool);
  // @ts-expect-error the IDs are the wrong way round
  lend(tool, member);
}

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;
export type Cases = [
  Expect<Equal<Equal<MemberId, string>, false>>,
  Expect<Equal<ReturnType<typeof lend>, { memberId: MemberId; dueAt: number }>>,
];
\`\`\`

Step 5, for the tool library: every pull request must pass \`tsc --noEmit\`, typed linting and the unit tests. The type check protects the brands, the linter finds unhandled promises, and the unit tests check that the parsers reject bad IDs at run time. We track the number of explicit \`any\` types and suppressions, and neither may rise.`,
          },
          check: [
            {
              type: "single",
              prompt: "Why does the `Equal<A, B>` helper compare two generic function types instead of using `A extends B ? B extends A ? true : false : false`?",
              options: [
                "The simple version is slower for the checker",
                "The simple version treats any as equal to other types",
                "The simple version does not work on object types",
                "Generic functions are required inside type tests",
              ],
              answer: 1,
              feedback: [
                "Speed is not the issue; correctness is.",
                "Correct. any is assignable both ways, so mutual assignability says any equals string. The generic-function trick does not.",
                "Mutual assignability works on object types; it is just too forgiving.",
                "Type tests can use any type-level code; this is a technique, not a rule.",
              ],
              explain: "Mutual assignability cannot tell any from a real type, or readonly from mutable. The generic-function comparison checks for identical types.",
            },
          ],
          takeaways: [
            "@ts-expect-error makes a type error into a test that a misuse stays rejected.",
            "An exact Equal/Expect helper, or a runner's type-test API, checks inferred types.",
            "Test shared, inferred and public types, not every type.",
            "Make tsc, typed linting and unit tests required checks in CI.",
          ],
          resources: [
            {
              title: "Testing Types (Vitest)",
              url: "https://vitest.dev/guide/testing-types",
              note: "expectTypeOf, assertType and --typecheck",
            },
            {
              title: "typescript-eslint: Typed Linting",
              url: "https://typescript-eslint.io/getting-started/typed-linting/",
              note: "Enabling rules that use type information",
            },
            {
              title: "no-floating-promises",
              url: "https://typescript-eslint.io/rules/no-floating-promises/",
              note: "The rule that catches unhandled promises",
            },
          ],
          body: `Types are code, and code that nobody tests eventually breaks. A utility type that silently turns into \`any\` after a refactor, or a schema whose inferred type drifts from what the API returns, will not fail any unit test, because unit tests only see runtime behaviour. This lesson covers how to test types directly, and how to make type checking and linting part of continuous integration (CI) so that a green build means the types are still telling the truth.

## Negative tests with @ts-expect-error

You have used this all through the course. \`// @ts-expect-error\` above a line asserts that the line has a type error. If it does not, the comment itself is an error (TS2578). That makes it a test: "this misuse must stay rejected".

\`\`\`typescript
// file: lend.test-types.ts
type MemberId = string & { readonly __brand: "MemberId" };
declare function lend(memberId: MemberId, toolId: string): void;

export function negativeTests(rawId: string, toolId: string): void {
  // @ts-expect-error a raw string must not be accepted as a MemberId
  lend(rawId, toolId);
}
\`\`\`

If a later refactor weakened \`MemberId\` to plain \`string\`, this file would stop compiling, and the build would point at the guarantee that was lost.

Always add a short reason after the directive, and keep each one to a single, specific line: an \`@ts-expect-error\` on a long statement can be satisfied by a *different* error than the one you meant.

## Positive tests: asserting exact types

To assert that a type is exactly what you expect, a few lines of type-level code are enough:

\`\`\`typescript
// file: type-assert.ts
export type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
export type Expect<T extends true> = T;
\`\`\`

\`Equal\` uses a well-known trick: two generic function types are only considered identical when \`A\` and \`B\` are identical, so it distinguishes \`any\` from \`string\` and \`readonly\` from mutable, which a simple \`A extends B\` check would not. \`Expect\` only accepts \`true\`, so a wrong type is a compile error.

\`\`\`typescript
// file: schema.test-types.ts
import type { Equal, Expect } from "./type-assert";

type Schema<T> = { parse(input: unknown): { ok: true; value: T } | { ok: false; error: string } };
type Infer<S> = S extends Schema<infer T> ? T : never;
declare const LoanSchema: Schema<{ toolId: string; dueAt: number }>;

type Loan = Infer<typeof LoanSchema>;

export type Cases = [
  Expect<Equal<Loan, { toolId: string; dueAt: number }>>,
  Expect<Equal<Infer<Schema<string>>, string>>,
  // @ts-expect-error Infer must not collapse to any
  Expect<Equal<Loan, any>>,
];
\`\`\`

These files contain no runtime code worth running. They are "executed" by the type checker: if \`tsc --noEmit\` passes, the tests pass. Put them next to the code they test and make sure the \`tsconfig.json\` you check with includes them. Put \`.test\` in the file name, as in \`schema.test-types.ts\`, so that Lesson 21's build config and \`files\` list leave them out of the package.

:::tip Tooling for type tests
Test runners can help. Vitest, for example, provides \`expectTypeOf\` and \`assertType\`, and type-checks files matching \`*.test-d.ts\` when run with \`--typecheck\`. See [Testing Types in Vitest](https://vitest.dev/guide/testing-types). The hand-written \`Equal\` above needs no dependencies and works with any runner.
:::

## What to test

You do not need type tests for ordinary application code; normal type checking covers it. Write them for:

- **Shared utility types** and anything with conditional or mapped types.
- **Inferred types from schemas**, so the derived type keeps matching the API contract.
- **Public package APIs**: overloads, generics and their inference, and the misuses they must reject.
- **Brands and other guarantees** that are easy to weaken by accident.

## Linting with type information

A linter catches patterns the compiler allows but your team does not. For TypeScript, the standard tool is **typescript-eslint**. Three of its most valuable rules are below. The first needs type information; the other two work on syntax alone:

- \`no-floating-promises\`: a promise that is neither awaited nor handled. This is the bug Lesson 18 said the compiler cannot see.
- \`no-explicit-any\`: makes every \`any\` a visible, reviewable decision.
- \`ban-ts-comment\`: can require descriptions on \`@ts-expect-error\` and forbid \`@ts-ignore\`.

:::note Version note
TypeScript 7.0 shipped without a compiler API. TypeScript 7.1 added a new one, but it is different from the old API, so existing tools must be ported to it. In December 2026, typescript-eslint supports TypeScript versions below 6.1. Sources: [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/), [Announcing TypeScript 7.1](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/) and [typescript-eslint's supported versions](https://typescript-eslint.io/users/dependency-versions/).
:::

The simplest setup is therefore to stay on TypeScript 6.0 and install the linter:

\`\`\`bash
npm install --save-dev typescript@6.0 eslint @eslint/js typescript-eslint
\`\`\`

If you want the native 7.0 \`tsc\` as well, installing \`@typescript/typescript6\` next to it is not enough, because typescript-eslint loads the package named \`typescript\`. Use npm aliases in \`package.json\`, as the 7.0 announcement recommends. The linter then gets the 6.0 API, and \`npx tsc\` runs 7.0:

\`\`\`json
{
  "devDependencies": {
    "@typescript/native": "npm:typescript@^7.0.2",
    "typescript": "npm:@typescript/typescript6@^6.0.2"
  }
}
\`\`\`

Either way, this \`eslint.config.mjs\` turns on typed linting. \`projectService\` tells the linter to use the \`tsconfig.json\` that covers each file:

\`\`\`javascript
import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig({
  files: ["src/**/*.ts"],
  extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked],
  languageOptions: { parserOptions: { projectService: true } },
});
\`\`\`

The \`recommendedTypeChecked\` preset includes all three rules above. Test the setup once: add a call to an async function without \`await\` and check that \`npx eslint .\` reports \`no-floating-promises\`.

## A CI pipeline

A typical pipeline for a TypeScript project runs, on every pull request:

\`\`\`bash
npm ci
npx tsc --noEmit          # or: npx tsc -b for project references
npx eslint .              # typed lint rules
npx vitest run            # unit tests, including runtime checks of guards and parsers
\`\`\`

Make each step a required check, so a pull request cannot merge with type errors. Keep the type check fast enough to run locally before pushing; with the native 7.0 compiler, that is realistic even for large codebases. Track migration metrics (\`any\` count, suppressions, files still on loose settings) in the same pipeline, so they can only go down.

## Summary

Use \`@ts-expect-error\` for negative type tests and an \`Equal\`/\`Expect\` pair (or your runner's type-testing API) for positive ones. Test shared and inferred types, not every type. Run \`tsc --noEmit\`, typed lint rules and unit tests as required CI checks.`,
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A component calls `saveLoan(loan)`, which returns a promise, without `await` or `.catch()`. When the server rejects the request, nothing is shown to the user and the console shows an unhandled rejection.",
            prompt: "Which safeguard catches this before it ships?",
            options: [
              "Turning on strictNullChecks in tsconfig",
              "Annotating saveLoan's return type as Promise<void>",
              "The typed lint rule no-floating-promises",
              "Marking the calling component function as async",
            ],
            answer: 2,
            feedback: [
              "strictNullChecks concerns null and undefined, not unhandled promises.",
              "The annotation describes the promise; ignoring it is still legal TypeScript.",
              "Correct. The rule uses type information to flag promises that are neither awaited nor handled.",
              "An async caller can still forget to await; nothing forces it.",
            ],
            explain: "The compiler allows ignoring a promise. Typed linting with no-floating-promises catches it.",
          },
          {
            type: "debug",
            prompt: "This fetch helper compiles, but unchecked data can flow through it. Click the line that lets it in.",
            language: "typescript",
            code: `async function getTool(id: string): Promise<Tool> {
  const res = await fetch(\`/api/tools/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const body = await res.json();
  return body;
}`,
            answerLine: 4,
            fix: "  const body: unknown = await res.json();",
            explain: "res.json() returns any, so body is any and is returned as a Tool without any check. Type it as unknown, and the compiler then rejects `return body` until you validate it, for example with the schema's parse function.",
          },
          {
            type: "single",
            prompt: "In a mid-migration codebase, which file should usually be converted to TypeScript first?",
            options: [
              "The app's entry point, which imports everything",
              "A date utility module that imports nothing internal",
              "The largest file, to get the hardest part done",
              "Whichever file had the most recent bug report",
            ],
            answer: 1,
            feedback: [
              "Its dependencies would still be untyped, so it gains little.",
              "Correct. Leaf modules convert cleanly, and their types flow outward to every importer.",
              "Size is not the best guide; dependency order is.",
              "Bug history may set priorities later, but leaves come first for types to flow.",
            ],
            explain: "Convert leaves first so each converted module gives accurate types to the files that import it.",
          },
          {
            type: "multi",
            prompt: "Which of these belong in a package's published output for TypeScript consumers? Select all that apply.",
            options: [
              "Compiled .js files",
              ".d.ts declaration files",
              "An exports field with a types condition",
              "The project's tsconfig.json for consumers to extend",
              "Test files and their fixtures",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct. Consumers run the JavaScript.",
              "Correct. Consumers type-check against the declarations.",
              "Correct. It tells Node.js and TypeScript where each entry point and its types live.",
              "Consumers use their own tsconfig; yours is a build input, not part of the package's API.",
              "Tests and fixtures serve the package's own development. Consumers never import them, and they only add weight to the install.",
            ],
            explain: "A typed package ships JavaScript, declarations and metadata that maps entry points to both.",
          },
          {
            type: "fill",
            prompt: "An unused `// @ts-expect-error` directive is reported as error TS____.",
            accept: ["2578"],
            explain: "TS2578 (\"Unused '@ts-expect-error' directive\") is what makes @ts-expect-error usable as a negative type test.",
          },
          {
            type: "single",
            prompt: "A form handler reads `event.target.value` and gets a type error. What is the correct fix?",
            options: [
              "Cast the target with `as HTMLInputElement`",
              "Narrow with `instanceof HTMLInputElement`",
              "Change the handler parameter to any",
              "Use a non-null assertion on target",
            ],
            answer: 1,
            feedback: [
              "The cast is unchecked: a click from another element would still reach .value.",
              "Correct. Events bubble, so the target can be any descendant; instanceof checks at runtime and narrows.",
              "any removes checking for the whole handler.",
              "Removing null does not make an EventTarget into an input.",
            ],
            explain: "event.target is EventTarget | null. Narrow it with instanceof before reading element-specific properties.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Migrate a tool-lending library module to strict TypeScript",
    brief: `A volunteer-run community tool library lends drills, ladders and garden tools to its members. Its web app grew out of one JavaScript file, \`lending.js\`, which creates loans, works out overdue status and late fees, and loads a member's loans from the library's JSON API. It works most of the time. The volunteers want to add features without breaking it, so they have asked you to migrate the module to strict TypeScript and leave it safer than you found it.

Your job is an incremental, documented migration, not a rewrite from scratch. The module's behaviour should stay the same, except where the types reveal a genuine bug, which you fix and record.

This is the starter module:

\`\`\`javascript
// lending.js: the module you will migrate (save it in src/ and keep it working)
const DAY = 24 * 60 * 60 * 1000;

export const RULES = {
  power: { maxDays: 7, depositPence: 2000 },
  garden: { maxDays: 14, depositPence: 500 },
  hand: { maxDays: 10, depositPence: 0 },
};

export function createLoan(member, tool, now) {
  if (member.status === "suspended") return { error: "Member is suspended" };
  if (member.activeLoans >= member.maxLoans) return { error: "Loan limit reached" };
  if (tool.onLoan) return { error: "Tool is already on loan" };
  const rule = RULES[tool.category];
  return {
    status: "active",
    toolId: tool.id,
    memberId: member.id,
    dueAt: now + rule.maxDays * DAY,
    depositPence: rule.depositPence,
  };
}

export function loanStatus(loan, now) {
  if (loan.returnedAt) return "returned";
  if (now > loan.dueAt) return "overdue";
  return "active";
}

export function daysOverdue(loan, now) {
  return Math.floor((now - loan.dueAt) / DAY);
}

export function lateFeePence(loan, now) {
  const days = daysOverdue(loan, now);
  return days > 0 ? Math.min(days * 50, 1500) : 0;
}

export async function fetchMemberLoans(baseUrl, memberId) {
  const res = await fetch(baseUrl + "/members/" + memberId + "/loans");
  const data = await res.json();
  return data.loans;
}
\`\`\`

Several real problems are hidden in it, of the kinds this course covers: results with two incompatible shapes, an unknown category that crashes, a timestamp check that treats \`0\` as missing, a network response that is never checked, and an ID that is never encoded. Do not fix them blindly up front. Let the migration surface them, then fix each one and write it up.

Deliver a small repository (or a folder in your portfolio) containing:

- \`src/\` with the migrated TypeScript modules and a strict \`tsconfig.json\` (\`strict\`, \`noUncheckedIndexedAccess\`, \`erasableSyntaxOnly\`, \`verbatimModuleSyntax\`).
- A domain model built from discriminated unions (\`Loan\`, \`CheckoutError\`) and branded \`MemberId\` and \`ToolId\` types with parsing constructors.
- A typed API client whose responses are parsed at runtime, returning a \`Result\` with a discriminated error union.
- Generated declaration files, so the module could be published or shared in a monorepo.
- Unit tests for the runtime behaviour, and type tests for the guarantees.
- \`MIGRATION.md\`: a migration log listing each step you took, each bug the types revealed, and the escape hatches still in place.

You can use any test runner and any editor. Use TypeScript 6.0 or later, and say which version in your log. TypeScript 6.0 is the simplest choice, because typed linting works with it directly. On 7.0 or later, set up the npm aliases from Lesson 22 first.`,
    requirements: [
      "tsc --noEmit passes with strict, noUncheckedIndexedAccess, erasableSyntaxOnly and verbatimModuleSyntax enabled, and no @ts-ignore comments",
      "Loan states (active, overdue, returned) and checkout failures are discriminated unions, and every switch over them ends with an exhaustiveness check",
      "MemberId and ToolId are branded types that can only be created by parsing functions returning a Result",
      "Category is derived from an as-const CATEGORIES array, and the loan rules are an as-const object checked with satisfies against Record<Category, Rule>",
      "fetchMemberLoans assigns the response body to unknown, checks the HTTP status, validates every loan at runtime and returns a Result whose error is a union of network, http and invalid-body cases",
      "tsc emits .d.ts files and a package.json exports field with a types condition points at them",
      "The project includes at least three negative type tests (@ts-expect-error) and two exact-type assertions",
      "MIGRATION.md records each migration step, each bug found with its fix, and the remaining explicit any or @ts-expect-error uses with reasons",
    ],
    milestones: [
      {
        id: "baseline",
        title: "Baseline: let TypeScript see the JavaScript",
        description: "Add a tsconfig with allowJs, add // @ts-check and JSDoc types to lending.js, and write unit tests that pin down its current behaviour before you change anything.",
        checks: [
          "tsc --noEmit runs against the unchanged JavaScript",
          "Unit tests cover createLoan, loanStatus, daysOverdue and lateFeePence",
          "MIGRATION.md has a first entry listing every error @ts-check reported",
        ],
      },
      {
        id: "domain-model",
        title: "Domain model in strict TypeScript",
        description: "Rename to .ts, model loans and checkout results as discriminated unions, add branded IDs with parsers, derive Category from an as-const array, and check the as-const rules object against Record<Category, Rule> with satisfies.",
        checks: [
          "createLoan returns a Result whose error side is a CheckoutError union",
          "An unknown category is a compile error where it is a literal, and a handled error where it comes from data",
          "Adding a new loan status causes compile errors in every switch that does not handle it",
        ],
      },
      {
        id: "api-client",
        title: "A validated API client",
        description: "Rewrite fetchMemberLoans to encode the member ID, check the status, parse the body from unknown with a schema or guards, and return a typed Result.",
        checks: [
          "A 404 response produces an http error, not a crash",
          "A body with a string dueAt produces an invalid-body error naming the field",
          "The decoding step is a pure function with its own unit tests",
        ],
      },
      {
        id: "packaging",
        title: "Declarations and package metadata",
        description: "Emit JavaScript, declaration files and declaration maps with a nodenext build config like the one in Lesson 21, add an exports field with a types condition, list dist and src (without the tests) in files so the declaration maps can reach your source, and test the packed output from a scratch consumer project.",
        checks: [
          "dist contains .js and .d.ts files for every public module",
          "A scratch project imports the package and type-checks under strict settings",
          "Internal modules are not importable from outside the package",
        ],
      },
      {
        id: "type-tests-and-ci",
        title: "Type tests, lint and CI",
        description: "Add negative and exact-type tests, typed lint rules (including no-floating-promises), and a CI workflow or script that runs type checking, lint and tests.",
        checks: [
          "Removing a brand or weakening a union makes a type test fail",
          "A deliberately unawaited promise is flagged by the linter",
          "One command runs every check locally and in CI",
        ],
      },
    ],
    testCases: [
      {
        name: "Suspended member",
        steps: "Call createLoan with a member whose status is suspended.",
        expected: "Returns a failure Result whose error kind is member-suspended; no loan object is created.",
      },
      {
        name: "Returned at timestamp zero",
        steps: "Call loanStatus on a loan with returnedAt set to 0 (the epoch) and a due date in the past.",
        expected: "The status is returned, not overdue: the check no longer treats 0 as missing.",
      },
      {
        name: "Unknown category from data",
        steps: "Create a loan for a tool parsed from JSON whose category is \"welding\".",
        expected: "A handled failure such as unknown-category, never a TypeError from reading maxDays of undefined.",
      },
      {
        name: "Malformed API body",
        steps: "Make the API (or a stubbed fetch) return status 200 with one loan whose dueAt is the string \"soon\".",
        expected: "fetchMemberLoans returns an invalid-body error that names dueAt.",
      },
      {
        name: "ID encoding",
        steps: "Fetch loans for a member ID input of \" M-104 \" and inspect the requested URL.",
        expected: "The ID is parsed and normalised to m-104 before the request, and the URL path segment is encoded.",
      },
      {
        name: "Type-level guarantee",
        steps: "Temporarily change MemberId to a plain string alias and run the type check.",
        expected: "At least one @ts-expect-error type test fails with TS2578, showing the guarantee is tested.",
      },
    ],
    rubric: [
      {
        criterion: "Domain modelling",
        levels: {
          excellent: "Invalid states cannot be represented; unions, brands and derived types are precise and consistently named.",
          proficient: "Main states are unions and IDs are branded, with a few optional fields that could be tightened.",
          developing: "Types mirror the original loose objects, with many optional fields and plain strings.",
        },
      },
      {
        criterion: "Boundary safety",
        levels: {
          excellent: "All external data is parsed from unknown; every failure is a typed value and no unchecked assertion remains.",
          proficient: "The API body is validated, but some errors are thrown or reported as plain strings.",
          developing: "Responses are asserted with as or typed any, so bad data can still flow inward.",
        },
      },
      {
        criterion: "Type-level restraint",
        levels: {
          excellent: "Advanced types appear only where they remove duplication, each is explained and covered by a type test.",
          proficient: "Types are readable, with one or two clever constructs that lack explanation or tests.",
          developing: "Complex or unnecessary type-level code makes errors and hovers hard to read.",
        },
      },
      {
        criterion: "Verification",
        levels: {
          excellent: "Unit tests, negative and exact type tests, typed lint and one-command CI all pass and catch deliberate regressions.",
          proficient: "Tests and type checking exist and pass, but coverage of guarantees or CI wiring is partial.",
          developing: "Few or no tests; type checking is run by hand.",
        },
      },
      {
        criterion: "Migration log and communication",
        levels: {
          excellent: "MIGRATION.md tells the story step by step, links each bug to the type that revealed it and justifies every remaining escape hatch.",
          proficient: "The log lists steps and bugs but gives little reasoning.",
          developing: "No log, or a log that only says the code was converted.",
        },
      },
    ],
    estimatedMinutes: 600,
    stretch: [
      "Replace your hand-written guards with a maintained schema library and compare the inferred types with your own.",
      "Split the code into domain and client projects with project references and build them with tsc --build.",
      "Run the domain module directly with Node.js type stripping, and confirm that erasableSyntaxOnly and explicit .ts import extensions kept it runnable.",
      "Add a typed event log (LoanEvent) and rebuild loan state from it with an exhaustive reducer.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "A service is fully typed, and its tests use hand-built objects that match the types. In production it crashes reading a property of null from a partner API response that the code typed with `as PartnerOrder`.",
        prompt: "What change would have prevented this class of crash?",
        options: [
          "Turning on noImplicitAny across the whole codebase",
          "Parsing the response from unknown at the boundary",
          "Replacing the PartnerOrder interface with a class",
          "Adding readonly to every PartnerOrder property",
        ],
        answer: 1,
        feedback: [
          "The value was explicitly asserted, not implicitly any, so this changes nothing.",
          "Correct. Types are erased; only a runtime check at the boundary sees the null.",
          "A class type is still erased in an assertion; the data is never checked.",
          "readonly limits writes in your code, not what the partner sends.",
        ],
        explain: "Assertions are unchecked and types are erased. External data must be parsed at runtime.",
      },
      {
        type: "single",
        prompt: "A team wants to run `.ts` scripts directly with Node.js type stripping and still use tsc as the checker. Which tsconfig choice matters most?",
        options: ["noUncheckedIndexedAccess", "erasableSyntaxOnly", "declarationMap", "composite"],
        answer: 1,
        feedback: [
          "Useful for safety, but unrelated to which syntax the runtime can strip.",
          "Correct. It rejects enums, runtime namespaces, parameter properties and import aliases, which type stripping cannot handle.",
          "This affects declaration output for consumers, not runnable syntax.",
          "This marks a project for references; it does not restrict syntax.",
        ],
        explain: "erasableSyntaxOnly (5.8+) keeps code within what type-stripping runtimes support.",
      },
      {
        type: "single",
        prompt: "Which declaration makes a forgotten case in `switch (event.type)` a compile error and also throws a clear error if an unexpected event arrives at runtime?",
        options: [
          "`default: return assertNever(event)`, where it takes a `never`",
          "`default: return null` with the return type widened to include null",
          "`default: console.warn(event)` followed by `return undefined`",
          "Making the event parameter optional and adding a guard",
        ],
        answer: 0,
        feedback: [
          "Correct. The never parameter fails to compile when a case is missing, and the body throws for unexpected data.",
          "Returning null silently handles every unknown case, including new ones.",
          "Logging handles every case quietly; nothing fails at compile time.",
          "Optional parameters do not check exhaustiveness at all.",
        ],
        explain: "assertNever turns missing cases into compile errors and unexpected runtime values into loud failures.",
      },
      {
        type: "single",
        prompt: "`const ROLES = [\"admin\", \"volunteer\"] as const`. What is `(typeof ROLES)[number]`?",
        options: ["`string`", "`\"admin\" | \"volunteer\"`", "`readonly string[]`", "`[\"admin\", \"volunteer\"]`"],
        answer: 1,
        feedback: [
          "Without as const it would be string; as const keeps the literals.",
          "Correct. Indexing the readonly tuple type with number gives the union of its elements.",
          "That describes an array type, not the type of one element.",
          "That is the tuple type itself, before indexing.",
        ],
        explain: "as const plus (typeof X)[number] derives a literal union from runtime data.",
      },
      {
        type: "code",
        prompt: "Complete the brand so that a plain string cannot be passed where a ToolId is expected.",
        language: "text",
        code: `declare const brand: unique symbol;
type ToolId = string ____ { readonly [brand]: "ToolId" };`,
        accept: ["&"],
        explain: "Intersecting string with an object carrying a unique-symbol key creates a type no ordinary string satisfies.",
      },
      {
        type: "single",
        prompt: "`function pick<S extends string>(options: S[], initial: NoInfer<S>)`. What does `pick([\"sm\", \"md\"], \"xl\")` do?",
        options: [
          "Compiles, with S inferred as \"sm\" | \"md\" | \"xl\"",
          "Compiles, with S inferred as the wider string type",
          "Fails: \"xl\" is not assignable to \"sm\" | \"md\"",
          "Fails: NoInfer cannot be used on function parameters",
        ],
        answer: 2,
        feedback: [
          "That is what happens without NoInfer: both arguments contribute to S.",
          "S keeps the literal types from options; nothing widens it to string.",
          "Correct. S is inferred from options only, and the initial value is checked against it.",
          "NoInfer is designed for exactly this position.",
        ],
        explain: "NoInfer (5.4+) removes a position from inference, so it is checked rather than allowed to widen the type parameter.",
      },
      {
        type: "multi",
        prompt: "Which statements about `Omit` and `Pick` are true? Select all that apply.",
        options: [
          "Pick reports an error for a key that does not exist",
          "Omit accepts misspelt keys without an error",
          "Both build a new object type from an existing one",
          "Omit on a union keeps each member's own keys",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Correct. Pick constrains its keys to keyof T.",
          "Correct. Omit's keys are not constrained, so typos omit nothing.",
          "Correct. Pick is a mapped type, and Omit is defined through Pick.",
          "Omit on a union flattens it to the members' shared keys.",
        ],
        explain: "Pick is checked, Omit is not, and Omit does not distribute over unions.",
      },
      {
        type: "single",
        prompt: "`type Box<T> = T extends unknown ? { item: T } : never`. What is `Box<\"a\" | \"b\">`?",
        options: [
          "`{ item: \"a\" } | { item: \"b\" }`",
          "`{ item: \"a\" | \"b\" }`",
          "`never`",
          "`{ item: unknown }`",
        ],
        answer: 0,
        feedback: [
          "Correct. A naked type parameter distributes over the union, producing one box per member.",
          "This is the result with distribution switched off, for example with [T] extends [unknown].",
          "Every member is assignable to unknown, so no member maps to never.",
          "T is not widened; each literal is kept.",
        ],
        explain: "Conditional types over naked type parameters distribute across unions.",
      },
      {
        type: "debug",
        prompt: "This assertion helper does not narrow at its call sites. Click the line responsible.",
        language: "typescript",
        code: `const assertDefined = <T,>(value: T): asserts value is NonNullable<T> => {
  if (value == null) throw new Error("Missing value");
};

function label(name: string | undefined): string {
  assertDefined(name);
  return name.toUpperCase();
}`,
        answerLine: 1,
        fix: "function assertDefined<T>(value: T): asserts value is NonNullable<T> {",
        explain: "Assertion functions must be called through a name with an explicit type. An unannotated const arrow triggers TS2775; a function declaration works.",
      },
      {
        type: "scenario",
        scenario: "A design-system package adds an `exports` map. After the release, several apps fail with \"cannot find module\" for `pkg/dist/tokens.js`, and one app on `moduleResolution: node10` loses all of the package's types.",
        prompt: "Which response fixes both problems and still keeps the package's internal files private?",
        options: [
          "Remove the exports map and rely on main and types",
          "Add a typesVersions field and keep the exports as they are",
          "List tokens in exports and move the apps to bundler or nodenext",
          "Ask every app to switch from ESM to CommonJS",
        ],
        answer: 2,
        feedback: [
          "Both imports would work again, but every internal file becomes importable, so nothing stays private.",
          "typesVersions is not read when exports is read, and it does not make the subpath importable.",
          "Correct. Public subpaths must be listed in exports, and node10 resolution does not read exports and is deprecated from 6.0.",
          "The module format is not the cause; resolution settings and the exports map are.",
        ],
        explain: "exports defines the public surface, and TypeScript reads it only under node16, nodenext or bundler resolution.",
      },
      {
        type: "single",
        prompt: "During a migration, why prefer `// @ts-check` with JSDoc on a file before renaming it to `.ts`?",
        options: [
          "JSDoc types are checked more strictly than TypeScript syntax",
          "It adds checks without changing the build or runtime",
          "It is required before TypeScript can import the file",
          "It lets the file use enums and namespaces safely",
        ],
        answer: 1,
        feedback: [
          "The same checker runs; JSDoc is not stricter.",
          "Correct. Comments are ignored at runtime, so the file gains checking with zero build risk.",
          "allowJs is what lets TypeScript import JavaScript; @ts-check is optional.",
          "JSDoc does not add enums or namespaces to JavaScript.",
        ],
        explain: "@ts-check plus JSDoc is a low-risk first step: checking without renaming or changing the build.",
      },
      {
        type: "order",
        prompt: "Order these CI steps for a TypeScript project from cheapest and broadest to most specific.",
        items: [
          "Install dependencies from the lockfile",
          "Type-check the whole project with tsc --noEmit",
          "Run typed lint rules",
          "Run unit tests, including tests of guards and parsers",
        ],
        explain: "Installing comes first; the type check is fast and broad; typed linting builds on type information; unit tests check runtime behaviour that types cannot.",
      },
      {
        type: "short",
        prompt: "A colleague asks why your API client parses responses when the backend publishes generated TypeScript types. Explain your reasoning in two or three sentences.",
        modelAnswer: "Generated types describe what the server intends to send, but they are erased and cannot check what actually arrives. Partial deployments, proxies, old records or bugs can produce different data, so the client parses the body from unknown at the boundary and returns a typed failure. The generated types are still useful as the starting point for the schema.",
        keyPoints: [
          "Types are erased and do not check runtime data",
          "Real responses can differ from the contract",
          "Parse from unknown at the boundary and return typed failures",
          "Generated types remain useful as the basis for the schema",
        ],
      },
    ],
  },
};

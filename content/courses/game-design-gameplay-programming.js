export default {
  id: "game-design-gameplay-programming",
  version: 1,
  status: "published",
  title: "Game Design and Gameplay Programming",
  subtitle: "Design play that feels good, then build it so it stays tunable",
  summary:
    "Learn the design side and the code side of gameplay together: core loops, game feel, balancing tables, level and HUD design, accessibility, playtesting, and the architecture that keeps a game tunable, deterministic and debuggable.",
  description: `You have already made something move on a screen: a loop, some input, a collision check. This course is about what comes next. Why does one jump feel crisp and another feel mushy? Why does a level teach one player perfectly and lose another in the first minute? Why does a bug appear once in fifty runs and never when you are watching? Game design and gameplay programming answer those questions together, so this course teaches them together.

The design half covers core loops and mechanics, player-experience goals, prototyping, feedback and game feel, balancing and progression with tuning tables, difficulty and assist options, level design principles, HUD and menu UX, accessibility, and playtesting with ethical local telemetry. The programming half covers the architecture that makes those designs workable: fixed versus variable timesteps and determinism, input buffering and coyote time, finite state machines and pushdown states, event buses, component composition, data-driven design, object pooling, performance budgets, and debugging with overlays, seeded randomness and deterministic replays.

The course is engine-agnostic. Every runnable example is plain JavaScript (ES2022) with no engine or library, so the auto-graded exercises run in the Academy's sandbox and the ideas transfer to any engine. Browser APIs used by the capstone (Canvas 2D, Web Audio, \`requestAnimationFrame\`, \`KeyboardEvent.code\`, \`matchMedia\`, \`localStorage\`) were checked against MDN. The engine courses ([Godot](#/course/godot-game-development), [Unity](#/course/unity-game-development-csharp) and [Three.js](#/course/threejs-interactive-3d-web), pinned to Godot 4.8-stable, Unity 6.7 LTS and three r187) teach each engine's own API and link back here for the theory.

This is an intermediate course. The planned beginner course, Game Development Fundamentals, covers the basic game loop, movement, collision and scenes; this course assumes you have met those ideas somewhere and does not re-teach them. It ends with an original capstone, Lantern Drift: a small canvas arena game with state-machine enemies, data-defined arenas, a tuning table, input buffering, accessibility settings and a local telemetry log, plus a one-page design document and a playtest report.`,
  school: "creative",
  track: "Game Development",
  level: "intermediate",
  audience: "Developers who have built a small game or interactive program and want to design better play and structure gameplay code that stays tunable and debuggable.",
  updated: "2026-12",
  tags: [
    "game design", "gameplay programming", "core loop", "game feel", "balancing", "level design", "accessibility",
    "playtesting", "state machine", "fixed timestep", "input buffering", "event bus", "object pooling", "debugging", "javascript",
  ],
  skills: [
    "Define core loops, mechanics and player-experience goals for a game",
    "Add tunable feedback and game feel that respects accessibility settings",
    "Balance progression and difficulty with validated tuning tables",
    "Design levels, HUDs and menus that teach and stay readable",
    "Structure gameplay code with fixed timesteps, state machines, event buses and components",
    "Measure performance against a frame budget and debug with seeded replays",
    "Plan and run playtests and collect ethical, local-only telemetry",
  ],
  objectives: [
    "Describe a game in terms of its core loop, mechanics, dynamics and intended player experience",
    "Prototype a mechanic quickly to answer a specific design question",
    "Implement buffered input, coyote time and tunable juice that players can reduce or disable",
    "Balance progression, loot and difficulty using data tables that are validated before the game runs",
    "Apply level design, HUD and accessibility principles, citing the Game Accessibility Guidelines",
    "Build a deterministic fixed-step simulation organised with state machines, events and components",
    "Find performance problems by measuring first and find gameplay bugs with overlays, seeds and replays",
    "Run a playtest session and turn observations into prioritised design changes",
  ],
  prerequisites: {
    courses: ["javascript-fundamentals"],
    knowledge: ["Have built a small game or interactive program with a loop, input and collision (in any engine or in the browser)", "For the capstone: basic HTML and browser scripting, such as adding a script to a page and handling an event (starter code is provided)"],
  },
  resources: [
    { title: "Game Accessibility Guidelines", url: "https://gameaccessibilityguidelines.com/full-list/", note: "Public, practical guideline list grouped by motor, cognitive, vision, hearing, speech and general, in basic, intermediate and advanced tiers" },
    { title: "Anatomy of a video game (MDN)", url: "https://developer.mozilla.org/en-US/docs/Games/Anatomy", note: "Browser main loops, requestAnimationFrame and timing" },
    { title: "Canvas API (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API", note: "The 2D drawing API used by the capstone" },
    { title: "Web Audio API (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API", note: "Generating sound effects in code without audio files" },
    { title: "Understanding SC 2.3.1: Three Flashes or Below Threshold (W3C)", url: "https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html", note: "The web flash-safety threshold, a useful baseline for games" },
    { title: "MDA: A Formal Approach to Game Design and Game Research", url: "https://users.cs.northwestern.edu/~hunicke/MDA.pdf", note: "Hunicke, LeBlanc and Zubek: the Mechanics, Dynamics, Aesthetics framework" },
    { title: "prefers-reduced-motion (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion", note: "Reading the player's operating-system motion preference in the browser" },
  ],
  glossary: [
    { term: "Core loop", definition: "The short cycle of actions a player repeats most often, such as gather, spend, upgrade." },
    { term: "Mechanic", definition: "A rule or verb in the game: something the player can do or something the system does in response." },
    { term: "Dynamics", definition: "The behaviour that emerges when mechanics run and interact with player input over time." },
    { term: "Experience goal", definition: "A short statement of what the player should feel or do, used to judge design decisions." },
    { term: "Game feel", definition: "The moment-to-moment sense of control and responsiveness that comes from input timing, motion and feedback." },
    { term: "Juice", definition: "Extra feedback, such as shake, particles, squash and sound, layered on an action to make it feel impactful." },
    { term: "Input buffer", definition: "A short memory of recent button presses so an action pressed slightly too early still happens." },
    { term: "Coyote time", definition: "A short grace period after leaving a ledge during which a jump is still allowed." },
    { term: "Tuning table", definition: "Gameplay numbers kept as data, separate from code, so designers can adjust and validate them." },
    { term: "Gating", definition: "Blocking progress until the player has an ability, item or understanding the next section needs." },
    { term: "Fixed timestep", definition: "Advancing the simulation in equal time steps, independent of the rendering frame rate." },
    { term: "Accumulator", definition: "A running total of unsimulated real time, consumed in fixed-size steps." },
    { term: "Determinism", definition: "The property that the same starting state and inputs always produce the same result." },
    { term: "Finite state machine", definition: "A model where an object is in exactly one of a fixed set of states and moves between them on defined transitions." },
    { term: "Pushdown automaton", definition: "A state machine with a stack, so a state can be paused, covered by another and resumed." },
    { term: "Event bus", definition: "A shared publish-subscribe channel that lets systems react to events without referencing each other." },
    { term: "Object pool", definition: "A set of pre-created objects that are reused instead of allocated and discarded." },
    { term: "Frame budget", definition: "The time available to produce one frame, such as about 16.7 ms at 60 frames per second." },
    { term: "Seeded PRNG", definition: "A pseudo-random number generator that produces the same sequence every time it starts from the same seed." },
    { term: "Telemetry", definition: "Data a game records about how it is played, used to inform design decisions." },
  ],
  modules: [
    {
      id: "designing-play",
      title: "Designing play",
      summary: "Core loops and mechanics, player-experience goals, and prototypes that answer one question at a time.",
      lessons: [
        {
          id: "core-loops-and-mechanics",
          title: "Core loops and mechanics",
          objectives: [
            "Describe a game's core loop and the loops that sit around it",
            "Separate mechanics from the dynamics they produce",
            "Spot a loop that has no reason to repeat",
          ],
          body: `Every game you have played has a rhythm. You do a small thing, the game answers, and that answer makes you want to do the small thing again. Designers call that cycle the **core loop**. Getting it right matters more than any amount of content, because the player will repeat it hundreds of times. A dull loop wrapped in beautiful levels is still dull on the fortieth repetition.

## What a core loop is

A core loop is the shortest cycle of player actions that the game is built around. It is usually expressed as three or four verbs joined by arrows. For an invented puzzle-courier game called *Parcel Peaks*, it might be:

\`\`\`text
pick up parcel -> plan route across rooftops -> deliver before the timer -> earn stamps
       ^                                                                    |
       +-------------------------- spend stamps on routes -----------------+
\`\`\`

Loops nest. The **core loop** lasts seconds to a minute. A **session loop** wraps several core loops into one sitting: finish a district, unlock the next. A **meta loop** spans sessions: collect stamps across days to upgrade the courier's glider. Each outer loop should feed the inner one. If the meta loop rewards something the core loop never uses, it feels like homework.

## Mechanics, dynamics and what the player feels

A **mechanic** is a rule or a verb: "the glider loses 1 metre of height per second", "parcels marked fragile break if you land faster than 4 m/s". Mechanics are what you write in code.

The player never experiences a rule directly. They experience what happens when rules run together with their own choices. Fragile parcels plus a height-loss rule produce a dynamic: players start looking for gentle downward slopes and planning landings before take-off. That emergent behaviour is a **dynamic**.

The MDA framework, presented by Robin Hunicke, Marc LeBlanc and Robert Zubek in their paper [MDA: A Formal Approach to Game Design and Game Research](https://users.cs.northwestern.edu/~hunicke/MDA.pdf), names three layers: Mechanics, Dynamics and Aesthetics. In plain terms, mechanics are the rules and parts you build, dynamics are the behaviour those rules produce while someone plays, and aesthetics are the emotional responses the player has, such as tension, discovery or a sense of mastery. The paper argues for analysing a game in both directions, from the implementation towards the experience and back again. In practice, you build from mechanics, while players meet the game through how it feels.

The practical lesson is that **you can only change mechanics, but you must judge the result by dynamics and feelings**. If testers say "landing feels stressful in a bad way", you cannot edit "stress". You trace it back: which rule creates it? Perhaps the fragile threshold is too low, or the landing zone is hard to read. You adjust a mechanic and test the dynamic again.

## Designing the loop on purpose

:::example Worked example: fixing a loop with no pull
A small invented game, *Moss Garden*, has the loop "plant seed -> wait -> harvest -> get coins". Testers stop after five minutes. Breaking the loop into its parts shows why:

- **Plant** is a click with no decision. Every seed is planted the same way.
- **Wait** has no player action at all.
- **Coins** buy more of the same seed, so the next loop is identical.

The designer adds one decision and one change per loop. Seeds now spread to neighbouring tiles if planted next to water, so placement matters (a decision). Coins can buy a second seed type that only grows in shade (variety). The wait becomes a short chance to clear weeds, which protects the harvest (an action). Nothing else changed, but every repetition of the loop now asks a slightly different question.
:::

A useful check for any loop is to ask four questions of each step:

1. **What does the player decide here?** If the answer is "nothing", the step is a candidate for removal or merging.
2. **What does the player learn or improve?** Loops stay interesting when skill or knowledge grows.
3. **What changes the next time round?** New resources, new options or rising pressure keep repetition from feeling identical.
4. **What feeds the next step?** Each step should produce something the next step consumes.

You can even write a loop down as data and check it in code. The structure below is a list of steps where each one names what it consumes and produces; a gap in the chain shows up immediately.

\`\`\`javascript
const loop = [
  { verb: "pick up parcel", consumes: "route", produces: "parcel" },
  { verb: "deliver", consumes: "parcel", produces: "stamps" },
  { verb: "buy route", consumes: "stamps", produces: "route" },
];
const broken = loop.filter((step, i) => {
  const prev = loop[(i - 1 + loop.length) % loop.length];
  return prev.produces !== step.consumes;
});
console.log(broken.length === 0 ? "loop closes" : "gap before " + broken[0].verb);
\`\`\`

## Mechanics as verbs

Start a design with **verbs**, not nouns. "Gather", "dodge", "reflect" and "trade" suggest play. "Sword", "castle" and "dragon" suggest content. A short list of strong verbs with interesting interactions between them is the seed of a good loop. Two verbs that combine (for example *push* and *freeze*: push a frozen enemy and it slides) generate more dynamics than ten verbs that never touch.

## Common mistakes

- **Designing the meta loop first.** Unlock trees and currencies are easy to sketch and hard to make fun. If the core loop is not enjoyable on its own, rewards around it only delay the moment players notice.
- **Confusing content with mechanics.** Ten new enemy skins that all behave the same add no new dynamics.
- **Judging a mechanic by its description.** "Fragile parcels" sounds interesting on paper; only play reveals whether it produces careful planning or just frustration.
- **Loops that do not close.** If the reward of one step is not the input of the next, the player has no reason to go round again.`,
          takeaways: [
            "The core loop is the short cycle of actions the player repeats most; nested session and meta loops should feed it.",
            "You build mechanics, players experience dynamics and feelings, so judge changes by play, not by description.",
            "Each step of a loop should involve a decision, change over time and feed the next step.",
          ],
          keyTerms: [
            { term: "Core loop", definition: "The short cycle of actions a player repeats most often." },
            { term: "Meta loop", definition: "A long cycle spanning sessions, such as upgrades or collections." },
            { term: "MDA", definition: "Mechanics, Dynamics, Aesthetics: a framework for analysing games from the rules and from the player's experience." },
          ],
          exercise: {
            type: "classify",
            title: "Mechanic, dynamic or aesthetic?",
            prompt: "These notes come from a design review of *Parcel Peaks*. Sort each one into the MDA layer it describes.",
            categories: ["Mechanic (a rule you implement)", "Dynamic (behaviour that emerges in play)", "Aesthetic (what the player feels)"],
            items: [
              { text: "The glider loses 1 metre of height per second.", category: "Mechanic (a rule you implement)" },
              { text: "Fragile parcels break above a landing speed of 4 m/s.", category: "Mechanic (a rule you implement)" },
              { text: "Delivering on time awards 3 stamps.", category: "Mechanic (a rule you implement)" },
              { text: "Players start planning their landing before they take off.", category: "Dynamic (behaviour that emerges in play)" },
              { text: "Experienced players chain deliveries along the same high ridge.", category: "Dynamic (behaviour that emerges in play)" },
              { text: "A tense, satisfying exhale when a fragile parcel lands safely.", category: "Aesthetic (what the player feels)" },
              { text: "A sense of discovery when a new rooftop shortcut appears.", category: "Aesthetic (what the player feels)" },
            ],
            explain: "Mechanics are the rules you write; dynamics are the patterns of play those rules produce when people use them; aesthetics are the feelings players report. Only the first group can be edited directly.",
          },
          check: [
            {
              type: "single",
              prompt: "Testers say the stealth sections of your game feel boring. What is the most useful first step?",
              options: [
                "Add a new, more aggressive enemy type to the stealth sections",
                "Trace the feeling back to its rules",
                "Raise the reward for finishing stealth sections",
                "Remove stealth sections from the game entirely",
              ],
              answer: 1,
              feedback: [
                "New content may help, but without knowing why it is boring you might add a new enemy that behaves just as dully.",
                "Correct: you can only edit mechanics, so find which rules (guard patterns, hiding options, timing) produce the boredom.",
                "A bigger reward makes players tolerate the section; it does not make it less boring.",
                "Cutting may be right eventually, but it skips the diagnosis that tells you what went wrong.",
              ],
              explain: "Feelings are produced by dynamics, which are produced by mechanics. Diagnose by tracing back from the feeling to the rules before changing anything.",
            },
            {
              type: "multi",
              prompt: "Which questions help you judge whether a step in a core loop earns its place? Select all that apply.",
              options: [
                "What does the player decide at this step?",
                "What changes the next time round?",
                "How many art assets does this step need?",
                "What does this step produce for the next one?",
                "Which engine will the final game be built in?",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: a step with no decision is a candidate for removal.",
                "Yes: change over repetitions keeps a loop from feeling identical.",
                "Asset count is a production question, not a measure of whether the step is engaging.",
                "Yes: a loop closes only when each step feeds the next.",
                "The engine is a production choice; it does not tell you whether the step is engaging.",
              ],
              explain: "Decisions, change and flow between steps are design questions about play. Asset cost and engine choice matter for production but say nothing about whether the step is fun.",
            },
          ],
        },
        {
          id: "player-experience-goals",
          title: "Player-experience goals and design pillars",
          objectives: [
            "Write a player-experience goal that can be tested",
            "Use design pillars to accept or reject feature ideas",
            "Turn a vague goal into observable signs in a playtest",
          ],
          body: `A game without a stated goal for the player's experience gets designed by whoever argues loudest. Every feature sounds reasonable in isolation, so the game slowly fills with things that pull in different directions. An **experience goal** is the antidote: a short, specific statement of what the player should feel and do, which you use to judge every later decision.

## From vague to testable

"The game should be fun" is not a goal; nobody can disagree with it, so it decides nothing. Compare these versions for an invented game, *Lantern Drift*, where a lantern-bearer gathers sparks while shadow wisps roam:

- Vague: "Atmospheric and exciting."
- Better: "Players feel calm tension: always slightly at risk, never panicked."
- Testable: "In a five-minute session, players take a deliberate risk to grab a spark near a wisp at least three times, and no player describes the game as frantic."

The testable version names **observable behaviour** (deliberate risks) and a **reportable feeling** (not frantic). You can watch for both in a playtest. When a later idea comes up, such as "wisps should swarm in packs of ten", you can ask whether it supports calm tension. Probably not; ten wisps push towards panic.

## Design pillars

**Design pillars** are three or four short phrases that summarise the experience goals and the qualities the game must protect. They are a filter for features. For *Lantern Drift*:

1. **Calm tension** - danger is visible and readable; the player sets the pace.
2. **Light is life** - the lantern is both your score and your safety.
3. **Readable at a glance** - every threat and pickup is identifiable without reading text or relying on colour alone.

A pillar earns its place when it can say no. "High quality" cannot reject anything. "Light is life" rejects a separate health bar, because health should be the lantern's light.

:::example Worked example: filtering feature ideas
A team brainstorms five ideas for *Lantern Drift* and scores each against the pillars as supports (+1), neutral (0) or works against (-1).

| Idea | Calm tension | Light is life | Readable | Verdict |
|---|---|---|---|---|
| Sparks drift slowly towards the lantern when close | +1 | +1 | 0 | Keep |
| Combo multiplier timer that resets in 2 s | -1 | 0 | -1 | Cut |
| Wisps dim the lantern on touch instead of instant death | +1 | +1 | 0 | Keep |
| Fog that hides half the arena | -1 | 0 | -1 | Cut or rethink |
| A brightness pulse as an ability, which costs light | 0 | +1 | +1 | Prototype |

The combo timer is a reasonable idea in another game. Here it pushes players to rush, which breaks calm tension, and it adds a number to watch. The pillars make that judgment fast and less personal.
:::

The same scoring can be done in code when the list grows. This snippet ranks ideas by total score and flags any that work against a pillar:

\`\`\`javascript
const ideas = [
  { name: "spark drift", scores: [1, 1, 0] },
  { name: "combo timer", scores: [-1, 0, -1] },
];
for (const idea of ideas) {
  const total = idea.scores.reduce((a, b) => a + b, 0);
  const conflicts = idea.scores.some((s) => s < 0);
  console.log(idea.name, total, conflicts ? "conflicts with a pillar" : "ok");
}
\`\`\`

The numbers do not make decisions for you; they make disagreements visible so the team can talk about the right thing.

## Different players, different goals

Experience goals should name **who** the player is. A goal for a player who has never used a gamepad differs from a goal for someone who wants a hard challenge. Many games handle this by keeping one core goal and offering options that move players towards it, such as assist modes (covered in Module 3). Name your primary audience, then check that options exist for players who differ in skill, time, ability or preferences.

## Turning goals into playtest signs

For each experience goal, write two or three **signs** you could observe or ask about:

- Calm tension: players pause to read wisp movement before committing; players describe the game with words like "careful" or "tense" rather than "chaotic".
- Light is life: players glance at the lantern when deciding whether to take a risk.
- Readable: players correctly identify a new wisp type before it touches them.

These signs become your playtest checklist in Module 6. They also stop you from over-reading a single comment: one tester saying "too slow" matters less than five testers never pausing to read the arena.

## Common mistakes

- **Goals nobody can disagree with.** "Fun", "polished" and "engaging" cannot reject a feature, so they guide nothing.
- **Pillars that describe content.** "Has dragons" is a feature list, not a pillar. Pillars describe qualities of the experience.
- **Too many pillars.** Seven pillars always contain one that supports any idea, which makes them useless as a filter.
- **Never revisiting goals.** If playtests repeatedly show a different, better experience emerging, update the goal on purpose rather than drifting.`,
          takeaways: [
            "An experience goal names observable behaviour and a reportable feeling, so it can be tested.",
            "Three or four design pillars act as a filter; a pillar that cannot reject an idea is not doing its job.",
            "Write playtest signs for each goal before you test, so evidence is judged against intent.",
          ],
          keyTerms: [
            { term: "Experience goal", definition: "A specific, testable statement of what players should feel and do." },
            { term: "Design pillar", definition: "A short phrase naming a quality the game must protect, used to accept or reject ideas." },
          ],
          exercise: {
            type: "reflect",
            title: "Write a testable experience goal",
            prompt: "Pick a small game idea of your own (or *Lantern Drift*). Write one vague experience goal, then rewrite it so it is testable. Add three design pillars and use them to judge one feature idea you like and one you suspect does not fit.",
            guidance: `A strong answer:

- Rewrites the vague goal into one that names **observable behaviour** (something you could see a player do) and a **feeling** players could report, with a rough time frame or count.
- Gives three pillars that describe **qualities of the experience**, not content, and each pillar could plausibly reject an idea.
- Scores both feature ideas against each pillar and explains the verdict in one or two sentences, including what would need to change for the rejected idea to fit.
- Lists at least two playtest signs you would look for to check the goal.`,
          },
          check: [
            {
              type: "single",
              prompt: "Which experience goal is most useful for making design decisions?",
              options: [
                "The game should feel polished, fun and engaging for every kind of player who tries it",
                "Players should love the art style and the music",
                "Players take at least three deliberate risks per session and do not call it frantic",
                "The game should have many different enemies, weapons and upgrade paths to unlock",
              ],
              answer: 2,
              feedback: [
                "Nobody can disagree with this, so it cannot reject any idea.",
                "This is a hope about reception, and it says nothing about what players do.",
                "Correct: it names observable behaviour and a reportable feeling, so you can test it and use it to judge features.",
                "This is a content list, not an experience goal.",
              ],
              explain: "A useful goal can be observed in a playtest and can say no to features that would push the experience elsewhere.",
            },
            {
              type: "scenario",
              scenario: "A team's pillars are \"Calm tension\", \"Light is life\" and \"Readable at a glance\". Someone proposes a red-only warning glow when a wisp is about to charge.",
              prompt: "How should the pillars shape this proposal?",
              options: [
                "Accept it unchanged, because any warning before a charge supports calm tension",
                "Reject it, because warnings make the game too easy",
                "Keep the warning but add a shape or motion cue as well as colour",
                "Replace it with a text message at the top of the screen describing the charge",
              ],
              answer: 2,
              feedback: [
                "The warning does support calm tension, but a red-only cue breaks the readability pillar for players who cannot distinguish red.",
                "Readable telegraphs are what make tension fair; removing them pushes towards panic.",
                "Correct: the idea supports one pillar and conflicts with another only because of how it is presented, so fix the presentation.",
                "Text at the edge of the screen pulls attention away from the threat and is slower to read than an in-world cue.",
              ],
              explain: "Pillars are a filter, but the answer is often to change how an idea is executed rather than to accept or reject it whole.",
            },
          ],
        },
        {
          id: "prototyping-to-answer-questions",
          title: "Prototyping to answer questions",
          objectives: [
            "Frame a prototype around one design question",
            "Choose the cheapest form of prototype that can answer it",
            "Decide what to keep, change or discard after testing",
          ],
          body: `A prototype is not an early version of the game. It is an experiment built to answer a question. That difference changes how you build it: an early version tries to be complete and clean; a prototype tries to be fast, cheap and honest about one thing. Teams that skip this distinction spend weeks polishing an idea that a two-hour test would have rejected.

## Start with the question

Write the question before you write any code. Good prototype questions are specific and can be answered by watching someone play:

- "Is dodging three slow wisps in a small room tense or boring?"
- "Can players tell which sparks are worth more without a tutorial?"
- "Does a 0.15-second jump buffer feel more forgiving or just floaty?"

Bad questions are too broad ("Is the game fun?") or cannot be answered by play ("Will this sell?"). If the question is broad, split it. "Is the game fun?" becomes three narrower questions about movement, threat and reward, each with its own prototype.

## Pick the cheapest tool that answers it

Different questions need different fidelity:

| Question type | Cheapest useful prototype |
|---|---|
| Rules and economy (does the loop close? is anything dominant?) | Paper, cards, dice or a spreadsheet |
| Movement and feel (does it feel responsive?) | Grey boxes in code with tunable numbers, no art |
| Layout and pacing (does this room teach the idea?) | Greybox level from simple shapes |
| Readability (can players parse the screen?) | Mock screenshot or a static scene with placeholder shapes |

Feel questions cannot be answered on paper, because feel lives in timing and motion. Economy questions rarely need code, because you can simulate many rounds faster by hand or in a spreadsheet than by playing.

:::example Worked example: a feel prototype in an afternoon
The *Lantern Drift* team asks: "Does a lantern that drifts with momentum feel calm and controllable, or sluggish?" They build a grey square that moves on a black canvas, plus two circles for wisps. No menus, no sound, no score. The important part is that the feel numbers are **exposed and changeable while playing**:

\`\`\`javascript
const tuning = { accel: 1200, maxSpeed: 220, drag: 4.0 };
function updateLantern(l, input, dt) {
  // Holding two directions must not push harder than holding one.
  const len = Math.max(1, Math.hypot(input.x, input.y));
  l.vx += (input.x / len) * tuning.accel * dt;
  l.vy += (input.y / len) * tuning.accel * dt;
  const damp = Math.max(0, 1 - tuning.drag * dt);
  l.vx *= damp;
  l.vy *= damp;
  const speed = Math.hypot(l.vx, l.vy);
  if (speed > tuning.maxSpeed) {
    l.vx *= tuning.maxSpeed / speed;
    l.vy *= tuning.maxSpeed / speed;
  }
  l.x += l.vx * dt;
  l.y += l.vy * dt;
}
\`\`\`

Number keys nudge \`drag\` up and down during play. Four testers each try three drag values. With drag 2 they overshoot sparks and describe the lantern as "slippery"; at drag 8 it stops in about a third of a second and feels "twitchy", which breaks the calm pillar. Around drag 4 to 5, testers say it feels like "carrying something". The question is answered; the team writes down the range and **throws the prototype away**.

They also note a flaw in the test. Drag changes top speed as well as momentum: at drag 8 this lantern tops out at 130, not 220. To test momentum alone, they would raise \`accel\` along with drag.
:::

## Keep it honest

A prototype only gives honest answers if you protect the question:

- **Remove everything unrelated.** Art, sound and menus change how people feel and can hide or exaggerate the thing you are testing.
- **Do not explain the mechanic.** If you have to tell testers how it works, that is a finding.
- **Decide the success sign in advance.** "Three of four testers describe the motion as calm or controllable" is a sign you can check. Deciding afterwards invites you to see what you hoped for.
- **Time-box it.** Hours to a couple of days. If it is taking longer, the question is too big.

## Keep, change or discard

After testing, make an explicit decision and write it down in one line:

- **Keep:** the answer was yes; record the tuned values and the reason.
- **Change:** the answer was "not quite"; write the next question ("Would a slower acceleration curve fix the overshoot?").
- **Discard:** the answer was no; record why, so nobody revives the idea without new information.

Prototype code is usually rewritten for production. It was built for speed, it has no tests and it probably mixes rendering with logic. What you keep is the **knowledge**: the tuning ranges, the rejected ideas and the questions that remain.

## Common mistakes

- **Prototyping the whole game.** A prototype that tries to answer everything takes so long that it answers nothing clearly.
- **Polishing too early.** Nice art makes testers kinder and makes you reluctant to throw it away.
- **Testing only with yourself.** You know how it should work, so you cannot see what a newcomer cannot see.
- **Shipping prototype code.** Hard-coded numbers and tangled logic slow every later change; carry the findings forward, not the code.`,
          takeaways: [
            "A prototype is an experiment that answers one specific design question.",
            "Pick the cheapest fidelity that can answer it: paper for economies, grey boxes for feel and layout.",
            "Decide the success sign in advance, then record a keep, change or discard decision with the tuned values.",
          ],
          keyTerms: [
            { term: "Prototype", definition: "A quick, disposable build made to answer one design question." },
            { term: "Greybox", definition: "A level or scene built from plain shapes to test layout and pacing before art." },
          ],
          exercise: {
            type: "order",
            title: "Run a prototype cycle",
            prompt: "Put the steps of a single prototype cycle in the order a disciplined team would follow them.",
            items: [
              "Write one specific design question the prototype must answer",
              "Decide the sign that would count as a yes and the cheapest fidelity that can show it",
              "Build only what the question needs, with tunable numbers exposed",
              "Watch testers play without explaining the mechanic",
              "Record a keep, change or discard decision with the values and reasons",
            ],
            explain: "The question and its success sign come first so the build stays small and the result is judged honestly. The sign and the fidelity both follow from the question. The cycle ends with a written decision, because the knowledge is what survives, not the code.",
          },
          check: [
            {
              type: "single",
              prompt: "Your team wants to know whether a crafting economy lets one recipe dominate. What is the cheapest prototype that can answer this?",
              options: [
                "A spreadsheet or card simulation",
                "A greybox level with crafting stations placed in it",
                "A fully animated crafting menu in the engine",
                "A vertical slice with final art, sound and the full crafting system",
              ],
              answer: 0,
              feedback: [
                "Correct: economy questions are about numbers and choices, which you can simulate quickly without real-time play.",
                "Layout is irrelevant to whether a recipe dominates.",
                "Animation and menus add cost but do not change the maths.",
                "A vertical slice is the most expensive option and mixes many questions together.",
              ],
              explain: "Match fidelity to the question. Dominant strategies in an economy show up in the numbers long before they need real-time play.",
            },
            {
              type: "fill",
              prompt: "A prototype's code is usually rewritten for production; what you carry forward is the ____ it produced (tuned values, rejected ideas, open questions).",
              accept: ["knowledge", "findings", "learning", "learnings", "answers", "evidence", "insight", "insights", "lessons", "information"],
              explain: "Prototype code is built for speed. The valuable output is what you learned: values, decisions and new questions.",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "In the MDA framework, which layer can a programmer change directly?",
            options: ["Aesthetics", "Mechanics", "Dynamics", "All three equally"],
            answer: 1,
            feedback: [
              "Feelings are outcomes; you influence them only by changing rules.",
              "Correct: mechanics are the rules and components you build.",
              "Dynamics emerge from mechanics and player input; you shape them indirectly.",
              "Only mechanics are written directly; the other two are consequences.",
            ],
            explain: "Mechanics are what you implement. Dynamics emerge at run time, and aesthetics are how players feel, so both are changed indirectly through mechanics.",
          },
          {
            type: "scenario",
            scenario: "In an invented harbour game, the loop is \"catch fish -> sell fish -> buy bait\". Bait does not change what you catch, and the selling screen has one button.",
            prompt: "Which change most improves the loop?",
            options: [
              "Add a daily login reward of extra coins",
              "Add twelve new fish species, each with new art and its own catch animation",
              "Make bait types attract different fish that sell to different buyers",
              "Lengthen the fishing animation so that each individual catch feels bigger",
            ],
            answer: 2,
            feedback: [
              "A meta reward does not fix a core loop with no decisions.",
              "New fish are content; if bait still does not matter, the loop stays the same.",
              "Correct: bait becomes a decision that changes the next catch, and selling gains a choice of buyer.",
              "A longer animation adds time, not a decision.",
            ],
            explain: "Loops improve when steps involve decisions and when each repetition differs. Linking bait to species and species to buyers adds both.",
          },
          {
            type: "multi",
            prompt: "Which of these are good design pillars because they could reject a feature? Select all that apply.",
            options: ["Light is life", "High quality", "Readable at a glance", "Lots of content"],
            answers: [0, 2],
            feedback: [
              "Yes: it rejects, for example, a separate health bar.",
              "Every feature claims to be high quality, so it rejects nothing.",
              "Yes: it rejects cluttered effects and colour-only cues.",
              "This is a content goal, and it would accept almost anything.",
            ],
            explain: "A pillar names a quality of the experience specific enough to say no to some ideas.",
          },
          {
            type: "order",
            prompt: "Order these loops from shortest to longest time span.",
            items: ["Core loop: dodge, grab a spark, bank it", "Session loop: clear an arena", "Meta loop: unlock arenas across days"],
            explain: "Core loops last seconds, session loops a sitting, and meta loops span many sessions. Outer loops should feed the inner ones.",
          },
          {
            type: "single",
            prompt: "A prototype is answering \"Does a 0.15 s jump buffer feel forgiving?\" Which addition makes its answer less reliable?",
            options: [
              "Number keys that change the buffer length during play",
              "A grey box character on a plain platform layout",
              "Polished music and particles on every jump",
              "A success sign written down before testing starts",
            ],
            answer: 2,
            feedback: [
              "Live tuning helps compare values directly.",
              "Plain shapes keep attention on the feel being tested.",
              "Correct: polish changes how testers feel and can mask or exaggerate the effect of the buffer.",
              "A pre-agreed sign keeps judgment honest.",
            ],
            explain: "Prototypes should strip out everything unrelated to the question. Strong audiovisual feedback changes perceived responsiveness on its own.",
          },
          {
            type: "short",
            prompt: "Explain why \"the game should be fun\" is a poor experience goal and rewrite it into a testable one for a game of your choice.",
            modelAnswer: "It cannot be disagreed with, so it cannot reject any idea and gives no guidance. A testable version names behaviour and a feeling, for example: \"In a ten-minute session, players retry a failed route at least twice by choice and describe the challenge as fair.\"",
            keyPoints: [
              "A vague goal cannot reject features or guide decisions",
              "The rewrite names observable player behaviour",
              "The rewrite names a feeling players could report, with a time frame or count",
            ],
          },
        ],
      },
    },
    {
      id: "feedback-and-game-feel",
      title: "Feedback and game feel",
      summary: "Readable feedback channels, tunable juice that respects player settings, and the input forgiveness that makes controls feel fair.",
      lessons: [
        {
          id: "feedback-channels",
          title: "Feedback channels and readable responses",
          objectives: [
            "Name the jobs feedback does: confirmation, consequence, telegraph and status",
            "Choose redundant channels so no single sense is required",
            "Order feedback so the important message reads first",
          ],
          body: `Players cannot see your code. Everything they know about the game state arrives through feedback: what they see, hear and sometimes feel. When feedback is missing, late or ambiguous, players blame the controls or the rules, even when both are fine. A surprising share of "this game is unfair" reports turn out to be feedback problems.

## Four jobs feedback does

It helps to sort feedback by the question it answers for the player:

1. **Confirmation:** "Did the game hear me?" A button press produces an immediate response: a sound, a small squash of the character, a highlighted menu item. Confirmation must be fast. If an action cannot start immediately (a heavy swing with wind-up), confirm the input anyway so the player knows the delay is intentional.
2. **Consequence:** "What did my action do?" A spark is collected, a wisp is pushed back, a door opens. Consequence feedback tells players whether their plan worked.
3. **Telegraph (anticipation):** "What is about to happen?" An enemy crouches before charging; a floor glows before it collapses. Telegraphs make danger fair because the player has time to react.
4. **Status:** "What is true right now?" Remaining light, current speed, which ability is ready. Status feedback is ongoing rather than a one-off event.

Most bugs in feel come from a missing job. A hit that registers with no consequence feedback feels like a miss. An attack with no telegraph feels like a cheap shot, even if the timing is generous.

## Redundancy across channels

Important information should arrive through **more than one channel**, because players differ in what they can perceive and where they are looking. The common channels are:

- **Shape and motion** (the most reliable visual channel; readable in peripheral vision)
- **Colour** (fast but unreliable alone: colour-vision differences, screen settings and lighting all change it)
- **Sound** (works off-screen, fails for players who play muted or are deaf or hard of hearing)
- **Text and icons** (precise but slow to read during action)
- **Vibration** (only some devices; useful as a supplement)

:::example Worked example: a wisp charge in Lantern Drift
In the first build, a wisp about to charge simply turns red for half a second. Playtesters miss it constantly. The team redesigns the telegraph so each channel adds something:

| Channel | Telegraph | Why |
|---|---|---|
| Motion | Wisp pulls back slightly, then holds still | Stillness after movement draws the eye, even in peripheral vision |
| Shape | Its outline sharpens into spikes | Readable without colour |
| Colour | Warms from blue to orange | Fast reinforcement for those who can see it |
| Sound | Rising tone panned towards the wisp's side | Works when the wisp is off the player's focus |

The duration also grows from 0.5 s to 0.7 s. Now players dodge most charges, and the ones they fail they describe as "my fault", which is the feeling a fair telegraph should create.
:::

## Ordering and weight

Not all feedback is equal. If every event shakes the screen and flashes, nothing stands out. Give feedback a **weight** that matches the event's importance and frequency:

- Frequent, minor events (each spark collected) get light, short feedback: a soft chime and a small pop.
- Rare, major events (losing most of your light) get heavier feedback: a brief time slow, a deeper sound, a stronger visual change.

A simple way to keep weights consistent is a table of feedback presets that code looks up by event name, rather than hand-coding effects at every call site:

\`\`\`javascript
const feedback = {
  sparkCollected: { sound: "chime", shake: 0.0, flash: false, pop: 0.2 },
  wispTouched:    { sound: "thud",  shake: 0.35, flash: true, pop: 0.6 },
  lanternLow:     { sound: "pulse", shake: 0.0, flash: false, pop: 0.0, hud: "light-warning" },
};
function playFeedback(eventName, effects) {
  const preset = feedback[eventName];
  if (!preset) return;
  effects.sound(preset.sound);
  if (preset.shake > 0) effects.addTrauma(preset.shake);
  if (preset.pop > 0) effects.pop(preset.pop);
  if (preset.flash) effects.flash();
  if (preset.hud) effects.hud(preset.hud);
}
\`\`\`

The table makes weights visible and comparable, and it gives you one place to apply player settings such as reduced shake, which the next lesson builds on.

## Latency matters

Confirmation feedback should appear on the same frame the input is processed, or as close as possible. Players notice delays between pressing and seeing a response, and a laggy response is usually described as "unresponsive controls" rather than "late feedback". Start confirmation feedback immediately, even if the gameplay effect waits for an animation; for example, play the swing sound on press, not when the swing connects.

## Common mistakes

- **Colour as the only signal.** Red for danger and green for safe is unreadable for many players. Pair colour with shape, motion, position or sound.
- **Everything at maximum.** If every pickup shakes the screen, the important events lose their impact and some players feel unwell.
- **Telegraphs shorter than reaction time.** A warning players cannot act on is decoration. Test telegraph length with real players.
- **Feedback only at the end of an action.** A long animation with no immediate confirmation feels like dropped input.`,
          takeaways: [
            "Feedback answers four questions: did it hear me, what happened, what is coming, and what is true now.",
            "Send important information through more than one channel; never rely on colour alone.",
            "Weight feedback by importance and frequency, and keep the weights in one table.",
          ],
          keyTerms: [
            { term: "Telegraph", definition: "A readable warning before a threat or event, giving the player time to react." },
            { term: "Redundant cue", definition: "The same information delivered through two or more channels, such as shape and sound." },
          ],
          exercise: {
            type: "classify",
            title: "What job is this feedback doing?",
            prompt: "Sort each piece of *Lantern Drift* feedback by the main question it answers for the player.",
            categories: ["Confirmation: did it hear me?", "Consequence: what happened?", "Telegraph: what is coming?", "Status: what is true now?"],
            items: [
              { text: "A soft click and the menu item grows slightly when you press Enter", category: "Confirmation: did it hear me?" },
              { text: "The lantern squashes for one frame the moment you press the pulse key", category: "Confirmation: did it hear me?" },
              { text: "A spark bursts into motes and the light ring grows", category: "Consequence: what happened?" },
              { text: "A wisp is knocked back and dims after your pulse hits it", category: "Consequence: what happened?" },
              { text: "A wisp pulls back, goes still and grows spikes before charging", category: "Telegraph: what is coming?" },
              { text: "Floor tiles shimmer for a second before a gust pushes everything left", category: "Telegraph: what is coming?" },
              { text: "The lantern's light radius shrinks as its fuel runs down", category: "Status: what is true now?" },
              { text: "An icon beside the lantern shows the pulse ability is recharging", category: "Status: what is true now?" },
            ],
            explain: "Confirmation acknowledges input immediately, consequence shows results, telegraphs warn before an event, and status shows ongoing state. A missing job is often the real cause of a 'feels bad' report.",
          },
          check: [
            {
              type: "single",
              prompt: "Players say an enemy's attack is \"cheap\", but logs show they had 0.6 s to dodge. Which feedback job is most likely missing?",
              options: ["Confirmation", "Telegraph", "Status", "Consequence"],
              answer: 1,
              feedback: [
                "Confirmation is about the player's own input being received.",
                "Correct: without a readable warning, players do not know the window exists, so the attack feels unfair.",
                "Status shows ongoing state; the problem here is a one-off event players failed to anticipate.",
                "Players clearly notice the consequence; the complaint is about not seeing it coming.",
              ],
              explain: "Fairness depends on a readable telegraph. Time to react is worthless if the player cannot tell the attack is starting.",
            },
            {
              type: "multi",
              prompt: "Which telegraph designs avoid relying on colour alone? Select all that apply.",
              options: [
                "The enemy's outline grows spikes before it attacks",
                "The enemy turns from blue to red before it attacks",
                "A rising tone plays from the enemy's side",
                "The enemy pulls back and holds still before lunging",
                "A brighter red tint pulses on the enemy before it attacks",
              ],
              answers: [0, 2, 3],
              feedback: [
                "Yes: a shape change is readable without colour perception.",
                "This is colour only; pair it with another cue.",
                "Yes: sound adds a non-visual channel.",
                "Yes: a motion change is easy to notice even in peripheral vision.",
                "A pulsing tint is still a colour-only change; pair it with shape, motion or sound.",
              ],
              explain: "Shape, motion and sound all carry the warning independently of colour. Colour can reinforce them but should not carry the message alone.",
            },
          ],
        },
        {
          id: "tunable-juice",
          title: "Tunable juice: shake, hit-stop and easing",
          objectives: [
            "Implement trauma-based screen shake that decays smoothly",
            "Expose every juice effect as a tunable value the player can scale",
            "Respect reduced-motion preferences without breaking readability",
          ],
          body: `"Juice" is the extra layer of feedback that makes an action feel weighty: a little screen shake, a brief freeze on impact, particles, squash and stretch, an eased motion instead of a linear one. Juice does not change the rules; it changes how the rules feel. Used well, it makes a simple mechanic satisfying. Used badly, it makes the screen unreadable and can make some players feel sick. The answer is to build juice as **tunable data with a player-controlled scale**, never as hard-coded spectacle.

## Trauma-based screen shake

A naive shake picks a random offset of fixed size for a fixed number of frames. It looks jittery and stacks badly when many events fire. A better model, popular because it is easy to tune, stores a single number called **trauma** between 0 and 1:

- Events **add** trauma (a light hit adds 0.2, a heavy one 0.5), clamped to 1.
- Trauma **decays** linearly over time, for example 1.5 per second.
- The actual shake magnitude is **trauma squared** times a maximum offset.

Squaring is the trick. Small amounts of trauma produce very little shake (0.3 squared is 0.09), while big events still reach full strength. A single light hit stays gentle, while repeated hits build up: three quick light hits (0.6) shake harder than one heavy hit (0.5). If minor events should never build up, cap the trauma they can add.

\`\`\`javascript
const settings = { shakeScale: 1, reducedMotion: false };
const juice = { maxOffset: 16, traumaDecay: 1.5 };
let trauma = 0;

function onHit(amount) {
  trauma = Math.min(1, trauma + amount);
}
function updateShake(dt, noiseX, noiseY) {
  trauma = Math.max(0, trauma - juice.traumaDecay * dt);
  if (settings.reducedMotion) return { x: 0, y: 0 };
  const m = juice.maxOffset * trauma * trauma * settings.shakeScale;
  return { x: noiseX * m, y: noiseY * m };
}
\`\`\`

\`noiseX\` and \`noiseY\` are values between -1 and 1. Smooth noise (values that change gradually from frame to frame) looks better than fresh random numbers each frame, which read as vibration. The offset is applied to the camera, not the world, so gameplay positions never change.

## Hit-stop

**Hit-stop** freezes or slows the simulation for a few frames when a hit lands, so the impact registers. Implement it as a timer that scales how fast simulation time passes, not as a loop that blocks (Module 5 shows where to apply the scale in a fixed-step loop):

\`\`\`javascript
let hitStop = 0;
function simulationScale(dt) {
  if (hitStop > 0) {
    hitStop = Math.max(0, hitStop - dt);
    return 0.05;
  }
  return 1;
}
\`\`\`

Hit-stop must be short (a few hundredths of a second) and must never swallow input. Buffer inputs pressed during the freeze so they still happen afterwards (the next lesson covers buffering).

## Easing instead of linear motion

UI and effects that move at constant speed look mechanical. **Easing functions** map progress \`t\` from 0 to 1 onto a curve. \`easeOutCubic(t) = 1 - (1 - t) ** 3\` starts fast and settles gently, which reads as "snappy but controlled". Use easing for HUD pops, camera moves and menu transitions; keep core movement physics in the simulation, not in a tween.

:::example Worked example: one juice table, three player settings
*Lantern Drift* keeps all juice in one table and multiplies by player settings at a single point.

\`\`\`json
{
  "sparkPop":   { "trauma": 0.0,  "hitStop": 0.0,  "flash": false },
  "wispTouch":  { "trauma": 0.35, "hitStop": 0.05, "flash": true },
  "lanternOut": { "trauma": 0.6,  "hitStop": 0.12, "flash": true }
}
\`\`\`

The settings menu offers **Screen shake** (0 to 100 percent), **Reduce flashing** (on or off) and **Reduced motion**, which defaults to on when the browser reports \`prefers-reduced-motion: reduce\`. With reduced flashing on, the \`flash\` effect becomes a soft outline pulse on the lantern instead of a full-screen white frame. With reduced motion on, shake is zero and hit-stop is replaced by a short sound and an outline pulse. The **information** is never removed; only the intensity of its presentation changes. A player who turns shake off still knows they were hit.
:::

## Tune with numbers, not feelings alone

Keep a short log when tuning: the value, what testers said, and what you changed. "Trauma 0.35 on wisp touch: two of four testers did not notice the hit; raised to 0.45" is a useful record. Feel is subjective, but your process for tuning it does not have to be.

## Common mistakes

- **Shaking the world instead of the camera.** Moving collision positions makes physics inconsistent and can cause bugs that only happen during shake.
- **Linear shake magnitude.** Without squaring (or a similar curve), a single minor event shakes too much.
- **Removing information with the effect.** Turning off flashes should not hide that damage happened; swap to a calmer cue.
- **Hit-stop that eats input.** A press during the freeze must still count, or players feel the game ignored them.
- **No player control.** Shake and flashing must be adjustable; some players need them off entirely.`,
          takeaways: [
            "Trauma-based shake adds to a clamped value, decays it over time and squares it, so small events stay subtle.",
            "Keep juice in one data table and apply player settings at a single point.",
            "Reduced motion and reduced flashing change how information is shown, never whether it is shown.",
          ],
          keyTerms: [
            { term: "Trauma", definition: "A 0 to 1 value that events add to and time decays; shake magnitude is derived from it." },
            { term: "Hit-stop", definition: "A brief freeze or slowdown of the simulation when an impact lands." },
            { term: "Easing function", definition: "A curve that maps linear progress to a more natural-looking motion." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Trauma-based shake with player settings",
            prompt: `Implement three small functions for tunable screen shake.

- \`addTrauma(trauma, amount)\` returns the new trauma, **clamped to at most 1**.
- \`decayTrauma(trauma, rate, dt)\` reduces trauma by \`rate * dt\`, **never below 0**.
- \`shakeOffset(trauma, settings, noiseX, noiseY)\` returns \`{ x, y }\`. The magnitude is \`settings.maxOffset * trauma * trauma * settings.shakeScale\`, multiplied by each noise value. If \`settings.reducedMotion\` is true, return \`{ x: 0, y: 0 }\`.

The starter uses linear trauma and ignores the clamps and settings. Run it to see which tests fail.`,
            starter: `function addTrauma(trauma, amount) {
  return trauma + amount;
}

function decayTrauma(trauma, rate, dt) {
  return trauma - rate * dt;
}

function shakeOffset(trauma, settings, noiseX, noiseY) {
  const m = settings.maxOffset * trauma;
  return { x: noiseX * m, y: noiseY * m };
}`,
            solution: `function addTrauma(trauma, amount) {
  return Math.min(1, trauma + amount);
}

function decayTrauma(trauma, rate, dt) {
  return Math.max(0, trauma - rate * dt);
}

function shakeOffset(trauma, settings, noiseX, noiseY) {
  if (settings.reducedMotion) return { x: 0, y: 0 };
  const m = settings.maxOffset * trauma * trauma * settings.shakeScale;
  return { x: noiseX * m, y: noiseY * m };
}`,
            tests: [
              { name: "adding trauma clamps at 1", check: "addTrauma(0.8, 0.5) === 1" },
              { name: "adding small trauma adds normally", check: "Math.abs(addTrauma(0.2, 0.3) - 0.5) < 1e-9" },
              { name: "decay never goes below 0", check: "decayTrauma(0.1, 1.5, 0.1) === 0" },
              { name: "decay subtracts rate * dt", check: "Math.abs(decayTrauma(1, 1.5, 0.2) - 0.7) < 1e-9" },
              { name: "magnitude uses trauma squared", check: "(() => { const o = shakeOffset(0.5, { maxOffset: 16, shakeScale: 1, reducedMotion: false }, 1, -1); return Math.abs(o.x - 4) < 1e-9 && Math.abs(o.y + 4) < 1e-9; })()" },
              { name: "player shake scale is applied", check: "Math.abs(shakeOffset(0.5, { maxOffset: 16, shakeScale: 0.5, reducedMotion: false }, 1, 1).x - 2) < 1e-9" },
              { name: "reduced motion gives no offset", check: "(() => { const o = shakeOffset(1, { maxOffset: 16, shakeScale: 1, reducedMotion: true }, 1, 1); return o.x === 0 && o.y === 0; })()" },
            ],
            hints: [
              "Math.min and Math.max are the simplest clamps.",
              "Check reducedMotion first and return early.",
              "trauma * trauma is the squared value.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why is shake magnitude derived from trauma squared rather than trauma itself?",
              options: [
                "Squaring makes the shake direction random so the camera never repeats the same pattern",
                "Squaring keeps small trauma subtle while large trauma still reaches full strength",
                "Squaring makes trauma decay faster over time, so shakes always end within a second",
                "Squaring avoids negative offsets on screen",
              ],
              answer: 1,
              feedback: [
                "Direction comes from the noise values, not from squaring.",
                "Correct: 0.3 squared is 0.09, so minor events barely shake, but 1 squared is still 1.",
                "Decay is a separate rule applied to trauma itself.",
                "Offsets are meant to be negative half the time; the noise provides that.",
              ],
              explain: "The curve suppresses small values and preserves large ones, so one minor event stays subtle and a major event keeps its impact.",
            },
            {
              type: "scenario",
              scenario: "A player turns on \"Reduce flashing\". Previously, taking damage flashed the whole screen white for two frames.",
              prompt: "What is the best behaviour with the setting on?",
              options: [
                "Skip all damage feedback so that nothing on screen can ever flash",
                "Flash the whole screen at half brightness instead, so the effect is gentler",
                "Replace the flash with a calmer cue, such as an outline pulse and a sound",
                "Show a short text message in the corner saying that the player was hit",
              ],
              answer: 2,
              feedback: [
                "This removes information the player needs.",
                "A dimmer full-screen flash is still a flash and may still cause problems.",
                "Correct: the information remains, delivered in a way that does not flash.",
                "Text is slow to read in action and pulls attention away from play.",
              ],
              explain: "Accessibility settings should change the presentation of information, not remove it.",
            },
          ],
        },
        {
          id: "input-buffering-and-coyote-time",
          title: "Input buffering and coyote time",
          objectives: [
            "Explain why strict input timing feels unfair",
            "Implement an input buffer with expiry and consumption",
            "Implement a coyote-time check and choose sensible window lengths",
          ],
          body: `Players press buttons slightly early and slightly late all the time. Humans are not frame-perfect, and the screen shows the game a little after the simulation has moved on. If your code accepts a jump only on the exact frame the character is grounded, many presses that the player sees as correct are silently dropped. They do not think "my timing was off by 40 milliseconds"; they think "the jump button is broken". Two small techniques fix most of this: **input buffering** and **coyote time**.

## Input buffering: remember early presses

An **input buffer** records each press with a timestamp. When the game is next able to perform the action, it checks whether a matching press happened within a short window (often around a tenth to a fifth of a second; tune it by testing). If so, it performs the action and **consumes** the press so it cannot trigger twice.

Typical uses:

- A jump pressed just before landing triggers on landing.
- An attack pressed during the previous attack's recovery triggers when recovery ends.
- A menu confirm pressed during a short transition still registers.

\`\`\`javascript
function createInputBuffer(windowSeconds) {
  const presses = [];
  return {
    press(action, time) {
      presses.push({ action, time });
    },
    consume(action, now) {
      for (let i = presses.length - 1; i >= 0; i--) {
        const p = presses[i];
        if (now - p.time > windowSeconds) continue;
        if (p.action === action) {
          presses.splice(i, 1);
          return true;
        }
      }
      return false;
    },
  };
}
\`\`\`

Two details matter. **Expiry**: a press older than the window must not fire, or the character will jump long after the player gave up on the idea, which feels as bad as a dropped input. **Consumption**: once used, the press is removed, so one press means one action. A real implementation would also drop expired entries so the list does not grow forever.

## Coyote time: forgive late presses

**Coyote time** is the mirror image. When the character walks off a ledge, the game keeps a short grace period during which a jump is still allowed, as if they were still on the ground. Without it, pressing jump a few frames after the edge does nothing, even though on screen the character's feet still looked near the ledge.

The usual implementation stores the **last time the character was grounded** and checks the difference:

\`\`\`javascript
function withinCoyote(now, lastGroundedTime, coyoteSeconds) {
  if (lastGroundedTime === null) return false;
  return now - lastGroundedTime <= coyoteSeconds;
}
\`\`\`

Coyote time must end when the character jumps, otherwise a player could jump, then use the grace period to jump again in mid-air. Reset \`lastGroundedTime\` to \`null\` when a jump starts.

:::example Worked example: a dash in Lantern Drift
*Lantern Drift* has no jumping, but it has a short dash with a cooldown of 0.6 s. Testers often press dash a moment before the cooldown ends and feel ignored. The team buffers the dash for 0.12 s:

1. At time 3.50 the player presses dash; the cooldown ends at 3.56. The press is recorded.
2. Each fixed step, the game checks \`cooldownReady && buffer.consume("dash", now)\`.
3. At 3.56 the cooldown is ready and the press (0.06 s old) is inside the window, so the dash fires and the press is consumed.
4. If the press had come at 3.30, it would be 0.26 s old at 3.56 and expire. The dash does not fire, which matches player intent: they pressed too early to mean it.

The dash also gains a tiny "ledge" rule borrowed from coyote time: a dash started within 0.08 s after leaving a safe zone still counts as starting inside it. The numbers live in the tuning table so designers can adjust them.
:::

## Choosing window lengths

There is no universal value. Short windows feel precise but strict; long ones feel forgiving but can produce actions the player no longer wanted. Start small, test with real players, and record the values in your tuning table. Consider offering a longer buffer as an assist option for players with motor impairments, since accurate timing is a barrier for many people.

Use the **simulation clock**, not wall-clock time from the operating system, for timestamps. If the game pauses or uses hit-stop, wall-clock time keeps running and buffered inputs expire during the pause.

## Common mistakes

- **No expiry.** A press remembered forever fires at surprising moments.
- **Not consuming the press.** One press produces two jumps on consecutive frames.
- **Coyote time that survives a jump.** Players get a free mid-air jump.
- **Wall-clock timestamps.** Pauses and slow motion silently expire buffered input.
- **Hard-coded windows.** Keep them in the tuning table so they can be tested and offered as assist options.`,
          takeaways: [
            "An input buffer remembers early presses for a short window, then consumes them so one press means one action.",
            "Coyote time allows a jump for a short time after leaving the ground, and must end when the jump starts.",
            "Time both with the simulation clock and keep the window lengths in tunable data.",
          ],
          keyTerms: [
            { term: "Input buffer", definition: "A short-lived record of presses that lets early inputs trigger when the action becomes possible." },
            { term: "Coyote time", definition: "A grace period after leaving the ground during which a jump is still accepted." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Buffer and coyote check",
            prompt: `Fix both pieces so early and late presses are forgiven correctly.

- \`createInputBuffer(windowSeconds)\` returns an object with \`press(action, time)\` and \`consume(action, now)\`. \`consume\` returns \`true\` if there is an unconsumed press of that action with \`now - time <= windowSeconds\`, and removes that press. Otherwise it returns \`false\`.
- \`withinCoyote(now, lastGroundedTime, coyoteSeconds)\` returns \`true\` if \`lastGroundedTime\` is not \`null\` and \`now - lastGroundedTime <= coyoteSeconds\`.

The starter only accepts a press on the exact same timestamp, which is the "frame-perfect" behaviour players hate.`,
            starter: `function createInputBuffer(windowSeconds) {
  const presses = [];
  return {
    press(action, time) {
      presses.push({ action: action, time: time });
    },
    consume(action, now) {
      return presses.some((p) => p.action === action && p.time === now);
    },
  };
}

function withinCoyote(now, lastGroundedTime, coyoteSeconds) {
  return now === lastGroundedTime;
}`,
            solution: `function createInputBuffer(windowSeconds) {
  const presses = [];
  return {
    press(action, time) {
      presses.push({ action: action, time: time });
    },
    consume(action, now) {
      for (let i = presses.length - 1; i >= 0; i--) {
        const p = presses[i];
        if (now - p.time > windowSeconds) {
          presses.splice(i, 1);
          continue;
        }
        if (p.action === action) {
          presses.splice(i, 1);
          return true;
        }
      }
      return false;
    },
  };
}

function withinCoyote(now, lastGroundedTime, coyoteSeconds) {
  if (lastGroundedTime === null) return false;
  return now - lastGroundedTime <= coyoteSeconds;
}`,
            tests: [
              { name: "an early press inside the window fires", check: "(() => { const b = createInputBuffer(0.15); b.press('jump', 1); return b.consume('jump', 1.1) === true; })()" },
              { name: "a press is consumed only once", check: "(() => { const b = createInputBuffer(0.15); b.press('jump', 1); b.consume('jump', 1.1); return b.consume('jump', 1.11) === false; })()" },
              { name: "an expired press does not fire", check: "(() => { const b = createInputBuffer(0.15); b.press('jump', 1); return b.consume('jump', 1.2) === false; })()" },
              { name: "a different action does not fire", check: "(() => { const b = createInputBuffer(0.15); b.press('dash', 1); return b.consume('jump', 1.05) === false; })()" },
              { name: "consuming one action keeps the others", check: "(() => { const b = createInputBuffer(0.15); b.press('jump', 1); b.press('dash', 1); return b.consume('jump', 1.05) === true && b.consume('dash', 1.05) === true; })()" },
              { name: "a press exactly as old as the window still fires", check: "(() => { const b = createInputBuffer(0.5); b.press('jump', 1); return b.consume('jump', 1.5) === true; })()" },
              { name: "being grounded at time 0 counts", check: "withinCoyote(0.05, 0, 0.1) === true" },
              { name: "the coyote limit is inclusive", check: "withinCoyote(1.5, 1, 0.5) === true" },
              { name: "coyote allows a slightly late jump", check: "withinCoyote(1.05, 1.0, 0.1) === true" },
              { name: "coyote expires", check: "withinCoyote(1.2, 1.0, 0.1) === false" },
              { name: "no coyote after a jump reset it", check: "withinCoyote(1.05, null, 0.1) === false" },
            ],
            hints: [
              "Loop over the presses and compare now - p.time with the window.",
              "Use presses.splice(i, 1) to remove the press you used.",
              "In withinCoyote, handle null before doing arithmetic: null is treated as 0 in subtraction.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A player presses jump 0.05 s before landing and nothing happens. Which technique fixes this?",
              options: ["Coyote time", "Input buffering", "Hit-stop", "A fixed timestep"],
              answer: 1,
              feedback: [
                "Coyote time forgives late presses after leaving the ground, not early ones before landing.",
                "Correct: the buffer remembers the early press and fires it on landing.",
                "Hit-stop freezes the simulation on impact; it does not remember input.",
                "A fixed timestep makes simulation consistent but does not forgive timing.",
              ],
              explain: "Buffering covers presses that come too early; coyote time covers presses that come too late after leaving a ledge.",
            },
            {
              type: "debug",
              language: "javascript",
              prompt: "With this code, players can jump, then jump again in mid-air shortly after. Click the line that causes it.",
              code: `function tryJump(player, now, tuning) {
  const coyote = player.lastGroundedTime !== null &&
    now - player.lastGroundedTime <= tuning.coyote;
  if (player.grounded || coyote) {
    player.vy = -tuning.jumpSpeed;
    player.lastGroundedTime = now;
    return true;
  }
  return false;
}`,
              answerLine: 6,
              fix: "    player.lastGroundedTime = null;",
              explain: "The coyote window must end when the jump starts. Line 6 restarts the window at the moment of the jump, so a second press shortly after passes the coyote check in mid-air.",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which feedback most directly makes an enemy attack feel fair?",
            options: [
              "A large damage number after the hit",
              "A readable wind-up before the attack lands",
              "A screen shake when the attack connects",
              "A health bar that drains smoothly afterwards",
            ],
            answer: 1,
            feedback: [
              "Consequence feedback after the hit does not help the player avoid it.",
              "Correct: a telegraph gives the player the information and time to respond.",
              "Shake makes the hit feel heavy but arrives too late to avoid it.",
              "Status after the fact does not give a chance to react.",
            ],
            explain: "Fairness comes from telegraphs: information delivered before the event, with enough time to act.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete the clamp so trauma can never exceed 1.",
            code: "trauma = Math.____(1, trauma + amount);",
            accept: ["min"],
            explain: "Math.min(1, x) returns whichever is smaller, so values above 1 become 1.",
          },
          {
            type: "scenario",
            scenario: "During a long hit-stop the simulation runs at 5% speed for 0.3 s, and no dash can start until it ends. Testers report that dash presses made early in the freeze are ignored. The dash buffer window is 0.12 s, measured with the operating system clock.",
            prompt: "What is the most likely cause?",
            options: [
              "The dash buffer window of 0.12 s is far too short for almost every player to hit",
              "Hit-stop should run at 0% speed rather than 5%",
              "Buffered presses expire in wall-clock time while the simulation barely advances",
              "Dash should never be allowed to be buffered while an impact freeze is happening",
            ],
            answer: 2,
            feedback: [
              "0.12 s is a common starting window; the problem is which clock measures it.",
              "Changing the speed does not fix the clock mismatch.",
              "Correct: the operating system clock keeps running during the freeze, so a press made early in the freeze is more than 0.12 s old when it ends.",
              "Ignoring input during impacts is exactly what players are complaining about.",
            ],
            explain: "Timestamp inputs with the simulation clock, which slows and pauses with the game. At 5% speed, a 0.3 s freeze ages a press by only 0.015 s.",
          },
          {
            type: "multi",
            prompt: "Which changes respect a player's reduced-motion setting while keeping them informed? Select all that apply.",
            options: [
              "Set screen shake to zero and show an outline pulse with a short impact sound",
              "Remove the damage indicator entirely",
              "Replace a camera zoom punch with a brief outline highlight",
              "Keep the shake but make it shorter",
            ],
            answers: [0, 2],
            feedback: [
              "Yes: motion is removed and the information arrives by sight and sound.",
              "This removes information the player needs.",
              "Yes: a static highlight carries the message without camera motion.",
              "A shorter shake is still motion the player asked to reduce.",
            ],
            explain: "Reduced-motion modes swap motion-heavy presentation for calmer cues; they do not delete information.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "One press of attack sometimes produces two attacks on consecutive steps. Click the faulty line.",
            code: `function consume(presses, action, now, windowSeconds) {
  for (let i = presses.length - 1; i >= 0; i--) {
    const p = presses[i];
    if (now - p.time > windowSeconds) continue;
    if (p.action === action) {
      return true;
    }
  }
  return false;
}`,
            answerLine: 6,
            fix: "      presses.splice(i, 1); return true;",
            explain: "The matching press is returned but never removed, so it is found again on the next step while still inside the window.",
          },
          {
            type: "single",
            prompt: "Where should the screen-shake offset be applied?",
            options: [
              "To the camera's view transform",
              "To every entity's stored world position in the simulation",
              "To the player's velocity each step",
              "To the collision shapes of nearby enemies",
            ],
            answer: 0,
            feedback: [
              "Correct: shake is presentation, so it belongs in the view, leaving the simulation untouched.",
              "Moving world positions changes collisions and gameplay results.",
              "Changing velocity alters movement, which is a gameplay change.",
              "Moving collision shapes would make hits depend on the shake.",
            ],
            explain: "Keep juice in presentation. The simulation must produce the same result with shake on or off.",
          },
        ],
      },
    },
    {
      id: "balance-and-difficulty",
      title: "Balancing, progression and difficulty",
      summary: "Tuning tables as validated data, progression curves and weighted rewards, and difficulty systems that adapt without deceiving players.",
      lessons: [
        {
          id: "tuning-tables",
          title: "Tuning tables and data-driven balance",
          objectives: [
            "Move gameplay numbers out of code into a tuning table",
            "Validate a tuning table against a schema before the game runs",
            "Express cross-value rules that keep a design coherent",
          ],
          body: `Balancing a game means adjusting hundreds of numbers: speeds, cooldowns, spawn rates, rewards, window lengths. If those numbers are scattered through the code as literals, every change needs a programmer, a search and a rebuild, and nobody can see the whole picture. A **tuning table** gathers them in one place as data. That makes them visible, comparable, reviewable and easy to change, and it lets you check them automatically.

## What belongs in a tuning table

Anything a designer might reasonably want to change during playtesting:

- Movement: acceleration, maximum speed, drag
- Timing: buffer windows, coyote time, cooldowns, telegraph lengths
- Economy: rewards, costs, drop weights
- Difficulty: enemy counts, speeds, spawn intervals per level or per difficulty setting
- Juice: trauma amounts, hit-stop lengths

Constants that are true by definition (the number of sides on a hexagon, the size of a fixed array) stay in code. A rule of thumb: if two people could argue about the value, it belongs in the table.

\`\`\`json
{
  "lantern": { "accel": 1200, "maxSpeed": 220, "drag": 4.5, "startLight": 100 },
  "wisp":    { "wanderSpeed": 60, "chaseSpeed": 150, "senseRadius": 140, "lightDrain": 18 },
  "input":   { "dashBuffer": 0.12, "dashCooldown": 0.6 },
  "spark":   { "value": 6, "spawnEvery": 1.8, "maxOnField": 8 }
}
\`\`\`

## Validate before you play

Data that nobody checks is just a new place for bugs. A typo such as \`"chaseSpeed": "150"\` (a string) or \`"drag": -4\` (a negative drag that accelerates forever) will not crash the game; it will produce strange behaviour that testers report as "the wisps feel off". Validate the table when the game loads, and fail loudly in development.

A **schema** describes each value: its type, its allowed range, and whether it is required. Validation compares the table to the schema and returns a list of problems.

\`\`\`javascript
const schema = {
  "wisp.chaseSpeed": { min: 20, max: 400 },
  "lantern.drag": { min: 0.5, max: 12 },
};
function get(table, path) {
  return path.split(".").reduce((obj, key) => (obj == null ? undefined : obj[key]), table);
}
for (const path of Object.keys(schema)) {
  const v = get(tuning, path);
  if (typeof v !== "number") console.log("not a number: " + path);
}
\`\`\`

Ranges are not only safety rails. Writing them forces a useful design conversation: "What is the slowest a wisp should ever chase?" If nobody knows, that is a question for a prototype.

## Cross-value rules

Some problems only appear when values are compared. These **invariants** express design intent.

- \`wisp.chaseSpeed < lantern.maxSpeed\` - the player must be able to outrun a chasing wisp, or the "calm tension" pillar breaks.
- \`input.dashBuffer < input.dashCooldown\` - otherwise a press made right after a dash is still waiting when the cooldown ends, and it fires a dash the player no longer expects.
- \`spark.value * spark.maxOnField > wisp.lightDrain\` - the field must hold enough light to recover from one touch.
- \`lantern.accel * (1 / lantern.drag - 1 / 60) >= lantern.maxSpeed\` - the left side is the top speed that drag allows at 60 steps per second. If it is below \`maxSpeed\`, the lantern never reaches its cap, and the first rule compares the wisp with a speed the player never has.

Write invariants next to the schema and check them in the same validation pass. Each one documents a design decision in a form the computer can enforce.

:::example Worked example: catching a balance bug before playtest
A designer speeds up wisps for the third arena by setting \`chaseSpeed\` to 240 in an arena override. The lantern's \`maxSpeed\` is 220. Validation reports:

\`\`\`text
invariant failed: arena3 wisp.chaseSpeed (240) must be less than lantern.maxSpeed (220)
\`\`\`

The designer had wanted the third arena to feel "more dangerous", not "impossible to escape". They lower \`chaseSpeed\` to 200 and add a second wisp instead. Without the check, the team would have discovered the problem in a playtest, where it would have looked like a difficulty spike rather than a broken rule.
:::

## Layers and overrides

Real games need variations: per-arena changes, per-difficulty multipliers, assist modes. Keep a **base table** and apply **override layers** in a fixed order, for example base, then arena, then difficulty, then player assist settings. Validate the **final merged result**, because each layer can be valid on its own while the combination breaks an invariant.

## Changing values safely

Treat tuning changes like code changes: keep the table in version control, write a one-line reason with each change, and compare before and after in playtests. A table also makes **A/B comparisons** easy during a session: load variant A for half the testers and variant B for the rest, with everything else identical.

## Common mistakes

- **Magic numbers in code.** A literal \`150\` buried in an enemy script is invisible to the person balancing the game.
- **Validating parts, not the result.** Overrides can combine into an invalid configuration even when each layer looks fine.
- **Silent fallbacks.** Replacing a bad value with a default without reporting it hides the bug.
- **No reasons recorded.** Six months later nobody remembers why the cooldown is 0.6, so nobody dares change it.`,
          takeaways: [
            "Keep debatable gameplay numbers in a tuning table, not as literals in code.",
            "Validate the table against a schema of types and ranges, and report every problem loudly in development.",
            "Write cross-value invariants to encode design intent, and validate the merged result of all override layers.",
          ],
          keyTerms: [
            { term: "Schema", definition: "A description of the expected shape, types and ranges of data." },
            { term: "Invariant", definition: "A rule that must always hold, such as one value being less than another." },
            { term: "Override layer", definition: "A partial table applied on top of the base values for one arena, difficulty or mode." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Validate a tuning table",
            prompt: `Write \`validateTuning(table, schema)\`. Both arguments are flat objects. \`schema\` maps each key to \`{ min, max }\`. Return an array of error strings, in this order:

1. For each key in \`schema\` (in its key order): if the key is missing from \`table\`, add \`"missing: KEY"\`; otherwise if the value is not a finite number, add \`"not a number: KEY"\`; otherwise if it is below \`min\` or above \`max\`, add \`"out of range: KEY"\`.
2. Then, for each key in \`table\` that is not in \`schema\`, add \`"unknown: KEY"\` (this catches typos such as \`chaseSpeeed\`).

A valid table returns an empty array. Use \`Number.isFinite\` for the number check. The starter only checks for missing keys.`,
            starter: `function validateTuning(table, schema) {
  const errors = [];
  for (const key of Object.keys(schema)) {
    if (!(key in table)) errors.push("missing: " + key);
  }
  return errors;
}`,
            solution: `function validateTuning(table, schema) {
  const errors = [];
  for (const key of Object.keys(schema)) {
    if (!(key in table)) {
      errors.push("missing: " + key);
      continue;
    }
    const v = table[key];
    const rule = schema[key];
    if (!Number.isFinite(v)) errors.push("not a number: " + key);
    else if (v < rule.min || v > rule.max) errors.push("out of range: " + key);
  }
  for (const key of Object.keys(table)) {
    if (!(key in schema)) errors.push("unknown: " + key);
  }
  return errors;
}`,
            tests: [
              { name: "a valid table has no errors", check: "validateTuning({ chaseSpeed: 150, drag: 4 }, { chaseSpeed: { min: 20, max: 400 }, drag: { min: 0.5, max: 12 } }).length === 0" },
              { name: "reports a missing key", check: "JSON.stringify(validateTuning({ drag: 4 }, { chaseSpeed: { min: 20, max: 400 }, drag: { min: 0.5, max: 12 } })) === JSON.stringify(['missing: chaseSpeed'])" },
              { name: "reports a string value as not a number", check: "JSON.stringify(validateTuning({ chaseSpeed: '150' }, { chaseSpeed: { min: 20, max: 400 } })) === JSON.stringify(['not a number: chaseSpeed'])" },
              { name: "reports NaN as not a number", check: "validateTuning({ drag: NaN }, { drag: { min: 0.5, max: 12 } })[0] === 'not a number: drag'" },
              { name: "reports a value below the minimum", check: "JSON.stringify(validateTuning({ drag: -4 }, { drag: { min: 0.5, max: 12 } })) === JSON.stringify(['out of range: drag'])" },
              { name: "reports a value above the maximum", check: "JSON.stringify(validateTuning({ chaseSpeed: 401 }, { chaseSpeed: { min: 20, max: 400 } })) === JSON.stringify(['out of range: chaseSpeed'])" },
              { name: "reports Infinity as not a number", check: "JSON.stringify(validateTuning({ drag: Infinity }, { drag: { min: 0.5, max: 12 } })) === JSON.stringify(['not a number: drag'])" },
              { name: "range limits are inclusive", check: "validateTuning({ drag: 12 }, { drag: { min: 0.5, max: 12 } }).length === 0" },
              { name: "reports unknown keys after schema errors", check: "JSON.stringify(validateTuning({ chaseSpeeed: 150 }, { chaseSpeed: { min: 20, max: 400 } })) === JSON.stringify(['missing: chaseSpeed', 'unknown: chaseSpeeed'])" },
            ],
            hints: [
              "Use continue after reporting a missing key so you do not also report it as not a number.",
              "Number.isFinite('150') is false, and so is Number.isFinite(NaN).",
              "A second loop over Object.keys(table) finds unknown keys.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which value most clearly belongs in a tuning table rather than in code?",
              options: [
                "The number of corners on a square collision box",
                "How long a dash input stays buffered",
                "The index of the first element in an array",
                "The number of milliseconds in one second",
              ],
              answer: 1,
              feedback: [
                "A square always has four corners; nobody will tune it.",
                "Correct: it is a feel value that designers will want to adjust and test.",
                "This is a language fact, not a design choice.",
                "This is a definition and never changes.",
              ],
              explain: "If reasonable people could argue about a value during playtesting, it belongs in the tuning table.",
            },
            {
              type: "scenario",
              scenario: "The base table, the arena 3 override and the hard-difficulty multiplier each pass validation on their own. In play, wisps on hard in arena 3 are faster than the lantern.",
              prompt: "What should the validation process change?",
              options: [
                "Validate only the base table, since overrides are small",
                "Validate the merged result after every layer is applied",
                "Remove the hard difficulty mode because it is causing the errors",
                "Add a warning to the hard difficulty description",
              ],
              answer: 1,
              feedback: [
                "The base table was already fine; the bug only exists in the combination.",
                "Correct: invariants such as chaseSpeed < maxSpeed must hold for the final values the game actually uses.",
                "The difficulty mode is not the problem; the unchecked combination is.",
                "A warning does not prevent an invalid configuration from shipping.",
              ],
              explain: "Each layer can be valid while the combination breaks a rule. Always check the merged values.",
            },
          ],
        },
        {
          id: "progression-and-rewards",
          title: "Progression curves and weighted rewards",
          objectives: [
            "Compare linear, polynomial and exponential progression curves",
            "Balance sources and sinks in a game economy",
            "Implement weighted random selection from a drop table",
          ],
          body: `Progression is the sense that the player is getting somewhere: more skill, more options, more power, more of the world. It is shaped by curves (how much effort each step costs) and by rewards (what the player gets and how predictably). Both are easier to reason about as numbers in a table than as feelings in a meeting.

## Progression curves

The cost of reaching the next level, unlock or upgrade can grow in different shapes:

- **Linear:** each level costs the same extra amount (\`cost = base * level\`). Easy to understand; later levels can feel too quick if rewards grow faster than costs.
- **Polynomial:** cost grows with a power of the level (\`cost = base * level ** 2\`). Growth speeds up steadily.
- **Exponential:** each level costs a fixed percentage more than the last (\`cost = base * growth ** (level - 1)\`). With \`growth = 1.15\`, every level costs 15 percent more than the previous one. Exponential curves eventually outpace any linear reward, which makes late levels slow unless rewards also grow.

\`\`\`javascript
function xpForLevel(level, base, growth) {
  return Math.round(base * growth ** (level - 1));
}
for (let lv = 1; lv <= 5; lv++) {
  console.log(lv, xpForLevel(lv, 100, 1.15));
}
// 1 100, 2 115, 3 132, 4 152, 5 175
\`\`\`

The right shape depends on what you want the player to feel. A short arcade game might use a gentle linear curve so every session ends with visible progress. A long game might use an exponential curve with periodic large rewards so pacing stays varied. Plot the curve and the expected reward rate together; the gap between them is the **time per level**, which is what the player actually experiences.

## Sources and sinks

In any economy, **sources** create resources (sparks spawning, enemies dropping coins) and **sinks** remove them (upgrades, repairs, fees). If sources outpace sinks, resources pile up and lose meaning. If sinks outpace sources, players feel starved. Make a small table of each source and sink with expected amounts per minute, and check that they roughly balance at each stage of the game. A spreadsheet simulation of ten minutes of play is often enough to spot runaway growth.

## Weighted random rewards

Many games pick rewards from a **drop table** with weights. The chance of an entry is its weight divided by the total weight. A weight table is easier to tune than percentages, because adding an entry does not require recomputing every other value.

The standard algorithm takes a random number \`r\` in the range 0 (inclusive) to 1 (exclusive), scales it by the total weight, and walks the table subtracting weights until it goes below zero:

\`\`\`javascript
const drops = [
  { id: "small-spark", weight: 70 },
  { id: "bright-spark", weight: 25 },
  { id: "ember-core", weight: 5 },
];
function pick(table, r) {
  const total = table.reduce((sum, e) => sum + e.weight, 0);
  let roll = r * total;
  for (const e of table) {
    roll -= e.weight;
    if (roll < 0) return e.id;
  }
  return table[table.length - 1].id;
}
\`\`\`

Passing \`r\` in as a parameter, instead of calling \`Math.random()\` inside, makes the function **testable and deterministic**: the same \`r\` always gives the same result. Module 6 shows how a seeded generator supplies \`r\` so whole sessions can be replayed.

:::example Worked example: making rare drops feel fair
In an invented dungeon game, the rare "ember core" has weight 5 out of 100, a 5 percent chance per drop. Pure randomness means some players will go a very long time without one; in testing, a few testers never saw one in a whole session and assumed it did not exist. The team adds a **pity counter**: each drop without an ember core adds 0.25 to the core's weight, and receiving one resets it. That alone would push the average rate well above 5 percent, so they cut the base weight to 2 and check the average with a quick simulation. It comes out near 5 percent, with far fewer long droughts, and the drop still feels special.
:::

Whatever you choose, be honest with players. If odds are shown, show the real odds, and if you add a pity counter, say so. Hidden manipulation erodes trust, and paid random rewards raise extra legal and ethical questions that you should check for every market you release in.

## Dominant strategies

A **dominant strategy** is one option that is better than the alternatives in almost every situation, so choice disappears. Watch for it in progression: an upgrade that is always the best purchase, a weapon that outclasses all others at every level. Detect it by logging what players choose (Module 6) and by simulating choices against the tuning table. Fix it by giving each option a clear situation where it shines and a cost that matters.

## Common mistakes

- **Tuning curves without plotting them.** Exponential growth looks harmless for five levels and enormous at forty.
- **Percentages instead of weights.** Adding one entry forces every percentage to be recalculated, and errors creep in.
- **Calling Math.random inside game logic.** Untestable and unreplayable; pass the random value in.
- **Ignoring droughts.** An average rate can hide very long unlucky streaks for individual players.`,
          takeaways: [
            "Progression curves set how fast effort grows; compare them with reward rates to see time per level.",
            "Balance sources and sinks so resources keep their meaning across the whole game.",
            "Weighted drop tables are easy to tune; pass the random value in so selection is testable and replayable.",
          ],
          keyTerms: [
            { term: "Source and sink", definition: "Mechanics that create resources and mechanics that remove them." },
            { term: "Drop table", definition: "A list of possible rewards with weights that set their relative chance." },
            { term: "Dominant strategy", definition: "An option so strong that choosing anything else is rarely sensible." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Weighted picks and an XP curve",
            prompt: `Implement two functions.

- \`weightedPick(table, r)\`: \`table\` is an array of \`{ id, weight }\`, and \`r\` is a number with 0 <= r < 1. Return the \`id\` chosen by the walk-and-subtract method: scale \`r\` by the total weight, then subtract each weight in order and return the first entry that takes the roll **below zero**. Entries with weight 0 must never be picked.
- \`xpForLevel(level, base, growth)\`: return \`Math.round(base * growth ** (level - 1))\`.

The starter picks by position instead of by weight.`,
            starter: `function weightedPick(table, r) {
  return table[Math.floor(r * table.length)].id;
}

function xpForLevel(level, base, growth) {
  return base * level;
}`,
            solution: `function weightedPick(table, r) {
  const total = table.reduce((sum, e) => sum + e.weight, 0);
  let roll = r * total;
  for (const e of table) {
    roll -= e.weight;
    if (roll < 0) return e.id;
  }
  for (let i = table.length - 1; i >= 0; i--) {
    if (table[i].weight > 0) return table[i].id;
  }
  return null;
}

function xpForLevel(level, base, growth) {
  return Math.round(base * growth ** (level - 1));
}`,
            tests: [
              { name: "low roll picks the first heavy entry", check: "weightedPick([{ id: 'a', weight: 70 }, { id: 'b', weight: 25 }, { id: 'c', weight: 5 }], 0.1) === 'a'" },
              { name: "roll just past the first weight picks the second", check: "weightedPick([{ id: 'a', weight: 70 }, { id: 'b', weight: 25 }, { id: 'c', weight: 5 }], 0.7) === 'b'" },
              { name: "highest rolls reach the rare entry", check: "weightedPick([{ id: 'a', weight: 70 }, { id: 'b', weight: 25 }, { id: 'c', weight: 5 }], 0.97) === 'c'" },
              { name: "zero-weight entries are never picked", check: "weightedPick([{ id: 'none', weight: 0 }, { id: 'x', weight: 1 }], 0) === 'x'" },
              { name: "weights need not sum to 100", check: "weightedPick([{ id: 'p', weight: 1 }, { id: 'q', weight: 3 }], 0.2) === 'p' && weightedPick([{ id: 'p', weight: 1 }, { id: 'q', weight: 3 }], 0.3) === 'q'" },
              { name: "level 1 costs the base", check: "xpForLevel(1, 100, 1.15) === 100" },
              { name: "level 3 is rounded to the nearest whole number", check: "xpForLevel(3, 100, 1.15) === 132" },
              { name: "level 5 grows exponentially", check: "xpForLevel(5, 100, 1.15) === 175" },
            ],
            hints: [
              "Sum the weights with reduce, then multiply r by the sum.",
              "Subtract each weight and return when the roll drops below zero (not when it reaches zero).",
              "1.15 ** 4 is about 1.749, so level 5 rounds to 175.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "With the weights small 70, bright 25 and core 5, what is the chance of a bright spark?",
              options: ["5 percent", "25 percent", "about 33 percent", "70 percent"],
              answer: 1,
              feedback: [
                "That is the core's chance.",
                "Correct: 25 divided by a total weight of 100.",
                "This would be the result if all three were equally likely.",
                "That is the small spark's chance.",
              ],
              explain: "An entry's chance is its weight divided by the sum of all weights: 25 / 100.",
            },
            {
              type: "multi",
              prompt: "Which are signs of a dominant strategy? Select all that apply.",
              options: [
                "Almost every player buys the same upgrade first, whatever their play style",
                "Two weapons are each preferred in different arenas",
                "One spell is the best choice against every enemy type",
                "Players report needing to think about which upgrade to buy",
              ],
              answers: [0, 2],
              feedback: [
                "Yes: a universal first pick suggests the option is simply better.",
                "Situational preference is healthy choice, not dominance.",
                "Yes: being best in every situation removes the decision.",
                "Thinking about choices is the opposite of dominance.",
              ],
              explain: "Dominance shows up as one option being best regardless of situation, which removes meaningful choice.",
            },
          ],
        },
        {
          id: "difficulty-and-assist",
          title: "Difficulty, adaptation and assist options",
          objectives: [
            "Compare fixed difficulty levels, adaptive difficulty and assist options",
            "Implement adaptive difficulty with thresholds, a dead band and clamps",
            "Design difficulty options that are transparent and respect player choice",
          ],
          body: `Players arrive with very different skills, time, abilities and goals. A single difficulty will be too hard for some and too easy for others. Games handle this with three tools, often combined: **fixed difficulty levels** the player chooses, **adaptive difficulty** that adjusts during play, and **assist options** that change specific barriers. Each has strengths and each can go wrong.

## Fixed difficulty levels

The simplest approach is a menu: Story, Normal, Hard. Each level is a **tuning override layer** (Lesson 3.1) that changes specific values: wisp speed, light drain, spark frequency. Good practice:

- Describe each level by what changes, not by a judgment ("Wisps are slower and drain less light" rather than "For beginners").
- Let players change difficulty during play without penalty. The Game Accessibility Guidelines list "Allow difficulty level to be altered during gameplay, either through settings or adaptive difficulty" among their recommendations.
- Avoid locking content or endings behind higher difficulty unless that is a core design goal you have considered carefully.

## Adaptive difficulty

**Adaptive** (or dynamic) difficulty adjusts parameters based on recent performance. A simple, robust design uses a **rolling window** of recent outcomes:

1. Record each attempt as success or failure (an arena cleared, a section survived).
2. Once enough samples exist, compute the success rate.
3. If the rate is above an **upper threshold**, raise difficulty one step; below a **lower threshold**, lower it one step.
4. Between the thresholds is a **dead band** where nothing changes, so difficulty does not flicker up and down.
5. **Clamp** the result to a minimum and maximum.

\`\`\`javascript
const dda = { window: 5, minSamples: 3, upper: 0.8, lower: 0.4, step: 1, min: 1, max: 5 };
function successRate(results) {
  const recent = results.slice(-dda.window);
  return recent.filter(Boolean).length / recent.length;
}
\`\`\`

The thresholds, window and step all belong in the tuning table. A small window reacts quickly but overreacts to luck; a large window is stable but slow.

:::example Worked example: calm tension that adapts
*Lantern Drift* measures success per arena attempt: did the player bank at least 30 light? Difficulty levels 1 to 5 scale wisp chase speed from 110 to 190 (always below the lantern's 220 maximum, which the invariants also check it can reach).

A tester's last five results are success, success, fail, success, success: a rate of 0.8. That meets the upper threshold, so the next arena runs at level 4. Two failures follow; the window is now fail, success, success, fail, fail, a rate of 0.4, which meets the lower threshold, so level drops back to 3. The tester never noticed the change, but described the session as "tense but fair". That matches the experience goal.

The team also shows the current level in the pause menu and offers a toggle, **Adaptive difficulty: on / off**, so players who want a fixed challenge can have one.
:::

## Ethics and transparency

Adaptive systems can feel manipulative when hidden. Some principles:

- **Tell players it exists** and let them turn it off.
- **Never adapt in competitive play** between players, where secret help for one side is unfair.
- **Adapt the challenge, not the rewards' honesty.** Lowering enemy speed is fine; secretly changing advertised odds is not.
- **Avoid punishing skill.** If doing well makes the game drastically harder with no reward, players learn to play badly on purpose.

## Assist options

Assist options target **specific barriers** rather than overall difficulty, and they often matter most to disabled players. Examples drawn from the kinds of recommendations in the [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/full-list/):

- **Game speed** (the guidelines include "Include an option to adjust the game speed"): run the whole simulation at 70 or 50 percent speed.
- **Longer input windows:** extend the buffer and coyote values for players with slower or less precise movement.
- **Hold to toggle:** replace "hold to charge" with "press once to start, press again to stop".
- **Damage or drain reduction:** reduce the penalty for mistakes while keeping the same layout to learn.
- **Skip or auto-complete** a section that is not central to the experience.

Present assists **neutrally**, without shaming labels, and do not disable achievements or progress for using them unless there is a strong reason you have explained.

## Common mistakes

- **No dead band.** Difficulty oscillates every attempt because the rate hovers near one threshold.
- **No clamps.** A long losing streak drives a parameter to zero or below, breaking the game.
- **Adapting on too few samples.** One unlucky death should not change the game.
- **Hidden adaptation with no opt-out.** Players who notice feel patronised or cheated.
- **Judgemental labels.** "Baby mode" tells some players they are not welcome.`,
          takeaways: [
            "Fixed levels, adaptive difficulty and assist options solve different problems and work well together.",
            "Adaptive difficulty needs a minimum sample size, thresholds with a dead band, a step size and clamps, all in the tuning table.",
            "Be transparent: let players see and switch off adaptation, and present assists without judgement.",
          ],
          keyTerms: [
            { term: "Adaptive difficulty", definition: "Automatically adjusting challenge based on recent player performance." },
            { term: "Dead band", definition: "A range between thresholds where no adjustment happens, preventing oscillation." },
            { term: "Assist option", definition: "A setting that removes or eases a specific barrier, such as game speed or input timing." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Adaptive difficulty with a dead band",
            prompt: `Write \`adjustDifficulty(level, results, t)\`. \`results\` is an array of booleans (true = success), oldest first. \`t\` has \`window\`, \`minSamples\`, \`upper\`, \`lower\`, \`step\`, \`min\` and \`max\`.

1. Use only the last \`t.window\` results.
2. If there are fewer than \`t.minSamples\` of them, return \`level\` unchanged.
3. Compute the success rate. If it is \`>= t.upper\`, add \`t.step\`; if it is \`<= t.lower\`, subtract \`t.step\`; otherwise leave it.
4. Clamp the result between \`t.min\` and \`t.max\`.

The starter raises difficulty after any success and never clamps.`,
            starter: `function adjustDifficulty(level, results, t) {
  const last = results[results.length - 1];
  return last ? level + t.step : level - t.step;
}`,
            solution: `function adjustDifficulty(level, results, t) {
  const recent = results.slice(-t.window);
  if (recent.length < t.minSamples) return level;
  const rate = recent.filter(Boolean).length / recent.length;
  let next = level;
  if (rate >= t.upper) next = level + t.step;
  else if (rate <= t.lower) next = level - t.step;
  return Math.min(t.max, Math.max(t.min, next));
}`,
            tests: [
              { name: "too few samples leaves level unchanged", check: "adjustDifficulty(3, [true, true], { window: 5, minSamples: 3, upper: 0.8, lower: 0.4, step: 1, min: 1, max: 5 }) === 3" },
              { name: "high success raises level", check: "adjustDifficulty(3, [true, true, false, true, true], { window: 5, minSamples: 3, upper: 0.8, lower: 0.4, step: 1, min: 1, max: 5 }) === 4" },
              { name: "the step size comes from the table", check: "adjustDifficulty(3, [true, true, true], { window: 5, minSamples: 3, upper: 0.8, lower: 0.4, step: 2, min: 1, max: 10 }) === 5 && adjustDifficulty(5, [false, false, false], { window: 5, minSamples: 3, upper: 0.8, lower: 0.4, step: 2, min: 1, max: 10 }) === 3" },
              { name: "low success lowers level", check: "adjustDifficulty(3, [false, true, true, false, false], { window: 5, minSamples: 3, upper: 0.8, lower: 0.4, step: 1, min: 1, max: 5 }) === 2" },
              { name: "dead band leaves level unchanged", check: "adjustDifficulty(3, [true, false, true, false, true], { window: 5, minSamples: 3, upper: 0.8, lower: 0.4, step: 1, min: 1, max: 5 }) === 3" },
              { name: "only the last window results count", check: "adjustDifficulty(3, [false, false, false, true, true, true], { window: 3, minSamples: 3, upper: 0.8, lower: 0.4, step: 1, min: 1, max: 5 }) === 4" },
              { name: "clamped at the maximum", check: "adjustDifficulty(5, [true, true, true], { window: 5, minSamples: 3, upper: 0.8, lower: 0.4, step: 1, min: 1, max: 5 }) === 5" },
              { name: "clamped at the minimum", check: "adjustDifficulty(1, [false, false, false], { window: 5, minSamples: 3, upper: 0.8, lower: 0.4, step: 1, min: 1, max: 5 }) === 1" },
            ],
            hints: [
              "results.slice(-t.window) gives the most recent entries.",
              "recent.filter(Boolean).length counts the successes.",
              "Clamp with Math.min(max, Math.max(min, value)).",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Adaptive difficulty changes level after almost every attempt, up then down. What is the most likely missing piece?",
              options: ["A clamp to a maximum", "A dead band between thresholds", "A longer telegraph before each wave", "A difficulty menu with fixed levels"],
              answer: 1,
              feedback: [
                "Clamps stop runaway values, not oscillation in the middle of the range.",
                "Correct: without a band where nothing changes, a rate near the threshold flips the level each time.",
                "Telegraphs affect fairness of individual threats, not the adjustment rule.",
                "A menu offers fixed levels but does not stop the adaptive rule from oscillating.",
              ],
              explain: "A dead band (a gap between upper and lower thresholds) gives the system stability when performance is in the target range.",
            },
            {
              type: "multi",
              prompt: "Which practices make adaptive difficulty more ethical? Select all that apply.",
              options: [
                "Showing that it exists and offering a way to turn it off",
                "Using it to help one side in online competitive matches",
                "Adjusting challenge parameters rather than advertised reward odds",
                "Hiding it so players believe all progress is their own",
              ],
              answers: [0, 2],
              feedback: [
                "Yes: transparency and choice respect the player.",
                "Secretly helping one side in competition is unfair to the other player.",
                "Yes: challenge can adapt, but stated odds must stay true.",
                "Hidden adaptation tends to feel manipulative when discovered.",
              ],
              explain: "Adaptive difficulty is a service to the player, so it should be visible, optional and honest.",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "javascript",
            prompt: "This drop picker sometimes returns a zero-weight entry. Click the faulty line.",
            code: `function pick(table, r) {
  const total = table.reduce((s, e) => s + e.weight, 0);
  let roll = r * total;
  for (const e of table) {
    roll -= e.weight;
    if (roll <= 0) return e.id;
  }
  return table[table.length - 1].id;
}`,
            answerLine: 6,
            fix: "    if (roll < 0) return e.id;",
            explain: "With r = 0 the roll starts at 0. Subtracting a zero weight leaves it at 0, and <= 0 returns that zero-weight entry. Using < 0 skips it.",
          },
          {
            type: "single",
            prompt: "Which invariant protects the \"calm tension\" pillar in Lantern Drift?",
            options: [
              "spark.value must be greater than zero",
              "wisp.chaseSpeed must stay lower than lantern.maxSpeed in every arena",
              "input.dashBuffer must be lower than input.dashCooldown",
              "spark.maxOnField must be an integer value",
            ],
            answer: 1,
            feedback: [
              "This prevents a broken economy but says nothing about tension.",
              "Correct: if wisps are faster than the player, escape becomes impossible and tension turns into panic.",
              "This stops an old press from firing a late dash, an input rule rather than a pacing rule.",
              "This is a type rule, not a design-intent rule.",
            ],
            explain: "Invariants encode design intent. Being able to outrun a chase is what keeps tension calm rather than hopeless.",
          },
          {
            type: "fill",
            prompt: "A cost formula of base * growth ** (level - 1) produces a(n) ____ progression curve.",
            accept: ["exponential", "geometric"],
            explain: "Each level costs a fixed multiple of the previous one, which is exponential (geometric) growth.",
          },
          {
            type: "scenario",
            scenario: "In an invented farming game, coins come from crops (about 40 per minute) and leave through seed purchases (about 10 per minute). Testers have thousands of unused coins by the second hour.",
            prompt: "Which change addresses the root cause?",
            options: [
              "Increase crop sale prices so that coins feel more rewarding to earn each day",
              "Add a meaningful sink such as upgrades or repairs that scale with progress",
              "Hide the coin counter so players stop noticing the surplus of unspent coins",
              "Reduce the number of seed types the shop sells",
            ],
            answer: 1,
            feedback: [
              "Higher prices add to the source and make the surplus worse.",
              "Correct: sources outpace sinks four to one, so a growing sink restores the value of coins.",
              "Hiding the counter hides the symptom, not the imbalance.",
              "Fewer seed types reduces spending, which makes the surplus grow faster.",
            ],
            explain: "Economies stay meaningful when sources and sinks roughly balance at each stage of play.",
          },
          {
            type: "multi",
            prompt: "Which are assist options that target a specific barrier? Select all that apply.",
            options: [
              "Slowing the whole game to 70 percent speed",
              "Converting hold-to-charge into a toggle",
              "Labelling the easiest mode \"for beginners only\"",
              "Extending input buffer and coyote windows",
              "Adding more enemies to every room",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: game speed helps players who need more reaction time.",
              "Yes: toggles remove the need for sustained holds.",
              "A label is not an assist, and judgemental labels discourage players.",
              "Yes: longer windows help players with less precise timing.",
              "More enemies raises the challenge; it removes no barrier.",
            ],
            explain: "Assists remove specific barriers and should be described neutrally.",
          },
          {
            type: "order",
            prompt: "Order the steps of the adaptive difficulty rule from the lesson.",
            items: [
              "Take the most recent results within the window",
              "Return the level unchanged if there are too few samples",
              "Compare the success rate with the upper and lower thresholds",
              "Clamp the new level between the minimum and maximum",
            ],
            explain: "Window first, then the sample-size guard, then the threshold comparison with its dead band, and finally the clamp.",
          },
        ],
      },
    },
    {
      id: "levels-ux-accessibility",
      title: "Levels, interfaces and accessibility",
      summary: "Level design that paces and teaches, HUDs and menus that stay out of the way, and accessibility built in from the start.",
      lessons: [
        {
          id: "level-design-principles",
          title: "Level design: pacing, teaching and gating",
          objectives: [
            "Plan a level's pacing as a sequence of intensity and rest",
            "Teach a mechanic through layout instead of text",
            "Check a level graph for keys locked behind their own doors",
          ],
          body: `A level is not just a space; it is a sequence of experiences in a particular order. Good level design controls what the player sees, learns and feels at each moment, mostly without words. Three tools do most of the work: **pacing**, **teaching through layout** and **gating**, all held together by **readability**.

## Pacing: intensity and rest

Plot a level as a rough graph of intensity over time. A level that stays at maximum intensity is exhausting; one that stays flat is dull. Most good levels alternate: a build-up, a peak, a rest, then a slightly higher build-up. Rest areas are not wasted space. They let players recover, notice the environment, and prepare for what is next. In *Lantern Drift*, rest is a quiet corner where sparks gather and no wisp patrols, just before a room with three wisps.

When you greybox a level, annotate each section with an intensity number from 1 to 5 and read the sequence aloud: "2, 3, 4, 1, 3, 5". If you see "4, 5, 5, 5, 5", you have found the section testers will call tiring.

## Teaching through layout

Players learn best by doing, and they skip text. A reliable pattern for introducing a mechanic in layout is:

1. **Introduce it safely.** The player meets the new idea where failure costs nothing. A single slow wisp drifts in a wide room with no other threats.
2. **Test it.** The idea appears where it matters a little: the wisp patrols near a spark the player wants.
3. **Combine it.** The idea mixes with something already learned: two wisps whose patrols cross, requiring timing.
4. **Twist it.** A variation that shows a new side of the idea: a wisp that flees from the lantern's pulse instead of chasing.

Each step should be readable before it is dangerous. If players fail a "test" room without understanding why, the "introduce" step was missing or unclear.

## Gating

**Gating** controls when players can progress. Gates can be:

- **Hard gates:** a locked door that needs a key, an ability, or a completed objective.
- **Soft gates:** a route that is possible but much easier once you have learned something, such as a narrow corridor that is far safer after you understand the wisp's flee behaviour.
- **Knowledge gates:** a puzzle that needs an understanding rather than an item.

The biggest risk with hard gates is the **softlock**: the player is in a state where they can never progress, for example a key placed behind the door it opens. You can catch these by modelling the level as a **graph**: rooms are nodes, connections are edges, and some edges require an item. Then search: start in the first room, collect every item you can reach, unlock what those items open, and repeat until nothing changes. If the goal is not reached, the level cannot be completed.

\`\`\`javascript
const level = {
  hall:   { item: null,       exits: [{ to: "garden" }, { to: "vault", requires: "silver-key" }] },
  garden: { item: "silver-key", exits: [{ to: "hall" }] },
  vault:  { item: null,       exits: [{ to: "hall", requires: "silver-key" }] },
};
\`\`\`

Passing this check is necessary, not sufficient. It assumes the player can walk back through every exit and that keys are never used up. With one-way drops or single-use keys, a player can still get stuck in a level that passes. For those levels, search over **states** (the current room plus the items held) and check that the goal can still be reached from every state the player can get into.

Checking this automatically on every level change is cheap. Keep levels as **data** (like this object, or a text grid) so tools can read them.

:::example Worked example: an arena as a text grid
*Lantern Drift* defines arenas as grids of characters so designers can edit them in a text editor and tests can read them:

\`\`\`text
####################
#L.....#......s....#
#......#...........#
#..s.......W.......#
#......#......#....#
#......#....s.#..W.#
####################
\`\`\`

\`#\` is a wall, \`L\` the lantern start, \`W\` a wisp spawn, \`s\` a spark spawn. The grid above is the third arena, with two wisps. The first arena keeps a single wisp far from the start (introduce). The second places sparks along a wisp's patrol line (test). The third adds a second wisp with a crossing patrol (combine). A test parses each grid and checks that every spark is reachable from the start through open cells, which is the grid version of the gating check.
:::

## Readability

Players must be able to read a space quickly: where they can go, what is dangerous, where the goal is. Use **landmarks** visible from a distance, **consistent visual language** (the same shape always means the same thing), clear **sightlines** to the next objective, and lighting or contrast to draw the eye. If testers frequently go the wrong way, the fix is usually readability, not a signpost.

## Common mistakes

- **Constant intensity.** Without rest, peaks stop feeling like peaks.
- **Testing before introducing.** The first time a player meets an idea should not be a punishment.
- **Keys behind their own doors.** Model gating as a graph and check reachability automatically.
- **Inconsistent visual language.** If a cracked wall is breakable in one room and decorative in another, players stop trusting what they see.
- **Fixing navigation with text.** Arrows and signs patch readability problems that layout should solve.`,
          takeaways: [
            "Pace levels as a rhythm of rising intensity and rest, and annotate greyboxes with intensity numbers.",
            "Teach mechanics through layout: introduce safely, test, combine, then twist.",
            "Model gating as a graph and check reachability automatically to catch keys locked behind their own doors.",
          ],
          keyTerms: [
            { term: "Gating", definition: "Controlling progress with keys, abilities or understanding." },
            { term: "Softlock", definition: "A state where the game keeps running but the player can never progress." },
            { term: "Greybox", definition: "A level built from plain shapes to test layout and pacing before art." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Check that a level can be completed",
            prompt: `Write \`canReach(level, start, goal)\`. \`level\` maps room ids to \`{ item, exits }\`, where \`item\` is a string or \`null\`, and each exit is \`{ to, requires }\` (\`requires\` may be missing). An exit can be used only if the player has already collected the required item. Collect the item in every room you can reach. Follow exits only as they are listed: every way back is its own exit, and a locked door needs its key from both sides. Keys are never used up.

Repeat the search until no new room or item is found, then return \`true\` if \`goal\` was reached. The starter ignores locks completely, so it passes levels that nobody can finish.`,
            starter: `function canReach(level, start, goal) {
  const seen = new Set([start]);
  const queue = [start];
  while (queue.length) {
    const room = queue.shift();
    for (const exit of level[room].exits) {
      if (!seen.has(exit.to)) {
        seen.add(exit.to);
        queue.push(exit.to);
      }
    }
  }
  return seen.has(goal);
}`,
            solution: `function canReach(level, start, goal) {
  const seen = new Set([start]);
  const items = new Set();
  let changed = true;
  while (changed) {
    changed = false;
    for (const room of [...seen]) {
      const data = level[room];
      if (data.item && !items.has(data.item)) {
        items.add(data.item);
        changed = true;
      }
      for (const exit of data.exits) {
        const open = !exit.requires || items.has(exit.requires);
        if (open && !seen.has(exit.to)) {
          seen.add(exit.to);
          changed = true;
        }
      }
    }
  }
  return seen.has(goal);
}`,
            tests: [
              { name: "reaches a vault when the key is in an open room", check: "canReach({ hall: { item: null, exits: [{ to: 'garden' }, { to: 'vault', requires: 'key' }] }, garden: { item: 'key', exits: [{ to: 'hall' }] }, vault: { item: null, exits: [{ to: 'hall', requires: 'key' }] } }, 'hall', 'vault') === true" },
              { name: "detects a key locked behind its own door", check: "canReach({ hall: { item: null, exits: [{ to: 'vault', requires: 'key' }] }, vault: { item: 'key', exits: [{ to: 'hall', requires: 'key' }] } }, 'hall', 'vault') === false" },
              { name: "the wrong key does not open a door", check: "canReach({ a: { item: 'red', exits: [{ to: 'b' }, { to: 'goal', requires: 'blue' }] }, b: { item: null, exits: [{ to: 'a' }] }, goal: { item: 'blue', exits: [{ to: 'a', requires: 'blue' }] } }, 'a', 'goal') === false" },
              { name: "handles keys that open the way to other keys", check: "canReach({ a: { item: 'red', exits: [{ to: 'b', requires: 'red' }] }, b: { item: 'blue', exits: [{ to: 'a', requires: 'red' }, { to: 'c', requires: 'blue' }] }, c: { item: null, exits: [{ to: 'b', requires: 'blue' }] } }, 'a', 'c') === true" },
              { name: "a key found later still opens an earlier door", check: "canReach({ a: { item: null, exits: [{ to: 'goal', requires: 'k' }, { to: 'b' }] }, b: { item: null, exits: [{ to: 'a' }, { to: 'c' }] }, c: { item: 'k', exits: [{ to: 'b' }] }, goal: { item: null, exits: [{ to: 'a', requires: 'k' }] } }, 'a', 'goal') === true" },
              { name: "an unconnected room is unreachable", check: "canReach({ a: { item: null, exits: [] }, z: { item: null, exits: [] } }, 'a', 'z') === false" },
            ],
            hints: [
              "Keep two sets: rooms reached and items collected.",
              "Loop until a full pass adds nothing new, because a new item can open a door in a room you visited earlier.",
              "An exit is open if it has no requires value or you already hold that item.",
            ],
          },
          check: [
            {
              type: "order",
              prompt: "Order the four steps this lesson gives for teaching a new mechanic through layout, starting with the first meeting.",
              items: ["Introduce it where failure costs nothing", "Test it where it matters a little", "Combine it with something already learned", "Twist it to show a new side"],
              explain: "Players first meet the idea safely, then use it, then mix it with known ideas, then see a variation.",
            },
            {
              type: "scenario",
              scenario: "Testers keep walking past the exit of a level into a dead end, then turning back confused.",
              prompt: "What is the best first fix?",
              options: [
                "Add a large, brightly lit arrow sign that points the way to the exit door",
                "Improve the exit's readability in the space",
                "Remove the dead end entirely from the level layout",
                "Add a tutorial popup that explains where the exit of the level is",
              ],
              answer: 1,
              feedback: [
                "Signs patch the symptom; the layout still pulls players the wrong way.",
                "Correct: layout and lighting should draw the eye to where players need to go.",
                "Removing space can help, but first check why the exit is not being read.",
                "Text interrupts play and players often skip it.",
              ],
              explain: "Navigation problems are usually readability problems. Fix them in the space before adding signs or text.",
            },
          ],
        },
        {
          id: "hud-and-menu-ux",
          title: "HUD and menu UX",
          objectives: [
            "Decide what information belongs on the HUD and where",
            "Design pause and settings menus that are safe and quick to use",
            "Implement predictable focus navigation for keyboard and controller",
          ],
          body: `The HUD (heads-up display) and menus are where players read the game's state and change how it behaves. They compete with the action for attention, so every element must justify its place. A good HUD is glanceable; a good menu is fast, predictable and impossible to get lost in.

## What goes on the HUD

Start with the question: **what does the player need to know, and how often?**

- **Constantly needed, changes often:** show it, near where the eyes already are. In *Lantern Drift*, remaining light is drawn as the lantern's glow radius around the player, so it is read without looking away.
- **Occasionally needed:** show it when it changes, then fade it. A score counter can pop briefly when a spark is banked.
- **Rarely needed:** put it in the pause menu. Total sparks collected this session does not need to be on screen.

Information that exists inside the game world (a glow radius, a fuel gauge on a vehicle) is called **diegetic** UI. A health bar floating above a character sits in the scene, but the characters cannot see it; that is **spatial** UI. Information drawn as an overlay (a score in the corner) is **non-diegetic**. In-world UI keeps eyes on the action but can be hard to read; overlays are precise but pull attention away. Many games combine both: the lantern's glow shows light at a glance, and a small numeric value in a corner gives precision for those who want it.

## Placement and hierarchy

Players look mostly at the centre of the screen and at their character. Put critical, fast-changing information close to that area; put secondary information at the edges. Keep a **visual hierarchy**: the most important element is the largest or most contrasting. Leave safe margins from the screen edge, since televisions and some displays crop or curve the edges.

Make HUD text scalable. Text that is comfortable on a large monitor may be unreadable on a small laptop or a television across the room.

## Menus: predictable and safe

Menus should be **shallow** (few levels deep), **consistent** (the same key always confirms and the same key always goes back) and **safe**:

- The pause menu opens instantly and actually pauses the simulation.
- **Back** always works and always goes up one level, never quits the game.
- Destructive actions (quit without saving, reset progress, clear telemetry) ask for confirmation, with the safe choice focused by default.
- Settings take effect immediately where possible, so players can see the result, and are saved automatically.

## Focus navigation

Keyboard and controller players move a **focus** highlight between menu items. Focus must be visible, must move predictably, and must never land on an item that cannot be used. A common pattern is:

- Up and down move to the previous or next item.
- Movement **wraps**: down from the last item goes to the first.
- **Disabled** items (for example "Continue" when there is no save) are skipped.

\`\`\`javascript
const pauseMenu = [
  { label: "Resume", enabled: true },
  { label: "Settings", enabled: true },
  { label: "Restart arena", enabled: true },
  { label: "Quit to title", enabled: true },
];
\`\`\`

:::example Worked example: the Lantern Drift settings menu
The settings menu has nine rows: Sound (toggle), Volume (slider), Captions (toggle), Screen shake (slider), Reduce flashing (toggle), Reduced motion (toggle), High contrast (toggle), Game speed (50 to 100 percent), and Controls (opens remapping). Left and right change the focused value; up and down move focus; Escape goes back.

Two problems appeared in testing. First, a tester using only the keyboard could not tell which row was focused, because focus was shown only by a slightly lighter colour. The fix was a thick outline plus a small marker to the left of the row, which works in high-contrast mode too. Second, when a tester turned off sound, the "Volume" row stayed in the list but did nothing; it was confusing. It is now shown as disabled and the focus skips it, with a short note explaining why.
:::

## Common mistakes

- **Everything on screen.** A HUD with every stat visible makes the important ones hard to find.
- **Back that quits.** One key press should never discard progress.
- **Invisible focus.** A colour change alone is easy to miss and fails in high-contrast or colour-filter modes.
- **Focus on disabled items.** Players press confirm and nothing happens.
- **Settings that only apply after a restart,** when they could apply immediately.`,
          takeaways: [
            "Show information on the HUD in proportion to how often players need it, near where they already look.",
            "Menus should be shallow and consistent, with a Back that never destroys progress and confirmations for destructive actions.",
            "Focus navigation must be visible, wrap predictably and skip disabled items.",
          ],
          keyTerms: [
            { term: "HUD", definition: "Heads-up display: on-screen information shown during play." },
            { term: "Diegetic UI", definition: "Interface information that exists inside the game world, such as a glow radius." },
            { term: "Focus", definition: "The currently selected interface element that keyboard or controller input acts on." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Menu focus that wraps and skips disabled items",
            prompt: `Write \`moveFocus(items, index, direction)\`. \`items\` is an array of \`{ label, enabled }\`, \`index\` is the currently focused item and \`direction\` is \`1\` (down) or \`-1\` (up).

Move one step at a time in that direction, wrapping around the ends, until you reach an enabled item, and return its index. If no **other** item is enabled, return \`index\` unchanged. The starter moves one step without wrapping or skipping.`,
            starter: `function moveFocus(items, index, direction) {
  return index + direction;
}`,
            solution: `function moveFocus(items, index, direction) {
  const n = items.length;
  for (let step = 1; step < n; step++) {
    const i = (((index + direction * step) % n) + n) % n;
    if (items[i].enabled) return i;
  }
  return index;
}`,
            tests: [
              { name: "moves down to the next item", check: "moveFocus([{ enabled: true }, { enabled: true }, { enabled: true }], 0, 1) === 1" },
              { name: "wraps from last to first", check: "moveFocus([{ enabled: true }, { enabled: true }, { enabled: true }], 2, 1) === 0" },
              { name: "wraps from first to last going up", check: "moveFocus([{ enabled: true }, { enabled: true }, { enabled: true }], 0, -1) === 2" },
              { name: "skips a disabled item", check: "moveFocus([{ enabled: true }, { enabled: false }, { enabled: true }], 0, 1) === 2" },
              { name: "skips disabled items while wrapping up", check: "moveFocus([{ enabled: false }, { enabled: true }, { enabled: false }, { enabled: true }], 1, -1) === 3" },
              { name: "stays put when nothing else is enabled", check: "moveFocus([{ enabled: false }, { enabled: true }, { enabled: false }], 1, 1) === 1" },
            ],
            hints: [
              "Try step = 1, 2, ... up to items.length - 1.",
              "((x % n) + n) % n wraps negative numbers correctly in JavaScript.",
              "Return the first index whose item is enabled.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which is the clearest case for diegetic (in-world) UI?",
              options: [
                "A settings list with seven toggles and sliders",
                "Remaining light shown as the size of the lantern's glow radius",
                "The total number of sparks collected this week",
                "A full reference list of every control binding in the game",
              ],
              answer: 1,
              feedback: [
                "Settings need precise, readable controls, which overlays do better.",
                "Correct: it changes often, matters during action and can be read without looking away from the character.",
                "Rarely needed information belongs in a menu.",
                "Bindings are reference information, best in a menu screen.",
              ],
              explain: "In-world UI works best for frequently needed state that players read while watching the action.",
            },
            {
              type: "multi",
              prompt: "Which menu behaviours are safe and predictable? Select all that apply.",
              options: [
                "Back always moves up one level",
                "Quit without saving asks for confirmation with Cancel focused",
                "Pressing Back on the title screen deletes the save file",
                "Settings apply immediately and save automatically",
                "Quit sits next to Resume with no confirmation",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: players can always retreat without surprises.",
                "Yes: destructive actions need a safe default.",
                "Back must never perform a destructive action.",
                "Yes: players see the effect immediately and do not lose changes.",
                "Quitting is destructive, so it needs a confirmation with the safe choice focused.",
              ],
              explain: "Menus should let players explore without fear: consistent Back, confirmed destructive actions and immediate, saved settings.",
            },
          ],
        },
        {
          id: "accessibility-in-games",
          title: "Accessibility principles for games",
          objectives: [
            "Use the Game Accessibility Guidelines to plan features across motor, cognitive, vision, hearing and speech needs",
            "Implement remapping, readable text, captions and colour-independent cues",
            "Check effects against a flash-safety threshold",
          ],
          body: `Accessibility in games means removing barriers that stop people from playing, whether those barriers are physical, sensory or cognitive. Many players benefit: someone with a permanent disability, someone with a broken wrist, someone playing on a small screen in bright sunlight, someone who simply prefers subtitles. Accessibility is cheapest when planned from the start; retrofitting remapping or captions into a finished game is much harder.

## The Game Accessibility Guidelines

The [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/full-list/) are a free, public reference written for game developers. They group recommendations into **motor, cognitive, vision, hearing, speech and general** categories, and into **basic, intermediate and advanced** tiers by how much effort they take. The basic tier is a good minimum target for any project. Use the list as a planning checklist early, not as an audit at the end.

The sections below cover the principles this course expects every project to address. They summarise the ideas in plain terms; read the guidelines themselves for the full list and examples.

## Remapping controls

Players should be able to change which key or button performs each action. Remapping helps players with limited mobility, players using alternative controllers, left-handed players and players with non-standard keyboard layouts. The guidelines list remapping among their basic motor recommendations.

Design the input system around **actions** ("dash", "pulse", "pause") rather than keys. Each action maps to one or more physical inputs, stored as data so a settings screen can change it. In the browser, use \`KeyboardEvent.code\`, which identifies the physical key position, for bindings, and show the player a readable label. When a player assigns a key that is already used, **detect the conflict** and either swap the bindings or ask; never silently leave two actions on one key.

\`\`\`javascript
const bindings = {
  moveUp: ["KeyW", "ArrowUp"],
  dash: ["Space"],
  pulse: ["KeyE"],
  pause: ["Escape", "KeyP"],
};
\`\`\`

## Readable text and UI

- Offer a text size option, and make sure the default is readable at your expected viewing distance.
- Ensure strong contrast between text and background; offer a high-contrast mode for HUD and key gameplay elements.
- Keep important text on screen long enough to read, or let players advance it themselves.

## Colour-independent cues

Never convey essential information through colour alone. Pair colour with shape, pattern, icon, position or sound. In *Lantern Drift*, bright sparks are larger and have a star outline, not just a different hue, and charging wisps grow spikes as well as warming in colour. A quick check: view a screenshot in greyscale. If you cannot tell the important things apart, neither can some players.

## Captions and subtitles

Provide subtitles for important speech and captions for important sounds ("[wisp hisses, left]"). Show who is speaking, keep lines short, and give captions a background box so they are readable over any scene. Sound cues that carry gameplay information, such as an off-screen threat, need a visual equivalent.

## Motion and flashing

Flashing content can trigger seizures in people with photosensitive epilepsy, and strong motion can cause nausea or disorientation for others. The W3C web guideline [Three Flashes or Below Threshold](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) says content should not flash more than three times in any one-second period unless the flashes are below its defined general flash and red flash thresholds. Games are not web pages, but this is a sensible, well-documented baseline to check your effects against. The Game Accessibility Guidelines also recommend avoiding flickering images and repetitive patterns.

Provide options to reduce or remove screen shake, camera bob, flashes and full-screen effects, and read the browser's \`prefers-reduced-motion\` media query as a sensible default.

:::example Worked example: a flash audit
*Lantern Drift* logs the timestamps of every full-screen flash during an automated play session. One arena produced flashes at 2.00, 2.20, 2.35, 2.50 and 2.90 seconds when five sparks were banked in a rapid chain. That is five flashes inside one second, so it fails the baseline. The team caps full-screen flashes with a cooldown of 0.4 seconds (at most three in any second) and replaces chained flashes with a soft ring around the lantern. With **Reduce flashing** on, there are no full-screen flashes at all.
:::

## Difficulty and timing

Accessibility also covers challenge: game speed options, longer input windows, toggles instead of holds and the ability to change difficulty at any time (Module 3). Players with motor or cognitive disabilities often need these more than visual options.

## Test with players

Guidelines catch many issues, but only players reveal how your game actually works for them. Include disabled players in playtests where you can, ask about barriers directly, and treat their reports as design feedback, not special requests.

## Common mistakes

- **Binding to characters instead of actions.** Hard-coded keys make remapping a rewrite.
- **Silent binding conflicts.** Two actions on one key break both.
- **Colour-only meaning.** Red and green alone are unreadable for many players.
- **Captions for speech but not sounds.** Off-screen threats become invisible to deaf and hard-of-hearing players.
- **Accessibility as a final audit.** Late fixes cost more and are often skipped.`,
          takeaways: [
            "Use the Game Accessibility Guidelines' basic tier as a minimum plan from the start of a project.",
            "Bind actions, not keys; store bindings as data and detect conflicts when remapping.",
            "Pair colour with shape or sound, caption important sounds, and keep flashes within a documented safety threshold.",
          ],
          keyTerms: [
            { term: "Remapping", definition: "Letting players choose which physical input performs each action." },
            { term: "Photosensitive epilepsy", definition: "A condition in which flashing or patterned light can trigger seizures." },
            { term: "Caption", definition: "On-screen text describing speech and important sounds, including who or what made them." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Flash audit and binding conflicts",
            prompt: `Implement two accessibility checks.

- \`exceedsFlashLimit(times, maxPerSecond)\`: \`times\` is a sorted array of flash timestamps in seconds. Return \`true\` if any window of length less than one second (\`times[j] - times[i] < 1\`) contains **more than** \`maxPerSecond\` flashes.
- \`findConflicts(bindings)\`: \`bindings\` maps action names to arrays of key codes. Return a **sorted** array of key codes that are bound to more than one action (each code listed once).

The starter checks only the total number of flashes and never finds conflicts.`,
            starter: `function exceedsFlashLimit(times, maxPerSecond) {
  return times.length > 100;
}

function findConflicts(bindings) {
  return [];
}`,
            solution: `function exceedsFlashLimit(times, maxPerSecond) {
  let i = 0;
  for (let j = 0; j < times.length; j++) {
    while (times[j] - times[i] >= 1) i++;
    if (j - i + 1 > maxPerSecond) return true;
  }
  return false;
}

function findConflicts(bindings) {
  const owners = {};
  for (const action of Object.keys(bindings)) {
    for (const code of bindings[action]) {
      if (!owners[code]) owners[code] = new Set();
      owners[code].add(action);
    }
  }
  return Object.keys(owners).filter((code) => owners[code].size > 1).sort();
}`,
            tests: [
              { name: "five flashes inside one second fail", check: "exceedsFlashLimit([2.0, 2.2, 2.35, 2.5, 2.9], 3) === true" },
              { name: "three flashes per second pass", check: "exceedsFlashLimit([0, 0.4, 0.8, 1.2, 1.6, 2.0], 3) === false" },
              { name: "four spread just over one second pass", check: "exceedsFlashLimit([0, 0.34, 0.67, 1.0], 3) === false" },
              { name: "a burst across a second boundary fails", check: "exceedsFlashLimit([2.6, 2.8, 3.1, 3.3], 3) === true" },
              { name: "empty log passes", check: "exceedsFlashLimit([], 3) === false" },
              { name: "finds a key bound to two actions", check: "JSON.stringify(findConflicts({ dash: ['Space'], pulse: ['KeyE', 'Space'], pause: ['Escape'] })) === JSON.stringify(['Space'])" },
              { name: "no conflicts gives an empty array", check: "findConflicts({ dash: ['Space'], pulse: ['KeyE'] }).length === 0" },
              { name: "a key listed twice for one action is not a conflict", check: "findConflicts({ dash: ['Space', 'Space'] }).length === 0" },
              { name: "conflicts are sorted and listed once", check: "JSON.stringify(findConflicts({ a: ['KeyQ', 'KeyE'], b: ['KeyE', 'KeyQ'], c: ['KeyE'] })) === JSON.stringify(['KeyE', 'KeyQ'])" },
            ],
            hints: [
              "Use two indexes: j walks forward, and i moves forward while the window is a second or longer.",
              "The window contains j - i + 1 flashes.",
              "For conflicts, build a map from key code to the set of actions using it.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which binding approach makes remapping straightforward?",
              options: [
                "Checking for specific keys inside each gameplay script",
                "Mapping named actions to lists of key codes stored as data",
                "Using the character a key types, read from KeyboardEvent.key",
                "Hard-coding two alternative layouts and letting players pick one",
              ],
              answer: 1,
              feedback: [
                "Keys scattered across scripts must each be found and changed.",
                "Correct: gameplay asks about actions, and a settings screen can change the data.",
                "The typed character changes with keyboard layout and modifiers; KeyboardEvent.code is better for bindings.",
                "Two fixed layouts help some players but are not full remapping.",
              ],
              explain: "Separating actions from physical inputs, with bindings as data, is what makes remapping and conflict checking possible.",
            },
            {
              type: "fill",
              prompt: "The W3C baseline says content should not flash more than ____ times in any one-second period (unless below the general flash and red flash thresholds).",
              accept: ["three", "3"],
              explain: "Success Criterion 2.3.1 sets the limit at three flashes in any one second, unless the flashes are below the general and red flash thresholds.",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario: "A level's intensity notes read: 2, 4, 5, 5, 5, 5, 5. Testers say the second half is exhausting and the final room does not feel special.",
            prompt: "What change best addresses this?",
            options: [
              "Make the final room even harder so that it clearly stands out from the others",
              "Insert a rest section before the final room and lower one middle peak",
              "Shorten the whole level by removing the first two sections",
              "Add more enemies to the early rooms so the rise is steadier",
            ],
            answer: 1,
            feedback: [
              "Raising the peak further adds to fatigue; contrast is what is missing.",
              "Correct: rest creates contrast, so the final peak reads as a peak.",
              "The calm opening is not the problem; the flat high plateau is.",
              "This raises intensity further and leaves no rest at all.",
            ],
            explain: "Peaks feel like peaks only in contrast with rest. A plateau of maximum intensity flattens the experience.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "This level checker reports levels as completable even when the key is behind its own door. Click the faulty line.",
            code: `function canReach(level, start, goal) {
  const seen = new Set([start]);
  const items = new Set();
  let changed = true;
  while (changed) {
    changed = false;
    for (const room of [...seen]) {
      const data = level[room];
      if (data.item && !items.has(data.item)) { items.add(data.item); changed = true; }
      for (const exit of data.exits) {
        const open = !exit.requires || !items.has(exit.requires);
        if (open && !seen.has(exit.to)) { seen.add(exit.to); changed = true; }
      }
    }
  }
  return seen.has(goal);
}`,
            answerLine: 11,
            fix: "        const open = !exit.requires || items.has(exit.requires);",
            explain: "The extra ! inverts the lock check, so a door opens exactly when the player does not have its key.",
          },
          {
            type: "multi",
            prompt: "Which design choices avoid conveying essential information by colour alone? Select all that apply.",
            options: [
              "Bright sparks are larger and star-shaped",
              "Safe zones are a slightly greener shade of floor",
              "Charging wisps grow spikes and play a rising tone",
              "Disabled menu items are dimmed and marked \"unavailable\"",
              "Rare sparks glow purple instead of yellow",
            ],
            answers: [0, 2, 3],
            feedback: [
              "Yes: size and shape carry the meaning.",
              "A colour shade alone fails for many players.",
              "Yes: shape and sound accompany the colour.",
              "Yes: text accompanies the visual change.",
              "A hue change alone fails for many players; give rare sparks a different shape or size too.",
            ],
            explain: "Pair colour with shape, sound, text or position so meaning survives colour-vision differences and filters.",
          },
          {
            type: "single",
            prompt: "On the HUD, where should constantly needed, fast-changing information usually go?",
            options: [
              "In a pause menu tab dedicated to statistics",
              "Near the player character or screen centre",
              "In the far corners, inside the safe margin",
              "In a scrolling log at the bottom of the screen",
            ],
            answer: 1,
            feedback: [
              "A menu hides it during play.",
              "Correct: that is where players are already looking during action.",
              "Corners suit secondary information that is checked occasionally.",
              "Logs are slow to read and easy to miss during play.",
            ],
            explain: "Place critical state where attention already is; push secondary information to the edges or into menus.",
          },
          {
            type: "fill",
            prompt: "A state in which the game keeps running but the player can never progress is called a ____.",
            accept: ["softlock", "soft lock", "soft-lock"],
            explain: "A softlock differs from a crash: nothing breaks visibly, but progress is impossible, often because of gating mistakes.",
          },
          {
            type: "short",
            prompt: "Describe how you would let players remap controls in a small game, including what happens when they choose a key that is already in use.",
            modelAnswer: "Gameplay code asks about named actions such as dash and pause, not keys. A bindings object maps each action to a list of KeyboardEvent.code values and is saved locally. The remapping screen listens for the next key press and assigns it to the chosen action. If the code is already bound to another action, the screen shows the conflict and either swaps the two bindings or asks the player to confirm, so no key silently controls two actions.",
            keyPoints: [
              "Gameplay reads actions, not specific keys",
              "Bindings are stored as data and saved",
              "Conflicts are detected and resolved by swapping or asking",
              "Uses physical key codes and shows a readable label",
            ],
          },
        ],
      },
    },
    {
      id: "gameplay-architecture",
      title: "Gameplay architecture",
      summary: "Fixed timesteps and determinism, state machines for behaviour and screens, and events, components and data that keep systems decoupled.",
      lessons: [
        {
          id: "fixed-timestep-and-determinism",
          title: "Fixed timesteps, accumulators and determinism",
          objectives: [
            "Explain why a variable timestep makes gameplay inconsistent",
            "Implement a fixed-step accumulator with a spiral-of-death clamp",
            "Use interpolation to draw smoothly between fixed steps",
          ],
          body: `Every game loop advances time. The question is how. The browser calls your frame callback (through \`requestAnimationFrame\`) at roughly the display's refresh rate, but the gap between calls varies: a 60 Hz screen gives about 16.7 ms, a 144 Hz screen about 6.9 ms, and a busy frame might take 40 ms. If gameplay depends on that gap, the game plays differently on different machines and even from moment to moment.

## The problem with a variable timestep

The simplest loop multiplies everything by the frame's elapsed time, \`dt\`:

\`\`\`javascript
function frame(now) {
  const dt = (now - last) / 1000;
  last = now;
  update(dt);
  render();
  requestAnimationFrame(frame);
}
\`\`\`

This keeps average speeds roughly right, but it has three problems:

1. **Integration error depends on dt.** Acceleration, drag and jumps calculated with large steps give slightly different results from small steps. A jump may reach a different height at 30 frames per second than at 144.
2. **Collisions depend on dt.** A fast object can move past a thin wall in one large step ("tunnelling").
3. **Results are not reproducible.** Two runs with the same inputs produce different outcomes because the frame timings differ, so bugs cannot be replayed and tests cannot rely on exact results.

## The fixed-step accumulator

The fix is to run the simulation in **equal steps** (for example 1/60 of a second) regardless of frame rate. A running total called the **accumulator** holds real time that has not yet been simulated:

\`\`\`javascript
const STEP = 1 / 60;
const MAX_FRAME = 0.25;
let accumulator = 0;

function frame(now) {
  let frameTime = (now - last) / 1000;
  last = now;
  if (frameTime > MAX_FRAME) frameTime = MAX_FRAME;
  accumulator += frameTime;
  while (accumulator >= STEP) {
    update(STEP);
    accumulator -= STEP;
  }
  const alpha = accumulator / STEP;
  render(alpha);
  requestAnimationFrame(frame);
}
\`\`\`

On a fast display, some frames run zero simulation steps and just redraw; on a slow one, a frame may run two or three steps. Either way, \`update\` always receives exactly the same \`dt\`, so physics and timing behave identically everywhere.

## The spiral of death

If one step takes longer to compute than the real time it represents, the accumulator grows faster than the loop can drain it. Each frame then tries to run more steps, which takes even longer: the **spiral of death**. The clamp on \`frameTime\` (here a quarter of a second) breaks the spiral. The game slows down instead of freezing. The same clamp stops a huge catch-up burst when the browser tab returns from the background, where \`requestAnimationFrame\` is usually paused.

## Interpolation

With fixed steps, the simulation state only changes at step boundaries, so drawing it directly can look slightly jerky when the frame rate and step rate do not line up. The leftover fraction \`alpha = accumulator / STEP\` says how far between the previous and current state the frame falls. Keep the previous position of each object and draw at:

\`\`\`javascript
const drawX = prev.x + (curr.x - prev.x) * alpha;
\`\`\`

This changes only what is drawn. The simulation stays exact.

## Hit-stop with a fixed step

Hit-stop (Module 2) still works here. Scale the **frame time** before it goes into the accumulator, or count frozen steps inside the simulation. Never scale \`STEP\` itself, or you are back to a variable timestep.

## Determinism

A **deterministic** simulation always produces the same result from the same starting state and the same sequence of inputs. A fixed timestep is the foundation, but you also need:

- **Inputs sampled per step**, not per frame, and recorded with their step number.
- **Seeded randomness** instead of \`Math.random()\` (Module 6).
- **A stable update order**, for example iterating entities in creation order rather than in an order that depends on hash maps or timing.
- **No wall-clock time** inside gameplay logic; use the step count.

Floating-point arithmetic is deterministic on the same machine and build for the same operations in the same order. Across different machines or browsers, results can occasionally differ in rare edge cases involving some maths functions, so networked lockstep games need extra care. For replays and tests on one machine, a fixed step with seeded randomness is usually enough.

:::example Worked example: the same run on two displays
*Lantern Drift* uses a 1/60 s step. On a 60 Hz display, each frame usually runs one step. On a 144 Hz display, most frames run zero steps and every second or third frame runs one. On a slow laptop at 30 frames per second, each frame runs two steps. In all three cases, after 10 seconds of real time the simulation has advanced about 600 steps (rounding can leave the last step waiting in the accumulator), and the state after step 600 is the same everywhere for the same recorded input. The team's automated test relies on exactly this: it feeds 600 steps of recorded input and checks the final state, without any display at all.
:::

## Common mistakes

- **Passing the frame's dt to physics.** Behaviour then depends on frame rate.
- **No clamp on frame time.** A stall or tab switch causes a spiral or a huge jump.
- **Interpolating the simulation.** Interpolation is for drawing only; never write interpolated values back.
- **Using \`Date.now()\` or \`performance.now()\` in gameplay rules.** Use the step counter so runs are reproducible.
- **Sampling input per frame.** On a fast display, a press can be seen several times or missed between steps; buffer it and consume it per step.`,
          takeaways: [
            "A variable timestep makes physics, collisions and outcomes depend on frame rate.",
            "An accumulator runs the simulation in equal steps; clamp the frame time to avoid the spiral of death.",
            "Interpolate only for drawing, and combine fixed steps with seeded randomness and per-step input for determinism.",
          ],
          keyTerms: [
            { term: "Accumulator", definition: "A running total of real time not yet simulated, drained in fixed steps." },
            { term: "Spiral of death", definition: "A runaway where each frame needs more steps than it can compute, making the next frame even slower." },
            { term: "Interpolation alpha", definition: "The fraction of a step left in the accumulator, used to blend previous and current state for drawing." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A fixed-step accumulator",
            prompt: `Write \`createStepper(step, maxFrame)\`. It returns an \`advance(frameTime, update)\` function that:

1. Clamps \`frameTime\` to at most \`maxFrame\`.
2. Adds it to an accumulator kept between calls.
3. While the accumulator is at least \`step\`, calls \`update(step)\` and subtracts \`step\`.
4. Returns \`{ steps, alpha }\`, where \`steps\` is how many updates ran this call and \`alpha\` is \`accumulator / step\`.

The starter runs exactly one update per frame with the frame's own time, which is a variable timestep.`,
            starter: `function createStepper(step, maxFrame) {
  return function advance(frameTime, update) {
    update(frameTime);
    return { steps: 1, alpha: 0 };
  };
}`,
            solution: `function createStepper(step, maxFrame) {
  let accumulator = 0;
  return function advance(frameTime, update) {
    accumulator += Math.min(frameTime, maxFrame);
    let steps = 0;
    while (accumulator >= step) {
      update(step);
      accumulator -= step;
      steps++;
    }
    return { steps: steps, alpha: accumulator / step };
  };
}`,
            tests: [
              { name: "update always receives the fixed step", check: "(() => { const adv = createStepper(0.125, 1); const seen = []; adv(0.3, (dt) => seen.push(dt)); return seen.length === 2 && seen.every((d) => d === 0.125); })()" },
              { name: "alpha is the leftover fraction", check: "(() => { const adv = createStepper(0.125, 1); const r = adv(0.3, () => {}); return Math.abs(r.alpha - 0.4) < 1e-9; })()" },
              { name: "a short frame runs zero steps", check: "(() => { const adv = createStepper(0.125, 1); return adv(0.1, () => {}).steps === 0; })()" },
              { name: "leftover time carries into the next frame", check: "(() => { const adv = createStepper(0.125, 1); adv(0.1, () => {}); return adv(0.1, () => {}).steps === 1; })()" },
              { name: "long frames are clamped", check: "(() => { const adv = createStepper(0.125, 0.25); return adv(5, () => {}).steps === 2; })()" },
              { name: "the clamp applies to the frame time, not the accumulator", check: "(() => { const adv = createStepper(0.125, 0.25); adv(0.1, () => {}); const r = adv(5, () => {}); return r.steps === 2 && Math.abs(r.alpha - 0.8) < 1e-9; })()" },
              { name: "same total time gives the same steps at any frame rate", check: "(() => { let a = 0, b = 0; const fast = createStepper(0.125, 1); const slow = createStepper(0.125, 1); for (let i = 0; i < 16; i++) fast(0.0625, () => a++); for (let i = 0; i < 4; i++) slow(0.25, () => b++); return a === 8 && b === 8; })()" },
            ],
            hints: [
              "Declare let accumulator = 0 inside createStepper, outside advance, so it survives between calls.",
              "Math.min(frameTime, maxFrame) is the clamp.",
              "Count steps inside the while loop.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A jump reaches a different height at 30 fps than at 144 fps. What is the most likely cause?",
              options: [
                "The physics update is called with the frame's variable dt",
                "The render function draws with interpolation enabled between steps",
                "The input buffer window is too short at 30 fps",
                "The jump sound plays at a different moment",
              ],
              answer: 0,
              feedback: [
                "Correct: integration results depend on step size, so a variable dt gives different arcs.",
                "Interpolation affects only drawing, not the simulated height.",
                "Buffering affects whether a jump starts, not its height.",
                "Sound timing does not change physics.",
              ],
              explain: "Feeding a variable dt into physics makes the result depend on frame rate. A fixed step makes every machine compute the same arc.",
            },
            {
              type: "fill",
              prompt: "Capping the frame time before adding it to the accumulator prevents the spiral of ____.",
              accept: ["death"],
              explain: "Without a cap, slow frames demand more steps, which makes frames slower still.",
            },
          ],
        },
        {
          id: "state-machines",
          title: "Finite state machines and pushdown states",
          objectives: [
            "Model behaviour as a finite state machine with a transition table",
            "Use enter and exit actions to keep state changes clean",
            "Choose hierarchical or pushdown states for menus and nested behaviour",
          ],
          body: `Gameplay code is full of modes. An enemy wanders, chases or flees. The player is idle, dashing or stunned. The game is on the title screen, playing, paused or showing results. Without structure, modes turn into a tangle of booleans (\`isChasing\`, \`isFleeing\`, \`isStunned\`) where impossible combinations appear: a wisp that is chasing and fleeing at once. A **finite state machine** (FSM) removes that whole class of bugs by allowing exactly one state at a time and only the transitions you list.

## States, events and transitions

An FSM has:

- A fixed set of **states**.
- **Events** (or conditions) that can cause a change.
- A **transition table** saying, for each state, which event leads to which next state.
- Optional **enter** and **exit** actions that run when a state begins or ends.

For a *Lantern Drift* wisp:

\`\`\`javascript
const wispTable = {
  wander: { seeLantern: "chase", pulsed: "flee" },
  chase:  { loseLantern: "wander", pulsed: "flee" },
  flee:   { calmed: "wander" },
};
\`\`\`

Reading the table tells you the whole behaviour at a glance. It also tells you what cannot happen: a fleeing wisp ignores \`seeLantern\`, because that event is not listed under \`flee\`. In tangled boolean code, that rule would be an \`if\` hidden somewhere.

## Enter and exit actions

Things that should happen once per state change belong in enter and exit actions, not in the per-step update:

- Entering \`flee\`: set a timer for 1.5 seconds and change the sprite to the dimmed version.
- Exiting \`chase\`: stop the chase sound.
- Entering \`chase\`: play the telegraph (Module 2) before speeding up.

Each step, the update for the current state does only that state's work: move randomly, steer towards the lantern, or steer away. When the flee timer runs out, the update sends \`calmed\`.

\`\`\`javascript
const wispStates = {
  flee: {
    enter(w) { w.fleeTimer = 1.5; w.look = "dim"; },
    update(w, dt, send) {
      w.fleeTimer -= dt;
      if (w.fleeTimer <= 0) send("calmed");
    },
    exit(w) { w.look = "normal"; },
  },
};
\`\`\`

Keeping the table as data has a bonus: you can draw it as a diagram automatically, or check it in a test (for example, "every state has a way back to \`wander\`").

## Hierarchical states

As behaviour grows, many states share transitions. Every player state might go to \`stunned\` when hit. Rather than copying that transition into each state, a **hierarchical** state machine nests states inside a parent: \`grounded\` contains \`idle\`, \`walking\` and \`dashing\`, and a transition defined on \`grounded\` applies to all its children. Events are checked on the current child first, then on its parents.

## Pushdown automata for screens

Some states are temporary covers over another state. Pausing should return you to exactly where you were; a settings screen opened from pause should return to pause. A **pushdown automaton** keeps states on a **stack**:

- **Push** a new state on top: the one underneath is paused, not destroyed.
- **Pop** the top state: the one underneath resumes.

:::example Worked example: the Lantern Drift screen stack
The game's screens are a stack:

\`\`\`text
start:              [title]
press Play:         [title, playing]       (push)
press Escape:       [title, playing, paused]
open Settings:      [title, playing, paused, settings]
press Back:         [title, playing, paused]   (pop)
press Resume:       [title, playing]           (pop)
\`\`\`

Only the top screen receives input. The \`playing\` state's update runs only when it is on top, so the simulation freezes automatically while paused. Rendering draws the stack from the bottom up, so the paused game stays visible behind the menu. Back is always "pop", which is exactly the safe, predictable behaviour Module 4 asked for.
:::

## Testing a state machine

Because the table is plain data, state machines are among the easiest gameplay code to test. Write short tests that send a sequence of events and check the resulting state and the enter and exit log: "wander, seeLantern, pulsed gives flee". Add structural tests over the table itself, such as "every state named as a target also exists as a row" and "every state can eventually reach wander". These catch typos in state names, which otherwise fail silently as ignored events.

## When not to use an FSM

FSMs suit behaviour with clear, distinct modes. They become unwieldy when behaviour is a blend of many considerations, such as an enemy weighing distance, health and cover at once; other techniques (utility scoring, behaviour trees) exist for that. Many games use an FSM at the top level and simpler logic inside each state.

## Common mistakes

- **Booleans for modes.** \`isChasing && isFleeing\` should be impossible, and an FSM makes it so.
- **One-off work in update.** Playing a sound every step instead of once on enter.
- **Changing state in the middle of iterating.** Queue the event and apply it at a clear point, or the rest of the step runs with the wrong state.
- **Replacing the whole screen state for pause.** You lose the game state you wanted to return to; push instead.`,
          takeaways: [
            "An FSM allows exactly one state at a time and only the transitions listed in its table.",
            "Put one-off work in enter and exit actions and per-step work in the state's update.",
            "Hierarchical states share transitions; pushdown stacks suit pause and nested menus.",
          ],
          keyTerms: [
            { term: "Transition table", definition: "Data that maps each state and event to the next state." },
            { term: "Enter and exit actions", definition: "Code that runs once when a state begins or ends." },
            { term: "Pushdown automaton", definition: "A state machine that keeps states on a stack so they can be paused and resumed." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A table-driven state machine",
            prompt: `Write \`createMachine(table, initial, log)\`. It returns an object with:

- \`state\`: the current state name (a property, initially \`initial\`).
- \`send(event)\`: looks up \`table[state][event]\`. If there is a next state, push \`"exit:" + old\` and then \`"enter:" + next\` onto the \`log\` array, update \`state\`, and return the new state. If the event is not listed for the current state, change nothing, log nothing and return the current state.

The starter changes state for any event and never logs.`,
            starter: `function createMachine(table, initial, log) {
  const machine = {
    state: initial,
    send(event) {
      machine.state = event;
      return machine.state;
    },
  };
  return machine;
}`,
            solution: `function createMachine(table, initial, log) {
  const machine = {
    state: initial,
    send(event) {
      const row = table[machine.state] || {};
      const next = row[event];
      if (!next) return machine.state;
      log.push("exit:" + machine.state);
      log.push("enter:" + next);
      machine.state = next;
      return next;
    },
  };
  return machine;
}`,
            tests: [
              { name: "starts in the initial state", check: "createMachine({ wander: {} }, 'wander', []).state === 'wander'" },
              { name: "follows a listed transition", check: "(() => { const m = createMachine({ wander: { seeLantern: 'chase' }, chase: {} }, 'wander', []); return m.send('seeLantern') === 'chase' && m.state === 'chase'; })()" },
              { name: "ignores events not listed for the state", check: "(() => { const m = createMachine({ wander: { pulsed: 'flee' }, flee: { calmed: 'wander' } }, 'wander', []); m.send('pulsed'); return m.send('seeLantern') === 'flee'; })()" },
              { name: "logs exit then enter", check: "(() => { const log = []; const m = createMachine({ wander: { pulsed: 'flee' }, flee: {} }, 'wander', log); m.send('pulsed'); return JSON.stringify(log) === JSON.stringify(['exit:wander', 'enter:flee']); })()" },
              { name: "ignored events log nothing", check: "(() => { const log = []; const m = createMachine({ wander: {} }, 'wander', log); m.send('nonsense'); return log.length === 0; })()" },
              { name: "a full wisp cycle works", check: "(() => { const t = { wander: { seeLantern: 'chase', pulsed: 'flee' }, chase: { loseLantern: 'wander', pulsed: 'flee' }, flee: { calmed: 'wander' } }; const m = createMachine(t, 'wander', []); m.send('seeLantern'); m.send('pulsed'); m.send('seeLantern'); return m.send('calmed') === 'wander'; })()" },
            ],
            hints: [
              "Read the current row with table[machine.state].",
              "If row[event] is undefined, return early without logging.",
              "Push the exit entry before changing machine.state.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Where should \"play the chase sound once when the wisp starts chasing\" go?",
              options: [
                "In the chase state's update, which runs every step",
                "In the chase state's enter action",
                "In the wander state's update, before sending the event",
                "In the render function, whenever the wisp is drawn",
              ],
              answer: 1,
              feedback: [
                "Update runs every step, so the sound would retrigger constantly.",
                "Correct: enter runs exactly once per transition into the state.",
                "Other paths into chase would then miss the sound.",
                "Rendering runs every frame and should not trigger game events.",
              ],
              explain: "One-off effects of a state change belong in enter or exit actions, so every path into the state behaves the same.",
            },
            {
              type: "scenario",
              scenario: "The pause menu is implemented by replacing the current screen state with \"paused\". When the player resumes, the arena restarts from the beginning.",
              prompt: "Which structure fixes this most directly?",
              options: [
                "Store a resume flag on the paused screen state object",
                "A stack: push paused on top of playing, then pop it to resume play",
                "Save the full game to local storage every time the player pauses",
                "Merge the paused and playing states into one combined state",
              ],
              answer: 1,
              feedback: [
                "A flag does not keep the playing state alive; it was already replaced.",
                "Correct: pushing keeps the playing state intact underneath, and popping resumes it.",
                "Saving works around the problem with extra cost and complexity.",
                "Merging reintroduces the tangled-mode problem FSMs were meant to fix.",
              ],
              explain: "A pushdown stack pauses the state underneath instead of destroying it, which is exactly what pause and nested menus need.",
            },
          ],
        },
        {
          id: "events-components-and-data",
          title: "Event buses, components and data-driven design",
          objectives: [
            "Decouple systems with an event bus that is safe to modify during emits",
            "Build entities by composing components instead of deep inheritance",
            "Define content as data that code interprets",
          ],
          body: `As a game grows, systems start to reach into each other. The collision code calls the sound code, which calls the score code, which updates the HUD, which checks the achievement system. Each new feature adds more wiring, and soon changing one system breaks three others. Three patterns keep systems independent: **events** for communication, **components** for building entities, and **data** for describing content.

## The observer pattern and event buses

In the **observer** pattern, an object that something happens to (the subject) keeps a list of interested listeners and notifies them, without knowing what they do. An **event bus** generalises this into one shared channel: any system can **emit** a named event with a payload, and any system can **subscribe** to event names.

\`\`\`javascript
bus.on("spark:banked", (e) => score.add(e.value));
bus.on("spark:banked", (e) => audio.play("chime", e.x));
bus.on("spark:banked", (e) => telemetry.record("spark", e.value));

bus.emit("spark:banked", { value: 6, x: 310, y: 120 });
\`\`\`

The collision system that detects a spark being banked emits one event and knows nothing about scores, sound or telemetry. Adding a new listener (an achievement) changes no existing code. Removing the audio system breaks nothing else.

Three details make a bus robust:

- \`on\` returns an **unsubscribe function**, so a listener can remove itself when its owner is destroyed. Forgetting to unsubscribe is a classic leak: destroyed objects keep reacting to events.
- \`emit\` should iterate over a **copy** of the listener list. Otherwise a listener that unsubscribes during the emit shifts the array and the next listener is skipped.
- Use **namespaced names** (\`"spark:banked"\`, \`"wisp:touched"\`) and document each event's payload, because events are an interface.

Events are not free. Control flow becomes harder to follow, since you cannot see from the emitter who reacts. Use them for notifications between systems ("this happened"), and keep direct calls for tightly related logic within a system.

## Composition with components

Inheritance hierarchies look tidy at first: \`Entity\`, then \`Enemy extends Entity\`, then \`Wisp extends Enemy\`. Then the design asks for a spark that drifts like a wisp but is collected like a pickup, and the hierarchy has no good place for it.

**Composition** builds each entity from small **components**, each holding one aspect of data:

\`\`\`javascript
const wisp = {
  id: 7,
  position: { x: 200, y: 140 },
  velocity: { x: 0, y: 0 },
  collider: { radius: 10, layer: "enemy" },
  brain: { state: "wander" },
  drainsLight: { perSecond: 18 },
};
const driftingSpark = {
  id: 8,
  position: { x: 90, y: 60 },
  velocity: { x: 12, y: 0 },
  collider: { radius: 6, layer: "pickup" },
  pickup: { value: 6 },
};
\`\`\`

**Systems** then process every entity that has the components they need: a movement system updates everything with \`position\` and \`velocity\`; a drain system handles everything with \`drainsLight\` that touches the lantern. A drifting spark gets movement for free, with no new class. This is the core idea behind entity-component-system (ECS) architectures, though you can use composition without a full ECS framework.

## Event timing

Decide whether events are delivered **immediately** (listeners run inside \`emit\`) or **queued** and delivered at a fixed point in the step. Immediate delivery is simple but means a listener can change state while the emitter is halfway through its own work. A queue drained after each system finishes avoids that, and it keeps the order of reactions the same on every run, which helps determinism. Small games can start with immediate delivery and switch when ordering bugs appear.

## Data-driven design

Once entities are bags of components, they can be described entirely as **data**:

\`\`\`json
{
  "wisp-slow":  { "collider": { "radius": 10 }, "brain": { "state": "wander" }, "drainsLight": { "perSecond": 12 } },
  "wisp-swift": { "collider": { "radius": 8 },  "brain": { "state": "wander" }, "drainsLight": { "perSecond": 20 } }
}
\`\`\`

Code becomes an interpreter of content: a spawner reads the definition, creates an entity with those components, and the systems take over. Designers can add a new wisp variant without a programmer, the tuning table and validation from Module 3 apply to these definitions too, and arenas defined as text grids (Module 4) fit the same idea.

:::example Worked example: adding an achievement without touching gameplay
The *Lantern Drift* team wants an achievement, "Bank 10 sparks without being touched". A new module subscribes to two events. On \`spark:banked\` it increments a counter; on \`wisp:touched\` it resets it; when the counter reaches 10, it emits \`achievement:unlocked\`, which the HUD and telemetry already listen for. No collision, scoring or wisp code changed. When the team later removes achievements from a demo build, they simply do not load that module.
:::

## Common mistakes

- **Forgetting to unsubscribe.** Destroyed objects keep receiving events and acting on stale data.
- **Mutating the listener list while iterating it.** Listeners get skipped or called twice.
- **Events for everything.** Simple, local logic becomes impossible to trace.
- **Deep inheritance for entities.** New combinations of behaviour have nowhere to go.
- **Data without validation.** Data-driven content needs the same schema checks as tuning tables.`,
          takeaways: [
            "An event bus lets systems react to each other without direct references; return unsubscribe functions and emit over a copy.",
            "Compose entities from small components and process them with systems instead of deep inheritance.",
            "Describe content as validated data that code interprets, so designers can add variants without new code.",
          ],
          keyTerms: [
            { term: "Observer pattern", definition: "A subject notifies registered listeners when something happens, without knowing what they do." },
            { term: "Component", definition: "A small piece of data describing one aspect of an entity, such as position or collider." },
            { term: "System", definition: "Code that processes every entity having a particular set of components." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "A safe event bus",
            prompt: `Write \`createEventBus()\`, returning \`{ on, emit }\`.

- \`on(type, handler)\` subscribes a handler and returns a function that removes **that** subscription only. Calling the returned function a second time does nothing, even if the same handler was subscribed twice.
- \`emit(type, payload)\` calls every handler for \`type\` in subscription order, passing \`payload\`. It must call each handler that was subscribed when the emit started, even if an earlier handler unsubscribes itself or another one during the emit. Emitting a type with no handlers does nothing.

The starter iterates the live array and its unsubscribe removes the wrong entry.`,
            starter: `function createEventBus() {
  const handlers = {};
  return {
    on(type, handler) {
      if (!handlers[type]) handlers[type] = [];
      handlers[type].push(handler);
      return () => handlers[type].pop();
    },
    emit(type, payload) {
      const list = handlers[type];
      for (let i = 0; i < list.length; i++) list[i](payload);
    },
  };
}`,
            solution: `function createEventBus() {
  const handlers = {};
  return {
    on(type, handler) {
      if (!handlers[type]) handlers[type] = [];
      const entry = { handler };
      handlers[type].push(entry);
      return () => {
        const list = handlers[type];
        const i = list.indexOf(entry);
        if (i !== -1) list.splice(i, 1);
      };
    },
    emit(type, payload) {
      const list = handlers[type];
      if (!list) return;
      for (const entry of list.slice()) entry.handler(payload);
    },
  };
}`,
            tests: [
              { name: "handlers receive the payload in order", check: "(() => { const bus = createEventBus(); const seen = []; bus.on('spark', (p) => seen.push('a' + p)); bus.on('spark', (p) => seen.push('b' + p)); bus.emit('spark', 6); return JSON.stringify(seen) === JSON.stringify(['a6', 'b6']); })()" },
              { name: "emitting an unknown type does nothing", check: "(() => { const bus = createEventBus(); bus.emit('nothing', 1); return true; })()" },
              { name: "unsubscribe removes only that handler", check: "(() => { const bus = createEventBus(); const seen = []; const offA = bus.on('t', () => seen.push('a')); bus.on('t', () => seen.push('b')); offA(); bus.emit('t'); return JSON.stringify(seen) === JSON.stringify(['b']); })()" },
              { name: "self-unsubscribe during emit does not skip the next handler", check: "(() => { const bus = createEventBus(); const seen = []; let off; off = bus.on('t', () => { seen.push('a'); off(); }); bus.on('t', () => seen.push('b')); bus.emit('t'); bus.emit('t'); return JSON.stringify(seen) === JSON.stringify(['a', 'b', 'b']); })()" },
              { name: "a handler removed by another during emit still runs once", check: "(() => { const bus = createEventBus(); const seen = []; let offB; bus.on('t', () => { seen.push('a'); offB(); }); offB = bus.on('t', () => seen.push('b')); bus.emit('t'); bus.emit('t'); return JSON.stringify(seen) === JSON.stringify(['a', 'b', 'a']); })()" },
              { name: "unsubscribing twice removes one subscription", check: "(() => { const bus = createEventBus(); let n = 0; const h = () => n++; const off = bus.on('t', h); bus.on('t', h); off(); off(); bus.emit('t'); return n === 1; })()" },
              { name: "types are independent", check: "(() => { const bus = createEventBus(); let n = 0; bus.on('x', () => n++); bus.emit('y'); return n === 0; })()" },
            ],
            hints: [
              "Store a small object per subscription, such as { handler }, so indexOf finds that exact entry and splice removes it.",
              "Iterate over list.slice() so changes during the emit do not affect this loop.",
              "Return early from emit when there is no list for the type.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A designer wants a spark that drifts like a wisp but is collected like a pickup. Which structure handles this most easily?",
              options: [
                "A DriftingPickup class that extends both Wisp and Pickup",
                "An entity with position, velocity, collider and pickup components",
                "A copy of the wisp class with its light-drain behaviour removed by hand",
                "A special case in the collision code that handles drifting sparks only",
              ],
              answer: 1,
              feedback: [
                "JavaScript classes cannot extend two classes, and deep hierarchies resist such combinations.",
                "Correct: movement and pickup systems already handle those components, so no new code is needed.",
                "Copying classes duplicates code and the two versions drift apart.",
                "Special cases pile up and make the collision code fragile.",
              ],
              explain: "Composition lets new combinations of behaviour be expressed as data, reusing existing systems.",
            },
            {
              type: "multi",
              prompt: "Which are good uses of an event bus? Select all that apply.",
              options: [
                "Notifying audio, score and telemetry that a spark was banked",
                "Adding a vector's x and y components inside a maths helper",
                "Letting an achievement module react to wisp touches",
                "Calling a private helper function within the same system",
              ],
              answers: [0, 2],
              feedback: [
                "Yes: several independent systems react to one happening.",
                "Local arithmetic should be a direct call; events would only obscure it.",
                "Yes: a new system reacts without changing gameplay code.",
                "Direct calls are clearer for tightly related logic within one system.",
              ],
              explain: "Events suit notifications across independent systems; direct calls suit local, tightly related logic.",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            language: "javascript",
            prompt: "After the browser tab has been in the background for a minute, the game freezes for several seconds when it returns. Click the line that adds more time than the loop can catch up on.",
            code: `const STEP = 1 / 60;
let last = performance.now();
let accumulator = 0;
function frame(now) {
  accumulator += (now - last) / 1000;
  last = now;
  while (accumulator >= STEP) {
    update(STEP);
    accumulator -= STEP;
  }
  render(accumulator / STEP);
  requestAnimationFrame(frame);
}`,
            answerLine: 5,
            fix: "  accumulator += Math.min((now - last) / 1000, 0.25);",
            explain: "The unclamped frame time adds about sixty seconds to the accumulator, so the loop runs thousands of steps before drawing. Clamping the frame time keeps catch-up bounded.",
          },
          {
            type: "single",
            prompt: "What is the interpolation alpha used for in a fixed-step loop?",
            options: [
              "Scaling the update's dt so physics matches the display",
              "Blending positions when drawing",
              "Deciding how many simulation steps to run this frame",
              "Seeding the random number generator for each step",
            ],
            answer: 1,
            feedback: [
              "The update always receives the fixed step; scaling it would undo the benefit.",
              "Correct: alpha affects only presentation, keeping the simulation exact.",
              "The step count comes from the accumulator loop, not alpha.",
              "Seeding is unrelated to the frame timing.",
            ],
            explain: "Alpha is the leftover fraction of a step, used to draw between the last two simulation states.",
          },
          {
            type: "scenario",
            scenario: "A player character has the booleans isDashing, isStunned and isGrounded. A bug report shows the player dashing while stunned, which should be impossible.",
            prompt: "What change prevents this class of bug?",
            options: [
              "Add an extra if statement in the dash code that blocks dashing while stunned",
              "Model movement modes as an FSM with no dash transition from stunned",
              "Reset all three booleans at the start of every single step",
              "Log all three booleans every frame to find the exact moment it happens",
            ],
            answer: 1,
            feedback: [
              "This fixes one combination, but other impossible combinations remain possible.",
              "Correct: exactly one state at a time, and only listed transitions, so the combination cannot exist.",
              "Resetting every step loses state the game needs.",
              "Logging helps diagnose but does not prevent the problem.",
            ],
            explain: "An FSM makes invalid combinations unrepresentable, which is stronger than patching each case.",
          },
          {
            type: "single",
            prompt: "The stack is [title, playing]. The player opens pause, opens settings, presses Back once, then opens a quit confirmation. What is the stack now?",
            options: [
              "[title, playing, paused, confirm]",
              "[title, playing, paused, settings, confirm]",
              "[title, playing, confirm]",
              "[title, confirm]",
            ],
            answer: 0,
            feedback: [
              "Correct: Back popped settings, and the confirmation was pushed on top of paused.",
              "Back pops the top screen, so settings is no longer on the stack.",
              "One Back pops one screen. Paused is still underneath the confirmation.",
              "Opening a screen pushes it on top. It does not replace the screens below.",
            ],
            explain: "Each opened screen is pushed on top and each Back pops exactly one, so the game and the pause menu both survive underneath.",
          },
          {
            type: "code",
            language: "javascript",
            prompt: "Complete emit so listeners that unsubscribe during the emit cannot cause others to be skipped.",
            code: "for (const h of list.____()) h(payload);",
            accept: ["slice", "concat"],
            explain: "list.slice() iterates over a copy made when the emit started, so changes to the live array do not affect this loop.",
          },
          {
            type: "multi",
            prompt: "Which are required for a deterministic replay on one machine? Select all that apply.",
            options: [
              "A fixed simulation step",
              "Seeded randomness instead of Math.random",
              "Inputs recorded per step number",
              "A display refresh rate of exactly 60 Hz",
            ],
            answers: [0, 1, 2],
            feedback: [
              "Yes: equal steps make physics independent of frame timing.",
              "Yes: the same seed gives the same random sequence.",
              "Yes: inputs must be applied at the same steps.",
              "Not needed: the accumulator makes the simulation independent of refresh rate.",
            ],
            explain: "Fixed steps, seeded randomness and per-step input reproduce a run regardless of the display.",
          },
        ],
      },
    },
    {
      id: "performance-debugging-playtesting",
      title: "Performance, debugging and playtesting",
      summary: "Frame budgets and measure-first optimisation, deterministic debugging with seeds and replays, and playtests with ethical local telemetry.",
      lessons: [
        {
          id: "performance-budgets",
          title: "Performance budgets, pooling and broad-phase collision",
          objectives: [
            "Set a frame budget and split it between systems",
            "Measure before optimising, and read percentiles rather than averages",
            "Apply object pooling, spatial hashing and collision layers where measurement shows a need",
          ],
          body: `A game has a hard deadline every frame. At 60 frames per second, everything (input, simulation, rendering, audio scheduling) must fit in about 16.7 milliseconds. Miss it and the frame is late, which players feel as stutter. Performance work in games is therefore about **budgets** and **consistency**, not just raw speed.

## Frame budgets

Divide the frame time into a budget per system, leaving headroom for the browser, garbage collection and slower machines. A small 2D game might plan:

| System | Budget (ms) |
|---|---|
| Input and simulation steps | 3 |
| Collision | 2 |
| Rendering | 6 |
| Audio, UI, telemetry | 1 |
| Headroom | 4.7 |

The numbers are a plan, not a prediction. Their job is to make overruns visible: if collision takes 5 ms, you know which system to look at and by how much it is over.

## Measure first

Intuition about performance is unreliable. Code that looks slow is often fine, and the real cost hides somewhere unexpected. The method is always:

1. **Measure** with a profiler or timing around each system.
2. **Find the biggest cost** against its budget.
3. **Change one thing.**
4. **Measure again** under the same conditions and keep the change only if it helped.

In the browser, \`performance.now()\` gives high-resolution timestamps for timing sections of code, and the browser's developer tools include a performance profiler. Engines have their own profilers; the engine courses show them.

Look at **percentiles**, not just averages. A game averaging 10 ms per frame with one frame in twenty taking 40 ms feels worse than a steady 14 ms. Sort the frame times and read the 95th or 99th percentile, and count frames over budget.

\`\`\`javascript
function percentile(samples, p) {
  const sorted = [...samples].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length));
  return sorted[index];
}
\`\`\`

## Object pooling

Creating and discarding many short-lived objects (particles, projectiles, sparks) makes work for the garbage collector, which can run at awkward moments and cause spikes. An **object pool** pre-creates objects and reuses them:

\`\`\`javascript
function createPool(make, size) {
  const free = [];
  for (let i = 0; i < size; i++) free.push(make());
  return {
    acquire() { return free.length ? free.pop() : make(); },
    release(obj) { free.push(obj); },
  };
}
\`\`\`

Pools add complexity: released objects must be fully reset, and code must not keep using an object after releasing it. Use pooling where measurement shows allocation spikes, not everywhere by default.

## Broad-phase collision with a spatial hash

Checking every pair of objects for collision costs on the order of n squared checks: 200 objects need about 20,000 pair checks. A **broad phase** quickly finds pairs that *might* collide, and only those get the precise test (the **narrow phase**).

A **spatial hash** divides the world into a grid of cells. Each object is inserted into every cell its bounding box touches. Only objects sharing a cell become candidate pairs. With a cell size around the size of typical objects, most objects share cells with only a few neighbours, so the work grows roughly with the number of objects rather than its square.

## Collision layers as a design tool

Not everything should collide with everything. **Layers** and **masks** say which categories interact: in *Lantern Drift*, the lantern collides with sparks (collect), wisps (drain) and walls (block); wisps collide with walls but not with sparks; sparks collide with nothing but the lantern. Filtering by layer before the narrow phase saves time, and more importantly it expresses design: a **trigger** (detects overlap but does not block) for a safe zone, a **solid** collider for walls. Choosing the response (block, push, collect, damage, ignore) for each pair of layers is a design decision as much as a technical one.

:::example Worked example: finding a real bottleneck
On an older laptop, the third *Lantern Drift* arena stutters. The team's first guess is rendering, because it has the most visual effects. Timing each system shows rendering at 4 ms (within budget) and collision at 9 ms (budget 2). The arena spawns many motes when sparks burst, and every mote was being checked against every wall and wisp. Two changes fix it: motes are moved to a "decoration" layer that collides with nothing, and the remaining objects use a spatial hash. Collision drops to under 1 ms. Rendering optimisation, which would have taken days, was never needed.
:::

## Common mistakes

- **Optimising without measuring.** Time goes into code that was never the problem.
- **Reading only averages.** Spikes, not averages, are what players feel.
- **Pooling everything.** Pools add reset bugs; use them where allocation is measured to hurt.
- **All-pairs collision.** Fine for ten objects, a bottleneck for hundreds.
- **Collision rules hidden in code.** Keep the layer interaction matrix as data so designers can see and change it.`,
          takeaways: [
            "Budget the frame time per system and treat overruns as the signal for where to look.",
            "Measure, change one thing, and measure again; judge by percentiles and over-budget counts, not averages alone.",
            "Use pools, spatial hashing and collision layers where measurement shows the need; layers also express design intent.",
          ],
          keyTerms: [
            { term: "Frame budget", definition: "The time available for one frame, split between systems." },
            { term: "Broad phase", definition: "A fast pass that finds pairs of objects that might collide." },
            { term: "Spatial hash", definition: "A grid that groups objects by the cells they overlap, used to find nearby objects quickly." },
            { term: "Collision layer", definition: "A category that decides which other categories an object interacts with." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Spatial hash broad phase",
            prompt: `Write \`broadPhasePairs(entities, cellSize)\`. Each entity is \`{ id, x, y, r }\` (a circle; \`id\` is a number).

1. Insert each entity into every grid cell its bounding box touches. The box runs from \`x - r\` to \`x + r\` and \`y - r\` to \`y + r\`; cell coordinates are \`Math.floor(value / cellSize)\`.
2. Return every pair of ids that share **at least one** cell, as \`[smallerId, largerId]\`, with **no duplicates**, sorted by the first id and then the second.

This is only the broad phase: pairs may not actually overlap. The starter returns every possible pair (the all-pairs approach).`,
            starter: `function broadPhasePairs(entities, cellSize) {
  const pairs = [];
  for (let i = 0; i < entities.length; i++) {
    for (let j = i + 1; j < entities.length; j++) {
      const a = Math.min(entities[i].id, entities[j].id);
      const b = Math.max(entities[i].id, entities[j].id);
      pairs.push([a, b]);
    }
  }
  return pairs;
}`,
            solution: `function broadPhasePairs(entities, cellSize) {
  const cells = new Map();
  for (const e of entities) {
    const x0 = Math.floor((e.x - e.r) / cellSize);
    const x1 = Math.floor((e.x + e.r) / cellSize);
    const y0 = Math.floor((e.y - e.r) / cellSize);
    const y1 = Math.floor((e.y + e.r) / cellSize);
    for (let cx = x0; cx <= x1; cx++) {
      for (let cy = y0; cy <= y1; cy++) {
        const key = cx + "," + cy;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(e.id);
      }
    }
  }
  const seen = new Set();
  const pairs = [];
  for (const ids of cells.values()) {
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = Math.min(ids[i], ids[j]);
        const b = Math.max(ids[i], ids[j]);
        const key = a + ":" + b;
        if (!seen.has(key)) {
          seen.add(key);
          pairs.push([a, b]);
        }
      }
    }
  }
  return pairs.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
}`,
            tests: [
              { name: "far-apart objects give no pairs", check: "broadPhasePairs([{ id: 1, x: 10, y: 10, r: 5 }, { id: 2, x: 300, y: 300, r: 5 }], 50).length === 0" },
              { name: "objects in one cell form a pair", check: "JSON.stringify(broadPhasePairs([{ id: 2, x: 10, y: 10, r: 5 }, { id: 1, x: 30, y: 20, r: 5 }], 50)) === JSON.stringify([[1, 2]])" },
              { name: "a circle spanning a boundary pairs with both sides", check: "JSON.stringify(broadPhasePairs([{ id: 1, x: 45, y: 10, r: 2 }, { id: 2, x: 50, y: 10, r: 6 }, { id: 3, x: 60, y: 10, r: 2 }], 50)) === JSON.stringify([[1, 2], [2, 3]])" },
              { name: "pairs sharing several cells appear once", check: "broadPhasePairs([{ id: 1, x: 50, y: 50, r: 10 }, { id: 2, x: 52, y: 52, r: 10 }], 50).length === 1" },
              { name: "ids are sorted as numbers", check: "JSON.stringify(broadPhasePairs([{ id: 11, x: 5, y: 5, r: 1 }, { id: 2, x: 6, y: 6, r: 1 }, { id: 10, x: 7, y: 7, r: 1 }], 50)) === JSON.stringify([[2, 10], [2, 11], [10, 11]])" },
              { name: "cells on either side of zero are separate", check: "broadPhasePairs([{ id: 1, x: -10, y: 10, r: 2 }, { id: 2, x: 10, y: 10, r: 2 }], 50).length === 0" },
              { name: "result is sorted", check: "JSON.stringify(broadPhasePairs([{ id: 3, x: 5, y: 5, r: 1 }, { id: 1, x: 6, y: 6, r: 1 }, { id: 2, x: 7, y: 7, r: 1 }], 50)) === JSON.stringify([[1, 2], [1, 3], [2, 3]])" },
            ],
            hints: [
              "Use a Map from a string key such as \"3,-1\" to an array of ids.",
              "Loop cx from Math.floor((x - r) / cellSize) to Math.floor((x + r) / cellSize), and the same for y.",
              "Track pairs you have already added in a Set of \"a:b\" strings.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario: "Frame times over ten seconds average 11 ms against a 16.7 ms budget, but players report stutter. The 99th percentile is 42 ms.",
              prompt: "What should the team conclude?",
              options: [
                "Performance is fine, because the average is comfortably within budget",
                "Occasional spikes cause the stutter; find what runs during the slow frames",
                "The budget is too strict and should be raised to 25 ms",
                "Rendering must be the cause, since it is usually the slowest system in any game",
              ],
              answer: 1,
              feedback: [
                "The average hides the spikes that players actually feel.",
                "Correct: a rare 42 ms frame is a visible hitch; investigate what happens in those frames, such as garbage collection or bursts of spawning.",
                "Raising the budget does not make the frames on screen any smoother.",
                "This is a guess; measure each system during the spikes instead.",
              ],
              explain: "Percentiles reveal spikes that averages hide. Find what coincides with the slow frames before changing anything.",
            },
            {
              type: "single",
              prompt: "What is the main purpose of an object pool?",
              options: [
                "Reducing allocation and garbage-collection spikes",
                "Making collision checks between pooled objects faster",
                "Storing objects so they can be saved to local storage",
                "Keeping objects sorted by their distance from the camera",
              ],
              answer: 0,
              feedback: [
                "Correct: reusing objects avoids creating garbage in bursts.",
                "Pools do not change collision cost.",
                "Persistence is unrelated to pooling.",
                "Sorting for drawing is a separate concern.",
              ],
              explain: "Pools trade some complexity for fewer allocations, which smooths out garbage collection pauses.",
            },
          ],
        },
        {
          id: "debugging-gameplay",
          title: "Debugging gameplay: overlays, seeds, replays and bisecting",
          objectives: [
            "Build debug overlays that make invisible state visible",
            "Use a seeded PRNG and recorded inputs to replay a run exactly",
            "Narrow down when a bug starts by bisecting steps or changes",
          ],
          body: `Gameplay bugs are often hard to see and hard to repeat. A wisp gets stuck once in a while; a spark sometimes spawns inside a wall; a score is off by one after a long session. You cannot fix what you cannot observe or reproduce. Three techniques turn these into ordinary bugs: **debug overlays** make hidden state visible, **seeds and replays** make runs repeatable, and **bisecting** finds where things went wrong.

## Debug overlays

Most gameplay state is invisible: collision shapes, sense radii, FSM states, velocities, spawn timers. A **debug overlay** draws it on top of the game, toggled by a key in development builds:

- Collider outlines, coloured by layer
- Each wisp's current state name and sense radius
- Velocity arrows
- A small panel with the step number, frame time, entity count and current seed

When a tester says "the wisp just ignored me", the overlay shows whether the lantern was outside the sense radius, or the wisp was in \`flee\`, or the state machine never received the event. Many bugs are solved the moment the hidden state is visible.

Keep overlay drawing separate from gameplay code, reading state but never changing it, so turning it on cannot alter behaviour.

## Seeded randomness

\`Math.random()\` cannot be seeded, so a run that used it can never be repeated. A **seeded pseudo-random number generator** (PRNG) produces the same sequence every time it starts from the same seed. A small, widely used example is mulberry32:

\`\`\`javascript
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = mulberry32(42);
\`\`\`

It returns numbers from 0 up to (not including) 1, just like \`Math.random()\`. It is fine for gameplay and not suitable for security purposes. Give each independent system its own generator (spawning, loot, visual effects) so that adding a particle effect does not shift the spark spawn sequence.

## Deterministic replays

With a fixed timestep (Module 5) and seeded randomness, a run is fully described by **the seed, the starting data and the input for each step**. Record those, and you can replay the run exactly:

\`\`\`json
{ "seed": 42, "arena": "arena-2", "tuningVersion": 7,
  "inputs": [[0, "right"], [1, "right"], [14, "dash"], [15, "none"]] }
\`\`\`

Replays turn "it happened once" into "it happens every time I load this file". They also power regression tests: replay a recorded run after every change and check that the final state matches, or that a fixed bug stays fixed. If a replay stops matching, either a change was intentional (record a new replay) or you introduced nondeterminism, such as a \`Math.random()\` call or iteration over an unordered collection.

## Bisecting

When something goes wrong somewhere in a long run, or somewhere in a long list of changes, search by halving:

- **Bisecting steps:** replay to step 5,000 and check the state. Bad? Try 2,500. Good? Try 3,750. Each check halves the range, so 10,000 steps need about 14 checks.
- **Bisecting changes:** with version control, find the last known good version and the first known bad one, then test the version halfway between. Git automates this with \`git bisect\`.

Bisecting needs a **yes/no test** you can run at any point ("is any spark inside a wall?") and a **monotonic** problem: once bad, it stays bad.

:::example Worked example: the spark in the wall
A tester reports a spark spawned inside a wall in arena 3, once, after several minutes. The overlay shows the seed (90210) and the step count. The team loads the auto-saved replay and adds a check, "any spark overlapping a wall cell". Bisecting over steps finds the first bad step at 11,402: a spark spawned when a gust event pushed it during its spawn step. The fix is to resolve spawn position after movement. The replay becomes a regression test that must stay clean.
:::

## Common mistakes

- **Using Math.random in gameplay.** Runs become unrepeatable.
- **One shared generator for everything.** Adding a cosmetic random call changes gameplay outcomes.
- **Overlays that change state.** Debug drawing must be read-only.
- **Recording frames instead of steps.** Replays drift because frame timing varies.
- **Bisecting without a reliable test.** If the check is flaky, the search goes the wrong way.`,
          takeaways: [
            "Debug overlays make collision shapes, states and timers visible without changing them.",
            "A seeded PRNG plus fixed steps and recorded per-step input makes runs exactly replayable and testable.",
            "Bisect steps or changes with a reliable yes/no check to find where a bug begins in few tries.",
          ],
          keyTerms: [
            { term: "Debug overlay", definition: "Development-only drawing of hidden state such as colliders and AI states." },
            { term: "Replay", definition: "Reproducing a run from its seed, starting data and recorded inputs." },
            { term: "Bisecting", definition: "Finding the first failing point by repeatedly testing the midpoint of a range." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Deterministic runs and bisecting",
            prompt: `\`mulberry32\` is provided. Complete two functions.

- \`simulate(seed, inputs)\` must be deterministic. Start from \`{ x: 0, sparks: 0 }\`; for each step add \`inputs[step]\` to \`x\`, then draw one random number from a **generator seeded with \`seed\`**, and add 1 to \`sparks\` if it is below 0.5. Return the state.
- \`firstBadStep(n, isBad)\` returns the smallest index in \`0 .. n - 1\` for which \`isBad(index)\` is true, using **binary search** (assume once bad, always bad). Return \`-1\` if no index is bad.

The starter uses \`Math.random()\` and does not search.`,
            starter: `function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function simulate(seed, inputs) {
  const state = { x: 0, sparks: 0 };
  for (let step = 0; step < inputs.length; step++) {
    state.x += inputs[step];
    if (Math.random() < 0.5) state.sparks += 1;
  }
  return state;
}

function firstBadStep(n, isBad) {
  return -1;
}`,
            solution: `function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function simulate(seed, inputs) {
  const rand = mulberry32(seed);
  const state = { x: 0, sparks: 0 };
  for (let step = 0; step < inputs.length; step++) {
    state.x += inputs[step];
    if (rand() < 0.5) state.sparks += 1;
  }
  return state;
}

function firstBadStep(n, isBad) {
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (isBad(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo < n ? lo : -1;
}`,
            tests: [
              { name: "the same seed gives the same run", check: "(() => { const inp = [1, 1, -1, 0, 1, 1, 0, -1, 1, 1]; return JSON.stringify(simulate(42, inp)) === JSON.stringify(simulate(42, inp)); })()" },
              { name: "seed 42 matches the recorded result", check: "JSON.stringify(simulate(42, [1, 1, -1, 0, 1, 1, 0, -1, 1, 1])) === JSON.stringify({ x: 4, sparks: 4 })" },
              { name: "seed 7 matches the recorded result", check: "JSON.stringify(simulate(7, [1, 1, -1, 0, 1, 1, 0, -1, 1, 1])) === JSON.stringify({ x: 4, sparks: 5 })" },
              { name: "finds the first bad step", check: "firstBadStep(100, (i) => i >= 37) === 37" },
              { name: "uses few checks (binary search)", check: "(() => { let calls = 0; const r = firstBadStep(10000, (i) => { calls++; return i >= 6123; }); return r === 6123 && calls <= 15; })()" },
              { name: "returns -1 when nothing is bad", check: "firstBadStep(50, () => false) === -1" },
              { name: "handles a bug from the very first step", check: "firstBadStep(8, () => true) === 0" },
            ],
            hints: [
              "Create const rand = mulberry32(seed) once, before the loop, and call rand() each step.",
              "Keep lo and hi with the answer always inside [lo, hi]; if isBad(mid), the answer is at mid or earlier.",
              "When the loop ends, lo is the answer if it is less than n.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A replay that used to match now ends with a different score, although no gameplay code was meant to change. Someone added a random sparkle effect that uses the shared generator. Why did the replay change?",
              options: [
                "Sparkle effects are drawn after the simulation step finishes",
                "The extra draws shift the sequence that gameplay reads from the generator",
                "Seeded generators produce a different sequence of numbers on every page load",
                "The replay file format cannot store the sparkle effect state",
              ],
              answer: 1,
              feedback: [
                "Draw order does not matter; the shared random sequence does.",
                "Correct: every extra call consumes a number, so later gameplay draws get different values.",
                "A seeded generator is repeatable; that is the point of seeding.",
                "The replay does not need cosmetic state; the problem is the shared sequence.",
              ],
              explain: "Give cosmetic systems their own generator so they cannot change the numbers gameplay receives.",
            },
            {
              type: "fill",
              prompt: "Bisecting 10,000 steps needs about ____ checks, because each check halves the range.",
              accept: ["14", "fourteen", "13", "thirteen"],
              explain: "2 to the power 14 is 16,384, which covers 10,000 steps, so about 13 to 14 halvings are enough.",
            },
          ],
        },
        {
          id: "playtesting-and-telemetry",
          title: "Playtesting, ethical telemetry and your capstone",
          objectives: [
            "Plan and run a playtest session that produces usable evidence",
            "Collect local-only telemetry that players can see and clear",
            "Turn findings into prioritised changes and prepare the capstone",
          ],
          body: `Everything in this course comes together in the playtest. Experience goals, prototypes, tuning tables, accessibility options and replays all exist so you can watch real people play and change the game based on what you see. A playtest is not a demo. It is a structured observation with a question.

## Planning a session

A useful session plan, for a single tester, looks like this:

1. **Write the questions.** Use the experience goals and their signs from Module 1: "Do players take deliberate risks near wisps?" "Can players read a charging wisp before it hits?"
2. **Prepare the build and data.** A known build, a known tuning version, telemetry on and empty, replay recording on.
3. **Get informed consent.** Explain what you will observe and record, how long it takes, that they can stop at any time, and that you are testing the game, not them. Warn about flashing and strong camera motion before play starts. If the tester is a child, get permission from a parent or guardian as well as the child's own agreement.
4. **Give a neutral brief.** "Play as you normally would. Please think aloud." Do not explain the mechanics you are testing.
5. **Observe silently.** Take timestamped notes of what they do and say. Resist helping unless they are completely stuck, and note when you did.
6. **Debrief with open questions.** "What was going through your mind when...?" rather than "Did you like the dash?"
7. **Record and store** notes, telemetry and replay together under an anonymous tester code.

Watching behaviour is more reliable than asking for opinions. Players are often poor at explaining why they did something, but what they did is clear. When behaviour and comments disagree ("it was easy" while failing the same jump six times), trust the behaviour and ask about it gently.

## Leading questions and bias

Questions shape answers. "Was the wisp telegraph clear?" invites yes. "Tell me about the moment the wisp hit you" lets them describe what they actually saw. Avoid explaining, defending or apologising for the game during the session; your reaction changes theirs. Test with people who have not seen the game before, and include players with different experience and access needs.

## Ethical local telemetry

**Telemetry** is data the game records about play: deaths and their positions, time per arena, settings used, options chosen. It turns anecdotes into patterns. It also involves people's data, so treat it carefully:

- **Minimal:** record only what answers a design question. No names, no device fingerprints, nothing free-form a player typed.
- **Local first:** keep it on the device (for example in \`localStorage\`) unless the player explicitly chooses to share it.
- **Transparent:** tell players what is recorded, in plain words.
- **Visible and clearable:** offer a screen that shows the log and a button that clears it.
- **Optional:** let players turn it off without losing any gameplay.

\`\`\`javascript
const entry = { t: 1234, type: "wisp:touched", arena: "arena-2", light: 54 };
\`\`\`

The capstone requires this approach too.

:::example Worked example: from findings to changes
After six sessions, the *Lantern Drift* team has notes and local logs. They list each finding with how many testers showed it and how badly it affected the experience goals:

| Finding | Testers | Impact on goals | Priority |
|---|---|---|---|
| Charging wisp hit players who were looking at sparks | 5 of 6 | High: breaks calm tension | 1 |
| Settings focus hard to see in high contrast | 2 of 6 | High for those affected | 2 |
| Arena 2 spark in the corner never collected | 4 of 6 | Low | 3 |
| Players asked for more arenas | 3 of 6 | Low: a wish, not a problem | 4 |

The first fix is a longer telegraph plus a directional sound; the replay of each tester's hit is used to confirm the new telegraph would have been visible.
:::

## Preparing your capstone

The capstone, **Lantern Drift**, asks you to bring the course together in one small, original browser game. First sketch your one-page design document. Then build in this order: fixed-step simulation, wisp state machine, arenas as data, tuning validation, input buffering, menus and settings, accessibility options, telemetry, and finally a playtest.

If you built your earlier games in an engine, start from the **browser starter** on the project page. Four browser rules explain most of it:

- **Canvas remembers nothing.** Clear it and redraw everything from the state each frame.
- **Sound needs a key press or click.** Create or resume the \`AudioContext\` inside that event, or the game [stays silent](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices).
- **\`localStorage\` holds only text.** Save settings with \`JSON.stringify\` and read them with \`JSON.parse\`.
- **Screen readers cannot see a canvas.** Write short messages, such as a changed key binding, into an element with \`role="status"\`, a **live region** that is read aloud when its text changes.

## Where to go next

The ideas here transfer to any engine. To apply them with a specific engine's own APIs, continue with [Godot Game Development](#/course/godot-game-development) for scenes, signals and \`_physics_process\`, [Unity Game Development with C#](#/course/unity-game-development-csharp) for components, \`FixedUpdate\` and the Input System, or [Three.js and Interactive 3D Web](#/course/threejs-interactive-3d-web) to take your browser skills into 3D.

## Common mistakes

- **Explaining the game before testing it.** You remove the very thing you wanted to observe.
- **Asking "did you like it?"** Opinions are less reliable than behaviour.
- **Collecting everything.** Extra data adds privacy risk and noise without answering questions.
- **Telemetry players cannot see or remove.** It breaks trust and, in many places, data-protection expectations.
- **Fixing the loudest comment.** Prioritise by how many testers were affected and how much it hurts the goals.`,
          takeaways: [
            "A playtest is a structured observation with written questions, consent, a neutral brief, silent observation and an open debrief.",
            "Trust behaviour over opinion, and avoid leading questions.",
            "Telemetry should be minimal, local, transparent, visible, clearable and optional; prioritise findings by reach and impact on goals.",
          ],
          keyTerms: [
            { term: "Think-aloud", definition: "A playtest method where testers say what they are thinking as they play." },
            { term: "Informed consent", definition: "Agreement given after a clear explanation of what will be recorded and how it will be used." },
            { term: "Leading question", definition: "A question that suggests its expected answer." },
          ],
          exercise: {
            type: "order",
            title: "Order a playtest session",
            prompt: "Put the steps of a single-tester playtest session in the order the lesson recommends.",
            items: [
              "Write the questions the session must answer",
              "Prepare a known build with empty telemetry and replay recording on",
              "Explain what will be recorded and get the tester's consent",
              "Give a neutral brief and ask the tester to think aloud",
              "Observe silently and take timestamped notes",
              "Debrief with open questions about specific moments",
              "Store notes, telemetry and replay under an anonymous tester code",
            ],
            explain: "Questions and preparation come first, consent before any recording, then a neutral start, silent observation, an open debrief, and finally storing the evidence together and anonymously.",
          },
          check: [
            {
              type: "single",
              prompt: "Which debrief question is least likely to lead the tester?",
              options: [
                "Was the wisp warning easy to understand?",
                "Tell me about the moment the wisp hit you.",
                "Did you enjoy the new dash ability?",
                "Do you agree the second arena was too hard?",
              ],
              answer: 1,
              feedback: [
                "A yes/no question about clarity invites a polite yes.",
                "Correct: it asks the tester to describe their experience without suggesting an answer.",
                "This invites a polite yes and asks for an opinion rather than an account.",
                "This states the expected answer and asks them to agree.",
              ],
              explain: "Open prompts about specific moments produce descriptions of what players actually perceived.",
            },
            {
              type: "multi",
              prompt: "Which telemetry practices are ethical for a small game? Select all that apply.",
              options: [
                "Recording only events that address a design question",
                "Storing the log locally and showing it on a screen the player can open",
                "Including the player's typed name in each entry for easier analysis",
                "Providing a button that clears the log",
                "Sending the log to a server automatically after each session",
              ],
              answers: [0, 1, 3],
              feedback: [
                "Yes: minimal data reduces risk and noise.",
                "Yes: local storage and transparency respect the player.",
                "Names are personal data that the design questions do not need.",
                "Yes: players stay in control of their data.",
                "Uploading without the player choosing to share breaks the local-first, transparent approach.",
              ],
              explain: "Collect the minimum, keep it local, show it and let players clear it.",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Order the measure-first optimisation method.",
            items: ["Measure each system under realistic conditions", "Find the biggest cost against its budget", "Change one thing", "Measure again and keep the change only if it helped"],
            explain: "Measurement before and after a single change is what shows whether optimisation worked.",
          },
          {
            type: "single",
            prompt: "In Lantern Drift, sparks should be collected by the lantern but ignored by wisps. How is this best expressed?",
            options: [
              "An if statement in the wisp code that skips sparks during movement",
              "A layer matrix where the wisp and spark layers do not interact",
              "Separate update loops so wisps and sparks never run in one step",
              "Spawning sparks only in places that no wisp can ever reach",
            ],
            answer: 1,
            feedback: [
              "Special cases in code hide design rules and multiply over time.",
              "Correct: layers make the interaction rule visible data, and filtering skips the checks entirely.",
              "Separate loops do not express which categories interact.",
              "Limiting spawns constrains level design instead of stating the rule.",
            ],
            explain: "Collision layers and masks are a design tool: they state which categories interact and save work by filtering.",
          },
          {
            type: "scenario",
            scenario: "A bug appears somewhere in a 20,000-step replay. A check, \"is any wisp outside the arena?\", is reliable and stays true once the bug happens.",
            prompt: "What is the fastest way to find the first bad step?",
            options: [
              "Watch the replay at normal speed and note when it happens",
              "Bisect the steps, checking the midpoint of the remaining range each time",
              "Add more logging to every system and replay once again",
              "Run the replay again with a different seed to see whether it still happens",
            ],
            answer: 1,
            feedback: [
              "Watching is slow and easy to miss with many entities on screen.",
              "Correct: about 15 checks cover 20,000 steps, because each one halves the range.",
              "Logging everything creates a haystack to search through.",
              "A different seed produces a different run, so it no longer reproduces this bug.",
            ],
            explain: "With a reliable, monotonic check, binary search finds the first bad step in a logarithmic number of tries.",
          },
          {
            type: "debug",
            language: "javascript",
            prompt: "Replays of this spawner never match the original run. Click the line that breaks determinism.",
            code: `function createSpawner(seed, tuning) {
  const rand = mulberry32(seed);
  return function spawn(arena) {
    const x = arena.minX + rand() * arena.width;
    const y = arena.minY + Math.random() * arena.height;
    return { x, y, value: tuning.sparkValue };
  };
}`,
            answerLine: 5,
            fix: "    const y = arena.minY + rand() * arena.height;",
            explain: "Math.random() cannot be seeded, so the y position differs on every run. Use the seeded generator for every gameplay random value.",
          },
          {
            type: "multi",
            prompt: "Which belong in a consent explanation before a playtest? Select all that apply.",
            options: [
              "What will be observed and recorded",
              "That the tester can stop at any time",
              "How the core mechanic works so they play correctly",
              "That the game is being tested, not the tester",
            ],
            answers: [0, 1, 3],
            feedback: [
              "Yes: consent needs to know what is recorded.",
              "Yes: participation must be voluntary.",
              "Explaining mechanics removes what you want to observe.",
              "Yes: it reduces pressure and makes behaviour more natural.",
            ],
            explain: "Consent covers what is recorded, the right to stop and the purpose, without teaching the game.",
          },
          {
            type: "short",
            prompt: "Explain why percentiles are more useful than averages when judging frame times, using an example.",
            modelAnswer: "Players feel individual slow frames as stutter, and an average hides them. A game might average 11 ms per frame, well within a 16.7 ms budget, yet one frame in a hundred takes 42 ms. The 99th percentile shows that spike, and counting frames over budget shows how often it happens, so you know to look at what runs in those frames.",
            keyPoints: [
              "Stutter comes from individual slow frames",
              "Averages hide occasional spikes",
              "A high percentile or over-budget count reveals them",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Lantern Drift: a tunable, accessible arena game",
    brief: `Build **Lantern Drift**, a small original browser game that brings the whole course together, plus the two documents a real team would produce around it.

In Lantern Drift, the player carries a lantern through dark arenas, gathering drifting sparks to keep the light alive. Light is everything: it is the score, the health and the cost of the one special ability, a light pulse that makes nearby shadow wisps flee. Wisps wander, sense the lantern, telegraph a charge and chase, and flee when pulsed or after touching the lantern. Each arena has a spark goal; reach it to clear the arena, or let the light run out and lose.

You may change names, art and details as long as the game stays your own invention and meets the requirements. Build it with HTML, Canvas 2D and plain JavaScript modules, with no libraries and no downloaded assets: draw with shapes and generate sound with the Web Audio API. Serve the folder with a local web server while you work, because module scripts do not load from \`file://\` addresses. If you have not written browser code before, begin with the starter at the end of this brief.

Keep gameplay logic separate from the browser:

- **Pure modules** (no DOM): the fixed-step simulation, the wisp state machine, the input buffer, the tuning table and its validation, collision helpers, arena data, and a seeded random number generator. Test these with Node's built-in test runner (\`node --test\`).
- **Browser modules**: input and remapping, menus, rendering, audio, the game loop and local storage.

Alongside the game, write a **one-page design document** (experience goal, three pillars, core loop, mechanics table with tuned values, wisp state diagram, the three arenas and their teaching purpose, accessibility features, and what telemetry you record) and a **playtest report** from at least two sessions with people who have not seen the game, using the method from Module 6.

### Browser starter

These five files run as they are: a lantern you can move, a dash key that beeps, and a reduced-motion setting on M that is saved and announced. Copy them, check that they work, then replace the parts one by one.

**\`index.html\`**: the page, with a canvas and a live region (\`role="status"\`)

\`\`\`html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Lantern Drift</title>
  <link rel="icon" href="data:,">
</head>
<body>
  <canvas id="game" width="640" height="360" role="img" aria-label="Lantern Drift arena"></canvas>
  <p id="status" role="status"></p>
  <script type="module" src="src/main.js"></script>
</body>
</html>
\`\`\`

**\`package.json\`**: tells Node that the \`.js\` files are modules

\`\`\`json
{ "private": true, "type": "module", "scripts": { "test": "node --test" } }
\`\`\`

**\`src/actions.js\`**: a pure module

\`\`\`javascript
// Pure module: no DOM, so Node can test it.
export function actionFor(bindings, code) {
  for (const action of Object.keys(bindings)) {
    if (bindings[action].includes(code)) return action;
  }
  return null;
}
export function isHeld(bindings, heldCodes, action) {
  return bindings[action].some((code) => heldCodes.has(code));
}
\`\`\`

**\`test/actions.test.js\`**: its tests; run \`node --test\` in the project folder

\`\`\`javascript
import test from "node:test";
import assert from "node:assert/strict";
import { actionFor, isHeld } from "../src/actions.js";

const bindings = { left: ["ArrowLeft", "KeyA"], dash: ["Space"] };

test("a key code finds its action", () => {
  assert.equal(actionFor(bindings, "Space"), "dash");
  assert.equal(actionFor(bindings, "KeyZ"), null);
});
test("either bound key counts as held", () => {
  assert.equal(isHeld(bindings, new Set(["KeyA"]), "left"), true);
  assert.equal(isHeld(bindings, new Set(), "left"), false);
});
\`\`\`

**\`src/main.js\`**: settings, sound, input, drawing and the loop

\`\`\`javascript
import { actionFor, isHeld } from "./actions.js";

// Settings: defaults first, then whatever the player saved last time.
const SAVE_KEY = "lantern-drift-settings";
const defaults = {
  reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
  volume: 0.5,
  bindings: {
    left: ["ArrowLeft", "KeyA"], right: ["ArrowRight", "KeyD"],
    up: ["ArrowUp", "KeyW"], down: ["ArrowDown", "KeyS"],
    dash: ["Space"], toggleMotion: ["KeyM"],
  },
};
function loadSettings() {
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(SAVE_KEY));
  } catch {
    // The save is damaged, so the defaults below are used.
  }
  const result = { ...defaults, bindings: { ...defaults.bindings } };
  for (const key of Object.keys(defaults)) {
    if (key !== "bindings" && typeof saved?.[key] === typeof defaults[key]) result[key] = saved[key];
  }
  // Merge action by action, so an old save cannot hide an action you add later.
  for (const action of Object.keys(defaults.bindings)) {
    const codes = saved?.bindings?.[action];
    if (Array.isArray(codes)) result.bindings[action] = codes;
  }
  return result;
}
const settings = loadSettings();
function saveSettings() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(settings));
  } catch {
    announce("Settings could not be saved");
  }
}

// Live region: screen readers read out new text in a role="status" element.
const statusLine = document.getElementById("status");
function announce(text) {
  statusLine.textContent = text;
}

// Sound: browsers keep audio silent until the player presses a key or clicks.
let audio = null;
function startAudio() {
  if (!audio) audio = new AudioContext();
  if (audio.state === "suspended") audio.resume();
}
function beep(frequency, seconds) {
  if (!audio) return;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(settings.volume * 0.2, audio.currentTime);
  gain.gain.linearRampToValueAtTime(0, audio.currentTime + seconds);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + seconds);
}

// Input: key events only record what happened. The simulation reads it per step.
const heldCodes = new Set();
let presses = [];
window.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const action = actionFor(settings.bindings, event.code);
  if (!action) return;
  event.preventDefault(); // stops Space and the arrow keys scrolling the page
  startAudio();
  if (event.repeat) return; // holding a key sends repeated keydown events
  heldCodes.add(event.code);
  presses.push(action);
});
window.addEventListener("keyup", (event) => heldCodes.delete(event.code));
window.addEventListener("blur", () => heldCodes.clear());

// Simulation: replace this with your own pure module.
const STEP = 1 / 60;
const state = { x: 320, y: 180, stepCount: 0 };
function update(dt) {
  const held = (action) => (isHeld(settings.bindings, heldCodes, action) ? 1 : 0);
  const dx = held("right") - held("left");
  const dy = held("down") - held("up");
  const len = Math.max(1, Math.hypot(dx, dy)); // diagonal is no faster than straight
  state.x = Math.min(630, Math.max(10, state.x + (dx / len) * 160 * dt));
  state.y = Math.min(350, Math.max(10, state.y + (dy / len) * 160 * dt));
  state.stepCount += 1;
  for (const action of presses) {
    if (action === "dash") {
      beep(440, 0.12);
      announce("Dash pressed");
    }
    if (action === "toggleMotion") {
      settings.reducedMotion = !settings.reducedMotion;
      saveSettings();
      announce("Reduced motion " + (settings.reducedMotion ? "on" : "off"));
    }
  }
  presses = [];
}

// Drawing: clear the canvas, then draw everything again from the state.
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
function render() {
  ctx.fillStyle = "#10131f";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const flicker = settings.reducedMotion ? 0 : Math.sin(state.stepCount / 12) * 4;
  ctx.fillStyle = "rgba(255, 210, 120, 0.25)";
  ctx.beginPath();
  ctx.arc(state.x, state.y, 60 + flicker, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffd278";
  ctx.beginPath();
  ctx.arc(state.x, state.y, 10, 0, Math.PI * 2);
  ctx.fill();
}

let last = null;
let accumulator = 0;
function frame(now) {
  if (last !== null) accumulator += Math.min((now - last) / 1000, 0.25);
  last = now;
  while (accumulator >= STEP) {
    update(STEP);
    accumulator -= STEP;
  }
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
\`\`\`

To serve the folder, you can run \`python3 -m http.server 8000\` in it and visit \`http://localhost:8000\`. Two things to know as you extend it:

- \`matchMedia("(prefers-reduced-motion: reduce)")\` supplies only the default. Once the player has saved a setting, the saved value wins. If you change a default and see no effect, run \`localStorage.clear()\` in the browser console.
- Build menus from HTML buttons and inputs placed over the canvas. They get keyboard focus and screen reader support from the browser. While a menu is open, stop the game's \`keydown\` handler from acting on keys, or Space will dash instead of pressing the focused button.`,
    requirements: [
      "The simulation runs on a fixed timestep with an accumulator and a frame-time clamp; gameplay code never uses the frame's elapsed time, Math.random or wall-clock time.",
      "A seeded PRNG drives all gameplay randomness, and the same seed with the same per-step inputs reproduces a run exactly (shown by a test or a replay).",
      "Wisps are controlled by a table-driven finite state machine with at least wander, chase and flee states, enter and exit actions, and a readable telegraph before a chase begins.",
      "Three hand-designed arenas are defined as data (for example text grids) and follow an introduce, test, combine progression; an automated check confirms every spawn point is reachable from the start.",
      "All tunable values live in a tuning table that is validated at load against a schema of ranges and at least three cross-value invariants, applied to the merged base and arena layers.",
      "Dash (or an equivalent action) uses an input buffer with expiry and consumption, so a press slightly before the cooldown ends still fires exactly once.",
      "Screens use a pushdown stack: pause freezes the simulation, Settings opens from pause and Back returns to exactly where the player was; destructive actions ask for confirmation with the safe choice focused.",
      "Accessibility settings include remappable controls with conflict handling, reduced motion, reduced flashing (full-screen flashes otherwise limited to three per second), adjustable screen shake, high contrast, sound volume, captions for informative sounds and an assist mode that slows game speed; essential information never relies on colour alone.",
      "Menus are fully keyboard operable with a clearly visible focus indicator, and settings apply immediately and are saved locally.",
      "Local-only telemetry records a minimal set of events, can be switched off, and is shown on a screen where the player can read and clear it.",
      "Pure logic modules have automated tests that pass with node --test, and the game loads in a browser with no console errors.",
    ],
    milestones: [
      {
        id: "design-and-prototype",
        title: "Design document and feel prototype",
        description: "Write the first version of the one-page design document and build a grey-box feel prototype: a lantern that accelerates, drifts and stops, with movement values you can change while playing.",
        checks: [
          "The design document states a testable experience goal and three pillars that could each reject an idea",
          "The prototype exposes acceleration, drag and maximum speed for live tuning, and the chosen values are recorded with a reason",
        ],
      },
      {
        id: "deterministic-core",
        title: "Deterministic simulation core",
        description: "Move the prototype into a pure simulation module with a fixed-step accumulator, seeded randomness, sparks, light drain and the win and lose conditions.",
        checks: [
          "A Node test runs the simulation twice with the same seed and inputs and gets identical snapshots",
          "Changing the display refresh rate does not change how far the lantern moves in one second, and after a long stall the game slows rather than jumping",
        ],
      },
      {
        id: "wisps-and-arenas",
        title: "Wisp state machine and arenas as data",
        description: "Implement the wisp FSM from a transition table, add the telegraph, and define three arenas as data with a reachability check.",
        checks: [
          "Tests send event sequences to the FSM and check states and the enter/exit log",
          "The F3 (or similar) debug overlay shows each wisp's state and sense radius",
          "The reachability test passes for all three arenas and fails if you wall off a spark",
        ],
      },
      {
        id: "tuning-and-feel",
        title: "Tuning table, buffering and juice",
        description: "Move every gameplay number into a validated tuning table with invariants, add the buffered dash and the pulse, and add trauma-based shake and impact feedback driven by settings.",
        checks: [
          "Validation fails loudly when the wisp chase speed is above the lantern's maximum speed, and when drag stops the lantern reaching that maximum",
          "A dash pressed shortly before the cooldown ends fires once when it ends; a much earlier press does not",
          "Shake magnitude uses trauma squared and drops to zero with reduced motion",
        ],
      },
      {
        id: "menus-and-accessibility",
        title: "Menus, settings and accessibility",
        description: "Add title, pause, settings, controls, results and confirmation screens on a pushdown stack, with every accessibility setting from the requirements.",
        checks: [
          "The whole game can be started, paused, configured and quit using only the keyboard",
          "Rebinding an action to a key already in use resolves the conflict and announces it",
          "A greyscale screenshot still distinguishes sparks, wandering wisps and charging wisps",
        ],
      },
      {
        id: "telemetry-and-playtest",
        title: "Local telemetry and playtesting",
        description: "Add the local telemetry log and its viewing screen, run at least two playtests with the session plan from Module 6, and write the playtest report with prioritised findings and the changes you made.",
        checks: [
          "The telemetry screen lists recent entries and Clear log empties it after confirmation",
          "The playtest report records consent (including a parent's or guardian's for any child), observations, open debrief answers and at least three prioritised findings",
          "At least one tuning or design change is traced from a finding to a value in the tuning table",
        ],
      },
    ],
    testCases: [
      {
        name: "Deterministic replay",
        steps: "Run the simulation in Node with seed 1234 and a recorded list of 900 per-step inputs, twice. Then run it once with seed 999.",
        expected: "The two seed-1234 snapshots are identical; the seed-999 snapshot differs.",
      },
      {
        name: "Frame-rate independence",
        steps: "Advance the stepper with 16 frames of 0.0625 s, and separately with 4 frames of 0.25 s, using a 0.125 s step.",
        expected: "Both run exactly 8 simulation steps; one 10-second frame is clamped and runs only the steps allowed by the clamp.",
      },
      {
        name: "Telegraph then chase",
        steps: "Place a wisp 100 px from the lantern while it is wandering and advance one step, then keep stepping.",
        expected: "The wisp enters chase, stands still with spikes for the telegraph time while a rising sound plays, then moves towards the lantern.",
      },
      {
        name: "Buffered dash",
        steps: "Dash, then press dash again 0.05 s before the cooldown ends and step for 0.2 s. Repeat with a press 0.5 s before the cooldown ends.",
        expected: "The first early press produces exactly one dash when the cooldown ends; the much earlier press expires and produces none.",
      },
      {
        name: "Invalid tuning",
        steps: "Add an arena override that sets the wisp chase speed to 240 while the lantern's maximum speed is 220, then load the arena.",
        expected: "Validation reports the failed invariant and the game refuses to start that arena in development.",
      },
      {
        name: "Pause stack and Back",
        steps: "During play press Esc, open Settings, change High contrast, press Esc twice.",
        expected: "The stack goes playing, paused, settings, paused, playing; the simulation step count does not advance while paused; high contrast is applied immediately and saved.",
      },
      {
        name: "Remap conflict",
        steps: "In Controls, bind Light pulse to Space, which is currently Dash.",
        expected: "Pulse uses Space, Dash moves to the old pulse key, no key is bound to two actions, and the change is announced in a live region.",
      },
      {
        name: "Flashing and motion settings",
        steps: "With Reduce flashing on, let wisps touch the lantern several times in quick succession; then turn Reduced motion on and touch again.",
        expected: "No full-screen flash appears with Reduce flashing on (an outline cue appears instead); with flashing allowed, flashes never exceed three in any second; with Reduced motion on, the camera does not shake.",
      },
      {
        name: "Telemetry is local and clearable",
        steps: "Play an arena, open the Telemetry log, then choose Clear log and confirm.",
        expected: "Entries show type, step, arena and light with no personal data; after confirming, the log is empty and stays empty after a reload.",
      },
    ],
    rubric: [
      {
        criterion: "Design intent and documentation",
        levels: {
          excellent: "The one-page document states a testable goal and pillars that visibly shaped decisions; arenas, tuning and features trace back to them, and the document matches the build.",
          proficient: "The document covers goal, pillars, loop, mechanics and arenas, and most decisions can be traced to it.",
          developing: "The document is vague or out of date, or the game's features do not relate to the stated goal.",
        },
      },
      {
        criterion: "Gameplay architecture",
        levels: {
          excellent: "Fixed-step deterministic simulation, table-driven FSM with enter/exit actions, event-driven side effects and pure modules with no DOM access; replays reproduce runs exactly.",
          proficient: "Fixed step and FSM are in place and logic is mostly separate from the browser; determinism holds for normal play.",
          developing: "Gameplay depends on frame time or Math.random, modes are tracked with loose booleans, or logic and drawing are mixed.",
        },
      },
      {
        criterion: "Tuning, balance and level design",
        levels: {
          excellent: "All gameplay values are in a validated table with meaningful invariants; arenas follow introduce, test, combine and pass reachability checks; tuning changes are justified by playtest evidence.",
          proficient: "Most values are in a validated table and arenas escalate sensibly, with a reachability check.",
          developing: "Numbers are scattered in code, validation is missing, or arenas have no clear progression.",
        },
      },
      {
        criterion: "Game feel and feedback",
        levels: {
          excellent: "Confirmation, consequence, telegraph and status feedback are all present and readable; buffered input and trauma-based juice feel responsive and respect player settings.",
          proficient: "Feedback covers the main events and input feels fair; juice is tunable.",
          developing: "Actions lack feedback, telegraphs are unreadable, or input feels dropped.",
        },
      },
      {
        criterion: "Accessibility and UX",
        levels: {
          excellent: "Every required setting works and is saved; remapping handles conflicts; menus are keyboard operable with visible focus and safe Back; no essential information relies on colour alone.",
          proficient: "Most required settings work and menus are usable by keyboard, with minor gaps.",
          developing: "Several required settings are missing or menus cannot be used without a mouse.",
        },
      },
      {
        criterion: "Testing, telemetry and playtesting",
        levels: {
          excellent: "Unit tests cover the pure modules and pass; telemetry is minimal, local, viewable and clearable; the playtest report shows consent, neutral method, prioritised findings and changes made.",
          proficient: "Core modules are tested, telemetry is local and clearable, and at least two playtests are reported with findings.",
          developing: "Tests are missing or failing, telemetry is unclear about what it stores, or playtests are unreported.",
        },
      },
    ],
    estimatedMinutes: 1800,
    stretch: [
      "Add an interpolated renderer that draws between the previous and current simulation states using the accumulator's alpha.",
      "Save the seed and per-step inputs of every run so a failed arena can be replayed exactly from the results screen.",
      "Add adaptive difficulty that adjusts wisp chase speed between arenas using a rolling window, a dead band and clamps, with an on/off setting.",
      "Add gamepad support through the Gamepad API, using the same action bindings.",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario: "In an invented courier game, the loop is \"pick up -> deliver -> earn coins\", and coins buy cosmetic hats only. Testers enjoy the first ten deliveries, then stop.",
        prompt: "What is the most likely weakness in the loop?",
        options: [
          "The deliveries are too short to feel satisfying in themselves",
          "The reward never feeds back into the next delivery, so repetitions do not change",
          "The hats are not expensive enough to feel like real goals",
          "There are too few hat designs available in the shop to buy",
        ],
        answer: 1,
        feedback: [
          "Length was not the reported problem; enjoyment faded with repetition.",
          "Correct: coins do not change routes, tools or choices, so every loop is the same as the last.",
          "Raising prices delays the moment players notice, but the loop still does not change.",
          "More hats are more content, not a change to the loop.",
        ],
        explain: "Loops keep pulling when each repetition differs because the reward feeds a decision in the next cycle.",
      },
      {
        type: "single",
        prompt: "Which MDA layer does \"players start saving their light pulses for the last arena\" describe?",
        options: ["Mechanics", "Dynamics", "Aesthetics", "Tuning"],
        answer: 1,
        feedback: [
          "A mechanic would be a rule, such as how much light a pulse costs.",
          "Correct: it is behaviour that emerges when the rules meet player choices.",
          "Aesthetics would be the feeling, such as tension or relief.",
          "Tuning is the values of mechanics, not a layer of MDA.",
        ],
        explain: "Dynamics are patterns of play that emerge from mechanics and player input over time.",
      },
      {
        type: "fill",
        prompt: "Three or four short phrases that name qualities the game must protect, and that can reject feature ideas, are called design ____.",
        accept: ["pillars", "pillar"],
        explain: "Design pillars act as a filter: each should be specific enough to say no to some ideas.",
      },
      {
        type: "multi",
        prompt: "Which are telegraphs? Select all that apply.",
        options: [
          "A floor tile cracks and shimmers a second before collapsing",
          "A chime plays when a spark is collected",
          "A wisp pulls back and grows spikes before charging",
          "The score counter pops when it increases",
        ],
        answers: [0, 2],
        feedback: [
          "Yes: it warns of an event before it happens.",
          "This confirms a consequence after the fact.",
          "Yes: it warns of the charge in advance.",
          "This is consequence or status feedback.",
        ],
        explain: "Telegraphs come before the event and give the player time to react.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "Players report that the camera shakes forever after a big hit. Click the faulty line.",
        code: `function updateShake(state, dt, settings) {
  state.trauma = Math.min(1, state.trauma);
  state.trauma = Math.max(0, state.trauma + settings.decay * dt);
  if (settings.reducedMotion) return { x: 0, y: 0 };
  const m = settings.maxOffset * state.trauma * state.trauma;
  return { x: noise() * m, y: noise() * m };
}`,
        answerLine: 3,
        fix: "  state.trauma = Math.max(0, state.trauma - settings.decay * dt);",
        explain: "Decay must subtract. Adding decay * dt keeps trauma pinned at the clamp of 1, so shake never ends.",
      },
      {
        type: "single",
        prompt: "A jump pressed 0.1 s after walking off a ledge should still work. What provides this?",
        options: ["An input buffer", "Coyote time", "Hit-stop", "Interpolation"],
        answer: 1,
        feedback: [
          "A buffer forgives early presses before the action is possible.",
          "Correct: coyote time keeps jumping available briefly after leaving the ground.",
          "Hit-stop is an impact freeze.",
          "Interpolation affects drawing between steps.",
        ],
        explain: "Coyote time forgives late presses after leaving a ledge; buffering forgives early presses.",
      },
      {
        type: "scenario",
        scenario: "An assist preset raises the dash buffer to 0.7 s, while the base table's dash cooldown is 0.6 s. Each table passes its own schema check, but a second press just after a dash now fires another dash that nobody wanted.",
        prompt: "What should catch this before a playtest?",
        options: [
          "A rule that each value must be a positive number of seconds",
          "An invariant checked on the merged tables: dash buffer below dash cooldown",
          "A warning sentence in the assist preset's description text",
          "Running a playtest early with the assist preset turned on by default",
        ],
        answer: 1,
        feedback: [
          "Both values are positive already; a per-value check does not compare them.",
          "Correct: cross-value rules on the final merged values encode the design intent.",
          "Text does not prevent an invalid configuration.",
          "A playtest would find it eventually, but more expensively than an automatic check.",
        ],
        explain: "Validate the merged result with invariants that express design rules, not just per-value ranges.",
      },
      {
        type: "code",
        language: "javascript",
        prompt: "Complete the walk-and-subtract drop picker so zero-weight entries are never returned.",
        code: "roll -= e.weight;\nif (roll ____ 0) return e.id;",
        accept: ["<"],
        explain: "Returning when the roll goes strictly below zero skips entries whose weight is zero.",
      },
      {
        type: "single",
        prompt: "Why does adaptive difficulty need a dead band between its thresholds?",
        options: [
          "To keep the difficulty level within its minimum and maximum",
          "To stop the level flipping up and down when performance hovers near a threshold",
          "To make sure enough samples exist before any adjustment happens",
          "To hide the adaptation from players so it feels natural",
        ],
        answer: 1,
        feedback: [
          "That is the job of clamps.",
          "Correct: a gap where nothing changes gives stability.",
          "That is the minimum sample guard.",
          "Hiding adaptation is discouraged; transparency is better.",
        ],
        explain: "Clamps, sample guards and dead bands each solve a different problem in adaptive systems.",
      },
      {
        type: "order",
        prompt: "A new level teaches wind gusts with the introduce, test, combine, twist pattern. Order its rooms.",
        items: [
          "A gust pushes the lantern across an empty, walled room",
          "A gust blows across the path to a spark, with no other threat",
          "Gusts cross the patrol of a wisp the player already knows how to dodge",
          "A gust now carries the lantern over a gap it could not cross before",
        ],
        explain: "The empty room introduces gusts safely, the spark tests them where they matter a little, the familiar wisp combines them with a known idea, and the gap twists a hazard into a tool.",
      },
      {
        type: "multi",
        prompt: "Which are basic accessibility features this course expects in a small game? Select all that apply.",
        options: [
          "Remappable controls with conflict detection",
          "Options to reduce or remove shake and flashing",
          "Information conveyed by colour alone for a cleaner look",
          "Captions for sounds that carry gameplay information",
        ],
        answers: [0, 1, 3],
        feedback: [
          "Yes: remapping is a basic motor recommendation.",
          "Yes: motion and flash options protect players who are affected by them.",
          "Colour-only meaning excludes many players.",
          "Yes: important sounds need a visual equivalent.",
        ],
        explain: "Remapping, motion and flash options, colour-independent cues and captions are baseline expectations.",
      },
      {
        type: "fill",
        prompt: "In the browser, the KeyboardEvent property that identifies the physical key, suitable for bindings, is ____.",
        accept: ["code", "KeyboardEvent.code", "event.code", "e.code"],
        explain: "KeyboardEvent.code identifies the physical key position, so bindings survive layout and modifier changes; show the player a readable label separately.",
      },
      {
        type: "debug",
        language: "javascript",
        prompt: "This loop is meant to run a fixed-step simulation. Click the line that makes gameplay depend on frame rate.",
        code: `function frame(now) {
  const frameTime = Math.min((now - last) / 1000, 0.25);
  last = now;
  accumulator += frameTime;
  while (accumulator >= STEP) {
    update(frameTime);
    accumulator -= STEP;
  }
  render(accumulator / STEP);
  requestAnimationFrame(frame);
}`,
        answerLine: 6,
        fix: "    update(STEP);",
        explain: "Each update must receive the fixed STEP. Passing frameTime reintroduces a variable timestep inside the fixed loop.",
      },
      {
        type: "scenario",
        scenario: "The settings screen is opened from pause. Pressing Back from settings takes the player to the title screen and loses the arena in progress.",
        prompt: "Which design fixes this?",
        options: [
          "Ask for confirmation each time Back is pressed on the settings screen",
          "Use a screen stack: Back pops to pause",
          "Remove the Back action from the settings screen entirely",
          "Auto-save the arena every time the settings screen is opened",
        ],
        answer: 1,
        feedback: [
          "A confirmation adds friction but still sends the player to the wrong place.",
          "Correct: a pushdown stack returns to exactly the state underneath.",
          "Players need a predictable way back.",
          "Saving hides the symptom; Back still goes to the wrong screen.",
        ],
        explain: "A pushdown stack makes Back consistent and preserves the paused game underneath.",
      },
      {
        type: "single",
        prompt: "Why should emit iterate over a copy of the listener list?",
        options: [
          "Copying makes each listener run faster during an emit",
          "A listener that unsubscribes mid-emit would otherwise cause the next one to be skipped",
          "It lets listeners receive the payload in reverse order",
          "It prevents listeners from changing the payload object",
        ],
        answer: 1,
        feedback: [
          "Copying adds a small cost; it is about correctness, not speed.",
          "Correct: removing from the live array shifts later entries past the loop index.",
          "Order is unchanged by copying.",
          "A shallow copy of the listener list does nothing to protect the payload.",
        ],
        explain: "Iterating a snapshot keeps each emit stable even if subscriptions change during it.",
      },
      {
        type: "multi",
        prompt: "A replay no longer matches after a change. Which could have introduced nondeterminism? Select all that apply.",
        options: [
          "A new Math.random() call in spawning code",
          "Timing a menu animation with performance.now()",
          "Using the frame's elapsed time inside update",
          "A cosmetic effect drawing from the shared gameplay generator",
        ],
        answers: [0, 2, 3],
        feedback: [
          "Yes: it cannot be seeded, so spawns differ.",
          "Menu animation is presentation; it does not change the simulation.",
          "Yes: gameplay now depends on frame timing.",
          "Yes: extra draws shift the gameplay random sequence.",
        ],
        explain: "Unseeded randomness, variable dt in gameplay and shared generators all break replays; presentation timing does not.",
      },
      {
        type: "order",
        prompt: "Order these steps for investigating a reported stutter.",
        items: [
          "Reproduce the stutter with a recorded replay",
          "Time each system and compare it with its budget",
          "Change the system that is most over budget",
          "Replay and measure again to confirm the improvement",
        ],
        explain: "Reproduce first, then measure, change one thing, and verify with the same replay.",
      },
      {
        type: "short",
        prompt: "Describe how you would collect telemetry for a playtest of a small browser game in a way that respects players.",
        modelAnswer: "Record only events that answer the session's design questions, such as touches, time per arena and settings changed, with no names or free text. Store the log locally in the browser, explain in plain words what is recorded, show it on a screen the player can open, and provide a button to clear it. Let players turn telemetry off without affecting play, and get consent before a session.",
        keyPoints: [
          "Minimal data tied to design questions, no personal details",
          "Stored locally, explained clearly",
          "Player can view and clear the log",
          "Optional, with consent",
        ],
      },
    ],
  },
};

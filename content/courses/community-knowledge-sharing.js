export default {
  id: "community-knowledge-sharing",
  version: 1,
  status: "published",
  code: "DFA-0797",
  track: "Learning Community Leadership",
  title: "Community Knowledge Sharing",
  subtitle: "Capture, organise and keep alive what your community knows",
  summary:
    "Stop answering the same questions forever. Capture what your learning community knows, organise it so people can find it, invite members to contribute, keep it current and use it to learn together.",
  description: `Every learning community knows far more than it has written down. The answer to the setup question lives in a chat thread from last spring. The reason the group meets on Tuesdays lives in one organiser's head. The trick for explaining recursion lives in the way one mentor talks. When those people are busy, move on or burn out, the knowledge goes with them, and newcomers start asking the same questions all over again.

This course is about knowledge management for learning communities: study groups, clubs, cohorts, open-source projects, university societies and workplace learning circles. You will start by diagnosing how communities lose knowledge, using ideas such as the bus factor, tacit and explicit knowledge, and communities of practice. You will then learn to capture knowledge as it is created, through session notes, decision logs and FAQ entries, and to structure it so people can find it, applying the Diátaxis framework to community documentation.

The second half turns to people and time. You will design low-barrier ways for members to contribute, give credit fairly, review contributions kindly and treat curation as a form of moderation. You will set up ownership, review cycles and archiving so the knowledge base stays trustworthy, and you will use shared knowledge for learning, through study guides, peer explanations and retrieval practice. Two short JavaScript exercises show how simple scripts can help, by spotting likely duplicate questions and stale entries.

The capstone is a knowledge base plan with seed content for a real or realistic community: a structure, a contribution guide, at least five seed entries, an ownership and review schedule, and a test in which a newcomer tries to find answers on their own.`,
  school: "education",
  level: "intermediate",
  audience:
    "Organisers, moderators, mentors and active members of study groups, clubs, cohorts, open-source projects and workplace learning communities who want their community's knowledge to be easy to find, easy to add to and still accurate next year.",
  updated: "2026-12",
  tags: [
    "knowledge management",
    "knowledge base",
    "faq",
    "documentation",
    "diataxis",
    "bus factor",
    "tacit knowledge",
    "community of practice",
    "decision log",
    "session notes",
    "contribution guide",
    "curation",
    "wiki",
    "retrieval practice",
    "dfa-0797",
    "learning community leadership",
  ],
  skills: [
    "Diagnose how and where a community is losing knowledge",
    "Capture knowledge through session notes, decision logs and FAQ entries",
    "Structure community documentation with Diátaxis and task-based information architecture",
    "Design low-barrier contribution paths with fair credit and kind review",
    "Set up ownership, review cycles and archiving so content stays trustworthy",
    "Turn shared knowledge into study guides and retrieval practice",
  ],
  objectives: [
    "Explain why learning communities lose knowledge, using the bus factor, tacit and explicit knowledge, and communities of practice",
    "Capture knowledge as it is created, using session notes, decision logs and FAQ entries written from contribution templates",
    "Organise a community knowledge base by reader need, using Diátaxis, clear navigation and names that match how members search",
    "Design contribution paths that newcomers can use, with fair attribution, kind review and consistent curation",
    "Plan ownership, review cycles, change notes and archiving so that members can trust what they find",
    "Use a knowledge base for learning together through study guides, peer explanations and retrieval practice",
  ],
  prerequisites: {
    courses: ["welcoming-new-learners"],
    knowledge: [
      "Some experience of taking part in, or helping to run, a learning community",
      "Comfort editing a shared document, wiki or similar tool",
      "Two optional exercises use basic JavaScript (arrays, objects and functions); you can skip them and still complete the course",
    ],
  },
  resources: [
    { title: "Knowledge management (Wikipedia)", url: "https://en.wikipedia.org/wiki/Knowledge_management", note: "Overview of the field, including the distinction between tacit and explicit knowledge" },
    { title: "Community of practice (Wikipedia)", url: "https://en.wikipedia.org/wiki/Community_of_practice", note: "Groups who share a concern or craft and learn together by doing it, as described by Lave and Wenger" },
    { title: "Bus factor (Wikipedia)", url: "https://en.wikipedia.org/wiki/Bus_factor", note: "The idea of measuring how many people a project depends on before it stalls" },
    { title: "Diátaxis", url: "https://diataxis.fr/", note: "Daniele Procida's framework of four documentation types: tutorials, how-to guides, reference and explanation" },
    { title: "Wiki (Wikipedia)", url: "https://en.wikipedia.org/wiki/Wiki", note: "History and characteristics of wikis, the collaboratively edited websites many communities use for shared knowledge" },
    { title: "Best Practices for Maintainers (Open Source Guides)", url: "https://opensource.guide/best-practices/", note: "Practical advice for open-source maintainers, including writing down processes and decisions" },
    { title: "GitHub Discussions documentation", url: "https://docs.github.com/en/discussions", note: "Official documentation for GitHub Discussions, a forum feature that some communities use for questions and answers" },
    { title: "Testing effect (Wikipedia)", url: "https://en.wikipedia.org/wiki/Testing_effect", note: "Background on retrieval practice: recalling information tends to strengthen memory more than rereading it" },
    { title: "Spaced repetition (Wikipedia)", url: "https://en.wikipedia.org/wiki/Spaced_repetition", note: "Background on reviewing material at increasing intervals" },
  ],
  glossary: [
    { term: "Knowledge management", definition: "The practices a group uses to create, capture, organise, share and maintain what its members know." },
    { term: "Knowledge base", definition: "An organised, searchable collection of a community's shared knowledge, such as guides, answers, decisions and reference pages." },
    { term: "Tacit knowledge", definition: "Know-how that people use but find hard to put into words, such as judging when a question is ready to ask." },
    { term: "Explicit knowledge", definition: "Knowledge that can be written down and passed on in words, numbers or diagrams, such as a meeting time or a setup command." },
    { term: "Bus factor", definition: "The number of people who would have to become unavailable before a project or community could no longer carry on. Also called the truck factor." },
    { term: "Community of practice", definition: "A group of people who share a concern or craft and learn to do it better by interacting regularly." },
    { term: "Decision log", definition: "A dated record of decisions a group has made, with the context, the options considered and the reasons for the choice." },
    { term: "FAQ entry", definition: "A single question and answer, written in the asker's words, with an owner and a last-reviewed date." },
    { term: "Diátaxis", definition: "A documentation framework by Daniele Procida with four types: tutorials, how-to guides, reference and explanation." },
    { term: "Information architecture", definition: "The way content is organised, labelled and linked so that people can find what they need." },
    { term: "Findability", definition: "How easily a person can locate a piece of information, by browsing or by searching in their own words." },
    { term: "Single source of truth", definition: "The one agreed place where a fact is maintained, which other pages link to rather than copy." },
    { term: "Contribution path", definition: "The sequence of ways a member can add to shared knowledge, from reporting a problem to owning a section." },
    { term: "Curation", definition: "Deciding what goes into a shared collection, how it is organised, and what is merged, revised, archived or removed." },
    { term: "Steward", definition: "The person or role responsible for keeping a section of the knowledge base accurate and for helping others contribute to it." },
    { term: "Review cycle", definition: "A planned interval or trigger at which content is checked and either confirmed, updated or archived." },
    { term: "Stale content", definition: "Content that was once accurate but no longer matches how things are, often without anything to warn the reader." },
    { term: "Change note", definition: "A short record of what changed in a piece of content, when, why and by whom." },
    { term: "Retrieval practice", definition: "Learning by recalling information from memory, for example by answering questions, rather than by rereading it." },
  ],
  modules: [
    {
      id: "why-communities-lose-knowledge",
      title: "Why communities lose knowledge",
      summary: "How knowledge leaks out of learning communities, why it collects in a few people, and why some of it can never be fully written down.",
      lessons: [
        {
          id: "the-repeated-question-problem",
          title: "When the same question keeps coming back",
          objectives: [
            "Recognise the common symptoms of knowledge loss in a learning community",
            "Explain why chat-based communities lose answers even when people are helpful",
            "Treat repeated questions as evidence of a specific gap rather than as a nuisance",
          ],
          body: `Every learning community has a question it answers every week. "Where is the link for tonight?" "How do I install the editor?" "Do I need to finish the reading before the session?" Someone kind answers it each time. Then the answer scrolls out of sight, and next week a different newcomer asks again.

That loop is the most visible sign that a community is losing knowledge. Knowledge sharing is the work of breaking it: capturing what the community learns, putting it where people can find it, and keeping it true.

## What knowledge loss looks like

Knowledge loss is rarely dramatic. It shows up as small, familiar frustrations:

- **The same questions come back.** Each answer is helpful, but none of them lasts.
- **"Ask Sam."** One person is the only route to certain answers, and everyone waits for them.
- **Answers disagree.** Two members give different instructions, and the newcomer has no way to tell which is current.
- **Decisions get remade.** The group argues again about something it settled last term, because nobody remembers why.
- **Documents exist but nobody trusts them.** The setup guide is two versions out of date, so people ask in chat instead.
- **Knowledge leaves with people.** When an organiser steps back, the group discovers how much only they knew.

## Why chat swallows knowledge

Most learning communities now run on chat: a group chat, a forum, a server with channels, or a mix. Chat is excellent for what is happening now. It is fast, friendly and low effort. It is poor at remembering.

Messages scroll away. Search often works only on exact words, so a newcomer who types "setup" won't find the thread titled "install help". Answers sit inside long conversations with jokes and corrections around them, so even when you find the thread you must read all of it to work out the final answer. Some of the best answers are sent in private messages and are never seen by anyone else. And an answer that was right in March may be wrong by September, with nothing to warn the reader.

Some free plans also hide or delete older messages, so check your platform's retention settings before you rely on its history.

None of this is anyone's fault. Chat was not designed to be a library.

## The hidden costs

Lost knowledge costs more than the minute it takes to answer again.

For **askers**, it means waiting, guessing and sometimes feeling like a burden. A newcomer who senses that people are tired of their question may stop asking at all, which undermines the psychological safety that learning depends on.

For **helpers**, it means answering the same thing over and over. That work tends to fall on the same few generous people, and it is a quiet route to fatigue.

For the **community**, it means inconsistent advice, decisions that never stay made, and a growing dependence on whoever happens to remember.

## Repeated questions are data

A common reaction to repeated questions is to scold: "Please search before asking." That puts the cost on the person least able to bear it, and it misreads the signal. A repeated question tells you that one of four things is true:

| What you see | Likely gap | A first response |
|---|---|---|
| Nobody has ever written the answer down | **Missing** | Write a short entry the next time you answer |
| The answer exists, but people can't find it | **Unfindable** | Rename it in the asker's words and link it from where they look |
| The answer exists, but people don't believe it | **Untrusted** | Check it, add a "last reviewed" date and an owner |
| People find the answer but still ask | **Unclear** | Rewrite it, or add an example or a picture |

Each repeat is free research into what your knowledge base is missing.

:::example Illustrative scenario: Keiko's cohort channel
Keiko, a fictional teaching assistant on a twelve-week coding bootcamp, notices that the cohort channel gets the same three questions every Monday: how to submit the weekly project, where the recordings are, and how to reset the practice database. She starts a simple log and records each repeat for three weeks.

The log shows something she had not expected. The submission instructions already exist, in the course handbook, but they are on page fourteen under the heading "Assessment logistics". Nobody looks there. The recordings question has no written answer at all, and the database answer exists only in a thread from the previous cohort.

She fixes the three gaps differently: a pinned "How do I submit my project?" link for the unfindable one, a new short entry for the missing one, and an updated, dated version of the old thread for the third. The Monday questions drop to the occasional genuinely new one. One fix doesn't hold at first: the pinned link drops out of view whenever someone pins a newer message, and the submission question returns until Keiko adds the link to the channel description as well.
:::

## Template: a repeated question log

\`\`\`text
Repeated question log for [community name]      Kept by: [name]

Date | Question, in the asker's words | Where asked | Answer exists? (yes/no/where) | Gap type (missing / unfindable / untrusted / unclear) | Action taken
---- | ------------------------------ | ----------- | ----------------------------- | ---------------------------------------------------- | ------------
\`\`\`

Keep it for a few weeks before acting. Patterns matter more than single cases.

## Common mistakes

- **Blaming askers for not searching.** If the answer were easy to find, they would have found it. Fix the gap, not the person.
- **Assuming the problem is always a missing page.** Often the answer exists but is unfindable, untrusted or unclear. Writing another page makes things worse.
- **Answering faster instead of capturing.** Quick replies feel helpful, but they keep the loop going. Each time you answer, ask whether the answer should outlive the conversation.

:::key Every repeat is a clue
A repeated question means the answer is missing, unfindable, untrusted or unclear. Work out which, then fix that gap.
:::`,
          keyTerms: [
            { term: "Knowledge loss", definition: "The gradual disappearance of what a community knows, as answers scroll away, documents go stale and people move on." },
            { term: "Knowledge base", definition: "An organised, searchable collection of a community's shared knowledge." },
            { term: "Knowledge gap", definition: "A specific reason a member cannot get an answer from shared knowledge: it is missing, unfindable, untrusted or unclear." },
          ],
          exercise: {
            type: "reflect",
            title: "Diagnose and fix the gap",
            prompt: `Here are six rows from a study group's repeated-question log. For each row, name the gap (missing, unfindable, untrusted or unclear), say what evidence in the row points to it, and write the one fix you would make first.

1. "Where do we get a library guest pass?" Nobody remembers it ever being written down.
2. "How do I submit my project?" The answer is in the handbook under "Assessment logistics".
3. "Is the setup guide still right?" Members skip the guide and ask in chat instead.
4. "How do I open a pull request?" Members read the entry, then still ask.
5. "What time is the Thursday session?" The time appears in four places, two of them wrong.
6. "Can I bring a friend?" Asked twice; the answer is in a pinned message from last year.`,
            guidance: `A strong answer:

- **Uses the evidence in each row**, not just a label: "nobody remembers writing it" points to missing; "in the handbook under a different heading" points to unfindable.
- **Matches the fix to the gap**: write what is missing; rename, retitle or link what is unfindable; check and date what is untrusted; rewrite or add an example where it is unclear.
- **Notices mixed cases**, such as row 5, where duplicates make the answer untrusted and the fix is one home for the fact.

Model answer (one way to do it):

1. Missing (no record exists). Write a short FAQ entry with the steps, in the asker's words.
2. Unfindable (exists, wrong words and place). Retitle it "How do I submit my project?", add "submit" phrasings and link it from the start-here page.
3. Untrusted (people avoid it). Review the guide, fix what is wrong and show a last-reviewed date and owner.
4. Unclear (found but not followed). Rewrite with numbered steps and one worked example, then watch someone use it.
5. Untrusted because of copies. Make the schedule page the single home and replace the other copies with links.
6. Unfindable (buried in an old pin). Harvest it into an FAQ entry with a review date, and update the pin to link to it.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "In a university study group's chat, a member posts: \"Third time this week someone has asked where the past papers are. Can we just pin a message telling people to search before they ask?\"",
              prompt: "What is the most useful response?",
              options: [
                "Agree, and add that repeat questions will be deleted from the channel from now on",
                "Agree, and ask everyone to search the chat history before posting a question",
                "Suggest checking whether the past-papers answer exists and where, then pinning or linking it in the words people actually use",
                "Suggest the member answers each repeat question privately by direct message",
              ],
              answer: 2,
              feedback: [
                "Deleting questions punishes the people the community most needs to help, and it teaches newcomers that asking is risky.",
                "If searching worked, people would already have found it. The repeats suggest the answer is missing or hard to find, so a search rule puts the burden on askers.",
                "Correct: the repeats point to a gap. Find out whether the answer is missing or unfindable, then fix that.",
                "Private answers are invisible to everyone else, so the question will keep coming back.",
              ],
              explain: "Repeated questions show a gap in the community's knowledge. Diagnose and fix the gap instead of putting the burden on askers.",
            },
            {
              type: "single",
              prompt: "Why is a busy group chat, on its own, a poor place to keep a community's knowledge?",
              options: [
                "Because chat platforms delete old messages, so the answers are soon lost",
                "Because answers scroll away, search needs exact words, and nothing flags an outdated answer",
                "Because chat answers come from peers rather than experts, so readers have no reason to trust them",
                "Because chat answers are less accurate than written guides, which several people check before publishing",
              ],
              answer: 1,
              feedback: [
                "Not all platforms delete messages quickly, though some free plans hide or remove older history. The deeper problem is that even kept answers are hard to find and may silently go stale.",
                "Correct: chat is built for the present conversation, not for finding and trusting answers later.",
                "Peers often give excellent answers. The problem is not who answered but that the answer is hard to find later and nothing shows whether it is still true.",
                "Chat answers can be just as accurate. The problem is that they are hard to find and may silently go stale.",
              ],
              explain: "Chat is good for now and poor at remembering: answers scroll away, are hard to search and are buried in conversation.",
            },
          ],
          takeaways: [
            "Repeated questions, \"ask Sam\", conflicting answers and remade decisions are all signs of knowledge loss.",
            "Chat is good for the present conversation but poor at keeping answers findable and current.",
            "Each repeated question shows that an answer is missing, unfindable, untrusted or unclear, and each gap needs a different fix.",
          ],
          resources: [
            { title: "Knowledge management (Wikipedia)", url: "https://en.wikipedia.org/wiki/Knowledge_management", note: "Overview of how organisations capture, share and maintain knowledge" },
          ],
        },
        {
          id: "bus-factor-and-knowledge-concentration",
          title: "Bus factor: when knowledge lives in one person",
          objectives: [
            "Explain the bus factor and why knowledge concentrates in a few people",
            "Map who holds which knowledge in a community and spot single points of failure",
            "Choose humane ways to spread knowledge without blaming the people who hold it",
          ],
          body: `Ask any long-running community who knows how the booking system works, who can fix the chat bot, or who remembers why the group switched from weekly to fortnightly sessions. Very often the answer to all three is the same person.

Software developers have a blunt name for this risk: the **bus factor**, sometimes called the truck factor. It is the number of people who would have to become suddenly unavailable before a project could no longer carry on. The image is grim on purpose, but the everyday reasons are ordinary: a new job, a new baby, exams, illness, burnout or simply losing interest. A bus factor of one means the community depends on a single person for something that matters.

## Why knowledge concentrates

Nobody plans a bus factor of one. It grows for understandable reasons.

- **Founders know everything by default.** The people who started the group set up every tool and made every early decision.
- **Asking the expert is efficient.** In the short term, it is faster to ask the person who knows than to write it down.
- **Being needed feels good.** Helpful people enjoy helping, and answering questions is a real contribution. That is a strength, not a flaw.
- **Writing feels like extra work.** People who carry the most knowledge are usually the busiest, so they have the least time to record it.

The result is a community that works smoothly until the day it suddenly doesn't.

## What concentration costs

When knowledge lives in one person, everyone else waits for them. Newcomers learn that some questions can only be answered on certain days. The expert becomes a bottleneck and often a tired one, which makes them more likely to step back. And when they do step back, the community discovers gaps nobody knew were there.

There is a subtler cost too. When only one person understands why things are done a certain way, nobody else can question or improve those decisions. Knowledge concentration quietly turns into power concentration, even when nobody intends it.

## Mapping knowledge risk

You cannot reduce a risk you have not seen. A **knowledge map** is a simple table: list the things your community needs to know or do, then note who can do each one and whether it is written down anywhere useful. You are looking for rows where only one person is listed and nothing is written. Those are your single points of failure.

Keep the map about tasks and topics, not about people's worth. "Only Dana can renew the room booking" is a fact about the community's design, not a criticism of Dana.

## Spreading knowledge humanely

The aim is not to make experts less important. It is to make the community less fragile. Practical ways to raise the bus factor include:

1. **Write while you answer.** When the expert answers a question, someone else turns the answer into a short entry and asks them to check it.
2. **Pair and shadow.** A second person does the task alongside the expert, then does it themselves with the expert watching.
3. **Rotate recurring jobs.** Booking the room, running the session or updating the schedule passes between two or three people.
4. **Keep shared access.** Accounts, passwords and admin rights are held by at least two trusted people through the platform's own sharing features, never by posting passwords in documents.
5. **Celebrate handovers.** Thank people publicly for teaching a task, not only for doing it.

As a rule of thumb, raising the bus factor from one to two is the biggest single improvement. Going from two to three matters less.

:::example Illustrative scenario: Rafael and the release checklist
Rafael, a fictional volunteer, has published every release of a small open-source teaching library for three years. Only he knows the order of the steps, which account the package is published from and what to check afterwards. When he mentions he will be offline for a month, the other contributors realise nobody else can publish the fix that a teacher has been waiting for.

They agree a plan before he leaves. Rafael talks through the next release on a video call while Ifeoma, another contributor, writes each step into a checklist. Ifeoma then does the following release herself, with Rafael available on chat, and adds the two steps they had both forgotten to mention. Publishing rights are shared between three maintainers through the package registry's own team settings. The bus factor for releases moves from one to three, and Rafael enjoys his month offline.
:::

## Template: a knowledge risk map

\`\`\`text
Knowledge risk map for [community name]     Date: [date]

Task or topic             | Who can do or explain it | Written down? Where?    | Risk (high if one person and not written)
------------------------- | ------------------------ | ----------------------- | -----------------------------------------
Book the meeting room     | [names]                  | [link or "no"]          |
Run a session             | [names]                  | [link or "no"]          |
Admin rights on chat      | [names]                  | n/a (access, not notes) |
Why we meet fortnightly   | [names]                  | [link or "no"]          |

Next step for each high-risk row: [pair / write / rotate / share access]
\`\`\`

## Common mistakes

- **Framing it as a problem person.** The expert is usually the community's most generous member. The problem is the design, so fix the design.
- **Trying to document everything at once.** Start with the high-risk rows: one person, nothing written, and something that matters.
- **Sharing passwords in a document.** Spreading knowledge must not weaken security. Use the platform's own ways to give a second person access.

:::key Aim for two
Find the tasks and topics that only one person knows, and get each to at least two people or one trustworthy written record.
:::`,
          keyTerms: [
            { term: "Bus factor", definition: "The number of people who would have to become unavailable before a project or community could no longer carry on." },
            { term: "Single point of failure", definition: "A task or piece of knowledge that depends on one person or one thing, so the whole community stalls if it is lost." },
            { term: "Knowledge map", definition: "A table listing what a community needs to know or do, who can do it and whether it is written down." },
          ],
          exercise: {
            type: "reflect",
            title: "Map your community's knowledge risks",
            prompt: `Choose a learning community you belong to or help run. If you don't have one, use a club, class or team you know well.

1. List at least six tasks or topics the community depends on, including at least one "why" (the reason for a decision), not only "how" tasks.
2. For each, note who can do or explain it and whether it is written down anywhere useful.
3. Mark the rows with a bus factor of one. Choose the two that would hurt most if that person disappeared for a month, and say why.
4. For each of those two, propose a specific way to raise the bus factor, and how you would raise it with the person concerned.`,
            guidance: `A strong answer:

- **Covers a realistic spread of knowledge**, including practical tasks (booking, access, running sessions) and reasons behind decisions, which are easy to forget.
- **Is specific about where things are written**, such as "pinned message in #general, last updated a year ago", not just "yes".
- **Prioritises by impact**, explaining what would actually stop or go wrong for members if the knowledge were lost.
- **Proposes concrete methods** such as pairing on the next occurrence, writing while answering, rotating the task or sharing access through the platform.
- **Is respectful of the expert**, framing the conversation as making the community less fragile and easing their load, not as a criticism.
- **Keeps security in mind**, never suggesting that passwords be written into shared notes.

Worked example (a library coding club, shortened):

| Task or topic | Who can do or explain it | Written down? |
|---|---|---|
| Booking the room | Priya | No |
| Resetting student accounts | Mr Okafor | No |
| Running a session | Priya, Tom, Ade | Yes, session guide |
| Why we meet on Tuesdays | Priya | No |
| Posting session notes | Rotating note-taker | Yes, template |
| Ordering the end-of-year prizes | Tom | Partly, an old email |

Bus factor of one: booking, account resets, why Tuesdays, prizes. Highest impact: account resets (no session can start without them) and booking (losing the room stops everything). Plan: Ade does the next two resets alongside Mr Okafor, writes the steps as they go and gets her own admin access; Tom books the room with Priya next month and adds the steps to the how-to guides. Raise it with each person as a favour to the club, not a criticism: "If you were ill, could someone else do this?"`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A school coding club's teacher-sponsor, Mr Okafor, is the only person who knows how to reset student accounts on the practice platform. He is going on a term-long secondment next month.",
              prompt: "Which plan best raises the bus factor for this task?",
              options: [
                "Ask Mr Okafor to put his administrator password in the club's shared notes so a colleague can log in as him",
                "Ask Mr Okafor to write a full manual of everything he knows about the club and the platform before he leaves",
                "Have a colleague do the next resets with him, writing steps as they go, and give them their own access",
                "Ask Mr Okafor to stay reachable by email during his secondment so he can talk someone through each reset",
              ],
              answer: 2,
              feedback: [
                "Sharing a password in notes creates a security risk, and the colleague still has no access of their own. Give a second person their own access through the platform.",
                "A full manual is a huge job with little time left. Focus on the high-risk task and learn it by doing it together.",
                "Correct: pairing, writing as you go and shared access move the task from one person to two.",
                "Remote help keeps him as the only route in: every reset waits for him, he may be busy on secondment, and nobody else learns the task.",
              ],
              explain: "Raise the bus factor for the high-risk task by pairing, writing it down during real use and giving a second person proper access.",
            },
            {
              type: "single",
              prompt: "Why does a bus factor of one matter even if the expert has no plans to leave?",
              options: [
                "Because experts tend to give inconsistent answers to the same question",
                "Because everyone waits for that person, they can become overloaded, and nobody else can question or improve what they alone understand",
                "Because an expert's answers are usually too advanced for newcomers to follow",
                "Because documents are more dependable than people, so the community should rely on documents instead",
              ],
              answer: 1,
              feedback: [
                "The issue is not consistency. Even the most consistent expert becomes a bottleneck: everyone waits for them, they get overloaded and nobody else can check their thinking.",
                "Correct: concentration creates bottlenecks, overload and hidden decisions, not only risk on departure.",
                "Many experts explain well. The problem is depending on one person, not how they explain: the aim is to spread their knowledge.",
                "Asking a person is often the best way to learn. The risk is when only one person can be asked, not asking people as such.",
              ],
              explain: "Knowledge concentration causes waiting, overload and decisions nobody else can examine, long before anyone leaves.",
            },
          ],
          takeaways: [
            "The bus factor is the number of people a community could lose before it stalls; a bus factor of one is a single point of failure.",
            "Knowledge concentrates for understandable reasons, so treat it as a design problem, not a person problem.",
            "Map tasks and topics, find the ones held by one person with nothing written, and pair, write, rotate or share access to raise them to at least two.",
          ],
          resources: [
            { title: "Bus factor (Wikipedia)", url: "https://en.wikipedia.org/wiki/Bus_factor", note: "Origin and meaning of the term" },
            { title: "Succession planning (Wikipedia)", url: "https://en.wikipedia.org/wiki/Succession_planning", note: "The wider practice of preparing others to take over important roles" },
          ],
        },
        {
          id: "tacit-and-explicit-knowledge",
          title: "Tacit knowledge, explicit knowledge and communities of practice",
          objectives: [
            "Distinguish tacit from explicit knowledge with examples from learning communities",
            "Explain how communities of practice hold knowledge in shared ways of working",
            "Choose suitable ways to share each kind of knowledge, including when writing is not enough",
          ],
          body: `Not everything a community knows can be written down in a tidy paragraph. Some knowledge is easy to state: the session starts at 18:00 UTC, the repository is at this address, the room is on the second floor. Other knowledge is harder: how to tell when a beginner is about to give up, how to phrase a code review so it encourages rather than stings, when to stop debugging and ask for help. Good knowledge sharing treats these two kinds differently.

## Explicit and tacit knowledge

**Explicit knowledge** can be expressed in words, numbers or diagrams and passed on in that form. Schedules, setup steps, room bookings, reading lists and decisions all fall here. If you write it down clearly, someone else can use it.

**Tacit knowledge** is know-how that people use without being able to fully explain. The philosopher and chemist Michael Polanyi argued, in *The Tacit Dimension* (1966), that we know more than we can tell: a cyclist cannot list the adjustments that keep them upright, but they make them all the same. In a learning community, tacit knowledge includes the judgement experienced members use when they read an error message, the sense of how much help to give a struggling learner, and the feel of a good study session.

The line between the two is not fixed. Some tacit knowledge can be partly drawn out with the right questions or a worked example. Some explicit knowledge is useless without tacit skill: a checklist for reviewing code helps, but it does not make someone a good reviewer.

## Communities of practice

Jean Lave and Etienne Wenger introduced the term **community of practice** in *Situated Learning* (1991). Wenger developed the idea in *Communities of Practice* (1998), and Etienne and Beverly Wenger-Trayner later summed it up as groups of people who share a concern or a passion for something they do and learn how to do it better as they interact regularly. Wenger described three parts: a shared **domain** (what members care about), a **community** (their relationships) and a shared **practice** (the ways of doing things they build up together).

Much of a community's practice is tacit. It lives in how members talk through problems, the stories they retell, the shortcuts they share and the standards they hold each other to. Newcomers pick it up by being close enough to watch and take part, which is why [Welcoming New Learners](#/course/welcoming-new-learners) stresses real, small contributions at the edge of the community.

So a community's knowledge is never only in its documents. It is also in its people and in the way they work together.

## How knowledge moves

The knowledge management researchers Ikujiro Nonaka and Hirotaka Takeuchi, in *The Knowledge-Creating Company* (1995), proposed a widely cited model of how knowledge moves between tacit and explicit forms. Its four conversions are a useful lens, even though real communities are messier than any model:

| Conversion | From → to | In a learning community |
|---|---|---|
| Socialisation | Tacit → tacit | Pairing, shadowing, working on problems side by side |
| Externalisation | Tacit → explicit | Thinking aloud, worked examples that show the reasoning, stories turned into guidance |
| Combination | Explicit → explicit | Organising notes into guides, linking entries, building a study guide |
| Internalisation | Explicit → tacit | Practising from a guide until the skill becomes your own |

The practical lesson is that writing is only one of four routes. A knowledge base handles combination well and helps with externalisation. Socialisation and internalisation need people and practice.

## Sharing each kind well

For explicit knowledge, write it down once, put it where people look and keep it current. Most of this course is about doing that well.

For tacit knowledge, combine methods:

- **Make reasoning visible.** Ask experienced members to think aloud while they solve a problem, and record the reasoning, not only the steps.
- **Capture worked examples with commentary.** "Here is the error, here is what I noticed first, here is why I ignored the scary part."
- **Create chances for socialisation.** Pair programming, joint marking, shadowed facilitation and open office hours let judgement pass between people.
- **Write heuristics, not rules.** "If you've been stuck for twenty minutes without new information, ask" is honest about being a rule of thumb.

:::example Illustrative scenario: Ngozi's maths drop-in
Ngozi, a fictional coordinator, runs a peer-led maths support drop-in at a university library. Experienced tutors are excellent at spotting the misconception behind a student's wrong answer, but new tutors find this hard, and the tutor handbook only lists topics.

Ngozi tries two things. First, after each session, one experienced tutor writes up a single "diagnosis story": the wrong answer, what they suspected, the question they asked to test it and what they found. These go into a shared collection organised by topic. Second, each new tutor shadows an experienced one for two sessions before tutoring alone.

The stories help new tutors recognise patterns faster. But the tutors say the shadowing taught them more about *how* to ask without making a student feel judged, which the written stories could not quite capture.
:::

## Template: a worked example with reasoning

\`\`\`text
Worked example: [short title]        Shared by: [name]   Date: [date]

Situation: [what the learner or member was trying to do]
What I noticed first: [the clue, and why it caught my attention]
What I suspected: [my hypothesis]
How I checked: [the question I asked or the test I ran]
What I found: [the real cause]
What I would tell someone new: [one heuristic, stated as a rule of thumb]
\`\`\`

## Common mistakes

- **"If it isn't written down, it doesn't exist."** Some of a community's most valuable knowledge lives in practice. Protect the chances for people to learn from each other directly.
- **Expecting documents to replace mentoring.** Guides support judgement, but judgement grows through practice and feedback.
- **Treating tacit knowledge as unteachable.** It can be partly drawn out through stories, think-alouds and worked examples with reasoning.

:::key Write what you can, share the rest in practice
Explicit knowledge belongs in the knowledge base. Tacit knowledge also needs pairing, shadowing and examples that show the reasoning.
:::`,
          keyTerms: [
            { term: "Tacit knowledge", definition: "Know-how that people use but find hard to put into words." },
            { term: "Explicit knowledge", definition: "Knowledge that can be written down and passed on in words, numbers or diagrams." },
            { term: "Community of practice", definition: "A group who share a concern or craft and learn to do it better by interacting regularly, with a shared domain, community and practice." },
          ],
          exercise: {
            type: "classify",
            title: "Tacit or explicit?",
            prompt: "Sort each piece of community knowledge by its main character. Is it mostly explicit (it can be written down and used directly) or mostly tacit (it is mainly learned through practice and example)?",
            categories: ["Mostly explicit", "Mostly tacit"],
            items: [
              { text: "The study room's booking reference and opening hours", category: "Mostly explicit" },
              { text: "The command that installs the project's dependencies", category: "Mostly explicit" },
              { text: "Why the group chose to meet fortnightly instead of weekly", category: "Mostly explicit" },
              { text: "Sensing when a quiet member is confused rather than just thinking", category: "Mostly tacit" },
              { text: "Phrasing a code review comment so it encourages rather than discourages", category: "Mostly tacit" },
              { text: "Judging how much of a hint to give a learner who is stuck", category: "Mostly tacit" },
            ],
            explain:
              "Facts, commands and recorded reasons can be written down and used directly. Judgements about people and timing are mostly tacit: written heuristics help, but they are learned mainly by practice, example and feedback.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "An open-source project's experienced reviewers give thoughtful, encouraging feedback. New reviewers tend to be either too harsh or too vague. The project already has a written review checklist.",
              prompt: "What is the best next step?",
              options: [
                "Make the checklist longer and more detailed, adding a specific rule for every situation reviewers might face so nobody has to rely on judgement",
                "Ask new reviewers to reread the checklist and pass a short quiz on it before they review anyone's work",
                "Pair new reviewers with experienced ones on real reviews, and share a few annotated example reviews",
                "Remove the checklist, since written guidance cannot help with tacit skills such as tone",
              ],
              answer: 2,
              feedback: [
                "A longer checklist adds explicit rules, but the gap is judgement, which rules alone don't teach.",
                "A quiz checks that they know the explicit rules, but the gap is judgement about tone, which grows through practice alongside experienced reviewers.",
                "Correct: pairing passes judgement on directly, and annotated examples make some of the reasoning explicit.",
                "The checklist still helps. Tacit skills need written support plus practice, not one or the other.",
              ],
              explain: "Tacit skills such as tone in review grow through practice alongside experienced people, supported by examples that show the reasoning.",
            },
            {
              type: "single",
              prompt: "In Nonaka and Takeuchi's model, turning an experienced member's think-aloud explanation into a written worked example is an example of which conversion?",
              options: [
                "Socialisation (tacit to tacit)",
                "Externalisation (tacit to explicit)",
                "Combination (explicit to explicit knowledge)",
                "Internalisation (explicit to tacit)",
              ],
              answer: 1,
              feedback: [
                "Socialisation happens through shared experience, such as pairing, without writing anything down.",
                "Correct: drawing out know-how into words and examples is externalisation.",
                "Combination reorganises knowledge that is already explicit, such as merging notes into a guide.",
                "Internalisation is when someone practises from explicit material until it becomes their own skill.",
              ],
              explain: "Externalisation turns tacit know-how into explicit form, for example through think-alouds and annotated worked examples.",
            },
          ],
          takeaways: [
            "Explicit knowledge can be written down and used directly; tacit knowledge is know-how that is hard to put into words.",
            "In a community of practice, much knowledge lives in shared ways of working, not only in documents.",
            "Use the knowledge base for explicit knowledge, and pairing, shadowing and annotated worked examples for tacit knowledge.",
          ],
          resources: [
            { title: "Community of practice (Wikipedia)", url: "https://en.wikipedia.org/wiki/Community_of_practice", note: "Domain, community and practice" },
            { title: "Situated learning (Wikipedia)", url: "https://en.wikipedia.org/wiki/Situated_learning", note: "Further reading: the theory that learning happens through taking part in real activity" },
            { title: "Lave and Wenger (1991), Situated Learning: Legitimate Peripheral Participation", url: "https://doi.org/10.1017/CBO9780511815355", note: "Cambridge University Press. The book that introduced communities of practice" },
            { title: "Wenger (1998), Communities of Practice: Learning, Meaning, and Identity", url: "https://doi.org/10.1017/CBO9780511803932", note: "Cambridge University Press. Domain, community and practice in depth" },
            { title: "Wenger-Trayner and Wenger-Trayner (2015), Introduction to communities of practice", url: "https://www.wenger-trayner.com/introduction-to-communities-of-practice/", note: "The authors' own short overview, including the later definition used in this lesson" },
            { title: "Nonaka and Takeuchi (1995), The Knowledge-Creating Company", url: "https://doi.org/10.1093/oso/9780195092691.001.0001", note: "Oxford University Press. The source of the four knowledge conversions" },
            { title: "Polanyi (1966), The Tacit Dimension", url: "https://press.uchicago.edu/ucp/books/book/chicago/T/bo6035368.html", note: "University of Chicago Press edition. The origin of \"we can know more than we can tell\"" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A library-based adult learners' group keeps getting asked how to connect to the library's guest wi-fi. The answer is in a welcome leaflet under the heading \"Facilities\", which is given out at the front desk. Members search the group chat for \"wifi\" and find nothing.",
            prompt: "Which kind of gap does this show, and what is the most useful fix?",
            options: [
              "Missing: write a new, detailed wi-fi guide and post it in the chat",
              "Untrusted: ask the library to confirm the leaflet is accurate",
              "Unclear: rewrite the leaflet's wi-fi instructions with numbered steps and screenshots",
              "Unfindable: put the answer where members look, titled in their words, such as a pinned \"How do I get on the wi-fi?\"",
            ],
            answer: 3,
            feedback: [
              "The answer already exists. Writing another one risks two versions drifting apart.",
              "Nothing suggests people doubt the leaflet; they simply never see it.",
              "Nothing suggests people find the answer and can't follow it.",
              "Correct: the answer exists but is not where or as people look for it. Link or pin it in their words.",
            ],
            explain: "When an answer exists but people search for it in a different place or with different words, the gap is findability.",
          },
          {
            type: "multi",
            prompt: "Which of these are signs that a community is losing knowledge? Select all that apply.",
            options: [
              "Members disagree about which textbook to use next term",
              "The group reopens a debate it settled last term because nobody remembers the reasons",
              "Newcomers are told \"ask Priya\" for anything about the booking system",
              "Two members give different setup instructions and nobody knows which is current",
              "The chat is very busy, with hundreds of messages most days",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No: disagreeing about a new choice is normal. Loss shows when a settled debate is reopened because the reasons were forgotten.",
              "Yes: forgotten reasons lead to decisions being remade.",
              "Yes: a single person as the only route to an answer is a bus factor of one.",
              "Yes: conflicting answers show that nobody maintains one trusted version.",
              "No: a busy chat shows an active community. Volume alone doesn't show loss; remade decisions, single points of failure and conflicting answers do.",
            ],
            explain: "Remade decisions, single-person dependence and conflicting answers all show knowledge that is not being captured or maintained.",
          },
          {
            type: "fill",
            prompt: "The number of people who would have to become suddenly unavailable before a project could no longer carry on is called its bus ____.",
            accept: ["factor", "factors", "bus factor", "truck factor"],
            explain: "The bus factor, also called the truck factor, measures how many people a project depends on.",
          },
          {
            type: "single",
            prompt: "A volunteer says: \"Our expert answers everything brilliantly, so we don't need to write anything down.\" What is the strongest reply?",
            options: [
              "Written documents are a more dependable source of answers than any one expert, however good",
              "Written answers are more accurate than spoken ones, even from an expert",
              "Until the expert is busy or gone, everyone waits, and nobody else can check their decisions",
              "The expert should step back from answering questions for a term and let other members take over",
            ],
            answer: 2,
            feedback: [
              "Documents can go stale too, and asking a person is often the best way to learn. The risk is that only one person can answer.",
              "Spoken answers can be just as accurate, and asking a person is often more helpful. The risk is when only one person can answer.",
              "Correct: concentration creates waiting, overload and decisions nobody else can examine, as well as the risk of departure.",
              "Withholding help hurts learners and doesn't move the knowledge anywhere. Spread it through pairing and writing instead.",
            ],
            explain: "Even a brilliant expert becomes a bottleneck and a single point of failure if nobody else holds what they know.",
          },
          {
            type: "order",
            prompt: "Put these steps for reducing knowledge risk in a sensible order.",
            items: [
              "List the tasks and topics the community depends on",
              "Note who can do or explain each one and whether it is written down",
              "Mark the rows held by one person with nothing written",
              "Choose the few high-risk rows that would hurt most if lost",
              "Pair, write, rotate or share access to get each of those to at least two people",
            ],
            explain: "You map the knowledge, find the single points of failure, prioritise by impact and then spread the most important ones.",
          },
          {
            type: "short",
            prompt: "A new organiser wants to \"document everything\" about how your peer tutoring scheme works so that it never depends on individuals again. Explain why documents alone will not be enough, using the ideas of tacit knowledge and communities of practice, and say what you would add.",
            modelAnswer:
              "Some of what makes the tutoring scheme work is explicit and should be written down, such as schedules, booking steps and the reasons behind decisions. But much of it is tacit: knowing how much help to give, spotting a misconception, phrasing feedback kindly. In a community of practice that know-how lives in shared ways of working and passes between people through practice. Documents can capture some of it as worked examples and heuristics, but not all. So alongside the documents I would add shadowing and pairing for new tutors, occasional think-aloud sessions, and annotated examples that show the reasoning, not only the steps.",
            keyPoints: [
              "Distinguishes explicit knowledge, which can be documented, from tacit know-how, which is hard to write down",
              "Explains that in a community of practice much knowledge lives in shared practice and passes between people",
              "Notes that writing can capture some tacit knowledge through examples and heuristics, but not all",
              "Proposes socialisation methods such as shadowing, pairing or think-alouds alongside documents",
            ],
          },
        ],
      },
    },
    {
      id: "capturing-knowledge",
      title: "Capturing knowledge",
      summary: "Catch knowledge as it is created: session notes people actually use, decision logs that remember why, and FAQ entries harvested from real answers.",
      lessons: [
        {
          id: "session-notes-people-use",
          title: "Session notes people actually use",
          objectives: [
            "Describe who session notes are for and what each reader needs from them",
            "Use a simple structure that captures decisions, answers, actions and open questions",
            "Take notes in a way that respects members' privacy and consent",
          ],
          body: `Many study groups take notes. Far fewer use them. Notes that nobody reads are usually written as a record of what was said, when what readers need is a record of what matters now. A little structure, a rotating note-taker and a predictable place to publish can turn notes into the raw material of a knowledge base.

## Who notes are for

Session notes have three readers, and it helps to picture them while writing:

1. **The member who missed the session.** They want to know what happened, what was decided and whether there is anything they need to do before next time.
2. **The group a month from now.** They want to remember what they agreed and why, and which questions were left open.
3. **A newcomer next year.** They will never read this week's notes, but they will benefit from the answers and decisions that are pulled out of them into the knowledge base.

A transcript serves none of them well. It buries the three decisions that matter among forty minutes of discussion.

## A shape that works

Most useful notes have the same few sections, with the most important at the top:

- **Decisions.** What the group agreed, in one sentence each.
- **Actions.** Who will do what, by when.
- **Answers worth keeping.** Explanations, fixes or tips that came up and will be useful again.
- **Open questions.** Things nobody could answer yet, so they are not forgotten.
- **Links.** Slides, code, readings or recordings mentioned in the session.

Write in plain, complete sentences. "Agreed to move to the bigger room from March" is useful in six months. "Room: yes" is not.

## Roles and rhythm

Notes work best when taking them is a role, not a favour. Rotating the note-taker spreads the load and lets everyone practise summarising, which is itself a good way to learn. If your group has a written agreement, the note-taker role belongs in it alongside the facilitator and timekeeper.

Three habits make notes reliable:

- **The template is ready before the session starts**, in the shared place, so the note-taker isn't inventing a format while trying to listen.
- **Someone tidies the notes soon afterwards**, ideally the same day, while memory is fresh: moving decisions to the top, removing personal details the notes don't need, finishing half-sentences and adding links.
- **Notes are published in the same place every time**, with a link posted where members will see it. Notes saved in one person's private folder are a bus factor problem in disguise.

## Privacy and consent

Notes are shared documents, so treat what goes into them with care. Record ideas and decisions, not who struggled. "We worked through why the loop never ended" is enough; you don't need to name the person whose code it was. Leave out personal details people mention in passing, such as health, family circumstances or work problems, unless they ask for something to be noted.

If you record sessions, ask for consent first, explain where the recording will be kept, who can see it and how long it will be kept, and offer a way to take part without being recorded. Follow your organisation's policies on personal data, especially if members are young people. Collect only what the notes need.

## From notes to knowledge

Notes are a short-term record. Some of their contents deserve a longer life. A simple marker, such as "KB" at the start of a line, lets the note-taker flag answers and decisions worth keeping. Whoever looks after the knowledge base then harvests those lines into FAQ entries and decision log entries, which the next two lessons cover.

:::example Illustrative scenario: Dev's lunch-and-learn notes
Dev, a fictional analyst, organises a fortnightly lunch-and-learn where colleagues teach each other spreadsheet and data skills. For months the notes were long transcripts in Dev's own drive. Nobody else opened them, and the same formula questions came up again and again.

Dev moves the notes to a shared team folder with a one-page template: decisions, actions, answers worth keeping, open questions and links. The note-taker role rotates through a list. Each note-taker marks useful explanations with "KB", and Dev spends ten minutes after each session turning one or two of them into short entries in the team's knowledge base.

Within two months the knowledge base has a dozen entries that came straight from real questions, and colleagues who miss a session catch up in two minutes rather than not at all. Keeping the rota going is harder. By the third month two colleagues have quietly swapped their turns away, and Dev raises it at a team meeting. They agree to skip notes for informal sessions rather than let the whole rota lapse.
:::

## Template: session notes

\`\`\`text
[Group name] session notes        Date: [date]   Note-taker: [name]
Type: record (session notes)
Topic: [topic]                    Next session: [date, time, time zone]

Decisions
- [One sentence per decision]

Actions
- [Who] will [do what] by [when]

Answers worth keeping (mark KB if it should go in the knowledge base)
- KB: [question] -> [short answer, link if any]

Open questions
- [Question nobody could answer yet]

Links
- [Slides, code, readings, recording if members consented]
\`\`\`

## Common mistakes

- **Writing a transcript.** Capture decisions, actions, answers and open questions, not everything that was said.
- **One permanent note-taker.** It overloads one person and creates a single point of failure. Rotate the role.
- **Naming who struggled.** Record what the group learned, not who didn't know. Leave out personal details that aren't needed.
- **Notes in a private folder.** If members can't find the notes, they don't exist for them. Publish in the same shared place every time.

:::key Notes for the reader who wasn't there
Put decisions and actions first, capture answers worth keeping, respect privacy, rotate the role and publish in one predictable place.
:::`,
          keyTerms: [
            { term: "Session notes", definition: "A short shared record of a session's decisions, actions, useful answers, open questions and links." },
            { term: "Note-taker", definition: "The member responsible for capturing a session's notes, ideally a role that rotates." },
            { term: "Harvesting", definition: "Pulling answers and decisions worth keeping out of notes or chat into longer-lasting knowledge base entries." },
          ],
          exercise: {
            type: "order",
            title: "The note-taking routine",
            prompt: "Put these steps of a session note-taking routine in the order they should happen.",
            items: [
              "Copy the notes template into the shared folder before the session",
              "During the session, capture decisions, actions, answers worth keeping and open questions",
              "Straight afterwards, tidy the notes: decisions and actions first, personal details removed",
              "Publish the notes in the agreed place and post the link in the group chat",
              "Pass the lines marked KB to whoever maintains the knowledge base",
            ],
            explain:
              "The template is ready before the session, capture happens during it, and tidying (including removing personal details) happens while memory is fresh, before anything is published. Harvesting for the knowledge base comes last, from the finished, published notes.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "During a study session, a member mentions they've been struggling because of a health condition and asks how to catch up on the recursion exercises. The note-taker is unsure what to write.",
              prompt: "What should the notes say?",
              options: [
                "Record the member's name and condition, so organisers reading later know to offer extra support",
                "Leave the whole exchange out of the notes, because anything that began with a health disclosure is private",
                "Record the answer about catching up on recursion, without the member's name or health details",
                "Record everything exactly as said, since accuracy matters most in notes",
              ],
              answer: 2,
              feedback: [
                "Health details are personal data the notes don't need. If support is needed, that is a private conversation.",
                "The answer about catching up is useful to others and contains nothing private once the personal details are left out. Remove the details, not the knowledge.",
                "Correct: keep the knowledge that helps everyone and leave out personal details the notes don't need.",
                "Notes are not transcripts, and recording personal details in a shared document is not respectful or necessary.",
              ],
              explain: "Session notes capture knowledge that helps the group. Personal details that the notes don't need stay out.",
            },
            {
              type: "single",
              prompt: "Why do useful session notes usually put decisions and actions at the top?",
              options: [
                "Because absent members most need to know what was agreed and what they have to do",
                "Because decisions and actions matter more than the answers shared in a session",
                "Because the template puts them first, and a template's order should be kept for consistency",
                "Because it lets the note-taker write those parts first, while memory is fresh",
              ],
              answer: 0,
              feedback: [
                "Correct: putting the most important information first serves the absent member and the future group.",
                "Answers worth keeping and open questions matter too. Decisions and actions come first because the absent reader needs them most.",
                "Consistency helps, but the template's order exists for a reason: the reader who missed the session needs decisions and actions first.",
                "The order is for the reader, not the note-taker: the member who missed the session needs to know what was agreed and what to do.",
              ],
              explain: "Readers who weren't there need decisions and actions first; the rest supports them.",
            },
          ],
          takeaways: [
            "Session notes serve the absent member, the future group and, through harvesting, future newcomers.",
            "Capture decisions, actions, answers worth keeping, open questions and links, with the most important first.",
            "Rotate the note-taker role, publish in one shared place, and leave out personal details the notes don't need.",
          ],
        },
        {
          id: "decision-logs",
          title: "Decision logs: remembering why",
          objectives: [
            "Explain why recording the reasons behind decisions prevents both endless debate and blind tradition",
            "Decide which decisions are worth logging",
            "Write a decision log entry with context, options, reasons, status and a revisit date",
          ],
          body: `"Why do we do it this way?" is one of the most useful questions a newcomer can ask, and one of the hardest for a community to answer once the people who decided have moved on. A decision log keeps the answer. It is one of the cheapest and most valuable pieces of knowledge a community can maintain.

## What a decision log is

A decision log is a dated list of the significant decisions a group has made. Each entry records:

- **Context**: the problem or situation that needed a decision.
- **Options considered**: the main alternatives, briefly.
- **Decision**: what was chosen, in one or two sentences.
- **Reasons**: why this option won, including the trade-offs accepted.
- **How it was decided**: for example by consent at a meeting, by a vote or by the organising team.
- **Status**: proposed, accepted, or replaced by a later decision.
- **Revisit by**: a date or trigger for checking whether it still makes sense.

Software teams use a similar idea, often called architecture decision records, to explain why a system is built the way it is. The format transfers well to any community.

## Why the reasons matter most

Without recorded reasons, communities tend to fall into one of two traps.

The first is **endless relitigation**. Every new cohort reopens the same debate, because nobody can explain why the group settled it. Each round costs time and goodwill.

The second is **blind tradition**. Nobody remembers why a rule exists, so nobody dares change it, even when the original reason has disappeared. There is an old principle, sometimes called Chesterton's fence: before you remove a fence, find out why it was put up. A decision log tells you why the fence is there, which makes it easier both to keep it for good reasons and to remove it when those reasons no longer apply.

With the reasons written down, a challenge becomes a better question: "Have the reasons changed?" That is a conversation a community can actually have.

## What is worth logging

Not every choice deserves an entry. Log a decision when it:

- affects many members or how the community works;
- would be hard or costly to reverse;
- took a long discussion to reach;
- is likely to be questioned later, especially by newcomers.

Choosing a session time, adopting a code of conduct, moving platforms or changing how mentors are matched are all good candidates. Choosing this week's snacks is not.

## Writing a good entry

Keep entries short and neutral. A good entry can be read in a minute. Summarise the main concerns that were raised, including those of people who disagreed, without naming individuals unless they want to be named. Link to the full discussion if there is one.

Never rewrite history. When a decision changes, add a new entry that explains what changed and why, mark the old entry as replaced, and link the two. The trail of decisions is itself valuable knowledge.

## Using the log

A log only helps if people see it. Link entries from the pages they affect: the schedule page links to the decision about session times. Include the log in the handover pack for new organisers. Look through it at the start of each term, and check the entries whose revisit date has passed.

Most importantly, don't use the log to shut down discussion. "It's in the log, so it's settled" turns a memory aid into a wall. "Here's why we chose this; does that still hold?" keeps it a tool for thinking together.

:::example Illustrative scenario: Sione's robotics society
Sione, a fictional committee member of a university robotics society, joins a new committee that wants to stop streaming meetings online, because few people seem to use the stream. Before they vote, Sione checks the society's decision log.

The entry from two years earlier explains that hybrid meetings were introduced because several members commute long distances and two are carers who can rarely attend in person. It also notes that the stream was expected to have small numbers, and that this was accepted. The committee contacts members and finds those reasons still apply. Instead of dropping the stream, they decide to make it lighter to run, and they add a new log entry explaining the change and linking back to the original.
:::

## Template: decision log entry

\`\`\`text
Decision [number]: [short title]
Type: record (decision)
Date: [date]          Status: proposed / accepted / replaced by Decision [number]
Decided by: [how, e.g. consent at the 3 March meeting]

Context
[What situation or problem needed a decision?]

Options considered
1. [Option] - [one-line summary of pros and cons]
2. [Option] - [one-line summary of pros and cons]

Decision
[What we chose, in one or two sentences]

Reasons
[Why, including trade-offs we accepted and main concerns raised]

Revisit by: [date or trigger, e.g. "if we move venue"]
Related: [links to discussion, affected pages, earlier decisions]
\`\`\`

## Common mistakes

- **Logging only the outcome.** "We meet fortnightly" without the reasons can't help anyone decide whether it still makes sense.
- **Editing old entries when things change.** Add a new entry and mark the old one as replaced, so the history stays readable.
- **Logging everything.** A log full of trivial choices hides the important ones. Log decisions that are significant, contested or hard to reverse.
- **Using the log to end discussion.** The log explains decisions; it doesn't make them permanent.

:::key Record the why
A decision log keeps the context, options and reasons, so future members can ask "have the reasons changed?" instead of starting from nothing.
:::`,
          keyTerms: [
            { term: "Decision log", definition: "A dated record of significant decisions, with context, options considered, reasons, status and a revisit date." },
            { term: "Relitigation", definition: "Reopening a debate that was already settled, often because nobody remembers the reasons for the original decision." },
            { term: "Superseded decision", definition: "A decision that has been replaced by a later one; it stays in the log, marked as replaced and linked to its successor." },
          ],
          exercise: {
            type: "reflect",
            title: "Write a decision log entry",
            prompt: `A coding club spent two meetings deciding how to run its beginner track. Some members wanted weekly in-person sessions; others wanted everything online. The committee chose fortnightly hybrid sessions: in the library, with a video link. The reasons were that two regular members care for children in the evenings, the room is only free every other week, and online-only sessions last year had low attendance from beginners. A few members worried that hybrid sessions would make online members feel second-class.

Write the decision log entry using the template from this lesson: title, date, status, context, options considered, decision, reasons, how it was decided and when to revisit it. Leave out anyone's name and personal circumstances that the entry doesn't need.`,
            guidance: `A strong entry:

- **Explains the context** a newcomer would need a year from now, not the history of the meetings.
- **Lists the real options**, including the ones that lost, so later readers don't propose them again without knowing why.
- **Gives reasons, not only the outcome**, including trade-offs and the concerns raised.
- **Protects people**: "members with caring responsibilities", not names or details.
- **Sets a revisit date or trigger** that someone could act on.

Model entry:

> **Beginner track: fortnightly hybrid sessions** (decided 2026-10-07, status: accepted)
> **Context:** The beginner track needed a regular format. Weekly in-person sessions and online-only sessions both had supporters.
> **Options considered:** weekly in person; online only; fortnightly hybrid.
> **Decision:** Fortnightly sessions in the library with a video link.
> **Reasons:** Some members can't attend evenings in person because of caring responsibilities; the room is free only every other week; last year's online-only sessions drew few beginners. Concern raised: online members may feel second-class, so the facilitator checks in with the video link at the start and before each break.
> **Decided by:** consent at the committee meeting.
> **Revisit:** at the end of next term, or sooner if online attendance falls below a third of the group.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A coding club decided last year, after a long debate, to use one shared chat server instead of three separate group chats. A new member now proposes going back to separate chats. Nobody on the current committee was there for the original debate.",
              prompt: "What would a good decision log let the committee do?",
              options: [
                "Refuse the proposal and point the member to the existing log entry",
                "Read the original reasons and check whether they still apply",
                "Judge the new proposal on its own, then edit the old entry to match the result",
                "Hold the full debate again from the beginning, with the old entry set aside",
              ],
              answer: 1,
              feedback: [
                "The log explains decisions; it doesn't make them permanent. Using it to shut down discussion turns it into a wall.",
                "Correct: the recorded reasons turn the debate into a focused question: have the reasons changed?",
                "This ignores the recorded reasons, and editing the entry loses them. If the decision changes, add a new entry and mark the old one as replaced.",
                "Starting from scratch wastes the earlier work and is exactly what a log helps avoid.",
              ],
              explain: "A decision log lets a group ask whether the original reasons still hold, rather than either refusing to discuss or starting from nothing.",
            },
            {
              type: "multi",
              prompt: "Which of these decisions are worth an entry in a study group's decision log? Select all that apply.",
              options: [
                "Moving this week's session to room 6 after a one-off booking clash",
                "Updating the link to this week's slides in the pinned welcome message",
                "Moving from weekly to fortnightly sessions after a long discussion",
                "Switching the group's main platform from one chat tool to another",
                "Choosing who takes notes at next week's session",
              ],
              answers: [2, 3],
              feedback: [
                "No: a one-off change is small, easily reversed and unlikely to be questioned later. A message on the day is enough.",
                "No: it's a routine, easily reversed update that nobody will question later. A change note on the page is enough.",
                "Yes: it affects everyone, took a long discussion and is likely to be questioned.",
                "Yes: platform moves are costly to reverse and newcomers often ask why.",
                "No: note-taking rotates every week, is easily changed and nobody will need the reasons later.",
              ],
              explain: "Log decisions that affect many members, are hard to reverse, took real discussion or are likely to be questioned.",
            },
          ],
          takeaways: [
            "A decision log records context, options, the decision, reasons, how it was made, status and a revisit date.",
            "Recorded reasons prevent both endless relitigation and blind tradition, by letting people ask whether the reasons still hold.",
            "Log significant decisions, never rewrite old entries, and use the log to inform discussion rather than end it.",
          ],
          resources: [
            { title: "Consensus decision-making (Wikipedia)", url: "https://en.wikipedia.org/wiki/Consensus_decision-making", note: "Background on ways groups reach decisions, which a decision log records" },
          ],
        },
        {
          id: "from-answer-to-faq-entry",
          title: "From answer to FAQ entry",
          objectives: [
            "Decide when an answer in chat or notes should become a lasting FAQ entry",
            "Write an FAQ entry that leads with the answer and records its owner and review date",
            "Check for existing entries before adding a new one, using contribution templates to keep entries consistent",
          ],
          body: `The best source of content for a community knowledge base is the answers members have already given. They are real questions, in real words, with answers that were good enough to help someone. Turning them into lasting entries is called harvesting, and it is where most community knowledge bases should start.

## When to write it down

You don't need to capture every answer. A few simple triggers work well:

- **The second or third time a question comes up.** Many communities use a rule of thumb like "if it's asked twice, write it down". Your repeated question log from module 1 shows you which ones.
- **When an answer took real effort.** If someone spent an hour working out a fix, that hour shouldn't be spent again.
- **When people will rely on the answer.** Anything about how to join, how to submit work or what to do if something goes wrong deserves a stable home.

## Anatomy of a good FAQ entry

A good entry is short and built for someone in a hurry:

1. **The question, in the asker's words.** "How do I get the starter code?" beats "Repository access procedures". Add the other ways people ask it, so search can find it.
2. **The answer first.** One or two sentences that answer the question directly.
3. **Then the details.** Steps, examples, screenshots or caveats, for readers who need them.
4. **Who and when it applies to.** "For the spring cohort", "on Windows", "from version 3 onwards".
5. **Links.** To the source discussion, related entries or official documentation.
6. **Owner and last-reviewed date.** So readers know whether to trust it and maintainers know who checks it.

Don't paste a chat thread and call it an entry. A thread contains false starts, jokes and corrections. Distil the final answer.

## Check before you add

Before writing a new entry, search for an existing one, using two or three different phrasings. Duplicates are one of the commonest ways knowledge bases decay: two entries answer the same question slightly differently, only one gets updated, and readers can't tell which to trust.

If you find a close match, improve it instead. Add the new phrasing as an alternative wording, update the answer if needed, and refresh the review date. One good entry is worth more than three partial ones.

Simple tools can help by suggesting likely duplicates, for example by comparing the words in a new question with the words in existing ones. They miss questions that use different words for the same thing, and they flag questions that share words but mean different things. Treat their suggestions as candidates for a person to check, never as decisions.

## Contribution templates

A template makes contributing easier and keeps entries consistent. It reminds the writer what a good entry needs, and it lets reviewers spot gaps quickly. Keep templates short: every extra field is a reason for someone not to contribute. The template at the end of this lesson is a good starting point.

## Credit and consent

When you turn someone's answer into an entry, ask whether they're happy for it to be reused and whether they'd like to be credited. Most people are pleased. Remove any personal details from quoted material, and don't reuse content from private messages without permission.

:::example Illustrative scenario: Joaquín harvests the help channel
Joaquín, a fictional volunteer in an online community for people learning Python, spends half an hour each Sunday reading the past week's help channel. He looks for questions that were asked more than once or answers that clearly took effort.

One week he finds that "my code says IndentationError" has come up four times, answered well each time by different members. He searches the knowledge base for "indentation", "IndentationError" and "spaces tabs", and finds an old entry that mentions tabs but not mixing tabs with spaces, which had caught several of the askers. He rewrites it with the answer first, adds the four phrasings people used, credits the two members whose explanations he borrowed (with their agreement), and sets himself as owner with a review date. He posts a link in the help channel so helpers can share it next time.
:::

## Template: FAQ entry

\`\`\`text
Q: [The question, in the words people actually use]
Also asked as: [other phrasings, comma-separated]

A: [One or two sentences that answer the question directly]

Details:
[Steps, examples or caveats]

Type: FAQ
Applies to: [who, which version or setting, or "everyone"]
Related: [links to other entries, source discussion or official docs]
Thanks to: [contributors who agreed to be credited]
Owner: [name or role]        Last reviewed: [date]
\`\`\`

## Common mistakes

- **Pasting the thread.** Readers need the final answer, not the conversation that found it.
- **Writing the question in organisers' language.** Use the words askers use, and list alternatives.
- **Leaving out owner and date.** Without them, nobody knows whether the entry can be trusted or who will fix it.
- **Adding instead of improving.** Search first. Improve a close match rather than creating a duplicate.

:::key Harvest, check, distil, own
Capture answers when they repeat or took effort, check for duplicates first, lead with the answer, and give every entry an owner and a date.
:::`,
          keyTerms: [
            { term: "FAQ entry", definition: "A single question and answer, written in the asker's words, with an owner and a last-reviewed date." },
            { term: "Contribution template", definition: "A short, reusable outline that shows contributors what a good entry needs to contain." },
            { term: "Duplicate entry", definition: "Two or more entries that answer the same question, which tend to drift apart and confuse readers." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Spot likely duplicate questions",
            prompt: `Before adding a new FAQ entry, it helps to check whether a similar question already exists. The starter code gives you a small FAQ and a \`keywords(text)\` function that lowercases a question, splits it into words and drops common words such as "how", "do" and "the". It returns a **Set**.

Write two functions:

1. \`similarity(a, b)\` takes two Sets of keywords and returns the number of keywords they **share**, divided by the number of **distinct** keywords across both sets. (This is called Jaccard similarity.) Return \`0\` if both sets are empty.
2. \`findLikelyDuplicates(newQuestion, faq, threshold)\` returns an array of the \`id\`s of FAQ entries whose similarity to \`newQuestion\` is **at least** \`threshold\`, **most similar first**. If two entries have the same score, keep them in their original FAQ order.

Example: the keywords of "How do I install Python on Windows?" are install, python and windows. The entry "Which Python version should I install?" has keywords python, version and install. They share 2 of 4 distinct keywords, so their similarity is 0.5. So \`findLikelyDuplicates("How do I install Python on Windows?", FAQ, 0.5)\` returns \`["install-python-windows", "python-version"]\`.

Notice the limits as you work: "install" and "installing" count as different words, and two questions can share words but mean different things. A script like this only suggests candidates. A person decides.`,
            starter: `const FAQ = [
  { id: "install-python-windows", question: "Install Python on Windows" },
  { id: "python-version", question: "Which Python version should I install?" },
  { id: "room-booking", question: "How do I book the study room?" },
  { id: "session-times", question: "When are sessions held?" },
  { id: "recordings", question: "Where can I find session recordings?" },
];

const STOP_WORDS = new Set(["a", "an", "the", "to", "i", "how", "do", "does", "what", "which", "is", "are", "can",
  "we", "our", "my", "in", "on", "of", "for", "and", "where", "when", "should", "you", "it", "be"]);

function keywords(text) {
  const words = text.toLowerCase().split(/[^a-z0-9]+/);
  return new Set(words.filter((w) => w && !STOP_WORDS.has(w)));
}

function similarity(a, b) {
  // Shared keywords divided by distinct keywords across both sets.
  // Return 0 if both sets are empty.
  return 0;
}

function findLikelyDuplicates(newQuestion, faq, threshold) {
  // Return the ids of entries with similarity >= threshold, most similar first.
  return [];
}
`,
            solution: `const FAQ = [
  { id: "install-python-windows", question: "Install Python on Windows" },
  { id: "python-version", question: "Which Python version should I install?" },
  { id: "room-booking", question: "How do I book the study room?" },
  { id: "session-times", question: "When are sessions held?" },
  { id: "recordings", question: "Where can I find session recordings?" },
];

const STOP_WORDS = new Set(["a", "an", "the", "to", "i", "how", "do", "does", "what", "which", "is", "are", "can",
  "we", "our", "my", "in", "on", "of", "for", "and", "where", "when", "should", "you", "it", "be"]);

function keywords(text) {
  const words = text.toLowerCase().split(/[^a-z0-9]+/);
  return new Set(words.filter((w) => w && !STOP_WORDS.has(w)));
}

function similarity(a, b) {
  const all = new Set([...a, ...b]);
  if (all.size === 0) return 0;
  let shared = 0;
  for (const word of a) {
    if (b.has(word)) shared++;
  }
  return shared / all.size;
}

function findLikelyDuplicates(newQuestion, faq, threshold) {
  const target = keywords(newQuestion);
  return faq
    .map((entry) => ({ id: entry.id, score: similarity(target, keywords(entry.question)) }))
    .filter((result) => result.score >= threshold)
    .sort((x, y) => y.score - x.score)
    .map((result) => result.id);
}
`,
            tests: [
              { name: "identical keyword sets have similarity 1", check: "similarity(new Set([\"python\", \"install\"]), new Set([\"install\", \"python\"])) === 1" },
              { name: "two shared out of three distinct keywords gives 2/3", check: "Math.abs(similarity(new Set([\"python\", \"install\", \"windows\"]), new Set([\"python\", \"install\"])) - 2 / 3) < 1e-9" },
              { name: "one shared out of three distinct keywords gives 1/3", check: "Math.abs(similarity(new Set([\"python\", \"install\"]), new Set([\"python\", \"version\"])) - 1 / 3) < 1e-9" },
              { name: "two empty sets have similarity 0", check: "similarity(new Set(), new Set()) === 0" },
              { name: "finds both Python install entries, most similar first", check: "JSON.stringify(findLikelyDuplicates(\"How do I install Python on Windows?\", FAQ, 0.5)) === JSON.stringify([\"install-python-windows\", \"python-version\"])" },
              { name: "a higher threshold keeps only the closest match", check: "JSON.stringify(findLikelyDuplicates(\"How do I install Python on Windows?\", FAQ, 0.6)) === JSON.stringify([\"install-python-windows\"])" },
              { name: "finds the room booking entry for a differently worded question", check: "JSON.stringify(findLikelyDuplicates(\"Where can I book a room for the study session?\", FAQ, 0.5)) === JSON.stringify([\"room-booking\"])" },
              { name: "returns an empty array when nothing is similar", check: "Array.isArray(findLikelyDuplicates(\"What snacks are allowed?\", FAQ, 0.3)) && findLikelyDuplicates(\"What snacks are allowed?\", FAQ, 0.3).length === 0" },
              { name: "equally similar entries keep their FAQ order", check: "JSON.stringify(findLikelyDuplicates(\"install python\", [{ id: \"z-first\", question: \"Python install\" }, { id: \"a-second\", question: \"Install Python\" }], 0.5)) === JSON.stringify([\"z-first\", \"a-second\"])" },
            ],
            hints: [
              "For similarity, build a Set of all keywords from both sets with new Set([...a, ...b]). Its size is the number of distinct keywords.",
              "Count shared keywords by looping over one set and checking b.has(word).",
              "In findLikelyDuplicates, map each entry to { id, score }, filter by score >= threshold, sort by score descending, then map back to ids. JavaScript's sort keeps equal items in their original order.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "You want to add an FAQ entry for \"How do I reset my password on the practice site?\" A quick search finds an existing entry titled \"Account access problems\" that covers password resets, but with out-of-date steps.",
              prompt: "What should you do?",
              options: [
                "Add a new entry with the correct steps and leave the old one in place",
                "Delete the old entry and write a new one from scratch",
                "Improve the existing entry: update the steps, add \"How do I reset my password?\" as an alternative wording and refresh its review date",
                "Post the correct steps in the help chat and pin the message there",
              ],
              answer: 2,
              feedback: [
                "Two entries on the same topic, one of them wrong, is exactly how readers lose trust.",
                "Deleting loses any useful content and links that point to the old entry. Improving it is usually better.",
                "Correct: improving the match keeps one trustworthy entry and makes it findable in the words people use.",
                "A pinned chat message is a second copy that will drift, and the out-of-date entry would keep misleading people. Fix the entry itself.",
              ],
              explain: "When a close match exists, improve it rather than adding a duplicate, and add the new phrasing so people can find it.",
            },
            {
              type: "single",
              prompt: "Why should an FAQ entry lead with a one- or two-sentence answer before any details?",
              options: [
                "Because a short opening answer makes the entry look tidier in a list of results",
                "Because many readers are in a hurry and only need the answer",
                "Because search tools match the opening words of a page more than the rest",
                "Because shorter entries need reviewing less often, so a short answer saves the owner work",
              ],
              answer: 1,
              feedback: [
                "Tidiness is a side effect. The reason is the reader: many only need the direct answer, and details remain for anyone who needs more.",
                "Correct: leading with the answer serves the hurried reader, and details remain for anyone who needs more.",
                "Search matching isn't the reason; search tools usually index the whole page. The reason is the reader's need.",
                "Every entry needs reviewing on its rhythm, whatever its length. Leading with the answer is for the reader, not the owner.",
              ],
              explain: "Put the direct answer first for the reader in a hurry, then add details for those who need them.",
            },
          ],
          takeaways: [
            "Harvest answers that repeat, took real effort or will be relied on.",
            "A good FAQ entry uses the asker's words, leads with the answer, and records who it applies to, its owner and a last-reviewed date.",
            "Search before adding and improve close matches; tools can suggest likely duplicates, but a person decides.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A workplace learning circle's notes are full transcripts kept in the organiser's personal folder. Colleagues who miss a session never catch up, and the same questions recur.",
            prompt: "Which change would help most?",
            options: [
              "Ask a faster typist to take over and record each comment word for word in a shared document during sessions",
              "Email the transcripts to everyone after each session",
              "Record every session on video instead of taking notes",
              "Use a short template with decisions and actions first, rotate the note-taker and publish in a shared place",
            ],
            answer: 3,
            feedback: [
              "Transcripts are the problem, however fast they are typed: they are long and hard for absent colleagues to use. A shared place helps only if the notes are short and structured.",
              "Emailed transcripts are still long and get lost in inboxes.",
              "Recordings need consent and are slow to search; they don't replace a short summary.",
              "Correct: structure serves the absent reader, rotation spreads the load, and a shared place makes notes findable.",
            ],
            explain: "Useful notes are short and structured, taken in turn by members and published in one predictable shared place.",
          },
          {
            type: "multi",
            prompt: "Which fields belong in a decision log entry? Select all that apply.",
            options: [
              "A list of members who voted against, by name",
              "The context that led to the decision",
              "The reasons the chosen option won",
              "A date or trigger for revisiting the decision",
              "A full record of the discussion, comment by comment",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No: summarise concerns, but don't name individuals unless they want to be named.",
              "Yes: context explains what problem the decision solved.",
              "Yes: reasons let future members judge whether the decision still makes sense.",
              "Yes: a revisit date or trigger stops decisions becoming blind tradition.",
              "No: an entry summarises context, options and reasons. A comment-by-comment record makes it hard to read and may expose individuals.",
            ],
            explain: "Decision log entries record context, options, the decision, reasons, status and when to revisit it, without exposing individuals.",
          },
          {
            type: "single",
            prompt: "A decision changes. What should happen to its original decision log entry?",
            options: [
              "Edit it to describe the new decision and add the date of the change",
              "Delete it to avoid confusion",
              "Keep it, mark it as replaced and link it to the new entry",
              "Keep it and leave both entries marked as accepted, so that readers can see the full history and decide for themselves",
            ],
            answer: 2,
            feedback: [
              "Editing history loses the original reasons, which may matter again later, even with a date added.",
              "Deleting loses the reasoning trail that makes the log valuable.",
              "Correct: the old entry stays as history, clearly marked, and the new entry explains what changed and why.",
              "Two accepted entries that disagree would confuse readers about which applies.",
            ],
            explain: "Never rewrite history in a decision log; supersede old entries with new ones and link them.",
          },
          {
            type: "fill",
            prompt: "Pulling answers and decisions worth keeping out of chat or session notes into lasting knowledge base entries is called ____.",
            accept: ["harvesting", "harvest", "knowledge harvesting", "harvesting knowledge"],
            explain: "Harvesting turns short-lived answers into lasting entries.",
          },
          {
            type: "order",
            prompt: "Put these steps for turning a good chat answer into an FAQ entry in order.",
            items: [
              "Notice that the question has come up more than once",
              "Search the knowledge base using several phrasings to check for an existing entry",
              "Having found no entry that covers it, distil the final answer from the thread",
              "Write the entry: question in the asker's words, the distilled answer first, then details",
              "Add an owner and a last-reviewed date, and link the entry where people ask",
            ],
            explain: "Spot the need, check for duplicates (an existing entry would be improved instead), distil the answer you will use, write the entry around it and then make it trustworthy and findable.",
          },
          {
            type: "scenario",
            scenario:
              "A duplicate-detection script flags \"How do I submit my project?\" as very similar to an existing entry, \"How do I submit a project idea for the showcase?\"",
            prompt: "What should the person adding the entry do?",
            options: [
              "Merge the two questions into a single entry under the existing title",
              "Check the meaning: they ask different things, so keep both and link them",
              "Raise the script's similarity threshold until it stops flagging this pair",
              "Skip the new entry and add a link to the existing similar entry instead",
            ],
            answer: 1,
            feedback: [
              "The script's match only compares words. These questions are about different things, so merging them would bury one answer inside the other.",
              "Correct: a person checks the meaning. Here the topics differ, and linking them helps readers who land on the wrong one.",
              "A higher threshold hides this flag without answering it, and may miss real duplicates later. A person still needs to read both.",
              "The existing entry doesn't answer the new question, so skipping would leave a gap.",
            ],
            explain: "Duplicate detection suggests candidates; people decide based on meaning, not shared words.",
          },
        ],
      },
    },
    {
      id: "structuring-knowledge",
      title: "Structuring knowledge",
      summary: "Organise community knowledge so people can find it: Diátaxis applied to community documentation, task-based information architecture, and names that match how members search.",
      lessons: [
        {
          id: "diataxis-for-community-knowledge",
          title: "Diátaxis for community knowledge",
          objectives: [
            "Apply the four Diátaxis documentation types to the pages a learning community needs",
            "Explain why mixing types on one page makes community documentation harder to use",
            "Decide where FAQs, session notes and decision logs fit alongside the four types",
          ],
          body: `Once a community starts capturing knowledge, the next problem appears quickly: where does it all go? A single "Getting started" page grows until it holds the schedule, the rules, the history of the group, setup instructions and a philosophy of learning. Everyone has to read everything to find the one thing they need.

Diátaxis, a documentation framework created by Daniele Procida, offers a way out. The [Technical Documentation](#/course/technical-documentation) course teaches it in depth for software projects. This lesson gives a short recap and then applies it to community knowledge.

## The four types in brief

Diátaxis starts from the reader's need. It asks two questions: does the content inform *action* (doing) or *cognition* (knowing and understanding)? And does it serve the *acquisition* of skill (study) or its *application* (work)? That gives four types of documentation:

| Type | The reader wants to… | Community examples |
|---|---|---|
| Tutorial | Learn by doing, guided step by step | "Your first session: a guided walkthrough"; "Learn to edit the shared notes: a practice edit in a sandbox page" |
| How-to guide | Achieve a specific goal they already have | "How to book the study room"; "How to facilitate a session" |
| Reference | Look up a fact quickly | Session schedule; list of channels; who to contact about what; the code of conduct text |
| Explanation | Understand why things are the way they are | "Why we pair beginners together"; "How our mentoring works and why" |

Each type has a different job, so each is written differently. A tutorial holds the reader's hand and promises a result. A how-to guide assumes the reader knows what they want and gets out of the way. Reference is accurate, complete and dull on purpose. Explanation can wander, compare and give background.

## Why mixing hurts

A page that mixes types serves nobody well. The newcomer following a walkthrough gets stuck in a paragraph about the group's history. The regular who just needs the room booking code scrolls past a tutorial they finished months ago. The person wondering *why* sessions are fortnightly can't find the reason among the setup steps.

Separating types doesn't mean more writing. It usually means the same content, split into shorter pages that link to each other. The tutorial says "you'll need a room; see How to book the study room" instead of repeating the booking steps.

## Where does an FAQ fit?

FAQs are popular in communities and genuinely useful, but they don't fit neatly into one type. Most FAQ answers are tiny how-to guides ("How do I reset my password?") or reference facts ("When are sessions?"), and a few are explanations ("Why do we use this platform?").

A practical approach is to treat the FAQ as a **doorway**. Each entry gives a short, direct answer and then links to the full page of the right type. When an FAQ answer grows to several paragraphs, that is a sign it should become its own page, with the FAQ entry pointing to it.

## Records are different

Session notes and decision logs are **records**: dated accounts of what happened and what was decided. They are not one of the four Diátaxis types, and that's fine. Diátaxis was designed for documentation that readers use, not for archives. Records are raw material. Answers harvested from notes become FAQ entries or how-to guides. Reasons recorded in the decision log support explanation pages, which can link to the entries.

Use Diátaxis as a lens for reader-facing pages, not as a rule that every document must obey. A "who's who" page or a welcome letter may not fit any type neatly, and that doesn't make it wrong.

:::example Illustrative scenario: Marta's makerspace wiki
Marta, a fictional volunteer, helps run beginner electronics evenings at a library makerspace. The wiki's single "Start here" page has grown to several screens: safety rules, a history of the makerspace, how to book a workstation, a list of tools, and a long first-project walkthrough.

She splits it using Diátaxis. A tutorial, "Your first evening: build a blinking light", walks a newcomer through one small project. A how-to guide, "Book a workstation", covers just that. A reference page lists the tools and the safety rules in a scannable format. An explanation page, "Why we do a safety walkthrough first", gives the reasoning. The "Start here" page becomes short: who the evenings are for, when they run and links to the four pages. Newcomers stop asking which bit of the old page they need to read.
:::

## Template: page header with a type label

\`\`\`text
Title: [title in the reader's words]
Type: tutorial / how-to guide / reference / explanation
For: [who this page is for, e.g. "first-time attendees"]
You'll need: [prerequisites, or "nothing"]
Related: [links to the other types on this topic]
Owner: [name or role]      Last reviewed: [date]
\`\`\`

Labelling the type helps writers stay focused and helps reviewers spot pages that are trying to do too much.

## Common mistakes

- **One giant getting-started page.** Split it by reader need and link the parts together.
- **Forcing every document into a type.** Records, welcome letters and who's-who pages can sit outside the four types. Apply Diátaxis to reader-facing guidance.
- **Letting the FAQ become the knowledge base.** Keep FAQ answers short and link to full pages of the right type.

:::key Separate by need, link generously
Write tutorials, how-to guides, reference and explanation as separate pages, and use the FAQ as a doorway into them.
:::`,
          keyTerms: [
            { term: "Diátaxis", definition: "A documentation framework by Daniele Procida with four types: tutorials, how-to guides, reference and explanation." },
            { term: "Record", definition: "A dated account of what happened or was decided, such as session notes or a decision log, kept as raw material rather than as guidance." },
            { term: "Doorway FAQ", definition: "An FAQ whose entries give a short answer and link to a fuller page of the right type." },
          ],
          exercise: {
            type: "classify",
            title: "Which type is this community page?",
            prompt: "A study group is reorganising its knowledge base. Sort each planned page into the Diátaxis type it should be written as.",
            categories: ["Tutorial", "How-to guide", "Reference", "Explanation"],
            items: [
              { text: "\"Your first session\": a guided walkthrough that ends with the newcomer having run the starter project", category: "Tutorial" },
              { text: "\"Learn to edit the shared notes\": a guided practice edit in a sandbox page, for people who have never edited them", category: "Tutorial" },
              { text: "\"How to swap your facilitation slot with someone else\"", category: "How-to guide" },
              { text: "\"How to get your laptop onto the library wi-fi\"", category: "How-to guide" },
              { text: "Term dates, session times and room numbers", category: "Reference" },
              { text: "A table of chat channels and what each one is for", category: "Reference" },
              { text: "\"Why we ask everyone to pair with someone at a similar level\"", category: "Explanation" },
              { text: "\"How our mentoring scheme works, and the thinking behind it\"", category: "Explanation" },
            ],
            explain:
              "Tutorials guide a learner through doing something for the first time; how-to guides help someone achieve a goal they already have; reference is for looking up facts; explanation helps people understand why.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A bootcamp's alumni community has an FAQ where one answer, \"Why do we use peer code review?\", has grown to eight paragraphs covering the history of the decision, research the organisers found interesting and the steps for requesting a review.",
              prompt: "What is the best way to restructure it?",
              options: [
                "Keep all eight paragraphs in the FAQ and add headings to break up the text",
                "Shorten the FAQ answer to two sentences and delete the other paragraphs",
                "Keep a short FAQ answer that links to an explanation page on why the community reviews code and to a separate how-to guide for requesting a review",
                "Move all eight paragraphs into the reference section, where long pages are acceptable",
              ],
              answer: 2,
              feedback: [
                "Headings help scanning, but explanation and steps still sit in an FAQ answer that should be short. Readers wanting the steps must still wade through the history.",
                "Shortening is right, but deleting loses useful explanation and the steps. Move them to pages of the right type.",
                "Correct: the FAQ becomes a doorway, and the explanation and the steps each get a page of the right type.",
                "This content is explanation and how-to, not reference. Moving it doesn't fix the mixing.",
              ],
              explain: "When an FAQ answer mixes types and grows long, split it into pages of the right type and keep the FAQ entry as a short doorway.",
            },
            {
              type: "single",
              prompt: "Where do session notes fit in Diátaxis?",
              options: [
                "They are tutorials, because they help people learn",
                "They are reference, because members often go back to them to look up past answers and decisions",
                "They are records outside the four types, which is why their useful contents are harvested into other pages",
                "They are explanation, because they describe discussions in detail and give the reasoning behind each decision the group made",
              ],
              answer: 2,
              feedback: [
                "Notes are not designed to guide a learner step by step.",
                "Notes are dated accounts, not maintained reference pages. A fact in old notes may no longer be true, so it should be harvested into a page someone keeps current.",
                "Correct: notes are records. Their answers and decisions feed the reader-facing pages.",
                "Explanation pages are written to help understanding. Notes record what happened, which is different.",
              ],
              explain: "Diátaxis applies to reader-facing documentation. Notes and logs are records that feed it.",
            },
          ],
          takeaways: [
            "Diátaxis separates documentation by reader need into tutorials, how-to guides, reference and explanation.",
            "Mixing types on one page makes community documentation harder for every kind of reader.",
            "Treat the FAQ as a doorway to fuller pages, and treat notes and decision logs as records that feed the reader-facing pages.",
          ],
          resources: [
            { title: "Diátaxis", url: "https://diataxis.fr/", note: "The framework's own site, with a page on each of the four types" },
          ],
        },
        {
          id: "information-architecture-for-communities",
          title: "Information architecture for a community knowledge base",
          objectives: [
            "Organise a knowledge base around what members are trying to do",
            "Design a start-here page and a shallow structure with one home for each fact",
            "Choose where community knowledge should live, given members' tools and needs",
          ],
          body: `Information architecture is the way content is organised, labelled and linked so that people can find what they need. In a small community it can sound grand, but every knowledge base has one, whether it was designed or not. An undesigned one usually mirrors how the content happened to be written: by whoever had time, in whatever tool they liked, under whatever heading came to mind.

## Organise by what members are trying to do

The most common mistake is to organise knowledge the way organisers see the community: by committee, by tool or by who wrote it. Members don't think in those terms. They think "I want to join a session", "I'm stuck on the homework" or "I want to help".

So organise the top level around member needs. A typical learning community might use something like:

- **Start here**: who we are, how to join, what to do first.
- **Taking part**: sessions, schedule, how to ask for help, how to contribute.
- **Learning resources**: tutorials, study guides, reading lists.
- **How we work**: guidelines, roles, decisions and the reasons behind them.
- **Reference**: contacts, channels, glossary, templates.

Your sections will differ, but the test is the same: could a newcomer guess which section holds the answer to their question?

## A start-here page

Every knowledge base needs a front door. A start-here page, much like a project's README, tells a visitor where they are, who the community is for and where to go next. It is a landing page, not a full guide. It should be short enough to read in a minute and link to the welcome tutorial, the schedule, the FAQ and the guidelines.

## Keep it shallow

Deep hierarchies hide things. If an answer is five clicks down, under "Resources", then "Members", then "Archive", then "2025", few people will find it by browsing. Aim for a handful of top-level sections and pages that can be reached in two or three clicks from the start-here page. Use links between related pages rather than burying them deeper.

## One home for each fact

When the session time appears on the start-here page, the schedule page, the FAQ and three pinned posts, it will eventually be wrong in at least one of them. Give each fact **one home**, a single source of truth, and link to it from everywhere else. When the time changes, you update one place.

This applies to tools as well. A pinned message in chat should point to the knowledge base page, not repeat its contents.

## Choosing where knowledge lives

Communities keep knowledge in wikis, shared document folders, a docs folder in a code repository, forum question-and-answer sections such as GitHub Discussions, or pinned posts. There is no single right answer. Weigh these questions:

- **Where are members already?** A knowledge base in a tool nobody opens won't be used.
- **Who can edit?** If only one person can change pages, you've built a bus factor of one.
- **Can people search it?** Some tools search well; others barely at all.
- **Is it accessible?** Can people use it on a phone, with a screen reader or on a slow connection?
- **Who owns the account?** Avoid a knowledge base that lives in one person's personal account. If they leave, it may leave with them.
- **Can you get the content out?** Tools change. Make sure you could export your pages if you needed to move.

Many communities combine tools: discussion in chat, lasting knowledge in a wiki or docs folder, and chat pins that point to it.

:::example Illustrative scenario: Arjun's project docs
Arjun, a fictional maintainer of an open-source educational game, finds the project's knowledge spread across a wiki, the repository's docs folder, pinned chat messages and a shared drive that belongs to a former maintainer. Contributors regularly follow out-of-date instructions from the wiki.

He agrees a plan with the other maintainers. Lasting knowledge moves into the docs folder, which every contributor can propose changes to and which lives with the code. The README becomes the start-here page, with sections for players, first-time contributors and maintainers. The wiki gets a banner pointing to the new docs, and its pages are archived one by one. The drive's contents are copied into a shared project account. Pinned chat messages now hold only links. The move has a cost. Two long-time contributors who edited the wiki in their browser stop contributing, because the docs folder needs a pull request. Arjun adds a "suggest a change" issue template, and one of them comes back.
:::

## Tools in practice

Three common set-ups each give you something the others don't:

- **Answered threads in a forum**, such as GitHub Discussions in a category that accepts answers. The person who started the discussion, or someone with triage access, can mark one reply as the answer, so readers see the final answer without reading the whole thread. Harvest the best of these into entries: a marked answer is still buried in a thread and has no owner or review date.
- **A docs folder reviewed through pull requests.** Every change is proposed, reviewed and recorded, and the history shows who changed what and why. The cost is the tool barrier covered in module 4, so pair it with a "suggest a change" route for members who don't use the repository.
- **Wiki page history.** Most wikis keep every version of a page, so you can compare versions and restore an earlier one. History makes open editing safer, but it doesn't tell readers whether the current version has been checked.

## Template: a top-level structure

\`\`\`text
[Community name] knowledge base

Start here          - who we are, how to join, your first week      Owner: [role]
Taking part         - sessions, schedule, asking for help, contributing   Owner: [role]
Learning resources  - tutorials, study guides, reading lists          Owner: [role]
How we work         - guidelines, roles, decision log                 Owner: [role]
Reference           - contacts, channels, glossary, templates         Owner: [role]

Where it lives: [tool]       Who can edit: [who]      Account owned by: [shared account or organisation]
Rule: each fact has one home; everywhere else links to it.
\`\`\`

## Common mistakes

- **Organising by committee or tool.** Members look for answers by what they want to do. Organise by their needs.
- **Deep nesting.** If it takes five clicks, most people won't find it. Keep the structure shallow and link across.
- **Copying facts into many places.** Copies drift apart. Give each fact one home and link to it.
- **Scattering knowledge across tools with no map.** If you must use several tools, say clearly what lives where, and point chat pins to the knowledge base.

:::key Front door, few rooms, one home per fact
Organise by member needs, give the knowledge base a short start-here page, keep it shallow, and link to one home for each fact.
:::`,
          keyTerms: [
            { term: "Information architecture", definition: "The way content is organised, labelled and linked so that people can find what they need." },
            { term: "Start-here page", definition: "A short landing page that tells visitors where they are, who the community is for and where to go next." },
            { term: "Single source of truth", definition: "The one agreed place where a fact is maintained, which other pages link to rather than copy." },
          ],
          exercise: {
            type: "reflect",
            title: "Sketch your knowledge base structure",
            prompt: `For a learning community you know, or the fictional community in the capstone brief:

1. List eight to twelve questions members actually ask, using your repeated question log if you started one.
2. Sketch a top-level structure of four to six sections, organised by member needs.
3. Place each question in a section. Note any question that doesn't fit, and decide whether the structure needs to change.
4. Pick three facts that currently appear in more than one place, such as the session time. Name the single home for each.
5. Say which tool the knowledge base will live in and why, covering where members already are, who can edit, search, accessibility and account ownership.`,
            guidance: `A strong answer:

- **Starts from real questions**, in members' words, rather than from an organiser's list of topics.
- **Uses section names a newcomer would understand**, such as "Taking part" rather than "Ops" or "Committee".
- **Tests the structure** by placing every question, and changes the structure when questions don't fit, rather than forcing them.
- **Names one home for each repeated fact** and says how other places will link to it.
- **Justifies the tool choice** against the criteria in the lesson, including shared ownership and accessibility, not only personal preference.
- **Keeps it shallow**, with every page reachable from the start-here page in two or three clicks.

Worked example (Harbourside Python Circle, shortened): sections **Start here**, **Coming to sessions**, **Setting up Python**, **Learning resources**, **How the circle runs**. "Where is the room?" goes in Coming to sessions; "How do I install Python on a Chromebook?" goes in Setting up Python; "Can I bring my child?" doesn't fit, which shows that Coming to sessions needs a "Who can come" page. Single homes: session time and room live on the schedule page; the code of conduct lives in How the circle runs; the chat link lives on Start here. Tool: a shared wiki owned by the library account, because members already use the library's site, three volunteers can edit, it has search, works on phones and can export pages.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A community's session time appears on the start-here page, in the FAQ, on the schedule page and in two pinned chat messages. After a change of venue, three of the five still show the old time.",
              prompt: "What change would prevent this happening again?",
              options: [
                "Remind organisers by message to update all five places whenever anything about the sessions changes, and add this to the committee checklist",
                "Make the schedule page the single home for session times, and have every other place link to it instead of repeating it",
                "Keep the time on all five pages and make the schedule page the one organisers update first",
                "Add a note to each copy saying it might be out of date",
              ],
              answer: 1,
              feedback: [
                "Reminders rely on someone remembering every copy every time. Sooner or later one gets missed.",
                "Correct: one home for the fact means one update, and links always lead to the current time.",
                "Updating one copy first still leaves four copies to drift. Give the fact one home and link to it instead of repeating it.",
                "A warning doesn't tell people the right time. It just spreads doubt.",
              ],
              explain: "Give each fact one home and link to it, so that a change only needs to be made once.",
            },
            {
              type: "multi",
              prompt: "Which of these are good reasons to choose a particular tool for your knowledge base? Select all that apply.",
              options: [
                "It is the tool one organiser personally likes best and keeps in their own account",
                "Members already use it and can search it",
                "Several trusted members can edit it, and it is owned by a shared or organisational account",
                "It works on phones and with screen readers, and content can be exported if you move",
                "It has the most features, such as databases, automations and templates",
              ],
              answers: [1, 2, 3],
              feedback: [
                "No: personal preference and a personal account create a single point of failure.",
                "Yes: a knowledge base in a tool members already use and can search is far more likely to be used.",
                "Yes: shared editing and ownership protect against losing the knowledge base when one person leaves.",
                "Yes: accessibility and the ability to export protect members and the community's future.",
                "No: extra features rarely decide whether a knowledge base is used. Members' access, shared ownership, accessibility and export matter more.",
              ],
              explain: "Choose tools by where members are, shared editing and ownership, searchability, accessibility and the ability to export.",
            },
          ],
          takeaways: [
            "Organise a knowledge base around what members are trying to do, not around committees or tools.",
            "Give it a short start-here page, keep the structure shallow and give each fact one home that everything else links to.",
            "Choose tools by where members are, shared editing and ownership, search, accessibility and the ability to export.",
          ],
          resources: [
            { title: "README (Wikipedia)", url: "https://en.wikipedia.org/wiki/README", note: "The conventional landing file of a software project, a model for a start-here page" },
            { title: "Wiki (Wikipedia)", url: "https://en.wikipedia.org/wiki/Wiki", note: "How wikis work as collaboratively edited knowledge bases" },
          ],
        },
        {
          id: "naming-and-findability",
          title: "Naming, tagging and findability",
          objectives: [
            "Write page titles that match how members browse and search",
            "Set simple naming conventions and use alternative phrasings and tags sparingly",
            "Run a findability test and use what you see to improve names and links",
          ],
          body: `People find information in two ways. They **browse**, scanning navigation and titles for something that looks right. Or they **search**, typing the words in their head. Both depend on names. A brilliant page with a vague title is, for most readers, a page that doesn't exist.

## Name things the way members ask

The words members use are not always the words organisers use. Organisers say "onboarding"; newcomers type "how do I join". Organisers say "asynchronous participation"; members ask "what if I can't make the live session?"

Your best source of member vocabulary is the questions they actually ask. The repeated question log, the help channel and newcomer feedback all show the words people reach for. Use those words in titles, and keep internal jargon and acronyms for the places where everyone already knows them, or define them on first use.

## Titles that work

Different types of page suit different kinds of title:

- **How-to guides** start with a verb: "Book the study room", "Swap your facilitation slot".
- **FAQ entries** use the question as people ask it: "What if I miss a session?"
- **Reference pages** use a plain noun phrase: "Session schedule", "Who to contact".
- **Explanations** often start with "Why" or "How … works": "Why we pair beginners together".
- **Tutorials** promise an outcome: "Your first session: run the starter project".

Two more rules help everywhere. Put the important words first, because people scan the start of titles, so "Wi-fi: connecting at the library" works better than "A quick note about connecting to the internet when you visit". And be specific rather than clever: "Debugging tips" tells the reader far more than "Bug hunting adventures".

## Simple conventions

A few conventions make a knowledge base predictable:

- **Dates in year-month-day order** in titles of notes and records, such as "Session notes 2026-03-04: recursion", so they sort correctly.
- **One word for one thing.** If you call it a "session" on one page, a "meetup" on another and a "class" on a third, readers wonder whether they are different events.
- **Descriptive link text.** "See How to book the study room" tells everyone, including people using screen readers, where the link goes. "Click here" does not.
- **Real headings.** Use proper heading levels inside pages, so that people using screen readers can jump between sections.

## Alternative phrasings and tags

Because people ask the same question in different ways, list common alternatives on the page, for example under "Also asked as". This helps search, and it helps the person maintaining the page to see how people think about it.

Tags can help too, but they decay quickly. Use a small, agreed list, such as the course modules or a handful of topics, and review it occasionally. A tag used once is noise. Twenty overlapping tags are worse than none.

## Test findability

You cannot judge findability by looking at your own knowledge base, because you already know where everything is. Instead, run a **findability test**. Give someone who doesn't know the knowledge base a few real questions, ask them to find the answers and watch quietly. Note where they look first, the words they type and where they give up. Each hesitation is a naming or linking problem you can fix. After fixing, repeat the test with someone new to check that the fixes worked.

:::example Illustrative scenario: Aiyana's findability test
Aiyana, a fictional organiser of a remote community for self-taught data analysts, asks two newer members to find answers to five common questions while sharing their screens. Both look for "office hours" under "Taking part", but the page is called "Drop-in clinic" and sits under "Mentoring". Both search for "certificate" and find nothing, because the page is titled "Completion recognition".

She renames the pages "Office hours (drop-in help)" and "Certificates: how to get one", adds "also asked as" lines and moves the office hours link into "Taking part". When she repeats the test with a third member a month later, all five answers are found within a minute each.
:::

## Template: naming conventions

\`\`\`text
Naming conventions for [community name]

How-to guides:    start with a verb             e.g. "Book the study room"
FAQ entries:      the question as people ask it e.g. "What if I miss a session?"
Reference pages:  plain noun phrase             e.g. "Session schedule"
Explanations:     "Why..." or "How ... works"   e.g. "Why we pair beginners together"
Notes and records: type + YYYY-MM-DD + topic    e.g. "Session notes 2026-03-04: recursion"

Our words: say "session" (not meetup/class), "organiser" (not admin/lead)
Tags: [list of agreed tags, reviewed each term]
Links: describe the destination; never "click here"
\`\`\`

## Common mistakes

- **Clever or vague titles.** "Bug hunting adventures" is fun to write and hard to find. Be specific.
- **Organisers' jargon.** Use the words members use, and list alternative phrasings.
- **Tag sprawl.** Many overlapping tags make browsing harder. Keep a short agreed list.
- **Judging findability yourself.** You know where everything is. Watch someone who doesn't.

:::key Name it how they ask it
Use members' words, put key words first, keep conventions simple, and test findability with someone who doesn't know the knowledge base.
:::`,
          keyTerms: [
            { term: "Findability", definition: "How easily a person can locate a piece of information, by browsing or by searching in their own words." },
            { term: "Findability test", definition: "Watching someone unfamiliar with a knowledge base try to find answers to real questions, to reveal naming and linking problems." },
            { term: "Descriptive link text", definition: "Link wording that says where the link goes, which helps everyone, including people using screen readers." },
          ],
          exercise: {
            type: "reflect",
            title: "Rename for findability",
            prompt: `These five page titles come from a community knowledge base. Rewrite each one so that it uses words members would search for, puts the key words first and signals what kind of page it is (tutorial, how-to guide, reference, explanation or record). Give one "also asked as" phrasing for each.

1. Getting going
2. Room stuff
3. Notes 3/4
4. Our philosophy
5. People`,
            guidance: `A strong answer:

- **Uses members' words**, such as "book the study room", not the committee's.
- **Puts the key words first**, so the title still makes sense when it is cut short in search results.
- **Signals the page type**: a tutorial promises an outcome, a how-to starts with the task, a record carries a sortable date, an explanation starts with "Why", reference names the facts.
- **Adds phrasings people actually use**, not synonyms nobody types.

Model answer (other good titles exist):

1. "Your first session: a step-by-step walkthrough" (also asked as "I'm new, where do I start?")
2. "How to book the study room" (also asked as "reserve a room")
3. "Session notes 2026-03-04: recursion" (also asked as "notes from the recursion session")
4. "Why we pair beginners with each other" (also asked as "why am I paired with another beginner?")
5. "Who to contact about what" (also asked as "who runs the club?")`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Newcomers in a university coding society keep asking how to borrow a laptop. The society's knowledge base has a page about this called \"Equipment lending scheme (ELS) procedures\".",
              prompt: "Which change would most improve findability?",
              options: [
                "Add more detail to the page, covering each type of laptop and loan period",
                "Retitle it in members' words, such as \"Borrow a laptop\", add \"also asked as\" phrasings and link it from the FAQ",
                "Add a glossary page that explains the society's acronyms, linked from the home page",
                "Move the page into a new \"Facilities\" section linked from the home page, and keep its current title",
              ],
              answer: 1,
              feedback: [
                "The page's content isn't the problem. People can't find it because of its name.",
                "Correct: members' words, alternative phrasings and a link from where they look make the page findable.",
                "A glossary helps a little, but newcomers search for \"borrow a laptop\" and still won't find a page titled with an acronym. Retitle it in their words.",
                "A better place helps people who browse, but the title still hides the page from anyone looking for \"borrow a laptop\".",
              ],
              explain: "Pages are found through names. Use members' words, list alternatives and link the page from where people look.",
            },
            {
              type: "single",
              prompt: "Why should you watch someone unfamiliar with your knowledge base try to find answers, rather than checking findability yourself?",
              options: [
                "Because you know where everything is, so you can't see the gaps a newcomer hits",
                "Because a second person can check the pages for spelling and broken links that you missed",
                "Because it is quicker than any other way of checking the knowledge base, including reading it",
                "Because newcomers search more carefully than experienced members, who tend to skim",
              ],
              answer: 0,
              feedback: [
                "Correct: your own knowledge hides the problems. A fresh pair of eyes reveals them.",
                "Proofreading is useful but a different check. Watching a newcomer reveals findability gaps that your own knowledge hides.",
                "It may not save time. Its value is that it reveals problems you can't see yourself.",
                "Newcomers aren't more careful searchers; they just lack the insider knowledge that hides the problems from you.",
              ],
              explain: "A findability test works because the tester doesn't share your knowledge of where things are.",
            },
          ],
          takeaways: [
            "People browse titles and search with their own words, so names decide whether content is found.",
            "Use members' vocabulary, put key words first, match the title style to the page type, and keep simple, consistent conventions.",
            "List alternative phrasings, keep tags few, use descriptive link text and run findability tests with people who don't know the knowledge base.",
          ],
          resources: [
            { title: "Introduction to Web Accessibility (W3C WAI)", url: "https://www.w3.org/WAI/fundamentals/accessibility-intro/", note: "Why accessible structure, such as headings and meaningful links, matters" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A study group wants a page for members who already know they need to change their mentor and just want the steps.",
            prompt: "Which Diátaxis type should this page be?",
            options: [
              "A how-to guide, because the reader has a specific goal and wants to achieve it",
              "A tutorial, because changing mentor is something members are learning to do for the first time",
              "Reference, because it contains steps that people look up",
              "Explanation, because it touches on how the mentoring scheme works and why mentors are matched as they are",
            ],
            answer: 0,
            feedback: [
              "Correct: a reader with a specific goal who wants the steps needs a how-to guide.",
              "Tutorials guide learners through an experience for the first time; this reader already knows what they want.",
              "Reference holds facts to look up, such as contacts and schedules, not goal-oriented steps.",
              "Why the scheme works as it does belongs in an explanation page, which the how-to can link to.",
            ],
            explain: "How-to guides serve readers who already have a goal and want the steps to reach it.",
          },
          {
            type: "multi",
            prompt: "Which are signs of good information architecture in a community knowledge base? Select all that apply.",
            options: [
              "Top-level sections named after the committees that maintain them",
              "A short start-here page linking to the most-needed pages",
              "Each fact, such as the session time, maintained in one place and linked from elsewhere",
              "Pages tagged with as many keywords as possible, so search finds them",
              "A single long index page listing all pages alphabetically",
            ],
            answers: [1, 2],
            feedback: [
              "No: members don't think in committees. Organise by what they want to do.",
              "Yes: a short front door orients visitors and routes them onward.",
              "Yes: one home per fact prevents copies drifting apart.",
              "No: piles of tags make tagging inconsistent and lists noisy. Keep tags few and put members' words in titles and \"also asked as\" lines.",
              "No: an alphabetical list of everything is hard to scan. A short start-here page and a shallow structure route readers better.",
            ],
            explain: "Good community information architecture is organised by member needs, has a short front door and keeps one home per fact. Heavy tagging doesn't replace clear names and a simple structure.",
          },
          {
            type: "single",
            prompt: "An FAQ answer has grown to six paragraphs explaining the history behind a rule. What does this most likely signal?",
            options: [
              "The answer needs headings and a short summary, but should stay in the FAQ",
              "The rule is too complicated and should be simplified",
              "The content is explanation and should move to its own explanation page, with a short FAQ answer that links to it",
              "The FAQ should be closed and questions sent to organisers, who can explain the history personally",
            ],
            answer: 2,
            feedback: [
              "Headings help scanning, but readers who want a quick answer still have to get past the history.",
              "The length shows mixed content, not a bad rule. The history is explanation, which belongs on its own page.",
              "Correct: long answers are a sign that content wants its own page of the right type.",
              "This creates a bottleneck and loses the benefit of written answers.",
            ],
            explain: "Treat the FAQ as a doorway: when an answer grows long, give the content its own page and link to it.",
          },
          {
            type: "fill",
            prompt: "In Diátaxis, the information-oriented type that members consult to look up facts, such as the session schedule or the list of channels, is called ____.",
            accept: ["reference", "reference documentation", "a reference", "reference page", "reference pages"],
            explain: "Reference documentation is consulted for facts rather than read from start to finish.",
          },
          {
            type: "order",
            prompt: "Put these steps of a findability test in order.",
            items: [
              "Prepare a few real questions in members' words and recruit a tester who doesn't know the knowledge base",
              "Ask the tester to find each answer while you watch without helping",
              "Note where they look first, the words they type and where they give up",
              "Rename pages, add alternative phrasings or links to fix what you saw",
              "Repeat the test with a new tester to check that the fixes worked",
            ],
            explain: "Prepare real questions and a fresh tester, observe quietly, fix the naming and linking problems the test reveals, then test again with someone new to confirm the fixes.",
          },
          {
            type: "scenario",
            scenario:
              "A community's pages call the weekly gathering a \"session\" on the schedule, a \"meetup\" in the FAQ and a \"class\" in the welcome tutorial. Newcomers ask whether these are three different events.",
            prompt: "What is the best fix?",
            options: [
              "Add a glossary entry explaining that the three words all mean the same weekly event",
              "Choose one word, use it on every page and record it in the naming conventions",
              "Keep the three words, but link each one to the schedule page wherever it appears",
              "Leave the three words as they are and let newcomers pick them up over time",
            ],
            answer: 1,
            feedback: [
              "A glossary entry helps a little, but readers would still meet three words for one thing.",
              "Correct: one word for one thing removes the confusion, and the convention keeps it that way.",
              "Links let readers check, but three words still suggest three events. Alternative phrasings belong in \"also asked as\" lines, not mixed through the main text.",
              "Confusion in the first weeks is exactly when people decide whether to stay.",
            ],
            explain: "Use one word for one thing, and write the choice into your naming conventions so new pages follow it.",
          },
        ],
      },
    },
    {
      id: "encouraging-contributions",
      title: "Encouraging contributions",
      summary: "Make it easy for many members to add to shared knowledge: low-barrier contribution paths, fair credit, kind review and curation that works as moderation.",
      lessons: [
        {
          id: "low-barrier-contribution-paths",
          title: "Low-barrier contribution paths",
          objectives: [
            "Identify the barriers that stop members contributing to shared knowledge",
            "Design a contribution ladder with small, real first steps",
            "Write a short contribution guide that tells people how to help and what happens next",
          ],
          body: `A knowledge base that only one person writes is a bus factor of one with a nicer layout. It will be as current as that person's spare time allows, and it will stop when they do. The aim is a knowledge base that many members add to in small ways, with a few stewards keeping it coherent.

That rarely happens by announcing "contributions welcome!" It happens when contributing is easy, safe and clearly useful.

## Why members don't contribute

Most members who never contribute are not uninterested. Common reasons include:

- **They don't know they can.** The knowledge base looks finished and official, as if only organisers may touch it.
- **They're afraid of getting it wrong in public.** Editing a shared page feels exposed, especially for newcomers.
- **The tool is a barrier.** Contributing requires a version control system, wiki markup, an account they don't have or permissions they must request.
- **They don't know what's needed.** "Help improve our docs" gives no starting point.
- **Nothing happened last time.** A suggestion that got no reply teaches people not to bother again.

Each of these is a design problem with a design answer.

## A contribution ladder

[Welcoming New Learners](#/course/welcoming-new-learners) introduces **legitimate peripheral participation**: newcomers learn by taking part in real but small ways and moving inward. Knowledge contribution works the same way. A **contribution ladder** shows the steps from the edge to the centre:

1. **Flag a problem.** "This answer is out of date" or "this link is broken", through a button, a reaction or a quick message.
2. **Suggest an improvement.** A comment such as "Step 3 didn't work on my laptop; this did."
3. **Make a small edit.** Fix a typo, a link or an unclear sentence.
4. **Write an entry from a template.** Turn an answer they gave or received into an FAQ entry.
5. **Review others' contributions.** Check accuracy and help newer contributors.
6. **Steward a section.** Take ownership of keeping part of the knowledge base current.

Every rung is real work that matters. Most members will stay on the first two or three, and that is fine. A knowledge base where hundreds of people flag problems is healthier than one where three people write everything.

## Lowering each barrier

Practical ways to make the ladder easy to climb:

- **Accept contributions wherever people are.** "Post in the knowledge base ideas channel and a steward will write it up" lets people contribute without learning the tool.
- **Put a "suggest a change" route on every page**, such as a link to a form, a comment box or the page's edit history.
- **Offer templates** so contributors know what a good entry contains.
- **Keep a "help wanted" list** of specific small tasks: "Add the Windows steps to the setup guide", "Check the links on the resources page".
- **Say that drafts are welcome.** Make clear that stewards will tidy formatting and wording, so contributors only need to get the substance right.
- **Pair on a first contribution** for anyone who wants it, much as a buddy helps with a first session.
- **Respond quickly to first contributions.** The first response shapes whether someone contributes again.

## A short contribution guide

A contribution guide answers the questions a would-be contributor has. Keep it to one page:

- What kinds of help are most needed right now.
- Two or three ways to contribute, from easiest to most involved.
- What happens next, and roughly how long a response takes.
- Style basics, with links to templates and naming conventions.
- How contributors are credited.
- A link to the community's guidelines or code of conduct.

:::example Illustrative scenario: Callum's teacher network
Callum, a fictional coordinator, runs a network of secondary school computing teachers who share lesson resources in a shared drive. For a year, almost all new resources come from the same four teachers. When he asks others why, they say they don't have edit access, aren't sure of the folder naming rules and worry their lessons aren't polished enough.

He makes three changes. A short "Share a lesson idea" form lets any teacher submit a resource with a few fields, without drive access. A help-wanted list names small tasks such as "Test the networking lesson with a Year 9 class and note what didn't work". And a monthly half-hour online "tidy-up" call lets anyone watch and help as submissions are filed and formatted. Over the next term, resources start arriving from teachers who had never contributed before, several of them from people who began by testing someone else's lesson. The open channel also attracts spam links, so Callum adds a moderation step, and for a while some submissions wait more than a week for a reviewer.
:::

## Template: a one-page contribution guide

\`\`\`text
Helping with the [community name] knowledge base

Most needed right now
- [specific small task]   - [specific small task]   - [specific small task]

Three ways to help
1. Spotted a problem? Use "Suggest a change" on any page, or post in [channel].
2. Have an answer worth keeping? Fill in [template link] - rough drafts are fine.
3. Want to do more? Review new entries or look after a section. Ask [steward].

What happens next
A steward replies within [time]. We tidy formatting; you keep the credit.

Credit: contributors are thanked on each entry and in [change notes]. Tell us how you'd like to be named.
Please follow our [guidelines link].
\`\`\`

## Common mistakes

- **"Contributions welcome!" with no specifics.** Name small, concrete tasks people can pick up.
- **Requiring tool skills first.** Let people contribute in the channels they already use; stewards can handle the tool.
- **Holding first contributions to a perfection standard.** Fix small things yourself and thank the contributor.
- **Slow or no response.** An unanswered suggestion teaches people not to try again.

:::key Make the first rung easy
Offer a ladder of real contributions from flagging a problem to stewarding a section, remove tool barriers, name specific tasks and respond quickly.
:::`,
          keyTerms: [
            { term: "Contribution ladder", definition: "A sequence of ways to contribute, from small, low-risk steps such as flagging a problem to larger roles such as stewarding a section." },
            { term: "Contribution guide", definition: "A short page that tells would-be contributors what help is needed, how to give it, what happens next and how they will be credited." },
            { term: "Help-wanted list", definition: "A list of specific, small tasks that members can pick up to contribute." },
          ],
          exercise: {
            type: "order",
            title: "Climb the contribution ladder",
            prompt: "Put these ways of contributing to a knowledge base in order, from the smallest, lowest-risk step at the edge of the community to the largest responsibility at its centre.",
            items: [
              "React to an entry to flag that it looks out of date",
              "Comment with a suggestion: \"Step 3 failed for me; this worked instead\"",
              "Fix a broken link or a typo directly",
              "Write a new FAQ entry from the template",
              "Review a newer member's draft entry",
              "Take ownership of keeping the setup guides current",
            ],
            explain:
              "Each step asks for a little more time, skill and visibility than the one before, but every step is real, useful work. Most members will contribute at the first few rungs, and a healthy knowledge base depends on them.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "An online study group's knowledge base lives in a code repository. Only members who know how to open a pull request can change it. The organisers say they would love more contributors but nobody offers.",
              prompt: "Which change would most lower the barrier?",
              options: [
                "Run a three-hour workshop on version control and require it before anyone may contribute to the knowledge base",
                "Add a \"suggest a change\" form to each page and let stewards turn suggestions into edits",
                "Write an illustrated guide to opening a pull request and link it from every page",
                "Move the knowledge base to a wiki, since wikis are easier to edit than a code repository",
              ],
              answer: 1,
              feedback: [
                "Teaching version control may be useful later, but making it a requirement keeps the barrier in place.",
                "Correct: members can contribute in ways they already know, and stewards handle the tool.",
                "A guide helps people who want to learn the tool, but everyone would still have to learn it just to fix a typo.",
                "A wiki might suit some members, but it's a big move that still asks everyone to learn a new tool. A suggestion route works with what members already know.",
              ],
              explain: "Let people contribute through channels they already use, and let stewards handle the tool.",
            },
            {
              type: "single",
              prompt: "Why does a contribution ladder start with steps as small as flagging a problem?",
              options: [
                "Because small, low-risk steps let many more members take part, and some of them will move on to larger contributions",
                "Because flagging problems is more important than writing entries",
                "Because newcomers need to learn the style guide before they edit pages",
                "Because it reduces the number of contributions that stewards have to review each week, which keeps their workload manageable",
              ],
              answer: 0,
              feedback: [
                "Correct: like legitimate peripheral participation, small real steps open a path inward without pushing anyone.",
                "Writing entries matters too. Flagging is simply the easiest place to start.",
                "Newcomers can edit at any time. The ladder offers easier starting points, not a test to pass first.",
                "Flags still need responses. The aim is wider participation, not less work.",
              ],
              explain: "Small, real first steps widen participation and give people a visible path to larger contributions.",
            },
          ],
          takeaways: [
            "Members often don't contribute because they don't know they can, fear getting it wrong, face tool barriers or got no response before.",
            "A contribution ladder offers real steps from flagging a problem to stewarding a section, and most members will stay on the lower rungs.",
            "Accept contributions where people are, name specific tasks, welcome drafts, publish a short contribution guide and respond quickly.",
          ],
          resources: [
            { title: "Building Welcoming Communities (Open Source Guides)", url: "https://opensource.guide/building-community/", note: "Advice on making it easy for new contributors to take part" },
            { title: "Legitimate peripheral participation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Legitimate_peripheral_participation", note: "How newcomers learn by taking part at the edge and moving inward" },
          ],
        },
        {
          id: "attribution-and-credit",
          title: "Attribution and credit",
          objectives: [
            "Explain why visible, specific credit supports contribution and belonging",
            "Recognise and credit invisible knowledge work such as reviewing and tidying",
            "Respect contributors' choices about how, and whether, they are named",
          ],
          body: `Much of the work that keeps community knowledge alive is invisible. Someone notices a broken link and fixes it. Someone answers a question so clearly that it becomes the FAQ entry. Someone spends an evening merging three duplicate pages. If nobody notices, the people doing this work may conclude that it doesn't matter, and stop.

Credit is how a community shows that it noticed.

## Why credit matters

Credit does several jobs at once.

It **recognises effort**. Being thanked specifically for something you did is one of the clearest signals that you belong and that your contribution counted.

It **supports motivation**. Self-determination theory (Ryan and Deci, 2000), a well-established framework in psychology, describes three basic needs: competence (feeling capable), autonomy (acting by choice) and relatedness (feeling connected to others). Specific, sincere credit speaks to competence and relatedness without turning contribution into a transaction.

It **records where knowledge came from**. A "thanks to" line tells readers who to ask for more and lets maintainers trace an answer back to its source.

## Credit the invisible work

Communities tend to credit the most visible work: the person who wrote the polished guide or gave the talk. But knowledge work includes much more:

- answering questions in chat that later become entries;
- reviewing drafts and catching errors;
- testing instructions on a different computer;
- reporting problems and out-of-date pages;
- tidying, merging and renaming;
- moderating and curating.

If only writers are credited, reviewers and tidiers learn that their work is second-class, and those roles become hard to fill.

## Ways to give credit

Credit works best when it is specific, timely and proportionate:

- **"Thanks to" lines** on entries, naming the people whose answers, tests or reviews shaped them.
- **Change notes** that name contributors: "Updated the Windows steps, thanks to Sara's testing."
- **Shout-outs** at sessions or in a newsletter, naming what someone did, not just that they "helped".
- **A contributors page** listing everyone who has contributed, including reviewers and reporters.
- **Portfolio-friendly records** that contributors can point to, if they want to show their work to others.

"Thanks, everyone!" is pleasant but forgettable. "Thanks to Kemal for rewriting the recursion guide after testing it with three beginners" tells people what good contribution looks like.

## Choice and consent

Not everyone wants to be named. Some people prefer a username, initials or no credit at all. Some have good reasons to keep their name off public pages, for example for personal safety. Young people's names and details should be handled according to your organisation's policies.

So ask. A simple question in the contribution guide or on the contribution form, "How would you like to be credited?", with options for full name, username, initials or none, respects people's choices. Record the answer and use it consistently.

## Fairness and competition

Watch for patterns in who gets credited. If credit flows mainly to people who are already visible, or to whoever made the final edit, the community's picture of who contributes will be skewed.

Be careful, too, with leaderboards and contribution counts. They can turn knowledge sharing into a competition, reward many small edits over careful ones and discourage people who contribute in less countable ways. Recognition should celebrate contribution, not rank people.

## Reuse and permission

Be clear about how shared content may be reused. Many communities choose an open licence for their knowledge base so that members and others can reuse it freely. This course isn't legal advice, so check any policy your organisation has. Whatever you choose, don't copy material from elsewhere without permission and attribution, and don't republish private messages without the writer's agreement.

:::example Illustrative scenario: Oluwaseun's exam study group
Oluwaseun, a fictional organiser of a peer-led study group for accounting students at a further education college, notices that the group's shared revision guide credits only the two members who formatted it. Yet most of its practice questions were written by other members, and several more had checked the worked answers.

She adds a "Thanks to" line to each section naming the question writers and checkers, and a short form asking how each contributor would like to be credited. Most choose their first name, one chooses initials and one prefers not to be named. At the next session she thanks the checkers specifically for catching two wrong answers before an exam. The following term, more members volunteer to check answers, a job that had previously been hard to fill.
:::

## Template: credit preferences and thanks

\`\`\`text
How would you like to be credited for your contributions?
( ) Full name: ________   ( ) Username: ________   ( ) Initials   ( ) Please don't name me

Thanks line on an entry:
Thanks to: [name] (original answer), [name] (tested on Windows), [name] (review)

Change note:
[date] - [what changed]. Thanks to [name] for [specific contribution].
\`\`\`

## Common mistakes

- **Generic thanks.** "Thanks, all" is kind but forgettable. Name what each person did.
- **Crediting only visible work.** Reviewers, testers, reporters and tidiers make the knowledge base trustworthy. Credit them too.
- **Naming people without asking.** Ask how people want to be credited, and respect "don't name me".
- **Turning credit into a competition.** Leaderboards and counts reward quantity and can discourage careful contributors.

:::key Specific, fair and chosen
Credit contributions specifically, include the invisible work, let people choose how they are named, and avoid turning recognition into ranking.
:::`,
          keyTerms: [
            { term: "Attribution", definition: "Naming the source or contributors of a piece of content." },
            { term: "Invisible work", definition: "Contributions that keep shared knowledge useful but are easy to overlook, such as reviewing, testing, tidying and reporting problems." },
            { term: "Self-determination theory", definition: "A framework in psychology that links motivation to the needs for competence, autonomy and relatedness." },
          ],
          exercise: {
            type: "reflect",
            title: "Design a credit plan",
            prompt: `For a learning community you know, or the fictional community in the capstone brief:

1. List at least six kinds of knowledge work that happen, including at least three that are usually invisible.
2. For each, describe how it could be credited specifically and in proportion to the work.
3. Write the question you would use to ask contributors how they want to be named, with the options you would offer.
4. Identify one way your credit plan could accidentally become unfair or competitive, and how you would prevent it.`,
            guidance: `A strong answer:

- **Includes invisible work** such as reviewing, testing, reporting problems, tidying, merging and moderating, not only writing.
- **Proposes specific, proportionate credit**, for example a "thanks to" line naming the tester, rather than general thanks or a points system.
- **Offers a real choice about naming**, including a username, initials and no credit, and says how the choice will be recorded and respected.
- **Mentions any organisational policy** that applies, for example to young people's names.
- **Spots a realistic risk**, such as credit flowing only to final editors or a leaderboard rewarding many tiny edits, and proposes a concrete safeguard.
- **Connects credit to motivation and belonging**, not to ranking members.

Worked example (shortened): writing FAQ entries (thanks line on the entry); reviewing contributions (named on the contributors page as reviewers); testing guides with newcomers (thanks line naming testers); fixing broken links (monthly "what's new" note thanks the gardener); answering in chat (harvested entries credit the original answerer, with their agreement); running the review hour (thanked at the term meeting). Naming question: "How would you like to be credited: full name, first name only, a username, or not at all?" Risk: credit flows only to people who write new pages. Safeguard: every "what's new" note also names reviewers, testers and tidiers, and there is no count of edits per person.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A community plans a public \"Top contributors\" leaderboard that counts edits to the knowledge base each month, with a badge for first place.",
              prompt: "What is the main risk, and what would you suggest instead?",
              options: [
                "Little risk: public rankings motivate members to contribute more, and many communities use them",
                "It rewards many small edits over careful work and ranks people; use specific thanks lines, change notes and a contributors page that includes reviewers and testers",
                "It leaves out reviewers; count review comments as edits too",
                "It should count words written rather than edits",
              ],
              answer: 1,
              feedback: [
                "Rankings can motivate some people, but they also turn contribution into competition and reward what is easy to count.",
                "Correct: counts reward quantity and rank people. Specific, inclusive credit celebrates contribution without competition.",
                "Counting reviews too still ranks people and rewards what is easy to count. Specific thanks and an inclusive contributors page recognise reviewers without a competition.",
                "Counting words rewards length, which is no better a measure of useful contribution.",
              ],
              explain: "Credit should recognise contributions specifically and fairly, not rank people by what is easy to count.",
            },
            {
              type: "single",
              prompt: "A contributor who has written several excellent entries says they would prefer not to be named anywhere public. What should you do?",
              options: [
                "Name them only in the change notes, which few readers ever open",
                "Credit them by their initials on each entry instead, without asking them about it",
                "Respect their choice, record it, and credit the entries as \"a community member\"",
                "Check with the other organisers, then decide together how they should be credited",
              ],
              answer: 2,
              feedback: [
                "Change notes are public too. Credit should not override someone's choice about their own name, however few people see it.",
                "Initials still identify them, and this overrides their choice without asking. Credit them in the form they want, including no name.",
                "Correct: respect the choice, record it so it is applied consistently, and still acknowledge the contribution.",
                "How a contributor is credited is their choice, not the organisers'. Ask them and respect the answer.",
              ],
              explain: "Ask contributors how they want to be credited and respect the answer, including no name at all.",
            },
          ],
          takeaways: [
            "Specific credit recognises effort, supports motivation and belonging, and records where knowledge came from.",
            "Credit the invisible work of reviewing, testing, reporting and tidying as well as writing.",
            "Ask contributors how they want to be named, respect their choice, and avoid turning credit into competition.",
          ],
          resources: [
            { title: "Self-determination theory (Wikipedia)", url: "https://en.wikipedia.org/wiki/Self-determination_theory", note: "Further reading: competence, autonomy and relatedness as basic psychological needs" },
            { title: "Ryan and Deci (2000), Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being", url: "https://doi.org/10.1037/0003-066X.55.1.68", note: "American Psychologist 55(1), 68-78. A widely cited overview of the theory" },
          ],
        },
        {
          id: "reviewing-kindly-and-curation",
          title: "Reviewing contributions kindly, and curation as moderation",
          objectives: [
            "Review contributions for accuracy, fit, clarity and safety in a way that encourages contributors",
            "Make consistent curation decisions: accept, ask for changes, merge or remove",
            "Recognise when content needs moderation or escalation rather than editing",
          ],
          body: `Every contribution needs a response. Review keeps the knowledge base accurate and coherent. The way you review decides whether the contributor ever contributes again. And deciding what stays, what changes and what goes is a form of moderation, because it shapes what the whole community comes to believe.

## What review is for

A review checks a contribution against a few questions:

- **Accuracy.** Is it correct, and is it current?
- **Fit.** Is it the right type of page, in the right place, and not a duplicate?
- **Clarity.** Can the intended reader follow it?
- **Safety.** Does it contain personal data, harmful advice or anything that breaks the community's guidelines?

Review is not a test of the contributor's writing style. Stewards can tidy wording and formatting themselves.

## Reviewing kindly

Kind review is not the same as soft review. You can ask for real changes and still leave the contributor glad they tried. A few habits help:

1. **Start with thanks**, and say specifically what works: "The step-by-step format is really easy to follow."
2. **Separate must-fix from nice-to-have.** Be clear about the one thing that has to change before publishing, and offer the rest as suggestions.
3. **Explain why.** "Let's remove the screenshot, because it shows another member's email address" teaches the reason, not just the rule.
4. **Suggest wording** instead of only pointing at problems.
5. **Fix tiny things yourself**, such as typos and formatting, and say you did.
6. **Respond quickly**, especially to first contributions.

Take extra care with first-time contributors. A long list of corrections on someone's first entry can feel like a rejection, even when it is meant as help.

## Curation decisions

When a contribution arrives, a steward usually makes one of a few decisions:

- **Accept**, fixing small issues themselves.
- **Ask for changes**, when something important needs the contributor's input.
- **Merge** it into an existing entry, when it duplicates something already there but adds value.
- **Decline with a reason**, when it doesn't belong, such as content outside the community's scope, and point to where it might fit.
- **Remove and follow the moderation process**, when it breaks the community's guidelines.

These decisions shape what the community treats as true and important. So they should follow criteria that are written down, published in the contribution guide and applied in the same way to everyone, organisers included.

## When content crosses a line

Some content needs moderation, not editing: harassment or mockery of members, spam, content copied without permission, other people's personal data, or advice that could cause real harm. Hide or remove it promptly, record what you did and why, and follow your community's guidelines and moderation process. The [Conflict Resolution for Study Groups](#/course/study-group-conflict-resolution) course covers moderation ladders and documentation in depth.

If a contribution suggests that someone may be at risk of harm, don't investigate it yourself. Keep it out of the published knowledge base, and pass it straight to your community's designated contact.

:::warning When a contribution raises a safety concern
Follow your organisation's safeguarding policy and local law. This course does not replace them or your organisation's training.

- **If anyone is in immediate danger, call emergency services** first, then tell your designated contact.
- **Possible harm, including a concern about an adult's conduct** (a member, volunteer or organiser): don't investigate, don't question or warn the person concerned, and don't discuss it in organiser channels. Write down what you saw and when, and pass it the same day to the designated contact, who decides what happens next and who is told.
- **If someone tells you they are thinking of harming themselves**, ask them directly and calmly whether they are thinking about suicide, and whether they are safe right now. Asking about suicide directly does not appear to raise risk ([Dazzi and colleagues, 2014](https://doi.org/10.1017/S0033291714001299), a review of the evidence). Stay with them, in person or in the conversation, while you get help, give them a crisis line for where they are, and pass the concern to the designated contact.
- **If members under 18 may take part**, your organisation's child-safeguarding policy applies. The designated contact should be a responsible adult, private one-to-one contact with young members should happen only where the policy allows it, and young people's personal details never belong in notes or the knowledge base.
:::

## When people disagree about the answer

Sometimes two members disagree about what an entry should say. Ask both for evidence, such as a source, a test or an example. If the disagreement is about preference rather than fact, the section's steward decides, and records the reasoning, possibly in the decision log. If it can't be settled, say so on the page: "There are two common approaches; here is when each fits."

:::example Illustrative scenario: Bao reviews a first entry
Bao, a fictional steward in an online community for people training to teach English, receives a first contribution from Sofia: a guide to running a speaking activity online. The content is excellent, but the guide is very long, mixes the steps with a page of background about why speaking practice matters, and includes a screenshot showing another trainee's full name and email address.

Bao replies the same day. He thanks Sofia and names what is strong: the timings and the backup plan for when breakout rooms fail. He explains that he has removed the screenshot because it showed someone's contact details, and replaced it with a cropped version. He suggests one change: splitting the background into a short explanation page, so the how-to guide is quick to use in a lesson. He offers to help with the split. Sofia does it herself the next day, and a month later she volunteers to review new activity guides.
:::

## Template: a kind review comment

\`\`\`text
Thanks for this, [name]! [Specific thing that works well].

Before we publish:
- [The one must-fix change, and why]

Suggestions (optional):
- [Nice-to-have, with suggested wording]

I've already: [small fixes you made, e.g. fixed two typos and added the review date]
Happy to help with any of this. [Your name], steward for [section]
\`\`\`

## Common mistakes

- **Silent rejection.** Never decline without a reason and, where possible, a suggestion of where the content could go.
- **Nitpicking first contributions.** Fix small things yourself; ask only for what truly needs the contributor.
- **Inconsistent standards.** Publish your criteria and apply them to everyone, including organisers.
- **Rewriting everything.** If the steward rewrites every contribution from scratch, contributors learn their work isn't wanted.

:::key Kind, clear and consistent
Thank first, ask only for what matters and explain why, follow published criteria for every curation decision, and moderate or escalate when content crosses a line.
:::`,
          keyTerms: [
            { term: "Curation", definition: "Deciding what goes into a shared collection, how it is organised, and what is merged, revised, archived or removed." },
            { term: "Must-fix", definition: "A change that has to be made before a contribution is published, as distinct from optional suggestions." },
            { term: "Curation criteria", definition: "Written, published standards that stewards use to decide what is accepted, changed, merged or removed." },
          ],
          exercise: {
            type: "classify",
            title: "Make the curation decision",
            prompt: "You are a steward for a study group's knowledge base. Sort each incoming contribution into the decision you would make.",
            categories: ["Accept, fixing small issues yourself", "Ask for changes", "Merge into an existing entry", "Remove and follow the moderation process"],
            items: [
              { text: "A clear, accurate how-to guide with two typos and a broken link", category: "Accept, fixing small issues yourself" },
              { text: "A first-time contributor's accurate FAQ answer that is missing its owner and review date", category: "Accept, fixing small issues yourself" },
              { text: "A how-to guide that skips two steps, so readers can't follow it without guessing", category: "Ask for changes" },
              { text: "A useful explanation that also contains a long set of instructions and is twice as long as it needs to be", category: "Ask for changes" },
              { text: "A new entry on resetting passwords that repeats an existing entry but adds one useful extra tip", category: "Merge into an existing entry" },
              { text: "A second \"When are sessions?\" entry with the same times as the existing one, plus other ways people phrase the question", category: "Merge into an existing entry" },
              { text: "A page that mocks a named member's question", category: "Remove and follow the moderation process" },
              { text: "A post advertising an unrelated paid course, with a referral link", category: "Remove and follow the moderation process" },
            ],
            explain:
              "Small issues are the steward's to fix. Missing substance needs the contributor. Duplicates with something new are merged so there is one trusted entry. Content that breaks the guidelines, such as mockery or spam, is a moderation matter, not an editing one.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A newcomer submits their first FAQ entry. It is accurate and useful, but it has several typos, odd formatting and no review date.",
              prompt: "What is the best review response?",
              options: [
                "Send back a detailed list of the typos and formatting problems and ask them to fix each one themselves",
                "Thank them, name what's useful, fix typos, format and date yourself, publish and say what changed",
                "Fix the typos and formatting, add a date and publish it quietly, without contacting the contributor",
                "Decline it for now and ask them to work through the style guide before resubmitting a corrected version",
              ],
              answer: 1,
              feedback: [
                "A long list of small corrections on a first entry can feel like rejection. These are fixes a steward can make.",
                "Correct: thanks, specific praise and fixing small things yourself make it likely they will contribute again.",
                "Fixing and publishing is good, but silence misses the chance to thank them and show what you changed, which is how they learn the style.",
                "Declining accurate, useful content over typos discourages exactly the contributors you need.",
              ],
              explain: "For first contributions, thank the contributor, fix small issues yourself and explain what you did.",
            },
            {
              type: "single",
              prompt: "Why should curation criteria be written down and applied to everyone, including organisers?",
              options: [
                "Because curation decisions shape what the community treats as true and important, so they need to be fair and predictable",
                "Because criteria applied to everyone make each review quicker and need fewer reviewers",
                "Because written rules let stewards skip using their own judgement",
                "Because members trust entries more when they know an organiser has approved them",
              ],
              answer: 0,
              feedback: [
                "Correct: curation is a form of moderation, and consistency is what makes it trustworthy.",
                "Speed isn't the point. Curation shapes what the community treats as true, so it has to be fair and predictable whoever wrote the entry.",
                "Criteria guide judgement; they don't replace it.",
                "Organiser approval isn't the point; the criteria apply to organisers' own entries too. Curation is trusted when it is fair and predictable for everyone.",
              ],
              explain: "Curation shapes the community's shared knowledge, so its criteria should be public and applied consistently.",
            },
          ],
          takeaways: [
            "Review contributions for accuracy, fit, clarity and safety, not for style that a steward can tidy.",
            "Review kindly: thank specifically, separate must-fix from suggestions, explain why and fix small things yourself.",
            "Curation is moderation: follow published criteria, remove content that breaks guidelines, and escalate possible harm to the designated contact.",
          ],
          resources: [
            { title: "Content moderation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Content_moderation", note: "Overview of how communities and platforms decide what content stays" },
            { title: "Peer review (Wikipedia)", url: "https://en.wikipedia.org/wiki/Peer_review", note: "The general practice of colleagues evaluating each other's work" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A community's knowledge base has a big \"Contributions welcome!\" banner, but in a year only the two organisers have added anything. Members say they don't know where to start and assume the pages are \"official\".",
            prompt: "What is the most useful first step?",
            options: [
              "Publish a short help-wanted list of specific small tasks and a \"suggest a change\" route on every page",
              "Rewrite the welcome banner to stress that every member's knowledge is valued",
              "Ask the organisers to write more entries themselves first, filling the remaining gaps before inviting members in",
              "Invite each member by name to write a full entry on a topic they know well",
            ],
            answer: 0,
            feedback: [
              "Correct: specific tasks and an easy route turn a general welcome into something people can actually do.",
              "A warmer welcome still doesn't tell anyone what to do or make the pages feel less official.",
              "More organiser-written pages would make the knowledge base look even more \"official\" and leave members no clearer about where to start.",
              "A personal invitation helps, but a full entry is still a big first step for someone unsure what belongs on \"official\" pages.",
            ],
            explain: "Specific small tasks and an easy suggestion route lower the barrier far more than a general invitation.",
          },
          {
            type: "multi",
            prompt: "Which of these are features of a kind, useful review of a contribution? Select all that apply.",
            options: [
              "Listing every small typo for the contributor to fix themselves",
              "Starting with specific thanks for what works",
              "Separating the one must-fix change from optional suggestions",
              "Explaining the reason for a change, such as removing someone's personal data",
              "Asking the contributor to rewrite the entry in the house style before it goes live",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No: a steward can fix small typos. Long lists of nitpicks discourage contributors.",
              "Yes: specific thanks shows the contribution was valued.",
              "Yes: contributors know exactly what has to change and what is optional.",
              "Yes: explaining why teaches the principle, not just the rule.",
              "No: a steward can fix style in minutes. Sending an accurate entry back for restyling delays it and discourages the contributor.",
            ],
            explain: "Kind review thanks specifically, is clear about what must change, explains why and handles small fixes itself.",
          },
          {
            type: "single",
            prompt: "Which credit practice best supports both motivation and fairness?",
            options: [
              "A monthly leaderboard of the most edits",
              "Thanking \"everyone who helped\" at the end of each term, so that nobody is left out",
              "Crediting just the person who made the final edit to each page, since they are responsible for how it looks to readers",
              "Specific \"thanks to\" lines naming writers, testers and reviewers, as each prefers",
            ],
            answer: 3,
            feedback: [
              "Leaderboards rank people and reward what is easy to count.",
              "General thanks is kind and includes everyone, but it doesn't recognise what anyone actually did.",
              "This hides the invisible work of writers, testers and reviewers.",
              "Correct: specific, inclusive credit with consent recognises real contributions fairly.",
            ],
            explain: "Specific, inclusive credit that respects naming choices recognises contributions without turning them into a competition.",
          },
          {
            type: "fill",
            prompt: "Deciding what goes into a shared collection, how it is organised, and what is merged, revised, archived or removed is called ____.",
            accept: ["curation", "curating", "content curation", "knowledge curation"],
            explain: "Curation decides what the collection contains, which is why it works as a form of moderation.",
          },
          {
            type: "scenario",
            scenario:
              "While reviewing a new entry, a steward notices a comment in it that suggests a young member may be being harmed at home.",
            prompt: "What should the steward do?",
            options: [
              "Message the member privately to ask gentle questions about home before involving anyone else",
              "Remove the comment, then watch the member's later entries for anything similar",
              "Pass the concern straight to the community's designated contact and follow the organisation's safeguarding policy",
              "Post in the organisers' channel asking whether anyone knows the member's family",
            ],
            answer: 2,
            feedback: [
              "Investigating is not a steward's role and could make things worse.",
              "Removing the comment may be right, but waiting for more signs could leave a young person at risk.",
              "Correct: concerns about possible harm go straight to the designated contact, under the organisation's policy.",
              "Sharing the concern widely breaches confidentiality and doesn't get help to the right person.",
            ],
            explain: "Possible harm is a safeguarding matter: don't investigate, and pass it promptly to the designated contact under your organisation's policy and local law. If the young member may be in immediate danger, call emergency services first.",
          },
          {
            type: "short",
            prompt: "A member asks why your community lets people suggest knowledge base changes in chat instead of insisting they learn the wiki. Explain your reasoning, using the idea of a contribution ladder.",
            modelAnswer:
              "Most members won't contribute if the first step requires learning a new tool, because it adds a barrier and makes contributing feel official and risky. A contribution ladder offers small, real first steps, such as flagging a problem or suggesting a fix in chat, which far more people can take. Stewards then turn suggestions into edits, so the knowledge base improves and the member sees their contribution matter. Some of those members later move up the ladder to writing entries, reviewing or looking after a section, and some never do, which is fine. Many small contributions keep the knowledge base current and spread the work beyond a few people.",
            keyPoints: [
              "Tool requirements are a barrier that stops many members contributing",
              "A contribution ladder offers small, real first steps such as flagging or suggesting",
              "Stewards handle the tool, so suggestions still improve the knowledge base",
              "Some members move up the ladder over time, and staying on the lower rungs is fine",
            ],
          },
        ],
      },
    },
    {
      id: "keeping-knowledge-alive",
      title: "Keeping knowledge alive",
      summary: "Keep the knowledge base trustworthy over time: clear ownership, review cycles that match how fast things change, and careful archiving with change notes.",
      lessons: [
        {
          id: "ownership-and-stewardship",
          title: "Ownership and stewardship",
          objectives: [
            "Explain what owning a section of a knowledge base does and does not involve",
            "Assign ownership to roles, with backups, so it survives people moving on",
            "Plan sustainable stewardship with time-limited terms and handovers",
          ],
          body: `Content without an owner decays. A page that "everyone" looks after is a page nobody checks, because everyone assumes someone else will. Ownership is the simple, unglamorous practice that keeps a knowledge base trustworthy after the enthusiasm of launching it has faded.

## What an owner does

Owning a section does not mean writing all of it. An owner, often called a **steward**, is responsible for the section being accurate and useful. In practice that means:

- reviewing the section's pages when they are due;
- responding to suggestions, flags and contributions;
- deciding, using the community's curation criteria, what goes in and what is archived;
- recruiting and thanking contributors;
- raising problems they can't fix alone.

Most of the writing can and should come from contributors. The steward keeps it coherent and current.

## Roles, not only people

If every page says "Owner: Yusuf", the knowledge base has quietly become dependent on Yusuf. When he graduates or moves on, nobody knows who looks after what.

Assign ownership to **roles** where you can: "Schedule pages: session coordinator", "Setup guides: tech lead", "Mentoring pages: mentoring coordinator". Show the current holder's name beside the role, so readers know who to contact, but let ownership move with the role. When a new session coordinator takes over, they inherit the schedule pages automatically.

Give each important section **two people**: an owner and a backup. That keeps the bus factor at two even for maintenance.

## Roles in a knowledge base

Larger communities often divide the work:

| Role | Responsibility |
|---|---|
| Section steward | Keeps one section accurate, responds to suggestions and reviews it on schedule |
| Reviewer | Checks new contributions for accuracy, fit, clarity and safety |
| Gardener | Tidies: merges duplicates, fixes links, renames pages for findability |
| Coordinator | Keeps the map of sections and owners, and runs the review calendar |
| Contributor | Flags problems, suggests changes and writes entries |

"Gardening" is a term some wiki communities use for the steady, small tidying work that keeps a collection healthy. In a small community, one person may hold several of these roles. That's fine, as long as no section depends on a single person with no backup.

## Make ownership visible

Readers and contributors need to know who looks after each page. Put the owner and the last-reviewed date on every page, and keep a single ownership table listing every section, its owner role, the current holder, the backup and the review interval. The table is also the coordinator's main tool for spotting gaps.

## Sustainable stewardship

Stewardship is volunteer work in most learning communities, so plan for people's limits:

- **Time-limited terms.** Ask people to steward a section for a term or six months, with an easy option to renew. A defined end makes it easier to say yes and easier to step down.
- **Handovers.** When a steward changes, a short handover covers open suggestions, pages due for review and anything unusual.
- **Permission to step back.** Make it normal to say "I can't do this next term" without guilt. A clear process for stepping down is far better than quiet abandonment.

Larger communities need more than this, including succession planning for leadership roles, which the [Scaling a Mentor Community](#/course/scaling-mentor-communities) course covers.

## Orphaned content

Sometimes a section loses its owner and nobody notices. Run a regular **orphan check**: compare the ownership table with current members and roles. For each orphaned section, find a new owner or, if nobody can take it on, decide whether the content should be archived. An honest archive is better than an unmaintained page that looks official.

:::example Illustrative scenario: Yusuf hands over the club wiki
Yusuf, a fictional student, founded his community college's programming club and wrote most of its wiki. Every page lists him as owner. In his final term, he realises nobody else knows which pages are current.

With the committee, he replaces his name with roles: the events officer owns the schedule and room pages, the tech lead owns the setup guides, and the welfare officer owns the pages on getting help. Each role has a named backup. He writes a one-page handover for each section listing pages due for review and open suggestions, and he and each new owner review one page together. The committee adds an orphan check to the first meeting of every term.
:::

## Template: ownership table

\`\`\`text
Knowledge base ownership       Coordinator: [role] (currently [name])   Last orphan check: [date]

Section          | Owner role          | Current holder | Backup   | Review every | Term ends
---------------- | ------------------- | -------------- | -------- | ------------ | ---------
Start here       | Welcome coordinator | [name]         | [name]   | 1 term       | [date]
Taking part      | Session coordinator | [name]         | [name]   | 1 month      | [date]
Setup guides     | Tech lead           | [name]         | [name]   | 1 term       | [date]
How we work      | Chair               | [name]         | [name]   | 1 year       | [date]
\`\`\`

## Common mistakes

- **"Everyone owns it."** Shared responsibility with no named owner means nobody checks. Name an owner and a backup.
- **Expecting owners to write everything.** Stewards keep sections coherent; contributors do most of the writing.
- **Ownership by personal name only.** Assign roles so ownership survives people moving on.
- **Open-ended appointments.** Time-limited terms and handovers make stewardship sustainable.

:::key Every section has a role, a person and a backup
Assign ownership to roles, show the current holder and backup on every page, limit terms, hand over well and check regularly for orphaned content.
:::`,
          keyTerms: [
            { term: "Steward", definition: "The person or role responsible for keeping a section of the knowledge base accurate and for helping others contribute to it." },
            { term: "Gardening", definition: "Small, steady tidying work such as merging duplicates, fixing links and renaming pages, as some wiki communities call it." },
            { term: "Orphaned content", definition: "Pages or sections whose owner has left or stepped back, so that nobody is maintaining them." },
          ],
          exercise: {
            type: "reflect",
            title: "Build an ownership table",
            prompt: `A volunteer-run coding club for teenagers and adults has a knowledge base with five sections: Start here, Sessions and schedule, Setting up your computer, Projects and showcase, and How we run the club. Eight volunteers are active; two of them, the organisers, currently fix everything.

Build an ownership table for this knowledge base. For each section give an owner role, a current holder (invented names are fine), a backup and a review interval. Then add one line each on who reviews new contributions, who does the gardening work (merging duplicates, fixing links) and who keeps the map of owners and runs the review calendar.`,
            guidance: `A strong table:

- **Assigns every section to a role, not just a person**, so it survives people moving on.
- **Has a backup for every section**, and spreads sections across volunteers so the two organisers no longer hold everything.
- **Sets review intervals by volatility**: the schedule monthly or when it changes, setup steps every term or when software updates, explanation pages yearly.
- **Separates the jobs**: section stewards, reviewers, gardeners and a coordinator, even if one person holds two roles.
- **Fits the community**: with young members, any contact list in "Start here" follows the organisation's safeguarding policy.

Model table (one reasonable version):

| Section | Owner role | Holder | Backup | Review |
|---|---|---|---|---|
| Start here | Welcome lead | Ana | Femi | Each term |
| Sessions and schedule | Session coordinator | Femi | Ana | Monthly and when a date changes |
| Setting up your computer | Tech steward | Raj | Lee | Each term and after software updates |
| Projects and showcase | Showcase steward | Lee | Mo | Before each showcase |
| How we run the club | Organiser | Sam | Jo | Yearly and after big decisions |

Reviewers: Raj and Mo check new contributions within a week. Gardener: Jo, one hour a month. Coordinator: Sam keeps the owner map and runs the monthly review hour.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A hackspace's learning group has a wiki where every page says \"Maintained by the community\". Several pages are clearly out of date, and nobody is sure who should fix them.",
              prompt: "What is the best change?",
              options: [
                "Ask everyone in the group to check all the pages whenever they have time",
                "Assign each section to a role with a named current holder and a backup, and show this on every page",
                "Make one experienced member responsible for the whole wiki",
                "Remove the wiki and rely on chat, where answers are at least recent and members can ask again if things change",
              ],
              answer: 1,
              feedback: [
                "This is the same \"everyone owns it\" approach that let the pages go stale.",
                "Correct: named, role-based owners with backups make responsibility clear and survive people moving on.",
                "One owner for everything creates a bus factor of one and too much work for one person.",
                "Chat answers scroll away and go stale too, just less visibly.",
              ],
              explain: "Assign each section to a role, show the current holder and a backup, so someone is clearly responsible.",
            },
            {
              type: "single",
              prompt: "Why are time-limited stewardship terms, such as one term at a time, helpful?",
              options: [
                "Because a set end makes it easier to say yes, step down and hand over",
                "Because stewards tend to lose interest after a term, so fresh people keep pages current",
                "Because it ensures each section gets a new owner with fresh ideas each term",
                "Because short terms let organisers reassign sections to whoever is doing the best work",
              ],
              answer: 0,
              feedback: [
                "Correct: a clear term limits the commitment and builds in a moment for handover or renewal.",
                "Many stewards stay keen and renew, and that's fine. The point is a clear, limited commitment, not replacing people.",
                "Stewards can renew. The point is to make the choice explicit, not to force a change of owner.",
                "Terms are for the steward's sake, not a performance review. The point is a clear, limited commitment with a natural handover.",
              ],
              explain: "Time-limited terms make volunteer stewardship sustainable and build in natural handover points.",
            },
          ],
          takeaways: [
            "An owner, or steward, keeps a section accurate and coherent; contributors do most of the writing.",
            "Assign ownership to roles with a named current holder and a backup, and make it visible on every page.",
            "Use time-limited terms, short handovers and regular orphan checks to keep stewardship sustainable.",
          ],
          resources: [
            { title: "Succession planning (Wikipedia)", url: "https://en.wikipedia.org/wiki/Succession_planning", note: "Preparing others to take over important roles" },
            { title: "Delegation (Wikipedia)", url: "https://en.wikipedia.org/wiki/Delegation", note: "Assigning responsibility and authority to others" },
          ],
        },
        {
          id: "review-cycles-and-stale-content",
          title: "Review cycles and spotting stale content",
          objectives: [
            "Explain why stale content is often worse than missing content",
            "Set review intervals and triggers that match how quickly each kind of content changes",
            "Use reader signals and simple scripts to find content that is due for review",
          ],
          body: `Stale content is content that was once accurate but no longer matches how things are. It is often worse than missing content. A missing answer sends people to ask. A stale answer looks trustworthy, so people follow it, waste time and, when it fails, stop trusting the rest of the knowledge base too.

## How content goes stale

Nobody writes stale content. It becomes stale as the world moves: the group changes venue, a tool releases a new version, the sign-up form moves, a contact steps down, a decision is revisited. The page doesn't change, and nothing warns the reader.

## Show freshness

Every page should tell readers how fresh it is. The most useful signal is a **last-reviewed date**: the date someone checked that the whole page is still accurate. This is different from a last-edited date. Fixing a typo is an edit, but it says nothing about whether the instructions still work. Pair the date with the owner, and where it matters say what the page applies to, such as "for version 3" or "for the autumn term".

## Review intervals by volatility

Different content changes at different speeds, so one interval for everything wastes effort on stable pages and leaves volatile ones to rot. Group pages by how quickly they change:

| How fast it changes | Examples | A sensible review rhythm |
|---|---|---|
| Fast | Schedule, venue, contacts, sign-up links | Monthly, or at the start of every term |
| Medium | Setup guides, how-to guides tied to tools | Each term, and whenever a tool changes |
| Slow | Explanations, values, the reasons behind how you work | Once a year |
| Never | Records such as old session notes and decision log entries | Not rewritten; decision entries are checked at their revisit date, and records are archived when they stop being useful |

These rhythms are starting points. Adjust them to your community.

## Event triggers

Some reviews shouldn't wait for the calendar. Agree triggers that prompt an immediate review of the affected pages:

- a new tool version or platform change;
- a change of venue, schedule or contact;
- a new decision log entry that changes how things work;
- the start of a new term or cohort.

Linking decision log entries to the pages they affect makes this easy: when a decision changes, its links show which pages to check.

## Listen to readers

Readers spot stale content before owners do. Make it easy for them to say so, with a "Is this still right?" flag or a suggestion link on every page. Treat these signals seriously. A question that keeps coming back even though an entry exists is often a sign that the entry has gone stale or unclear.

## What a review involves

Reviewing a page means reading it as a newcomer would, checking any steps actually work, and then making one of three decisions: **confirm** it is still accurate, **update** it, or **archive** it. Whatever you decide, set the new last-reviewed date and, if anything changed, add a change note.

Review little and often. A monthly half-hour "review hour", where owners work through the pages that are due, is far more sustainable than an annual marathon.

## A little automation

If each entry records its last-reviewed date and review interval, a short script can list the entries that are overdue, most overdue first, and flag any that have never been reviewed. The script finds candidates; people still do the reviewing. The exercise in this lesson asks you to write one.

## Signals from search and AI tools

- **Zero-result searches.** If your tool logs searches, the ones that return nothing are evidence of a gap or a missing phrasing. Review them alongside the repeated questions.
- **Broken links.** An automated link checker can list links that no longer work. Run it on a schedule and fix or remove what it finds during the review hour.
- **AI-generated summaries and answers.** Some communities use AI tools to summarise chat threads or to answer questions from the knowledge base. Treat their output like any other contribution: a person checks it against the source before it is published, it links to the entry or thread it came from, and it gets an owner and a review date. AI tools can state wrong answers fluently, and an unchecked AI answer looks just as official as a checked one.

:::example Illustrative scenario: Ines runs a review hour
Ines, a fictional coordinator of a bootcamp alumni network's mentoring knowledge base, adds a last-reviewed date and review interval to each of its forty entries. A simple script lists fourteen overdue entries, with two at the top that have never been reviewed at all.

At the next monthly review hour, five owners share the list. They confirm nine entries, update three, including the mentor sign-up steps, which had moved to a new form, and archive two pages about a programme that no longer runs. Each change gets a short change note. The sign-up questions in the help channel stop the following week. Six months later, attendance at the review hour has fallen to two owners. Rather than pretend it is working, Ines moves it to straight after the regular meet-up and shortens it to twenty minutes.
:::

## Template: a review calendar

\`\`\`text
Review calendar for [community name]          Review hour: [day and time each month]

Volatility | Pages                         | Interval     | Triggers                         | Owner role
---------- | ----------------------------- | ------------ | -------------------------------- | ----------
Fast       | Schedule, venue, contacts     | Monthly      | Venue or contact change          | [role]
Medium     | Setup and how-to guides       | Each term    | New tool version                 | [role]
Slow       | Explanations, how we work     | Yearly       | New decision log entry           | [role]
Records    | Notes, decision log           | Not rewritten | Decision revisit date; archive when no longer useful | [role]

Review outcome for each page: confirm / update / archive -> set new review date -> add change note if changed
\`\`\`

## Common mistakes

- **Using "last edited" as a freshness signal.** A typo fix doesn't confirm the page is accurate. Record when the page was last reviewed.
- **One interval for everything.** Match the rhythm to how fast each kind of content changes.
- **An annual review marathon.** Little and often is more sustainable and catches problems sooner.
- **Ignoring reader flags.** Readers notice stale content first. Make flagging easy and act on it.

:::key Fresh enough to trust
Show a last-reviewed date and owner, review fast-changing content often and stable content rarely, use triggers and reader flags, and review little and often.
:::`,
          keyTerms: [
            { term: "Stale content", definition: "Content that was once accurate but no longer matches how things are, often without anything to warn the reader." },
            { term: "Last-reviewed date", definition: "The date someone last checked that a whole page is still accurate, as distinct from the date it was last edited." },
            { term: "Review trigger", definition: "An event, such as a tool update or venue change, that prompts an immediate review of the pages it affects." },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "List the entries that are overdue for review",
            prompt: `Each entry in a knowledge base records when it was last reviewed and how often it should be reviewed:

\`{ id: "room-booking", lastReviewed: "2026-09-15", reviewEveryDays: 60 }\`

\`lastReviewed\` is a date string in year-month-day format, or \`null\` if the entry has **never** been reviewed. The starter gives you \`daysBetween(fromDate, toDate)\`, which returns the whole number of days from one date to the other.

Write \`findOverdue(entries, today)\`. It returns an array of the \`id\`s of entries that are overdue, **most overdue first**:

- An entry is overdue if the number of days since \`lastReviewed\` is **greater than** \`reviewEveryDays\`. An entry reviewed exactly \`reviewEveryDays\` ago is not yet overdue.
- How overdue it is = days since last review minus \`reviewEveryDays\`.
- Entries that have never been reviewed (\`lastReviewed\` is \`null\`) count as the most overdue of all, so they come first, in their original order.

Example: with today as \`"2026-12-04"\`, the starter's \`ENTRIES\` give \`["contacts", "setup-windows", "room-booking"]\`. "contacts" has never been reviewed; "setup-windows" is 66 days overdue; "room-booking" is 20 days overdue.`,
            starter: `const ENTRIES = [
  { id: "session-times", lastReviewed: "2026-11-20", reviewEveryDays: 30 },
  { id: "setup-windows", lastReviewed: "2026-06-01", reviewEveryDays: 120 },
  { id: "why-pairs", lastReviewed: "2026-02-10", reviewEveryDays: 365 },
  { id: "room-booking", lastReviewed: "2026-09-15", reviewEveryDays: 60 },
  { id: "contacts", lastReviewed: null, reviewEveryDays: 90 },
];

function daysBetween(fromDate, toDate) {
  return Math.round((Date.parse(toDate) - Date.parse(fromDate)) / 86400000);
}

function findOverdue(entries, today) {
  // 1. Work out how overdue each entry is (never reviewed = most overdue).
  // 2. Keep only entries that are overdue.
  // 3. Sort most overdue first and return their ids.
  return [];
}
`,
            solution: `const ENTRIES = [
  { id: "session-times", lastReviewed: "2026-11-20", reviewEveryDays: 30 },
  { id: "setup-windows", lastReviewed: "2026-06-01", reviewEveryDays: 120 },
  { id: "why-pairs", lastReviewed: "2026-02-10", reviewEveryDays: 365 },
  { id: "room-booking", lastReviewed: "2026-09-15", reviewEveryDays: 60 },
  { id: "contacts", lastReviewed: null, reviewEveryDays: 90 },
];

function daysBetween(fromDate, toDate) {
  return Math.round((Date.parse(toDate) - Date.parse(fromDate)) / 86400000);
}

function findOverdue(entries, today) {
  return entries
    .map((entry) => {
      const overdueBy = entry.lastReviewed
        ? daysBetween(entry.lastReviewed, today) - entry.reviewEveryDays
        : Infinity;
      return { id: entry.id, overdueBy };
    })
    .filter((item) => item.overdueBy > 0)
    .sort((a, b) => {
      if (a.overdueBy === b.overdueBy) return 0;
      return b.overdueBy > a.overdueBy ? 1 : -1;
    })
    .map((item) => item.id);
}
`,
            tests: [
              { name: "finds the overdue entries, most overdue first", check: "JSON.stringify(findOverdue(ENTRIES, \"2026-12-04\")) === JSON.stringify([\"contacts\", \"setup-windows\", \"room-booking\"])" },
              { name: "leaves out entries that are not yet due", check: "!findOverdue(ENTRIES, \"2026-12-04\").includes(\"session-times\") && !findOverdue(ENTRIES, \"2026-12-04\").includes(\"why-pairs\")" },
              { name: "an entry one day past its interval is overdue", check: "JSON.stringify(findOverdue([{ id: \"x\", lastReviewed: \"2026-11-03\", reviewEveryDays: 30 }], \"2026-12-04\")) === JSON.stringify([\"x\"])" },
              { name: "an entry reviewed exactly one interval ago is not yet overdue", check: "findOverdue([{ id: \"x\", lastReviewed: \"2026-11-04\", reviewEveryDays: 30 }], \"2026-12-04\").length === 0" },
              { name: "never-reviewed entries come before reviewed ones", check: "JSON.stringify(findOverdue([{ id: \"a\", lastReviewed: \"2026-01-01\", reviewEveryDays: 30 }, { id: \"b\", lastReviewed: null, reviewEveryDays: 30 }], \"2026-12-04\")) === JSON.stringify([\"b\", \"a\"])" },
              { name: "an empty list gives an empty result", check: "Array.isArray(findOverdue([], \"2026-12-04\")) && findOverdue([], \"2026-12-04\").length === 0" },
              { name: "several never-reviewed entries keep their original order", check: "JSON.stringify(findOverdue([{ id: \"old\", lastReviewed: \"2026-01-01\", reviewEveryDays: 30 }, { id: \"z\", lastReviewed: null, reviewEveryDays: 30 }, { id: \"a\", lastReviewed: null, reviewEveryDays: 30 }], \"2026-12-04\")) === JSON.stringify([\"z\", \"a\", \"old\"])" },
            ],
            hints: [
              "For each entry, compute overdueBy = daysBetween(entry.lastReviewed, today) - entry.reviewEveryDays. If lastReviewed is null, use Infinity.",
              "Keep only items where overdueBy > 0, so an entry reviewed exactly one interval ago is left out.",
              "Sort by overdueBy from largest to smallest. Be careful: Infinity - Infinity is NaN, so compare values rather than subtracting them, or check for equality first.",
            ],
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A volunteer uses an AI assistant to turn a long chat thread about setting up the practice environment into a new FAQ entry. The draft reads well, and they want to publish it straight away.",
              prompt: "What should happen before the entry is published?",
              options: [
                "Publish the draft now, unchanged, with a link to the thread the AI drew on",
                "A person checks it against the thread and tests the steps; it gets a source link, an owner and a review date",
                "Publish it with a clear note saying an AI tool wrote it and readers should double-check the steps",
                "Ask the AI tool to review its own draft against the original thread, correct any mistakes it finds and publish",
              ],
              answer: 1,
              feedback: [
                "A source link is good, but threads contain false starts and corrections, and AI tools can summarise them wrongly while sounding confident. Someone has to check it against the source first.",
                "Correct: AI output is a contribution like any other. A person verifies it, and it carries a source link, an owner and a review date.",
                "A label moves the checking onto every reader, and most readers won't do it. Check it once before publishing.",
                "A tool checking its own output can repeat the same mistake. A person who tests the steps is the check that counts.",
              ],
              explain: "AI-generated entries go through the same review as any contribution: checked against the source by a person, linked to that source, and given an owner and a review date.",
            },
            {
              type: "scenario",
              scenario:
                "A study group's setup guide shows \"Last edited: last week\". A member followed it yesterday and found that two steps refer to a menu that no longer exists. The last edit was a typo fix.",
              prompt: "What does this show, and what should change?",
              options: [
                "The member probably has a different version of the app, so add a note about which version the guide covers",
                "The member probably skipped a step; add a bold warning at the top telling readers to follow each step in order",
                "A last-edited date doesn't show accuracy; review the page and show a last-reviewed date and owner",
                "The guide is unreliable and should be deleted, with a fresh one written from scratch by a steward",
              ],
              answer: 2,
              feedback: [
                "A version note can help, but the menu no longer exists, so the guide is stale. A typo fix doesn't confirm the steps still work; only a review does.",
                "The menu no longer exists, so the guide is stale however carefully it is followed. A warning doesn't fix steps that no longer work.",
                "Correct: only a review confirms accuracy. A last-reviewed date and owner tell readers how far to trust the page.",
                "Most of the guide may still be right. Review and update it rather than starting again.",
              ],
              explain: "Last-edited dates say nothing about accuracy. Record when the whole page was last reviewed and by whom.",
            },
            {
              type: "single",
              prompt: "Why should a community's schedule page be reviewed more often than a page explaining why the group pairs beginners together?",
              options: [
                "Because a wrong session time causes more trouble than a weak explanation",
                "Because schedules change much more often than the reasons behind how a group works",
                "Because explanation pages don't go out of date once they have been written and checked",
                "Because more members read the schedule page, so more of them would notice a mistake",
              ],
              answer: 1,
              feedback: [
                "Impact matters too, but a page that rarely changes needs few checks however important it is. The difference here is how quickly each one changes.",
                "Correct: review rhythms should match how volatile each kind of content is.",
                "Explanations can go stale too, just more slowly, so they are reviewed less often, not left alone for good.",
                "Readers may spot some mistakes, but that is no reason to review more often. The difference is how quickly each page changes.",
              ],
              explain: "Match review intervals to volatility: fast-changing content often, stable content rarely.",
            },
          ],
          takeaways: [
            "Stale content looks trustworthy, so it misleads people and erodes trust in the whole knowledge base.",
            "Show a last-reviewed date and owner, match review intervals to how quickly content changes, and use event triggers.",
            "Make it easy for readers to flag problems, review little and often, and let simple scripts find candidates while people do the reviewing.",
          ],
        },
        {
          id: "archiving-and-change-notes",
          title: "Archiving, retiring and change notes",
          objectives: [
            "Decide whether outdated content should be updated, archived or deleted",
            "Archive content in a way that keeps history without misleading readers",
            "Write change notes and communicate significant changes to members",
          ],
          body: `A healthy knowledge base doesn't only grow. Pages describe programmes that ended, tools the community stopped using and schedules from terms long past. Leaving them as they are misleads readers. Deleting them loses history and breaks links. Archiving, done well, keeps the history and removes the confusion.

## Update, archive or delete?

When a review finds a page that is no longer current, there are three options:

- **Update** it when the topic is still needed but the content is wrong. Most stale pages fall into this group.
- **Archive** it when the topic is no longer current but the page still has value as history, such as a retired programme, an old process or the background to a decision.
- **Delete** it only when keeping it would do harm or serves no purpose: content that breaks the guidelines, a duplicate with nothing worth merging, spam, or personal data that your community has no reason to keep. Deletion is usually permanent, so be sure.

When in doubt, archive. It is reversible; deletion often isn't.

## How to archive well

An archived page should be impossible to mistake for a current one:

1. **Confirm with the section owner** that the page is no longer current.
2. **Move anything still useful** to a current page before archiving.
3. **Add an archive banner at the top** saying when the page was archived, what it describes and where to find current information.
4. **Move the bannered page out of the main navigation** into an archive section, and out of the default search results if your tool allows.
5. **Keep links working.** Other pages, old messages and bookmarks point to the old address. Once the page has moved, leave a redirect, or keep the page in place with its banner.
6. **Record a change note** saying what was archived and why, and mention it where members will see it.

## Change notes

A change note is a short record of what changed, when, why and who did it. Change notes do several jobs at once. They tell returning members what's different. They make the knowledge base's maintenance visible, which builds trust. They give credit to the people who did the work. And they let anyone trace why a page says what it says.

Keep change notes in two places: a short line at the bottom of the page itself, and a "what's new" page or feed for the whole knowledge base. A useful note is specific: "2026-09-15: Updated the sign-up steps because the mentor form changed. Thanks to Kemal for testing." "Updated page" tells nobody anything.

## Communicating significant changes

Small fixes need only a change note. Significant changes, such as restructuring sections, moving tools or retiring a large set of pages, deserve an announcement where members already are. Say what is changing, why, when, and where things have moved. For a restructure, an old-to-new map helps people find their bookmarks. Where possible, give a short period where both old and new locations work.

## Retention and personal data

Archives can quietly become stores of personal data: old session notes naming members, recordings, sign-up lists. Apply data minimisation to archives as well as to new content. Keep personal data only as long as there is a clear reason, remove it from material you archive where you can, and follow your organisation's data and retention policies. This is not legal advice; if you are unsure, ask whoever is responsible for data in your organisation.

:::example Illustrative scenario: Tunde retires the old meetup pages
Tunde, a fictional organiser, helps run a network of free coding meetups held in public libraries across a city. The network's knowledge base still contains a dozen pages about a weekend workshop series that ended two years ago. Newcomers keep turning up to libraries on Saturdays.

He archives the pages. Each gets a banner: "Archived 2026-10-01. The weekend workshops ended in 2024. For current meetups, see Meetup schedule." The pages move to an archive section that the site's search skips by default, and their old addresses stay working so links in old posts lead to the banner. He removes attendee sign-up sheets from the archive entirely, because nobody needs them now. A change note credits the two volunteers who checked every link, and a short post in the network's chat explains the change. The Saturday visitors stop.
:::

## Template: archive banner and change note

\`\`\`text
ARCHIVED on [date]. This page describes [what], which [ended / was replaced] in [when].
For current information, see [link to current page]. Kept for reference only.

Change note (page):
[YYYY-MM-DD] - [What changed] because [why]. Thanks to [name] for [contribution].

What's new (knowledge base):
[YYYY-MM-DD] - [Section]: [summary of change] ([link])
\`\`\`

## Common mistakes

- **Leaving outdated pages unmarked.** If a page is no longer current, readers must be able to tell at a glance.
- **Deleting history.** Archive by default; delete only when keeping content would do harm or serves no purpose.
- **Breaking links.** Redirects or banners keep old links useful.
- **Silent restructures.** Announce significant changes and show people where things have moved.
- **Archiving personal data forever.** Remove what you don't need and follow your data policies.

:::key Retire carefully, record clearly
Update what's still needed, archive what's historical with a clear banner and working links, delete only with good reason, and write specific change notes.
:::`,
          keyTerms: [
            { term: "Archive", definition: "To keep content for reference while clearly marking it as no longer current and removing it from the main navigation." },
            { term: "Change note", definition: "A short record of what changed in a piece of content, when, why and by whom." },
            { term: "Redirect", definition: "A link or setting that sends readers from an old page address to its current location." },
          ],
          exercise: {
            type: "order",
            title: "Archive a page well",
            prompt: "A review finds that a page about last year's mentoring scheme is no longer current but still has historical value. Put the steps for archiving it in a sensible order.",
            items: [
              "Confirm with the section owner that the page is no longer current",
              "Move any still-useful content to a current page",
              "Add an archive banner with the date and a link to current information",
              "Move the bannered page into the archive section, out of the main navigation",
              "Once it has moved, keep old links working with a redirect or by leaving the bannered page in place",
              "Record a change note and mention the change where members will see it",
            ],
            explain:
              "Check first, rescue what's still useful, make the page's status unmistakable, move it out of the way without breaking links, and finally record and communicate the change.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A community stopped running its summer project sprint two years ago. The sprint's pages, including a detailed explanation of how teams were formed, are still in the main navigation. Newcomers sometimes ask how to sign up.",
              prompt: "What should the steward do?",
              options: [
                "Copy the advice on forming teams into a current page, then delete the old sprint pages",
                "Leave the pages where they are in the main navigation",
                "Rewrite the pages as a sprint that may return, so newcomers can register interest",
                "Archive them with a clear banner, move them out of the main navigation and keep links working",
              ],
              answer: 3,
              feedback: [
                "Rescuing useful advice first is right, but the pages also record how past sprints ran, and deleting them breaks old links.",
                "Leaving them in the main navigation, with nothing to say the sprint has ended, is exactly what is misleading newcomers.",
                "Describing an event that isn't planned would mislead people in a different way.",
                "Correct: archiving keeps the history while making it clear the sprint no longer runs.",
              ],
              explain: "Archive historical content with a clear banner and working links, rather than leaving it to mislead or deleting it.",
            },
            {
              type: "single",
              prompt: "Which change note is most useful?",
              options: [
                "\"Mentor form steps updated. See the page for the new version.\"",
                "\"2026-09-15: New sign-up steps for the mentor form, because the old form was withdrawn. Thanks to Kemal for testing.\"",
                "\"Various improvements made by the team over the past few weeks, including some changes to wording and layout.\"",
                "\"Page changed by the stewards earlier this month because several members asked - see the version history for full details.\"",
              ],
              answer: 1,
              feedback: [
                "It names the area but has no date and doesn't say what changed or why, so readers have to reread the whole page to find out.",
                "Correct: it is dated, says exactly what changed and why, and credits the person who helped.",
                "Vague summaries don't help readers know whether the change affects them.",
                "Naming who changed it doesn't say what changed. Pointing to the history pushes the work onto the reader.",
              ],
              explain: "Good change notes are dated, specific about what changed and why, and credit contributors.",
            },
          ],
          takeaways: [
            "Update content that is still needed, archive content with historical value and delete only when keeping it would do harm or serves no purpose.",
            "Archive with a clear banner, out of the main navigation, with links still working and anything useful moved first.",
            "Write specific, dated change notes, announce significant changes, and apply data minimisation to archives too.",
          ],
          resources: [
            { title: "Data minimization (Wikipedia)", url: "https://en.wikipedia.org/wiki/Data_minimization", note: "Collecting and keeping only the personal data you need" },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A study group's knowledge base launched with great energy a year ago. Now about a third of its pages are out of date, every page says \"Maintained by the community\", and members have started asking in chat instead.",
            prompt: "What would most improve the situation?",
            options: [
              "Give each section an owner role with a backup, show last-reviewed dates and review monthly, so the pages stay current",
              "Ask the founder, who knows the pages best, to check them all once a term",
              "Post a reminder asking everyone to keep the pages up to date",
              "Run a one-off clean-up day where members update every out-of-date page together",
            ],
            answer: 0,
            feedback: [
              "Correct: clear ownership, visible freshness and a regular review rhythm address the causes of decay.",
              "One person checking every page creates a bus factor of one, and it is too much work to last.",
              "\"Everyone\" looking after the pages is how they went stale.",
              "A clean-up day fixes today's pages, but with no owner or review rhythm they will go stale again.",
            ],
            explain: "Knowledge bases decay without ownership and review. Assign owners, show freshness and review little and often.",
          },
          {
            type: "multi",
            prompt: "Which practices help readers judge whether they can trust a page? Select all that apply.",
            options: [
              "A last-edited date updated automatically whenever anyone fixes a typo",
              "A last-reviewed date set when someone checks the whole page",
              "The owner's role and current holder",
              "A note saying who or what the page applies to, such as a version or term",
              "A banner saying the page may be out of date",
            ],
            answers: [1, 2, 3],
            feedback: [
              "No: a typo fix doesn't confirm the page is accurate, so this date can mislead.",
              "Yes: it shows when the page was last confirmed accurate.",
              "Yes: readers know who is responsible and who to contact.",
              "Yes: readers can tell whether the page applies to their situation.",
              "No: a blanket warning spreads doubt without telling readers what is still true. A review date and owner give them something to judge by.",
            ],
            explain: "Last-reviewed dates, visible owners and \"applies to\" notes help readers decide how far to trust a page.",
          },
          {
            type: "fill",
            prompt: "Content that was once accurate but no longer matches how things are, often without anything to warn the reader, is called ____ content.",
            accept: ["stale", "out-of-date", "out of date", "outdated", "obsolete"],
            explain: "Stale content looks trustworthy, which is why it is so damaging.",
          },
          {
            type: "single",
            prompt: "Which review rhythm best fits a page listing who to contact about what?",
            options: [
              "Once a year, like the explanation pages, so that all reviewing happens at the same time and nothing is forgotten",
              "Rarely, because contacts are reference facts rather than explanations that drift",
              "Often, such as monthly, and whenever a listed role changes, because contacts go stale fast",
              "When members flag a wrong contact, since readers spot errors before stewards do",
            ],
            answer: 2,
            feedback: [
              "Contacts change far more often than explanations, so a yearly review leaves them wrong for months.",
              "Reference information still goes stale, and contacts change more often than almost anything else.",
              "Correct: contacts are volatile, so they need frequent reviews plus a trigger when roles change.",
              "Reader flags help, but waiting for them means members are misled first. Contacts need a regular rhythm plus a trigger when roles change.",
            ],
            explain: "Volatile content such as contacts needs frequent reviews and event triggers.",
          },
          {
            type: "order",
            prompt: "Put these steps of reviewing a single page in order.",
            items: [
              "Read the page as a newcomer would",
              "Check that any steps actually work and links still lead somewhere useful",
              "Decide whether to confirm, update or archive the page",
              "Make the changes and set a new last-reviewed date",
              "Add a change note if anything changed",
            ],
            explain: "Read it fresh, test it, decide, act and then record what changed.",
          },
          {
            type: "scenario",
            scenario:
              "During an archive clean-up, a steward finds folders of old session notes that include members' full names, email addresses and comments about who struggled with what. The notes are three years old.",
            prompt: "What is the best approach?",
            options: [
              "Keep the notes unchanged in a folder that only stewards can open, in case a full record is needed later",
              "Move the notes unchanged into the public archive section, with a banner saying they are historical",
              "Delete the old notes straight away, without first checking them for any useful content worth keeping",
              "Keep useful content, remove personal data nobody needs, and follow the organisation's data policies",
            ],
            answer: 3,
            feedback: [
              "Limiting access helps, but \"in case\" is not a reason to keep personal data. Data minimisation applies to private folders too.",
              "A banner doesn't make personal data safe to publish. Moving the notes into a public archive would expose members' names, emails and comments about them.",
              "Hasty deletion may lose useful knowledge, and the organisation's policy may say what to keep and how.",
              "Correct: keep what's useful, remove unneeded personal data and follow your policies.",
            ],
            explain: "Apply data minimisation to archives: keep useful knowledge, remove personal data you don't need, and follow your organisation's policies.",
          },
        ],
      },
    },
    {
      id: "learning-together-from-knowledge",
      title: "Learning together from shared knowledge",
      summary: "Use the knowledge base for learning, not only for looking things up: study guides built from shared notes, peer explanations, retrieval practice, and a review of the whole course.",
      lessons: [
        {
          id: "study-guides-from-shared-knowledge",
          title: "Turning shared knowledge into study guides",
          objectives: [
            "Explain how a study guide differs from session notes and a reference knowledge base",
            "Build a sequenced study guide from existing notes, FAQ entries and worked examples",
            "Write clear learning goals and checkpoints for each part of a guide",
          ],
          body: `A knowledge base is built for looking things up. That is exactly what a member needs when they want the room booking code or the fix for an error message. But a learner preparing for an exam, starting a new topic or catching up after a month away needs something different: a path through the material. A study guide provides that path, and a community that has been capturing knowledge already has most of the ingredients.

## Notes, knowledge base and study guide

The three are related but do different jobs:

- **Session notes** record what happened, in the order it happened.
- **A knowledge base** organises answers and explanations so they can be found when needed.
- **A study guide** sequences material for learning, from where the learner is now to where they want to be.

In Diátaxis terms, a study guide is close to a tutorial: it is learning-oriented and leads the learner through doing. In the knowledge-conversion model from module 1, building one is mostly *combination*: organising explicit knowledge that already exists into a new, more useful form.

## What a study guide contains

A useful guide usually has:

- **A goal**: what the learner will be able to do by the end.
- **Prerequisites**: what they should already know, with links for anyone who doesn't.
- **A sequence** of sections, from simpler to more complex.
- For each section, a **short explanation or a link** to the relevant knowledge base entry, a **worked example**, a few **practice questions** and a **checkpoint**: "Before moving on, can you…?"
- **Common mistakes** drawn from real experience in the community.
- **Where to get help**, and a rough time estimate.

## Build from what you already have

Most of what a study guide needs already exists somewhere in the community. Work in this order:

1. **Choose the goal and the reader.** "Members preparing for the end-of-module test who attended at least some sessions" is more useful than "everyone". The goal tells you what to look for in the next step.
2. **Gather existing material on the topic:** session notes, FAQ entries, worked examples and the repeated question log. The repeated questions are especially valuable, because they show exactly where learners stumble.
3. **Sequence the topics** so each builds on the one before.
4. **Link rather than copy.** Point to knowledge base entries for explanations and reference facts, so there is still one home for each piece of knowledge. Write new material only where there are gaps.
5. **Add practice at every step.** A study guide without practice is just a reading list.
6. **Test it** with a learner who hasn't seen it, and fix where they get lost.

## Learning goals that guide

Goals work best when they describe something a learner can show, using verbs such as *explain*, *write*, *compare*, *choose* or *debug*. "Understand loops" is hard to check. "Write a loop that adds up a list of numbers, and explain when it stops" is easy to check. Bloom's taxonomy, in its revised form by Lorin Anderson, David Krathwohl and colleagues (*A Taxonomy for Learning, Teaching, and Assessing*), a classification of learning objectives from remembering to creating, is a handy prompt for writing goals that go beyond recall.

## Make it social

A study guide can be the backbone of group sessions. Different members can lead different sections, groups can work through the practice questions together, and anyone who spots a gap can suggest a fix. That turns the guide into shared work rather than one person's project, and keeps it improving.

## Keep it alive

Like any page, a study guide needs an owner, a review rhythm and a version or term label. Ask learners who used it what helped and where they got stuck, and feed that into the next version.

:::example Illustrative scenario: Priyanka's pharmacology guide
Priyanka, a fictional peer leader, runs a study group for nursing students learning pharmacology at a university. Before each exam, members dig through months of session notes and an FAQ of about thirty entries, and they ask the same questions about drug calculations.

She builds a study guide for the calculations topic. Its goal is "Work out a dose from a prescription and explain each step". It has five sections in order, from units to multi-step problems. Each section links to the relevant FAQ entries rather than copying them, adds one worked example from a past session, and ends with three practice questions and a "can you…?" checkpoint. The common mistakes section comes straight from the repeated question log. Two members test it before the exam, and their confusion over one unit conversion leads to a clearer worked example. The calculations questions in the group chat drop noticeably.
:::

## Template: a study guide outline

\`\`\`text
Study guide: [topic]          For: [who]          Time: about [hours]
Owner: [name or role]         Version: [term or date]

Goal: By the end you can [observable outcome].
Before you start: [prerequisites, with links]

Section 1: [title]
  Read: [link to knowledge base entry]
  Worked example: [link or short example]
  Practise: [2-3 questions, answers at the end]
  Checkpoint: Can you [observable skill]? If not, [where to get help].

Section 2: ...

Common mistakes: [from the repeated question log]
Stuck? [where and how to ask]
\`\`\`

## Common mistakes

- **Copying the knowledge base into the guide.** Link to entries instead, so each fact still has one home.
- **No practice.** Reading is not enough. Include questions and checkpoints in every section.
- **No sequence.** A list of links is a reading list, not a guide. Order the material from simpler to more complex.
- **Writing it alone.** Share sections out and invite members to improve it.

:::key A path, not a pile
A study guide sequences shared knowledge for learning, with goals, links to existing entries, worked examples, practice and checkpoints.
:::`,
          keyTerms: [
            { term: "Study guide", definition: "A sequenced path through material for learning, with goals, explanations or links, worked examples, practice and checkpoints." },
            { term: "Learning goal", definition: "A statement of what a learner will be able to do, written with an observable verb such as explain, write or compare." },
            { term: "Checkpoint", definition: "A short self-check, often phrased \"Can you…?\", that tells learners whether they are ready to move on." },
          ],
          exercise: {
            type: "classify",
            title: "Study guide or knowledge base?",
            prompt: "A group is building a study guide on top of its knowledge base. Sort each item by where it belongs: in the study guide itself, or in the knowledge base, with the guide linking to it.",
            categories: ["In the study guide", "In the knowledge base (linked from the guide)"],
            items: [
              { text: "A sequence of topics from simpler to more complex, with a goal for each", category: "In the study guide" },
              { text: "Practice questions at the end of each section", category: "In the study guide" },
              { text: "\"Can you…?\" checkpoints before moving to the next section", category: "In the study guide" },
              { text: "A suggested order and rough time for working through the material", category: "In the study guide" },
              { text: "The glossary of terms used across the course", category: "In the knowledge base (linked from the guide)" },
              { text: "The FAQ entry explaining how to submit work", category: "In the knowledge base (linked from the guide)" },
              { text: "The list of session dates, rooms and contacts", category: "In the knowledge base (linked from the guide)" },
              { text: "A detailed explanation page that several guides refer to", category: "In the knowledge base (linked from the guide)" },
            ],
            explain:
              "The study guide holds what is specific to the learning path: sequence, goals, practice, checkpoints and timing. Shared reference and explanation stay in the knowledge base, with one home each, and the guide links to them.",
          },
          check: [
            {
              type: "scenario",
              scenario:
                "Before exams, a study group's members reread months of session notes from start to finish and still feel unprepared.",
              prompt: "What would help them most?",
              options: [
                "Add a short summary to the top of each session's notes, so that rereading is quicker",
                "Build a short study guide that sequences the key topics, links to existing entries and adds practice questions and checkpoints",
                "Move all the notes into one long document, sorted by date",
                "Tell members to start rereading earlier, so that they can go through the notes twice",
              ],
              answer: 1,
              feedback: [
                "Summaries save time, but members would still be rereading, with no order to follow and no practice.",
                "Correct: a guide gives learners a path, and practice questions help them check and strengthen what they know.",
                "One long document is still a pile of records, not a path for learning.",
                "A second reading adds familiarity, not recall, and the notes still have no path through them.",
              ],
              explain: "Learners need a sequenced path with practice, not more material to reread.",
            },
            {
              type: "single",
              prompt: "Which learning goal is most useful in a study guide?",
              options: [
                "Understand recursion",
                "Be familiar with recursion and its many uses in programming, from sorting to trees",
                "Write a recursive function that sums a list, and explain when it stops",
                "Explain recursion in depth, including the advanced techniques used in professional software",
              ],
              answer: 2,
              feedback: [
                "\"Understand\" is hard to check. What would a learner do to show it?",
                "\"Be familiar with\" is vague and can't be checked.",
                "Correct: it describes something observable that the learner can try and check.",
                "This is very broad and doesn't say what the learner would do to show it, so nobody can check whether it was met.",
              ],
              explain: "Good learning goals describe something observable, using verbs such as write, explain or compare.",
            },
          ],
          takeaways: [
            "Notes record, knowledge bases organise for lookup, and study guides sequence material for learning.",
            "Build guides from existing notes, FAQ entries and worked examples, linking to entries rather than copying them.",
            "Give each section an observable goal, a worked example, practice questions and a checkpoint, and share the work.",
          ],
          resources: [
            { title: "Bloom's taxonomy (Wikipedia)", url: "https://en.wikipedia.org/wiki/Bloom%27s_taxonomy", note: "A classification of learning objectives, useful for writing goals beyond recall" },
          ],
        },
        {
          id: "peer-explanations-and-retrieval-practice",
          title: "Peer explanations and retrieval practice",
          objectives: [
            "Explain why retrieval practice and spacing help learning more than rereading",
            "Turn knowledge base entries and notes into question sets for group practice",
            "Run peer explanation and recall activities that are low-stakes and feed back into the knowledge base",
          ],
          body: `Rereading notes feels productive. The material looks familiar, so it feels learned. But familiarity is not the same as being able to recall and use something when you need it. A community that has built a knowledge base can use it for something more powerful than rereading: practising recall together and explaining ideas to each other.

## Retrieval practice

The **testing effect** is a well-established finding in learning research, supported by meta-analyses such as Rowland (2014) and Adesope, Trevisan and Sundararajan (2017): actively recalling information, for example by answering questions, tends to strengthen memory more than reading the same material again. The practice of deliberately using recall to learn is called **retrieval practice**. Its "tests" don't need to be graded or formal. A friendly question round at the start of a session counts.

Part of the reason rereading misleads is that recognising something is easier than producing it. You recognise the explanation of recursion when you see it; you may not be able to write a recursive function from memory. Retrieval practice exposes that gap while there is still time to close it.

## Spacing

**Spaced repetition** means revisiting material over increasing intervals rather than all at once. Coming back to a topic after a few days, then a week, then a few weeks, tends to make it last longer than cramming it in one go. For a study group, this suggests mixing a few questions on older topics into every session, rather than only practising this week's material.

## Turning shared knowledge into questions

A knowledge base is a ready-made source of questions. For each entry or section of notes, write two or three questions of different kinds:

- **Recall**: "What are the three steps for booking the lab?"
- **Explain**: "Why does this loop never end?"
- **Apply**: "Here's a new prescription; what dose would you give?"
- **Spot the mistake**: "This answer has an error. Where is it?"

Keep the questions in a shared question bank, organised like the knowledge base, with a link from each question to the entry that answers it. Invite members to write questions too. Writing a good question is itself a form of learning, because you have to work out what really matters.

## Peer explanations

Explaining something to another person often reveals gaps in your own understanding: you discover the step you can't justify. Several simple formats use this:

- **Teach-back**: a member explains a knowledge base entry in their own words without looking, and the group adds what was missed.
- **Pair explanations**: partners take turns explaining a concept to each other, then compare.
- **Explain it to a newcomer**: a member explains an idea as if to someone who joined this week, which forces plain language.

A good peer explanation is sometimes clearer than the original entry. Capture the good ones: they can become improved entries or worked examples, which closes the loop between learning and the knowledge base.

## Keep it low-stakes

As a practical rule, retrieval practice works best when getting things wrong is safe. Keep quiz rounds private or anonymous, never publish scores and let people pass. Don't turn recall into a competition with leaderboards or streaks, which can make quieter members anxious and push the focus onto winning rather than learning. Frame mistakes as useful information: a question most people get wrong tells you where to focus.

## Close the loop

Questions that many members get wrong point to one of two things: a topic that needs more practice, or a knowledge base entry that is unclear or wrong. Check which, and update the entry if needed. Over time, the question bank and the knowledge base improve each other.

:::example Illustrative scenario: Leilani's recall rounds
Leilani, a fictional facilitator, runs a peer study group for adult learners on a part-time web development course at a community college. Members used to spend the first half of each session rereading the shared notes.

She replaces that with a ten-minute recall round. Each week, two volunteers write five questions from the knowledge base: three on this week's topic and two on older ones. Members answer privately on paper, then compare with a partner and check the linked entries. One question about CSS specificity stumps almost everyone, and the group discovers the entry explaining it is confusing. A member who finally "got it" during the pair discussion rewrites the entry in plain language. Members say the sessions feel more useful, and nobody is put on the spot. One trade-off remains: a few members say they would rather prepare in advance, so Leilani now posts the topics, but not the questions, the day before.
:::

## Template: a recall round

\`\`\`text
Recall round: [topic]        Date: [date]     Question writers: [names]   Time: 10-15 minutes

1. Answer privately, without notes (5 minutes)
   - 3 questions on this week's topic (recall, explain, apply)
   - 2 questions on older topics (spacing)
2. Compare answers with a partner and explain your reasoning (5 minutes)
3. Check the linked knowledge base entries together (3 minutes)
4. Note any question most people found hard -> topic to revisit or entry to improve

Rules: no scores shared, passing is fine, mistakes are useful.
\`\`\`

## Common mistakes

- **Treating rereading as revision.** Familiarity feels like learning. Practise recall instead.
- **Only asking recall questions.** Mix in explain, apply and spot-the-mistake questions.
- **Making it a competition.** Public scores and leaderboards add pressure and shift the focus away from learning.
- **Not feeding back.** Hard questions and good peer explanations should improve the knowledge base.

:::key Recall together, safely
Use the knowledge base as a source of varied questions, space practice over time, explain ideas to each other, keep it low-stakes and feed what you learn back into the entries.
:::`,
          keyTerms: [
            { term: "Retrieval practice", definition: "Learning by recalling information from memory, for example by answering questions, rather than by rereading it." },
            { term: "Testing effect", definition: "The finding that recalling information tends to strengthen memory more than restudying it." },
            { term: "Spaced repetition", definition: "Revisiting material over increasing intervals rather than all at once." },
            { term: "Teach-back", definition: "A member explains an idea in their own words without notes, so gaps in understanding become visible." },
          ],
          exercise: {
            type: "reflect",
            title: "Plan a recall round from your knowledge base",
            prompt: `Choose a topic your community is learning and the knowledge base entries or notes that cover it. If you don't have a community, use any topic you are studying.

1. Write five questions from those entries: at least one each of recall, explain and apply, and at least one on an older topic.
2. Link each question to the entry that answers it.
3. Describe how you would run the round in a session so that it feels safe, including what happens to wrong answers.
4. Describe how you would use the results to improve either the knowledge base or the group's plans.`,
            guidance: `A strong answer:

- **Writes varied questions** that require recall, explanation and application, not just recognition, and includes at least one question on an older topic for spacing.
- **Links every question to a specific entry**, so learners can check their answers and the question bank mirrors the knowledge base.
- **Makes the round low-stakes**: private answers, no public scores, the option to pass, and mistakes treated as useful information.
- **Uses peer explanation**, for example comparing answers in pairs, rather than only checking against a key.
- **Closes the loop**, explaining how a commonly missed question would lead to revisiting the topic or improving an unclear entry.

Worked example (topic: Python loops, shortened):

1. Recall: "What does \`range(3)\` produce?" (links to "Loops: the basics").
2. Explain: "Why does a \`while\` loop need something to change inside it?" (links to "Why my loop never stops").
3. Apply: "Write a loop that adds up a list of prices." (links to "Worked example: totals").
4. Apply: "This loop prints one item too few. What would you change?" (links to "Off-by-one errors").
5. Older topic: "What is the difference between a list and a string?" (links to "Lists and strings").

Running it: questions on the screen, everyone writes answers privately, then pairs compare and check the linked entry; nobody has to share a score and anyone can pass. Using it: if most pairs miss question 2, the group revisits it next session and the entry's owner adds a worked example.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A study group wants to start a weekly quiz using questions from its knowledge base. One organiser suggests posting everyone's scores on a leaderboard to motivate people.",
              prompt: "What is the best advice?",
              options: [
                "Run the quiz and post only the top three scores after each round, so that nobody is embarrassed by a low score",
                "Run the quiz, but keep answers private, share no scores, let people pass and use common mistakes to decide what to revisit",
                "Replace the quiz with a group rereading of the entries, so that nobody feels tested",
                "Run the quiz just for members who volunteer to have their scores published",
              ],
              answer: 1,
              feedback: [
                "A top three still turns the quiz into a contest, and everyone else knows they missed it. Organisers can spot common mistakes without posting any scores.",
                "Correct: retrieval practice works best when it is safe to get things wrong.",
                "Rereading builds familiarity, not recall. Low-stakes recall is one of the most useful things a group can do; the problem is the leaderboard, not the quiz.",
                "A separate public league still sets up a competition and can make others feel left out.",
              ],
              explain: "Keep retrieval practice low-stakes: private answers, no rankings and mistakes treated as useful information.",
            },
            {
              type: "single",
              prompt: "Why can rereading notes leave learners feeling more prepared than they are?",
              options: [
                "Because recognising material is easier than recalling it, so familiarity can feel like learning",
                "Because notes are written by other people, not by the learner",
                "Because rereading takes less time than any other study method",
                "Because notes are often less accurate than the knowledge base, so rereading them teaches outdated answers",
              ],
              answer: 0,
              feedback: [
                "Correct: recognising material feels like knowing it, but recalling and applying it is harder.",
                "Who wrote the notes isn't the issue. Rereading anyone's notes builds familiarity, which feels like knowing but isn't the same as recall.",
                "Time isn't the issue; rereading can take longer than a quiz.",
                "Accuracy can be a problem, but it doesn't explain the feeling of being prepared. The issue is recognition versus recall.",
              ],
              explain: "Recognition is easier than recall, so rereading can create an illusion of learning that retrieval practice exposes.",
            },
          ],
          takeaways: [
            "Retrieval practice and spacing tend to build more lasting learning than rereading.",
            "Turn knowledge base entries into varied questions and peer explanation activities, and let members write questions too.",
            "Keep practice low-stakes, and feed hard questions and good explanations back into the knowledge base.",
          ],
          resources: [
            { title: "Testing effect (Wikipedia)", url: "https://en.wikipedia.org/wiki/Testing_effect", note: "Further reading: background on how recall strengthens memory" },
            { title: "Roediger and Karpicke (2006), Test-enhanced learning", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x", note: "Psychological Science 17(3), 249-255. A well-known experiment comparing testing with restudying" },
            { title: "Rowland (2014), The effect of testing versus restudy on retention: a meta-analytic review", url: "https://doi.org/10.1037/a0037559", note: "Psychological Bulletin 140(6), 1432-1463" },
            { title: "Adesope, Trevisan and Sundararajan (2017), Rethinking the use of tests: a meta-analysis of practice testing", url: "https://doi.org/10.3102/0034654316689306", note: "Review of Educational Research 87(3), 659-701" },
            { title: "Spaced repetition (Wikipedia)", url: "https://en.wikipedia.org/wiki/Spaced_repetition", note: "Background on revisiting material over increasing intervals" },
            { title: "Peer learning (Wikipedia)", url: "https://en.wikipedia.org/wiki/Peer_learning", note: "Learning with and from fellow learners" },
          ],
        },
        {
          id: "review-and-next-steps",
          title: "Review: a knowledge base that stays alive",
          objectives: [
            "Summarise how capturing, structuring, contributing, maintaining and learning fit together",
            "Use a self-check list to assess a community's knowledge sharing",
            "Choose a next course to continue building your community leadership skills",
          ],
          body: `This course has followed community knowledge through its whole life: from the moment it is created in a conversation, through capture, organisation and contribution, to review, retirement and use in learning. This review brings the pieces together, helps you check your understanding and points you to what to learn next.

## The knowledge life cycle in one view

| Stage | The question | What you put in place |
|---|---|---|
| Noticing loss | Where is our knowledge leaking? | A repeated question log and a knowledge risk map |
| Capturing | How do we catch knowledge as it is created? | Session notes, a decision log and FAQ entries harvested from real answers |
| Structuring | Can people find what they need? | Pages separated by Diátaxis type, a start-here page, a shallow structure, one home per fact and names in members' words |
| Contributing | Can many people add to it? | A contribution ladder, a short contribution guide, fair credit and kind review |
| Maintaining | Can people trust what they find? | Role-based owners with backups, last-reviewed dates, review rhythms by volatility, archiving and change notes |
| Learning | Does it help people learn? | Study guides, recall rounds and peer explanations that feed back into the entries |

Three threads run through every stage. **People, not only pages**: some knowledge is tacit and lives in practice, so pairing, shadowing and peer explanation matter as much as documents. **Shared ownership**: every part of the knowledge base needs more than one person who understands it, which keeps the bus factor above one. **Respect**: credit people as they choose, keep personal data out of shared knowledge unless it is needed, and pass any safeguarding concern to your designated contact under your organisation's policy.

## Self-check list

Use this list to assess a community you know. Most communities have several gaps.

- Do you know which questions keep coming back, and why each answer is missing, unfindable, untrusted or unclear?
- Is any important task or topic known by only one person?
- Are session notes short, structured, taken in turn and published in one shared place?
- Do significant decisions have a log entry with context, reasons and a revisit date?
- Do FAQ entries use the asker's words, lead with the answer and show an owner and a last-reviewed date?
- Is there a short start-here page, a shallow structure and one home for each fact?
- Are pages separated by reader need, with the FAQ acting as a doorway?
- Can a member contribute without learning a new tool, and is there a list of specific small tasks?
- Are contributors credited specifically, in the way they chose?
- Does every section have an owner role, a current holder and a backup?
- Is content reviewed on a rhythm that matches how fast it changes, with outdated pages archived clearly?
- Does the community use its knowledge for learning, through study guides or recall practice?

## Revision prompts

Try to answer these from memory before looking back. Recalling first, then checking, is retrieval practice in action.

1. What are the four kinds of knowledge gap that a repeated question can reveal?
2. What is the bus factor, and what are three ways to raise it?
3. How does tacit knowledge differ from explicit knowledge, and why does it matter for a knowledge base?
4. What seven things does a decision log entry record?
5. What are the four Diátaxis types, and where do FAQs and session notes fit?
6. What steps make up a contribution ladder?
7. What is the difference between a last-edited date and a last-reviewed date?
8. When should content be updated, archived or deleted?
9. Why does retrieval practice tend to work better than rereading?

:::example Illustrative scenario: Mateus runs the self-check
Mateus, a fictional organiser of a workplace learning circle for new data engineers, works through the self-check list with a colleague. They find real strengths: their notes are short and shared, and the setup guides have clear owners. They also find gaps. Nobody has ever recorded why the circle chose its tools, so the same debate returns every quarter, and the knowledge base can only be edited by two people.

They choose two priorities for the next quarter: start a decision log, beginning with the tools decision, and add a "suggest a change" form plus a help-wanted list. They put both on the circle's agenda, with owners and a date to check progress.
:::

## Template: knowledge base plan outline

\`\`\`text
Knowledge base plan for [community name]      Version: [number]   Date: [date]

1. Audit: repeated questions, gap types, knowledge risk map         (Module 1)
2. Capture: notes template, decision log, FAQ entry template        (Module 2)
3. Structure: sections, start-here page, page types, naming         (Module 3)
4. Contributing: contribution guide, credit approach, review criteria (Module 4)
5. Maintenance: ownership table, review calendar, archive policy    (Module 5)
6. Learning: one study guide or recall round plan                   (Module 6)
7. Seed content: at least five entries
8. Findability test results and revisions
\`\`\`

## Common mistakes

- **Building everything before anyone uses it.** Start small with real questions, seed content and a findability test, then grow.
- **Treating the knowledge base as finished.** Without owners and review, it starts going stale on the day it launches.
- **Keeping it in one person's hands.** Ownership, contribution paths and credit exist to spread the work.

## Where next

- [Healthy Participation Metrics](#/course/healthy-participation-metrics): measure whether your community and its knowledge sharing are healthy, without chasing vanity numbers.
- [Scaling a Mentor Community](#/course/scaling-mentor-communities): build training materials, handovers and succession plans for a growing community.
- [Study Group Agreements](#/course/study-group-agreements): build roles such as the note-taker into your group's agreement.
- [Conflict Resolution for Study Groups](#/course/study-group-conflict-resolution): go deeper on moderation, which curation sometimes becomes.
- [Technical Documentation](#/course/technical-documentation): sharpen the writing behind tutorials, how-to guides, reference and explanation.
- [Git and GitHub](#/course/git-and-github): learn the tools if your community keeps its knowledge in a code repository.`,
          keyTerms: [
            { term: "Knowledge life cycle", definition: "The stages community knowledge passes through: creation, capture, organisation, contribution, maintenance, retirement and use in learning." },
            { term: "Knowledge base plan", definition: "A document setting out how a community will capture, structure, grow, maintain and use its shared knowledge." },
          ],
          exercise: {
            type: "reflect",
            title: "Run the self-check on a real community",
            prompt: `Choose a learning community you belong to, help run or know well. If you don't have one, use the fictional community in the capstone brief.

1. Work through the self-check list in this lesson. For each item, answer yes, partly or no, with a sentence of evidence.
2. Identify the two gaps that most affect whether members can find and trust what they need, and explain why.
3. For each gap, describe one concrete change you could make in the next month, which module of the course it draws on, and who could own it.`,
            guidance: `A strong answer:

- **Gives evidence for each answer**, such as "the setup guide was last reviewed fourteen months ago", rather than impressions.
- **Is honest about gaps.** Most communities have several, and naming them is the point.
- **Prioritises by impact on members**, explaining how each gap affects finding, trusting or contributing to knowledge, not just what is easiest to fix.
- **Proposes changes that are concrete, small and owned**, such as "start a decision log with the tools decision by the end of the month; owned by the chair".
- **Spreads the work**, avoiding plans that make one person responsible for everything.
- **Considers privacy, credit and inclusion**, for example by keeping personal data out of notes or offering a contribution route that doesn't need a new tool.

Worked example (shortened): "Are repeated questions answered in a lasting place?" Partly: the FAQ exists, but three of this month's chat questions are not in it. "Does every section have an owner and a backup?" No: the wiki says "maintained by the community". Two gaps that matter most: no owners, so pages go stale (module 5), and no way to contribute without wiki skills (module 4). Changes for next month: the coordinator assigns each section an owner role and a backup and adds last-reviewed dates; a volunteer adds a "suggest a change" form to every page and a help-wanted list of five small tasks.`,
          },
          check: [
            {
              type: "scenario",
              scenario:
                "A community has a well-organised knowledge base with clear names and a good start-here page. A year later, members say they no longer trust it, and questions in chat are rising again.",
              prompt: "Which part of the life cycle should you look at first?",
              options: [
                "Structure: reorganise the sections and rename the pages again",
                "Capture: take longer, more detailed session notes to refresh the content",
                "Maintenance: check owners, review dates and stale content",
                "Learning: start a weekly quiz so that members are encouraged to use the knowledge base more often and notice its value again",
              ],
              answer: 2,
              feedback: [
                "The structure was good. Reorganising won't fix content that has gone out of date.",
                "More notes add raw material but don't make existing pages trustworthy.",
                "Correct: loss of trust after a good start usually means content has gone stale without owners or review.",
                "A quiz built on stale content would spread wrong answers.",
              ],
              explain: "When a well-built knowledge base loses trust over time, look at ownership and review first.",
            },
            {
              type: "single",
              prompt: "Which statement best sums up the course's view of community knowledge?",
              options: [
                "Knowledge lives in documents, people and practice, so it needs capture, structure, many contributors, steady maintenance and use in learning",
                "If everything is written down once, carefully and in full, nobody needs to ask again",
                "Good structure and clear names matter most, because members only use what they can find",
                "Experts should hold the community's knowledge so that answers stay consistent",
              ],
              answer: 0,
              feedback: [
                "Correct: knowledge sharing is ongoing work across documents, people and practice.",
                "Written knowledge goes stale without maintenance, and some knowledge is tacit.",
                "Findability is one stage. Without contributors and maintenance, well-named pages still go out of date.",
                "Concentrating knowledge in experts creates a bus factor of one.",
              ],
              explain: "Community knowledge needs to be captured, structured, shared, maintained and used, across documents and people alike.",
            },
          ],
          takeaways: [
            "Community knowledge moves through a life cycle: noticing loss, capturing, structuring, contributing, maintaining and learning.",
            "People and practice matter as much as pages, ownership must be shared, and credit and privacy must be respected throughout.",
            "Use the self-check list regularly, fix the one or two biggest gaps, and give each part of the knowledge base an owner.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            scenario:
              "A coding club's knowledge base has forty excellent entries on JavaScript, but members preparing for a project review still say they don't know where to start.",
            prompt: "What would help most?",
            options: [
              "A study guide that sequences the key entries, sets a goal for each section and adds practice and checkpoints",
              "Adding a new entry that explains what project reviewers look for",
              "Renaming the entries in members' own words and adding search tags",
              "Printing the whole knowledge base as one booklet and reading it from cover to cover before the review",
            ],
            answer: 0,
            feedback: [
              "Correct: learners need a path through the material, with practice, not just more material.",
              "One more entry may be useful, but members would still have no path through the forty they already have.",
              "Findability isn't the problem; members can find entries but don't know how to learn from them.",
              "A booklet is still a pile without sequence or practice, and encourages rereading.",
            ],
            explain: "A study guide turns a reference knowledge base into a learning path.",
          },
          {
            type: "multi",
            prompt: "Which of these make a recall round more effective and safer? Select all that apply.",
            options: [
              "Sharing each member's score with the group so that people know what to revise",
              "Mixing in a few questions on older topics",
              "Using the exact wording of the entries so the answers are easy to recognise",
              "Letting members compare answers in pairs and check the linked entries",
            ],
            answers: [1, 3],
            feedback: [
              "No: shared scores add pressure, and members can see what to revise from their own answers.",
              "Yes: revisiting older topics uses spacing.",
              "No: questions that copy the entries test recognition, not recall. Rewording and explain or apply questions make members use what they know.",
              "Yes: peer explanation and checking sources help everyone learn from mistakes.",
            ],
            explain: "Effective recall rounds use spacing, varied questions and peer explanation, and keep scores private.",
          },
          {
            type: "fill",
            prompt: "Learning by recalling information from memory, for example by answering questions, rather than by rereading it is called ____ practice.",
            accept: ["retrieval", "recall", "retrieval-based", "retrieval based", "active recall"],
            explain: "Retrieval practice uses the testing effect: recalling information tends to strengthen memory.",
          },
          {
            type: "single",
            prompt: "When building a study guide on top of a knowledge base, why link to existing entries instead of copying them into the guide?",
            options: [
              "Because copying members' entries into a guide needs their permission each time",
              "Because it keeps one home for each entry, so updates reach every guide",
              "Because links make the guide look shorter and more professional, which encourages more learners to actually open it",
              "Because adding a link takes less time than copying an entry",
            ],
            answer: 1,
            feedback: [
              "Permission can matter, but it isn't the main reason: copies drift apart when the entry is updated, while links stay current.",
              "Correct: copies drift apart; links keep a single source of truth.",
              "Appearance isn't the reason. Copies would go stale.",
              "It is quicker, but the time saved is small. The main reason is that copies go stale when the entry changes.",
            ],
            explain: "Linking keeps a single source of truth, so study guides stay accurate when entries are updated.",
          },
          {
            type: "order",
            prompt: "Put these steps for building a study guide in order.",
            items: [
              "Choose the goal and the learners the guide is for",
              "Gather existing notes, FAQ entries, worked examples and repeated questions on the topic",
              "Sequence the topics from simpler to more complex",
              "For each section, link to entries and add a worked example, practice questions and a checkpoint",
              "Test the guide with a learner who hasn't seen it and fix where they get lost",
            ],
            explain: "Start from the goal and the learner, gather what exists, sequence it, add practice and test it.",
          },
          {
            type: "scenario",
            scenario:
              "During a recall round, almost everyone answers a question about time zones in session scheduling wrongly. The question was written from a knowledge base entry.",
            prompt: "What should the group do with this result?",
            options: [
              "Drop the question, since one that almost everyone misses was probably pitched too high",
              "Note privately who got it wrong so that organisers can give those members extra work before the next session",
              "Check whether the topic needs practice or the entry is unclear, since a widely missed question signals one",
              "Move on to the next topic, since a single missed question isn't enough evidence to act on",
            ],
            answer: 2,
            feedback: [
              "A hard question is useful information, not something to hide. It may point to a topic or an entry that needs work.",
              "Tracking individuals makes practice high-stakes and isn't needed to improve.",
              "Correct: a widely missed question points to a topic to revisit or an entry to improve.",
              "When almost everyone misses the same question, that is a clear signal worth acting on.",
            ],
            explain: "Close the loop: widely missed questions show what to revisit and which entries to improve.",
          },
        ],
      },
    },
  ],
  project: {
    title: "A community knowledge base plan with seed content",
    brief: `Plan a knowledge base that a real learning community could start using next month, write its first entries, and test whether a newcomer can find answers on their own.

**Choose your community.** Ideally, use a learning community you belong to or help run: a study group, club, cohort, open-source project, university society or workplace learning circle. If you don't have one, use the fictional community below and say clearly in your plan that it is fictional.

> **Harbourside Python Circle** (fictional) is a free, volunteer-run group of about thirty-five adults learning Python. It meets fortnightly on Tuesdays at 18:30 UTC in a public library meeting room, with a group chat between sessions. Members range from complete beginners to career changers. Two long-standing members answer almost every setup question. Notes are taken occasionally and kept in one organiser's personal drive. Every fortnight someone asks how to install Python, how to get on the library wi-fi or where last session's exercises are, and nobody can remember why the group moved from Thursdays to Tuesdays.

**Your plan has seven parts**, covering the six modules of this course:

1. A **knowledge audit**: a repeated question log, the gap type behind each question, and a knowledge risk map.
2. A **structure**: top-level sections, a start-here page, page types, naming conventions and where the knowledge base will live.
3. **Seed content**: at least five entries, written from your templates.
4. A one-page **contribution guide**, with your approach to credit and your curation criteria.
5. An **ownership and maintenance plan**: an ownership table, a review calendar, an archive policy and a session notes template.
6. A **newcomer test** of the knowledge base, with the revisions you made as a result.
7. One **learning artefact** built from your seed content: a study-guide section or a recall-round plan.

Use the templates from the lessons as starting points, but adapt everything to your community. Keep the knowledge base in a format members could actually use, such as a wiki, a shared document folder or a docs folder in a repository.

**Test it.** Ask a real newcomer, with their agreement, or someone who doesn't know the community, to use your knowledge base to answer real questions while you watch. If you can't, run a role-play and label it clearly as a role-play. Don't include anyone's private details in your seed content or test notes, and ask before naming anyone in credits.`,
    requirements: [
      "The knowledge audit lists at least eight real or realistic repeated questions in members' words, classifies each as missing, unfindable, untrusted or unclear, and includes a knowledge risk map with at least six tasks or topics, identifying every one held by a single person with nothing written down",
      "The structure has four to six top-level sections organised by member needs, a start-here page of no more than about 200 words, naming conventions, a single named home for each frequently repeated fact, and a justified choice of tool covering editing rights, account ownership, search and accessibility",
      "The seed content has at least five entries: at least three FAQ entries that use the asker's words and lead with the answer, at least one decision log entry with context, options, reasons, status and a revisit date, and at least one tutorial, how-to guide, reference or explanation page, with every entry labelled by its Diátaxis type or as an FAQ or record",
      "Every FAQ entry and page shows an owner role and a last-reviewed date, every decision log entry shows a status and a revisit date, and no seed entry contains personal data it doesn't need",
      "The contribution guide fits on one page and offers at least three ways to contribute, including one that needs no new tool, a list of specific small tasks, what happens after someone contributes, how contributors are credited with a choice about naming, and the curation criteria stewards will use",
      "The ownership table assigns every section to a role with a current holder and a backup, and the review calendar sets review intervals by how quickly each kind of content changes, with at least two event triggers",
      "The archive policy says when content is updated, archived or deleted, what an archived page must show, and how personal data in old notes is handled under the organisation's policies",
      "The knowledge base has been tested with a newcomer or a clearly labelled role-play, and at least three specific revisions based on the test are recorded",
      "One learning artefact is built from the seed content: either a study-guide section with a checkable goal, links to entries, three practice questions and a checkpoint, or a five-question recall-round plan whose questions link to entries and that keeps answers private and scores unpublished",
    ],
    milestones: [
      {
        id: "knowledge-audit",
        title: "Audit the community's knowledge",
        description: "Collect repeated questions from the chat, notes or your own memory, classify the gap behind each one, and build a knowledge risk map using the module 1 templates.",
        checks: [
          "At least eight questions are recorded in members' own words, each with a gap type",
          "The risk map lists at least six tasks or topics, including at least one reason behind a decision",
          "You have marked every single-person, nothing-written row and chosen the two that matter most",
        ],
      },
      {
        id: "structure-and-naming",
        title: "Design the structure and naming",
        description: "Sketch the top-level sections, write the start-here page, set naming conventions and choose where the knowledge base will live, using the module 3 lessons.",
        checks: [
          "Every audited question has an obvious home in one of the sections",
          "The start-here page can be read in about a minute and links to the most-needed pages",
          "Each repeated fact, such as the session time, has one named home that other places link to",
        ],
      },
      {
        id: "seed-content",
        title: "Write the seed content",
        description: "Write at least five entries from your templates, starting with the questions and risks your audit showed matter most.",
        checks: [
          "At least three FAQ entries lead with a one- or two-sentence answer and list alternative phrasings",
          "The decision log entry explains the reasons behind a real or realistic decision, not only the outcome",
          "Every entry shows its Diátaxis type or is marked as an FAQ or record; FAQ entries and pages show an owner role and a last-reviewed date, and decision entries a status and a revisit date",
        ],
      },
      {
        id: "contribution-guide",
        title: "Write the contribution guide and curation criteria",
        description: "Write a one-page contribution guide with a contribution ladder, a credit approach and the criteria stewards will use to accept, change, merge or remove contributions.",
        checks: [
          "Someone could make a first contribution using the guide without learning a new tool",
          "The guide lists at least three specific small tasks",
          "The curation criteria apply to everyone and say what happens to content that breaks the community's guidelines",
        ],
      },
      {
        id: "ownership-and-maintenance",
        title: "Plan ownership and maintenance",
        description: "Build the ownership table, review calendar, archive policy and session notes template from module 5 and module 2.",
        checks: [
          "No section depends on a single person with no backup",
          "Review intervals differ by volatility and at least two event triggers are named",
          "The archive policy covers banners, working links and personal data",
        ],
      },
      {
        id: "newcomer-test",
        title: "Test with a newcomer and revise",
        description: "Run the test cases with a newcomer, with their agreement, or a clearly labelled role-play. Record what happened, revise the knowledge base and note what you changed.",
        checks: [
          "You have notes from at least three test cases, including where the tester looked first and the words they used",
          "At least three specific revisions are recorded, each linked to something you observed",
          "The final plan has a version number or date",
        ],
      },
      {
        id: "learning-use",
        title: "Build something to learn from",
        description: "Use the module 6 lessons to turn part of your seed content into a study-guide section or a recall-round plan.",
        checks: [
          "The goal or each question describes something a learner can show, not only \"understand\"",
          "Every section or question links to the entry it draws on, rather than copying it",
          "The plan keeps practice low-stakes: answers private, no published scores, and people can pass",
        ],
      },
    ],
    testCases: [
      {
        name: "Five-question hunt",
        steps: "Give the newcomer five real questions from your audit, worded as members ask them. Ask them to find each answer in the knowledge base, starting from the start-here page, while you watch without helping. Time each search and note where they look first and what they type.",
        expected: "At least four of the five answers are found, each within about two minutes. Every place the tester hesitated, guessed or searched with words you didn't use leads to a renamed page, an added phrasing or a new link.",
      },
      {
        name: "Why do we do it this way?",
        steps: "Ask the tester to find out why the community made one of the decisions in your decision log, such as why sessions are on a particular day, using only the knowledge base.",
        expected: "The tester finds the decision log entry, or a page linking to it, and can explain the reasons in their own words.",
      },
      {
        name: "First contribution without asking",
        steps: "Ask the tester to use your contribution guide to suggest a fix to one entry they found unclear during the hunt, without asking you anything.",
        expected: "They can make a suggestion through a route that needs no new tool, and can say what will happen next and how they would be credited. Any question they need to ask points to a gap in the guide.",
      },
      {
        name: "Can I trust this page?",
        steps: "Point the tester to two seed FAQ entries or pages and ask: \"Would you trust this? Who would you contact if it were wrong?\"",
        expected: "They can see each entry's last-reviewed date and owner role and name the current holder from the ownership table.",
      },
    ],
    rubric: [
      {
        criterion: "Grounded in a real audit",
        levels: {
          excellent: "The structure, seed content and priorities follow clearly from the repeated questions and risk map, with the most damaging gaps addressed first.",
          proficient: "The plan mostly addresses the audited gaps, with some content chosen for convenience rather than impact.",
          developing: "The plan describes a generic knowledge base with little connection to the community's actual questions or risks.",
        },
      },
      {
        criterion: "Structure and findability",
        levels: {
          excellent: "Sections follow member needs, page types are separated, names use members' words, each repeated fact has one home, and the newcomer found almost every answer quickly.",
          proficient: "The structure is sensible with a few organiser-centred names or duplicated facts, and most answers were found.",
          developing: "Content is organised by committee or tool, names are vague or jargon-heavy, and the tester struggled to find answers.",
        },
      },
      {
        criterion: "Quality of seed content",
        levels: {
          excellent: "Every entry leads with the answer, uses the asker's words, is labelled with its type, shows an owner and review date (or, for decision entries, a status and revisit date), and contains no unnecessary personal data; the decision log entry explains reasons and trade-offs.",
          proficient: "Entries are accurate and useful, but some bury the answer, miss alternative phrasings or lack an owner or date.",
          developing: "Entries are pasted threads, mix types or give no indication of who maintains them or when they were checked.",
        },
      },
      {
        criterion: "Contribution, credit and curation",
        levels: {
          excellent: "Anyone can contribute without a new tool, specific tasks are listed, credit is specific and chosen by the contributor, and published curation criteria apply to everyone.",
          proficient: "Contribution routes and credit are described, but one element, such as the curation criteria or naming choice, is thin.",
          developing: "Contribution depends on tool skills or permissions, credit is generic or absent, and there are no stated criteria.",
        },
      },
      {
        criterion: "Ownership and maintenance",
        levels: {
          excellent: "Every section has an owner role, holder and backup; review intervals match volatility with clear triggers; the archive policy protects history, links and personal data.",
          proficient: "Ownership and review are planned, but some sections lack a backup or every page shares one interval.",
          developing: "Ownership is \"everyone\" or one person, and there is no plan for review or archiving.",
        },
      },
      {
        criterion: "Testing and revision",
        levels: {
          excellent: "The knowledge base was tested with a newcomer or clearly labelled role-play across all test cases, observations are specific, and at least three revisions are clearly linked to them.",
          proficient: "The knowledge base was tested and revised, but observations are general or only loosely linked to the changes.",
          developing: "The knowledge base was not tested, or the test produced no recorded observations or revisions.",
        },
      },
      {
        criterion: "Learning use",
        levels: {
          excellent: "The study-guide section or recall round has checkable goals, links to entries instead of copying them, includes practice beyond recall and keeps getting things wrong safe.",
          proficient: "The learning artefact links to entries and includes practice, but goals are vague or the practice is recall only.",
          developing: "The artefact is a reading list or copied text without practice, or practice is high-stakes, such as published scores.",
        },
      },
    ],
    estimatedMinutes: 480,
    stretch: [
      "Try your study-guide section or recall round with real learners, and record which entries you improved as a result",
      "Add a last-reviewed date and review interval to every FAQ entry and page and adapt the module 5 script to list the entries that are overdue",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        scenario:
          "A university society's members keep asking how to claim back travel costs. The steps are on the society's website, under \"Treasurer: reimbursement procedures\". Members search the chat for \"expenses\" and \"travel money\" and find nothing.",
        prompt: "What is the gap, and what is the best response?",
        options: [
          "The answer is missing, so the treasurer should write a new guide and post it in the chat",
          "The answer is unfindable, so give it a title in members' words, add alternative phrasings and link it from where they look",
          "The answer is untrusted, so the treasurer should confirm the steps and sign the page",
          "The answer is unclear, so rewrite the steps in more detail, with screenshots of each claim form",
        ],
        answer: 1,
        feedback: [
          "The answer exists. A second guide would create two versions that drift apart.",
          "Correct: the answer exists but not under the words or in the place members look.",
          "Nothing suggests members doubt the page; they never reach it.",
          "Nothing suggests members find the steps and can't follow them.",
        ],
        explain: "When an answer exists but people search with different words in a different place, the gap is findability.",
      },
      {
        type: "single",
        prompt: "A mentoring scheme's best mentors are excellent at judging how much help to give a struggling learner. Which approach best shares this knowledge with new mentors?",
        options: [
          "Write a detailed rulebook covering every situation a mentor might meet, and ask new mentors to follow it",
          "Assume the skill can't be taught, and recruit mentors who already show good judgement at interview",
          "Let new mentors work it out alone, since judgement like this comes from their own experience",
          "Have new mentors shadow experienced ones and collect annotated examples of their reasoning",
        ],
        answer: 3,
        feedback: [
          "This is tacit knowledge. Rules help a little but can't capture judgement.",
          "Selection helps, but tacit knowledge can be partly drawn out and passed on through practice and examples, so new mentors can learn it.",
          "Experience does build judgement, but alone it is slow and uneven. Shadowing and annotated examples speed it up.",
          "Correct: socialisation through shadowing plus examples that externalise the reasoning.",
        ],
        explain: "Tacit knowledge spreads through shared practice, supported by examples that make some of the reasoning explicit.",
      },
      {
        type: "multi",
        prompt: "Only one member of a community garden knows how to program the watering timers. Which actions would raise the bus factor? Select all that apply.",
        options: [
          "Pair a second member with them to program next season's schedule, writing the steps down as they go",
          "Ask the member to write the steps from memory and file them until someone needs them",
          "Have another member make the next mid-season change from the written steps, then fix what was unclear",
          "Agree that the member will train a replacement as soon as they decide to leave the garden",
        ],
        answers: [0, 2],
        feedback: [
          "Yes: doing the real task together spreads the knowledge and captures it.",
          "No: untried notes written from memory often miss steps, and nobody else has done the task.",
          "Yes: a second person doing the task tests both the notes and their own ability.",
          "No: until then only one person can do the task, and people can fall ill or leave without notice.",
        ],
        explain: "Raise the bus factor by getting a second person to do the task, with written steps that are tested in real use.",
      },
      {
        type: "scenario",
        scenario:
          "A new committee wants to record talks for absent members. A decision log entry from two years ago says sessions are not recorded because some members could not be filmed.",
        prompt: "What is the best next step?",
        options: [
          "Check whether that reason still applies to current members, and log any change as a new linked entry",
          "Keep the no-recording rule permanently, since it was properly agreed and written into the decision log",
          "Start recording now, since the entry is two years old and most of the committee has changed",
          "Edit the old entry to say recording is allowed, so the log shows only the rule that applies now",
        ],
        answer: 0,
        feedback: [
          "Correct: the recorded reason gives a focused question, and any change keeps its own entry.",
          "The log explains a decision; it doesn't make the decision permanent.",
          "Neither age nor a new committee shows that the reason has gone. Members who can't be filmed may still attend.",
          "Overwriting the entry loses the reason and the trail of decisions.",
        ],
        explain: "Use the decision log to ask whether the reasons still hold, and record changes as new, linked entries.",
      },
      {
        type: "fill",
        prompt: "A dated record of significant decisions, with their context, options considered, reasons, status and a revisit date, is called a decision ____.",
        accept: ["log", "record", "register", "logbook", "log book"],
        explain: "A decision log keeps the reasons behind decisions so future members can judge whether they still hold.",
      },
      {
        type: "order",
        prompt: "Put these stages in the life of one useful answer in order.",
        items: [
          "A member answers a question well in a study session",
          "The note-taker marks the answer \"KB\" in the session notes",
          "A steward checks for an existing entry, then writes an FAQ entry leading with the answer",
          "The entry is confirmed or updated at its scheduled review",
          "When the topic no longer applies, the entry is archived with a banner and a change note",
        ],
        explain: "Knowledge is created, captured in notes, harvested into an entry after a duplicate check, maintained through review and finally archived.",
      },
      {
        type: "scenario",
        scenario:
          "A study group's single \"Welcome\" page contains a first-session walkthrough, the room booking steps, a list of contacts and a long account of why the group was founded. Members say it is hard to use.",
        prompt: "How should it be restructured?",
        options: [
          "Keep one page but add a table of contents at the top, so each reader can jump straight to their part",
          "Cut the founding story and keep the rest together on the one page",
          "Move the whole page into the FAQ, split into a set of short questions and answers under clear headings",
          "Split it into a tutorial, how-to guide, reference and explanation, linked from a start-here page",
        ],
        answer: 3,
        feedback: [
          "A contents list helps navigation a little, but each reader still meets content written for other needs.",
          "The founding story is useful explanation that belongs on its own page, and the rest still mixes a walkthrough, steps and contacts on one page.",
          "Short questions and answers don't suit a walkthrough, booking steps, a contact list or a founding story. Each needs a page of the right type, with the FAQ as a doorway.",
          "Correct: separating by reader need makes each page easier to use, and the start-here page routes people.",
        ],
        explain: "Separate documentation by reader need using the four Diátaxis types, and link them from a short start-here page.",
      },
      {
        type: "single",
        prompt: "Why should each fact, such as the session time, have a single home in the knowledge base?",
        options: [
          "Because search tools rank a fact lower when the same text appears on several different pages",
          "Because copies drift apart; with one home, a change is made once and links stay current",
          "Because it makes the knowledge base look smaller and tidier, which makes members more willing to browse it regularly",
          "Because a newcomer should be able to read one page and find everything they need to know",
        ],
        answer: 1,
        feedback: [
          "Search ranking isn't the reason; search can find a fact in many places. The problem is keeping the copies consistent.",
          "Correct: one home means one update, and links lead to the current fact.",
          "Tidiness is a side effect, not the reason.",
          "Members read many pages; those pages should link to the fact rather than copy it, so one update reaches them all.",
        ],
        explain: "A single source of truth prevents copies drifting apart and makes updates reliable.",
      },
      {
        type: "multi",
        prompt: "A first-time contributor sends accurate directions to the study venue. They have no headings and give a friend's mobile number as a contact. Which responses are right? Select all that apply.",
        options: [
          "Send it back and ask them to add headings and take out the number before anyone reviews it",
          "Take the friend's number out before publishing, and tell the contributor why",
          "Thank them for the directions, add the headings yourself and say what you changed",
          "Publish it exactly as sent, so they see their own words appear without any changes",
        ],
        answers: [1, 2],
        feedback: [
          "No: both are quick for a steward to fix, and sending a first entry back discourages the contributor.",
          "Yes: the number is personal data the entry doesn't need, and explaining why helps next time.",
          "Yes: specific thanks and fixing small things yourself encourage them to contribute again.",
          "No: this would publish a third person's number that readers don't need.",
        ],
        explain: "Fix small things yourself, explain changes kindly, and keep unneeded personal data out.",
      },
      {
        type: "scenario",
        scenario:
          "A first-aid society's experienced members answer questions well aloud after meetings, but say they have no time to write entries.",
        prompt: "Which change would widen participation most?",
        options: [
          "Run an optional writing workshop so that members feel more confident drafting full entries",
          "Ask the two most experienced members to set aside an evening each week to write entries",
          "Have a steward note the spoken answers, draft each entry and ask the member to check it",
          "Award points for each finished entry and show the top writers on the society's home page",
        ],
        answer: 2,
        feedback: [
          "Confidence may help some, but the barrier they describe is time.",
          "This adds to the workload of the people who already say they have no time.",
          "Correct: members contribute through talking, and only need a few minutes to check the draft.",
          "A leaderboard adds competition and doesn't reduce the time an entry takes.",
        ],
        explain: "Lower the barrier members actually face, with a small contribution that fits how they already share.",
      },
      {
        type: "single",
        prompt: "One setup guide was edited yesterday and last reviewed 18 months ago. Another was edited in spring and reviewed last month. Which gives a newcomer better reason to trust it?",
        options: [
          "The one reviewed last month, because a review checks the whole page and an edit may not",
          "The one edited yesterday, because the most recent change brings in the newest information",
          "Either one, because both show a date within the last two years",
          "Neither, because a guide is reliable only if it is reviewed after each edit, however small",
        ],
        answer: 0,
        feedback: [
          "Correct: the last-reviewed date shows when someone confirmed the whole page.",
          "An edit can change one line and leave the rest out of date.",
          "The dates mean different things. For the guide edited yesterday, the last full check was 18 months ago.",
          "Small edits don't undo a review. The guide reviewed last month was checked in full, and after its spring edit.",
        ],
        explain: "A last-reviewed date tells readers how far to trust a page; a last-edited date does not.",
      },
      {
        type: "fill",
        prompt: "To keep a page for reference while marking it clearly as no longer current and moving it out of the main navigation is to ____ it.",
        accept: ["archive", "archived", "archiving", "retire"],
        explain: "Archiving keeps history and links working without misleading readers.",
      },
      {
        type: "scenario",
        scenario:
          "A study circle's leader reads key entries aloud at each meeting. Members follow and nod, but a week later they struggle to explain the steps.",
        prompt: "What change would most likely help?",
        options: [
          "Send the entries out before each meeting, so that members have already read them once",
          "Close the pages, have pairs explain the steps from memory, check them, and return to them later",
          "Give members highlighted copies of the entries to follow while the leader reads",
          "Let each member choose an entry and present it to the group with the page on screen",
        ],
        answer: 1,
        feedback: [
          "Another reading builds familiarity, not the ability to recall the steps.",
          "Correct: explaining from memory practises recall, checking catches errors, and returning later spaces it.",
          "Highlighting draws attention, but members still only follow along.",
          "Presenting from the page can be done by reading it out, and each member practises only one entry.",
        ],
        explain: "Following along feels like learning; recalling from memory, checking and spacing build what members can use later.",
      },
      {
        type: "short",
        prompt: "A friend runs a new study group whose answers all live in chat. They ask for the three most important things to put in place so the group's knowledge isn't lost. Give your advice and explain the reasoning behind each point.",
        modelAnswer:
          "First, start capturing: keep a short log of repeated questions, take structured session notes in turn, and harvest repeated or hard-won answers into FAQ entries that use the asker's words and lead with the answer, plus a decision log for significant decisions. Chat swallows answers, and repeated questions show exactly which gaps to fill first. Second, organise for finding: a short start-here page, a few sections based on what members want to do, one home for each fact, and names in members' words, so people can find answers instead of asking again. Third, share ownership and keep it fresh: give each section an owner role with a backup, show a last-reviewed date on every page, review fast-changing content often, and make it easy for anyone to suggest changes and be credited as they choose. Without owners and review the knowledge base goes stale, and if one person does everything the group has a bus factor of one. Throughout, keep personal details out of notes, and remember that some know-how is tacit, so keep pairing and explaining to each other too.",
        keyPoints: [
          "Capture knowledge as it is created: notes, FAQ entries from real answers and a decision log, guided by repeated questions",
          "Organise by member needs, with a start-here page, one home per fact and names in members' words",
          "Assign owners with backups and review content on a rhythm, with last-reviewed dates, so it stays trustworthy",
          "Make contribution easy and credit people as they choose, so the work and knowledge are spread beyond one person",
          "Respect privacy and recognise that tacit knowledge also needs pairing and peer explanation",
        ],
      },
    ],
  },
};

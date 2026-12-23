export default {
  id: "digital-classroom-accessibility",
  code: "DFA-0782",
  track: "Educational Technology",
  version: 1,
  status: "published",
  title: "Digital Classroom Accessibility",
  subtitle: "Design, check and fix online learning so every learner can take part",
  summary: "Learn how disabled learners use digital courses, apply WCAG 2.2 to course pages, media, quizzes and documents, calculate colour contrast in code, and audit and remediate a real course page.",
  description: `An online course that some learners cannot open, hear, navigate or submit is not finished. Accessibility is the work of removing those barriers, ideally before anyone meets them. This course treats it as a practical engineering and teaching skill rather than a compliance checklist.

You start with the social model of disability, the range of assistive technology learners use and the structure of WCAG 2.2. Then you work through the four principles in the context of a learning platform: alt text for diagrams and charts, captions and transcripts for lecture video, colour contrast (which you calculate in JavaScript using the WCAG formula), keyboard access, timed quizzes, plain-language instructions, accessible quiz forms and semantic HTML with careful use of ARIA.

The last module covers course materials such as documents, slides, PDFs and maths, then teaches you to audit a page, record findings with WCAG references and severity, plan remediation and involve disabled learners. Most exercises are HTML repairs graded by structural checks. The capstone is a full audit and remediation of a fictional course page.`,
  school: "education",
  level: "beginner",
  audience: "Teachers, instructional designers, learning technologists and junior developers who build or publish online course content and want it to work for every learner.",
  updated: "2026-12",
  tags: [
    "accessibility",
    "a11y",
    "wcag 2.2",
    "edtech",
    "assistive technology",
    "alt text",
    "captions",
    "colour contrast",
    "keyboard access",
    "aria",
    "semantic html",
    "accessibility audit",
    "udl",
  ],
  skills: [
    "Explain disability barriers in digital learning using the social model",
    "Apply WCAG 2.2 success criteria to course pages, media, quizzes and documents",
    "Write alt text, captions guidance and plain-language instructions for course content",
    "Calculate colour contrast ratios with the WCAG relative-luminance formula",
    "Build accessible quiz and assignment forms with semantic HTML and minimal ARIA",
    "Audit a course page and write a prioritised remediation plan with WCAG references",
  ],
  objectives: [
    "Explain how permanent, temporary and situational barriers affect learners and which assistive technologies they use",
    "Classify accessibility problems by WCAG 2.2 principle, success criterion and conformance level",
    "Implement the WCAG contrast-ratio calculation in JavaScript and evaluate colour pairs against the 4.5:1 and 3:1 thresholds",
    "Repair course page HTML so that images, media, headings, landmarks, links and forms meet WCAG 2.2 Level AA",
    "Design timed assessments and interactive activities with adjustable time and keyboard alternatives",
    "Audit a course page with automated and manual checks, record findings with severity and write a remediation plan",
  ],
  prerequisites: {
    courses: [],
    knowledge: [
      "Basic web familiarity: you have used a learning platform or website and seen a page of HTML",
      "Helpful but not required: the HTML basics from HTML & CSS Foundations",
      "Only for the three optional coding extensions (contrast checker, quiz timing rules, prioritising findings): basic JavaScript, such as functions, if/else, arrays and objects from JavaScript Fundamentals. Each has a non-code alternative.",
    ],
  },
  resources: [
    {
      title: "Web Content Accessibility Guidelines (WCAG) 2.2",
      url: "https://www.w3.org/TR/WCAG22/",
      note: "The W3C Recommendation itself: principles, guidelines, success criteria and conformance",
    },
    {
      title: "Understanding WCAG 2.2",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/",
      note: "Intent, examples and techniques for every success criterion",
    },
    {
      title: "What's New in WCAG 2.2",
      url: "https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/",
      note: "The nine new success criteria and the removal of 4.1.1 Parsing",
    },
    {
      title: "How to Meet WCAG (Quick Reference)",
      url: "https://www.w3.org/WAI/WCAG22/quickref/",
      note: "Filterable list of every success criterion with techniques",
    },
    {
      title: "Using ARIA",
      url: "https://www.w3.org/TR/using-aria/",
      note: "W3C note with the rules of ARIA use, including the first rule",
    },
    {
      title: "Making Audio and Video Media Accessible",
      url: "https://www.w3.org/WAI/media/av/",
      note: "W3C WAI guidance on captions, transcripts and audio description",
    },
    {
      title: "Easy Checks: A First Review of Web Accessibility",
      url: "https://www.w3.org/WAI/test-evaluate/easy-checks/",
      note: "Quick manual checks you can run on any page (W3C marks this page as a draft)",
    },
    {
      title: "Involving Users in Evaluating Web Accessibility",
      url: "https://www.w3.org/WAI/test-evaluate/involving-users/",
      note: "Why and how to include disabled people in design and evaluation",
    },
    {
      title: "The UDL Guidelines (CAST)",
      url: "https://udlguidelines.cast.org/",
      note: "CAST's Universal Design for Learning Guidelines, version 3.0",
    },
    {
      title: "MDN: Accessibility",
      url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility",
      note: "Practical reference for accessible HTML, CSS and ARIA",
    },
  ],
  glossary: [
    {
      term: "Accessibility",
      definition: "The degree to which people with a wide range of abilities, including disabled people, can perceive, understand, navigate and interact with content and tools.",
    },
    {
      term: "Social model of disability",
      definition: "The view that people are disabled by barriers in the environment and in design, not only by their impairments.",
    },
    {
      term: "Assistive technology",
      definition: "Hardware or software that a person uses to access a computer or content, such as a screen reader, magnifier, switch device or voice control.",
    },
    {
      term: "Screen reader",
      definition: "Software that reads the content and structure of a screen aloud as speech or sends it to a refreshable braille display.",
    },
    {
      term: "Accessibility tree",
      definition: "The structure a browser builds from the DOM that exposes each element's name, role, state and value to assistive technology.",
    },
    {
      term: "WCAG",
      definition: "The Web Content Accessibility Guidelines published by the W3C. Version 2.2 is organised into four principles, guidelines and testable success criteria.",
    },
    {
      term: "POUR",
      definition: "The four WCAG principles: Perceivable, Operable, Understandable and Robust.",
    },
    {
      term: "Success criterion",
      definition: "A testable statement in WCAG, such as 1.4.3 Contrast (Minimum), assigned to conformance Level A, AA or AAA.",
    },
    {
      term: "Conformance level",
      definition: "A, AA or AAA. Meeting Level AA means meeting every Level A and Level AA success criterion for full pages.",
    },
    {
      term: "Alt text",
      definition: "A text alternative for an image, written in the alt attribute, that conveys the image's purpose or information to people who cannot see it.",
    },
    {
      term: "Captions",
      definition: "Synchronised text of the speech and important sounds in a video, for people who cannot hear the audio.",
    },
    {
      term: "Audio description",
      definition: "Narration that describes important visual information in a video that the main soundtrack does not convey.",
    },
    {
      term: "Relative luminance",
      definition: "The relative brightness of a colour, from 0 for black to 1 for white, calculated with the WCAG sRGB formula.",
    },
    {
      term: "Contrast ratio",
      definition: "(L1 + 0.05) / (L2 + 0.05), where L1 is the relative luminance of the lighter colour and L2 of the darker. It ranges from 1:1 to 21:1.",
    },
    {
      term: "Accessible name",
      definition: "The name assistive technology announces for an element, taken from its content, its label or ARIA attributes.",
    },
    {
      term: "Landmark",
      definition: "A region of a page, such as header, nav, main or footer, that assistive technology users can jump between.",
    },
    {
      term: "ARIA",
      definition: "Accessible Rich Internet Applications: attributes that add or change roles, states and properties in the accessibility tree without changing behaviour.",
    },
    {
      term: "Skip link",
      definition: "A link at the start of a page that moves keyboard focus past repeated navigation to the main content.",
    },
    {
      term: "Focus indicator",
      definition: "The visible outline or highlight that shows which element currently has keyboard focus.",
    },
    {
      term: "Remediation plan",
      definition: "A prioritised list of fixes for audit findings, with owners, effort and target dates.",
    },
    {
      term: "Universal Design for Learning (UDL)",
      definition: "A framework from CAST for designing learning with multiple means of engagement, representation, and action and expression, to reduce barriers for all learners.",
    },
    {
      term: "MathML",
      definition: "The W3C markup language for mathematical notation, which browsers render and assistive technology can read as structured maths.",
    },
  ],
  modules: [
    {
      id: "why-accessibility-matters",
      title: "Why accessibility matters in digital learning",
      summary: "Disability as a mismatch between people and design, the assistive technology learners use, and how WCAG 2.2 and the law frame accessible courses.",
      lessons: [
        {
          id: "barriers-in-digital-learning",
          title: "Disability, barriers and digital learning",
          objectives: [
            "Explain the difference between the medical and social models of disability",
            "Distinguish permanent, temporary and situational barriers with examples from online courses",
            "Explain why accessibility should be built in rather than added on request",
          ],
          body: `A learning platform is full of decisions that someone made: how a lecture is recorded, how a quiz is timed, how a diagram is labelled, how a button is built. Each decision either lets a learner take part or puts something in their way. Accessibility is the practice of making those decisions so that disabled learners, and everyone else, can perceive, understand, navigate and interact with the course.

## Two ways to think about disability

The **medical model** locates disability in the person: a learner "cannot hear", so the problem is their hearing. The **social model** locates the barrier in the environment: the learner is disabled by a lecture video that has no captions. The impairment is real in both views, but only the social model gives a course designer something to fix.

This matters because it changes the question you ask. "Which students have a disability?" leads to case-by-case workarounds after a learner has already struggled. "Where does our course create barriers?" leads to design changes that help every future cohort.

## Permanent, temporary and situational barriers

Barriers are not only experienced by people with a permanent impairment. The same design problem often affects three groups:

| Need | Permanent | Temporary | Situational |
|---|---|---|---|
| Cannot use the audio | Amara (synthetic), who is Deaf | A learner with an ear infection | Priya (synthetic), revising on a quiet train without headphones |
| Cannot use a mouse | A learner with limited hand movement who uses a switch | Tomás (synthetic), with a broken wrist | A learner holding a baby in one arm |
| Struggles to read dense text | A learner with dyslexia | A learner recovering from concussion | A learner reading in their second language late at night |

Captions on a recorded lecture serve every person in the first row. Full keyboard support serves every person in the second. This is why accessibility work tends to raise quality for the whole cohort, not only for the learners who disclose a disability.

:::example Walking through one lesson page
Take a typical weekly page in a learning platform: a 20-minute lecture video, a slide deck as a PDF, a drag-and-drop matching activity and a timed ten-minute quiz.

- The video has auto-generated captions that were never checked, so technical terms are wrong. Amara loses the key definitions.
- The PDF is a scanned image of printed slides. A screen reader finds no text at all.
- The matching activity works only by dragging with a mouse. Tomás cannot complete it with one hand on the keyboard.
- The quiz timer cannot be extended, so a learner who reads with a screen reader runs out of time before the last question.

None of these barriers is about the learners' ability in the subject. Each one is a design decision that could have been made differently.
:::

## Why build it in from the start

Many institutions handle disability through individual accommodations, such as extra time or an alternative format, arranged after a learner discloses. Accommodations remain important, but relying on them alone has problems:

- **Many learners never disclose.** Some do not identify as disabled, some fear stigma and some have conditions that have not been diagnosed.
- **Retrofitting is slow.** Captioning a term's worth of video, or rebuilding a quiz, after the course has started means a learner waits while classmates move on.
- **Fixes multiply.** A barrier in a course template appears on every page built from it. Fixing the template once fixes them all.

:::warning Common mistake
"None of our students are disabled, so accessibility can wait." You rarely know who is in a cohort, a learner can break a wrist halfway through a term, and a course published today will be used by learners you have not met yet. Treat accessibility as a quality requirement of the course, like working links and correct answers.
:::

## Real-world application

When a team reviews a new course before launch, add one question to the checklist for every activity: "Who could be blocked by this, and how?" Use the three columns of the table above as prompts. You will catch most serious barriers before any learner meets them, and the rest of this course gives you the standards and techniques to fix what you find.`,
          keyTerms: [
            {
              term: "Social model of disability",
              definition: "The view that disability arises from barriers in the environment and design, which designers can remove.",
            },
            {
              term: "Situational barrier",
              definition: "A barrier caused by circumstances, such as noise, bright sunlight or having one hand busy, rather than by an impairment.",
            },
            {
              term: "Accommodation",
              definition: "An individual adjustment, such as extra time or an alternative format, arranged for a specific learner.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Permanent, temporary or situational?",
            prompt: "Each learner (all synthetic) meets a barrier in an online course. Classify the cause of the barrier.",
            categories: ["Permanent", "Temporary", "Situational"],
            items: [
              {
                text: "learner-0042 has been blind since birth and uses a screen reader",
                category: "Permanent",
              },
              {
                text: "learner-0107 has a sprained wrist for six weeks and cannot use a mouse",
                category: "Temporary",
              },
              {
                text: "learner-0213 watches lectures on a noisy bus with the sound off",
                category: "Situational",
              },
              {
                text: "learner-0318 has a lifelong hearing impairment",
                category: "Permanent",
              },
              {
                text: "learner-0420 has an eye infection and blurred vision this week",
                category: "Temporary",
              },
              {
                text: "learner-0533 studies on a phone in bright sunlight and struggles with low contrast",
                category: "Situational",
              },
            ],
            explain: "Permanent barriers come from long-term impairments, temporary ones from injuries or illnesses that pass, and situational ones from the environment or circumstances. The same design fix, such as captions, keyboard support or strong contrast, removes the barrier for all three groups.",
          },
          check: [
            {
              type: "single",
              prompt: "Which statement reflects the social model of disability?",
              options: [
                "The learner cannot access the lecture because it has no captions.",
                "The learner should be given a different, easier course.",
                "The learner cannot access the lecture because they are Deaf.",
                "Accessibility is only needed once a learner discloses a disability.",
              ],
              answer: 0,
              explain: "The social model places the barrier in the design, here the missing captions, which the course team can fix.",
              feedback: [
                "Correct. The barrier is the uncaptioned video, which is a design decision.",
                "Changing the course content lowers expectations instead of removing the barrier.",
                "This locates the problem in the person, which is the medical model.",
                "Waiting for disclosure is reactive; the social model asks you to remove barriers in advance.",
              ],
            },
            {
              type: "multi",
              prompt: "Which are good reasons to build accessibility in from the start instead of relying only on individual accommodations? Select all that apply.",
              options: [
                "Retrofitting during a term leaves learners waiting",
                "A fix to a shared template improves every page built from it",
                "Many learners never disclose a disability",
                "Accommodations are no longer needed once a course is accessible",
                "It lets the course skip testing with disabled learners",
              ],
              answers: [0, 1, 2],
              explain: "Non-disclosure, template-wide fixes and the delay of retrofitting all favour building accessibility in. Accommodations still matter for individual needs.",
              feedback: [
                "Correct. Fixes made after a learner is blocked arrive too late for that week's work.",
                "Correct. Barriers in templates multiply; so do fixes.",
                "Correct. Learners may not identify as disabled or may fear stigma.",
                "Incorrect. Some needs are individual, such as extra time agreed for a specific learner, so accommodations remain important.",
                "Incorrect. Built-in accessibility still needs checking with disabled learners, because design intentions miss real barriers.",
              ],
            },
          ],
          takeaways: [
            "The social model treats disability as a mismatch between people and design, which gives you something to fix.",
            "Permanent, temporary and situational barriers often share the same fix.",
            "Accessible-by-default design reaches learners who never disclose and reduces costly retrofitting.",
          ],
        },
        {
          id: "assistive-technology",
          title: "Assistive technology and how it reads your course",
          objectives: [
            "Describe how screen readers, magnification, switch access, voice control and captions are used",
            "Explain how the accessibility tree exposes name, role and state to assistive technology",
            "Predict how a native button and a styled div differ for assistive technology users",
          ],
          body: `You cannot design for assistive technology you have never seen. This lesson introduces the main categories, what each one needs from your course page and the browser mechanism that connects them.

## The main categories

- **Screen readers** turn the page into speech or refreshable braille. Widely used examples include NVDA and JAWS on Windows, VoiceOver on Apple devices and TalkBack on Android. Users rarely listen from top to bottom. They jump by headings, landmarks, links and form fields, so structure matters as much as text.
- **Screen magnification** enlarges part of the screen, sometimes many times over. A magnifier user sees only a small window of the page at once, so content placed far from its label, or a message that appears in a corner, is easy to miss. Browser zoom and text resizing serve many low-vision learners too.
- **Switch access** lets someone with very limited movement operate a computer with one or two buttons, often by scanning through focusable items. Every action must be reachable through the keyboard focus order, and every extra tab stop costs real effort.
- **Voice control** lets a learner say "click Submit quiz" or "scroll down". It works best when the visible label of a control matches its programmatic name, because the learner says what they see.
- **Captions and transcripts** serve Deaf and hard-of-hearing learners, and also anyone in a noisy or silent environment. Captions are synchronised with the video; transcripts are a separate text version you can read, search and annotate.
- **Keyboard-only use** underlies many of the others. Learners with tremors, repetitive strain injuries or a broken wrist may use only the keyboard.

Many learners combine tools: a low-vision learner might use magnification and a screen reader together, and a learner with dyslexia might use text-to-speech while reading.

## The accessibility tree

Browsers build a second structure alongside the DOM, called the **accessibility tree**. For each meaningful element it exposes:

- a **role**, such as button, link, heading or checkbox
- a **name**, such as "Submit quiz"
- **states and properties**, such as checked, expanded, disabled or required
- a **value** for inputs such as sliders and text fields

Assistive technology reads this tree, not the visual design. If something looks like a button but the tree does not say "button", a screen reader user will not know it is one.

:::example Two "buttons" that look the same
\`\`\`html
<!-- A: native button -->
<button type="submit">Submit quiz</button>

<!-- B: a styled div -->
<div class="btn" onclick="submitQuiz()">Submit quiz</div>
\`\`\`

With CSS, both can look identical. In the accessibility tree they are very different:

| | A: \`<button>\` | B: \`<div>\` |
|---|---|---|
| Role | button | none (generic) |
| Reachable with Tab | Yes | No |
| Activated with Enter or Space | Yes | No |
| Screen reader announces | "Submit quiz, button" | "Submit quiz" |
| Voice control "click Submit quiz" | Works | May not work |

The native button gives you the role, focus and keyboard behaviour for free. The div needs a role, a tabindex and keyboard event handling added by hand, and is still easy to get wrong.
:::

:::warning Common mistake
"We tested it with a screen reader and it read the text, so it is accessible." Hearing the text is not enough. Check that controls announce the right role, that you can reach and operate them with the keyboard, and that form fields announce their labels.
:::

## Real-world application

When you choose a learning tool or plugin, ask the vendor how it behaves with a screen reader, keyboard-only use, magnification at 400% zoom and voice control. If the answer is a general promise rather than test results, try it yourself for ten minutes with the keyboard alone. You will learn more than from any brochure.`,
          keyTerms: [
            {
              term: "Screen reader",
              definition: "Software that presents screen content as speech or braille and lets users navigate by structure.",
            },
            {
              term: "Switch access",
              definition: "Operating a device with one or a few physical switches, usually by scanning through focusable items.",
            },
            {
              term: "Accessibility tree",
              definition: "The browser's structure of roles, names, states and values that assistive technology reads.",
            },
          ],
          exercise: {
            type: "match",
            title: "What does each technology rely on?",
            prompt: "Match each assistive technology or approach to the page feature it depends on most.",
            pairs: [
              [
                "Screen reader",
                "Headings, landmarks and accessible names in the accessibility tree",
              ],
              [
                "Screen magnification",
                "Labels and messages placed close to the content they relate to",
              ],
              ["Switch access", "A logical keyboard focus order with no unnecessary tab stops"],
              ["Voice control", "Visible labels that match the control's programmatic name"],
              ["Captions", "Accurate, synchronised text of speech and important sounds"],
            ],
            explain: "Each technology consumes a different part of your page. Screen readers navigate by structure, magnifier users see a small area at a time, switch users step through focus order, voice users speak visible labels and caption readers depend on accurate synchronised text.",
          },
          check: [
            {
              type: "scenario",
              prompt: "What is the best fix?",
              scenario: "A course page has a \"Next lesson\" control built as `<span class=\"next\" onclick=\"go()\">Next lesson</span>`. A keyboard-only learner (learner-0107, synthetic) reports they cannot move on.",
              options: [
                "Add `role=\"button\"` to the span so it is announced as a control",
                "Replace it with a link: `<a href=\"/lessons/4\">Next lesson</a>`",
                "Add `aria-label=\"Next lesson\"` to the span",
                "Add `tabindex=\"0\"` to the span so that Tab can reach it",
              ],
              answer: 1,
              explain: "Moving to another page is navigation, so a native link provides the role, focus and keyboard behaviour without extra code.",
              feedback: [
                "A role changes what is announced. It adds no focus and no keyboard behaviour.",
                "Correct. A native `<a href>` is focusable, announced as a link and activated with Enter.",
                "The span already has visible text; an aria-label does not make it focusable or keyboard operable.",
                "Tab would reach the span, but pressing Enter would still do nothing and it is not announced as a link.",
              ],
            },
          ],
          takeaways: [
            "Learners use screen readers, magnification, switch access, voice control, captions and keyboard-only input, often in combination.",
            "Assistive technology reads the accessibility tree: role, name, state and value.",
            "Native HTML controls give you correct roles and keyboard behaviour without extra work.",
          ],
          resources: [
            {
              title: "MDN: Accessibility tree",
              url: "https://developer.mozilla.org/en-US/docs/Glossary/Accessibility_tree",
              note: "How browsers expose roles, names and states",
            },
          ],
        },
        {
          id: "wcag-structure-and-law",
          title: "WCAG 2.2: principles, levels and the law",
          objectives: [
            "Describe the layers of WCAG 2.2: principles, guidelines, success criteria and techniques",
            "Explain what conformance at Level A, AA and AAA means",
            "Identify the success criteria added in WCAG 2.2",
            "Summarise, at a high level, how laws refer to WCAG",
          ],
          body: `The Web Content Accessibility Guidelines (WCAG) are published by the W3C's Web Accessibility Initiative. Version 2.2 became a W3C Recommendation in 2023. It is the reference most accessibility policies, procurement rules and audits point to, so you need to know how to read it.

## The layers

WCAG is organised in four layers:

1. **Principles.** Content must be **Perceivable**, **Operable**, **Understandable** and **Robust**, often shortened to POUR.
2. **Guidelines.** Thirteen guidelines sit under the principles, such as 1.2 Time-based Media, 2.1 Keyboard Accessible and 3.3 Input Assistance. Guidelines are goals; you do not test against them directly.
3. **Success criteria.** Each guideline has testable success criteria, each with a number, a short name and a conformance level. For example, 1.4.3 Contrast (Minimum) is Level AA.
4. **Techniques.** Sufficient techniques, advisory techniques and documented failures explain ways to meet or fail a criterion. They are informative: you can meet a criterion another way.

The number tells you where a criterion lives. In 2.4.7 Focus Visible, the first 2 is the Operable principle, 2.4 is the Navigable guideline and the final 7 is the criterion. When you record audit findings, this structure lets you group problems by principle or guideline. You might store a criterion like this:

\`\`\`json
{
  "id": "2.4.7",
  "name": "Focus Visible",
  "principle": "Operable",
  "guideline": "2.4 Navigable",
  "level": "AA"
}
\`\`\`

## Conformance levels

- **Level A** covers the most basic barriers, such as 1.1.1 Non-text Content and 2.1.1 Keyboard.
- **Level AA** adds criteria such as 1.4.3 Contrast (Minimum) and 2.4.7 Focus Visible. Most policies and laws that cite WCAG target Level AA.
- **Level AAA** is the strictest. W3C does not recommend requiring AAA for entire sites, because some content cannot meet every AAA criterion, but individual AAA criteria are often worth adopting.

Conformance applies to **full pages** and to **complete processes**. A quiz that is accessible until the final "Submit" step does not conform, and you cannot exclude part of a page and claim conformance for the rest.

## What is new in WCAG 2.2

WCAG 2.2 keeps the 2.1 criteria, except 4.1.1 Parsing, which is now obsolete and removed, and adds nine:

| Criterion | Level |
|---|---|
| 2.4.11 Focus Not Obscured (Minimum) | AA |
| 2.4.12 Focus Not Obscured (Enhanced) | AAA |
| 2.4.13 Focus Appearance | AAA |
| 2.5.7 Dragging Movements | AA |
| 2.5.8 Target Size (Minimum) | AA |
| 3.2.6 Consistent Help | A |
| 3.3.7 Redundant Entry | A |
| 3.3.8 Accessible Authentication (Minimum) | AA |
| 3.3.9 Accessible Authentication (Enhanced) | AAA |

Several matter directly to learning platforms. Sticky headers can hide focused links (2.4.11). Drag-and-drop activities need a single-pointer alternative (2.5.7). Help links should stay in the same place across pages (3.2.6). Learners should not have to retype information they already gave in the same process (3.3.7), and logging in should not depend on a cognitive function test such as remembering or transcribing a code without support (3.3.8).

## The legal context, at a high level

Many countries have laws that require public bodies, education providers or businesses to avoid discriminating against disabled people, and many accessibility regulations name WCAG as the technical standard. Three examples, as of December 2026:

- In the UK, the Equality Act 2010 sets general duties, and the Public Sector Bodies (Websites and Mobile Applications) (No. 2) Accessibility Regulations 2018 cover public sector websites and mobile apps. GOV.UK guidance on the regulations (last updated September 2024) says these must meet WCAG 2.2 Level AA and publish an accessibility statement. Primary and secondary schools and nurseries are partially exempt, but must still make the content people need to use their services accessible, such as a form for school meal preferences, and must still publish a statement.
- In the United States, a 2024 Department of Justice rule under Title II of the Americans with Disabilities Act adopts WCAG 2.1 Level AA for web content and mobile apps of state and local governments, which includes public schools, community colleges and public universities. Compliance dates are phased by population size and have been revised: after an interim final rule published on 20 April 2026, ada.gov lists 26 April 2027 for entities serving a total population of 50,000 or more, and 26 April 2028 for smaller entities and special district governments. Dates can change again, so check ada.gov.
- In the European Union, the European Accessibility Act sets accessibility requirements for a range of products and services, including e-books, e-commerce and banking services. Member States had to bring it into national law by June 2022, and its requirements have applied since 28 June 2025, with some transition periods. Check the European Commission's pages and your national law for what applies to you.

:::warning Common mistake
"We meet WCAG, so we are legally safe and every learner is included." Conformance is strong evidence of good practice, but laws differ between countries and change over time, and a page can conform while still being hard to use for a particular learner. This course is not legal advice; ask your institution's accessibility or legal team which rules apply to you.
:::

## Real-world application

When a policy says "accessible", ask three questions: which standard, which version and which level? "WCAG 2.2 Level AA for all course pages and documents" is something a team can test against. "Accessible to all students" is an aim that needs that kind of precise target behind it.`,
          keyTerms: [
            {
              term: "POUR",
              definition: "Perceivable, Operable, Understandable, Robust: the four WCAG principles.",
            },
            {
              term: "Success criterion",
              definition: "A testable WCAG requirement with a number, name and conformance level.",
            },
            {
              term: "Sufficient technique",
              definition: "An informative, documented way to meet a success criterion; other methods can also conform.",
            },
          ],
          exercise: {
            type: "classify",
            title: "Which principle does each criterion belong to?",
            prompt: "Sort these WCAG 2.2 success criteria by their principle. Use the first digit of the number if you are unsure.",
            categories: ["Perceivable", "Operable", "Understandable", "Robust"],
            items: [
              {
                text: "1.1.1 Non-text Content",
                category: "Perceivable",
              },
              {
                text: "1.4.3 Contrast (Minimum)",
                category: "Perceivable",
              },
              {
                text: "2.1.1 Keyboard",
                category: "Operable",
              },
              {
                text: "2.5.8 Target Size (Minimum)",
                category: "Operable",
              },
              {
                text: "3.3.1 Error Identification",
                category: "Understandable",
              },
              {
                text: "3.2.6 Consistent Help",
                category: "Understandable",
              },
              {
                text: "4.1.2 Name, Role, Value",
                category: "Robust",
              },
              {
                text: "4.1.3 Status Messages",
                category: "Robust",
              },
            ],
            explain: "The first digit of a success criterion number is its principle: 1 Perceivable, 2 Operable, 3 Understandable, 4 Robust. Grouping findings this way helps you spot patterns, such as a template with many Operable problems.",
          },
          check: [
            {
              type: "single",
              prompt: "A course team claims Level AA conformance for its quiz pages. What does that require?",
              options: [
                "Meeting most Level A and AA criteria, as long as an automated checker reports no errors",
                "Meeting every Level AAA criterion",
                "Meeting every Level A and AA criterion for full pages and complete processes",
                "Meeting every Level AA criterion, but Level A criteria are optional",
              ],
              answer: 2,
              explain: "Each level includes the levels below it, and conformance applies to full pages and complete processes.",
              feedback: [
                "Incorrect. Automated tools cannot test every criterion, and conformance means all of them, not most.",
                "Incorrect. AAA is a higher level that is rarely required for whole sites.",
                "Correct. Level AA means all A and AA criteria, for the whole page and the whole process.",
                "Incorrect. AA includes all Level A criteria.",
              ],
            },
            {
              type: "fill",
              prompt: "The WCAG 2.2 criterion that requires a focused component not to be entirely hidden by author-created content, such as a sticky header, is 2.4.11 Focus Not ____ (Minimum).",
              accept: ["Obscured"],
              explain: "2.4.11 Focus Not Obscured (Minimum) is a Level AA criterion new in WCAG 2.2.",
            },
          ],
          takeaways: [
            "WCAG 2.2 layers principles, guidelines, testable success criteria and informative techniques.",
            "Level AA means meeting every A and AA criterion for full pages and complete processes; it is the usual policy target.",
            "WCAG 2.2 added nine criteria and removed 4.1.1 Parsing.",
            "Laws vary by country; many name WCAG as the technical standard, so check which version and level apply to you.",
          ],
          resources: [
            {
              title: "Accessibility requirements for public sector websites and apps (GOV.UK)",
              url: "https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps",
              note: "UK guidance on the 2018 regulations",
            },
            {
              title: "Fact Sheet: New Rule on the Accessibility of Web Content and Mobile Apps Provided by State and Local Governments (ADA.gov)",
              url: "https://www.ada.gov/resources/2024-03-08-web-rule/",
              note: "US Department of Justice summary of the ADA Title II web rule",
            },
            {
              title: "European Accessibility Act (European Commission)",
              url: "https://commission.europa.eu/strategy-and-policy/policies/justice-and-fundamental-rights/disability/union-equality-strategy-rights-persons-disabilities-2021-2030/european-accessibility-act_en",
              note: "European Commission overview of the products and services the Act covers",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "scenario",
            prompt: "Which response best applies the social model of disability?",
            scenario: "A tutor notices that learner-0318 (synthetic), who is hard of hearing, scored poorly on a week where all new content was delivered in an uncaptioned recorded lecture.",
            options: [
              "Ask the learner to provide medical evidence before anything changes",
              "Suggest the learner sits closer to the speakers at the next lecture",
              "Offer the learner a lower pass mark for that week's quiz to compensate",
              "Caption this lecture, and future lectures by default",
            ],
            answer: 3,
            explain: "The barrier is the uncaptioned video. Fixing it, and making captions the default, removes the barrier for this learner and others.",
            feedback: [
              "Captions are a design fix that need no evidence; requiring it delays access.",
              "This puts the burden on the learner and does not fix the missing captions.",
              "Lowering the standard does not give the learner access to the content.",
              "Correct. Fixing the design removes the barrier now and for future learners too.",
            ],
          },
          {
            type: "multi",
            prompt: "Which of these are situational barriers? Select all that apply.",
            options: [
              "A long-term visual impairment",
              "Reading on a phone in bright sunlight",
              "Having one hand occupied while studying",
              "Watching a lecture on a train with no headphones",
              "A broken arm in a cast for six weeks",
            ],
            answers: [1, 2, 3],
            explain: "Situational barriers come from circumstances. A long-term visual impairment is a permanent barrier.",
            feedback: [
              "Incorrect. This is a permanent impairment.",
              "Correct. Glare reduces effective contrast.",
              "Correct. Circumstances limit input to one hand.",
              "Correct. The environment prevents use of audio.",
              "Incorrect. This is a temporary impairment; situational barriers come from the environment or circumstances.",
            ],
          },
          {
            type: "single",
            prompt: "What does assistive technology such as a screen reader read to understand a control?",
            options: [
              "The accessibility tree: role, name, state and value",
              "Only the visible text, in reading order",
              "The JavaScript event handlers attached to the element",
              "The CSS colours and fonts",
            ],
            answer: 0,
            explain: "Browsers expose roles, names, states and values through the accessibility tree, which assistive technology reads.",
            feedback: [
              "Correct: browsers expose role, name, state and value through the accessibility tree, which is what assistive technology reads.",
              "Visible text alone does not tell a user that something is a button or a checkbox.",
              "An onclick handler does not create a role or keyboard support.",
              "Visual styling is not exposed as role or name.",
            ],
          },
          {
            type: "order",
            prompt: "Put the layers of WCAG 2.2 in order from most general to most specific.",
            items: ["Principles (POUR)", "Guidelines", "Success criteria", "Techniques and failures"],
            explain: "Principles contain guidelines, guidelines contain testable success criteria, and informative techniques describe ways to meet or fail each criterion.",
          },
          {
            type: "fill",
            prompt: "The WCAG 2.2 criterion that says learners should not have to re-enter information they already provided in the same process is 3.3.7 Redundant ____.",
            accept: ["Entry"],
            explain: "3.3.7 Redundant Entry (Level A) is new in WCAG 2.2.",
          },
          {
            type: "single",
            prompt: "Which success criterion was removed in WCAG 2.2?",
            options: [
              "4.1.2 Name, Role, Value",
              "4.1.1 Parsing",
              "2.4.7 Focus Visible",
              "1.4.3 Contrast (Minimum)",
            ],
            answer: 1,
            explain: "4.1.1 Parsing is obsolete and removed from WCAG 2.2.",
            feedback: [
              "Name, Role, Value remains a Level A criterion.",
              "Correct: WCAG 2.2 marks 4.1.1 Parsing as obsolete and removed.",
              "Focus Visible remains a Level AA criterion.",
              "Contrast (Minimum) remains a Level AA criterion.",
            ],
          },
          {
            type: "short",
            prompt: "Your faculty's policy says course pages must be \"accessible to all\". Explain why you would ask for a more precise target, and what it should contain.",
            modelAnswer: "\"Accessible to all\" is an aim, not something a team can test. A testable target names a standard, a version and a level, such as WCAG 2.2 Level AA, and the scope it applies to, such as all course pages, documents and media. That lets authors, developers and auditors check the same thing. The policy should still keep the wider aim, because conformance does not guarantee that every learner finds the course usable.",
            keyPoints: [
              "A vague aim cannot be tested or audited",
              "A precise target names the standard, version and level, such as WCAG 2.2 AA",
              "The target should state its scope (pages, documents, media)",
              "Conformance is a floor, not a guarantee of usability for every learner",
            ],
          },
        ],
      },
    },
    {
      id: "perceivable-content",
      title: "Perceivable: images, media and colour",
      summary: "Text alternatives for course images and charts, captions, transcripts and audio description for lecture video, and colour contrast calculated with the WCAG formula.",
      lessons: [
        {
          id: "alt-text-for-learning-images",
          title: "Alt text for diagrams, charts and photos",
          objectives: [
            "Decide whether an image is informative, decorative, functional or complex",
            "Write alt text that conveys an image's purpose in its context",
            "Provide a longer text alternative for charts and diagrams",
          ],
          body: `Course materials are full of images: lab photos, process diagrams, charts of results, icons in buttons and decorative banners. Success criterion **1.1.1 Non-text Content** (Level A) requires a text alternative that serves the equivalent purpose for every non-text item, unless it is purely decorative. In HTML, the main tool is the \`alt\` attribute.

## Start with the purpose, not the picture

The right alt text depends on why the image is there. Ask "what would I say about this image if I were reading the page aloud to a learner?"

| Image type | Example | What the alt should do |
|---|---|---|
| Informative | Photo of a titration set-up the text refers to | Convey the information the learner needs |
| Decorative | A wavy divider or a stock photo of smiling students | Be empty, \`alt=""\`, so screen readers skip it |
| Functional | A magnifying-glass icon inside a search button | Describe the action: "Search", not "magnifying glass" |
| Complex | A bar chart of quiz results, a circuit diagram | Give a short summary in alt, plus a full description nearby |
| Image of text | A slide screenshot with a definition | Contain the same text, or better, use real text instead |

The same photo can need different alt text on different pages. A photo of a microscope on a "Lab safety" page might need "Microscope with the stage clips holding a glass slide in place", while on a page about the history of the department it might be decorative.

## Empty versus missing

\`alt=""\` and no \`alt\` attribute at all are very different:

\`\`\`html
<!-- Decorative: screen readers skip it -->
<img src="divider.svg" alt="">

<!-- Missing: many screen readers read the file name instead -->
<img src="IMG_4021_final_v2.jpg">
\`\`\`

In practice, treat a missing alt attribute as a failure: without it, many screen readers read out the file name. An empty one is a deliberate statement that the image carries no information.

## Complex images: charts and diagrams

A chart of results can hold dozens of data points. Cramming them into alt text makes a long, unstructured announcement that is hard to follow. Instead, give a short alt that identifies the image and its main message, then provide the full information as text nearby, ideally as a data table that everyone can use.

:::example A chart with a text alternative
\`\`\`html
<figure>
  <img src="week4-scores.png"
       alt="Bar chart: average quiz score rose each week, from 58% in week 1 to 81% in week 4.">
  <figcaption>Figure 2. Average quiz score by week (synthetic cohort, 120 learners). Data in the table below.</figcaption>
  <table>
    <caption>Average quiz score by week</caption>
    <tr><th scope="col">Week</th><th scope="col">Average score</th></tr>
    <tr><td>1</td><td>58%</td></tr>
    <tr><td>2</td><td>66%</td></tr>
    <tr><td>3</td><td>74%</td></tr>
    <tr><td>4</td><td>81%</td></tr>
  </table>
</figure>
\`\`\`

The alt gives the trend in one sentence. The figcaption identifies the figure for everyone. The table holds the exact values in a structure a screen reader can navigate by row and column, and sighted learners can use it to check precise numbers too.
:::

For a diagram such as a labelled cell or a flowchart, describe the structure in prose or a list near the image: the parts, how they connect and the order of steps. If the description is long, put it after the figure under its own heading.

:::warning Common mistake
Starting alt text with "Image of" or "Picture of", or using the file name. Screen readers already announce that the element is an image, so the prefix wastes time, and "chart.png" tells the learner nothing. Write what the image means, not what it is.
:::

## Real-world application

When you build a course, decide alt text while you write the lesson, not afterwards. You know why you chose each image at that moment. A quick rule for teams: every image in the course template gets either meaningful alt text or \`alt=""\`, and every chart gets a data table or a written summary in the page.`,
          keyTerms: [
            {
              term: "Decorative image",
              definition: "An image that adds no information, marked with alt=\"\" so assistive technology ignores it.",
            },
            {
              term: "Functional image",
              definition: "An image that is the only content of a link or button; its alt text describes the action.",
            },
            {
              term: "Complex image",
              definition: "A chart, graph or diagram whose information needs a longer description than alt text can hold.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Fix the images on a lab lesson page",
            prompt: `This fragment of a chemistry lesson page has image problems. Repair it so that:

- **every** \`<img>\` has an \`alt\` attribute
- the decorative wave divider (class \`divider\`) has an **empty** alt: \`alt=""\`
- the microscope photo (\`id="microscope"\`) has meaningful, non-empty alt text that does **not** start with "Image of"
- the search button's icon (\`id="search-icon"\`) has alt text that describes the action, containing the word "Search"
- the results chart (\`id="results-chart"\`) sits inside a \`<figure>\` with a \`<figcaption>\`, and the same figure contains a \`<table>\` of the data with at least two column headers marked \`<th scope="col">\`
- the chart's \`alt\` gives its main message: it names the highest group and its score (include "Group C" and "77")
- the table holds all three values in \`<td>\` cells, each written with "%"

Use these synthetic results for the table: Group A 64%, Group B 71%, Group C 77%.`,
            starter: `<h2>Week 3: Preparing a slide</h2>
<img class="divider" src="wave.svg">
<p>Place the slide on the stage and secure it with the clips.</p>
<img id="microscope" src="IMG_4021.jpg" alt="Image of microscope">
<button type="button"><img id="search-icon" src="magnifier.svg"></button>
<h3>Class results</h3>
<img id="results-chart" src="results.png" alt="chart">`,
            solution: `<h2>Week 3: Preparing a slide</h2>
<img class="divider" src="wave.svg" alt="">
<p>Place the slide on the stage and secure it with the clips.</p>
<img id="microscope" src="IMG_4021.jpg" alt="Microscope with two stage clips holding a glass slide in place over the light source">
<button type="button"><img id="search-icon" src="magnifier.svg" alt="Search the lesson notes"></button>
<h3>Class results</h3>
<figure>
  <img id="results-chart" src="results.png" alt="Bar chart: average score by group, highest for Group C at 77%.">
  <figcaption>Average lab-report score by group (synthetic data). Values in the table below.</figcaption>
  <table>
    <caption>Average lab-report score by group</caption>
    <tr><th scope="col">Group</th><th scope="col">Average score</th></tr>
    <tr><td>Group A</td><td>64%</td></tr>
    <tr><td>Group B</td><td>71%</td></tr>
    <tr><td>Group C</td><td>77%</td></tr>
  </table>
</figure>`,
            checks: [
              {
                description: "No <img> is missing its alt attribute",
                selector: "img:not([alt])",
                min: 0,
                max: 0,
              },
              {
                description: "The divider has an empty alt",
                selector: "img.divider[alt=\"\"]",
              },
              {
                description: "The microscope photo has non-empty alt text",
                selector: "img#microscope",
                attr: {
                  name: "alt",
                  nonEmpty: true,
                },
              },
              {
                description: "No alt text starts with \"Image of\"",
                selector: "img[alt^=\"image of\" i]",
                min: 0,
                max: 0,
              },
              {
                description: "The search icon's alt describes the action",
                selector: "img#search-icon[alt*=\"search\" i]",
              },
              {
                description: "The chart is inside a <figure>",
                selector: "figure img#results-chart",
              },
              {
                description: "The figure has a <figcaption>",
                selector: "figure figcaption",
              },
              {
                description: "The figure contains a data table with column headers",
                selector: "figure table th[scope=\"col\"]",
                min: 2,
              },
              {
                description: "The chart alt gives the highest score",
                selector: "img#results-chart[alt*=\"77\"]",
              },
              {
                description: "The chart alt names the highest group",
                selector: "img#results-chart[alt*=\"group c\" i]",
              },
              {
                description: "The table holds Group A's value",
                selector: "figure table td",
                text: "64%",
              },
              {
                description: "The table holds Group B's value",
                selector: "figure table td",
                text: "71%",
              },
              {
                description: "The table holds Group C's value",
                selector: "figure table td",
                text: "77%",
              },
            ],
            hints: [
              "Decorative images still need the attribute, just with nothing in it: alt=\"\".",
              "For the icon inside the button, describe what the button does, not what the icon looks like.",
              "Wrap the chart in <figure>, add <figcaption>, then a <table> with a header row of <th scope=\"col\"> cells.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A lesson page shows a stock photo of students laughing at laptops above the welcome text. It adds no information. What should its alt be?",
              options: ["No alt attribute", "alt=\"Image of students\"", "alt=\"\"", "alt=\"students.jpg\""],
              answer: 2,
              explain: "A purely decorative image gets an empty alt so assistive technology skips it.",
              feedback: [
                "A missing alt is a failure; many screen readers then read the file name.",
                "This adds noise and the \"Image of\" prefix repeats what the screen reader already says.",
                "Correct. Empty alt marks it as decorative.",
                "A file name gives no useful information.",
              ],
            },
            {
              type: "scenario",
              prompt: "What is the best text alternative?",
              scenario: "A statistics lesson includes a scatter plot of 40 synthetic learners' study hours against exam score, showing a positive relationship with two outliers.",
              options: [
                "alt=\"Scatter plot of study hours against exam score\"",
                "Alt text listing all 40 data points, so nothing is lost for screen reader users",
                "alt=\"\" because the lesson text already discusses correlation in general",
                "A short alt giving the trend and outliers, plus a nearby data table",
              ],
              answer: 3,
              explain: "Complex images need a short summary in alt and the full information in text nearby.",
              feedback: [
                "This names the chart and its axes but not what it shows.",
                "Forty values in one attribute are hard to follow and cannot be navigated.",
                "General discussion of correlation does not convey this chart's data, such as its outliers, so it is not decorative.",
                "Correct. The summary gives the message and the table gives the detail.",
              ],
            },
          ],
          takeaways: [
            "Alt text conveys the purpose of an image in its context, not its appearance.",
            "Decorative images get alt=\"\"; treat a missing alt attribute as a failure.",
            "Charts and diagrams need a short alt plus a fuller description or data table near the image.",
          ],
          resources: [
            {
              title: "Images Tutorial (W3C WAI)",
              url: "https://www.w3.org/WAI/tutorials/images/",
              note: "Decision guidance for informative, decorative, functional and complex images",
            },
          ],
        },
        {
          id: "captions-transcripts-description",
          title: "Captions, transcripts and audio description for lectures",
          objectives: [
            "Distinguish captions, transcripts and audio description and who each serves",
            "Identify which WCAG criteria apply to prerecorded lecture video",
            "Mark up an accessible video player with a captions track and a transcript link",
          ],
          body: `Recorded lectures are the backbone of many online courses, and they are also one of the biggest sources of barriers. A learner who cannot hear the audio needs the words. A learner who cannot see the video needs to know what is shown on screen. WCAG covers both under guideline 1.2 Time-based Media.

## Three different alternatives

- **Captions** are synchronised text of the dialogue and important sounds, such as "[audience laughs]" or "[alarm sounds]". They are shown with the video. They differ from subtitles intended only for translation, which assume the viewer can hear.
- **Transcripts** are a text version of the media that learners can read at their own pace, search, translate and annotate. A **descriptive transcript** also includes descriptions of important visual information.
- **Audio description** narrates important visual information that the main audio does not convey, such as an equation written on a whiteboard or the result of a demonstration.

## What WCAG asks for prerecorded video

| Criterion | Level | Requirement in brief |
|---|---|---|
| 1.2.1 Audio-only and Video-only (Prerecorded) | A | A transcript for audio-only content such as a podcast; a text or audio alternative for video-only content |
| 1.2.2 Captions (Prerecorded) | A | Captions for all prerecorded audio in synchronised media |
| 1.2.3 Audio Description or Media Alternative (Prerecorded) | A | Audio description or a descriptive transcript |
| 1.2.5 Audio Description (Prerecorded) | AA | Audio description |

Live sessions are covered by 1.2.4 Captions (Live). For live lectures and webinars, that usually means human captioners or carefully monitored live captioning, plus a corrected recording afterwards.

## Integrated description: the cheapest audio description

The simplest way to meet the description requirements is to describe visuals as you present. W3C calls this **integrated description**. Compare two ways of narrating the same slide:

> "As you can see here, this goes up and then levels off."

> "The graph shows reaction rate against temperature. The rate rises steeply from 20 to 40 degrees, then levels off at about 60 degrees."

The second version needs no separate description track, helps learners who are listening on a commute and makes the lecture clearer for everyone.

## Marking up the player

HTML video supports caption files through the \`<track>\` element, usually in WebVTT format.

:::example An accessible lecture embed
\`\`\`html
<video controls width="640" preload="metadata">
  <source src="week3-lecture.mp4" type="video/mp4">
  <track kind="captions" src="week3-lecture.en.vtt"
         srclang="en" label="English" default>
</video>
<p><a href="week3-lecture-transcript.html">Read the transcript for the week 3 lecture</a></p>
\`\`\`

A WebVTT caption file looks like this:

\`\`\`text
WEBVTT

00:00:01.000 --> 00:00:04.500
Today we look at how temperature affects reaction rate.

00:00:04.500 --> 00:00:06.000
[beaker clinks]
\`\`\`

Walk through it: \`controls\` gives every learner keyboard-operable play, pause and volume controls; \`kind="captions"\` tells the player these are captions, not subtitles; \`srclang\` and \`label\` let learners choose the track; and the transcript link sits right below the player with descriptive link text.
:::

Avoid \`autoplay\`. Audio that starts on its own talks over a screen reader, and 1.4.2 Audio Control requires a way to pause or stop audio that plays automatically for more than three seconds, or to control its volume separately from the system volume.

:::warning Common mistake
Publishing automatic captions without editing them. Speech recognition often gets technical vocabulary, names and formulas wrong, which are exactly the words learners need. Treat auto-captions as a first draft and have someone correct them before release.
:::

## Real-world application

Build captioning into the production workflow: record, generate draft captions, correct them, export a transcript from the corrected captions, then publish. Budget the review time in the same way you budget editing time.`,
          keyTerms: [
            {
              term: "Captions",
              definition: "Synchronised text of speech and important sounds, shown with the video.",
            },
            {
              term: "Descriptive transcript",
              definition: "A transcript that also describes important visual information, accepted as a media alternative under 1.2.3.",
            },
            {
              term: "Integrated description",
              definition: "Describing important visuals within the main narration so no separate description track is needed.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Make the lecture embed accessible",
            prompt: `Repair this lecture video embed so that:

- the \`<video>\` has the \`controls\` attribute and does **not** autoplay
- it includes a \`<track>\` with \`kind="captions"\`, \`src="lecture5.en.vtt"\`, \`srclang="en"\` and a non-empty \`label\`
- below the video there is a link to \`lecture5-transcript.html\` whose link text contains the word "transcript"
- the vague "click here" link text is gone`,
            starter: `<h2>Lecture 5: Photosynthesis</h2>
<video src="lecture5.mp4" autoplay width="640"></video>
<p>For the text version <a href="lecture5-transcript.html">click here</a>.</p>`,
            solution: `<h2>Lecture 5: Photosynthesis</h2>
<video controls width="640" preload="metadata">
  <source src="lecture5.mp4" type="video/mp4">
  <track kind="captions" src="lecture5.en.vtt" srclang="en" label="English" default>
</video>
<p><a href="lecture5-transcript.html">Read the transcript of lecture 5</a></p>`,
            checks: [
              {
                description: "The video has controls",
                selector: "video[controls]",
              },
              {
                description: "The video does not autoplay",
                selector: "video[autoplay]",
                min: 0,
                max: 0,
              },
              {
                description: "A captions track points to lecture5.en.vtt",
                selector: "video track[kind=\"captions\"][src=\"lecture5.en.vtt\"]",
              },
              {
                description: "The captions track declares srclang=\"en\"",
                selector: "video track[kind=\"captions\"][srclang=\"en\"]",
              },
              {
                description: "The captions track has a label",
                selector: "video track[kind=\"captions\"]",
                attr: {
                  name: "label",
                  nonEmpty: true,
                },
              },
              {
                description: "A transcript link with descriptive text",
                selector: "a[href=\"lecture5-transcript.html\"]",
                text: "transcript",
              },
              {
                description: "No link says \"click here\"",
                selector: "a",
                text: "click here",
                min: 0,
                max: 0,
              },
            ],
            hints: [
              "Remove autoplay and add the boolean attribute controls.",
              "Put <track kind=\"captions\" src=\"lecture5.en.vtt\" srclang=\"en\" label=\"English\"> inside the <video> element.",
              "Rewrite the link so its own text says what it leads to, for example \"Read the transcript of lecture 5\".",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A lecture shows a lab demonstration with no narration of what happens; the lecturer only says \"watch this\". Which alternative does a blind learner most need?",
              options: [
                "Audio description or a descriptive transcript",
                "A slower playback speed",
                "A larger video player",
                "Captions",
              ],
              answer: 0,
              explain: "The missing information is visual, so it must be described in audio or in a descriptive transcript.",
              feedback: [
                "Correct. The visual events need describing.",
                "Speed does not convey visual information.",
                "Size helps low-vision learners but not a blind learner.",
                "Captions convey the audio, which here contains almost nothing.",
              ],
            },
          ],
          takeaways: [
            "Captions convey audio, audio description conveys visuals, and transcripts give a readable text version of both.",
            "Prerecorded lectures need captions (1.2.2) and audio description or a descriptive transcript (1.2.3); Level AA requires audio description (1.2.5).",
            "Describing visuals as you present (integrated description) is often the simplest way to meet the description criteria.",
            "Correct automatic captions before publishing and avoid autoplay.",
          ],
          resources: [
            {
              title: "Captions/Subtitles (W3C WAI)",
              url: "https://www.w3.org/WAI/media/av/captions/",
              note: "What captions must include and how to create them",
            },
            {
              title: "Description of Visual Information (W3C WAI)",
              url: "https://www.w3.org/WAI/media/av/description/",
              note: "Audio description, integrated description and descriptive transcripts",
            },
          ],
        },
        {
          id: "colour-and-contrast",
          title: "Colour and contrast, calculated",
          objectives: [
            "Apply 1.4.1 Use of Color to feedback and charts in course materials",
            "Calculate relative luminance and contrast ratio with the WCAG formula",
            "Evaluate colour pairs against the 4.5:1 and 3:1 thresholds",
          ],
          body: `Colour problems are among the most common accessibility failures, and they are easy to measure. This lesson covers two separate rules: do not rely on colour alone, and make sure text has enough contrast with its background.

## Do not rely on colour alone

**1.4.1 Use of Color** (Level A) says colour must not be the only visual means of conveying information. In a learning platform this shows up in quiz feedback ("correct answers are green"), in charts where series are told apart only by colour, and in required form fields marked only in red. A learner with a colour vision deficiency, or anyone on a monochrome display, loses the information. Add a second cue: a text label such as "Correct" or "Incorrect", an icon with a text alternative, a pattern in a chart, or the word "required".

## Contrast thresholds

**1.4.3 Contrast (Minimum)** (Level AA) requires a contrast ratio of at least **4.5:1** for text, and at least **3:1** for large-scale text, defined as at least 18 point, or 14 point bold (roughly 24 CSS pixels, or about 18.67 CSS pixels bold, that is 14 × 4/3). Logos and text in inactive or purely decorative elements are exempt. **1.4.11 Non-text Contrast** (Level AA) asks for 3:1 for the visual parts of interface components, such as input borders and focus indicators, and for graphical objects needed to understand content, such as chart lines.

The thresholds are exact: Understanding WCAG states that a computed ratio of 4.499:1 does **not** meet 4.5:1. Never round up.

## The formula

WCAG defines **relative luminance** L for an sRGB colour like this:

1. Divide each 8-bit channel (0 to 255) by 255 to get a value c from 0 to 1.
2. Linearise each channel: if c <= 0.04045, then c / 12.92; otherwise ((c + 0.055) / 1.055) raised to the power 2.4. Older versions of the text used 0.03928 as the threshold; the difference has no practical effect on 8-bit colours.
3. Combine: L = 0.2126 R + 0.7152 G + 0.0722 B. Green dominates because human vision is most sensitive to it.

The **contrast ratio** is (L1 + 0.05) / (L2 + 0.05), where L1 is the luminance of the lighter colour and L2 of the darker one. It runs from 1:1 (identical colours) to 21:1 (black on white).

:::example Grey text on white, by hand
Check \`#767676\` text on a white background.

- Each channel is 0x76 = 118, so c = 118 / 255 = 0.4627.
- 0.4627 is above 0.04045, so the linear value is ((0.4627 + 0.055) / 1.055) ^ 2.4 = 0.1812.
- All three channels are equal, so L = 0.1812 (the coefficients add up to 1).
- White has L = 1. Ratio = (1 + 0.05) / (0.1812 + 0.05) = 4.54.

4.54 is at least 4.5, so it passes for body text. One step lighter, \`#777777\`, gives 4.48 and fails. Put the same \`#767676\` on a light grey card (\`#f5f5f5\`) and the ratio falls to about 4.17, which also fails. Contrast always depends on the actual background.
:::

In code, the steps translate directly:

\`\`\`javascript
function channel(value8bit) {
  const c = value8bit / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
// L for #767676: every channel is 118
const L = 0.2126 * channel(118) + 0.7152 * channel(118) + 0.0722 * channel(118);
console.log(((1 + 0.05) / (L + 0.05)).toFixed(2)); // "4.54"
\`\`\`

:::warning Common mistake
Checking contrast on the design mock-up's white background, then placing the text on a tinted card, a hover state or a photo. Test every real foreground and background pair, including focus, hover, disabled-looking but active, and error states.
:::

## Real-world application

Learning platforms let teachers pick theme colours. A small contrast function like the one you write next can warn an author when a chosen pair fails, before any learner sees the page.`,
          keyTerms: [
            {
              term: "Relative luminance",
              definition: "Brightness of a colour on a 0 to 1 scale, computed from linearised sRGB channels with weights 0.2126, 0.7152 and 0.0722.",
            },
            {
              term: "Contrast ratio",
              definition: "(L1 + 0.05) / (L2 + 0.05) with L1 the lighter colour; ranges from 1:1 to 21:1.",
            },
            {
              term: "Large-scale text",
              definition: "Text of at least 18 point, or 14 point bold, which needs a 3:1 ratio instead of 4.5:1 under 1.4.3.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Optional coding extension: Build a contrast checker for course themes",
            prompt: `**Optional coding extension.** This exercise needs basic JavaScript (functions, if/else, arrays and objects). Not writing code? Do this instead: take three colour pairs from a course theme you use (or these three pairs: #767676 on #ffffff, #999999 on #ffffff and #ffffff on #0b5394), measure each ratio with a contrast checker, such as the one in your browser's developer tools, and record in a table: the pair, its ratio, normal or large text, and whether it meets 4.5:1 or 3:1 without rounding.

A course theme editor needs to warn teachers about low-contrast colour pairs. Colours arrive as strings in the form \`"#rrggbb"\` (six hex digits, upper or lower case).

Implement:

1. \`relativeLuminance(hex)\`: the WCAG relative luminance, using the 0.04045 threshold.
2. \`contrastRatio(hexA, hexB)\`: the WCAG contrast ratio. The order of the two arguments must not matter.
3. \`passesAA(foreground, background, isLargeText)\`: \`true\` if the pair meets 1.4.3 Contrast (Minimum): at least 4.5 for normal text or 3 for large text. Do **not** round the ratio.`,
            starter: `function relativeLuminance(hex) {
  // 1. read the red, green and blue channels (0-255)
  // 2. linearise each channel
  // 3. combine with 0.2126, 0.7152 and 0.0722
}

function contrastRatio(hexA, hexB) {
  // (lighter + 0.05) / (darker + 0.05)
}

function passesAA(foreground, background, isLargeText) {
  // 4.5 for normal text, 3 for large text
}`,
            solution: `function channel(value8bit) {
  const c = value8bit / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(hexA, hexB) {
  const a = relativeLuminance(hexA);
  const b = relativeLuminance(hexB);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}

function passesAA(foreground, background, isLargeText) {
  const required = isLargeText ? 3 : 4.5;
  return contrastRatio(foreground, background) >= required;
}`,
            tests: [
              {
                name: "white has luminance 1 and black 0",
                check: "Math.abs(relativeLuminance('#ffffff') - 1) < 1e-9 && Math.abs(relativeLuminance('#000000')) < 1e-9",
              },
              {
                name: "black on white is 21:1",
                check: "Math.abs(contrastRatio('#000000', '#ffffff') - 21) < 1e-9",
              },
              {
                name: "argument order does not matter, and upper-case hex works",
                check: "Math.abs(contrastRatio('#FFFFFF', '#1A5FB4') - 6.2877) < 0.001 && Math.abs(contrastRatio('#1a5fb4', '#ffffff') - 6.2877) < 0.001",
              },
              {
                name: "#767676 on white passes for normal text but #777777 fails (no rounding)",
                check: "passesAA('#767676', '#ffffff', false) === true && passesAA('#777777', '#ffffff', false) === false",
              },
              {
                name: "large text uses the 3:1 threshold",
                check: "passesAA('#949494', '#ffffff', true) === true && passesAA('#959595', '#ffffff', true) === false && passesAA('#949494', '#ffffff', false) === false",
              },
            ],
            hints: [
              "parseInt(\"76\", 16) gives 118. Slice the hex string in pairs after removing the #.",
              "Linearise each channel with c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4.",
              "Use Math.max and Math.min so the lighter colour is always on top of the fraction, and compare with >= without rounding.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A colour pair computes to a contrast ratio of 4.497:1 for body text. Does it meet 1.4.3 Contrast (Minimum)?",
              options: [
                "Yes, because it rounds to 4.5:1",
                "No, it must be at least 4.5:1, and ratios are not rounded",
                "Yes, because body text set at 16px or above counts as large-scale text",
                "It depends on the font family only",
              ],
              answer: 1,
              explain: "The thresholds are exact; Understanding WCAG says values must not be rounded up.",
              feedback: [
                "Rounding is not allowed; 4.497 is below 4.5.",
                "Correct: 4.497 is below the 4.5:1 minimum for normal text, and Understanding WCAG says ratios are not rounded up.",
                "Large-scale text starts at 18 point (about 24px), or 14 point bold; 16px body text needs 4.5:1.",
                "Size and weight decide which threshold applies, but 4.497 fails the 4.5 threshold either way for body text.",
              ],
            },
            {
              type: "multi",
              prompt: "A quiz shows correct answers with a green border and wrong answers with a red border, and nothing else. Which changes fix the 1.4.1 Use of Color problem? Select all that apply.",
              options: [
                "Add the text \"Correct\" or \"Incorrect\" to each answer",
                "Make the green brighter",
                "Add an icon with a text alternative, such as a tick labelled \"Correct\"",
                "Use thicker borders in the same two colours so the difference is easier to see",
              ],
              answers: [0, 2],
              explain: "1.4.1 needs a non-colour cue. Text or an icon with a text alternative provides one; changing the colours or border thickness alone does not.",
              feedback: [
                "Correct. Text is a cue that does not depend on colour.",
                "Still colour only: learners who cannot tell the colours apart get no other cue.",
                "Correct, as long as the icon has a text alternative.",
                "Thicker borders are easier to see, but learners still have to tell red from green.",
              ],
            },
          ],
          takeaways: [
            "Never use colour as the only way to convey information such as correctness or required fields.",
            "Text needs 4.5:1 (3:1 for large text); interface parts and meaningful graphics need 3:1.",
            "Relative luminance linearises each sRGB channel and weights them 0.2126, 0.7152 and 0.0722; the ratio is (L1 + 0.05) / (L2 + 0.05).",
            "Never round the ratio, and test every real foreground and background pair.",
          ],
          resources: [
            {
              title: "Understanding SC 1.4.3 Contrast (Minimum)",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
              note: "Intent, large-text definition and the no-rounding rule",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "This course banner markup has one accessibility bug. Click the faulty line.",
            language: "html",
            code: `<header>
  <a href="/">
    <img src="logo.svg" alt="Riverside Online Academy home">
  </a>
  <img src="banner-wave.svg">
  <h1>Introduction to Chemistry</h1>
</header>`,
            answerLine: 5,
            fix: "  <img src=\"banner-wave.svg\" alt=\"\">",
            explain: "The decorative wave has no alt attribute, so some screen readers announce its file name. Decorative images need alt=\"\".",
          },
          {
            type: "scenario",
            prompt: "Which alternative best serves learners who cannot see the diagram?",
            scenario: "A biology lesson shows a labelled diagram of the stages of mitosis, with five stages in sequence and arrows between them.",
            options: [
              "alt=\"\" since the stages are covered later in the video",
              "alt=\"Mitosis diagram\"",
              "A short alt naming the five stages, with an ordered list describing them below",
              "Alt text containing a full 300-word description of every stage and arrow in the diagram",
            ],
            answer: 2,
            explain: "A complex diagram needs a short alt and a structured description nearby. An ordered list matches the sequence.",
            feedback: [
              "The diagram carries information on this page, so it is not decorative.",
              "This identifies the image but conveys none of its content.",
              "Correct. The list is navigable and keeps the order.",
              "Long alt text cannot be navigated by item and is hard to review or update.",
            ],
          },
          {
            type: "multi",
            prompt: "Which are true for a prerecorded lecture video to meet WCAG 2.2 Level AA? Select all that apply.",
            options: [
              "A transcript alone is enough at Level AA",
              "It needs audio description where important visual information is not in the audio",
              "It needs captions",
              "Integrated description in the narration can mean no separate description is needed",
              "It needs sign language interpretation at Level AA",
            ],
            answers: [1, 2, 3],
            explain: "1.2.2 requires captions and 1.2.5 requires audio description at AA. If the narration already describes the visuals, there is nothing left to describe.",
            feedback: [
              "A descriptive transcript can satisfy 1.2.3 at Level A, but 1.2.5 at AA requires audio description.",
              "Correct. 1.2.5 Audio Description (Prerecorded) is Level AA.",
              "Correct. 1.2.2 Captions (Prerecorded) is Level A.",
              "Correct. Describing visuals as you present covers the description need.",
              "Incorrect. 1.2.6 Sign Language (Prerecorded) is Level AAA, so it is not required for AA.",
            ],
          },
          {
            type: "code",
            prompt: "Complete the track element so the player knows this file contains captions.",
            language: "html",
            code: "<track kind=\"____\" src=\"week2.en.vtt\" srclang=\"en\" label=\"English\">",
            accept: ["captions"],
            explain: "kind=\"captions\" marks the track as captions of dialogue and sounds, rather than subtitles for translation.",
          },
          {
            type: "fill",
            prompt: "In the WCAG contrast formula, the ratio is (L1 + 0.05) / (L2 + 0.05), where L1 is the relative luminance of the ____ colour.",
            accept: ["lighter", "lightest", "brighter"],
            explain: "L1 is the lighter colour, so the ratio is always 1 or more.",
          },
          {
            type: "single",
            prompt: "Heading text is 24 CSS pixels, regular weight, with a contrast ratio of 3.4:1 against its background. Does it meet 1.4.3?",
            options: [
              "Yes, because headings are exempt from the contrast minimum",
              "No, because all text on a learning page needs at least 4.5:1",
              "No, because headings need 7:1",
              "Yes, 24px counts as large-scale text, which needs 3:1",
            ],
            answer: 3,
            explain: "18 point is about 24 CSS pixels, so this is large-scale text, which needs at least 3:1.",
            feedback: [
              "Headings are not exempt; logos and decorative text are.",
              "Large-scale text has the lower 3:1 threshold.",
              "7:1 is the AAA enhanced threshold for normal text, not the AA rule.",
              "Correct: 18 point is about 24 CSS pixels, so this is large-scale text and 3.4:1 clears the 3:1 minimum.",
            ],
          },
        ],
      },
    },
    {
      id: "operable-courses",
      title: "Operable: keyboard, focus, timing and motion",
      summary: "Keyboard access, focus order, visible focus and skip links, alternatives to dragging, adjustable time limits for quizzes, and safe motion.",
      lessons: [
        {
          id: "keyboard-focus-and-skip-links",
          title: "Keyboard access, focus and skip links",
          objectives: [
            "Test a course page for keyboard access, focus order and visible focus",
            "Explain how tabindex values affect focus order",
            "Add a skip link and keyboard alternatives to drag-and-drop activities",
          ],
          body: `If a learner cannot reach or operate something with the keyboard, then switch users, many screen reader users, voice control users and anyone with a broken wrist cannot use it either. Keyboard access is the foundation of the Operable principle.

## The keyboard criteria

| Criterion | Level | In a course page |
|---|---|---|
| 2.1.1 Keyboard | A | Every function, including quiz answers and activities, works from the keyboard |
| 2.1.2 No Keyboard Trap | A | Focus can always move away, for example out of an embedded video player |
| 2.4.1 Bypass Blocks | A | A way to skip repeated navigation, such as a skip link |
| 2.4.3 Focus Order | A | Focus moves in an order that preserves meaning |
| 2.4.7 Focus Visible | AA | You can always see where focus is |
| 2.4.11 Focus Not Obscured (Minimum) | AA | Sticky headers or cookie banners do not completely hide the focused item |
| 2.5.7 Dragging Movements | AA | Dragging has a single-pointer alternative, such as buttons |
| 2.5.8 Target Size (Minimum) | AA | Pointer targets are at least 24 by 24 CSS pixels, or meet an exception such as enough spacing |

The keys learners expect are simple: **Tab** and **Shift+Tab** move between controls, **Enter** follows links and activates buttons, **Space** activates buttons and toggles checkboxes, **arrow keys** move within radio groups, menus and sliders, and **Escape** closes dialogs.

## tabindex: three values, one rule

- \`tabindex="0"\` puts an element that is not normally focusable into the natural tab order. You rarely need it if you use native controls.
- \`tabindex="-1"\` makes an element focusable by script but not by Tab, which is useful for moving focus to an error summary or a dialog heading.
- A **positive** value, such as \`tabindex="3"\`, forces an element ahead of everything else. It breaks the order the moment the page changes, so avoid it.

The real rule: put elements in the DOM in a logical order and use native controls. Then the focus order follows the reading order for free.

## Visible focus

Some design systems hide focus outlines because they look untidy on mouse click. That removes the only way a keyboard user knows where they are. Use \`:focus-visible\`, which browsers apply when focus should be shown, typically for keyboard users:

\`\`\`css
/* Never do this */
a:focus, button:focus { outline: none; }

/* Do this instead */
:focus-visible {
  outline: 3px solid #1a5fb4;
  outline-offset: 2px;
}
\`\`\`

The outline colour \`#1a5fb4\` has a contrast ratio of about 6.3:1 against white, well above the 3:1 that 1.4.11 asks of focus indicators.

## Skip links

Every page in a learning platform repeats the same header, course menu and breadcrumb. A skip link lets keyboard users jump past them:

\`\`\`html
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header>...site header and course menu...</header>
  <main id="main-content">
    <h1>Week 4: Ecosystems</h1>
  </main>
</body>
\`\`\`

Make the link the first focusable element, so one press of Tab reaches it. It can be visually hidden until it receives focus, but it must appear when focused. 2.4.1 Bypass Blocks can also be met with headings or landmarks, but a skip link is what helps sighted keyboard users.

:::example Making a drag-and-drop activity operable
A sequencing activity asks learners to drag four steps of the water cycle into order. With only dragging, it fails 2.1.1 for keyboard users and 2.5.7 for pointer users who cannot drag. A robust alternative keeps the list as an ordered list and adds a "Move up" and a "Move down" button to each item:

\`\`\`html
<ol id="cycle-steps">
  <li>Condensation
    <button type="button">Move up</button>
    <button type="button">Move down</button>
  </li>
  <li>Evaporation
    <button type="button">Move up</button>
    <button type="button">Move down</button>
  </li>
</ol>
\`\`\`

Buttons work with Tab and Enter, with a single tap or click, with switch access and with voice commands such as "click Move up". Announce the new position in a status message, which you meet in the forms lesson.

A short script makes the buttons work. One click listener on the list handles every button: \`insertBefore\` moves the item, \`button.focus()\` keeps focus on the button that was pressed, and a \`role="status"\` paragraph that exists when the page loads announces the new position.

\`\`\`html
<p id="cycle-status" role="status"></p>
<script>
  const list = document.getElementById("cycle-steps");
  const status = document.getElementById("cycle-status");
  list.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const item = button.closest("li");
    const up = button.textContent === "Move up";
    let moved = false;
    if (up && item.previousElementSibling) {
      list.insertBefore(item, item.previousElementSibling);
      moved = true;
    } else if (!up && item.nextElementSibling) {
      list.insertBefore(item.nextElementSibling, item);
      moved = true;
    }
    button.focus();
    const items = Array.from(list.children);
    const name = item.firstChild.textContent.trim();
    status.textContent = moved
      ? name + " moved to position " + (items.indexOf(item) + 1) + " of " + items.length
      : name + (up ? " is already first" : " is already last");
  });
</script>
\`\`\`

If you do not write JavaScript, you can still design the activity: build the markup and describe this behaviour in words. The capstone accepts either.
:::

:::warning Common mistake
Testing only that you can Tab to everything. Also check that you can **see** focus at every stop, that the order makes sense, that nothing is hidden under a sticky header, and that you can leave every embedded tool, such as a video player or a maths editor.
:::

## Real-world application

Before publishing a course page, put your mouse away and complete the page's main task with the keyboard alone: open the lesson, play the video, answer the quiz and submit. It takes five minutes and finds the most severe barriers.`,
          keyTerms: [
            {
              term: "Focus order",
              definition: "The sequence in which elements receive keyboard focus, which should follow a meaningful reading order.",
            },
            {
              term: "Skip link",
              definition: "A link at the start of the page that moves focus past repeated content to the main content.",
            },
            {
              term: ":focus-visible",
              definition: "A CSS pseudo-class that matches a focused element when the browser decides focus should be visibly indicated.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Repair a lesson page for keyboard users",
            prompt: `This lesson page is hard to use with a keyboard. Fix it so that:

- the **first** element in \`<body>\` is a skip link to \`#main-content\` whose text contains "Skip"
- the \`<main>\` element has \`id="main-content"\`
- the clickable \`<div>\` is replaced by a real \`<button>\` with the text "Start quiz", and no \`div\` or \`span\` has an \`onclick\` attribute
- no element has a positive \`tabindex\`
- the CSS no longer removes the outline (no \`outline: none\`, \`outline: 0\` or \`outline: 0px\`), and instead styles \`:focus-visible\`
- each step in the ordering activity (\`#cycle-steps\`) has a "Move up" and a "Move down" button as a keyboard and single-pointer alternative to dragging`,
            starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Week 4: Water cycle</title>
  <style>
    a:focus, button:focus { outline: none; }
  </style>
</head>
<body>
  <header>
    <nav><a href="/courses">My courses</a> <a href="/grades" tabindex="1">Grades</a></nav>
  </header>
  <main>
    <h1>Week 4: The water cycle</h1>
    <p>Drag the steps into the right order.</p>
    <ol id="cycle-steps" draggable="true">
      <li>Condensation</li>
      <li>Evaporation</li>
      <li>Precipitation</li>
    </ol>
    <div class="btn" onclick="startQuiz()">Start quiz</div>
  </main>
</body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Week 4: Water cycle</title>
  <style>
    :focus-visible { outline: 3px solid #1a5fb4; outline-offset: 2px; }
  </style>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header>
    <nav><a href="/courses">My courses</a> <a href="/grades">Grades</a></nav>
  </header>
  <main id="main-content">
    <h1>Week 4: The water cycle</h1>
    <p>Put the steps in the right order using the Move up and Move down buttons.</p>
    <ol id="cycle-steps">
      <li>Condensation <button type="button">Move up</button> <button type="button">Move down</button></li>
      <li>Evaporation <button type="button">Move up</button> <button type="button">Move down</button></li>
      <li>Precipitation <button type="button">Move up</button> <button type="button">Move down</button></li>
    </ol>
    <button type="button">Start quiz</button>
  </main>
</body>
</html>`,
            checks: [
              {
                description: "The first element in <body> is a skip link to #main-content",
                selector: "body > a[href=\"#main-content\"]:first-child",
                text: "skip",
              },
              {
                description: "<main> has id=\"main-content\"",
                selector: "main#main-content",
              },
              {
                description: "There is a real <button> to start the quiz",
                selector: "button",
                text: "start quiz",
              },
              {
                description: "No div or span uses onclick",
                selector: "div[onclick], span[onclick]",
                min: 0,
                max: 0,
              },
              {
                description: "No positive tabindex",
                selector: "[tabindex]:not([tabindex=\"0\"]):not([tabindex=\"-1\"])",
                min: 0,
                max: 0,
              },
              {
                description: "The CSS no longer removes the outline",
                selector: "style",
                text: "outline: none",
                min: 0,
                max: 0,
              },
              {
                description: "No outline:none written without a space",
                selector: "style",
                text: "outline:none",
                min: 0,
                max: 0,
              },
              {
                description: "No outline: 0; declaration",
                selector: "style",
                text: "outline: 0;",
                min: 0,
                max: 0,
              },
              {
                description: "No outline:0; declaration",
                selector: "style",
                text: "outline:0;",
                min: 0,
                max: 0,
              },
              {
                description: "No outline: 0 followed by a space, such as outline: 0 !important",
                selector: "style",
                text: "outline: 0 ",
                min: 0,
                max: 0,
              },
              {
                description: "No outline:0 followed by a space",
                selector: "style",
                text: "outline:0 ",
                min: 0,
                max: 0,
              },
              {
                description: "No outline: 0 at the end of a line",
                selector: "style",
                text: "outline: 0\n",
                min: 0,
                max: 0,
              },
              {
                description: "No outline:0 at the end of a line",
                selector: "style",
                text: "outline:0\n",
                min: 0,
                max: 0,
              },
              {
                description: "No outline: 0 straight before a closing brace",
                selector: "style",
                text: "outline: 0}",
                min: 0,
                max: 0,
              },
              {
                description: "No outline:0 as the last declaration",
                selector: "style",
                text: "outline:0}",
                min: 0,
                max: 0,
              },
              {
                description: "No outline: 0px",
                selector: "style",
                text: "outline: 0px",
                min: 0,
                max: 0,
              },
              {
                description: "No outline:0px written without a space",
                selector: "style",
                text: "outline:0px",
                min: 0,
                max: 0,
              },
              {
                description: "The CSS styles :focus-visible",
                selector: "style",
                text: ":focus-visible",
              },
              {
                description: "Each of the three steps has Move up and Move down buttons",
                selector: "#cycle-steps li button",
                text: "move",
                min: 6,
              },
            ],
            hints: [
              "Put <a href=\"#main-content\">Skip to main content</a> straight after <body>, before the header.",
              "Delete tabindex=\"1\" entirely; the natural order is already correct.",
              "Replace the outline: none rule with a :focus-visible rule that draws a clear outline.",
              "Inside each <li>, add <button type=\"button\">Move up</button> and <button type=\"button\">Move down</button>.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A developer adds tabindex=\"1\" to the \"Submit\" button so keyboard users reach it quickly. What is the problem?",
              options: [
                "Positive tabindex puts it ahead of everything else, breaking the focus order",
                "Nothing, it is a recommended shortcut",
                "Screen readers will stop announcing the button's label and role",
                "The button can no longer be clicked with a mouse",
              ],
              answer: 0,
              explain: "Positive tabindex values jump the element to the front of the tab order, which breaks 2.4.3 Focus Order expectations.",
              feedback: [
                "Correct: a positive tabindex jumps the button to the front of the tab order, so focus no longer follows the page.",
                "Positive tabindex values are discouraged.",
                "The button is still announced; the problem is the order.",
                "Mouse use is unaffected.",
              ],
            },
            {
              type: "multi",
              prompt: "Which of these would stop a page conforming at WCAG 2.2 Level AA? Select all that apply.",
              options: [
                "A matching activity works only by dragging, with no button or click-to-place alternative",
                "A sticky footer completely covers the focused \"Next\" link",
                "Focus moves into an embedded maths editor and Tab cannot leave it",
                "Focus outlines use a 3px solid outline with strong contrast",
                "Answer buttons are 24 by 24 CSS pixels with no extra spacing",
              ],
              answers: [0, 1, 2],
              explain: "These fail 2.4.11 Focus Not Obscured (Minimum), 2.1.2 No Keyboard Trap and 2.5.7 Dragging Movements (and 2.1.1 Keyboard). A strong outline is good practice.",
              feedback: [
                "Correct: 2.5.7 Dragging Movements, and 2.1.1 Keyboard if there is no keyboard way either.",
                "Correct: 2.4.11 Focus Not Obscured (Minimum).",
                "Correct: 2.1.2 No Keyboard Trap.",
                "Incorrect. This is how visible focus should look.",
                "Incorrect. 2.5.8 Target Size (Minimum) asks for at least 24 by 24 CSS pixels, so this size meets it.",
              ],
            },
          ],
          takeaways: [
            "Everything must work from the keyboard, focus must be visible and never trapped, and order must make sense.",
            "Use native controls and DOM order instead of positive tabindex.",
            "Add a skip link as the first focusable element on pages with repeated navigation.",
            "Give drag-and-drop activities a single-pointer and keyboard alternative such as Move up and Move down buttons.",
          ],
          resources: [
            {
              title: "Understanding SC 2.5.8 Target Size (Minimum)",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html",
              note: "The 24 by 24 CSS pixel rule and its exceptions",
            },
          ],
        },
        {
          id: "timing-motion-and-flashing",
          title: "Timed quizzes, motion and flashing",
          objectives: [
            "Apply 2.2.1 Timing Adjustable to quizzes and session time-outs",
            "Implement per-learner time accommodations that never shorten a time limit",
            "Identify motion and flashing risks and the controls that reduce them",
          ],
          body: `Time limits are everywhere in digital learning: timed quizzes, exam windows, session time-outs on assignment pages and auto-advancing slides. Many learners need more time, including screen reader users, learners with dyslexia, learners with motor impairments who type slowly and learners working in a second language. Motion and flashing create another set of risks, from distraction to seizures.

## 2.2.1 Timing Adjustable

**2.2.1 Timing Adjustable** (Level A) says that for each time limit set by the content, at least one of these is true:

- **Turn off:** the learner can turn the limit off before meeting it.
- **Adjust:** the learner can adjust it, before meeting it, over a range of at least ten times the default.
- **Extend:** the learner is warned before time runs out, given at least 20 seconds to extend it with a simple action, and can extend it at least ten times.

There are exceptions: real-time events such as a live auction, limits longer than 20 hours, and limits that are **essential**, meaning that extending them would invalidate the activity.

## Are quiz time limits essential?

Sometimes. A short "how fast can you recall your times tables" drill measures speed, so the limit may be essential. Most course quizzes measure knowledge, not speed, and the limit exists for convenience or to discourage looking things up. Ask: "If this learner had more time, would the result stop meaning what we want it to mean?" If not, the limit is not essential, and you should make it adjustable.

Even where a limit is defended as essential, learners entitled to extra time as an accommodation must still get it. A good platform design treats time as a **per-learner setting**, applied automatically to every timed activity, rather than something a teacher must remember to change quiz by quiz.

:::example Designing quiz timing in a platform
A platform stores each learner's agreed accommodation once, for example learner-0420 (synthetic) has a time multiplier of 1.5 and learner-0533 (synthetic) has untimed assessments. For a 30-minute quiz:

| Learner | Setting | Effective limit |
|---|---|---|
| learner-0107 | none | 30 minutes |
| learner-0420 | multiplier 1.5 | 45 minutes |
| learner-0533 | untimed | no limit |

The rule "an accommodation can never shorten a limit" protects against data entry mistakes, such as a multiplier of 0.5 typed instead of 1.5.
:::

Session time-outs on assignment pages need the same care. Warn the learner before the session expires, let them extend it with one action, and save their draft so nothing is lost if it does expire.

:::warning Common mistake
Answering timing concerns with heavier monitoring, such as webcam proctoring turned on by default or keystroke logging. These add new barriers for disabled learners, raise serious privacy concerns and do not solve the timing problem. Prefer proportionate assessment design: open-book questions, question pools, longer windows and clear integrity statements.
:::

## Motion, auto-updating content and flashing

- **2.2.2 Pause, Stop, Hide** (Level A): moving, blinking or scrolling content that starts automatically, lasts more than five seconds and is shown alongside other content needs a way to pause, stop or hide it. Course announcement carousels are a common failure.
- **2.3.1 Three Flashes or Below Threshold** (Level A): nothing may flash more than three times in any one second, unless the flash is below the general and red flash thresholds. Check animations and videos of experiments with strobe-like effects.
- **2.3.3 Animation from Interactions** (Level AAA): motion triggered by interaction, such as parallax scrolling, can be disabled unless it is essential.

The \`prefers-reduced-motion\` media query lets you respect a learner's operating-system setting:

\`\`\`css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
\`\`\`

The iteration count matters. Without it, an infinite animation keeps looping every 0.01 milliseconds and can flicker.

## Real-world application

When you set up a timed activity, write down why it is timed. If the reason is not essential to what you are assessing, make it adjustable, or remove the limit. Check that accommodations from learner profiles flow into every timed activity automatically.`,
          keyTerms: [
            {
              term: "Essential (time limit)",
              definition: "A time limit that cannot be extended without invalidating the activity, such as a test that measures speed.",
            },
            {
              term: "Time accommodation",
              definition: "A per-learner adjustment, such as a 1.5 multiplier or untimed assessments, applied to every timed activity.",
            },
            {
              term: "prefers-reduced-motion",
              definition: "A CSS media feature that reports whether the user has asked the system to minimise non-essential motion.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Optional coding extension: Timing rules for a quiz engine",
            prompt: `**Optional coding extension.** This exercise needs basic JavaScript (functions, if/else, arrays and objects). Not writing code? Do this instead: write the two rules below as decision tables. In the first, give the limit for a 20-minute quiz for a learner with no accommodation, an untimed learner, a 1.5 multiplier and a 0.8 multiplier. In the second, decide whether each of three policies meets 2.2.1: no controls at all; the learner can turn the limit off; a warning with 60 seconds to respond and three extensions.

Implement two functions for a quiz engine. All learners are synthetic.

1. \`effectiveLimitMinutes(baseMinutes, accommodation)\` returns the time limit for one learner.
   - \`accommodation\` is \`null\` (no accommodation), \`{ untimed: true }\` or \`{ multiplier: number }\`.
   - Return \`null\` for untimed learners (meaning no limit).
   - Multiply by the multiplier, but an accommodation must **never shorten** the limit: treat any multiplier below 1 as 1.

2. \`meetsTimingAdjustable(policy)\` returns \`true\` if a time-limit policy satisfies 2.2.1 Timing Adjustable. A policy has:
   \`{ essential, canTurnOff, maxAdjustFactor, warns, secondsToRespond, maxExtensions }\`.
   It passes if the limit is essential, **or** the learner can turn it off, **or** it can be adjusted to at least 10 times the default, **or** the learner is warned, gets at least 20 seconds to respond, and can extend at least 10 times.`,
            starter: `function effectiveLimitMinutes(baseMinutes, accommodation) {
  return baseMinutes;
}

function meetsTimingAdjustable(policy) {
  return policy.canTurnOff;
}`,
            solution: `function effectiveLimitMinutes(baseMinutes, accommodation) {
  if (!accommodation) return baseMinutes;
  if (accommodation.untimed) return null;
  const factor = Math.max(1, accommodation.multiplier || 1);
  return baseMinutes * factor;
}

function meetsTimingAdjustable(policy) {
  if (policy.essential) return true;
  if (policy.canTurnOff) return true;
  if (policy.maxAdjustFactor >= 10) return true;
  return Boolean(policy.warns && policy.secondsToRespond >= 20 && policy.maxExtensions >= 10);
}`,
            tests: [
              {
                name: "no accommodation keeps the base limit",
                check: "effectiveLimitMinutes(30, null) === 30",
              },
              {
                name: "untimed learners get no limit, multipliers extend",
                check: "effectiveLimitMinutes(30, { untimed: true }) === null && effectiveLimitMinutes(30, { multiplier: 1.5 }) === 45",
              },
              {
                name: "a multiplier below 1 never shortens the limit",
                check: "effectiveLimitMinutes(30, { multiplier: 0.5 }) === 30",
              },
              {
                name: "the extend option needs a warning, 20 seconds and 10 extensions",
                check: "meetsTimingAdjustable({ essential: false, canTurnOff: false, maxAdjustFactor: 1, warns: true, secondsToRespond: 20, maxExtensions: 10 }) === true && meetsTimingAdjustable({ essential: false, canTurnOff: false, maxAdjustFactor: 1, warns: true, secondsToRespond: 15, maxExtensions: 10 }) === false",
              },
              {
                name: "adjustable to 10x passes; 2x with no other option fails",
                check: "meetsTimingAdjustable({ essential: false, canTurnOff: false, maxAdjustFactor: 10, warns: false, secondsToRespond: 0, maxExtensions: 0 }) === true && meetsTimingAdjustable({ essential: false, canTurnOff: false, maxAdjustFactor: 2, warns: true, secondsToRespond: 30, maxExtensions: 3 }) === false",
              },
            ],
            hints: [
              "Handle null first, then untimed, then the multiplier with Math.max(1, multiplier).",
              "Each 2.2.1 option is an independent way to pass, so check them one after another and return true as soon as one holds.",
              "The extend option needs all three parts at once: warns, secondsToRespond >= 20 and maxExtensions >= 10.",
            ],
          },
          check: [
            {
              type: "scenario",
              prompt: "Which change best meets 2.2.1 and the learners' needs?",
              scenario: "A history course has a 15-minute timed quiz on the causes of a war. It tests understanding, not speed. Two synthetic learners have agreed extra-time accommodations, which the teacher keeps forgetting to apply.",
              options: [
                "Give everyone a fixed 25 minutes so nobody needs a separate setting",
                "Apply stored accommodations automatically and allow extension or turning off",
                "Keep the limit, and send the teacher an automatic reminder to adjust it before each quiz",
                "Warn everyone one minute before the end, then submit automatically",
              ],
              answer: 1,
              explain: "The limit is not essential, so it should be adjustable, and stored accommodations should apply automatically.",
              feedback: [
                "A longer fixed limit still cannot be adjusted, and it may be too short for some learners.",
                "Correct: speed is not being assessed, so the limit should be adjustable, and stored accommodations should not depend on memory.",
                "A reminder still relies on someone acting each time, and other learners still cannot adjust the limit.",
                "A warning with no way to extend the limit does not meet 2.2.1.",
              ],
            },
            {
              type: "single",
              prompt: "A course homepage has an announcements carousel that auto-advances every four seconds and runs continuously. Which criterion does it most directly fail if there is no pause control?",
              options: [
                "2.3.1 Three Flashes or Below Threshold",
                "1.4.3 Contrast (Minimum)",
                "2.2.2 Pause, Stop, Hide",
                "3.3.7 Redundant Entry",
              ],
              answer: 2,
              explain: "Automatically moving content that lasts more than five seconds alongside other content needs a pause, stop or hide mechanism.",
              feedback: [
                "Advancing slides are movement, not flashing more than three times a second.",
                "Contrast concerns colour, not movement.",
                "Correct: moving content that lasts over five seconds alongside other content needs a way to pause, stop or hide it.",
                "Redundant Entry concerns re-entering information.",
              ],
            },
          ],
          takeaways: [
            "Every content time limit needs a way to turn it off, adjust it ten-fold or extend it with warning, unless it is essential.",
            "Most quiz time limits are not essential; ask whether more time would invalidate what you measure.",
            "Store time accommodations per learner and apply them automatically; they must never shorten a limit.",
            "Give moving content a pause control, never flash more than three times a second, and respect prefers-reduced-motion.",
          ],
          resources: [
            {
              title: "Understanding SC 2.2.1 Timing Adjustable",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html",
              note: "The turn off, adjust and extend options and their exceptions",
            },
            {
              title: "MDN: prefers-reduced-motion",
              url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion",
              note: "Media feature for respecting reduced-motion settings",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "order",
            prompt: "Put the steps of a five-minute keyboard smoke test of a quiz page in a sensible order.",
            items: [
              "Put the mouse away and load the page",
              "Press Tab once and check that a skip link appears and works",
              "Tab through the whole page once without activating anything, checking that focus is visible and the order makes sense",
              "On a second pass, answer every question and operate every control with the keyboard",
              "Submit the quiz and check that focus moves to the result or error message",
            ],
            explain: "Start without a mouse, check the bypass mechanism first, then focus visibility and order, then operation of every control, and finally the end of the process.",
          },
          {
            type: "debug",
            prompt: "One line of this CSS creates a WCAG 2.4.7 Focus Visible failure. Click it.",
            language: "html",
            code: `<style>
  body { font-family: system-ui, sans-serif; }
  .skip-link { position: absolute; left: -999px; }
  .skip-link:focus { left: 1rem; }
  button:focus { outline: none; }
</style>`,
            answerLine: 5,
            fix: "  button:focus-visible { outline: 3px solid #1a5fb4; outline-offset: 2px; }",
            explain: "Removing the outline from focused buttons, with no replacement, leaves keyboard users unable to see focus. The skip link rules are a correct visually hidden until focused pattern.",
          },
          {
            type: "single",
            prompt: "Which tabindex value makes an element focusable by script but not by the Tab key?",
            options: ["tabindex=\"auto\"", "tabindex=\"1\"", "tabindex=\"0\"", "tabindex=\"-1\""],
            answer: 3,
            explain: "tabindex=\"-1\" removes the element from the tab sequence but allows element.focus(), which is useful for error summaries and dialog headings.",
            feedback: [
              "This is not a valid tabindex value.",
              "Positive values force the element to the front of the tab order.",
              "This adds the element to the natural tab order.",
              "Correct: -1 removes it from the tab sequence but still allows element.focus() from script.",
            ],
          },
          {
            type: "fill",
            prompt: "Under 2.5.8 Target Size (Minimum), a pointer target should be at least 24 by 24 CSS ____, unless an exception such as spacing applies.",
            accept: ["pixels", "px"],
            explain: "2.5.8 Target Size (Minimum), Level AA, uses 24 by 24 CSS pixels, with exceptions for spacing, equivalent controls, inline targets, user agent controls and essential presentation.",
          },
          {
            type: "scenario",
            prompt: "Does this timing policy meet 2.2.1 Timing Adjustable?",
            scenario: "A practice quiz has a 20-minute limit. Two minutes before the end, a dialog warns the learner and offers \"Add 10 minutes\". The learner has 60 seconds to respond and can extend up to three times. The limit cannot be turned off or adjusted in advance, and speed is not being tested.",
            options: [
              "No, because the extend option must allow at least ten extensions",
              "No, because the warning must come 20 minutes before the end",
              "Yes, because there is a warning and 60 seconds to respond",
              "Yes, because practice quizzes are exempt",
            ],
            answer: 0,
            explain: "The extend option needs a warning, at least 20 seconds to respond and at least ten extensions. Three extensions are not enough, and no other option applies.",
            feedback: [
              "Correct: the extend option needs a warning, at least 20 seconds to respond and at least ten extensions; three is not enough.",
              "The 20 seconds is the minimum time to respond to the warning, not how early it appears.",
              "The warning and response time are fine, but the number of extensions is not.",
              "There is no exemption for practice quizzes.",
            ],
          },
          {
            type: "multi",
            prompt: "Which design choices help meet the WCAG 2.2 motion and flashing criteria? Select all that apply.",
            options: [
              "Respecting the prefers-reduced-motion media query",
              "Adding a pause button to an auto-advancing carousel",
              "Making animations loop continuously so learners can see them again",
              "Ensuring nothing flashes more than three times in any one second",
              "Showing a warning before a video that contains flashing",
            ],
            answers: [0, 1, 3],
            explain: "Reduced-motion support, pause controls and the three-flash limit all help meet the motion and flashing criteria. A warning does not make flashing content conform to 2.3.1, and endless looping without a control can fail 2.2.2.",
            feedback: [
              "Correct: honouring the user's reduced-motion setting cuts non-essential animation.",
              "Correct; this addresses 2.2.2 Pause, Stop, Hide.",
              "Continuous motion without a pause control can fail 2.2.2.",
              "Correct: this keeps flashing within the 2.3.1 Three Flashes threshold.",
              "Incorrect. A warning does not make the content safe; 2.3.1 needs the flashing itself to stay under the threshold.",
            ],
          },
        ],
      },
    },
    {
      id: "understandable-and-robust",
      title: "Understandable and robust: language, forms and semantics",
      summary: "Plain-language instructions and consistent navigation, accessible quiz and assignment forms with clear errors, and semantic HTML with careful ARIA.",
      lessons: [
        {
          id: "plain-language-and-consistency",
          title: "Plain language and consistent navigation",
          objectives: [
            "Rewrite assignment instructions in plain language",
            "Apply the language, page title, link purpose and consistency criteria to course pages",
            "Mark up the language of a page and of a passage in another language",
          ],
          body: `Learners spend a surprising amount of effort working out what a course wants from them: where to find this week's task, what format to submit, which link opens the rubric. For learners with cognitive or learning disabilities, learners with anxiety and learners studying in a second language, that effort can be the barrier. The Understandable principle asks you to make content readable and predictable.

## Plain-language instructions

Plain language means the intended reader can find, understand and act on the text the first time. For instructions:

- **Front-load the action.** Start with what the learner must do.
- **One step per sentence,** and use a numbered list for sequences.
- **Be specific** about format, length, deadline and time zone.
- **Define or avoid jargon,** and expand abbreviations on first use.
- **Use the same word for the same thing.** If it is "assignment" in the menu, do not call it "deliverable" in the instructions.

:::example Rewriting an assignment brief
Before:

> Deliverables pertaining to the week 2 practical should be uploaded via the VLE submission portal in the standard format by the deadline, with reference to the marking criteria as per the module handbook.

After:

> Submit your week 2 lab report by 14 March, 17:00 (UK time).
>
> 1. Write 800 to 1,000 words using the lab report template.
> 2. Save it as a PDF or Word document.
> 3. Upload it on the "Week 2 assignment" page.
>
> Check your work against the week 2 marking rubric (link: "Week 2 marking rubric") before you submit.

The second version gives the action, the deadline with its time zone, numbered steps and a rubric link named for where it goes. It is longer, but far clearer.
:::

## The criteria behind it

| Criterion | Level | In a course |
|---|---|---|
| 3.1.1 Language of Page | A | \`<html lang="en">\` so screen readers use the right pronunciation |
| 3.1.2 Language of Parts | AA | \`lang="fr"\` on a French quotation in an English page |
| 2.4.2 Page Titled | A | Titles such as "Week 2 assignment: Lab report, Chemistry 101", not "Untitled" |
| 2.4.4 Link Purpose (In Context) | A | "Week 2 marking rubric", not "click here" |
| 2.4.6 Headings and Labels | AA | Headings and labels that describe their topic or purpose |
| 3.2.3 Consistent Navigation | AA | The course menu appears in the same relative order on every page |
| 3.2.4 Consistent Identification | AA | The same function has the same name everywhere ("Submit", not "Send" on one page) |
| 3.2.6 Consistent Help | A | Help links, such as "Contact your tutor", stay in the same relative place |

Screen reader users often list all links on a page to navigate. A list of "click here, click here, read more" tells them nothing, which is why link text should make sense on its own. At Level A, 2.4.4 lets the surrounding sentence or table cell supply the purpose. Requiring the link text alone to do so is 2.4.9 Link Purpose (Link Only), Level AAA. It is still the better habit.

Language markup changes how speech synthesis pronounces words. Without \`lang="fr"\`, an English voice reads a French quotation with English pronunciation, which can make it unintelligible:

\`\`\`html
<html lang="en">
  ...
  <blockquote lang="fr">
    <p>Rien ne se perd, rien ne se crée, tout se transforme.</p>
  </blockquote>
\`\`\`

:::warning Common mistake
Simplifying the ideas instead of the language. Plain language does not mean removing technical terms a learner must master. Keep "photosynthesis" and "chlorophyll", define them on first use, and simplify the sentences around them.
:::

## Real-world application

Create a course template that fixes the navigation order, the position of the help link and the names of common actions, so consistency does not depend on each author remembering. Then review instructions with one question: could a learner who reads only the first sentence of each paragraph still do the task?`,
          keyTerms: [
            {
              term: "Plain language",
              definition: "Writing that the intended reader can find, understand and act on the first time they read it.",
            },
            {
              term: "Language of parts",
              definition: "Marking passages in another language with a lang attribute so assistive technology pronounces them correctly.",
            },
            {
              term: "Consistent help",
              definition: "Keeping help mechanisms, such as a contact link, in the same relative order across pages (3.2.6).",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Make an assignment page understandable",
            prompt: `Repair this assignment page so that:

- the \`<html>\` element declares English with \`lang="en"\`
- the \`<title>\` describes the page and contains the word "assignment"
- the French quotation is marked with \`lang="fr"\`
- the steps are an ordered list (\`<ol>\`) with **at least three** \`<li>\` items
- the link to \`rubric-week2.html\` has descriptive text containing "rubric", and no link says "click here"`,
            starter: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Untitled</title>
</head>
<body>
  <main>
    <h1>Week 2</h1>
    <p>Deliverables pertaining to the practical should be uploaded via the portal by the deadline. Write 800 to 1,000 words, save as PDF, then upload on the Week 2 assignment page.</p>
    <blockquote><p>Rien ne se perd, rien ne se crée, tout se transforme.</p></blockquote>
    <p>For marking criteria <a href="rubric-week2.html">click here</a>.</p>
  </main>
</body>
</html>`,
            solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Week 2 assignment: Lab report | Chemistry 101</title>
</head>
<body>
  <main>
    <h1>Week 2 assignment: Lab report</h1>
    <p>Submit your lab report by 14 March, 17:00 (UK time).</p>
    <ol>
      <li>Write 800 to 1,000 words using the lab report template.</li>
      <li>Save it as a PDF.</li>
      <li>Upload it on the Week 2 assignment page.</li>
    </ol>
    <blockquote lang="fr"><p>Rien ne se perd, rien ne se crée, tout se transforme.</p></blockquote>
    <p>Check your report against the <a href="rubric-week2.html">week 2 marking rubric</a> before you submit.</p>
  </main>
</body>
</html>`,
            checks: [
              {
                description: "<html lang=\"en\">",
                selector: "html[lang=\"en\"]",
              },
              {
                description: "The title describes the assignment",
                selector: "title",
                text: "assignment",
              },
              {
                description: "The French quotation has lang=\"fr\"",
                selector: "[lang=\"fr\"]",
                text: "rien ne se perd",
              },
              {
                description: "Steps are an ordered list of at least three items",
                selector: "ol > li",
                min: 3,
              },
              {
                description: "The rubric link has descriptive text",
                selector: "a[href=\"rubric-week2.html\"]",
                text: "rubric",
              },
              {
                description: "No link says \"click here\"",
                selector: "a",
                text: "click here",
                min: 0,
                max: 0,
              },
            ],
            hints: [
              "Add lang=\"en\" to the opening <html> tag and lang=\"fr\" to the <blockquote>.",
              "Turn the run-on paragraph into an <ol> with one <li> per step.",
              "Move the link onto the words that describe the destination, such as \"week 2 marking rubric\".",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A course uses \"Submit\" on its quiz pages, \"Send\" on assignment pages and \"Hand in\" on forum tasks for the same action. Which criterion is most at risk?",
              options: [
                "1.4.3 Contrast (Minimum)",
                "3.2.4 Consistent Identification",
                "2.4.1 Bypass Blocks",
                "1.2.2 Captions (Prerecorded)",
              ],
              answer: 1,
              explain: "Components with the same function should be identified consistently across pages.",
              feedback: [
                "Contrast concerns colour.",
                "Correct: components with the same function across pages should be identified consistently.",
                "Bypass Blocks concerns skipping repeated content.",
                "Captions concern media.",
              ],
            },
          ],
          takeaways: [
            "Front-load actions, use numbered steps and be specific about format, deadline and time zone.",
            "Declare the page language and mark passages in other languages.",
            "Write link text and titles that make sense on their own.",
            "Keep navigation, help and names of actions consistent, ideally through a shared template.",
          ],
        },
        {
          id: "accessible-quiz-forms",
          title: "Accessible quiz and assignment forms",
          objectives: [
            "Label every form control and group radio buttons with fieldset and legend",
            "Identify errors in text and suggest corrections linked to the field",
            "Announce status messages such as \"Answer saved\" without moving focus",
          ],
          body: `Quizzes and assignment submissions are where accessibility failures cost learners marks. A learner who cannot tell which option a radio button belongs to, or who submits and sees only a red border, may lose work or give the wrong answer through no fault of their knowledge. For quiz authoring in depth, see [Interactive Quiz Authoring](#/course/interactive-quiz-authoring); this lesson focuses on the accessibility of the form itself.

## Labels and groups

**3.3.2 Labels or Instructions** (Level A) and **1.3.1 Info and Relationships** (Level A) together mean that every control needs a label, and relationships that are visual must also be in the markup.

- Connect each \`<label>\` to its control with \`for\` and \`id\`. Clicking the label then focuses or checks the control, which also gives a bigger target.
- Group radio buttons and related checkboxes in a \`<fieldset>\` with a \`<legend>\`. The legend is the question; screen readers announce it with each option.
- Do not use the \`placeholder\` attribute as the only label. It disappears when the learner types and often has low contrast.

## Errors that help

When something goes wrong:

- **3.3.1 Error Identification** (Level A): identify the field in error and describe the error in text.
- **3.3.3 Error Suggestion** (Level AA): if you know how to fix it, say so, for example by giving the expected format.
- **3.3.4 Error Prevention (Legal, Financial, Data)** (Level AA): this explicitly covers pages that submit test responses. Submissions must be reversible, checked for input errors, or reviewable and confirmable before they are final. A "Review your answers" step meets it.
- **3.3.7 Redundant Entry** (Level A): do not make a learner retype information already given in the same process.

Connect the error message to the field with \`aria-describedby\` and mark the field with \`aria-invalid="true"\`, so a screen reader reads the message when focus reaches the field. For forms with several errors, show an error summary at the top with links to each field, and move focus to it.

:::example A quiz question with an error and a status message
\`\`\`html
<form>
  <fieldset>
    <legend>1. Which gas do plants absorb for photosynthesis?</legend>
    <input type="radio" id="q1-a" name="q1" value="a">
    <label for="q1-a">Oxygen</label>
    <input type="radio" id="q1-b" name="q1" value="b">
    <label for="q1-b">Carbon dioxide</label>
    <input type="radio" id="q1-c" name="q1" value="c">
    <label for="q1-c">Nitrogen</label>
  </fieldset>

  <label for="learner-id">Learner ID</label>
  <input type="text" id="learner-id" name="learner-id"
         aria-invalid="true" aria-describedby="learner-id-error">
  <p id="learner-id-error">Error: enter your learner ID in the format learner-0042.</p>

  <p role="status"></p> <!-- the autosave script writes "Answer to question 1 saved." here -->
  <button type="submit">Review answers</button>
</form>
\`\`\`

Walk through what a screen reader user hears. Tabbing to the first radio button announces the legend, then "Oxygen, radio button, 1 of 3". Tabbing to the learner ID field announces "Learner ID, invalid entry, Error: enter your learner ID in the format learner-0042." The error starts with the word "Error", so it does not depend on colour. When the platform autosaves, the text inside \`role="status"\` is announced politely without moving focus.
:::

## Status messages

**4.1.3 Status Messages** (Level AA) says messages such as "Answer saved", "3 results found" or "Upload complete" must be programmatically determinable so assistive technology can present them **without receiving focus**. Use \`role="status"\` for routine updates and \`role="alert"\` only for important, time-sensitive messages. The element should exist on the page before its text changes, so assistive technology is already watching it.

:::warning Common mistake
Showing errors only by turning the field border red, or only in a toast that vanishes after three seconds. Colour alone fails 1.4.1, a disappearing message may be gone before a screen reader user reaches it, and neither tells the learner how to fix the problem.
:::

## Real-world application

Test every form in a course twice: once filled in correctly with the keyboard only, and once with deliberate mistakes. With the mistakes, ask whether you can find every error, understand it and fix it without seeing colour.`,
          keyTerms: [
            {
              term: "Fieldset and legend",
              definition: "HTML elements that group related controls and give the group a name, announced with each control.",
            },
            {
              term: "aria-describedby",
              definition: "An attribute that points to the id of an element whose text describes the control, such as an error or hint.",
            },
            {
              term: "Status message",
              definition: "A change in content that informs the user of a result or state without moving focus, exposed with role=\"status\" or role=\"alert\".",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Repair a quiz submission form",
            prompt: `This quiz form has no proper labels, an ungrouped radio question and a colour-only error. Fix it so that:

- the radio buttons are inside a \`<fieldset>\` whose \`<legend>\` contains the question text "Which gas"
- each radio button (\`q1-a\`, \`q1-b\`, \`q1-c\`) has a \`<label>\` with a matching \`for\` attribute
- the learner ID input keeps \`id="learner-id"\`, has a \`<label for="learner-id">\`, has \`aria-invalid="true"\` and \`aria-describedby="learner-id-error"\`
- an element with \`id="learner-id-error"\` describes the error in text and gives the expected format "learner-0042"
- there is an element with \`role="status"\` for save messages
- the submit control is a \`<button type="submit">\``,
            starter: `<form>
  <p>1. Which gas do plants absorb for photosynthesis?</p>
  <input type="radio" id="q1-a" name="q1" value="a"> Oxygen
  <input type="radio" id="q1-b" name="q1" value="b"> Carbon dioxide
  <input type="radio" id="q1-c" name="q1" value="c"> Nitrogen

  <input type="text" id="learner-id" placeholder="Learner ID" style="border: 2px solid red">

  <div class="saved-toast"></div>
  <div class="submit" onclick="submitQuiz()">Submit</div>
</form>`,
            solution: `<form>
  <fieldset>
    <legend>1. Which gas do plants absorb for photosynthesis?</legend>
    <input type="radio" id="q1-a" name="q1" value="a">
    <label for="q1-a">Oxygen</label>
    <input type="radio" id="q1-b" name="q1" value="b">
    <label for="q1-b">Carbon dioxide</label>
    <input type="radio" id="q1-c" name="q1" value="c">
    <label for="q1-c">Nitrogen</label>
  </fieldset>

  <label for="learner-id">Learner ID</label>
  <input type="text" id="learner-id" name="learner-id" aria-invalid="true" aria-describedby="learner-id-error">
  <p id="learner-id-error">Error: enter your learner ID in the format learner-0042.</p>

  <p role="status"></p>
  <button type="submit">Review answers</button>
</form>`,
            checks: [
              {
                description: "A fieldset with a legend containing the question",
                selector: "fieldset > legend",
                text: "which gas",
              },
              {
                description: "All three radio buttons are inside the fieldset",
                selector: "fieldset input[type=\"radio\"]",
                min: 3,
              },
              {
                description: "Each radio option has a label linked with for",
                selector: "label[for=\"q1-a\"], label[for=\"q1-b\"], label[for=\"q1-c\"]",
                min: 3,
              },
              {
                description: "The learner ID input has a linked label",
                selector: "label[for=\"learner-id\"]",
              },
              {
                description: "The learner ID input is marked invalid and points to its error",
                selector: "input#learner-id[aria-invalid=\"true\"][aria-describedby=\"learner-id-error\"]",
              },
              {
                description: "The error message names the expected format",
                selector: "#learner-id-error",
                text: "learner-0042",
              },
              {
                description: "A status region for save messages",
                selector: "[role=\"status\"]",
              },
              {
                description: "A real submit button",
                selector: "button[type=\"submit\"]",
              },
            ],
            hints: [
              "Wrap the three radio inputs in <fieldset> and move the question into its <legend>.",
              "Turn each option's text into <label for=\"q1-a\">Oxygen</label> and so on.",
              "Add aria-invalid=\"true\" and aria-describedby=\"learner-id-error\" to the input, then add <p id=\"learner-id-error\">Error: ... learner-0042.</p>.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Why should a radio-button question be wrapped in a fieldset with a legend?",
              options: [
                "Because radio buttons cannot share a name attribute outside a fieldset",
                "So the browser checks that one option is selected before submitting",
                "So the question is announced with the options as one group",
                "So the radio buttons get a visible border that helps learners find them",
              ],
              answer: 2,
              explain: "The legend names the group, and screen readers announce it with the options, meeting 1.3.1 and 3.3.2.",
              feedback: [
                "Radio buttons share a name and work without a fieldset; they are just not grouped for assistive technology.",
                "A fieldset adds no validation; the required attribute does that.",
                "Correct: the legend names the group, so screen readers announce the question with the options, meeting 1.3.1 and 3.3.2.",
                "The default border is styling, which is not the accessibility reason.",
              ],
            },
            {
              type: "scenario",
              prompt: "What is the best way to tell screen reader users that their draft was saved?",
              scenario: "An essay submission page autosaves every two minutes and shows \"Draft saved at 14:32\" in small grey text in the corner. Screen reader users never notice it.",
              options: [
                "Make the text red",
                "Show a modal dialog that must be closed",
                "Move keyboard focus to the message each time the draft is saved",
                "Put the message in a role=\"status\" element present when the page loads",
              ],
              answer: 3,
              explain: "role=\"status\" lets assistive technology announce the update politely without moving focus, which meets 4.1.3.",
              feedback: [
                "Colour does not make it perceivable to screen readers.",
                "A modal every two minutes is disruptive.",
                "Moving focus interrupts writing and counts as a change of context.",
                "Correct: a status region that exists at load is announced politely without moving focus, meeting 4.1.3.",
              ],
            },
          ],
          takeaways: [
            "Every control needs a programmatically linked label; radio groups need fieldset and legend.",
            "Identify errors in text, suggest fixes and link messages with aria-describedby and aria-invalid.",
            "Test submissions must be reversible, checked or confirmable (3.3.4).",
            "Use role=\"status\" for messages such as \"Answer saved\" so they are announced without moving focus.",
          ],
          resources: [
            {
              title: "Forms Tutorial (W3C WAI)",
              url: "https://www.w3.org/WAI/tutorials/forms/",
              note: "Labels, grouping, instructions and notifications",
            },
            {
              title: "Understanding SC 4.1.3 Status Messages",
              url: "https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html",
              note: "When and how to use role=status and role=alert",
            },
          ],
        },
        {
          id: "semantic-html-and-aria",
          title: "Semantic HTML, landmarks and ARIA basics",
          objectives: [
            "Structure a course page with landmarks and a logical heading hierarchy",
            "Explain where an element's accessible name comes from",
            "Apply the first rule of ARIA and add ARIA states only where native HTML falls short",
          ],
          body: `The Robust principle asks that content works with current and future user agents, including assistive technology. In practice that means one thing above all: use HTML elements for what they mean. **4.1.2 Name, Role, Value** (Level A) requires every user interface component to have a name and role that can be programmatically determined, with states and values that assistive technology can read and set.

## Semantic HTML first

Native elements carry roles and behaviour that assistive technology understands:

- \`<button>\`, \`<a href>\`, \`<input>\`, \`<select>\` and \`<details>\` come with roles, focus and keyboard support.
- \`<h1>\` to \`<h6>\` create a heading outline that screen reader users jump through. Use one \`<h1>\` for the page topic and do not skip levels going down. Skipping a level is not itself a WCAG failure, but it confuses navigation, so this course treats it as a defect.
- \`<ul>\`, \`<ol>\` and \`<table>\` with \`<th>\` expose structure such as "list, 5 items" or "column 2 of 3".

## Landmarks

Landmark elements divide a page into regions that screen reader users can list and jump between:

| Element | Landmark |
|---|---|
| \`<header>\` (at page level) | banner |
| \`<nav>\` | navigation |
| \`<main>\` | main (one per page) |
| \`<aside>\` | complementary |
| \`<footer>\` (at page level) | contentinfo |

When a page has more than one \`<nav>\`, give each a name, such as \`<nav aria-label="Course modules">\` and \`<nav aria-label="Breadcrumb">\`, so they can be told apart.

## Accessible names

An element's accessible name comes, roughly in order of priority, from \`aria-labelledby\`, then \`aria-label\`, then native sources such as a \`<label>\`, the \`alt\` of an image, or the element's text content. An icon-only button has no text, so it needs a name:

\`\`\`html
<button type="button" class="icon-close" aria-label="Close transcript">
  <svg aria-hidden="true" focusable="false"><!-- X icon --></svg>
</button>
\`\`\`

## ARIA basics and the first rule

ARIA attributes add or change what the accessibility tree reports: **roles** such as \`role="tablist"\`, **states** such as \`aria-expanded="true"\` and **properties** such as \`aria-controls\` or \`aria-describedby\`. ARIA changes only what assistive technology is told. It adds no behaviour: \`role="button"\` on a \`<div>\` does not make it focusable or respond to Enter.

The W3C note *Using ARIA* states the **first rule of ARIA use**: if a native HTML element or attribute already has the semantics and behaviour you need, use it instead of repurposing another element and adding ARIA. The ARIA Authoring Practices Guide puts the same warning bluntly: "No ARIA is better than Bad ARIA."

:::example A module menu toggle
\`\`\`html
<nav aria-label="Course modules">
  <button type="button" id="menu-toggle"
          aria-expanded="false" aria-controls="module-list">
    Modules
  </button>
  <ul id="module-list" hidden>
    <li><a href="/m1">Module 1: Cells</a></li>
    <li><a href="/m2" aria-current="page">Module 2: Energy</a></li>
  </ul>
</nav>
\`\`\`

The native \`<button>\` supplies role, focus and keyboard behaviour. ARIA adds only what HTML cannot express: \`aria-expanded\` tells a screen reader whether the list is open (your script updates it when the list toggles), \`aria-controls\` names the list it controls, and \`aria-current="page"\` marks the learner's current module.
:::

:::warning Common mistake
Adding ARIA to fix a problem that a native element would avoid, such as \`<div role="button" tabindex="0">\` with key handlers. Every piece has to be maintained, and a missing piece, such as Space key support, breaks it. Change the element instead.
:::

## Real-world application

When you review a plugin or template, open the browser's accessibility inspector and look at the tree for the main controls. Each one should show a sensible role and name. A list of "generic" nodes with click handlers is a sign of a page that will fail 4.1.2.`,
          keyTerms: [
            {
              term: "Landmark",
              definition: "A page region such as banner, navigation, main or contentinfo that assistive technology users can jump to.",
            },
            {
              term: "Accessible name",
              definition: "The name announced for an element, computed from aria-labelledby, aria-label, labels, alt text or content.",
            },
            {
              term: "First rule of ARIA",
              definition: "Use a native HTML element or attribute with the semantics and behaviour you need instead of adding ARIA to another element.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Turn a module page into semantic HTML",
            prompt: `Rebuild this module page with semantic HTML and minimal ARIA. Your page must have:

- a \`<header>\`, exactly one \`<main>\` and a \`<footer>\`
- a \`<nav>\` with a non-empty \`aria-label\`, in which the current module's link has \`aria-current="page"\`
- inside the nav, a \`<button id="menu-toggle">\` with an \`aria-expanded\` attribute and \`aria-controls="module-list"\`, controlling a \`<ul id="module-list">\`
- exactly one \`<h1>\`, at least two \`<h2>\` section headings and no \`<h4>\`, \`<h5>\` or \`<h6>\`
- the icon-only close button (class \`icon-close\`) with a non-empty \`aria-label\`
- no elements with \`role="button"\``,
            starter: `<div class="top">
  <div class="logo">Riverside Online Academy</div>
  <div class="menu">
    <div role="button" class="toggle">Modules</div>
    <div id="module-list">
      <a href="/m1">Module 1: Cells</a>
      <a href="/m2" class="current">Module 2: Energy</a>
    </div>
  </div>
</div>
<div class="content">
  <h1>Module 2: Energy</h1>
  <h4>Overview</h4>
  <p>This module covers respiration and photosynthesis.</p>
  <h4>Activities</h4>
  <p>Watch the lecture, then take the quiz.</p>
  <button class="icon-close"><svg aria-hidden="true"></svg></button>
</div>
<div class="bottom">Help: contact your tutor</div>`,
            solution: `<header>
  <p>Riverside Online Academy</p>
  <nav aria-label="Course modules">
    <button type="button" id="menu-toggle" aria-expanded="true" aria-controls="module-list">Modules</button>
    <ul id="module-list">
      <li><a href="/m1">Module 1: Cells</a></li>
      <li><a href="/m2" aria-current="page">Module 2: Energy</a></li>
    </ul>
  </nav>
</header>
<main>
  <h1>Module 2: Energy</h1>
  <h2>Overview</h2>
  <p>This module covers respiration and photosynthesis.</p>
  <h2>Activities</h2>
  <p>Watch the lecture, then take the quiz.</p>
  <button type="button" class="icon-close" aria-label="Close module overview"><svg aria-hidden="true" focusable="false"></svg></button>
</main>
<footer>
  <p>Help: <a href="/help">contact your tutor</a></p>
</footer>`,
            checks: [
              {
                description: "Header, main and footer landmarks in order",
                selector: "header ~ main ~ footer",
              },
              {
                description: "Exactly one <main>",
                selector: "main",
                min: 1,
                max: 1,
              },
              {
                description: "The <nav> has an aria-label",
                selector: "nav",
                attr: {
                  name: "aria-label",
                  nonEmpty: true,
                },
              },
              {
                description: "The current module link has aria-current=\"page\"",
                selector: "nav a[aria-current=\"page\"]",
              },
              {
                description: "The menu toggle is a button with aria-expanded and aria-controls",
                selector: "nav button#menu-toggle[aria-expanded][aria-controls=\"module-list\"]",
              },
              {
                description: "The module list is a <ul> with id=\"module-list\"",
                selector: "ul#module-list",
              },
              {
                description: "At least two <h2> section headings",
                selector: "h2",
                min: 2,
              },
              {
                description: "Exactly one <h1>",
                selector: "h1",
                min: 1,
                max: 1,
              },
              {
                description: "No skipped levels down to h4, h5 or h6",
                selector: "h4, h5, h6",
                min: 0,
                max: 0,
              },
              {
                description: "The icon-only button has an accessible name",
                selector: "button.icon-close",
                attr: {
                  name: "aria-label",
                  nonEmpty: true,
                },
              },
              {
                description: "No role=\"button\" on other elements",
                selector: "[role=\"button\"]",
                min: 0,
                max: 0,
              },
            ],
            hints: [
              "Replace the outer divs with <header>, <main> and <footer>, and the menu div with <nav aria-label=\"Course modules\">.",
              "Change the toggle div to <button type=\"button\" id=\"menu-toggle\" aria-expanded=\"true\" aria-controls=\"module-list\">.",
              "Turn the h4 headings into h2, and give the close button an aria-label such as \"Close module overview\".",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "Which change follows the first rule of ARIA for a clickable \"Expand answer\" element built as a div?",
              options: [
                "Use a native <button> (or <details> and <summary>) instead",
                "Add aria-hidden=\"true\" so screen readers ignore it",
                "Add aria-label=\"button\" to the div",
                "Add role=\"button\" and tabindex=\"0\" to the div, so it is focusable",
              ],
              answer: 0,
              explain: "A native element already has the role and keyboard behaviour, so you should use it rather than repurposing a div with ARIA.",
              feedback: [
                "Correct: native elements already provide the role, focus and keyboard behaviour, which is what the first rule of ARIA asks for.",
                "Hiding an interactive control from assistive technology makes it unusable for screen reader users.",
                "This gives a misleading name and no role or behaviour.",
                "This still needs Enter and Space handling in script, and it is the pattern the first rule warns against.",
              ],
            },
            {
              type: "multi",
              prompt: "Which provide an accessible name for an icon-only button? Select all that apply.",
              options: [
                "aria-label=\"Close transcript\"",
                "Visually hidden text inside the button",
                "aria-labelledby pointing to visible text \"Close transcript\"",
                "aria-describedby pointing to the text \"Close transcript\"",
                "A title-cased CSS class such as .CloseTranscript",
              ],
              answers: [0, 1, 2],
              explain: "aria-label, aria-labelledby and text content (even if visually hidden) all contribute to the accessible name; aria-describedby gives a description, and CSS class names give nothing.",
              feedback: [
                "Correct: aria-label sets the accessible name directly.",
                "Correct; text content names the button even when it is visually hidden with CSS.",
                "Correct: aria-labelledby takes the name from the referenced visible text.",
                "Incorrect. aria-describedby adds a description, announced after the name; it does not supply the name.",
                "Incorrect. CSS class names are not exposed to assistive technology.",
              ],
            },
          ],
          takeaways: [
            "Native HTML elements provide roles, names and keyboard behaviour; use them first.",
            "Use landmarks and a logical heading outline so learners can navigate by structure.",
            "ARIA changes only what assistive technology is told, never behaviour; no ARIA is better than bad ARIA.",
          ],
          resources: [
            {
              title: "ARIA Authoring Practices Guide: Read Me First",
              url: "https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/",
              note: "Why no ARIA is better than bad ARIA",
            },
            {
              title: "Page Structure Tutorial (W3C WAI)",
              url: "https://www.w3.org/WAI/tutorials/page-structure/",
              note: "Landmarks, headings and content structure",
            },
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "debug",
            prompt: "One line in this quiz form breaks the connection between a label and its control. Click it.",
            language: "html",
            code: `<fieldset>
  <legend>2. Choose the unit of force</legend>
  <input type="radio" id="q2-a" name="q2" value="a">
  <label for="q2-a">Newton</label>
  <input type="radio" id="q2-b" name="q2" value="b">
  <label for="q2-c">Joule</label>
</fieldset>`,
            answerLine: 6,
            fix: "  <label for=\"q2-b\">Joule</label>",
            explain: "The label's for attribute must match the id of its input. \"q2-c\" does not exist, so \"Joule\" is not announced for the second radio button.",
          },
          {
            type: "code",
            prompt: "Complete the attribute that connects the input to its error message.",
            language: "html",
            code: `<input type="email" id="email" aria-invalid="true" ____="email-error">
<p id="email-error">Error: enter an email address such as amara@example.org.</p>`,
            accept: ["aria-describedby", "aria-errormessage"],
            explain: "aria-describedby points to the id of the element whose text describes the field, so the error is read when focus reaches it. aria-errormessage, used with aria-invalid=\"true\", is the ARIA attribute made for this and is also accepted; check how the screen readers your learners use support it.",
          },
          {
            type: "single",
            prompt: "Which statement about ARIA is correct?",
            options: [
              "Adding role=\"button\" makes a div focusable and operable with Enter and Space",
              "ARIA changes what assistive technology is told, not behaviour",
              "Interactive elements with visible text should also get a matching aria-label",
              "ARIA is required for WCAG conformance",
            ],
            answer: 1,
            explain: "ARIA only changes the accessibility tree; focus and keyboard behaviour must come from native elements or script.",
            feedback: [
              "A role adds no focusability or key handling; you would still need tabindex and script.",
              "Correct: ARIA only changes the accessibility tree; focus and keyboard behaviour must come from native elements or script.",
              "An aria-label can override a good visible name and confuse voice control users who say what they see.",
              "Native HTML often meets the criteria with no ARIA at all.",
            ],
          },
          {
            type: "scenario",
            prompt: "Which fix best meets 3.3.4 Error Prevention (Legal, Financial, Data)?",
            scenario: "A final exam submits all answers the moment the learner presses Enter in the last text field. Learners cannot review or change answers afterwards.",
            options: [
              "Add a red border to unanswered questions",
              "Add a confirmation alert() after submission",
              "Add a review page where learners can check and change answers before confirming",
              "Make the submit button larger and move it away from the last field",
            ],
            answer: 2,
            explain: "Test submissions must be reversible, checked or reviewable and confirmable before they are final.",
            feedback: [
              "Colour alone fails 1.4.1 and does not allow review.",
              "A message after submission is too late: the answers are already final and cannot be checked or changed.",
              "Correct: a review-and-confirm step lets learners check and correct answers before the submission is final.",
              "Pressing Enter in the last field still submits wherever the button is, and learners still cannot review or change answers.",
            ],
          },
          {
            type: "multi",
            prompt: "Which are good practice for assignment instructions under the Understandable principle? Select all that apply.",
            options: [
              "Front-load the action and give the deadline with its time zone",
              "Vary the wording for the same action from page to page",
              "Write link text that says where the link goes",
              "Use numbered steps for a sequence",
            ],
            answers: [0, 2, 3],
            explain: "Clear, specific, consistent wording and descriptive links help every learner; varying names for the same action breaks 3.2.4.",
            feedback: [
              "Correct: learners see what to do and by when, without converting time zones.",
              "Incorrect. 3.2.4 Consistent Identification asks for the same name for the same function everywhere, so varied wording works against it.",
              "Correct: descriptive link text meets 2.4.4 Link Purpose (In Context).",
              "Correct: numbered steps show the order and how many steps remain.",
            ],
          },
          {
            type: "order",
            prompt: "Order the sources of an accessible name from highest to lowest priority, as described in this module.",
            items: [
              "aria-labelledby",
              "aria-label",
              "Native label or alt (such as <label> or the alt attribute)",
              "The element's text content",
            ],
            explain: "aria-labelledby overrides aria-label, which overrides native labelling; text content is used when nothing else supplies a name. (The full algorithm has more detail.)",
          },
          {
            type: "short",
            prompt: "A teammate wants to make the course's custom dropdown accessible by adding ARIA roles to the existing divs. Using the first rule of ARIA, explain what you would recommend first and why.",
            modelAnswer: "First check whether a native element does the job, such as a <select>, a group of radio buttons, a <button> or <details>/<summary>. Native elements come with the correct role, keyboard behaviour and focus handling, so there is less to build and less to break. ARIA on divs changes only what assistive technology is told; the team would still have to build and maintain focus management and every keyboard interaction by hand. Only if no native element fits should they follow an ARIA Authoring Practices pattern and test it with the keyboard and screen readers.",
            keyPoints: [
              "Prefer a native element (select, button, radios, details) when one fits",
              "Native elements bring role, focus and keyboard behaviour for free",
              "ARIA adds no behaviour; everything else must be built and maintained",
              "If ARIA is truly needed, follow an established pattern and test it",
            ],
          },
        ],
      },
    },
    {
      id: "materials-and-auditing",
      title: "Course materials, auditing and inclusive design",
      summary: "Accessible documents, slides, PDFs and maths; auditing a course page with automated and manual checks; recording findings, planning remediation, involving disabled learners and UDL.",
      lessons: [
        {
          id: "accessible-documents-and-maths",
          title: "Accessible documents, slides, PDFs and maths",
          objectives: [
            "Apply structural accessibility to documents and slide decks",
            "Explain why scanned and untagged PDFs fail and what to do instead",
            "Mark up a formula with MathML instead of an image",
          ],
          body: `Much of a course lives outside the platform's own pages: handouts, slide decks, reading packs, worksheets and exam papers. The same principles apply. The tools differ, and so do the most common failures.

## Documents

Word processors such as Microsoft Word, Google Docs and LibreOffice Writer can produce accessible documents if you use their structure rather than formatting by eye:

- **Use real heading styles** (Heading 1, Heading 2) instead of bold, larger text. Screen readers and the navigation pane depend on them.
- **Use built-in list and table tools,** and mark the header row of each table so it repeats and is announced.
- **Add alt text** to images, or mark them as decorative.
- **Write meaningful link text** instead of pasting long URLs.
- **Set the document language** and give the file a descriptive title in its properties.
- **Run the built-in accessibility checker,** then do the manual checks it cannot do, such as whether alt text is meaningful.

## Slides

Slide decks have extra traps:

- Give every slide a **unique title** using the title field of the layout, so learners can navigate the deck and find their place.
- Check the **reading order**. Text boxes added on top of a layout are often read in the order they were created, not the order you see.
- Avoid text in images, keep enough contrast against background images, and do not use colour alone in diagrams.
- When you share slides as course material, share the original file or an accessible HTML version as well as any PDF export.

## PDFs

A PDF can be accessible, but only if it is **tagged**: it contains a structure of headings, paragraphs, lists, tables, figures with alt text and a defined reading order. The international standard for accessible PDF is PDF/UA (ISO 14289). Two common failures:

- **Scanned PDFs** are pictures of pages. A screen reader finds no text at all. Optical character recognition (OCR) adds text, but you must still check it and add tags.
- **Untagged exports** from tools that do not carry structure across. Export with the "tagged PDF" or accessibility option switched on.

For most course content, an HTML page in the learning platform is easier to make accessible, reflows on a phone and works with learners' own reading tools. Treat the PDF as an extra format, not the only one.

## Maths and science notation

An equation pasted as an image is a common barrier in STEM courses: alt text such as "equation" conveys nothing, and even good alt text cannot be explored term by term. **MathML** is the W3C markup language for mathematics. Its browser-focused subset, MathML Core, is supported across current major browsers, and assistive technology can read MathML as structured maths.

:::example The quadratic formula in MathML
\`\`\`html
<math display="block">
  <mi>x</mi>
  <mo>=</mo>
  <mfrac>
    <mrow>
      <mo>−</mo><mi>b</mi><mo>±</mo>
      <msqrt>
        <msup><mi>b</mi><mn>2</mn></msup>
        <mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi>
      </msqrt>
    </mrow>
    <mrow><mn>2</mn><mi>a</mi></mrow>
  </mfrac>
</math>
\`\`\`

Read it from the outside in. \`<math display="block">\` shows the formula on its own line. \`<mi>\` marks identifiers (variables), \`<mn>\` numbers and \`<mo>\` operators. \`<mfrac>\` takes two children, the numerator and the denominator, each grouped with \`<mrow>\`. \`<msqrt>\` is the square root, and \`<msup>\` takes a base and a superscript. Because the structure is explicit, a screen reader can let a learner move into the numerator, then into the square root, rather than hearing everything at once.
:::

You rarely write MathML by hand. Many authoring tools and maths editors convert LaTeX or visual input into MathML. Your job is to choose tools that output real MathML or another accessible format, and to avoid flattening formulas into images.

:::warning Common mistake
Assuming "it is a PDF, so it is fine because everyone can open it". Being able to open a file is not the same as being able to read it. Check that text can be selected, that headings exist in the structure and that the reading order is correct.
:::

## Real-world application

Before a term starts, sample one document, one slide deck and one PDF from each module. Check headings, alt text, table headers and reading order. Fixing the source templates is cheaper than fixing every exported file.`,
          keyTerms: [
            {
              term: "Tagged PDF",
              definition: "A PDF that contains a structure tree of headings, paragraphs, lists, tables and figures, with a defined reading order.",
            },
            {
              term: "PDF/UA",
              definition: "The ISO 14289 standard for universally accessible PDF documents.",
            },
            {
              term: "MathML",
              definition: "W3C markup for mathematical notation; MathML Core is the subset designed for browsers.",
            },
          ],
          exercise: {
            type: "code",
            language: "html",
            title: "Replace an equation image with MathML",
            prompt: `A physics worksheet shows the kinetic energy formula as an image with \`alt="equation"\`. Replace the image with MathML for **E = ½ m v²** (kinetic energy equals one half times mass times velocity squared). Your markup must:

- remove the \`<img src="kinetic-energy.png">\`
- use a \`<math>\` element with \`display="block"\`
- use \`<mfrac>\` for the one half and \`<msup>\` for v squared
- use \`<mi>\` for the variables E, m and v (at least three \`<mi>\` elements)

Keep the explanatory paragraph that follows the formula.`,
            starter: `<h2>Kinetic energy</h2>
<p>The kinetic energy of a moving object is:</p>
<img src="kinetic-energy.png" alt="equation">
<p>Here m is the mass in kilograms and v is the velocity in metres per second.</p>`,
            solution: `<h2>Kinetic energy</h2>
<p>The kinetic energy of a moving object is:</p>
<math display="block">
  <mi>E</mi>
  <mo>=</mo>
  <mfrac><mn>1</mn><mn>2</mn></mfrac>
  <mi>m</mi>
  <msup><mi>v</mi><mn>2</mn></msup>
</math>
<p>Here m is the mass in kilograms and v is the velocity in metres per second.</p>`,
            checks: [
              {
                description: "The equation image is gone",
                selector: "img[src=\"kinetic-energy.png\"]",
                min: 0,
                max: 0,
              },
              {
                description: "A block-level <math> element",
                selector: "math[display=\"block\"]",
              },
              {
                description: "One half uses <mfrac>",
                selector: "math mfrac",
              },
              {
                description: "v squared uses <msup>",
                selector: "math msup",
              },
              {
                description: "Variables are marked with <mi>",
                selector: "math mi",
                min: 3,
              },
              {
                description: "The explanatory paragraph is kept",
                selector: "p",
                text: "metres per second",
              },
            ],
            hints: [
              "Start with <math display=\"block\"> and end with </math>.",
              "One half is <mfrac><mn>1</mn><mn>2</mn></mfrac>.",
              "v squared is <msup><mi>v</mi><mn>2</mn></msup>.",
            ],
          },
          check: [
            {
              type: "single",
              prompt: "A tutor uploads a reading pack as a scanned PDF. A screen reader user reports the file is \"empty\". What is the underlying problem?",
              options: [
                "The screen reader cannot open PDF files that are stored inside a learning platform",
                "The file is too large",
                "The PDF needs a password",
                "The PDF has no text layer or tags; it is a picture of pages",
              ],
              answer: 3,
              explain: "Scanned pages are images. They need OCR, checking and tagging, or an accessible alternative format.",
              feedback: [
                "Screen readers can read tagged PDFs with real text, inside or outside a platform.",
                "Size does not remove text.",
                "Nothing suggests a password.",
                "Correct: scanned pages are images, so there is no text for a screen reader until OCR and tagging are done.",
              ],
            },
            {
              type: "multi",
              prompt: "Which practices make a slide deck more accessible? Select all that apply.",
              options: [
                "Providing the original file or an HTML version alongside a PDF export",
                "A unique title on every slide using the layout's title field",
                "Checking the reading order of text boxes",
                "Exporting only a PDF of the slides, because it preserves the layout",
                "Putting key definitions in images so their formatting stays fixed",
              ],
              answers: [0, 1, 2],
              explain: "Unique titles, a correct reading order and an editable or HTML format help; a PDF-only export and text in images are barriers.",
              feedback: [
                "Correct: learners can then use the format that works with their own tools.",
                "Correct: real slide titles give each slide a name that screen readers can list and navigate.",
                "Correct: text boxes added later can be read out of order unless the order is checked.",
                "Incorrect. A PDF export alone often loses tags and reading order; offer the original or HTML too.",
                "Incorrect. Images of text cannot be resized, searched or reliably read by screen readers.",
              ],
            },
          ],
          takeaways: [
            "Use real heading styles, list and table tools, alt text and descriptive links in documents and slides.",
            "PDFs must be tagged with a correct reading order; scanned PDFs need OCR and tagging, and HTML is often the better primary format.",
            "Write maths as MathML (or with tools that output it) instead of images of equations.",
          ],
          resources: [
            {
              title: "MDN: MathML",
              url: "https://developer.mozilla.org/en-US/docs/Web/MathML",
              note: "MathML Core elements and browser support",
            },
          ],
        },
        {
          id: "auditing-a-course-page",
          title: "Auditing a course page and recording findings",
          objectives: [
            "Compare what automated tools and manual checks can detect",
            "Run keyboard, screen reader and zoom smoke tests on a course page",
            "Record findings with WCAG references and a severity rating, and prioritise them in code",
          ],
          body: `An audit turns "is this course accessible?" into a list of specific, reproducible findings. W3C's WCAG Evaluation Methodology (WCAG-EM) describes five steps for a full conformance evaluation: define the scope, explore the product, select a representative sample, evaluate the sample and report the findings. For a single course you can follow the same shape at a smaller scale: pick the page types learners use most, such as the course home page, a lesson, a quiz and an assignment submission, and audit each.

## Automated tools: fast, useful, incomplete

Browser extensions and tools such as axe DevTools, WAVE and Lighthouse scan the DOM for detectable problems: images without alt attributes, form fields without labels, many contrast failures, a missing \`lang\`, duplicate ids and empty links. Run one first; it finds a lot quickly.

W3C's guidance on evaluation tools is clear that they cannot check everything and that human judgement is required. A tool can tell that an \`alt\` attribute exists, but not whether "chart" describes the chart. It cannot judge whether captions are accurate, whether the focus order makes sense, whether an error message helps, whether a time limit is essential or whether instructions are clear. A page with zero automated errors can still be unusable.

## Manual smoke tests

Three short manual tests find most serious problems:

1. **Keyboard only.** Unplug or ignore the mouse. Tab through the page and complete its main task. Check the skip link, visible focus, logical order, no traps and that focus lands on results and errors.
2. **Screen reader.** Use one you can access, such as NVDA on Windows or VoiceOver on macOS or iOS. List the headings and landmarks, tab through the form and listen to how each control is announced: name, role and state. Trigger an error and a save message and check they are announced.
3. **Zoom and reflow.** Zoom to 200% and then 400%. 1.4.10 Reflow (Level AA) expects content to work at a width equivalent to 320 CSS pixels, which is what a 1280-pixel-wide window becomes at 400%, without scrolling in two directions.

The basic screen reader commands for test 2:

- **NVDA:** start it with Ctrl+Alt+N (needs the desktop shortcut) and quit with Insert+Q, then Enter. Press H for the next heading, D for the next landmark and Insert+F7 for a list of elements. Ctrl silences speech.
- **VoiceOver on macOS:** press Command+F5 to turn it on or off. Press Control+Option+U to open the rotor, then use the arrow keys to browse headings or landmarks.
- **VoiceOver on iPhone:** turn it on or off in Settings > Accessibility > VoiceOver. Swipe right for the next item and double-tap to activate it. Rotate two fingers on the screen, like a dial, until you hear "Headings", then swipe up or down to move between headings. You can add other rotor items in the VoiceOver settings, under Rotor.

## Recording findings

A finding someone else can act on has:

- an **id** and the **page** or component
- the **WCAG success criterion** and level, such as "2.1.1 Keyboard (A)"
- a **severity** rating
- what happens, **steps to reproduce** and **who is affected**
- a **recommended fix**
- a **status**, such as open, fixed or verified

WCAG does not define severity, so teams use their own scale. This course uses:

| Severity | Meaning |
|---|---|
| Critical | Blocks a core learning task with no workaround, such as a quiz that cannot be submitted by keyboard |
| High | Seriously hinders a core task or blocks a secondary one |
| Medium | Causes difficulty or confusion, but a workaround exists |
| Low | Minor issue or best-practice improvement |

Severity and conformance level are different things: a Level AA contrast failure on the quiz instructions can matter more to learners than a Level A issue in a rarely used page footer.

:::example Two findings, written well
| Id | SC | Severity | Finding | Fix |
|---|---|---|---|---|
| F3 | 2.1.1 Keyboard (A) | Critical | "Submit answers" is a div with onclick; keyboard users cannot submit the week 3 quiz | Replace with \`<button type="submit">\` |
| F7 | 1.4.3 Contrast (Minimum) (AA) | Medium | Quiz instructions are #999999 on white, about 2.85:1; low-vision learners struggle to read them | Use #555555 or darker (about 7.5:1) |
:::

:::warning Common mistake
Reporting the automated tool's output as the audit. Its findings are a starting point. A credible report says what was tested manually, with which browser and assistive technology, and on which pages.
:::

## Real-world application

Store findings as data, not only as prose. A spreadsheet or a JSON file lets you sort by severity, group by principle, assign owners and track retests, which is exactly what the next exercise builds.`,
          keyTerms: [
            {
              term: "WCAG-EM",
              definition: "The W3C WCAG Evaluation Methodology: define scope, explore, sample, evaluate and report.",
            },
            {
              term: "Smoke test",
              definition: "A short, focused check of the most important behaviour, such as completing a page's main task with the keyboard only.",
            },
            {
              term: "Severity",
              definition: "A team-defined rating of how much a finding affects learners, separate from the WCAG conformance level.",
            },
          ],
          exercise: {
            type: "code",
            language: "javascript",
            title: "Optional coding extension: Prioritise audit findings",
            prompt: `**Optional coding extension.** This exercise needs basic JavaScript (functions, if/else, arrays and objects). Not writing code? Do this instead: write five findings from your own course in a spreadsheet with their criterion, level and severity, sort them by severity and then level (keeping the original order for ties), and count them per WCAG principle using the first digit of each criterion number.

Each audit finding is an object such as \`{ id: "F3", sc: "2.1.1", level: "A", severity: "critical" }\`.

Implement:

1. \`prioritise(findings)\`: return a **new** array (do not change the input) sorted by severity, \`critical\` first, then \`high\`, \`medium\` and \`low\`. Within the same severity, put Level \`A\` before \`AA\` before \`AAA\`. If both are equal, keep the original order.
2. \`countByPrinciple(findings)\`: return an object counting findings per WCAG principle, using the first digit of \`sc\`: 1 Perceivable, 2 Operable, 3 Understandable, 4 Robust. Include every principle, with 0 where there are no findings.`,
            starter: `const SEVERITY_RANK = { critical: 0, high: 1, medium: 2, low: 3 };
const LEVEL_RANK = { A: 0, AA: 1, AAA: 2 };

function prioritise(findings) {
  return findings;
}

function countByPrinciple(findings) {
  return {};
}

const sample = [
  { id: "F1", sc: "1.1.1", level: "A", severity: "high" },
  { id: "F2", sc: "1.4.3", level: "AA", severity: "medium" },
  { id: "F3", sc: "2.1.1", level: "A", severity: "critical" },
  { id: "F4", sc: "2.4.7", level: "AA", severity: "high" },
  { id: "F5", sc: "3.3.1", level: "A", severity: "medium" },
  { id: "F6", sc: "4.1.2", level: "A", severity: "low" },
];`,
            solution: `const SEVERITY_RANK = { critical: 0, high: 1, medium: 2, low: 3 };
const LEVEL_RANK = { A: 0, AA: 1, AAA: 2 };

function prioritise(findings) {
  return findings
    .map((finding, index) => ({ finding, index }))
    .sort((a, b) =>
      SEVERITY_RANK[a.finding.severity] - SEVERITY_RANK[b.finding.severity] ||
      LEVEL_RANK[a.finding.level] - LEVEL_RANK[b.finding.level] ||
      a.index - b.index)
    .map((entry) => entry.finding);
}

function countByPrinciple(findings) {
  const names = { "1": "Perceivable", "2": "Operable", "3": "Understandable", "4": "Robust" };
  const counts = { Perceivable: 0, Operable: 0, Understandable: 0, Robust: 0 };
  for (const f of findings) {
    const name = names[f.sc.split(".")[0]];
    if (name) counts[name] += 1;
  }
  return counts;
}

const sample = [
  { id: "F1", sc: "1.1.1", level: "A", severity: "high" },
  { id: "F2", sc: "1.4.3", level: "AA", severity: "medium" },
  { id: "F3", sc: "2.1.1", level: "A", severity: "critical" },
  { id: "F4", sc: "2.4.7", level: "AA", severity: "high" },
  { id: "F5", sc: "3.3.1", level: "A", severity: "medium" },
  { id: "F6", sc: "4.1.2", level: "A", severity: "low" },
];`,
            tests: [
              {
                name: "sorts by severity, then level",
                check: "prioritise(sample).map(f => f.id).join(',') === 'F3,F1,F4,F5,F2,F6'",
              },
              {
                name: "does not change the input array",
                check: "(prioritise(sample), sample.map(f => f.id).join(',') === 'F1,F2,F3,F4,F5,F6')",
              },
              {
                name: "keeps the original order for ties",
                check: "prioritise([{ id: 'X', sc: '1.1.1', level: 'A', severity: 'low' }, { id: 'Y', sc: '2.1.1', level: 'A', severity: 'low' }]).map(f => f.id).join(',') === 'X,Y'",
              },
              {
                name: "counts findings per principle",
                check: "JSON.stringify(countByPrinciple(sample)) === JSON.stringify({ Perceivable: 2, Operable: 2, Understandable: 1, Robust: 1 })",
              },
              {
                name: "includes principles with no findings",
                check: "countByPrinciple([{ id: 'Z', sc: '2.5.8', level: 'AA', severity: 'medium' }]).Robust === 0",
              },
            ],
            hints: [
              "Copy before sorting: findings.slice() or findings.map(...) both create a new array.",
              "Compare with SEVERITY_RANK first; if that gives 0, fall back to LEVEL_RANK, then to the original index.",
              "sc.split(\".\")[0] gives the principle digit as a string.",
            ],
          },
          check: [
            {
              type: "multi",
              prompt: "Which of these can an automated checker reliably detect on its own? Select all that apply.",
              options: [
                "A text input with no programmatic label",
                "Whether captions match what the lecturer said",
                "An <img> with no alt attribute",
                "Whether alt text accurately describes a chart",
              ],
              answers: [0, 2],
              explain: "Missing attributes and labels are detectable in the DOM. Accuracy of alt text and captions needs human judgement.",
              feedback: [
                "Correct: a missing programmatic label is detectable in the DOM.",
                "Caption accuracy needs a person to compare with the audio.",
                "Correct: a missing alt attribute is detectable in the markup.",
                "A tool sees that alt exists, not whether it is meaningful.",
              ],
            },
          ],
          takeaways: [
            "Automated tools are a fast first pass but cannot judge meaning, accuracy, order or clarity.",
            "Keyboard, screen reader and zoom smoke tests find most serious barriers quickly.",
            "Record each finding with page, WCAG criterion and level, severity, steps, impact, fix and status.",
            "Severity reflects impact on learners and is separate from conformance level.",
          ],
          resources: [
            {
              title: "WCAG-EM Overview (W3C WAI)",
              url: "https://www.w3.org/WAI/test-evaluate/conformance/wcag-em/",
              note: "The five-step evaluation methodology",
            },
            {
              title: "Selecting Web Accessibility Evaluation Tools (W3C WAI)",
              url: "https://www.w3.org/WAI/test-evaluate/tools/selecting/",
              note: "What tools can and cannot do",
            },
          ],
        },
        {
          id: "remediation-users-and-udl",
          title: "Remediation, disabled learners and UDL",
          objectives: [
            "Write a remediation plan that fixes barriers at their source",
            "Plan ethical involvement of disabled learners in testing",
            "Distinguish Universal Design for Learning from WCAG conformance",
          ],
          body: `Findings only matter if they lead to fixes. This lesson covers turning an audit into a plan, involving disabled learners in checking the result, and looking beyond conformance with Universal Design for Learning.

## From findings to a remediation plan

A good remediation plan answers: what will be fixed, by whom, by when, and how you will know it worked.

1. **Fix blockers on core tasks first.** Anything critical that stops learners from reading lessons, watching lectures or submitting work comes before everything else.
2. **Fix at the source.** If twenty pages share a header without a skip link, the fix belongs in the template. Group findings by component so one change closes many findings.
3. **Separate quick wins from larger work.** Adding alt text or labels takes minutes; captioning a back catalogue of lectures needs a budget and a schedule.
4. **Assign an owner and a target date** to every item. Use "Owner: unassigned" visibly rather than leaving the field blank, so gaps are obvious.
5. **Retest and record verification.** A finding is closed when someone has checked the fix, ideally with the same method that found it.
6. **Offer interim workarounds,** such as an accessible alternative format on request, and say so in an accessibility statement. Workarounds do not replace the fix.

:::example A remediation plan extract
| Item | Findings | Fix | Owner | Effort | Target | Verify by |
|---|---|---|---|---|---|---|
| R1 | F3, F9 | Replace div buttons in the quiz template with native buttons | Platform team | Small | Week 1 | Keyboard smoke test |
| R2 | F1, F4, F12 | Add alt text and data tables to week 1 to 4 charts | Course author | Medium | Week 2 | Screen reader check |
| R3 | F6 | Caption and correct 14 recorded lectures | Media team | Large | Week 6 | Spot-check three lectures against audio |
:::

In the UK, public sector bodies covered by the 2018 accessibility regulations must publish an accessibility statement that lists known problems and how to get content in another format. Even where it is not required, a statement like this is good practice.

## Involving disabled learners

W3C's guidance on involving users explains that evaluating with disabled people finds usability issues that conformance evaluation alone does not discover, and that informal evaluation throughout development is more effective than one formal test at the end. For a course:

- Recruit a range of participants, including people who use different assistive technologies, and **pay them** for their time and expertise.
- Let participants use **their own devices and settings**, which reveals real compatibility issues.
- Make the study itself accessible: consent forms, instructions and scheduling.
- Use **synthetic course data** in test environments, never real learners' records, and collect only what the study needs.
- Do not ask participants to disclose diagnoses; ask about the tools and settings they use.

Methods for planning and running these sessions are covered in [Educational App Usability Testing](#/course/educational-app-usability-testing).

## Beyond compliance: Universal Design for Learning

**Universal Design for Learning (UDL)** is a framework from CAST for designing learning that works for the full range of learners from the start. The current version of the CAST UDL Guidelines is 3.0, released in 2024. It is organised into three principles:

- **Design multiple means of Engagement**, "the why of learning": for example, offering choice of topic or connecting tasks to learners' goals.
- **Design multiple means of Representation**, "the what of learning": for example, presenting a concept through text, a diagram and a worked example.
- **Design multiple means of Action and Expression**, "the how of learning": for example, letting learners show understanding through an essay, a recorded explanation or an annotated diagram.

UDL and WCAG answer different questions. WCAG asks, criterion by criterion, "can learners perceive, operate, understand and use this content with their technologies?" Its success criteria are testable, and conformance can be audited. UDL asks "does the design of this learning offer flexible ways to engage, take in information and show what you know?" It guides teaching decisions; it is not a technical standard and you cannot "conform" to it.

You need both. A course can meet WCAG 2.2 AA and still offer only one long lecture and one essay, which is accessible but not flexible. A course can offer rich UDL choices built from inaccessible components, such as an alternative video assignment that uses an uploader keyboard users cannot operate.

:::warning Common mistake
Treating UDL as a replacement for accessibility, or accessibility as a replacement for accommodations. Offering a podcast as an alternative to a reading does not help a Deaf learner if the podcast has no transcript. Build accessible components first, design flexibly on top of them, and keep individual accommodations for needs that design cannot anticipate.
:::

## Real-world application

Close every audit with two lists: the remediation plan, which brings the course up to the standard, and a short set of UDL opportunities, which make it better than the standard requires.`,
          keyTerms: [
            {
              term: "Remediation plan",
              definition: "A prioritised set of fixes with owners, effort, target dates and a verification method.",
            },
            {
              term: "Accessibility statement",
              definition: "A public statement of a service's accessibility, known problems and how to request alternatives.",
            },
            {
              term: "Universal Design for Learning (UDL)",
              definition: "CAST's framework of multiple means of engagement, representation, and action and expression.",
            },
          ],
          exercise: {
            type: "classify",
            title: "WCAG requirement or UDL design choice?",
            prompt: "Classify each improvement to a course. Is it needed to meet a WCAG 2.2 Level AA success criterion, or is it a UDL design choice that goes beyond conformance?",
            categories: ["WCAG 2.2 AA requirement", "UDL design choice"],
            items: [
              {
                text: "Adding captions to a prerecorded lecture",
                category: "WCAG 2.2 AA requirement",
              },
              {
                text: "Letting learners submit either an essay or a recorded explanation",
                category: "UDL design choice",
              },
              {
                text: "Giving every quiz radio group a fieldset and legend",
                category: "WCAG 2.2 AA requirement",
              },
              {
                text: "Offering a choice of case-study topic connected to learners' own interests",
                category: "UDL design choice",
              },
              {
                text: "Raising quiz instruction text from 2.85:1 to at least 4.5:1 contrast",
                category: "WCAG 2.2 AA requirement",
              },
              {
                text: "Presenting a key concept as text, a diagram and a worked example",
                category: "UDL design choice",
              },
            ],
            explain: "Captions (1.2.2), grouped and labelled controls (1.3.1, 3.3.2) and text contrast (1.4.3) are testable WCAG requirements. Choice of submission format, choice of topic and multiple representations are UDL design choices: valuable for learning, but not WCAG success criteria.",
          },
          check: [
            {
              type: "scenario",
              prompt: "Which item should come first in the remediation plan?",
              scenario: "An audit of a course found four issues: the quiz template's submit control is a div that keyboard users cannot activate, on every quiz; a decorative footer image has alt text \"footer\"; a week 9 handout lacks heading styles; and one link in an archived news item says \"read more\".",
              options: [
                "The quiz template's submit control",
                "The week 9 handout without heading styles",
                "The footer image, because it appears on every page",
                "The archived \"read more\" link, as it is quickest to fix",
              ],
              answer: 0,
              explain: "The quiz template's submit control blocks a core task for keyboard users on every quiz, and one template fix closes it everywhere.",
              feedback: [
                "Correct: it blocks a core task for keyboard users on every quiz, and one template fix closes it everywhere.",
                "A real issue, but less severe and limited to one file.",
                "It appears widely, but an extra word of alt text is a minor annoyance, not a blocker.",
                "Quick wins matter less than blockers; this is low impact in rarely used content.",
              ],
            },
            {
              type: "single",
              prompt: "Which statement best distinguishes UDL from WCAG?",
              options: [
                "UDL is the legal requirement in most countries, and WCAG is optional guidance",
                "WCAG sets testable content criteria; UDL guides flexible learning design",
                "UDL is the newer version of WCAG",
                "They are the same framework, and UDL is simply the education sector's name for WCAG",
              ],
              answer: 1,
              explain: "WCAG is a technical standard with success criteria; UDL guides pedagogical design and cannot be conformed to.",
              feedback: [
                "Laws and procurement rules usually cite WCAG, not UDL.",
                "Correct: WCAG is a technical standard with success criteria; UDL guides pedagogical design and cannot be conformed to.",
                "They come from different organisations and serve different purposes.",
                "They address different questions and complement each other.",
              ],
            },
          ],
          takeaways: [
            "Prioritise blockers on core tasks, fix at the template or component level, and assign owners, dates and verification.",
            "Involve disabled learners with fair pay, their own setups, accessible study materials and synthetic data.",
            "UDL designs flexible learning; WCAG makes content accessible. You need both, plus individual accommodations.",
          ],
          resources: [
            {
              title: "Involving Users in Evaluating Web Accessibility (W3C WAI)",
              url: "https://www.w3.org/WAI/test-evaluate/involving-users/",
              note: "Why and how to include disabled people",
            },
            {
              title: "Universal Design for Learning (CAST)",
              url: "https://www.cast.org/what-we-do/universal-design-for-learning/",
              note: "CAST's overview of UDL",
            },
          ],
        },
        {
          id: "course-summary-and-revision",
          title: "Course summary and revision",
          objectives: [
            "Recall the key ideas and techniques from each module",
            "Use a revision checklist to identify topics to review",
            "Plan your next steps in accessible educational technology",
          ],
          body: `This lesson brings the course together. Use the recap to refresh each module, the checklist to find gaps, and the self-test prompts to check you can apply the ideas rather than only recognise them.

## Module recap

**1. Why accessibility matters in digital learning.** The social model places disability in the mismatch between people and design, which gives you something to fix. Barriers can be permanent, temporary or situational, and the same fix often serves all three. Learners use screen readers, magnification, switch access, voice control, captions and keyboard-only input, and assistive technology reads the accessibility tree: role, name, state and value. WCAG 2.2 has four principles (POUR), thirteen guidelines and testable success criteria at Levels A, AA and AAA. Level AA is the usual target, and laws in many countries refer to WCAG.

**2. Perceivable.** Alt text conveys an image's purpose in context; decorative images get \`alt=""\`; charts and diagrams need a short alt plus a data table or description. Prerecorded lectures need captions and, at Level AA, audio description (1.2.5); a descriptive transcript alone meets only Level A (1.2.3). Describing visuals as you present is the cheapest way to provide description. Colour must never be the only cue. Text needs 4.5:1 contrast (3:1 for large text), calculated with relative luminance and (L1 + 0.05) / (L2 + 0.05), never rounded.

**3. Operable.** Everything works with the keyboard, focus is visible, never trapped and never fully hidden, and a skip link bypasses repeated navigation. Drag-and-drop needs a single-pointer alternative and targets need to be at least 24 by 24 CSS pixels or meet an exception. Time limits must be adjustable unless essential, and time accommodations should be stored per learner and applied automatically. Moving content needs a pause control and nothing may flash more than three times a second.

**4. Understandable and robust.** Instructions front-load the action and give numbered steps. Pages declare their language, have descriptive titles and links, and keep navigation, help and action names consistent. Forms label every control, group radio buttons with fieldset and legend, describe errors in text with suggestions, and announce status messages with \`role="status"\`. Semantic HTML and landmarks come first; ARIA adds only what HTML cannot express.

**5. Course materials, auditing and inclusive design.** Documents and slides need real headings, alt text, table headers and a correct reading order; PDFs must be tagged; maths belongs in MathML, not images. Audits combine automated tools with keyboard, screen reader and zoom tests and record findings with WCAG references and severity. Remediation plans fix blockers and templates first, with owners and verification. Disabled learners should be involved and paid. UDL complements WCAG by designing flexible learning.

## Revision checklist

Check that you can do each of these without looking back:

- Explain the social model and give a permanent, temporary and situational example
- Name the four WCAG principles and what Level AA conformance requires
- List at least four criteria new in WCAG 2.2
- Choose between informative, decorative, functional and complex alt text
- Explain the difference between captions, transcripts and audio description
- Calculate a contrast ratio and apply the 4.5:1 and 3:1 thresholds
- Test a page with the keyboard only and explain what positive tabindex does
- Decide whether a quiz time limit is essential and apply 2.2.1
- Build a labelled, grouped quiz question with an accessible error and status message
- Apply the first rule of ARIA
- Mark up a simple formula in MathML
- Record a finding with WCAG reference and severity, and prioritise a remediation plan
- Explain how UDL differs from WCAG conformance

## Self-test prompts

1. A colleague says their page "passed the checker with zero errors". What three manual tests would you still run, and why?
2. A teacher picks \`#888888\` text on a white background for quiz instructions. Calculate or estimate whether it passes, and propose a fix.
3. Your institution wants all lecture videos accessible by next term with a small budget. What would you prioritise and why?
4. Rewrite a drag-only matching activity so it meets 2.1.1 and 2.5.7.
5. Explain to a new course author, in three sentences, why \`<div role="button">\` is worse than \`<button>\`.

:::tip Check your answers
For prompt 2, \`#888888\` on white is about 3.54:1. It passes only for large text, so body text needs a darker grey such as \`#767676\` (about 4.54:1) or darker.
:::

## Where to go next

- [Interactive Quiz Authoring](#/course/interactive-quiz-authoring): design quiz questions, feedback and item banks, building on the accessible forms you made here.
- [Educational App Usability Testing](#/course/educational-app-usability-testing): plan and run usability studies with learners, including disabled participants.
- [Learning Platform Basics](#/course/learning-platform-basics): understand how the learning platforms you are making accessible are organised.
- [HTML & CSS Foundations](#/course/html-css-foundations): strengthen the semantic HTML and CSS skills behind every fix in this course.
- [UI/UX Fundamentals](#/course/uiux-fundamentals): broaden accessibility into inclusive interface and interaction design.
- [JavaScript Fundamentals](#/course/javascript-fundamentals): build the scripting skills needed for accessible interactive components.`,
          keyTerms: [
            {
              term: "Revision checklist",
              definition: "A list of skills to confirm you can perform without notes, used to target further study.",
            },
            {
              term: "Self-test prompt",
              definition: "An open question that asks you to apply a concept to a new situation.",
            },
          ],
          exercise: {
            type: "reflect",
            title: "Your first accessibility improvement",
            prompt: "Choose one real or imagined course you know well. Describe the three most serious barriers you would expect a learner to meet, the WCAG success criterion each relates to, and what you would fix first and why.",
            guidance: `A strong answer:

- names three specific barriers, such as an uncaptioned lecture, a drag-only activity or a colour-only quiz feedback
- links each to a success criterion with its number and name, for example 1.2.2 Captions (Prerecorded)
- rates severity by the impact on a core learning task, not only by conformance level
- chooses a first fix with a reason, such as "it is in the quiz template, so one change fixes every quiz"
- mentions how you would verify the fix, ideally with disabled learners`,
          },
          check: [
            {
              type: "single",
              prompt: "A course passes an automated checker with no errors. What is the most accurate conclusion?",
              options: [
                "It conforms to WCAG 2.2 Level AA",
                "Captions and alt text are accurate",
                "Detectable issues are gone, but manual checks are still needed",
                "It is accessible to learners who use assistive technology",
              ],
              answer: 2,
              explain: "Automated tools cannot judge meaning, order, accuracy or clarity, so manual checks remain essential.",
              feedback: [
                "Many criteria cannot be tested automatically.",
                "Tools cannot judge accuracy.",
                "Correct: automated tools cannot judge meaning, order, accuracy or clarity, so manual keyboard, screen reader and content checks are still required.",
                "A clean automated result says nothing about whether assistive technology users can complete their tasks.",
              ],
            },
          ],
          takeaways: [
            "Accessibility in learning combines the social model, WCAG 2.2, careful HTML, accessible media and materials, and real testing.",
            "Use the checklist and self-test prompts to find topics to revisit.",
            "Continue with quiz authoring, usability testing or HTML and CSS to deepen these skills.",
          ],
        },
      ],
      assessment: {
        passMark: 0.7,
        questions: [
          {
            type: "single",
            prompt: "Which is the most accessible primary format for a weekly reading handout in a learning platform?",
            options: [
              "A slide deck exported as images, so the layout looks identical on every device",
              "A screenshot of each handout page pasted into the platform, with a caption",
              "A scanned PDF of the printed handout",
              "An HTML page with headings, alt text and lists, plus a tagged PDF",
            ],
            answer: 3,
            explain: "HTML reflows, works with learners' own tools and carries structure; a tagged PDF can be an additional format.",
            feedback: [
              "Images of text cannot be read by screen readers, searched or resized cleanly.",
              "A caption does not replace the text; screenshots cannot be read by screen readers or reflowed.",
              "Scanned PDFs have no text for screen readers.",
              "Correct: HTML reflows, carries structure and works with learners' own tools; a tagged PDF can be an extra format.",
            ],
          },
          {
            type: "code",
            prompt: "Complete the MathML so the formula is displayed on its own line rather than inline with the text.",
            language: "html",
            code: "<math display=\"____\"><msup><mi>x</mi><mn>2</mn></msup></math>",
            accept: ["block"],
            explain: "display=\"block\" renders the formula as a block on its own line; the default is inline.",
          },
          {
            type: "multi",
            prompt: "Which details belong in a well-recorded audit finding? Select all that apply.",
            options: [
              "The learner ID of each person affected, to follow up",
              "A severity rating based on impact",
              "The WCAG success criterion and level",
              "Steps to reproduce and who is affected",
              "The automated checker's overall score for the page",
            ],
            answers: [1, 2, 3],
            explain: "Findings need a criterion, severity, reproduction steps, impact, fix and status. Identifiers or medical details about learners do not belong in them, and a page-level score does not describe a barrier.",
            feedback: [
              "Incorrect. Findings describe barriers, not people; learner identifiers are personal data the fix does not need, and follow-up belongs in a separate, protected process.",
              "Correct: severity based on impact sets the order of fixes.",
              "Correct: the criterion and level link the finding to the standard you are auditing against.",
              "Correct: reproduction steps let someone confirm the fix, and the affected groups show the impact.",
              "Incorrect. An overall score does not describe this barrier or how to fix it.",
            ],
          },
          {
            type: "order",
            prompt: "Put the five steps of WCAG-EM in order.",
            items: [
              "Define the scope of the evaluation",
              "Explore the product",
              "Select a representative sample",
              "Evaluate the selected sample",
              "Report the evaluation findings",
            ],
            explain: "WCAG-EM moves from scope to exploration, sampling, evaluation and reporting.",
          },
          {
            type: "scenario",
            prompt: "What is the best plan?",
            scenario: "You have found the same missing form labels on the quiz pages of all 12 modules. Each module is maintained by a different author, but all quiz pages are generated from one platform template.",
            options: [
              "Fix the template, then retest sample pages",
              "Ask each of the 12 authors to fix their own quiz pages",
              "Add the issue to the accessibility statement and plan to fix it next year",
              "Turn off the quizzes until all 12 authors have fixed their pages",
            ],
            answer: 0,
            explain: "Fixing at the source closes the finding across every module at once; retesting a sample verifies it.",
            feedback: [
              "Correct: fixing the shared template closes the finding in every module at once, and a sample retest verifies it.",
              "Slow and inconsistent; the cause is the template.",
              "Statements disclose problems; they do not fix them, and a year is a long wait when one fix is available.",
              "Removing assessment is disproportionate, and the authors cannot fix a problem that lives in the template.",
            ],
          },
          {
            type: "single",
            prompt: "Which practice is appropriate when involving disabled learners in testing a course?",
            options: [
              "Testing only with non-disabled staff using a screen reader for the first time",
              "Paying participants and letting them use their own assistive technology",
              "Using real learners' grades as test data so it feels realistic",
              "Asking participants to share their medical diagnosis",
            ],
            answer: 1,
            explain: "Fair pay and participants' own setups produce realistic findings and respect their expertise.",
            feedback: [
              "Novice screen reader use by staff does not represent experienced users.",
              "Correct: fair pay respects participants' expertise, and their own setups produce realistic findings.",
              "Use synthetic data, never real learners' records.",
              "Unnecessary and intrusive; ask about tools and settings instead.",
            ],
          },
          {
            type: "short",
            prompt: "A colleague says: \"Our course follows UDL, so we don't need to worry about WCAG.\" Write a short response.",
            modelAnswer: "UDL and WCAG do different jobs. UDL is a framework for designing flexible learning, with multiple means of engagement, representation, and action and expression. WCAG is a technical standard with testable success criteria that make content perceivable, operable, understandable and robust. Offering several formats does not help a learner if each format has barriers, such as a podcast with no transcript or an uploader that keyboard users cannot operate. The course needs accessible components (WCAG), flexible design (UDL) and individual accommodations for needs nobody anticipated.",
            keyPoints: [
              "UDL is a pedagogical design framework; WCAG is a testable technical standard",
              "Multiple options do not help if each option has barriers",
              "Give an example such as a podcast without a transcript",
              "Courses need both, plus individual accommodations",
            ],
          },
        ],
      },
    },
  ],
  project: {
    title: "Audit and remediate a course page",
    brief: `Riverside Online Academy is a fictional college. Its "Introduction to Ecology" course has had complaints from learners (all synthetic) who could not complete week 3. You have been asked to audit the week 3 lesson page, fix it and write an audit report with a remediation plan.

Here is the current page. It is entirely fictional and contains no real learner data.

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Page</title>
  <style>
    .note { color: #999999; }
    a:focus, button:focus, input:focus { outline: none; }
    .error { border: 2px solid red; }
  </style>
</head>
<body>
  <div class="top">
    <a href="/"><img src="logo.png"></a>
    <div class="nav">
      <span onclick="go('/home')">Home</span>
      <span onclick="go('/modules')">Modules</span>
      <span onclick="go('/help')" tabindex="2">Help</span>
    </div>
  </div>
  <img src="banner-leaves.jpg" alt="banner-leaves.jpg">
  <h1>Week 3: Food webs</h1>
  <h3>Watch the lecture</h3>
  <video src="week3.mp4" autoplay></video>
  <p class="note">The transcript is available <a href="week3-transcript.html">here</a>.</p>
  <h3>Population data</h3>
  <img src="population-chart.png" alt="chart">
  <h3>Activity: build a food chain</h3>
  <p>Drag the organisms into the correct order.</p>
  <ul id="food-chain" draggable="true">
    <li>Fox</li><li>Grass</li><li>Rabbit</li>
  </ul>
  <h3>Quiz (you have 5 minutes)</h3>
  <p>What does a producer do?</p>
  <input type="radio" name="q1" id="q1-a"> Eats other organisms
  <input type="radio" name="q1" id="q1-b"> Makes its own food from sunlight
  <input type="text" id="learner-id" class="error" placeholder="Learner ID">
  <div class="submit" onclick="submitQuiz()">Submit</div>
  <button class="icon-help"><img src="question-mark.svg"></button>
</body>
</html>
\`\`\`

The chart shows a synthetic population survey: rabbits 120 in year 1, 95 in year 2 and 60 in year 3; foxes 8, 11 and 14 over the same years. The quiz timer cannot be paused or extended, and speed is not what the quiz measures.

No image, video or transcript files are provided, so the page will show broken media. That is expected. Write a short sample \`captions.vtt\` and transcript yourself (three or four cues about food webs are enough) and link them from your page. You are assessed on the markup and the text alternatives, not on the recording.

Produce three deliverables:

1. **An audit report** listing every finding with an id, the WCAG 2.2 success criterion (number, name and level), a severity rating (critical, high, medium or low, with the definitions from this course), the impact on learners and a recommended fix. Note which findings an automated tool would catch and which needed manual checks. A link that makes sense only with its sentence, such as "here", can pass 2.4.4: if you report it, cite 2.4.9 Link Purpose (Link Only), Level AAA, and label it best practice.
2. **A remediated HTML page** that fixes every finding, using semantic HTML first and ARIA only where needed.
3. **A remediation plan** that groups the fixes, orders them by priority, assigns an owner role, effort and target, and says how each will be verified. Include at least two UDL opportunities beyond conformance.

Use only synthetic data throughout. If you test with other people, do not record any personal or medical information about them.`,
    requirements: [
      "The audit report lists at least 12 distinct findings, each with a WCAG 2.2 success criterion number, name and level, a severity rating and a recommended fix",
      "Every finding is marked as detectable by an automated tool or requiring a manual check",
      "The remediated page declares lang=\"en\", has a descriptive title, a skip link, header/nav/main/footer landmarks and a heading outline with one h1 and no skipped levels",
      "Every image in the remediated page has appropriate alt (empty for decorative), and the population chart has a data table with column headers",
      "The video has controls, no autoplay, a captions track and a descriptively linked transcript",
      "The quiz uses a fieldset and legend, labelled radio buttons, a labelled learner ID field with a text error linked by aria-describedby, a role=\"status\" region and a native submit button",
      "The food chain activity can be completed with the keyboard and a single pointer without dragging",
      "All text meets 4.5:1 contrast, verified with your contrast function or an equivalent calculation, and focus is visible on every interactive element",
      "The remediation plan prioritises blockers on core tasks, fixes at template level where possible and states owner, effort, target and verification method for each item",
    ],
    milestones: [
      {
        id: "automated-and-manual-audit",
        title: "Run automated and manual checks",
        description: "Run an automated checker on the page, then keyboard, screen reader (if available) and 400% zoom smoke tests.",
        checks: [
          "You have a list of issues from the automated tool",
          "You have completed the quiz using only the keyboard, or recorded exactly where you were blocked",
          "You have listed issues the tool did not report, such as the vague link text and the timer",
        ],
      },
      {
        id: "findings-report",
        title: "Write the findings",
        description: "Record each finding with id, success criterion, level, severity, impact and fix, then sort them by priority.",
        checks: [
          "At least 12 findings, each with a criterion number and name",
          "Every finding has a severity using the course's definitions",
          "Findings are sorted by severity and then level, for example with your prioritise function",
        ],
      },
      {
        id: "remediated-page",
        title: "Build the remediated page",
        description: "Rewrite the page with semantic HTML, accessible media, an accessible chart, a keyboard-operable activity and an accessible quiz.",
        checks: [
          "The page passes your automated checker with no errors",
          "You can complete every task on the page with the keyboard alone and always see focus",
          "Every colour pair you changed passes your contrast function or a contrast checker",
        ],
      },
      {
        id: "remediation-plan",
        title: "Write the remediation plan",
        description: "Group fixes, assign owners and targets, describe verification, and add UDL opportunities.",
        checks: [
          "Template-level fixes are identified separately from page-level ones",
          "Every plan item has an owner role, effort estimate, target and verification method",
          "At least two UDL opportunities are described and clearly labelled as beyond conformance",
        ],
      },
      {
        id: "retest",
        title: "Retest and close findings",
        description: "Retest the remediated page against each finding and record the result.",
        checks: [
          "Each finding is marked fixed and verified, with the method used",
          "Any remaining issue is explained with a workaround and a planned date",
        ],
      },
    ],
    testCases: [
      {
        name: "Keyboard-only quiz completion",
        steps: "Load the remediated page, press Tab once, follow the skip link, then answer the quiz and submit using only the keyboard.",
        expected: "The skip link appears on first Tab and moves to the main content; focus is visible at every stop; radio buttons are chosen with arrow keys; the native submit button responds to Enter.",
      },
      {
        name: "Screen reader announcement of the quiz",
        steps: "With a screen reader, tab to the first radio button and then to the learner ID field after triggering the error.",
        expected: "The legend is announced with the options, each option has its label, and the learner ID field is announced with its label, as invalid, with the error text and expected format.",
      },
      {
        name: "Food chain without dragging",
        steps: "Reorder the food chain using only the keyboard, then using only single clicks or taps.",
        expected: "Move up and Move down buttons (or an equivalent) reorder the items in both cases, and the new position is announced through a status message. The worked script in the keyboard lesson does this; if you do not write JavaScript, a markup prototype with a written behaviour spec (what moves, where focus goes, what is announced) is accepted.",
      },
      {
        name: "Contrast of the transcript note",
        steps: "Run your contrastRatio function, or a contrast checker if you did not do the coding extension, on the note's new text colour and its background.",
        expected: "The ratio is at least 4.5:1; the original #999999 on white (about 2.85:1) is listed as a finding.",
      },
      {
        name: "Chart alternative",
        steps: "Inspect the population chart with a screen reader or the accessibility tree.",
        expected: "The image has a short alt summarising the trend, and a table with column headers gives every value for rabbits and foxes in years 1 to 3.",
      },
      {
        name: "Timer accommodation",
        steps: "Review the quiz timing design in the plan or prototype.",
        expected: "The time limit can be turned off or adjusted by at least ten times before it starts, or extended with warning, and stored learner accommodations apply automatically.",
      },
    ],
    rubric: [
      {
        criterion: "Audit coverage and accuracy",
        levels: {
          excellent: "Finds 15 or more genuine issues, each mapped to the correct success criterion and level, with automated versus manual detection noted accurately.",
          proficient: "Finds at least 12 genuine issues with mostly correct criteria and levels.",
          developing: "Finds fewer than 12 issues or maps several to the wrong criteria.",
        },
      },
      {
        criterion: "Severity and prioritisation",
        levels: {
          excellent: "Severity reflects impact on core learning tasks, is applied consistently and drives a clear priority order.",
          proficient: "Severity is mostly reasonable and the order puts blockers first.",
          developing: "Severity is missing, inconsistent or follows conformance level only.",
        },
      },
      {
        criterion: "Quality of the remediated HTML",
        levels: {
          excellent: "Uses semantic HTML and landmarks throughout, ARIA only where needed and correct; every task works by keyboard with visible focus.",
          proficient: "Fixes nearly all findings with semantic HTML; minor ARIA or structure issues remain.",
          developing: "Several findings remain or fixes rely on ARIA over native elements.",
        },
      },
      {
        criterion: "Media, images and contrast",
        levels: {
          excellent: "Alt text is purposeful, the chart has a complete data table, video has captions and transcript, and every colour pair is verified by calculation.",
          proficient: "Most alternatives are in place and contrast is fixed, with small gaps.",
          developing: "Alt text is generic, the chart lacks data, or contrast is unverified.",
        },
      },
      {
        criterion: "Remediation plan",
        levels: {
          excellent: "Groups fixes by source, assigns owner roles, effort, targets and verification, and includes realistic interim workarounds.",
          proficient: "Has owners, targets and verification for most items.",
          developing: "Lists fixes without priorities, owners or verification.",
        },
      },
      {
        criterion: "Inclusive design and ethics",
        levels: {
          excellent: "Proposes well-reasoned UDL opportunities distinct from conformance, uses only synthetic data and describes respectful involvement of disabled learners.",
          proficient: "Includes UDL opportunities and synthetic data.",
          developing: "Confuses UDL with conformance or includes real personal data.",
        },
      },
    ],
    estimatedMinutes: 270,
    stretch: [
      "Write a short accessibility statement for the page, listing any known remaining issues and how learners can request alternatives",
      "Turn your contrast function into a small command-line or browser tool that checks every colour pair in a theme file",
      "Mark up one formula from an ecology model, such as a population growth equation, in MathML",
      "Run a short think-aloud session with a screen reader user (with consent and fair pay) and add their findings to the report",
    ],
  },
  final: {
    passMark: 0.7,
    questions: [
      {
        type: "scenario",
        prompt: "Which response reflects the social model of disability?",
        scenario: "learner-0107 (synthetic) has a broken wrist and cannot complete a drag-and-drop activity that counts towards their grade.",
        options: [
          "Excuse the learner from the activity and reweight their other grades",
          "Ask the learner to complete it later, once their wrist has healed",
          "Add keyboard and single-pointer alternatives to dragging",
          "Let a classmate do the dragging while the learner gives directions",
        ],
        answer: 2,
        explain: "The barrier is the drag-only design; changing the design removes it for this learner and others.",
        feedback: [
          "This removes the learning opportunity instead of the barrier.",
          "This delays learning and leaves the design problem in place for others.",
          "Correct: the barrier is the drag-only design, and alternatives remove it for this learner and others.",
          "The learner should be able to work independently, and the drag-only barrier remains.",
        ],
      },
      {
        type: "single",
        prompt: "What does a screen reader rely on to announce \"Submit quiz, button\"?",
        options: [
          "The button's id attribute, such as submit-quiz",
          "The CSS class name, such as .submit-button",
          "The button's colour and the icon drawn inside it",
          "The accessibility tree's role and name",
        ],
        answer: 3,
        explain: "The browser exposes role and accessible name through the accessibility tree.",
        feedback: [
          "An id serves scripts and styles; it is not announced as a name or role.",
          "Class names are not exposed to assistive technology.",
          "Colour and drawn icons are not exposed as a role or name.",
          "Correct: the browser exposes role and accessible name through the accessibility tree, which the screen reader reads.",
        ],
      },
      {
        type: "multi",
        prompt: "Which success criteria were added in WCAG 2.2? Select all that apply.",
        options: [
          "1.4.3 Contrast (Minimum)",
          "2.4.11 Focus Not Obscured (Minimum)",
          "2.5.8 Target Size (Minimum)",
          "3.3.7 Redundant Entry",
        ],
        answers: [1, 2, 3],
        explain: "Target Size (Minimum), Redundant Entry and Focus Not Obscured (Minimum) are new in 2.2; Contrast (Minimum) dates from earlier versions.",
        feedback: [
          "1.4.3 was already in WCAG 2.0.",
          "Correct: Focus Not Obscured (Minimum) is new in WCAG 2.2, at Level AA.",
          "Correct: Target Size (Minimum) is new in WCAG 2.2, at Level AA.",
          "Correct: Redundant Entry is new in WCAG 2.2, at Level A.",
        ],
      },
      {
        type: "fill",
        prompt: "The four WCAG principles are Perceivable, Operable, Understandable and ____.",
        accept: ["Robust"],
        explain: "Together they spell POUR.",
      },
      {
        type: "single",
        prompt: "A custom score slider can be set by dragging its handle or with the arrow keys. Pointer users have no way to set it without dragging. Which criterion does this fail?",
        options: [
          "2.5.7 Dragging Movements",
          "2.1.1 Keyboard",
          "2.4.7 Focus Visible",
          "2.5.8 Target Size (Minimum)",
        ],
        answer: 0,
        explain: "2.5.7 asks for a single-pointer way to do the job without dragging. Keyboard support meets 2.1.1 but does not help a pointer user who cannot drag.",
        feedback: [
          "Correct: pointer users need a way without dragging, such as plus and minus buttons.",
          "The arrow keys already operate the slider, so this keyboard requirement is met.",
          "Nothing in the description says the focus indicator is hidden.",
          "Target size concerns how big the handle is, not whether it must be dragged.",
        ],
      },
      {
        type: "single",
        prompt: "A recorded lab demonstration has no narration of what happens on screen. Which WCAG Level AA criterion requires audio description?",
        options: [
          "1.4.1 Use of Color",
          "1.2.5 Audio Description (Prerecorded)",
          "1.2.2 Captions (Prerecorded)",
          "2.2.2 Pause, Stop, Hide",
        ],
        answer: 1,
        explain: "1.2.5 requires audio description for prerecorded video at Level AA.",
        feedback: [
          "Use of Color concerns colour cues, not media.",
          "Correct: 1.2.5 requires audio description for prerecorded video at Level AA.",
          "Captions convey audio, not visuals.",
          "Pause, Stop, Hide concerns moving content.",
        ],
      },
      {
        type: "code",
        prompt: "Complete the linearisation step of the WCAG relative-luminance formula.",
        language: "javascript",
        code: "const lin = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** ____;",
        accept: ["2.4"],
        explain: "Channels above the threshold are linearised with ((c + 0.055) / 1.055) raised to the power 2.4.",
      },
      {
        type: "single",
        prompt: "Which of these links fails 2.4.4 Link Purpose (In Context)?",
        options: [
          "\"here\" in the sentence \"The week 3 transcript is available here\"",
          "\"PDF\" in a table row whose header cell reads \"Week 3 lab manual\"",
          "\"Read more\" alone in its own paragraph, under a decorative banner",
          "\"Rubric\" in a list item that reads \"Week 2 marking: Rubric\"",
        ],
        answer: 2,
        explain: "At Level A the surrounding sentence, table headers or list item can supply a link's purpose. A lone \"Read more\" has no such context.",
        feedback: [
          "The sentence says what the link opens, so it passes at Level A.",
          "The row header supplies the purpose of a link in a table cell.",
          "Correct: nothing in the link, its paragraph or a list or table says what it opens.",
          "The list item text supplies the purpose.",
        ],
      },
      {
        type: "debug",
        prompt: "Which line stops keyboard users from operating the quiz?",
        language: "html",
        code: `<a class="skip-link" href="#main">Skip to main content</a>
<main id="main">
  <h1>Week 5 quiz</h1>
  <div class="submit" onclick="submitQuiz()">Submit answers</div>
</main>`,
        answerLine: 4,
        fix: "  <button type=\"button\" onclick=\"submitQuiz()\">Submit answers</button>",
        explain: "A div with onclick is not focusable or keyboard operable; a native button is.",
      },
      {
        type: "scenario",
        prompt: "Which design best meets 2.2.1 Timing Adjustable?",
        scenario: "A course site signs learners out after 15 minutes without a page load. On the essay assignment page, typing does not count as activity, so a learner who writes slowly with a switch device is signed out mid-essay. The site owner wants to keep a time-out for security.",
        options: [
          "Save the draft on the server, then sign learners out at 15 minutes with no warning",
          "Show a countdown clock on the page so that learners can plan around the 15 minutes",
          "Raise the time-out to 60 minutes on every page so that most essays can be finished",
          "Warn two minutes before sign-out and let one key press extend it, as often as needed",
        ],
        answer: 3,
        explain: "A session time-out is a time limit. One way to meet 2.2.1 is to warn the learner, give at least 20 seconds to extend the limit with a simple action, and allow at least ten extensions. Saving the draft as well is good practice.",
        feedback: [
          "Saving the draft limits the damage, but the learner still cannot turn off, adjust or extend the limit.",
          "A clock makes the limit visible, but it gives the learner no way to change it.",
          "A longer fixed limit is still not adjustable, and may still be too short for some learners.",
          "Correct: a warning, enough time to respond and a simple, repeatable extension meet 2.2.1 while the time-out stays in place.",
        ],
      },
      {
        type: "multi",
        prompt: "Which elements does an accessible radio-button quiz question need? Select all that apply.",
        options: [
          "A fieldset",
          "A placeholder on each radio button",
          "A label linked to each radio button",
          "A legend containing the question",
        ],
        answers: [0, 2, 3],
        explain: "Fieldset and legend group and name the question; labels name each option. Radio buttons do not use the placeholder attribute.",
        feedback: [
          "Correct: the fieldset groups the radio buttons as one question.",
          "Radio buttons do not take a placeholder, and a placeholder is never a substitute for a label.",
          "Correct: each option needs its own label so it is announced and clickable.",
          "Correct: the legend names the group, so the question is read with the options.",
        ],
      },
      {
        type: "scenario",
        prompt: "Which entry maps the autoplay problem correctly?",
        scenario: "An audit of a course page finds `<video src=\"week5.mp4\" autoplay></video>`. The recording is a 12-minute narrated lecture, and the page offers no way to pause it or change its volume.",
        options: [
          "1.4.2 Audio Control (A): sound starts by itself with no way to stop it",
          "2.3.1 Three Flashes (A): moving pictures start without being asked for",
          "3.2.1 On Focus (A): playback starts before the learner chooses it",
          "1.2.2 Captions (Prerecorded) (A): the sound starts before captions show",
        ],
        answer: 0,
        explain: "1.4.2 covers audio that plays automatically for more than three seconds without a way to pause, stop or separately control it.",
        feedback: [
          "Correct: the narration runs far longer than three seconds and cannot be paused or turned down.",
          "2.3.1 is about flashing more than three times in a second, not about autoplay.",
          "3.2.1 is about a change of context when an element receives focus. Nothing here depends on focus.",
          "1.2.2 asks for captions to exist. It does not govern when playback starts.",
        ],
      },
      {
        type: "order",
        prompt: "Order these remediation items from highest to lowest priority.",
        items: [
          "Quiz template submit control cannot be used by keyboard (all quizzes)",
          "Week 3 lecture has uncorrected automatic captions",
          "Course handout uses bold text instead of heading styles",
          "Decorative footer image has alt text \"footer\"",
        ],
        explain: "Blockers on core tasks across the course come first, then barriers to core content, then structural problems in materials, then minor noise.",
      },
      {
        type: "single",
        prompt: "Which statement about UDL is accurate?",
        options: [
          "UDL is a W3C standard that replaces WCAG for learning platforms",
          "UDL, from CAST, is a framework for designing flexible learning for all",
          "UDL applies only to learners who have disclosed a disability to the school",
          "A course conforms to UDL once it passes an automated accessibility checker",
        ],
        answer: 1,
        explain: "UDL is CAST's design framework for all learners; it complements, not replaces, WCAG.",
        feedback: [
          "UDL is from CAST and is not a technical standard.",
          "Correct: UDL is CAST's design framework for the full range of learners; it complements WCAG rather than replacing it.",
          "UDL is designed for the full range of learners.",
          "UDL cannot be checked automatically or conformed to.",
        ],
      },
    ],
  },
};

/*
 * Structured learning pathways. Courses that are still in development appear
 * in a pathway as "coming soon" steps; progress counts published steps only.
 */
export const PATHWAYS = [
  {
    id: "software-developer",
    title: "Become a Software Developer",
    tagline: "Programming foundations through to shipping tested, version-controlled software.",
    outcome: "You can design, build, test and publish small applications, and work in a team codebase.",
    courses: ["programming-fundamentals", "javascript-fundamentals", "html-css-foundations", "git-and-github", "testing-debugging", "ai-assisted-development", "technical-documentation"],
  },
  {
    id: "understand-ai",
    title: "Understand Artificial Intelligence",
    tagline: "What AI is, how language models work, and how to use them critically.",
    outcome: "You can explain how modern AI systems are built and evaluated, and use them with judgement.",
    courses: ["intro-to-ai", "llms-explained", "prompt-engineering-fundamentals", "ai-safety-ethics", "generative-ai-fundamentals"],
  },
  {
    id: "first-app",
    title: "Build Your First App",
    tagline: "The shortest path from zero to a working, published web app.",
    outcome: "You have built and published a small interactive web application you understand.",
    courses: ["html-css-foundations", "javascript-fundamentals", "git-and-github", "ai-assisted-development"],
  },
  {
    id: "full-stack-web",
    title: "Learn Full-Stack Web Development",
    tagline: "Front end, back end, data and deployment — the whole web stack.",
    outcome: "You can build a web application with a database-backed API and deploy it.",
    courses: ["html-css-foundations", "javascript-fundamentals", "databases-sql", "modern-frontend", "backend-apis", "cybersecurity-fundamentals", "cloud-deployment"],
  },
  {
    id: "cs-foundations",
    title: "Foundations of Computer Science",
    tagline: "The durable ideas that make you a stronger engineer in any language.",
    outcome: "You can reason about efficiency, data and security from first principles.",
    courses: ["programming-fundamentals", "python-for-beginners", "algorithms-data-structures", "databases-sql", "cybersecurity-fundamentals", "cs-fundamentals", "computer-networks"],
  },
  {
    id: "educational-technology",
    title: "Build Educational Technology",
    tagline: "Learning platforms, accessible content, learning data, standards and responsible adaptive tools.",
    outcome: "You can design, build, test and evaluate an accessible, privacy-aware educational tool and run an ethical pilot with it.",
    courses: [
      "learning-platform-basics",
      "digital-classroom-accessibility",
      "interactive-quiz-authoring",
      "learning-event-data-models",
      "gradebook-workflow-design",
      "learning-content-interoperability",
      "educational-app-usability-testing",
      "adaptive-learning-prototype-design",
      "privacy-aware-learning-analytics",
      "build-an-educational-tool-pilot",
    ],
  },
  {
    id: "learning-science",
    title: "Apply the Science of Learning",
    tagline: "How memory, attention and motivation work, and how to design practice, feedback and lessons around them.",
    outcome: "You can design, teach and evaluate a lesson whose choices rest on evidence you can name and judge.",
    courses: ["memory-and-retrieval-basics", "attention-and-cognitive-load", "motivation-and-learner-agency", "designing-practice-activities", "feedback-that-improves-learning", "spaced-practice-planning", "misconception-diagnosis", "learning-transfer-research", "evaluating-learning-interventions", "design-an-evidence-informed-lesson"],
  },
  {
    id: "learning-community-leadership",
    title: "Lead a Learning Community",
    tagline: "Welcome, guide, mentor and sustain learners, judged by what they learn rather than by screen time.",
    outcome: "You can plan, launch and sustain a supportive learning club with clear guidelines, safeguarding, mentoring and honest measures of success.",
    courses: [
      "welcoming-new-learners",
      "study-group-agreements",
      "peer-mentor-program-basics",
      "community-challenge-design",
      "learner-showcase-organization",
      "study-group-conflict-resolution",
      "community-knowledge-sharing",
      "healthy-participation-metrics",
      "scaling-mentor-communities",
      "launch-supportive-learning-club",
    ],
  },
];
export const PATHWAY_BY_ID = new Map(PATHWAYS.map((p) => [p.id, p]));

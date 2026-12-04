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
    id: "teaching-facilitation",
    title: "Teach and Facilitate Learning",
    tagline: "Clear explanations, good questions, well-run workshops and inclusive, safe groups, through to leading project-based learning.",
    outcome: "You can plan, facilitate and evaluate inclusive learning sessions in person and online, train other facilitators, and lead a complete project-based learning session.",
    courses: [
      "explaining-concepts-with-examples",
      "asking-better-teaching-questions",
      "running-a-beginner-workshop",
      "peer-instruction-techniques",
      "supporting-struggling-learners",
      "online-classroom-facilitation",
      "inclusive-group-learning",
      "mentor-feedback-calibration",
      "facilitator-training-program-design",
      "lead-a-project-based-learning-session",
    ],
  },
];
export const PATHWAY_BY_ID = new Map(PATHWAYS.map((p) => [p.id, p]));

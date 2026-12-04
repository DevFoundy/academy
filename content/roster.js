/*
 * Every course ID in the planned library (published or not). Used so courses
 * can declare prerequisites on courses that are still being written.
 * Adding a course: add its ID here, then either a file in content/courses/
 * or an outline in content/drafts.js.
 */
export const ROSTER = [
  // School A — Artificial Intelligence
  "intro-to-ai", "generative-ai-fundamentals", "prompt-engineering-fundamentals", "advanced-prompt-engineering",
  "llms-explained", "ai-agents-automation", "building-with-ai-apis", "ai-safety-ethics", "ai-assisted-development",
  // School B — Programming and Software Development
  "programming-fundamentals", "python-for-beginners", "intermediate-python", "javascript-fundamentals",
  "typescript-app-development", "html-css-foundations", "modern-frontend", "backend-apis", "git-and-github", "testing-debugging",
  // School C — Computer Science and Engineering
  "cs-fundamentals", "algorithms-data-structures", "databases-sql", "computer-networks", "cybersecurity-fundamentals", "cloud-deployment",
  // School D — Creative Technology
  "uiux-fundamentals", "websites-from-scratch", "game-dev-fundamentals", "digital-product-design",
  // School E — Professional Development
  "career-foundations", "launching-software-products", "technical-documentation", "open-source-collaboration",
  // School F — Education & Learning Design (DFA-0751–0800; each track appends its own IDs below)
  // Educational Technology (DFA-0781–0790)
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
  // Teaching & Facilitation (DFA-0771–0780)
  "explaining-concepts-with-examples",
  "running-a-beginner-workshop",
  "asking-better-teaching-questions",
  "inclusive-group-learning",
  "online-classroom-facilitation",
  "peer-instruction-techniques",
  "supporting-struggling-learners",
  "facilitator-training-program-design",
  "mentor-feedback-calibration",
  "lead-a-project-based-learning-session",
];

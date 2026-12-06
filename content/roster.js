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
  // Learning Science (DFA-0751–0760)
  "memory-and-retrieval-basics",
  "attention-and-cognitive-load",
  "motivation-and-learner-agency",
  "designing-practice-activities",
  "feedback-that-improves-learning",
  "spaced-practice-planning",
  "misconception-diagnosis",
  "learning-transfer-research",
  "evaluating-learning-interventions",
  "design-an-evidence-informed-lesson",
  // Instructional Design (DFA-0761–0770)
  "writing-measurable-learning-outcomes",
  "lesson-storyboarding",
  "aligning-practice-and-assessment",
  "blended-learning-journeys",
  "microlearning-production",
  "scenario-based-learning-design",
  "interactive-tutorial-authoring",
  "curriculum-mapping-studio",
  "instructional-quality-reviews",
  "create-a-complete-mini-course",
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
  "asking-better-teaching-questions",
  "running-a-beginner-workshop",
  "peer-instruction-techniques",
  "supporting-struggling-learners",
  "online-classroom-facilitation",
  "inclusive-group-learning",
  "mentor-feedback-calibration",
  "facilitator-training-program-design",
  "lead-a-project-based-learning-session",
  // Learning Community Leadership (DFA-0791–0800)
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
];

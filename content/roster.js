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
  "html-css-foundations", "backend-apis", "git-and-github", "testing-debugging",
  // Software Engineering track
  "object-oriented-design-patterns", "clean-architecture-maintainable-code", "refactoring-legacy-code",
  // School C — Computer Science and Engineering
  "cs-fundamentals", "algorithms-data-structures", "databases-sql", "computer-networks", "cybersecurity-fundamentals", "cloud-deployment",
  // Software Engineering track
  "software-architecture-system-design",
  // Cybersecurity track (School C)
  "secure-software-development", "applied-cryptography-fundamentals", "digital-forensics-incident-response",
  // Core Computer Science expansion (draft courses)
  "operating-systems-fundamentals", "compilers-interpreters", "advanced-algorithms-data-structures",
  // DevOps track (courses/devops-expansion)
  "linux-command-line", "docker-containerisation", "cicd-github-actions",
  // Mathematics track (School C; draft pending academic review)
  "discrete-mathematics", "linear-algebra-for-computing-and-ai", "probability-and-statistics-for-cs", "calculus-for-machine-learning",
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
  // December 2026 expansion (AI, frontend, data science)
  "llm-evaluation-observability", "model-context-protocol", "retrieval-augmented-generation", "advanced-react-state-management", "typescript-professional-development", "uiux-design-systems", "web-accessibility-performance", "data-engineering-fundamentals", "data-visualisation-eda", "machine-learning-engineering", "neural-networks-deep-learning",
  // Backend & Cloud track (Schools B and C; unpublished drafts until reviewed)
  "cloudflare-workers-edge",
  "firebase-app-development",
  "postgresql-engineering",
  "rest-api-design",
  // School D — Creative Technology: Game Development track (drafts; see docs/course-production/game-development.md)
  "godot-game-development",
  "unity-game-development-csharp",
  "threejs-interactive-3d-web",
  "game-design-gameplay-programming",
];

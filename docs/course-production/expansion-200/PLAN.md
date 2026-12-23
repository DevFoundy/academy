# Curriculum plan: 200 published courses

## Verified baseline (2026-12-23)

| | Published | Planned | Lessons | Assessments | Questions | Hours |
|---|---|---|---|---|---|---|
| Live site (`origin/main` 44d36f6) | 73 | 16 | 1,411 | 512 | 6,368 | 1,049 |
| Academy 3.0 (`feat/next-gen-platform` a7fb169), the base of this branch | 73 | 16 | 1,419 | 512 | 6,434 | 1,132 |

## Step 1: finished but unmerged courses (30)

Merged from six branches: Backend & Cloud (4), Core Computer Science (4), DevOps (4), Game Development (4), Mathematics (4), and Teaching & Facilitation (10, PR 12). Two of them (`computer-networks`, `open-source-collaboration`) complete courses from the "in development" list. This gives 103.

## Step 2: the remaining planned courses (14) gives 117

`generative-ai-fundamentals`, `advanced-prompt-engineering`, `building-with-ai-apis`, `ai-safety-ethics`, `intermediate-python`, `backend-apis`, `testing-debugging`, `cs-fundamentals`, `cloud-deployment`, `websites-from-scratch`, `game-dev-fundamentals`, `digital-product-design`, `career-foundations`, `launching-software-products`

## Step 3: new courses (96 candidates; 83 needed)

Requested titles already covered by an existing course are not written again:

| Requested | Already covered by |
|---|---|
| Firebase Application Development | `firebase-app-development` |
| Linux Fundamentals | `linux-command-line` |
| Docker | `docker-containerisation` |
| GitHub Actions | `cicd-github-actions` |
| Cloudflare Workers and Pages | `cloudflare-workers-edge` |
| Operating Systems | `operating-systems-fundamentals` |
| Compiler Design | `compilers-interpreters` |
| Discrete Mathematics | `discrete-mathematics` |
| Linear Algebra for Developers | `linear-algebra-for-computing-and-ai` |
| Probability and Statistics | `probability-and-statistics-for-cs` |
| Unity, Godot, Three.js Development | `unity-game-development-csharp`, `godot-game-development`, `threejs-interactive-3d-web` |
| Mathematical Foundations of Machine Learning | `calculus-for-machine-learning` with the two maths courses above |
| Infrastructure as Code; Terraform Fundamentals | merged into one course, `infrastructure-as-code-terraform` |

Ids by area (school, then ids):

- **Programming** (`programming`): `c-programming`, `modern-cpp`, `java-programming`, `csharp-development`, `rust-programming`, `go-programming`, `swift-programming`, `kotlin-programming`, `lua-programming`, `luau-roblox-scripting`, `php-development`, `ruby-programming`, `dart-programming`, `r-programming`, `bash-shell-scripting`, `advanced-python`, `functional-programming`, `concurrent-async-programming`, `regular-expressions`, `programming-language-internals`
- **AI** (`ai`): `transformer-architecture`, `local-llm-deployment`, `model-fine-tuning`, `computer-vision`, `natural-language-processing`, `reinforcement-learning-fundamentals`, `multi-agent-systems`, `ai-workflow-automation`, `ai-inference-optimization`, `embeddings-vector-databases`, `speech-recognition-synthesis`, `multimodal-ai-applications`, `ai-security-privacy`, `ai-educational-tools`
- **Web and mobile** (`programming`): `nextjs-development`, `vuejs-development`, `svelte-development`, `tailwind-css`, `nodejs-development`, `expressjs`, `fastapi`, `django`, `realtime-websockets`, `progressive-web-apps`, `flutter-development`, `react-native`, `ios-development`, `android-development`
- **Cloud and DevOps** (`cs`): `linux-system-administration`, `kubernetes`, `infrastructure-as-code-terraform`, `monitoring-observability`, `site-reliability-engineering`, `database-administration`, `backup-disaster-recovery`
- **Computer science and mathematics** (`cs`): `distributed-systems`, `computer-architecture`, `computational-thinking`, `numerical-computing`, `graph-theory`, `parallel-computing`, `database-internals`
- **Game development** (`creative`): `roblox-studio-development`, `unreal-engine-fundamentals`, `multiplayer-game-networking`, `game-ui-ux`, `game-physics-simulation`, `procedural-generation`, `game-optimization-testing`
- **Creative technology** (`creative`): `blender-fundamentals`, `3d-modelling`, `2d-animation`, `motion-graphics`, `digital-audio-production`, `music-technology-midi`, `video-editing`, `digital-illustration`, `electronics-fundamentals`, `arduino-embedded-systems`
- **Professional development** (`professional`): `developer-portfolio`, `technical-interview-preparation`, `software-project-management`, `agile-software-development`, `technical-communication`, `working-in-engineering-teams`, `product-management-fundamentals`, `technology-entrepreneurship`, `software-licensing-ip`
- **Defensive security** (`cs`): `authentication-authorization`, `cloud-security-fundamentals`, `network-defence`, `security-monitoring`, `privacy-engineering`, `secure-database-design`, `security-auditing-risk`, `secure-application-deployment`

## Topic ownership where courses sit close together

| Topic | Owner | Neighbour, and what it does instead |
|---|---|---|
| REST contract design, versioning, pagination | `rest-api-design` | `backend-apis`: first server, routing, validation, persistence, sessions, tests |
| Prompt writing basics | `prompt-engineering-fundamentals` | `advanced-prompt-engineering`: decomposition, structured output, prompt regression tests |
| Evaluation pipelines, tracing, monitoring of LLM features | `llm-evaluation-observability` | `building-with-ai-apis`: keys, streaming, cost, retries, privacy |
| Retrieval pipelines, chunking, grounding | `retrieval-augmented-generation` | `embeddings-vector-databases`: embedding spaces, index structures, recall and latency trade-offs |
| A single agent and its tools | `ai-agents-automation` | `multi-agent-systems`: coordination, protocols, failure modes; `ai-workflow-automation`: deterministic workflows with model steps |
| Characterisation tests, legacy code | `refactoring-legacy-code` | `testing-debugging`: unit, integration and end-to-end tests, TDD, debugging method |
| Containers and pipelines | `docker-containerisation`, `cicd-github-actions` | `cloud-deployment`: hosting models, managed data, configuration, monitoring, cost |
| Scheduling, virtual memory, file systems | `operating-systems-fundamentals` | `cs-fundamentals`: representing data, logic, memory and the CPU for beginners; `computer-architecture`: pipelines, caches, instruction sets |
| SQL and PostgreSQL features | `databases-sql`, `postgresql-engineering` | `database-internals`: pages, B-trees, WAL, MVCC built from scratch; `database-administration`: operating a server |
| Parsing, bytecode, code generation | `compilers-interpreters` | `programming-language-internals`: runtimes, garbage collection, JIT, object models |
| Component, token and system design | `uiux-fundamentals`, `uiux-design-systems` | `digital-product-design`: discovery, flows, prototyping, usability testing |
| Game architecture and design | `game-design-gameplay-programming` | `game-dev-fundamentals`: first loop, input, collision, scoring, in JavaScript |
| Git and pull requests; open source | `git-and-github`, `open-source-collaboration` | `working-in-engineering-teams`: planning, reviews as communication, disagreement |
| Secure coding; cryptography | `secure-software-development`, `applied-cryptography-fundamentals` | the defensive security courses link to them |

## Publication rule

A course counts only when it has passed `scripts/course-gate.mjs` and an independent review, and is committed with `status: "published"`. Reviews are done by AI agents and are labelled that way. No human expert has reviewed the new material.

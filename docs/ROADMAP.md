# Curriculum roadmap

The library target is 33 courses across five schools (`content/roster.js`). A course moves from **in development** to **published** only when it is complete and passes `npm run check`.

## Published (14)

| School | Course | Lessons | Est. time |
|---|---|---|---|
| AI | AI-Assisted Software Development (flagship, rebuilt) | 22 | ~16 h |
| AI | Introduction to Artificial Intelligence | 15 | ~9.5 h |
| AI | Prompt Engineering Fundamentals | 15 | ~9 h |
| AI | Large Language Models Explained | 16 | ~10 h |
| Programming | Programming Fundamentals | 16 | ~9.5 h |
| Programming | Python for Beginners | 15 | ~9.5 h |
| Programming | JavaScript Fundamentals | 16 | ~13 h |
| Programming | HTML and CSS Foundations | 15 | ~12 h |
| Programming | Git and GitHub | 15 | ~8 h |
| CS | Algorithms and Data Structures | 18 | ~11 h |
| CS | Databases and SQL | 16 | ~11.5 h |
| CS | Cybersecurity Fundamentals | 17 | ~9 h |
| Creative | UI/UX Design Fundamentals | 15 | ~19 h |
| Professional | Technical Documentation | 15 | ~12 h |

Times are computed from content by `courseStats` and include the capstone project.

## In development (19, outlines in `content/drafts.js`)

**Suggested writing order** (unblocks pathways first):

1. Software Testing and Debugging: the developer pathway
2. Modern Frontend Development, Backend Development and APIs, and Cloud Computing and Deployment: full-stack pathway
3. AI Safety, Ethics and Responsible Development, and Generative AI Fundamentals: AI pathway
4. Computer Science Fundamentals and Computer Networks: CS pathway
5. Intermediate Python, TypeScript for Application Development, Advanced Prompt Engineering, AI Agents and Automation, and Building Applications with AI APIs
6. Building Websites from Scratch, Game Development Fundamentals and Digital Product Design
7. Software Engineering Career Foundations, Building and Launching Real Software Products, and Open-Source Development and Collaboration

## Platform follow-ups

- Server-verified certificates: a Cloud Function issuer (see `ACCOUNTS_AND_CERTIFICATES.md`)
- Optional AI-powered feedback in the Prompt Lab through a server-side proxy that keeps keys secret
- A browser end-to-end suite (for example Playwright) to run in CI alongside the unit tests

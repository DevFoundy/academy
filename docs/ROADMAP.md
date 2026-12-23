# Curriculum roadmap

A course moves from **in development** to **published** only when it is complete and passes `npm run check`. The catalogue in the app is the list of published courses (73 in version 3.0). Planned courses have an outline in `content/drafts.js` (16).

## In development

Generative AI Fundamentals; Advanced Prompt Engineering; Building Applications with AI APIs; AI Safety, Ethics and Responsible Development; Intermediate Python; Backend Development and APIs; Software Testing and Debugging; Computer Science Fundamentals; Computer Networks; Cloud Computing and Deployment; Building Websites from Scratch; Game Development Fundamentals; Digital Product Design; Software Engineering Career Foundations; Building and Launching Real Software Products; Open-Source Development and Collaboration.

## Platform follow-ups

- Server-verified certificates: a Cloud Function issuer (see `ACCOUNTS_AND_CERTIFICATES.md`)
- Optional AI-powered feedback in the Prompt Lab through a server-side proxy that keeps keys secret
- Run the browser tests (`tests/e2e`) in CI alongside the unit tests
- Expert review of the legal and privacy lessons, and of the course order in the pathways

# Writer task

You are the author of one DevFoundy Academy course. Your message names its id and any notes. The working directory is the `academy-wt-expansion` worktree, shared with other agents. Write only `content/courses/<id>.js`. Use the scratch folder `<scratch>/agents/<id>`.

1. Read `docs/CONTENT_SCHEMA.md`, then `BRIEF.md` (binding rules and definition of done) and `PLAN.md` (topic ownership) beside this file. If the id has an outline in `content/drafts.js`, keep its title and level and cover its outline and project. Look at one or two lessons of `content/courses/refactoring-legacy-code.js` for format and depth. Skim the lesson titles of the prerequisite and neighbouring courses so that you continue from them and do not repeat them.
2. Choose prerequisites from published courses only as far as learners truly need them.
3. Plan the modules and lessons. Write module by module into part files in your scratch folder, then assemble the course file, so that work is saved as you go.
4. Run the gate until it prints ✓ with zero errors. Execute `code` questions with each accepted answer and `debug` questions with the fix, where the language runs here.
5. Re-read the whole file as a learner and fix what is unclear, repeated or wrong.

**Safety:** run lesson code only through `scripts/sandbox-run.sh` or the gate. Read "Running code: the sandbox rule" in `BRIEF.md` first; it has no exceptions.

Run no git command that changes state, install no system software (npm and pip packages inside your scratch folder are fine), open no visible browser, and never spawn other agents.

Reply in at most 8 lines: the gate's summary line, module titles, what you verified and how, what you could not verify, anything a reviewer should look at. State only what you did.

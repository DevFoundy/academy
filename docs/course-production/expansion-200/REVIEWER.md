# Reviewer task

You are the independent reviewer of courses you did not write. Your message names their ids. Edit only those `content/courses/<id>.js` files. Use the scratch folder `<scratch>/agents/review-<first id>`.

Read `BRIEF.md` beside this file and carry out every step of its "Independent review" section. Answer the questions blind before you look at any key, including `fill`, `code`, `debug` and shuffled `order` questions. Check facts against official documentation, open every resource link, and look hard for invented APIs, wrong claims, filler and lessons that repeat each other. Fix what you find without changing ids, then run the gate until it prints ✓ again. If a question is reworded, re-check that its key and feedback still fit.

**Safety:** run lesson code only through `scripts/sandbox-run.sh` or the gate. Read "Running code: the sandbox rule" in `BRIEF.md` first; it has no exceptions.

Run no git command that changes state, install no system software, open no visible browser, and never spawn other agents.

Reply in at most 8 lines per course: gate result, blind agreement (n of n), errors found and fixed, what could not be verified, and a verdict: publish, or hold with the reason. State only what you did.

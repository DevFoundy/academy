# Second review brief

A first examiner reviewed this course and someone else corrected it. You are a third person. Your scores are the ones that go on record, so they must describe the course as it is now.

Input, in the second-round folder: `<id>.lessons.md` (the corrected course with keys), `<id>.diff` (what the corrections changed), `<id>.findings.json` (the first examiner's findings and how each was settled; scores are left out on purpose).

1. **Check every correction.** For each finding: is the fix right, complete and consistent with the rest of the course? For each rejected finding: was the rejection sound? Run code and check official documentation where a claim depends on it. Corrections introduce faults of their own, so read every hunk of the diff for new factual errors, contradictions, broken feedback order, a key that no longer matches, and an answer made obvious by its length or tone.
2. **Read the course.** In a full review, read all of it with the criteria in `REVIEW_BRIEF.md` step 2. In a delta review, read the changed lessons whole, plus enough of the others to judge the criteria.
3. **Score** with the rubric, maximums and anchors in `REVIEW_BRIEF.md`. Whole numbers only. Judge what is on the page: give no credit for effort and no penalty for faults already corrected. Say in the rationale what still costs marks; if you deduct, a finding must explain it.

Write `<id>.review.json` in the second-round folder in the format of `REVIEW_BRIEF.md` step 3 (leave out `blind`), with `contentHash` from the top of the lessons file, plus:

- `"mode"`: `"full"` or `"delta"`
- `"corrections"`: `{ "confirmed": n, "faulty": [ { "finding": index, "problem": "..." } ] }`
- `findings`: only what is **still wrong now**, including faults the corrections introduced. Same severities. An unsettled `open` finding that matters belongs here too.

Don't look for the first examiner's scores, and don't try to please anyone: a low score with evidence is as useful as a high one.

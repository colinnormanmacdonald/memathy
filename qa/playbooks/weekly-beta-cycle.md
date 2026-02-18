# Weekly Beta Cycle

## Goal
Validate learner usability, parent clarity, and teacher instructional quality every week with the same protocol so metrics are comparable.

## Participants
- 5 learners: Kindergarten to Grade 2
- 5 learners: Grades 3 to 4
- 5 learners: Grades 5 to 6
- 5 learners: Grades 7 to 9
- 4 parents
- 4 teachers

## Required scenarios
1. Start a session and answer one question correctly.
2. Answer one question incorrectly and follow guided instruction.
3. Use outcomes filters and open a targeted outcome.
4. Open PAT / Unit / Final generator and preview output.
5. Parent locates retry link for an incorrect attempt.
6. Teacher checks dashboard evidence and outcome progress.

## Success metrics
- Student task completion: target >= 90%
- Parent task completion: target >= 95%
- Teacher task completion: target >= 95%
- Median time to first question: target <= 45 seconds
- Wrong-answer recovery success: target >= 90%

## Run steps
1. Run automated gate suite first (`npm run qa:gate`).
2. Conduct moderated sessions using `qa/templates/weekly-beta-script.md`.
3. Log observations in `qa/templates/weekly-findings-log.csv`.
4. Classify all issues by severity (P0-P3).
5. Ship only when P0/P1 are resolved or explicitly waived.

## Weekly deliverable
- One-page beta summary including wins, blockers, and top 5 fixes for next sprint.

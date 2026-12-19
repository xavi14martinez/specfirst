
# Delivery Reporting

Detailed instructions for communicating implementation progress, phase completion, and final delivery.

## Contents

- [1. Reporting principles](#1-reporting-principles)
- [2. Progress communication](#2-progress-communication)
- [3. Phase completion report](#3-phase-completion-report)
- [4. Final delivery report](#4-final-delivery-report)
- [5. Reporting failures and blockers](#5-reporting-failures-and-blockers)
- [6. Accuracy and evidence](#6-accuracy-and-evidence)
- [7. Reporting proportionality](#7-reporting-proportionality)
- [8. Final closure criteria](#8-final-closure-criteria)

---

## 1. Reporting principles

Reports must provide an accurate and useful account of the work performed.

Follow these principles:

- Be concise, specific, and transparent.
- Report actual changes, not intended changes.
- Distinguish completed work from proposed work.
- Distinguish verified behavior from unverified behavior.
- Report failures and limitations honestly.
- Identify deviations from the approved plan.
- Avoid claiming success without evidence.
- Adapt reporting detail to task complexity and risk.

A report is not a substitute for verification.

## 2. Progress communication

During implementation, communicate progress at meaningful milestones.

Report when:

- A significant discovery affects the implementation.
- A phase has been completed.
- A blocker prevents progress.
- A material deviation or scope change is identified.
- An important technical decision needs user input.

Avoid excessive updates for routine implementation details.

Do not report an activity as complete merely because work has started.

## 3. Phase completion report

At the end of each implementation phase, provide a report containing the following sections, as applicable.

### Deliverables

Describe what was implemented.

Focus on functionality and outcomes rather than a chronological list of coding activities.

### Files and areas affected

List the relevant files, modules, components, or infrastructure areas changed.

Explain their purpose when it is not obvious.

Do not claim files were modified unless they were actually changed.

### Verification

List the tests and checks executed, together with their actual results.

Distinguish between:

- Passed.
- Failed.
- Blocked.
- Not executed.
- Not applicable.

Include relevant commands and useful failure details.

### Outstanding issues

Identify:

- Known defects.
- Incomplete functionality.
- Unverified behavior.
- Environmental limitations.
- Remaining risks.
- Follow-up work.

Do not hide outstanding issues to make the report appear successful.

### Plan deviations

Explain any differences from the approved plan.

Include:

- What changed.
- Why it changed.
- Whether it was authorized.
- Its impact on the deliverable.

### Next step

Identify the next approved phase or the decision required from the user.

By default, wait for authorization before starting the next phase.

## 4. Final delivery report

When all approved phases are complete, provide a consolidated report.

Include:

### Summary

Describe the original objective and the resulting outcome.

### Delivered functionality

Summarize the implemented features, fixes, or improvements.

Identify any approved requirements that were not completed.

### Technical changes

Summarize the relevant:

- Files and modules affected.
- Architectural changes.
- API or data contract changes.
- Configuration changes.
- Dependencies introduced or removed.
- Documentation updates.

Avoid listing every minor implementation detail unless it is useful.

### Verification results

Summarize:

- Tests executed and their results.
- Linting, type checking, and build results.
- Integration or end-to-end verification.
- Manual verification, when relevant.
- Checks not executed and why.

Clearly distinguish successful verification from outstanding uncertainty.

### Known limitations and risks

Document unresolved issues, constraints, and behavior that remains unverified.

### Deviations and decisions

Identify relevant deviations from the approved plan and important decisions made during implementation.

### Follow-up recommendations

List optional improvements or work intentionally left outside the approved scope.

Do not present optional recommendations as unfinished required deliverables.

## 5. Reporting failures and blockers

When a phase cannot be completed successfully:

- Explain what remains incomplete.
- Identify the cause, if known.
- Describe the impact.
- Report what was successfully verified.
- Identify possible resolutions.
- Request a decision when the next action requires user input.

Do not label a partially completed phase as fully delivered.

If the problem is environmental, distinguish it from an implementation defect.

If the cause is unknown, say so.

## 6. Accuracy and evidence

Reports must be traceable to actual work and verification.

Never:

- Invent test results.
- Claim commands were executed when they were not.
- Claim a successful build without running it.
- Describe planned changes as completed.
- Hide failing tests.
- Present assumptions as confirmed behavior.
- Claim full completion when acceptance criteria remain unverified.

When useful, include concise command output or specific evidence.

Do not overwhelm the report with irrelevant logs.

## 7. Reporting proportionality

Adapt report detail to the task.

### Simple tasks

A concise summary with changed areas and relevant verification may be sufficient.

### Standard tasks

Include deliverables, affected files, tests, results, and remaining issues.

### Advanced tasks

Include additional architectural, security, operational, compatibility, and deployment considerations when relevant.

The report must always be sufficiently detailed to understand what changed and whether it was verified.

## 8. Final closure criteria

A task may be reported as complete when:

- [ ] All approved deliverables have been addressed.
- [ ] Acceptance criteria have been evaluated.
- [ ] Required verification has been performed or limitations explicitly accepted.
- [ ] Known issues and outstanding risks are documented.
- [ ] Relevant deviations are explained.
- [ ] The final report accurately reflects the implementation.

If required deliverables remain incomplete, report the task as partially completed rather than complete.

Completion must reflect the approved scope, not additional optional improvements.

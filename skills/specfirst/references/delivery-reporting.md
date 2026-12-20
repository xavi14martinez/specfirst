# Delivery Reporting

Instructions for reporting implementation progress, phase completion, verification results, and final delivery.

## Contents

- [1. Reporting principles](#1-reporting-principles)
- [2. Phase completion reports](#2-phase-completion-reports)
- [3. Plan document synchronization](#3-plan-document-synchronization)
- [4. Verification reporting](#4-verification-reporting)
- [5. Deviations and unresolved issues](#5-deviations-and-unresolved-issues)
- [6. Final delivery report](#6-final-delivery-report)
- [7. Completion criteria](#7-completion-criteria)

---

## 1. Reporting principles

Reports must be:

- Accurate and based on actual work performed.
- Concise but sufficiently detailed to establish what was delivered.
- Explicit about completed and incomplete work.
- Honest about verification results and limitations.
- Consistent with the approved requirements and implementation plan.

Never claim that a task, phase, test, or verification is complete without evidence.

Distinguish clearly between:

- Planned work.
- Work in progress.
- Completed work.
- Blocked or incomplete work.

Do not repeat the entire implementation plan in every progress report.

## 2. Phase completion reports

After completing a meaningful implementation phase, report:

### Phase identification

- Phase number and name.
- Completion status.

### Delivered work

- Functionality or outcome delivered.
- Relevant implementation decisions.
- Files and components changed.

### Verification

- Tests and checks actually executed.
- Results obtained.
- Acceptance criteria satisfied.
- Checks not executed and why.

### Outstanding items

- Known issues.
- Limitations.
- Dependencies or blockers.
- Deviations from the approved plan.

After reporting, update `plan.md` when one exists.

Continue with subsequent phases only when they remain covered by the existing authorization and no new material decision is required.

Wait for further authorization when the next phase requires a new material decision, changes the approved scope, or introduces risks that were not covered by the existing approval.

The user may explicitly authorize multiple phases in advance. In that case, continue within the authorized scope and report progress at meaningful milestones.

Do not treat phase boundaries as automatic approval gates when the work is already authorized.

## 3. Plan document synchronization

When the task has a `plan.md`, it is the persistent record of the approved work and its actual execution.

Keep it synchronized throughout implementation.

### During execution

Update the document when meaningful progress occurs:

- Mark phases as pending, in progress, completed, or blocked.
- Record delivered functionality.
- Record relevant implementation decisions.
- Update affected files when the actual changes differ from initial expectations.
- Record test commands and actual results.
- Document blockers and approved scope changes.

Do not update the plan with hypothetical results or claim unfinished work as completed.

### At phase completion

Before reporting a phase as complete:

1. Verify its acceptance criteria.
2. Record the actual deliverables.
3. Record executed verification and results.
4. Identify remaining issues.
5. Update the phase status.

### At final delivery

Ensure `plan.md` reflects:

- The final status of every phase.
- Actual files and components affected.
- Delivered functionality.
- Verification commands and results.
- Known limitations and unresolved issues.
- Approved deviations from the original plan.

Retain the completed `plan.md` as a project record. Do not delete it automatically.

Do not rewrite the approved scope or conceal deviations when updating the document.

## 4. Verification reporting

Report verification using explicit outcomes.

Use the following distinctions:

- **Passed:** executed and completed successfully.
- **Failed:** executed and produced a failure.
- **Not executed:** not run, with the reason.
- **Blocked:** could not run because of an external dependency or environment limitation.
- **Not applicable:** irrelevant to the changed behavior, with a brief explanation when necessary.

Whenever practical, include the actual command used.

Examples:

| Check            | Result       | Evidence                              |
| ---------------- | ------------ | ------------------------------------- |
| Unit tests       | Passed       | `npm test` — 24 tests passed          |
| Type checking    | Passed       | `npm run typecheck`                   |
| Production build | Not executed | Not required for this isolated change |

Never infer successful execution from:

- A test file existing.
- A command being proposed.
- A previous successful run.
- A code review that did not execute the relevant checks.

Report pre-existing failures separately from regressions introduced by the implementation.

See `testing-and-verification.md` for detailed verification requirements.

## 5. Deviations and unresolved issues

Report any difference between the approved plan and actual implementation.

For each material deviation, explain:

- What changed.
- Why it changed.
- Whether the user approved it.
- Its impact on functionality, architecture, testing, or scope.

Distinguish approved adjustments from unapproved discoveries or pending decisions.

If an important issue remains unresolved:

- Describe the issue.
- Explain its impact.
- Identify any affected acceptance criteria.
- State what is needed to resolve it.

Do not declare the task fully complete if essential acceptance criteria remain unmet.

## 6. Final delivery report

When the task is finished, provide a final report with the following sections.

### Summary

Describe the delivered outcome and how it addresses the original request.

### Implementation

List:

- Relevant functionality delivered.
- Important technical decisions.
- Files and components affected.

### Verification results

List:

- Commands and tests executed.
- Actual results.
- Checks not executed and reasons.
- Known verification limitations.

### Deviations and limitations

Describe:

- Differences from the approved plan.
- Approved scope changes.
- Remaining limitations.
- Outstanding issues, if any.

If there were no deviations or unresolved issues, state that explicitly.

### Plan document

Identify the location of `plan.md` and confirm that it reflects the final implementation state.

Do not claim the document was created or updated if that did not happen.

### Completion status

Clearly state whether the task is:

- Completed.
- Partially completed.
- Blocked.

A task is completed only when its required acceptance criteria have been verified or any remaining limitations have been explicitly accepted by the user.

## 7. Completion criteria

Before declaring final delivery complete, verify:

- [ ] All authorized phases have been addressed.
- [ ] Delivered functionality matches the approved requirements.
- [ ] Acceptance criteria have been evaluated.
- [ ] Relevant tests and checks have actual reported results.
- [ ] Unexecuted checks and limitations are disclosed.
- [ ] Deviations and scope changes are documented.
- [ ] `plan.md` reflects actual implementation and verification results, when applicable.
- [ ] No unrelated or unauthorized changes have been introduced.
- [ ] The final report accurately describes the delivered work.

A clear report is part of the deliverable, not an optional summary.

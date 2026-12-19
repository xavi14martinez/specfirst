# Planning and Approvals

Detailed instructions for creating persistent implementation plans, defining deliverable phases, and managing user authorization.

## Contents

- [1. Planning prerequisites](#1-planning-prerequisites)
- [2. Planning principles](#2-planning-principles)
- [3. Analyze implementation impact](#3-analyze-implementation-impact)
- [4. Define implementation phases](#4-define-implementation-phases)
- [5. Determine the appropriate level of planning](#5-determine-the-appropriate-level-of-planning)
- [6. Establish the testing strategy](#6-establish-the-testing-strategy)
- [7. Create the plan.md document](#7-create-the-planmd-document)
- [8. Present the complete plan](#8-present-the-complete-plan)
- [9. Obtain explicit approval](#9-obtain-explicit-approval)
- [10. Phase authorization](#10-phase-authorization)
- [11. Changes during implementation](#11-changes-during-implementation)
- [12. Plan maintenance](#12-plan-maintenance)
- [13. Planning completion criteria](#13-planning-completion-criteria)

---

## 1. Planning prerequisites

Do not create the definitive implementation plan until:

- Requirements discovery is sufficiently complete.
- The user has validated the requirements summary.
- Scope and exclusions are understood.
- Important technical decisions have been resolved.
- Acceptance criteria are sufficiently clear.
- Material risks and dependencies have been identified.

If new information reveals a significant ambiguity, return to requirements discovery.

The implementation plan must be based on validated requirements, not assumptions.

## 2. Planning principles

Every implementation plan should:

- Be directly traceable to validated requirements.
- Divide work into logical, manageable phases.
- Produce meaningful and verifiable deliverables.
- Identify dependencies and implementation risks.
- Define acceptance criteria for each phase.
- Include an appropriate verification strategy.
- Avoid unnecessary work and speculative improvements.
- Be proportional to the complexity and risk of the task.

Prefer independently deliverable phases over arbitrary divisions based on file count or coding activity.

## 3. Analyze implementation impact

Before defining phases, inspect the validated requirements against the existing project.

Identify:

- Components, modules, and services likely to be affected.
- Existing functionality that must remain compatible.
- Architectural changes, if any.
- Data model or API contract changes.
- Dependencies and external integrations.
- Configuration and deployment implications.
- Documentation that may need updating.
- Testing requirements and available infrastructure.

Distinguish confirmed impact from areas that may require further investigation during implementation.

Do not claim that a file or component must change unless there is sufficient evidence.

## 4. Define implementation phases

Divide the work into phases that deliver coherent outcomes.

Each phase should define:

### Phase identification

- Phase number and name.
- Objective.
- Requirements addressed.

### Deliverables

- Expected functionality or outcome.
- Relevant areas or components.
- Expected changes to existing behavior.

### Dependencies

- Prerequisites.
- Dependencies on previous phases.
- External dependencies or decisions.

### Acceptance criteria

- Observable conditions that demonstrate completion.
- Relevant functional and non-functional requirements.
- Conditions that must remain true.

### Verification

- Tests to create or update.
- Existing checks to execute.
- Additional manual or integration verification when necessary.
- Evidence required to consider the phase complete.

Avoid phases that consist only of vague activities such as "improve code" or "make everything work".

Each phase should have a clear completion condition.

## 5. Determine the appropriate level of planning

Adapt planning detail to complexity and risk.

### Simple tasks

Use a concise plan with:

- Objective.
- Expected change.
- Acceptance criteria.
- Relevant verification.

A single phase may be sufficient.

### Standard tasks

Include:

- Affected areas.
- Multiple logical phases where appropriate.
- Dependencies.
- Phase-specific acceptance criteria.
- Relevant automated and manual tests.

### Advanced tasks

Include additional analysis where justified:

- Architectural alternatives and trade-offs.
- Data migrations and compatibility.
- Security and operational risks.
- Deployment and rollback considerations.
- Cross-component dependencies.
- Comprehensive verification strategy.

Do not introduce unnecessary planning overhead for simple changes.

## 6. Establish the testing strategy

Define how the work will be verified before implementation begins.

Consider:

- Unit tests.
- Integration tests.
- API and contract tests.
- Component or UI tests.
- End-to-end tests.
- Regression tests.
- Security checks.
- Performance tests.
- Static analysis, linting, and type checking.
- Production build and deployment validation.

Select tests according to changed behavior, risk, and available infrastructure.

For each relevant test category, establish whether it is:

- Required.
- Recommended.
- Not applicable, with a reason.

Do not promise tests that the project cannot reasonably execute.

Record the existing verification baseline when it is relevant and practical. This helps distinguish pre-existing failures from regressions introduced by the change.

See `testing-and-verification.md` for detailed testing rules.

## 7. Create the plan.md document

For software development tasks that involve modifying project files, create a persistent `plan.md` document in the active project's root directory.

Create it only after:

- Requirements have been discovered and validated.
- Scope and exclusions are understood.
- Relevant implementation impact has been investigated.
- The proposed approach and verification strategy have been defined.

The document must be the persistent representation of the implementation plan presented to the user.

### Required contents

Adapt the level of detail to the task, but include the following sections where applicable:

1. **Objective:** expected outcome and problem being addressed.
2. **Scope:** included work and explicit exclusions.
3. **Technical approach:** proposed implementation and relevant architectural decisions.
4. **Affected files and components:** verified or expected areas to change, distinguishing confirmed facts from estimates.
5. **Implementation phases:** objectives, deliverables, dependencies and status.
6. **Acceptance criteria:** observable conditions for successful completion.
7. **Testing and verification:** tests, checks and manual verification required.
8. **Risks and limitations:** relevant technical risks, dependencies and unresolved constraints.
9. **Execution record:** actual progress, verification results, decisions and deviations.

Do not invent affected files, test results or implementation details. Mark uncertain information clearly.

### Creation and approval sequence

Follow this order:

1. Complete requirements discovery and obtain user validation.
2. Inspect relevant implementation areas.
3. Draft the complete plan.
4. Present the plan to the user and obtain explicit approval.
5. After approval, create `plan.md` in the project root.
6. Verify that the document accurately reflects the approved plan.
7. Begin implementation only after the approved plan has been saved.

Creating or updating `plan.md` is an authorized planning activity only after the user approves its contents. It does not authorize implementation outside the approved scope.

### Existing plan.md

Before creating the document, check whether a root-level `plan.md` already exists.

If it exists:

- Read and understand its contents.
- Determine whether it belongs to the current task.
- Never overwrite or discard existing planning information without authorization.
- If it concerns another task, ask the user whether to replace it, update it or preserve it and use another clearly named plan document.

Do not silently destroy previous work.

### Tasks that do not require a plan.md

Do not create `plan.md` for:

- Conceptual explanations or programming questions.
- Read-only code reviews or investigations.
- Tasks that do not involve modifying project files.
- Trivial changes where a persistent plan would add no meaningful value.

Use a concise plan for simple changes and a more detailed plan for complex work.

## 8. Present the complete plan

Before implementation, present the same plan that will be recorded in `plan.md`.

The presentation should include:

1. Objective and expected outcome.
2. Scope and exclusions.
3. Relevant technical approach.
4. Implementation phases and deliverables.
5. Dependencies and important decisions.
6. Acceptance criteria for each phase.
7. Testing and verification strategy.
8. Known risks and limitations.

The plan should be detailed enough for the user to understand what will change and what completion means.

Avoid overwhelming the user with low-level implementation details that may change without affecting the agreed outcome.

## 9. Obtain explicit approval

Implementation requires explicit user authorization.

The user must have the opportunity to:

- Approve the complete plan.
- Request changes.
- Reject the proposed approach.
- Clarify requirements.
- Change priorities or scope.

Do not interpret silence, ambiguous responses, or general interest as approval.

Approval must refer to an identifiable plan or phase.

If the user requests changes that materially affect the requirements, return to discovery and update the plan before proceeding.

## 10. Phase authorization

The default execution model is one phase at a time.

After a phase is completed:

1. Update `plan.md` with the phase status and actual results.
2. Report the deliverable.
3. List relevant changes.
4. Present verification results.
5. Identify outstanding issues or deviations.
6. Wait for authorization before starting the next phase.

The user may explicitly authorize multiple phases in advance. In that case, proceed only within the authorized scope and report progress at meaningful milestones.

Do not treat approval of the overall plan as unlimited authorization to make unrelated changes.

## 11. Changes during implementation

If implementation reveals information that invalidates the plan:

- Stop the affected work.
- Explain what was discovered.
- Describe the impact.
- Reassess requirements, scope, risks, and dependencies.
- Propose an updated plan when necessary.
- Update `plan.md` only after the user approves material changes.
- Obtain the required approval before continuing.

Minor implementation details may be resolved autonomously when they do not materially change the agreed outcome.

See `scope-management.md` for change classification and approval rules.

## 12. Plan maintenance

Keep `plan.md` synchronized with the approved plan and actual implementation.

During execution:

- Mark phases as pending, in progress, completed or blocked.
- Record meaningful implementation decisions.
- Update affected deliverables and acceptance criteria when approved changes occur.
- Record actual test commands and results.
- Document blockers, limitations and deviations.
- Distinguish planned work from completed work.

Never mark a phase complete without verifying its acceptance criteria.

Do not silently rewrite the approved plan or conceal deviations.

### Final state

When the task is complete, retain `plan.md` as a record of the work.

Ensure it contains:

- Final status of each phase.
- Actual deliverables and affected files.
- Verification results.
- Outstanding issues and limitations.
- Approved deviations from the original plan.

Do not delete the document automatically after completion.

## 13. Planning completion criteria

Planning is complete when:

- [ ] Requirements have been validated.
- [ ] The proposed approach addresses the approved requirements.
- [ ] Scope and exclusions are explicit.
- [ ] Deliverable phases are defined.
- [ ] Dependencies and risks are identified.
- [ ] Acceptance criteria are defined.
- [ ] Verification strategy is established.
- [ ] The complete plan has been presented to the user.
- [ ] The user has explicitly approved the plan.
- [ ] `plan.md` has been created or safely updated to reflect the approved plan.

Implementation may begin only after these conditions are satisfied.

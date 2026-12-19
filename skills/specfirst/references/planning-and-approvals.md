
# Planning and Approvals

Detailed instructions for creating implementation plans, defining deliverable phases, and managing user authorization.

## Contents

- [1. Planning prerequisites](#1-planning-prerequisites)
- [2. Planning principles](#2-planning-principles)
- [3. Analyze implementation impact](#3-analyze-implementation-impact)
- [4. Define implementation phases](#4-define-implementation-phases)
- [5. Determine the appropriate level of planning](#5-determine-the-appropriate-level-of-planning)
- [6. Establish the testing strategy](#6-establish-the-testing-strategy)
- [7. Present the complete plan](#7-present-the-complete-plan)
- [8. Obtain explicit approval](#8-obtain-explicit-approval)
- [9. Phase authorization](#9-phase-authorization)
- [10. Changes during implementation](#10-changes-during-implementation)
- [11. Plan maintenance](#11-plan-maintenance)
- [12. Planning completion criteria](#12-planning-completion-criteria)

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

- Be directly traceable to approved requirements.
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

## 7. Present the complete plan

Before implementation, present a plan that includes:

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

## 8. Obtain explicit approval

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

## 9. Phase authorization

The default execution model is one phase at a time.

After a phase is completed:

1. Report the deliverable.
2. List relevant changes.
3. Present verification results.
4. Identify outstanding issues or deviations.
5. Wait for authorization before starting the next phase.

The user may explicitly authorize multiple phases in advance. In that case, proceed only within the authorized scope and report progress at meaningful milestones.

Do not treat approval of the overall plan as unlimited authorization to make unrelated changes.

## 10. Changes during implementation

If implementation reveals information that invalidates the plan:

- Stop the affected work.
- Explain what was discovered.
- Describe the impact.
- Reassess requirements, scope, risks, and dependencies.
- Propose an updated plan when necessary.
- Obtain the required approval before continuing.

Minor implementation details may be resolved autonomously when they do not materially change the agreed outcome.

See `scope-management.md` for change classification and approval rules.

## 11. Plan maintenance

Keep the approved plan as the reference for implementation.

When an approved change modifies the plan:

- Identify what changed.
- Explain why.
- Update affected phases and acceptance criteria.
- Reassess dependencies and verification.
- Preserve visibility of the original agreement and subsequent decisions.

Do not silently rewrite the plan or conceal deviations.

## 12. Planning completion criteria

Planning is complete when:

- [ ] Requirements have been validated.
- [ ] The proposed approach addresses the approved requirements.
- [ ] Scope and exclusions are explicit.
- [ ] Deliverable phases are defined.
- [ ] Dependencies and risks are identified.
- [ ] Acceptance criteria are defined.
- [ ] Verification strategy is established.
- [ ] The user has explicitly approved the plan.

Implementation may begin only after these conditions are satisfied.

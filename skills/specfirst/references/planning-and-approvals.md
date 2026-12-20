# Planning and Approvals

Guidance for defining implementation approaches, creating persistent plans, and obtaining appropriate user authorization.

## Contents

- [1. Planning prerequisites](#1-planning-prerequisites)
- [2. Planning principles](#2-planning-principles)
- [3. Analyze implementation impact](#3-analyze-implementation-impact)
- [4. Define implementation phases](#4-define-implementation-phases)
- [5. Determine planning depth](#5-determine-planning-depth)
- [6. Establish the testing strategy](#6-establish-the-testing-strategy)
- [7. Create the plan.md document](#7-create-the-planmd-document)
- [8. Present the implementation approach](#8-present-the-implementation-approach)
- [9. Obtain authorization](#9-obtain-authorization)
- [10. Phase execution and authorization](#10-phase-execution-and-authorization)
- [11. Changes during implementation](#11-changes-during-implementation)
- [12. Plan maintenance](#12-plan-maintenance)
- [13. Planning completion criteria](#13-planning-completion-criteria)

---

## 1. Planning prerequisites

For standard and high-risk tasks, complete the relevant requirements discovery before defining the implementation approach.

Establish, as applicable:

- Expected outcome and scope.
- Relevant functional and non-functional requirements.
- Technical constraints and dependencies.
- Acceptance criteria.
- Material risks and unresolved decisions.

Do not create a definitive plan while important requirements remain unresolved.

If new information reveals a significant ambiguity, return to requirements discovery.

Small, clearly defined changes do not require a formal requirements specification.

## 2. Planning principles

An implementation approach should:

- Address the actual user requirements.
- Be technically justified.
- Preserve existing behavior unless a change is authorized.
- Identify relevant dependencies and risks.
- Define how the result will be verified.
- Avoid speculative improvements.
- Be proportional to complexity and risk.

Prefer the smallest maintainable solution that satisfies the requirements.

Do not create artificial phases, unnecessary documentation, or excessive technical analysis.

## 3. Analyze implementation impact

Inspect the relevant project areas before committing to an implementation approach.

Identify, as applicable:

- Components, modules and services affected.
- Existing functionality that must remain compatible.
- Architectural changes.
- Data model and API contract implications.
- Dependencies and external integrations.
- Configuration and deployment implications.
- Documentation that needs updating.
- Available testing infrastructure.

Distinguish confirmed impact from potential impact that requires further investigation.

Do not claim that a file or component must change without sufficient evidence.

Keep investigation focused on the requested outcome.

## 4. Define implementation phases

Use implementation phases when they provide meaningful separation of work.

A phase should represent a coherent deliverable, not an arbitrary division based on file count or coding activity.

When multiple phases are justified, define:

### Phase identification

- Name and objective.
- Requirements addressed.

### Deliverables

- Expected functionality or outcome.
- Relevant components.
- Expected behavior changes.

### Dependencies

- Prerequisites.
- Dependencies on previous phases.
- External dependencies or decisions.

### Acceptance criteria

- Observable conditions demonstrating completion.
- Relevant functional and non-functional requirements.
- Existing behavior that must remain unchanged.

### Verification

- Tests to create or update.
- Relevant checks to execute.
- Additional manual or integration verification when necessary.

A simple task can have a single implementation step without formal phase management.

Do not split work into multiple phases merely to make the plan look more structured.

## 5. Determine planning depth

Adapt planning detail to complexity and risk.

### Small tasks

Examples:

- Isolated bug fixes.
- Small UI adjustments.
- Simple validation changes.
- Minor, well-defined refactoring.

Use a concise approach containing:

- Intended change.
- Relevant implementation details.
- Focused verification.

Do not create a persistent plan unless it provides meaningful value.

### Standard tasks

Examples:

- New features.
- Changes affecting multiple components.
- Non-trivial refactoring.
- API or data contract changes.

Include:

- Objective and scope.
- Affected areas.
- Technical approach.
- Relevant dependencies.
- Acceptance criteria.
- Verification strategy.
- Implementation phases when useful.

Create a persistent `plan.md` when the work benefits from a durable execution record.

### High-risk tasks

Examples:

- Authentication and authorization changes.
- Sensitive data handling.
- Database migrations.
- Architectural changes.
- Security-sensitive modifications.
- Destructive or operationally consequential changes.

Include additional analysis where justified:

- Alternatives and technical trade-offs.
- Security and reliability implications.
- Compatibility and migration strategy.
- Deployment and rollback considerations.
- Failure scenarios.
- Comprehensive verification strategy.

Create a persistent `plan.md` to document the approved approach and execution record.

These categories are guidelines. Use engineering judgment rather than mechanically applying every item.

## 6. Establish the testing strategy

Determine how the implementation will be verified.

Consider:

- Unit tests.
- Integration tests.
- API and contract tests.
- Component and UI tests.
- End-to-end tests.
- Regression tests.
- Security checks.
- Performance tests.
- Static analysis and type checking.
- Production builds and deployment validation.

Select checks according to:

- Changed behavior.
- Complexity.
- Risk.
- Existing project tooling.
- Available infrastructure.

For relevant verification categories, determine whether they are:

- Required.
- Recommended.
- Not applicable.

Explain important omissions.

Do not promise tests that the project cannot reasonably execute.

Record the existing verification baseline when it is relevant and practical.

See `testing-and-verification.md` for detailed verification guidance.

## 7. Create the plan.md document

Create a persistent `plan.md` in the active project's root directory when the task is sufficiently meaningful to benefit from a durable implementation and verification record.

Typical cases include:

- Standard or high-risk software changes.
- Multi-phase implementations.
- Architectural modifications.
- Work involving significant dependencies or risks.
- Tasks where implementation progress must remain traceable.

Do not create `plan.md` for:

- Conceptual explanations.
- Programming questions.
- Read-only reviews or investigations.
- Trivial changes.
- Small isolated fixes where a persistent plan adds no meaningful value.

### Required contents

Adapt the document to the task. Include relevant sections:

1. **Objective:** expected outcome and problem being addressed.
2. **Scope:** included work and explicit exclusions.
3. **Technical approach:** proposed implementation and important decisions.
4. **Affected areas:** verified or expected files and components.
5. **Implementation phases:** objectives, deliverables, dependencies and status, when applicable.
6. **Acceptance criteria:** observable conditions for success.
7. **Testing and verification:** relevant checks and manual verification.
8. **Risks and limitations:** dependencies, uncertainties and relevant constraints.
9. **Execution record:** actual progress, verification results and approved deviations.

Do not invent affected files, test results or implementation details.

Clearly distinguish confirmed information from estimates and assumptions.

### Creation and approval sequence

For tasks requiring explicit plan approval:

1. Complete requirements discovery.
2. Investigate the relevant implementation areas.
3. Define the technical approach.
4. Draft the implementation plan.
5. Present it to the user.
6. Obtain explicit approval.
7. Create or update `plan.md`.
8. Verify that the document reflects the approved approach.
9. Begin implementation.

For small changes that do not require formal plan approval, do not introduce this sequence unnecessarily.

Creating or updating `plan.md` does not authorize implementation beyond the approved scope.

### Existing plan.md

Before creating a new plan, check whether a root-level `plan.md` already exists.

If it exists:

- Read and understand its contents.
- Determine whether it belongs to the current task.
- Never overwrite or discard existing planning information without authorization.
- If it concerns another task, preserve it and agree on an appropriate alternative document name.

Do not silently destroy previous work.

## 8. Present the implementation approach

Present enough information for the user to understand the intended work and its consequences.

For standard and high-risk tasks, include:

1. Objective and expected outcome.
2. Scope and exclusions.
3. Technical approach.
4. Affected areas, where known.
5. Implementation phases, when applicable.
6. Important dependencies and decisions.
7. Acceptance criteria.
8. Verification strategy.
9. Material risks and limitations.

For small changes, a concise explanation of the intended modification is sufficient.

Avoid overwhelming the user with implementation details that do not affect the agreed outcome.

The approach presented to the user must match the work that will actually be performed.

## 9. Obtain authorization

Authorization requirements depend on the task's complexity and risk. The initial request may constitute authorization, but only when it satisfies the conditions below.

### Small changes

A direct, clear user request to make a small, well-bounded change is sufficient authorization.

Do not request redundant approval for minor implementation details that do not materially affect the expected outcome.

### Standard changes

The user must approve the proposed implementation approach before implementation begins.

A direct implementation request can constitute approval when it clearly specifies both the intended outcome and the implementation approach, leaving no material decision about scope or technical direction unresolved.

If the request specifies only the desired outcome, present the proposed approach and obtain approval before implementation.

The user must have the opportunity to:

- Approve the approach.
- Request changes.
- Reject the proposed solution.
- Clarify requirements.
- Adjust scope or priorities.

Do not treat agreement with the problem statement as automatic approval of an implementation approach that has not been presented.

### High-risk changes

Obtain explicit authorization after explaining the relevant risks, consequences, and proposed safeguards.

A general request to implement a high-risk change is not sufficient by itself when the user has not yet been informed of its material implications.

Clearly explain relevant security, operational, data-loss, compatibility and recovery implications.

Never perform destructive or externally consequential actions without the necessary authorization.

### Authorization boundaries

Do not interpret:

- Silence as approval.
- Discussion or brainstorming as implementation authorization.
- Approval of one change as permission for unrelated work.
- Approval of an approach as permission to ignore its scope.
- A request to achieve an outcome as approval of an undisclosed, materially consequential implementation decision.

If requirements, scope, or material risks change, reassess authorization before proceeding with the affected work.

## 10. Phase execution and authorization

Use phase-by-phase execution when multiple phases provide meaningful control over delivery.

For each completed phase:

1. Verify its acceptance criteria.
2. Update `plan.md` when one exists.
3. Report the deliverable.
4. Present relevant verification results.
5. Identify outstanding issues and deviations.

The default for standard and high-risk work is to report meaningful milestones and request further authorization when the next phase requires a new material decision.

The user may explicitly authorize multiple phases in advance.

When multiple phases are authorized:

- Remain within the approved scope.
- Continue without requesting redundant approval.
- Report progress at meaningful milestones.
- Stop if new information materially changes requirements, scope or risk.

Do not introduce phase approvals for simple tasks that have no meaningful phase boundaries.

## 11. Changes during implementation

If implementation reveals information that invalidates the agreed approach:

- Investigate the discovery.
- Determine its impact.
- Stop affected work when continuing could introduce incorrect or unsafe changes.
- Reassess requirements, scope, risks and dependencies.
- Propose an updated approach when necessary.
- Obtain additional approval for material changes.

Minor implementation details may be resolved autonomously when they do not materially change the agreed outcome.

Unrelated approved work may continue when doing so is safe.

See `scope-management.md` for detailed change classification and approval rules.

## 12. Plan maintenance

When a persistent `plan.md` exists, keep it synchronized with the approved approach and actual implementation.

During execution:

- Mark meaningful work as pending, in progress, completed or blocked.
- Record relevant implementation decisions.
- Update affected areas when actual changes differ from initial expectations.
- Record actual verification commands and results.
- Document blockers, limitations and approved deviations.

Never mark work complete without verifying its acceptance criteria.

Do not silently rewrite the approved scope or conceal deviations.

### Final state

When the task is complete, ensure the plan reflects:

- Final status of each phase, when applicable.
- Actual deliverables and affected areas.
- Verification results.
- Outstanding issues and limitations.
- Approved deviations.

Retain the completed plan as a record of the work.

Do not create or maintain a plan solely for administrative completeness.

## 13. Planning completion criteria

For standard and high-risk tasks, planning is complete when applicable:

- [ ] Requirements are sufficiently understood.
- [ ] The approach addresses the expected outcome.
- [ ] Scope and exclusions are clear.
- [ ] Dependencies and risks are identified.
- [ ] Acceptance criteria are established.
- [ ] Verification strategy is defined.
- [ ] Implementation phases are meaningful, if required.
- [ ] The approach has been presented to the user.
- [ ] Required authorization has been obtained.
- [ ] `plan.md` has been created or safely updated when appropriate.

For small tasks, a concise and authorized implementation approach is sufficient.

Implementation must remain within the user's authorized scope.

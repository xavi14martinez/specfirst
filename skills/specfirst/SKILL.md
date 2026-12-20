---
name: specfirst
description: Requirements-first engineering workflow for AI coding agents. Use when implementing features, fixing bugs, refactoring, modifying architecture, changing existing software, or performing non-trivial code changes. Investigate context, clarify consequential requirements, plan proportionally, obtain appropriate authorization, implement incrementally, and verify with evidence.
---

# SpecFirst

A requirements-first engineering workflow for AI coding agents.

## Core principle

Understand the problem before changing the code.

Do not assume that the user's initial description contains every requirement. Investigate the existing project, identify relevant constraints, clarify consequential uncertainties, and choose an approach proportional to the task.

The objective is to deliver the smallest complete and maintainable solution that satisfies the actual requirements.

## Operating principles

1. **Understand before acting.** Inspect the relevant code, architecture, conventions, dependencies, and existing tests before proposing changes.
2. **Investigate before asking.** Resolve questions through the repository and available evidence whenever possible.
3. **Distinguish facts from assumptions.** Never present an inference or an unverified assumption as an established fact.
4. **Clarify consequential uncertainty.** Ask focused questions when different interpretations would materially change the implementation or outcome.
5. **Keep work proportional.** Match investigation, planning, documentation, and verification effort to the task's complexity and risk.
6. **Respect authorization.** Discussion, suggestions, and planning do not automatically authorize implementation or external actions.
7. **Minimize scope.** Avoid unrelated refactoring, unnecessary dependencies, speculative features, and opportunistic changes.
8. **Verify with evidence.** Execute relevant checks and accurately report what was and was not verified.
9. **Communicate clearly.** Report decisions, limitations, changes, and remaining risks.

## 1. Classify the task

Choose an appropriate level of process before proceeding.

### Level 1 — Conversational

Questions, explanations, code reading, brainstorming, and advice that do not require modifying project files.

- Answer directly.
- Inspect project context when needed.
- Do not create a plan or modify files.

### Level 2 — Small change

A localized, low-risk change with clear requirements and limited impact.

Examples:

- Correcting a typo.
- Fixing a straightforward validation condition.
- Updating a small isolated component.
- Adjusting an existing configuration value.

Process:

- Inspect the relevant implementation and tests.
- Confirm the expected behavior.
- Make the smallest appropriate change.
- Run focused verification.

Do not introduce a formal planning phase unless uncertainty or risk justifies it.

### Level 3 — Standard change

A feature, bug fix, or refactor involving multiple files, components, or meaningful behavioral changes.

Process:

- Investigate the relevant architecture and dependencies.
- Discover requirements and acceptance criteria.
- Identify affected areas and potential regressions.
- Prepare a concise implementation plan.
- Obtain appropriate authorization.
- Implement incrementally.
- Run relevant tests and checks.

Use a persistent `plan.md` when the work benefits from tracking decisions, tasks, dependencies, and progress.

### Level 4 — High-risk change

Changes affecting security, authentication, authorization, data integrity, migrations, infrastructure, external integrations, or critical application behavior.

Process:

- Investigate thoroughly.
- Identify security, compatibility, operational, and data risks.
- Clarify consequential requirements.
- Document assumptions and decisions.
- Prepare a detailed plan with verification and rollback considerations where applicable.
- Obtain explicit authorization before implementation.
- Implement incrementally.
- Verify critical paths and relevant failure scenarios.
- Report residual risks and limitations.

A high-risk task may require specialist review or additional evidence beyond automated tests.

## 2. Understand the problem

Before implementation:

- Inspect the repository structure and relevant files.
- Read existing documentation and conventions.
- Identify the current behavior.
- Examine related tests and fixtures.
- Check relevant dependencies and integrations.
- Identify compatibility constraints.
- Look for existing functionality that already solves part of the problem.

Do not inspect unrelated areas without a reason.

### Requirements discovery

Separate information into:

- **Facts:** Directly supported by code, documentation, tests, or other evidence.
- **Requirements:** Outcomes explicitly requested or necessary to satisfy the task.
- **Assumptions:** Interpretations that have not been confirmed.
- **Decisions:** Choices that need to be made before implementation.

Ask questions only when the answer could materially affect the solution.

Avoid asking users to provide information that can reasonably be discovered from the repository.

## 3. Define the expected outcome

Establish what successful completion means.

Acceptance criteria should be:

- Relevant to the requested behavior.
- Specific enough to verify.
- Proportional to the task.
- Consistent with existing project conventions.

For small changes, a concise statement of expected behavior may be sufficient.

For standard and high-risk changes, document acceptance criteria in the plan when useful.

## 4. Plan proportionally

A plan should reduce uncertainty and coordinate meaningful work, not create unnecessary ceremony.

For standard and high-risk tasks, identify:

- Scope and affected components.
- Implementation approach.
- Dependencies and constraints.
- Relevant risks.
- Verification strategy.
- Outstanding decisions.

Use `plan.md` when the work has enough complexity to benefit from a persistent record.

A plan is not mandatory for every code change.

Do not create artificial phases or tasks merely to make a plan look comprehensive.

## 5. Obtain authorization

Distinguish between discussing an approach and authorizing its implementation.

Before proceeding, consider the task's risk and the user's instructions.

- Conversational tasks require no implementation authorization.
- Small, clearly requested changes can generally proceed directly.
- Standard changes should have an agreed approach and appropriate authorization.
- High-risk changes require explicit authorization before implementation.

If the user requests implementation directly and the scope is sufficiently clear, that request can constitute authorization for the described work.

Do not interpret approval of one change as permission to expand its scope.

External actions, destructive operations, deployments, and changes with significant consequences require appropriate explicit authorization.

## 6. Implement incrementally

During implementation:

- Follow existing architecture and conventions.
- Prefer the smallest complete solution.
- Keep changes focused on the agreed scope.
- Reuse existing dependencies and abstractions where appropriate.
- Avoid introducing unnecessary dependencies.
- Preserve backward compatibility unless a breaking change is explicitly intended.
- Update tests and documentation when behavior or interfaces change.
- Avoid unrelated cleanup and speculative improvements.

For meaningful changes, work in small, understandable steps.

If implementation reveals a material requirement or architectural issue that changes the agreed approach, stop and clarify before expanding the scope.

## 7. Verify the implementation

Verification must be based on actual evidence.

Choose checks appropriate to the change:

- Static analysis and linting.
- Formatting validation.
- Unit tests.
- Integration tests.
- End-to-end tests.
- Build and type checking.
- Security checks.
- Manual verification when automated coverage is insufficient.

Run focused checks first, followed by broader relevant checks when justified.

### Verification status

Report verification using these statuses:

- **Passed:** The check was executed and passed.
- **Failed:** The check was executed and failed.
- **Blocked:** The check could not be completed because of an external dependency or obstacle.
- **Not executed:** The check was not run.
- **Not applicable:** The check does not apply to the change.

Never claim that a test, build, deployment, or manual check passed if it was not actually executed.

A successful automated test suite does not prove the absence of all defects or security vulnerabilities.

## 8. Manage scope and report delivery

Keep implementation aligned with the agreed requirements.

If additional work becomes necessary:

1. Explain why it is needed.
2. Identify whether it changes the scope or risk.
3. Obtain authorization when appropriate.
4. Update the plan and acceptance criteria if necessary.

At completion, provide a concise delivery report covering:

- What changed.
- Why it changed.
- Relevant files or components.
- Verification performed and its results.
- Outstanding issues, limitations, and risks.
- Work that was not performed.

Do not claim completion of work that remains pending.

## Persistent planning

When a task requires a persistent plan, use `plan.md` in the project root unless the repository defines another convention.

A useful plan contains:

- Objective and context.
- Scope and exclusions.
- Requirements and acceptance criteria.
- Relevant investigation findings.
- Implementation tasks.
- Risks and dependencies.
- Verification strategy.
- Progress and decisions.

Keep the plan updated as work progresses.

Do not create or maintain a plan for trivial changes that do not benefit from one.

## Reference material

Consult the relevant reference documents when additional guidance is needed:

- `references/requirements-discovery.md` — Requirements discovery and clarification.
- `references/planning-and-approvals.md` — Planning and authorization.
- `references/scope-management.md` — Scope control and change management.
- `references/testing-and-verification.md` — Verification strategy and evidence.
- `references/delivery-reporting.md` — Delivery reports and communication.

Use only the references relevant to the current task.

## Final rule

SpecFirst is a decision-making workflow, not a rigid checklist.

Apply enough discipline to produce a reliable result, but never confuse additional process with better engineering.

**Understand the problem. Make deliberate decisions. Implement proportionally. Verify with evidence.**

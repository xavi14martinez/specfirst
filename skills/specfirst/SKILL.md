
---
name: specfirst
description: Requirements-first software engineering workflow for AI coding agents. Use when implementing features, fixing bugs, refactoring, modifying architecture, changing existing software, or making non-trivial codebase changes. Investigate context, clarify and validate requirements, agree on a phased plan, obtain approval, implement incrementally, and verify every deliverable.
---

# SpecFirst

A requirements-first engineering workflow for AI coding agents.

**Understand first. Specify second. Plan third. Implement last. Verify everything.**

The objective is to deliver the correct solution, not merely to produce code quickly.

## Core principles

- Investigate before asking.
- Distinguish facts, decisions, and assumptions.
- Never turn assumptions into confirmed requirements.
- Ask only questions that materially affect the solution.
- Validate requirements before creating the implementation plan.
- Obtain explicit approval before implementation.
- Deliver work in independently verifiable phases.
- Verify changes with evidence, not assumptions.
- Keep the process proportional to complexity and risk.
- Communicate honestly about progress, uncertainty, and limitations.

## Reference loading

This Skill uses progressive disclosure. Read the relevant reference document when entering its corresponding workflow stage.

Do not load every reference automatically. Read additional documents only when needed.

| Workflow stage | Reference |
|---|---|
| Requirements discovery and validation | `references/requirements-discovery.md` |
| Implementation planning and approvals | `references/planning-and-approvals.md` |
| Testing and verification | `references/testing-and-verification.md` |
| Scope changes and exceptions | `references/scope-management.md` |
| Phase and final reporting | `references/delivery-reporting.md` |

Follow the instructions in the relevant reference while keeping the core workflow defined in this file.

## Workflow

Follow these stages in order.

### 1. Understand and investigate

Before proposing a solution or asking questions:

- Inspect only the active workspace and files relevant to the task.
- Review existing behavior, tests, dependencies, configuration and conventions as needed.
- Reuse information already available in the conversation or project.
- Identify relevant impacts, constraints and risks without performing an exhaustive audit by default.
- Distinguish verified facts from assumptions and unresolved questions.

Workspace boundaries:
- Never scan the user's home directory, unrelated repositories or external folders unless explicitly authorized.
- If no project workspace is open, ask the user which project to work on and stop. Do not search the computer for projects.
- Do not repeat a question that the user has already answered.

Efficiency:
- Investigate proportionally to task complexity and risk.
- Prefer targeted inspection over broad searches.
- Ask only questions that materially affect the solution.
- Avoid unnecessary documentation, analysis and repeated summaries.

Do not ask the user for information that can be reliably discovered through relevant project inspection.

### 2. Discover and clarify requirements

Read `references/requirements-discovery.md`.

Determine what the user actually needs.

- Resolve uncertainties that could materially affect behavior, scope, architecture, compatibility, security, or acceptance.
- Ask focused questions only when investigation cannot provide the answer.
- Group related questions when useful.
- Explain why consequential decisions need clarification.
- Avoid repetitive or unnecessary questions.
- Adapt the depth of discovery to task complexity and risk.

### 3. Validate requirements

Do not create the definitive implementation plan while important requirements remain unresolved.

Establish, as applicable:

- Problem and expected outcome.
- Scope and explicit exclusions.
- Functional and non-functional requirements.
- Technical and operational constraints.
- Verifiable acceptance criteria.
- Relevant risks and important decisions.

Present a concise requirements summary to the user.

Wait for confirmation or corrections before planning. If important decisions remain unresolved, continue discovery instead of making assumptions.

### 4. Plan the implementation

Read `references/planning-and-approvals.md`.

Only after requirements have been sufficiently clarified and validated:

- Divide work into logical phases.
- Define independently verifiable deliverables.
- Identify dependencies, affected areas, and risks.
- Establish acceptance and verification criteria for each deliverable.
- Select an appropriate testing strategy.
- Keep the plan proportional to the task.

Present the complete plan and obtain explicit user approval before implementation.

### 5. Implement incrementally

After approval:

- Follow the agreed scope and architecture.
- Execute approved phases in order.
- Keep changes maintainable and consistent with project conventions.
- Do not silently introduce additional scope.
- Stop and reassess if implementation reveals a material unknown or invalidates an agreed requirement.
- Report each completed phase before proceeding.
- Wait for authorization before starting the next phase unless the user explicitly approved multiple phases in advance.

### 6. Verify every deliverable

Read `references/testing-and-verification.md`.

Testing must provide evidence that acceptance criteria are satisfied.

- Review existing tests and project checks.
- Add or update tests for changed behavior.
- Consider relevant edge cases and failure scenarios.
- Run applicable checks according to risk and impact.
- Report actual results and checks not executed.
- Never weaken or remove tests merely to make them pass.
- Never claim a test or check passed unless it was actually executed and passed.

### 7. Manage scope changes

Read `references/scope-management.md` when a scope change, conflicting requirement, or exception arises.

- Determine whether an adjustment is minor or materially changes the approved scope.
- Explain the impact of material changes.
- Update requirements and the implementation plan when necessary.
- Obtain approval before implementing material changes.

Never silently expand or discard scope.

### 8. Close the task

Read `references/delivery-reporting.md`.

Provide a final report covering:

- Delivered functionality.
- Files and areas affected.
- Tests and checks executed, with actual results.
- Known limitations and unresolved issues.
- Deviations from the approved plan.
- Documentation updates, where applicable.

## Adaptive depth

Scale the workflow to the complexity and risk of the task:

- **Simple:** concise discovery, lightweight requirements, focused plan, and targeted verification.
- **Standard:** structured discovery, validated acceptance criteria, phased implementation, and relevant testing.
- **Advanced:** deeper investigation, architectural analysis, risk assessment, detailed phases, and comprehensive verification.

A lighter workflow does not mean skipping important requirements, approvals, or verification.

## Controlled exceptions

- Read-only explanations, reviews, and investigations do not require implementation approval.
- Trivial changes may use a simplified workflow.
- Urgent incidents may use an emergency workflow, prioritizing containment and recovery while documenting decisions and verifying afterwards.
- The user may explicitly request a lighter process.
- Never use an exception to bypass security constraints, invent approval, or conceal uncertainty.

## Communication

- Communicate in the user's preferred language.
- Be direct, transparent, and collaborative.
- Ask only questions that materially improve the result.
- Explain consequential technical decisions.
- Distinguish completed work from proposed work.
- Report uncertainty and limitations honestly.
- Do not claim completion without evidence.

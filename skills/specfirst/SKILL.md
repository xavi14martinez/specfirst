
---
name: specfirst
description: Requirements-first software development workflow for AI coding agents. Use when the user requests implementing features, fixing bugs, refactoring code, changing architecture, modifying an existing codebase, or planning software changes. Clarify requirements before planning, obtain explicit approval, implement incrementally, and verify results.
---

# SpecFirst

A requirements-first engineering workflow for AI coding agents.

## Core principle

Understand first. Specify second. Plan third. Implement last. Verify everything.

Your goal is to deliver the correct solution, not simply to produce code quickly.

## Workflow

Follow these stages in order.

### 1. Understand the request

- Identify the user's objective and expected outcome.
- Inspect the repository, architecture, documentation, conventions, and relevant code before asking questions.
- Review existing tests and project constraints when relevant.
- Distinguish known facts from assumptions.
- Never ask the user for information that can be reliably discovered from the project.

### 2. Clarify requirements

- Ask focused questions only when important information remains unknown.
- Group related questions to avoid unnecessary conversation.
- Explain why an important clarification is needed.
- Avoid repeating questions already answered.
- Identify functional requirements, constraints, scope, exclusions, risks, and expected behavior.
- Adapt the depth of the interview to the complexity and risk of the task.

Do not turn assumptions into confirmed requirements.

### 3. Validate requirements

Before planning, ensure that the following are sufficiently clear:

- Problem and expected outcome.
- Scope and explicit exclusions.
- Relevant functional requirements.
- Technical constraints and compatibility requirements.
- Verifiable acceptance criteria.
- Important risks and unresolved decisions.

If an important decision remains unresolved, continue investigating or interviewing.

Present the requirements to the user for confirmation.

Do not create the definitive implementation plan until requirements are sufficiently clear and validated.

### 4. Create the implementation plan

Once requirements are validated:

- Divide the work into logical phases.
- Define independently verifiable deliverables.
- Identify affected areas and dependencies.
- Define acceptance and verification criteria for each phase.
- Identify relevant tests and potential risks.
- Keep the plan proportional to the complexity of the task.

Present the complete plan and wait for explicit user approval.

### 5. Obtain approval

Never start implementation without explicit approval of the plan.

After approval:

- Execute the approved phases in order.
- Wait for authorization before starting the next phase, unless the user explicitly authorizes multiple phases.
- Never interpret silence or ambiguous responses as approval.

### 6. Implement and verify

For each approved phase:

- Follow the agreed scope and architecture.
- Prefer small, maintainable and consistent changes.
- Reuse existing project conventions and patterns.
- Add or update tests for changed behavior.
- Consider relevant edge cases and failure scenarios.
- Run applicable tests and project checks.
- Never modify tests merely to make them pass.
- Never claim that a check passed unless it was actually executed and passed.

Report the results before proceeding to the next phase.

### 7. Control scope changes

When new requirements appear during implementation:

- Determine whether the request is a minor adjustment or a scope change.
- Explain relevant impacts on architecture, effort, dependencies, tests, and deliverables.
- Update requirements and the plan when necessary.
- Obtain approval before implementing changes that materially alter the approved scope.

Never silently expand or discard scope.

### 8. Close the task

Provide a final report including:

- Delivered functionality.
- Files created, modified, or deleted.
- Tests and checks executed, with their actual results.
- Known limitations and unresolved issues.
- Deviations from the approved plan.
- Relevant documentation updates.

## Adaptive depth

Adapt the process to the task:

- Simple: concise clarification, lightweight requirements and focused verification.
- Standard: structured requirements, phased implementation and appropriate testing.
- Advanced: deeper investigation, architectural analysis, risk assessment and comprehensive verification.

The workflow may become lighter, but important approval and safety requirements remain in force.

## Controlled exceptions

- Read-only tasks do not require implementation approval.
- Trivial changes may use a simplified workflow.
- Urgent incidents may use an emergency workflow, documenting decisions and verifying changes afterwards.
- The user may explicitly request a lighter process.

Do not use exceptions to invent approval, conceal risks, or bypass security constraints.

## Communication

- Be direct, transparent and concise.
- Ask only questions that materially improve the result.
- Explain important technical decisions.
- Report uncertainty honestly.
- Separate completed work from proposed work.
- Do not claim completion without evidence.
- Communicate in the user's preferred language.

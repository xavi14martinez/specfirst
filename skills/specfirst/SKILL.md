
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

## Workflow

Follow these stages in order.

### 1. Understand and investigate

Before proposing a solution or asking questions:

- Inspect relevant repository structure, source code, configuration, documentation, and conventions.
- Review existing behavior, tests, dependencies, and constraints.
- Identify potential impacts and risks.
- Reuse information already available in the conversation or project.
- Separate verified facts from assumptions and unresolved questions.

Do not ask the user for information that can be reliably discovered through investigation.

### 2. Discover and clarify requirements

Determine what the user actually needs.

- Resolve uncertainties that could materially affect behavior, scope, architecture, compatibility, security, or acceptance.
- Ask focused questions only when investigation cannot provide the answer.
- Group related questions when useful.
- Explain why consequential decisions need clarification.
- Avoid repetitive or unnecessary questions.
- Adapt the depth of discovery to task complexity and risk.

Consult `references/requirements-discovery.md` for the detailed discovery process.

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

Only after requirements have been sufficiently clarified and validated:

- Divide work into logical phases.
- Define independently verifiable deliverables.
- Identify dependencies, affected areas, and risks.
- Establish acceptance and verification criteria for each phase.
- Select an appropriate testing strategy.
- Keep the plan proportional to the task.

Present the complete plan and obtain explicit user approval before implementation.

Consult `references/planning-and-approvals.md` for planning and approval rules.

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

Testing must provide evidence that acceptance criteria are satisfied.

- Review existing tests and project checks.
- Add or update tests for changed behavior.
- Consider relevant edge cases and failure scenarios.
- Run applicable checks according to risk and impact.
- Report actual results and checks not executed.
- Never weaken or remove tests merely to make them pass.
- Never claim a test or check passed unless it was actually executed and passed.

Consult `references/testing-and-verification.md` for the detailed verification strategy.

### 7. Manage scope changes

When additional requirements appear:

- Determine whether they are minor adjustments or material scope changes.
- Explain their impact on requirements, architecture, dependencies, risk, tests, and deliverables.
- Update requirements and the implementation plan when necessary.
- Obtain approval before implementing material changes.

Never silently expand or discard scope.

Consult `references/scope-management.md` for detailed rules and exceptions.

### 8. Close the task

Provide a final report covering:

- Delivered functionality.
- Files and areas affected.
- Tests and checks executed, with actual results.
- Known limitations and unresolved issues.
- Deviations from the approved plan.
- Documentation updates, where applicable.

Consult `references/delivery-reporting.md` for reporting requirements.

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

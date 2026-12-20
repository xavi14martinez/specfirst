# SpecFirst Methodology

## 1. Purpose

SpecFirst is a requirements-first engineering methodology for AI coding agents.

Its purpose is to improve the reliability of AI-assisted software development by introducing a structured process before implementation begins.

The methodology focuses on a simple principle:

**Understand first. Specify second. Plan third. Implement last. Verify everything.**

Generating code is only one part of software engineering. Understanding the problem, validating requirements, managing scope, and verifying results are equally important.

SpecFirst provides a repeatable process for these activities without imposing unnecessary process overhead on simple tasks.

## 2. Design foundations

SpecFirst is built around five foundations.

### 2.1 Context before questions

An agent should inspect the active project and relevant documentation before asking the user for information.

Existing code, tests, configuration, and project conventions often answer questions that would otherwise be unnecessarily asked.

Investigation must remain targeted. Unrelated projects and external directories are outside the scope unless explicitly authorized.

### 2.2 Requirements before implementation

A user request is not necessarily a complete specification.

The agent must identify important uncertainties, clarify consequential decisions, and establish verifiable acceptance criteria when the task requires them.

Assumptions must remain distinguishable from confirmed requirements.

Simple, clearly specified changes should not be blocked by unnecessary discovery or formal requirements documentation.

### 2.3 Planning proportional to complexity

Implementation should follow a technically justified approach.

For meaningful software changes, SpecFirst uses a persistent `plan.md` document in the project root.

The plan is created only after the requirements have been sufficiently understood and the implementation impact has been investigated.

Small, isolated changes may use a concise implementation approach without creating a persistent plan.

### 2.4 Controlled implementation

Work is limited to the scope authorized by the user.

Meaningful work may be divided into logical phases with clear deliverables.

Material changes to scope, architecture, requirements, or risk require impact analysis and renewed authorization.

### 2.5 Verification through evidence

A change is not complete simply because code has been written.

Relevant tests and checks must be executed, and their actual results reported.

Unexecuted checks, failures, blockers, and limitations must remain visible.

## 3. The workflow

SpecFirst follows eight stages. The depth of each stage depends on task complexity and risk.

### Stage 1. Understand and investigate

Inspect the active workspace and relevant project files.

Understand:

- Existing functionality.
- Architecture and conventions.
- Relevant dependencies.
- Tests and verification infrastructure.
- Technical constraints and risks.

Ask only for information that cannot be reliably discovered through investigation.

Keep investigation proportional. A small change does not require an exhaustive audit.

### Stage 2. Discover and clarify requirements

Determine the actual problem and expected outcome.

When relevant, clarify:

- Functional requirements.
- Non-functional requirements.
- Scope and exclusions.
- User-facing behavior.
- Technical constraints.
- Important decisions.

Avoid unnecessary questionnaires and repeated questions.

Use reasonable defaults for low-impact decisions when they are safe and reversible.

### Stage 3. Validate requirements

For standard and high-risk work, establish:

- Problem and expected outcome.
- Included and excluded functionality.
- Relevant constraints.
- Acceptance criteria.
- Important risks and unresolved decisions.

Do not proceed to definitive planning while material requirements remain unresolved.

For small, clearly specified changes, the request itself may provide sufficient requirements and acceptance criteria. Do not introduce a formal validation step when it adds no meaningful value.

### Stage 4. Plan the implementation

Investigate the implementation impact and define a technical approach.

For meaningful software changes, prepare `plan.md`.

The document includes, as applicable:

- Objective.
- Scope and exclusions.
- Technical approach.
- Affected files and components.
- Implementation phases.
- Dependencies.
- Acceptance criteria.
- Testing and verification strategy.
- Risks and limitations.

The agent presents the proposed plan and waits for explicit approval before standard or high-risk implementation.

For small changes, use a concise approach instead of creating unnecessary planning documentation.

Existing plans must not be silently overwritten.

### Stage 5. Implement within authorized scope

Execute only work authorized by the user.

For small, clearly bounded changes, the user's direct implementation request provides authorization when the expected behavior and scope are unambiguous.

For standard and high-risk work, obtain explicit approval of the proposed approach before implementation.

Each implementation phase should have a clear objective and verifiable deliverables when phases add value.

The agent updates `plan.md` as work progresses, distinguishing pending, in-progress, completed, and blocked work.

Do not request redundant approval for work already explicitly authorized.

### Stage 6. Verify every deliverable

Verification is based on the behavior changed and the risks involved.

Depending on the project, this may include:

- Unit tests.
- Integration tests.
- API and contract tests.
- End-to-end tests.
- Regression tests.
- Type checking.
- Linting.
- Production builds.
- Security and performance checks.

The agent must never claim a check passed unless it actually executed successfully.

Use precise verification states:

- **Passed:** Executed successfully.
- **Failed:** Executed and reported a failure.
- **Blocked:** Could not execute because of an external limitation.
- **Not executed:** Was not run.
- **Not applicable:** Does not apply to the change.

### Stage 7. Manage scope changes

New information may reveal that the implementation approach is incomplete or incorrect.

SpecFirst distinguishes minor implementation adjustments from material scope changes.

Minor adjustments may be handled autonomously when they do not alter the agreed outcome or introduce meaningful new risk.

Material changes require impact analysis, an updated proposal, and user approval before implementation.

### Stage 8. Close the task

The agent provides a final delivery report describing:

- Delivered functionality.
- Files and components affected.
- Verification commands and actual results.
- Known limitations.
- Deviations from the approved approach, when applicable.
- Outstanding issues.

Update the persistent `plan.md` when one exists.

## 4. The role of plan.md

`plan.md` is the persistent execution record for a meaningful software change.

It connects requirements, decisions, implementation, and verification.

Its lifecycle is:

1. Requirements are investigated and validated.
2. Implementation impact is analyzed.
3. The proposed approach is documented.
4. The user approves the approach.
5. The approved plan is saved to the project root.
6. Implementation progresses through authorized work.
7. Actual progress and verification results are recorded.
8. The completed document is retained.

The plan must represent reality, not an idealized version of what was intended.

It must not contain invented test results, unverified file changes, or unapproved scope modifications.

A persistent plan is generally unnecessary for:

- Conceptual questions.
- Programming explanations.
- Read-only investigations.
- Trivial changes.
- Isolated, low-risk fixes with an obvious implementation.

The absence of `plan.md` for these tasks is not a process failure.

## 5. Approval and authorization model

User authorization is essential, but it must be proportional to the task.

SpecFirst distinguishes:

- Requirements validation.
- Approval of the implementation approach.
- Authorization to execute work.
- Approval of material scope changes.

These are separate decisions when the task requires them.

### Small changes

The user's direct request can authorize implementation when:

- The requested outcome is explicit.
- The scope is clearly bounded.
- The change is low risk.
- No consequential ambiguity remains.

Do not request formal approval for an implementation approach that merely restates the user's request.

### Standard changes

Present the proposed approach, relevant decisions, scope, and risks.

Obtain explicit approval before implementation.

### High-risk changes

Perform deeper investigation and risk assessment.

Obtain explicit approval of the approach and relevant safeguards before implementation.

Destructive or externally consequential actions require appropriate authorization regardless of task size.

Approval of an implementation plan does not authorize unrelated work.

Users may explicitly authorize multiple phases in advance. Do not request redundant approval for work already covered by that authorization.

## 6. Adaptive complexity

SpecFirst does not impose the same process overhead on every task.

### Conversational tasks

Examples:

- Programming explanations.
- Conceptual discussions.
- Questions about existing behavior.

Answer directly without unnecessary project inspection or implementation.

### Small tasks

Examples:

- Typographical fixes.
- Isolated configuration changes.
- Simple, well-defined bugs.
- Small behavior changes with clear expected outcomes.

Use brief investigation, a concise approach, focused implementation, and targeted verification.

Do not create a formal requirements specification or persistent plan unless a concrete reason justifies it.

### Standard tasks

Examples:

- New features.
- Non-trivial bug fixes.
- Refactoring.
- Changes affecting multiple components.

Use structured requirements, a persistent plan when appropriate, explicit approval, logical implementation phases, and relevant automated tests.

### High-risk tasks

Examples:

- Authentication and authorization.
- Sensitive data handling.
- Database migrations.
- Security-sensitive changes.
- Architectural changes.
- Destructive operations.

Include deeper architectural investigation, dependency analysis, risk assessment, detailed planning, explicit authorization, and comprehensive verification.

A task may move to a higher level when investigation reveals additional complexity or risk.

The process should be proportional to the complexity and consequences of the change.

## 7. Controlled exceptions

SpecFirst recognizes that not every interaction requires the complete workflow.

Examples include:

- Programming explanations.
- Conceptual discussions.
- Read-only code reviews.
- Simple questions about existing behavior.
- Trivial changes where a persistent plan would add no meaningful value.
- Urgent production incidents requiring immediate containment.

Exceptions must not be used to bypass security constraints, invent approval, or conceal unverified work.

## 8. Relationship with Anthropic Agent Skills

SpecFirst is inspired by Anthropic's public Agent Skills approach.

It adopts the Skill directory structure, `SKILL.md` conventions, and progressive disclosure of supporting references.

SpecFirst builds on these conventions by defining a requirements-first engineering methodology with proportional discovery, planning, authorization, controlled implementation, and evidence-based verification.

The project is independent and is not affiliated with or endorsed by Anthropic.

Relevant resources:

- [Anthropic Agent Skills](https://github.com/anthropics/skills)
- [Agent Skills specification](https://github.com/anthropics/skills/tree/main/spec)
- [Skill Creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator)

## 9. Intended outcome

SpecFirst aims to make AI-assisted software development more predictable, transparent, and verifiable.

It does not replace the coding agent or the engineer.

It provides a disciplined process for ensuring that implementation remains aligned with the problem the user actually wants to solve.

**The goal is not to generate more code. The goal is to deliver the right software, with evidence that it works.**

# SpecFirst Methodology

## 1. Purpose

SpecFirst is a requirements-first engineering methodology for AI coding agents.

Its purpose is to improve the reliability of AI-assisted software development by introducing a structured process before implementation begins.

The methodology focuses on a simple principle:

**Understand first. Specify second. Plan third. Implement last. Verify everything.**

Generating code is only one part of software engineering. Understanding the problem, validating requirements, managing scope, and verifying results are equally important.

SpecFirst provides a repeatable process for these activities.

## 2. Design foundations

SpecFirst is built around five foundations.

### 2.1 Context before questions

An agent should inspect the active project and relevant documentation before asking the user for information.

Existing code, tests, configuration, and project conventions often answer questions that would otherwise be unnecessarily asked.

Investigation must remain targeted. Unrelated projects and external directories are outside the scope unless explicitly authorized.

### 2.2 Requirements before implementation

A user request is not necessarily a complete specification.

The agent must identify important uncertainties, clarify consequential decisions, and establish verifiable acceptance criteria.

Assumptions must remain distinguishable from confirmed requirements.

### 2.3 Planning before execution

Implementation should follow an explicit, reviewed plan.

For meaningful software changes, SpecFirst uses a persistent `plan.md` document in the project root.

The plan is created only after requirements have been validated and the implementation impact has been investigated.

The user reviews and approves the plan before it is saved and implementation begins.

### 2.4 Controlled implementation

Work is divided into logical phases with clear deliverables.

Approval defines the boundaries of authorized implementation.

Material changes to scope, architecture, or requirements require impact analysis and renewed approval.

### 2.5 Verification through evidence

A change is not complete simply because code has been written.

Relevant tests and checks must be executed, and their actual results reported.

Unexecuted checks, failures, blockers, and limitations must remain visible.

## 3. The workflow

SpecFirst follows eight stages.

### Stage 1. Understand and investigate

Inspect the active workspace and relevant project files.

Understand:

- Existing functionality.
- Architecture and conventions.
- Relevant dependencies.
- Tests and verification infrastructure.
- Technical constraints and risks.

Ask only for information that cannot be reliably discovered through investigation.

### Stage 2. Discover and clarify requirements

Determine the actual problem and expected outcome.

Clarify relevant:

- Functional requirements.
- Non-functional requirements.
- Scope and exclusions.
- User-facing behavior.
- Technical constraints.
- Important decisions.

Avoid unnecessary questionnaires and repeated questions.

### Stage 3. Validate requirements

Present a requirements summary to the user.

Establish:

- Problem and expected outcome.
- Included and excluded functionality.
- Relevant constraints.
- Acceptance criteria.
- Important risks and unresolved decisions.

Do not proceed to definitive planning while material requirements remain unresolved.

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

The agent presents the complete plan and waits for explicit approval.

After approval, it creates or safely updates `plan.md` and verifies that the document reflects the approved work.

Existing plans must not be silently overwritten.

### Stage 5. Implement incrementally

Execute only authorized work.

Each phase must have a clear objective and verifiable deliverables.

The agent updates `plan.md` as work progresses, distinguishing pending, in-progress, completed, and blocked phases.

The default behavior is to complete one phase, report its results, and wait for authorization before starting the next.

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

### Stage 7. Manage scope changes

New information may reveal that the approved plan is incomplete or incorrect.

SpecFirst distinguishes minor implementation adjustments from material scope changes.

Minor adjustments may be handled autonomously when they do not alter the agreed outcome.

Material changes require impact analysis, an updated proposal, and user approval before implementation.

### Stage 8. Close the task

The agent provides a final delivery report describing:

- Delivered functionality.
- Files and components affected.
- Verification commands and actual results.
- Known limitations.
- Deviations from the approved plan.
- Outstanding issues.

The final `plan.md` remains as a record of the approved work and its actual execution.

## 4. The role of plan.md

`plan.md` is the persistent execution record for a software change.

It connects requirements, decisions, implementation, and verification.

Its lifecycle is:

1. Requirements are investigated and validated.
2. Implementation impact is analyzed.
3. The proposed plan is presented.
4. The user approves the plan.
5. The approved plan is saved to the project root.
6. Implementation progresses through authorized phases.
7. Actual progress and verification results are recorded.
8. The completed document is retained.

The plan must represent reality, not an idealized version of what was intended.

It must not contain invented test results, unverified file changes, or unapproved scope modifications.

For conceptual questions, read-only investigations, and trivial changes, creating a persistent plan may be unnecessary.

## 5. Approval and authorization model

User approval is a central part of SpecFirst.

The methodology distinguishes:

- Requirements validation.
- Approval of the implementation plan.
- Authorization to execute phases.
- Approval of material scope changes.

These are separate decisions.

Approval of an implementation plan does not authorize unrelated work.

Users may explicitly authorize multiple phases in advance, but the default remains incremental execution and reporting.

## 6. Adaptive complexity

SpecFirst does not impose the same process overhead on every task.

### Simple tasks

Use concise discovery, a lightweight plan where needed, and targeted verification.

### Standard tasks

Use structured requirements, a persistent plan, logical implementation phases, and relevant automated tests.

### Advanced tasks

Include deeper architectural investigation, dependency analysis, risk assessment, detailed planning, and comprehensive verification.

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

Exceptions must be explicit and must not be used to bypass security constraints, invent approval, or conceal unverified work.

## 8. Relationship with Anthropic Agent Skills

SpecFirst is inspired by Anthropic's public Agent Skills approach.

It adopts the Skill directory structure, `SKILL.md` conventions, and progressive disclosure of supporting references.

SpecFirst builds on these conventions by defining a requirements-first engineering methodology with explicit validation, persistent planning, approval gates, controlled implementation, and evidence-based verification.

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
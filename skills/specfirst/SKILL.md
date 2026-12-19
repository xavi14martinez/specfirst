---
name: specfirst
description: Requirements-first software engineering workflow for AI coding agents. Use when implementing features, fixing bugs, refactoring, modifying architecture, changing existing software, or making non-trivial codebase changes. Investigate context, clarify and validate requirements, create and approve a persistent implementation plan, implement incrementally, and verify every deliverable.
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
- Create a persistent `plan.md` for meaningful software changes.
- Obtain explicit approval before implementation.
- Deliver work in independently verifiable phases.
- Keep the implementation plan synchronized with actual progress.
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
- Verifiable
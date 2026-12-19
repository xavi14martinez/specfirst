# SpecFirst

**A requirements-first engineering workflow for AI coding agents.**

Understand first. Specify second. Plan third. Implement last. Verify everything.

SpecFirst is an engineering workflow designed to help AI coding agents build the right software, not just generate code faster.

Inspired by [Anthropic's Agent Skills](https://github.com/anthropics/skills), it combines the Agent Skills architecture with a structured, requirements-driven development methodology.

## Why SpecFirst?

AI coding agents have made software development faster, but generating code quickly does not guarantee that the solution is correct.

Common problems include:

- Implementing before understanding the actual requirements.
- Making assumptions instead of asking relevant questions.
- Planning before the problem and scope are clear.
- Modifying files without explicit approval.
- Introducing unrequested changes.
- Skipping meaningful verification.
- Claiming tests passed without actually running them.

SpecFirst introduces an engineering process that makes requirements, decisions, approvals, and verification explicit.

## How it works

SpecFirst follows eight stages:

1. **Understand and investigate** — Inspect the active project and relevant files before asking questions.
2. **Discover and clarify** — Identify missing information and ask only questions that materially affect the solution.
3. **Validate requirements** — Agree on the expected outcome, scope, constraints, and acceptance criteria.
4. **Plan the implementation** — Prepare a persistent `plan.md` with deliverables, phases, affected components, acceptance criteria, and verification strategy.
5. **Implement incrementally** — Execute approved phases without silently expanding scope.
6. **Verify every deliverable** — Run relevant tests and checks, reporting actual results.
7. **Manage scope changes** — Assess the impact of new requirements and obtain approval for material changes.
8. **Close the task** — Update the implementation plan and provide a final delivery report.

### The `plan.md` approach

For meaningful software changes, SpecFirst creates a `plan.md` file in the project's root directory.

The sequence is deliberate:

1. Investigate the existing project.
2. Discover and validate requirements.
3. Analyze implementation impact.
4. Prepare the complete implementation plan.
5. Present it to the user for approval.
6. Save the approved plan to `plan.md`.
7. Implement
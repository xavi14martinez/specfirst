
# SpecFirst

**A requirements-first engineering workflow for AI coding agents.**

Understand first. Specify second. Plan third. Implement last. Verify everything.

SpecFirst helps AI coding agents build the right software by introducing a structured engineering process before implementation begins.

Inspired by [Anthropic's Agent Skills](https://github.com/anthropics/skills), it combines the Agent Skills approach with a requirements-driven workflow covering discovery, validation, planning, implementation, testing, and delivery.

## Why SpecFirst?

AI coding agents can generate code quickly, but speed alone does not guarantee that the result solves the right problem.

Common problems include:

- Implementing before understanding the actual requirements.
- Making assumptions instead of clarifying important decisions.
- Creating implementation plans before the scope is clear.
- Introducing unapproved changes.
- Skipping meaningful tests or claiming checks passed without running them.
- Delivering code without explaining what changed or what remains unresolved.

SpecFirst addresses these problems by making requirements and verification first-class parts of the development workflow.

## How it works

SpecFirst follows eight stages:

1. **Understand and investigate** — Inspect the existing project, its architecture, conventions, dependencies, and constraints before asking questions.
2. **Discover and clarify** — Identify missing information and ask focused questions to understand what needs to be built.
3. **Validate requirements** — Agree on the expected outcome, scope, constraints, and acceptance criteria.
4. **Plan the implementation** — Create a phased plan with deliverables, dependencies, and verification criteria.
5. **Implement incrementally** — Work through approved phases without silently expanding scope.
6. **Verify every deliverable** — Run relevant tests and checks, and report actual evidence.
7. **Manage scope changes** — Assess the impact of new requirements and obtain approval for material changes.
8. **Close the task** — Provide a final report covering delivered work, verification results, and remaining limitations.

The implementation plan is deliberately created **after requirements have been clarified and validated**, not at the beginning of the conversation.

## Key principles

- Investigate before asking.
- Distinguish facts, decisions, and assumptions.
- Never treat assumptions as confirmed requirements.
- Validate requirements before planning.
- Obtain explicit approval before implementation.
- Break work into independently verifiable phases.
- Verify changes with evidence, not assumptions.
- Adapt the process to complexity and risk.
- Keep the user informed throughout the process.

## Installation

SpecFirst follows the Agent Skills directory structure.

### Claude Code

Clone the repository:

```bash
git clone https://github.com/xavi14martinez/specfirst.git
```

Copy the Skill into your project's Claude Code skills directory:

```bash
mkdir -p .claude/skills
cp -R specfirst/skills/specfirst .claude/skills/
```

Your project should contain:

```text
your-project/
└── .claude/
    └── skills/
        └── specfirst/
            ├── SKILL.md
            └── references/
                ├── requirements-discovery.md
                ├── planning-and-approvals.md
                ├── testing-and-verification.md
                ├── scope-management.md
                └── delivery-reporting.md
```

### Other AI coding agents

The Skill uses the `SKILL.md` format and progressive-disclosure approach documented by Anthropic.

For agents supporting Agent Skills, install the `skills/specfirst/` directory in the appropriate skills location documented by that agent.

Compatibility and installation paths may vary between tools.

## Usage

Once installed, ask your coding agent to use SpecFirst for a task.

For example:

```text
Use the SpecFirst workflow to implement user authentication
in this project.
```

Or:

```text
Use SpecFirst to investigate and fix the current API error.
```

The agent should follow the workflow, inspect the project first, clarify unresolved requirements, and present a plan for approval before implementation.

You can also explicitly request a lighter workflow for simple tasks.

## Project structure

```text
specfirst/
├── README.md
└── skills/
    └── specfirst/
        ├── SKILL.md
        └── references/
            ├── requirements-discovery.md
            ├── planning-and-approvals.md
            ├── testing-and-verification.md
            ├── scope-management.md
            └── delivery-reporting.md
```

The main `SKILL.md` defines the core workflow. Detailed guidance lives in separate reference documents, which the agent reads only when needed.

This keeps the main instructions focused while allowing more detailed guidance at each stage.

## Design philosophy

SpecFirst is not intended to replace an AI coding agent or dictate a particular technology stack.

It provides a consistent engineering process that helps agents:

- Understand the problem before writing code.
- Make decisions explicit and traceable.
- Keep implementation aligned with agreed requirements.
- Deliver changes in manageable increments.
- Demonstrate that the result has been properly verified.

The goal is not to add process for its own sake. It is to introduce the right amount of structure to improve software quality, predictability, and collaboration.

## Inspiration and references

SpecFirst is inspired by Anthropic's public work on Agent Skills:

- [Anthropic Agent Skills](https://github.com/anthropics/skills)
- [Agent Skills specification](https://github.com/anthropics/skills/tree/main/spec)
- [Skill Creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator)

SpecFirst is an independent project and is not affiliated with or endorsed by Anthropic.

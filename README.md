# SpecFirst

**A requirements-first engineering workflow for AI coding agents.**

Understand first. Specify second. Plan third. Implement last. Verify everything.

SpecFirst is an engineering methodology designed to help AI coding agents deliver the software users actually need — not just generate code faster.

It introduces a structured workflow for requirements discovery, technical planning, explicit approval, controlled implementation, and evidence-based verification.

Inspired by [Anthropic's Agent Skills](https://github.com/anthropics/skills), SpecFirst uses the Agent Skills architecture to distribute a reusable engineering workflow through a modular Skill.

---

## Why SpecFirst?

AI coding agents can generate code quickly, but speed alone does not guarantee a correct solution.

Common problems in AI-assisted development include:

- Implementing before understanding the actual requirements.
- Making assumptions instead of asking relevant questions.
- Planning before the problem and scope are clear.
- Modifying files without explicit approval.
- Introducing unrequested changes.
- Skipping meaningful verification.
- Claiming tests passed without actually running them.
- Losing track of implementation decisions and progress.

SpecFirst addresses these problems by making the engineering process explicit, structured, and verifiable.

**The goal is not to generate more code. The goal is to deliver the right software.**

## The workflow

SpecFirst follows eight stages:

| Stage | Name | Purpose |
|---|---|---|
| 01 | Understand and investigate | Inspect the project and relevant context before asking questions. |
| 02 | Discover and clarify | Identify missing information and resolve consequential uncertainties. |
| 03 | Validate requirements | Establish scope, constraints, expected outcomes, and acceptance criteria. |
| 04 | Plan the implementation | Define the technical approach and prepare a persistent implementation plan. |
| 05 | Implement incrementally | Execute approved work in logical, verifiable phases. |
| 06 | Verify every deliverable | Run relevant checks and report actual results. |
| 07 | Manage scope changes | Evaluate new requirements and obtain approval for material changes. |
| 08 | Close the task | Update the plan and provide a final delivery report. |

### The `plan.md` approach

For meaningful software changes, SpecFirst creates a persistent `plan.md` file in the project's root directory.

The plan connects the original requirements with technical decisions, implementation progress, and verification results.

Its lifecycle is deliberate:

1. Investigate the existing project.
2. Discover and validate requirements.
3. Analyze implementation impact.
4. Prepare the complete implementation plan.
5. Present the plan for user approval.
6. Save the approved plan to `plan.md`.
7. Implement the authorized work incrementally.
8. Record progress, verification results, and outstanding issues.

The plan is an execution record, not just a checklist. It must reflect what was actually implemented and verified.

## Installation

SpecFirst follows the [Agent Skills](https://github.com/anthropics/skills) directory structure.

To install it manually:

1. Clone or download this repository.
2. Copy the `skills/specfirst/` directory into the Skills directory configured by your AI coding agent.
3. Preserve the directory structure and all supporting files.
4. Restart or refresh the agent if its runtime requires it to discover newly installed Skills.

The destination directory depends on the agent and runtime being used. Consult its documentation for the appropriate Skills installation location.

The Skill is designed for environments that support the Agent Skills format. Compatibility with individual agents and runtimes should be verified before deployment.

### Repository installation

```bash
git clone https://github.com/xavi14martinez/specfirst.git
```

Copy the following directory into your agent's configured Skills location:

```text
skills/specfirst/
```

## Usage

Once installed, use SpecFirst when requesting non-trivial software changes.

For example:

```text
Use SpecFirst to implement a user notification system
in the current project.
```

Or:

```text
Use SpecFirst to investigate and fix the bug
affecting the application settings endpoint.
```

The agent should then follow the workflow:

1. Inspect the relevant project context.
2. Identify missing requirements and ask focused questions when necessary.
3. Validate the expected outcome and acceptance criteria.
4. Prepare an implementation plan.
5. Request approval before implementation.
6. Execute the approved work.
7. Verify the changes and report the actual results.

The user remains in control of requirements, implementation scope, and authorization.

## Design principles

SpecFirst is built around a set of engineering principles:

**Context before questions**

Investigate the active project before asking the user for information that may already be available in the codebase.

**Requirements before implementation**

Distinguish confirmed requirements from assumptions. Resolve consequential uncertainties before planning.

**Planning before execution**

Define the technical approach, affected components, implementation phases, and verification strategy before modifying the project.

**Explicit approval**

Obtain approval for the implementation plan before starting meaningful changes. Approval does not authorize unrelated work.

**Controlled implementation**

Deliver changes incrementally, keep the plan synchronized, and avoid silently expanding scope.

**Verification through evidence**

Report actual test and check results. Never claim that something passed if it was not executed successfully.

**Proportionality**

Adapt the workflow to the complexity and risk of the task. A conceptual question should not trigger a full implementation process.

## When to use SpecFirst

SpecFirst is intended for tasks where a structured engineering process adds value.

| Scenario | Recommended |
|---|---|
| Implementing a new feature | Yes |
| Fixing a non-trivial bug | Yes |
| Refactoring existing functionality | Yes |
| Changing application architecture | Yes |
| Modifying APIs or data contracts | Yes |
| Security-sensitive code changes | Yes |
| Simple programming questions | No |
| Conceptual explanations | No |
| Read-only code reviews | No |
| Trivial changes | Usually not necessary |

The methodology explicitly supports exceptions for tasks that do not require the complete workflow.

## Project structure

```text
specfirst/
├── docs/
│   └── methodology.md
├── skills/
│   └── specfirst/
│       ├── SKILL.md
│       ├── references/
│       │   ├── requirements-discovery.md
│       │   ├── planning-and-approvals.md
│       │   ├── testing-and-verification.md
│       │   ├── scope-management.md
│       │   └── delivery-reporting.md
│       └── evals/
│           ├── evals.json
│           ├── run-checks.mjs
│           ├── validate-evals.mjs
│           └── test/
│               └── validate-evals.test.mjs
├── .gitignore
├── LICENSE
└── README.md
```

### Core components

- **`SKILL.md`** — Defines the main workflow, principles, and instructions for AI coding agents.
- **`references/`** — Provides detailed guidance for individual workflow stages through progressive disclosure.
- **`evals/`** — Contains evaluation scenarios and automated checks for the evaluation dataset.
- **`docs/methodology.md`** — Documents the methodology, design foundations, approval model, and intended behavior.

## Validation

SpecFirst includes automated checks for its evaluation definitions and validator.

Requirements:

- Node.js

Run:

```bash
node skills/specfirst/evals/run-checks.mjs
```

The
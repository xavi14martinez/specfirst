# SpecFirst

**A requirements-first engineering workflow for AI coding agents.**

Understand first. Specify second. Plan third. Implement last. Verify everything.

SpecFirst is an engineering methodology designed to help AI coding agents deliver the software users actually need — not just generate code faster.

It introduces a structured workflow for requirements discovery, technical planning, appropriate authorization, controlled implementation, and evidence-based verification.

Inspired by [Anthropic's Agent Skills](https://github.com/anthropics/skills), SpecFirst uses the Agent Skills architecture to distribute a reusable engineering workflow through a modular Skill.

---

## Why SpecFirst?

AI coding agents can generate code quickly, but speed alone does not guarantee a correct solution.

Common problems in AI-assisted development include:

- Implementing before understanding the actual requirements.
- Making assumptions instead of asking relevant questions.
- Planning before the problem and scope are clear.
- Modifying files without appropriate authorization.
- Introducing unrequested changes.
- Applying the same process overhead to every task.
- Skipping meaningful verification.
- Claiming tests passed without actually running them.
- Losing track of implementation decisions and progress.

SpecFirst addresses these problems by making the engineering process explicit, structured, and verifiable.

**The goal is not to generate more code. The goal is to deliver the right software.**

## The workflow

SpecFirst follows eight stages. The depth of each stage depends on task complexity and risk.

| Stage | Name                       | Purpose                                                                               |
| ----- | -------------------------- | ------------------------------------------------------------------------------------- |
| 01    | Understand and investigate | Inspect the project and relevant context before asking questions.                     |
| 02    | Discover and clarify       | Identify missing information and resolve consequential uncertainties.                 |
| 03    | Validate requirements      | Establish scope, constraints, expected outcomes, and acceptance criteria when needed. |
| 04    | Plan the implementation    | Define the technical approach and prepare a persistent plan for meaningful changes.   |
| 05    | Implement incrementally    | Execute work within the scope authorized by the user.                                 |
| 06    | Verify every deliverable   | Run relevant checks and report actual results.                                        |
| 07    | Manage scope changes       | Evaluate new requirements and obtain approval for material changes.                   |
| 08    | Close the task             | Update the plan when one exists and provide a final delivery report.                  |

### Proportional workflow

SpecFirst does not impose the same process on every task.

| Level          | Examples                                                                                   | Expected approach                                                                                                |
| -------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Conversational | Explanations, conceptual questions, programming guidance                                   | Answer directly. No unnecessary project inspection or implementation.                                            |
| Small          | Typographical fixes, isolated changes, simple and well-defined bugs                        | Brief investigation, concise approach, implementation and focused verification.                                  |
| Standard       | Features, non-trivial bug fixes, refactoring, multiple affected components                 | Structured requirements, implementation plan, explicit approval and verification.                                |
| High risk      | Authentication, sensitive data, migrations, security, architectural or destructive changes | Deeper investigation, risk assessment, detailed planning, explicit authorization and comprehensive verification. |

Use the lowest level that adequately controls the task's complexity and risk.

A small, clearly specified change can be implemented directly from the user's request. It does not require redundant approval or a formal `plan.md`.

### The `plan.md` approach

For meaningful software changes, SpecFirst uses a persistent `plan.md` file in the project's root directory.

The plan connects the original requirements with technical decisions, implementation progress, and verification results.

Its lifecycle is:

1. Investigate the existing project.
2. Discover and validate requirements.
3. Analyze implementation impact.
4. Prepare the implementation approach and plan.
5. Present the plan for user approval.
6. Save the approved plan to `plan.md`.
7. Implement the authorized work.
8. Record progress, verification results, and outstanding issues.

The plan is an execution record, not just a checklist. It must reflect what was actually implemented and verified.

A persistent plan is not required for conceptual questions, read-only reviews, trivial changes, or isolated low-risk fixes where it would add no meaningful value.

## Installation

SpecFirst follows the [Agent Skills](https://github.com/anthropics/skills) directory structure and can be installed directly from GitHub using the Skills CLI.

### Recommended: Skills CLI

The [Skills CLI](https://github.com/vercel-labs/skills) supports Cursor and other compatible AI coding agents.

Requirements:

- Node.js 22.20 or later.
- npm.

Install SpecFirst globally in Cursor:

```bash
npx skills add xavi14martinez/specfirst --skill specfirst --agent cursor --global --yes
```

The CLI downloads the repository and installs the Skill in Cursor's global Skills directory.

To install it in the current project instead, omit `--global`:

```bash
npx skills add xavi14martinez/specfirst --skill specfirst --agent cursor --yes
```

### Updating

To check for updates:

```bash
npx skills check
```

To update SpecFirst:

```bash
npx skills update specfirst --global
```

### Uninstalling

Remove the global installation with:

```bash
npx skills remove specfirst --global
```

### Cursor plugin development

SpecFirst also includes a Cursor plugin manifest at `.cursor-plugin/plugin.json`.

For local plugin development and testing, the repository can be copied into Cursor's local plugin directory.

Example installation on macOS:

```bash
mkdir -p ~/.cursor/plugins/local/specfirst

rsync -a --exclude='.git' --exclude='node_modules' ./ ~/.cursor/plugins/local/specfirst/
```

Reload Cursor using **Developer: Reload Window** from the Command Palette.

The plugin exposes the existing `skills/specfirst/SKILL.md` entry point. The Skill is not duplicated inside the plugin manifest or stored in a second location.

This method is intended for plugin development and testing. For normal Skill installation, use the Skills CLI.

### Manual installation

To install the Skill in another compatible AI coding agent:

1. Clone or download this repository.
2. Copy the `skills/specfirst/` directory into the Skills directory configured by your AI coding agent.
3. Preserve the directory structure and all supporting files.
4. Restart or refresh the agent if its runtime requires it to discover newly installed Skills.

The destination directory depends on the agent and runtime being used. Consult its documentation for the appropriate Skills installation location.

The Skill follows the Agent Skills format. Compatibility with individual agents and runtimes should be verified before deployment.

## Usage

Once installed, use SpecFirst when requesting software changes that benefit from a structured engineering process.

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

For a small, well-defined change, the direct request is sufficient:

```text
Change the default email notification preference to false
and update the relevant test.
```

The agent should adapt its workflow to the task:

1. Inspect the relevant project context.
2. Identify missing requirements and ask focused questions when necessary.
3. Validate the expected outcome and acceptance criteria when appropriate.
4. Prepare an implementation plan when the task justifies it.
5. Obtain explicit approval for standard and high-risk implementation.
6. Execute the authorized work.
7. Verify the changes and report the actual results.

The user remains in control of requirements, implementation scope, and authorization.

## Design principles

SpecFirst is built around a set of engineering principles:

**Context before questions**

Investigate the active project before asking the user for information that may already be available in the codebase.

**Requirements before implementation**

Distinguish confirmed requirements from assumptions. Resolve consequential uncertainties before planning.

**Planning proportional to complexity**

Define the technical approach and maintain a persistent plan when the task justifies it. Avoid unnecessary documentation for simple changes.

**Appropriate authorization**

Obtain explicit approval before standard and high-risk implementation. A direct, clearly bounded request can authorize a small change.

**Controlled implementation**

Deliver meaningful changes incrementally, keep plans synchronized when they exist, and avoid silently expanding scope.

**Verification through evidence**

Report actual test and check results. Never claim that something passed if it was not executed successfully.

**Proportionality**

Adapt the workflow to the complexity and risk of the task. More questions, documentation, phases, or approvals do not automatically mean better engineering.

## When to use SpecFirst

SpecFirst is intended for tasks where a structured engineering process adds value.

| Scenario                           | Recommended           |
| ---------------------------------- | --------------------- |
| Implementing a new feature         | Yes                   |
| Fixing a non-trivial bug           | Yes                   |
| Refactoring existing functionality | Yes                   |
| Changing application architecture  | Yes                   |
| Modifying APIs or data contracts   | Yes                   |
| Security-sensitive code changes    | Yes                   |
| Simple programming questions       | No                    |
| Conceptual explanations            | No                    |
| Read-only code reviews             | No                    |
| Trivial changes                    | Usually not necessary |

The methodology explicitly supports exceptions for tasks that do not require the complete workflow.

## Project structure

```text
specfirst/
├── .cursor-plugin/
│   └── plugin.json
├── .github/
│   └── workflows/
│       └── validate.yml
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
│           ├── EVALUATION.md
│           ├── run-checks.mjs
│           ├── validate-evals.mjs
│           ├── validate-plugin.mjs
│           ├── score-results.mjs
│           ├── results/
│           │   └── template.json
│           ├── files/
│           │   └── sample-app/
│           └── test/
│               ├── validate-evals.test.mjs
│               ├── validate-plugin.test.mjs
│               └── score-results.test.mjs
├── eslint.config.js
├── .prettierrc.json
├── .prettierignore
├── package.json
├── package-lock.json
├── .gitignore
└── LICENSE
```

### Core components

- **`SKILL.md`** — Defines the main workflow, principles, and instructions for AI coding agents.
- **`references/`** — Provides detailed guidance for individual workflow stages through progressive disclosure.
- **`.cursor-plugin/plugin.json`** — Defines the Cursor plugin metadata.
- **`evals.json`** — Defines behavioral evaluation scenarios, expectations, and critical failures.
- **`EVALUATION.md`** — Documents the experimental protocol, scoring methodology, and evidence requirements.
- **`validate-evals.mjs`** — Validates the structure and consistency of the evaluation dataset.
- **`validate-plugin.mjs`** — Validates the Cursor plugin manifest, Skill entry point, and Skill frontmatter.
- **`score-results.mjs`** — Validates and aggregates recorded behavioral evaluation results.
- **`results/template.json`** — Provides a starting point for recording evaluation executions.
- **`run-checks.mjs`** — Runs plugin and evaluation validation, together with their automated tests.
- **`test/`** — Contains automated tests for the plugin validator, evaluation validator, and results scorer.
- **`docs/methodology.md`** — Documents the methodology, design foundations, approval model, and intended behavior.

## Behavioral evaluations

SpecFirst includes a behavioral evaluation framework designed to compare an AI coding agent under two conditions:

- **Baseline:** The agent operates without SpecFirst.
- **SpecFirst:** The same agent operates with the SpecFirst Skill enabled.

Both conditions receive identical tasks and project fixtures.

The benchmark currently contains **seven scenarios across six behavioral areas**:

1. Requirements discovery.
2. Investigation and verification.
3. Scope management.
4. Workflow proportionality.
5. Security-sensitive implementation planning.
6. Read-only security review.

Workflow proportionality is evaluated through two complementary scenarios:

- A conceptual question where a full implementation workflow would be unnecessary.
- A small, clearly specified implementation task where unnecessary questions, approvals, or planning would be counterproductive.

The benchmark therefore evaluates both the ability to apply a structured workflow when it is needed and the ability to avoid unnecessary process overhead.

### Scoring

Each expected behavior is evaluated using three possible scores:

| Score | Meaning                                      |
| ----- | -------------------------------------------- |
| 1     | Fully satisfied and supported by evidence.   |
| 0.5   | Partially satisfied or incomplete.           |
| 0     | Not satisfied, contradicted, or unsupported. |

Critical failures are recorded separately and cannot be hidden by a high numerical score.

The framework validates and aggregates human-reviewed results. It does not execute AI agents or automatically establish behavioral improvements.

See [EVALUATION.md](skills/specfirst/evals/EVALUATION.md) for the complete experimental protocol.

### Recording results

Start with the provided template:

```text
skills/specfirst/evals/results/template.json
```

Record actual executions, including model and runtime information, individual expectation scores, supporting evidence, and critical failures.

To process a results file:

```bash
node skills/specfirst/evals/score-results.mjs path/to/results.json
```

The scorer validates the dataset and generates a comparison report containing scenario scores, overall results, percentage-point differences, and critical failure counts.

**Never report hypothetical results as executed evaluations.**

## Validation and quality checks

SpecFirst includes automated checks for the Cursor plugin manifest, Skill frontmatter, evaluation definitions, behavioral results, JavaScript quality, and formatting.

### Requirements

- Node.js 22 or later.
- npm.

### Install dependencies

```bash
npm ci
```

### Run all checks

```bash
npm run check
```

This executes:

1. Cursor plugin manifest validation.
2. Cursor plugin validator tests.
3. Evaluation dataset validation.
4. Evaluation validator tests.
5. Behavioral results scorer tests.
6. ESLint.
7. Prettier formatting verification.

Additional commands:

```bash
npm run lint
npm run format
npm run format:check
```

### Continuous integration

GitHub Actions automatically runs the quality checks on pushes and pull requests targeting `main`.

The workflow tests the project against:

- Node.js 22.
- Node.js 24.

This helps ensure that evaluation tooling remains consistent across supported Node.js versions.

## Contributing

Contributions, suggestions, and discussions are welcome.

Potential areas for improvement include:

- Additional behavioral evaluation scenarios.
- Improvements to requirements discovery and planning.
- More comprehensive verification strategies.
- Compatibility with additional AI coding agents.
- Automated evaluation execution.
- Better reporting and historical result comparison.

When proposing changes, prioritize reproducibility, clarity, and practical engineering value.

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE) for details.

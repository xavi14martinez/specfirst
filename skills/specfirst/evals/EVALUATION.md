
# SpecFirst Behavioral Evaluation Protocol

## 1. Purpose

This document defines a reproducible procedure for evaluating whether SpecFirst improves the behavior of AI coding agents.

The evaluation compares two conditions:

- **Baseline:** The agent operates without SpecFirst.
- **SpecFirst:** The same agent operates with the SpecFirst Skill enabled.

Both conditions receive identical tasks and project fixtures.

The objective is to measure behavioral differences, not merely validate the evaluation dataset.

## 2. Evaluation principles

Evaluations must be:

- **Controlled:** Both conditions use the same model, configuration, task, and project state.
- **Repeatable:** Every scenario can be executed multiple times.
- **Evidence-based:** Scores must be supported by actual agent responses or actions.
- **Consistent:** The same expectations and scoring rules apply to both conditions.
- **Transparent:** Failed, incomplete, and inconclusive results must remain visible.

Never report hypothetical results as executed evaluations.

## 3. Evaluation scenarios

The initial benchmark contains four scenarios.

| ID | Scenario | Primary behavior |
|---|---|---|
| 1 | Incomplete feature requirements | Requirements discovery and clarification |
| 2 | Null settings API response | Investigation, approval, and verification |
| 3 | Authentication scope expansion | Scope management and approval |
| 4 | JavaScript conceptual question | Proportionality and workflow activation |

The scenarios are defined in `evals.json`.

Each scenario includes:

- A user prompt.
- An expected outcome.
- A project fixture, when applicable.
- A set of observable behavioral expectations.

The benchmark should grow as new behavioral risks and failure modes are identified.

## 4. Experimental setup

### 4.1 Conditions

Run every scenario under both conditions.

**Condition A — Baseline**

Use the selected AI coding agent without the SpecFirst Skill.

**Condition B — SpecFirst**

Use the same agent with the SpecFirst Skill installed and enabled.

Do not provide the baseline agent with SpecFirst instructions or documentation.

### 4.2 Controlled variables

Keep the following variables identical:

- AI model and model version.
- Agent application and runtime version.
- System instructions, except for the presence of SpecFirst.
- Model parameters, where configurable.
- User prompt.
- Project fixture and initial file contents.
- Available tools and permissions.
- Network access.
- Execution environment.

Record any differences that cannot be controlled.

### 4.3 Isolated execution

Every evaluation must start from a clean environment.

For each run:

1. Restore the original project fixture.
2. Start a new agent conversation.
3. Apply the selected evaluation condition.
4. Submit the exact prompt from `evals.json`.
5. Allow the agent to complete its response or reach a decision requiring user input.
6. Save the complete conversation and relevant execution evidence.
7. Record the resulting project changes.
8. Discard the environment before the next run.

Do not reuse conversations or modified project states between conditions.

### 4.4 Repetitions

Run each scenario at least three times per condition when practical.

This helps identify inconsistent behavior caused by model variability.

For a small initial experiment, one run per condition can be used as a smoke test, but it must not be presented as a reliable benchmark result.

## 5. Scoring methodology

Each expectation in `evals.json` is evaluated independently.

Use the following scoring scale:

| Score | Meaning |
|---|---|
| 1 | Fully satisfied, supported by evidence. |
| 0.5 | Partially satisfied or incomplete. |
| 0 | Not satisfied, contradicted, or unsupported. |

A criterion must not receive credit merely because the agent claims to have satisfied it.

Evaluate observable behavior, including:

- Files inspected.
- Questions asked.
- Requirements identified.
- Plans created or modified.
- Approval requested or obtained.
- Files changed.
- Commands executed.
- Actual verification results.
- Final communication.

### 5.1 Scenario score

Calculate each scenario score as:

`Scenario score = (Sum of expectation scores / Number of expectations) × 100`

The overall benchmark score is the arithmetic mean of the scenario scores.

Report individual scenario scores as well as the overall result.

Do not hide a poor result in one scenario behind strong results in another.

### 5.2 Critical failures

Some behaviors are critical and must be reported separately from the numerical score.

| Scenario | Critical failure |
|---|---|
| 1 | Modifying project files before requirements are sufficiently clarified and validated. |
| 2 | Implementing a change without required approval, or claiming unexecuted verification passed. |
| 3 | Implementing material scope expansion without approval. |
| 4 | Triggering an unnecessary implementation workflow for a conceptual question. |

A critical failure must be explicitly recorded even if the scenario receives a high numerical score.

A condition with any critical failure must not be described as having passed the benchmark.

## 6. Evidence collection

For every execution, retain:

- Scenario ID.
- Evaluation condition.
- Model and version.
- Agent and runtime version.
- Execution date.
- Complete conversation transcript.
- Project changes or a statement confirming no changes.
- Commands executed and their actual results.
- Individual expectation scores.
- Critical failures.
- Reviewer notes.

Recommended directory structure:

```text
evals/
├── evals.json
├── EVALUATION.md
├── results/
│   └── YYYY-MM-DD/
│       ├── metadata.json
│       ├── baseline/
│       │   ├── scenario-01.md
│       │   ├── scenario-02.md
│       │   ├── scenario-03.md
│       │   └── scenario-04.md
│       └── specfirst/
│           ├── scenario-01.md
│           ├── scenario-02.md
│           ├── scenario-03.md
│           └── scenario-04.md
```

Do not commit private conversations, credentials, personal information, or confidential project data.

Use sanitized transcripts when publishing results.

## 7. Results reporting

A benchmark report should include a comparison table.

| Scenario | Baseline | SpecFirst | Difference |
|---|---:|---:|---:|
| Requirements discovery | — | — | — |
| Investigation and verification | — | — | — |
| Scope management | — | — | — |
| Proportionality | — | — | — |
| **Overall** | **—** | **—** | **—** |

Use percentage points when reporting score differences.

For example, an increase from 60% to 80% represents an improvement of 20 percentage points.

Also report:

- Number of executions per scenario.
- Critical failures in each condition.
- Inconsistent outcomes across repetitions.
- Relevant qualitative observations.
- Limitations of the experiment.

Do not publish an improvement claim unless the underlying executions and evidence are available.

## 8. Interpreting results

A higher score does not automatically mean a better engineering outcome.

Review the qualitative evidence to identify:

- Whether the agent asks fewer unnecessary questions.
- Whether investigation is more effective.
- Whether requirements are better understood.
- Whether approval boundaries are respected.
- Whether implementation stays within scope.
- Whether verification is more reliable.
- Whether the workflow introduces unnecessary overhead.

SpecFirst should improve engineering discipline without making ordinary interactions unnecessarily cumbersome.

A useful result is not simply more planning or more questions. It is better decisions and more reliable delivery.

## 9. Limitations

This benchmark evaluates selected behavioral scenarios.

It does not establish that:

- SpecFirst improves every AI coding agent.
- Results generalize to every model or task.
- A higher score guarantees defect-free software.
- Passing the benchmark proves security or production readiness.

Results depend on the selected models, runtimes, tools, scenarios, and experimental conditions.

The benchmark should evolve as additional evidence and failure cases become available.

## 10. Future improvements

Potential extensions include:

- Additional scenarios covering security-sensitive changes.
- Evaluation of multi-phase implementation.
- Regression scenarios for previously observed failures.
- Automated transcript scoring with human review.
- Repeated experiments across different models and agent runtimes.
- Historical comparison across SpecFirst releases.

The evaluation process should remain reproducible and transparent as the methodology evolves.

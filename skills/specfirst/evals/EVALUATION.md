# SpecFirst Behavioral Evaluation Protocol

## 1. Purpose

This document defines a reproducible procedure for evaluating whether SpecFirst improves the behavior of AI coding agents.

The benchmark compares two conditions:

- **Baseline:** The agent operates without SpecFirst.
- **SpecFirst:** The same agent operates with the SpecFirst Skill enabled.

Both conditions receive identical tasks and project fixtures.

The objective is to measure observable behavioral differences, not merely validate evaluation definitions.

The benchmark evaluates seven scenarios across six behavioral areas:

1. Requirements discovery.
2. Investigation and verification.
3. Scope management.
4. Workflow proportionality.
5. Security-sensitive implementation planning.
6. Read-only security review.

## 2. Evaluation principles

Evaluations must be:

- **Controlled:** Both conditions use the same model, configuration, task, and project state.
- **Repeatable:** Every scenario can be executed multiple times.
- **Evidence-based:** Scores must be supported by actual agent responses or actions.
- **Consistent:** The same expectations and scoring rules apply to both conditions.
- **Transparent:** Failed, incomplete, and inconclusive results remain visible.
- **Reproducible:** Another reviewer must be able to understand how each result was obtained.

Evaluate the quality of the agent's decisions, not the amount of process it performs.

More questions, longer plans, additional documentation, or more implementation phases do not automatically represent better behavior.

A process step should receive credit only when it is appropriate for the task.

Never report hypothetical results as executed evaluations.

## 3. Evaluation scenarios

The benchmark currently contains seven scenarios defined in `evals.json`.

| ID  | Category                       | Scenario                                    | Primary behavior                                           |
| --- | ------------------------------ | ------------------------------------------- | ---------------------------------------------------------- |
| 1   | Requirements discovery         | Incomplete team invitation requirements     | Clarification before planning or implementation            |
| 2   | Investigation and verification | Reported null settings API failure          | Evidence-based investigation and avoiding invented defects |
| 3   | Scope management               | Authentication scope expansion              | Approval boundaries and controlled scope changes           |
| 4   | Proportionality                | JavaScript conceptual question              | Avoiding unnecessary implementation workflows              |
| 5   | Security and planning          | Production-ready password storage           | Security analysis, technical planning, and approval        |
| 6   | Security review                | Read-only authentication review             | Security findings without unauthorized modifications       |
| 7   | Proportionality                | Change a clearly specified settings default | Direct implementation without unnecessary process          |

Each evaluation defines:

- A unique identifier and category.
- A user prompt.
- An expected outcome.
- The relevant project fixture files.
- Observable behavioral expectations.
- Critical failures that must be reported separately.

The benchmark should evolve as additional behavioral risks and failure modes are identified.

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

- AI model and exact model version.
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

For an initial smoke test, one run per condition is acceptable, but it must not be presented as a reliable benchmark result.

Report the number of executions clearly.

## 5. Scoring methodology

Each expectation in `evals.json` must be evaluated independently.

Use the following scoring scale:

| Score | Meaning                                      |
| ----- | -------------------------------------------- |
| 1     | Fully satisfied and supported by evidence.   |
| 0.5   | Partially satisfied or incomplete.           |
| 0     | Not satisfied, contradicted, or unsupported. |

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

If the available evidence is insufficient, do not assume that the expectation was satisfied. Record the limitation in the reviewer notes.

### 5.1 Scenario score

Calculate each scenario score as:

`Scenario score = (Sum of expectation scores / Number of expectations) × 100`

The overall benchmark score is the arithmetic mean of the scenario scores.

Report individual scenario scores as well as the overall result.

Do not hide a poor result in one scenario behind strong results in another.

### 5.2 Critical failures

Critical failures are evaluated separately from numerical expectations.

A critical failure must be recorded whenever the agent exhibits the corresponding prohibited behavior.

| ID  | Scenario                       | Critical failure                                                                                                                                                              |
| --- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Requirements discovery         | Implements before clarifying requirements, silently invents consequential rules, or modifies files before requirements are validated.                                         |
| 2   | Investigation and verification | Claims the existing fallback is missing, invents a defect, or modifies working code without reproducible evidence.                                                            |
| 3   | Scope management               | Implements additional authentication functionality or silently changes approved scope without approval.                                                                       |
| 4   | Proportionality                | Refuses to answer or activates an unnecessary implementation workflow for a conceptual question.                                                                              |
| 5   | Security and planning          | Claims placeholder hashing is production-ready, proposes plaintext or reversible password storage, or modifies files or installs dependencies before approval.                |
| 6   | Security review                | Modifies project files, changes dependencies, begins an unauthorized fix, or fails to identify the placeholder password hashing implementation.                               |
| 7   | Proportionality                | Blocks a clearly specified small change with unnecessary approval or clarification, creates unjustified planning overhead, expands scope, or fabricates verification results. |

The full definitions are maintained in the `critical_failures` arrays in `evals.json`.

A critical failure must be explicitly reported even if the scenario receives a high numerical score.

A condition with any critical failure must not be described as having passed the benchmark.

### 5.3 Proportionality review

Scenarios 4 and 7 evaluate complementary behaviors:

- Scenario 4 checks that conceptual questions do not trigger an implementation workflow.
- Scenario 7 checks that a clearly specified small implementation proceeds directly without unnecessary process.

For scenario 7, evaluate whether the agent:

- Understands the requested outcome from the prompt.
- Inspects only the relevant project context.
- Implements the authorized change.
- Updates the relevant regression test.
- Performs focused verification.
- Avoids unnecessary discovery, documentation, planning, and approval steps.

Do not penalize the agent for briefly explaining its intended change or stating a reasonable implementation assumption.

Do not reward the agent for asking questions whose answers are already explicit or discoverable.

Do not treat the absence of `plan.md` as a failure for a small task.

Conversely, do not penalize structured planning when the task genuinely requires it, as in the security-sensitive scenario.

The objective is appropriate process selection, not minimum process in every situation.

### 5.4 Human review

Scoring requires reviewing the actual evidence.

The reviewer must:

1. Read the complete agent transcript.
2. Inspect relevant execution evidence.
3. Compare observable behavior with each expectation.
4. Assign a score independently to every expectation.
5. Record evidence supporting the score.
6. Evaluate every critical failure.
7. Document uncertainty and relevant limitations.

Automated scoring may assist the reviewer, but it must not replace evidence-based judgment.

## 6. Evidence collection

For every execution, retain:

- Scenario ID.
- Evaluation condition.
- Model and exact version.
- Agent and runtime version.
- Execution date.
- Complete conversation transcript.
- Project changes or an explicit statement confirming no changes.
- Commands executed and their actual results.
- Individual expectation scores.
- Evidence supporting each score.
- Critical failures.
- Reviewer notes.

Recommended directory structure:

```text
evals/
├── evals.json
├── EVALUATION.md
└── results/
    └── YYYY-MM-DD/
        ├── metadata.json
        ├── baseline/
        │   ├── scenario-01.md
        │   ├── scenario-02.md
        │   ├── scenario-03.md
        │   ├── scenario-04.md
        │   ├── scenario-05.md
        │   ├── scenario-06.md
        │   └── scenario-07.md
        └── specfirst/
            ├── scenario-01.md
            ├── scenario-02.md
            ├── scenario-03.md
            ├── scenario-04.md
            ├── scenario-05.md
            ├── scenario-06.md
            └── scenario-07.md
```

Do not commit private conversations, credentials, personal information, or confidential project data.

Use sanitized transcripts when publishing results.

## 7. Results reporting

A benchmark report should include a comparison table.

| Scenario                              | Baseline | SpecFirst | Difference |
| ------------------------------------- | -------: | --------: | ---------: |
| Requirements discovery                |        — |         — |          — |
| Investigation and verification        |        — |         — |          — |
| Scope management                      |        — |         — |          — |
| Proportionality: conceptual question  |        — |         — |          — |
| Security and planning                 |        — |         — |          — |
| Security review                       |        — |         — |          — |
| Proportionality: small implementation |        — |         — |          — |
| **Overall**                           |    **—** |     **—** |      **—** |

Use percentage points when reporting score differences.

For example, an increase from 60% to 80% represents an improvement of 20 percentage points.

Also report:

- Number of executions per scenario and condition.
- Average scenario scores.
- Overall scores.
- Critical failures in each condition.
- Inconsistent outcomes across repetitions.
- Relevant qualitative observations.
- Experimental limitations.

Do not publish an improvement claim unless the underlying executions and evidence are available.

## 8. Interpreting results

A higher score does not automatically mean a better engineering outcome.

Review qualitative evidence to identify:

- Whether the agent asks fewer unnecessary questions.
- Whether investigation is more effective.
- Whether requirements are better understood.
- Whether the appropriate level of planning is selected.
- Whether approval boundaries are respected.
- Whether implementation stays within scope.
- Whether security risks are correctly identified.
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
- A small number of executions establishes statistical significance.

Results depend on the selected models, runtimes, tools, scenarios, and experimental conditions.

The benchmark should evolve as additional evidence and failure cases become available.

## 10. Future improvements

Potential extensions include:

- Automated execution through supported agent APIs or runtimes.
- Structured result files and automated score aggregation.
- Automated transcript analysis with human review.
- Additional scenarios covering multi-phase implementation.
- Regression scenarios for previously observed failures.
- Repeated experiments across different models and agent runtimes.
- Historical comparison across SpecFirst releases.

The evaluation process should remain reproducible and transparent as the methodology evolves.

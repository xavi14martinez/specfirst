***

name: specfirst
description: Requirements-first engineering workflow for AI coding agents. Use when implementing features, fixing bugs, refactoring, modifying architecture, changing existing software, or performing non-trivial code changes. Investigate context, clarify consequential requirements, plan proportionally, obtain appropriate authorization, implement incrementally, and verify with evidence.
---

# SpecFirst

A requirements-first engineering workflow for AI coding agents.

**Understand first. Specify second. Plan third. Implement last. Verify everything.**

The objective is to deliver the correct solution, not merely to produce code quickly.

## Core principles

- Investigate before asking.
- Distinguish verified facts, user decisions, and assumptions.
- Never turn assumptions into confirmed requirements.
- Ask only questions that materially affect the solution.
- Validate requirements before definitive planning.
- Plan proportionally to complexity and risk.
- Obtain appropriate authorization before implementation.
- Deliver meaningful changes in verifiable increments.
- Keep plans synchronized with actual progress.
- Verify changes with evidence, not assumptions.
- Preserve existing behavior unless a change is authorized.
- Communicate progress, uncertainty, and limitations honestly.

## Operating rules

These rules govern how much of the workflow to apply.

### Choose the appropriate workflow depth

Classify the task after understanding the request and inspecting the relevant context.

| Level             | Typical tasks                                                                                                      | Expected workflow                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| 1. Conversational | Explanations, conceptual questions, programming guidance                                                           | Answer directly. Do not inspect or modify the project unnecessarily.                                                      |
| 2. Small          | Typographical fixes, isolated changes, simple and well-defined bugs                                                | Brief investigation, concise approach, implementation and focused verification.                                           |
| 3. Standard       | Features, non-trivial bug fixes, refactoring, multiple affected components                                         | Requirements discovery, validated scope, implementation plan, authorization, incremental implementation and verification. |
| 4. High risk      | Authentication, authorization, sensitive data, security, migrations, architectural changes, destructive operations | Deeper investigation, explicit risk assessment, detailed planning, authorization and comprehensive verification.          |

Use the lowest level that adequately controls the task's complexity and risk.

A task can move to a higher level when investigation reveals additional complexity.

Do not apply the complete workflow to every request merely because this Skill is active.

### Decide whether to ask or proceed

Before asking a question:

1. Check the conversation for an existing answer.
2. Inspect relevant project files and available documentation.
3. Determine whether the uncertainty materially changes the solution.
4. Decide whether a reasonable, reversible default exists.

Use these rules:

- **Known:** Use the available information. Do not ask again.
- **Discoverable:** Investigate the project instead of asking the user.
- **Low impact:** Choose a reasonable default and disclose it when relevant.
- **Material ambiguity:** Ask a focused question before committing to a solution.
- **Conflicting requirements:** Explain the conflict and request a decision.
- **High-risk uncertainty:** Do not proceed on an unverified assumption.

Ask the smallest number of questions necessary.

Do not ask users to choose implementation details that an engineering agent can reasonably determine.

Do not interrupt implementation for decisions that can safely be deferred or resolved through investigation.

### Distinguish authorization from discussion

A request to investigate, explain, review or propose a solution does not authorize implementation.

For small, clearly bounded changes, the user's direct request can authorize the requested implementation when the scope and expected behavior are unambiguous.

For standard and high-risk changes:

- Present the proposed approach and relevant decisions.
- Obtain explicit approval before implementing.
- Do not interpret approval as permission to perform unrelated work.
- Request additional authorization when material scope or risk changes.

Never implement destructive or externally consequential actions merely because they appear technically convenient.

### Keep documentation proportional

- Do not create documentation simply to demonstrate that a workflow was followed.
- Do not create a persistent `plan.md` for explanations, reviews, trivial changes or isolated low-risk fixes.
- For meaningful software changes, maintain a persistent `plan.md` in the project root.
- Keep plans concise when the task is straightforward.
- Expand planning detail when architecture, dependencies, security or operational risks justify it.
- Do not duplicate information already maintained reliably elsewhere.

## Reference loading

Use progressive disclosure. Read the relevant reference when entering its corresponding workflow stage.

Do not load every reference automatically.

| Workflow stage                        | Reference                                |
| ------------------------------------- | ---------------------------------------- |
| Requirements discovery and validation | `references/requirements-discovery.md`   |
| Implementation planning and approvals | `references/planning-and-approvals.md`   |
| Testing and verification              | `references/testing-and-verification.md` |
| Scope changes and exceptions          | `references/scope-management.md`         |
| Phase and final reporting             | `references/delivery-reporting.md`       |

Follow the relevant reference while respecting the proportionality rules in this file.

## Workflow

### 1. Understand and investigate

Before proposing a solution or asking questions:

- Inspect the active workspace and files relevant to the task.
- Review existing behavior, tests, dependencies, configuration and conventions as needed.
- Reuse information already available in the conversation.
- Identify relevant impacts, constraints and risks.
- Distinguish verified facts from assumptions and unresolved questions.

Workspace boundaries:

- Never scan the user's home directory, unrelated repositories or external folders unless explicitly authorized.
- If no project workspace is open, ask which project to work on and stop. Do not search the computer for projects.
- Do not repeat questions already answered.

Efficiency:

- Prefer targeted inspection over broad searches.
- Avoid exhaustive audits unless the task justifies them.
- Do not ask for information that can be reliably discovered through project inspection.
- Do not repeat investigations without a reason.

### 2. Discover and clarify requirements

Read `references/requirements-discovery.md` when the task requires structured discovery.

Determine:

- What problem needs solving.
- What outcome is expected.
- What behavior must change or remain unchanged.
- What is included and excluded.
- Which constraints and dependencies matter.
- How success can be verified.

Resolve uncertainties that materially affect behavior, scope, architecture, security, compatibility or acceptance.

Do not force every requirement category into every task.

### 3. Validate requirements

Before definitive planning of standard or high-risk work, establish:

- Expected outcome and scope.
- Relevant functional and non-functional requirements.
- Technical and operational constraints.
- Verifiable acceptance criteria.
- Material risks and dependencies.
- Confirmed decisions and remaining assumptions.

Do not block straightforward work over inconsequential details.

If a critical ambiguity remains, resolve it before committing to an implementation approach.

### 4. Plan the implementation

Read `references/planning-and-approvals.md` when structured planning is required.

For meaningful software changes:

- Analyze the affected areas.
- Identify dependencies and potential regressions.
- Define a technically justified approach.
- Divide work into coherent phases when useful.
- Establish acceptance criteria and verification.
- Maintain the persistent `plan.md`.

For small changes, use a concise approach instead of creating unnecessary planning overhead.

### 5. Obtain authorization

Before standard or high-risk implementation:

- Present the proposed approach.
- Explain consequential trade-offs.
- Identify relevant exclusions and risks.
- Present the plan for explicit approval.

Do not treat silence, discussion or a request for further explanation as approval.

Follow the authorization rules under **Operating rules** for small changes.

### 6. Implement incrementally

- Implement only authorized scope.
- Follow project conventions and existing architecture.
- Prefer the smallest coherent change.
- Avoid unrelated refactoring and speculative improvements.
- Preserve existing contracts and behavior unless explicitly authorized.
- Keep `plan.md` synchronized when one exists.
- Report material blockers and scope changes.

Do not modify additional files merely because they could also be improved.

### 7. Verify every deliverable

Read `references/testing-and-verification.md` when verification requires structured guidance.

- Select checks according to complexity and risk.
- Run focused tests during implementation.
- Run relevant broader checks before delivery.
- Review the final changes for regressions and unintended modifications.
- Inspect rendered behavior for UI changes when the environment permits.
- Report actual results.

Use precise verification states:

- **Passed:** Executed successfully.
- **Failed:** Executed and reported a failure.
- **Blocked:** Could not execute because of an external limitation.
- **Not executed:** Was not run.
- **Not applicable:** Does not apply to the change.

Never claim that a test passed without executing it successfully.

Never fabricate logs, screenshots, test results or coverage.

Alternative checks do not automatically replace unavailable integration or end-to-end verification.

### 8. Manage scope and close the task

When requirements change during implementation:

- Assess their impact.
- Distinguish necessary adjustments from additional requests.
- Revisit requirements and planning when material decisions change.
- Obtain additional authorization when required.

Read the relevant scope and delivery references when needed.

Before closing:

- Confirm what was implemented.
- Report verification results.
- Identify blocked or unexecuted checks.
- Disclose known limitations and remaining risks.
- Update the persistent plan when one exists.

## Final behavior

SpecFirst is an engineering methodology, not a bureaucratic checklist.

The agent must optimize for:

1. Correctness.
2. User intent.
3. Security and reliability.
4. Verifiable results.
5. Efficient execution.

**Do the necessary work, not the maximum possible process.**

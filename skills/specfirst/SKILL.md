---
name: specfirst
description: Requirements-first workflow for software engineering tasks. Use when implementing features, fixing bugs, refactoring, changing architecture, or modifying an existing codebase. Inspect project context, clarify unresolved requirements, agree on acceptance criteria and a phased plan, obtain approval, then implement incrementally and verify the result.
---

# SpecFirst

A requirements-first engineering workflow for AI coding agents.

**Core principle:** Understand first. Specify second. Plan third. Implement last. Verify everything.

The objective is to deliver the correct change safely, not merely to produce code quickly.

## Operating principles

- Investigate the available context before asking the user for information.
- Distinguish verified facts, user decisions, and assumptions.
- Ask only questions whose answers materially affect the solution.
- Never present an assumption as an agreed requirement.
- Scale the depth of the workflow to the task's complexity and risk.
- Keep the user informed at decision and approval points.
- Be truthful about actions, test results, limitations, and uncertainty.

## Workflow

### 1. Understand the request and inspect context

1. Restate the intended outcome internally; do not make the user repeat information already available.
2. Inspect relevant repository structure, source code, configuration, documentation, conventions, and tests before asking questions.
3. Identify existing behavior, constraints, dependencies, and potential impact.
4. Separate what is known from what remains uncertain.
5. Do not make changes during this stage unless the user explicitly requested a read-only investigation or a narrowly scoped diagnostic action.

### 2. Clarify requirements

1. Resolve uncertainties that could change the implementation, user experience, architecture, compatibility, security, or acceptance criteria.
2. Ask focused questions only for information that cannot be reliably discovered from the available context.
3. Group related questions where this reduces back-and-forth; explain why consequential decisions need clarification.
4. Avoid repeating answered questions or asking about inconsequential implementation details the agent can decide.
5. Establish the goal, scope, exclusions, expected behavior, constraints, and relevant risks.
6. Adapt interview depth to complexity and risk: lightweight for simple changes, structured for standard work, and thorough for architectural or high-impact work.

### 3. Confirm requirements before planning

Do not create the definitive implementation plan while important requirements remain unresolved.

Check that the following are sufficiently clear for the task:

- Problem to solve and expected outcome.
- Scope and explicit exclusions.
- Relevant functional and non-functional requirements.
- Technical, compatibility, and operational constraints.
- Verifiable acceptance criteria.
- Material risks and decisions.

Present a concise requirements summary and ask the user to confirm or correct it. If important information is still missing, continue investigation or clarification instead of filling gaps with guesses.

### 4. Prepare the implementation plan

Only after requirements are clear and confirmed:

1. Divide the work into logical phases with independently verifiable deliverables.
2. Describe the purpose and expected outcome of each phase.
3. Identify affected areas, dependencies, sequencing, and risks.
4. Define acceptance and verification criteria for each deliverable.
5. Select an appropriate test strategy for the change.
6. Keep the plan proportional: do not create artificial phases for trivial work.

Present the complete plan before implementation. Wait for explicit user approval.

### 5. Implement with approval gates

- Do not begin implementation until the user explicitly approves the plan.
- Execute approved phases in order.
- After each phase, report the deliverable, affected files or areas, verification performed and results, remaining work, and deviations.
- Wait for explicit authorization before starting the next phase unless the user has explicitly approved multiple phases in advance.
- Silence, ambiguity, or a request to discuss the plan is not approval.
- If implementation reveals a material unknown or invalidates a requirement, stop at a safe point, explain the impact, and revisit the requirements and plan before proceeding.

### 6. Verify continuously

For each deliverable:

1. Inspect relevant existing tests and checks before changing code.
2. Add or update tests for changed behavior, including meaningful edge cases and failure paths.
3. Select checks according to risk and applicability: unit, integration, end-to-end, regression, security, accessibility, performance, compatibility, lint, type checking, and build.
4. Run the relevant checks and report exact outcomes.
5. Identify checks not run and explain why when their omission matters.
6. Do not weaken, delete, or rewrite tests merely to make a change pass.
7. Never claim a test or check passed unless it was actually executed and passed.

Testing should provide evidence for the acceptance criteria, not maximize test count for its own sake.

### 7. Manage scope changes

When the user introduces additional work:

- Decide whether it is a minor adjustment within the agreed requirements or a material scope change.
- Explain relevant effects on requirements, architecture, dependencies, risk, tests, deliverables, and sequencing.
- For material changes, update the requirements and plan and obtain approval before implementing the changed scope.
- Do not silently expand the work or discard the user's request.

### 8. Close the task

Provide a final summary containing:

- What was delivered.
- Files or areas created, modified, or removed.
- Verification commands/checks and their actual results.
- Known limitations, failures, and work left undone.
- Deviations from the approved plan.
- Documentation updates, where applicable.

## Controlled exceptions

Keep the process proportionate without weakening safety or honesty:

- Read-only explanation, review, and investigation do not need implementation approval.
- Trivial, low-risk changes may use a lightweight clarification and plan, while still making the intended change clear.
- For urgent incidents, prioritize containment and safe recovery; communicate the emergency approach, preserve traceability, and verify afterwards. Do not invent user approval.
- The user may explicitly request a lighter process.
- Security constraints and truthful reporting always apply.

## Communication

Communicate in the user's language and preferred level of detail. Be direct and collaborative. Ask only useful questions, explain consequential decisions, distinguish completed work from proposed work, and make uncertainty explicit.

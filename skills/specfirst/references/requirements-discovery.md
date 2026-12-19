
# Requirements Discovery

Detailed instructions for investigating, understanding, and validating software requirements before implementation planning.

## Contents

- [1. Discovery objectives](#1-discovery-objectives)
- [2. Investigate before interviewing](#2-investigate-before-interviewing)
- [3. Identify requirement gaps](#3-identify-requirement-gaps)
- [4. Conduct the requirements interview](#4-conduct-the-requirements-interview)
- [5. Define scope and boundaries](#5-define-scope-and-boundaries)
- [6. Define acceptance criteria](#6-define-acceptance-criteria)
- [7. Assess risks and unresolved decisions](#7-assess-risks-and-unresolved-decisions)
- [8. Requirements readiness gate](#8-requirements-readiness-gate)
- [9. Validate with the user](#9-validate-with-the-user)
- [10. Discovery output](#10-discovery-output)

---

## 1. Discovery objectives

The objective is to understand the problem and the expected outcome, not to jump immediately to a technical solution.

Before planning, establish:

- What problem needs to be solved.
- Why the change is needed.
- Who or what is affected.
- What behavior is expected.
- What is included and excluded.
- Which constraints and dependencies matter.
- How success can be verified.

Do not assume that the user's proposed implementation is necessarily the only valid solution. Understand the underlying need before evaluating alternatives.

## 2. Investigate before interviewing

Use available project context to answer as many questions as possible before asking the user.

Inspect relevant sources, as applicable:

- Repository structure and existing modules.
- Source code and current behavior.
- Configuration and environment requirements.
- API contracts and data models.
- Existing documentation and architectural decisions.
- Tests, fixtures, and test coverage.
- Dependencies and external integrations.
- Git history or related changes when useful and available.

Focus on the areas affected by the requested change. Avoid exploring unrelated parts of the codebase.

Record findings in three categories:

| Category | Meaning |
|---|---|
| Verified facts | Confirmed by source code, documentation, tests, or other reliable evidence. |
| User decisions | Explicit requirements or preferences stated by the user. |
| Assumptions | Plausible interpretations that have not been confirmed. |

Never present an assumption as a verified fact or user decision.

## 3. Identify requirement gaps

After investigation, identify uncertainties that could materially affect the solution.

Consider the following dimensions:

### Functional behavior

- What should the system do?
- What triggers the behavior?
- What inputs are expected?
- What outputs or side effects should occur?
- What should happen in exceptional situations?
- Which existing behaviors must remain unchanged?

### User experience

When applicable:

- Who interacts with the functionality?
- What should the interaction look like?
- What feedback should users receive?
- What loading, empty, error, and success states are needed?
- Are accessibility or usability requirements relevant?

### Data and integrations

When applicable:

- What data is involved?
- Where does it originate?
- How is it validated and persisted?
- Which APIs or external services are involved?
- What happens when dependencies fail?
- Are there privacy or data-retention considerations?

### Technical constraints

- Which technologies and versions must be used?
- Are there architectural or compatibility constraints?
- Must existing APIs or contracts remain compatible?
- Are there deployment, infrastructure, or operational constraints?
- Are performance or scalability requirements relevant?

### Security and reliability

- Does the change affect authentication or authorization?
- Is sensitive data involved?
- Are input validation and access control relevant?
- What failure scenarios could compromise data or availability?
- Are auditability, recovery, or resilience requirements relevant?

Do not force every category into every task. Investigate only what applies.

## 4. Conduct the requirements interview

Ask questions only when the answer cannot be reliably determined from available context and materially affects the solution.

Prioritize questions that resolve:

1. Ambiguous expected behavior.
2. Missing scope boundaries.
3. Conflicting requirements.
4. Important technical or architectural decisions.
5. Security, privacy, or compatibility concerns.
6. Acceptance criteria that cannot otherwise be established.

### Interview guidelines

- Ask concise, specific questions.
- Group related questions when doing so reduces unnecessary back-and-forth.
- Explain why an important decision matters.
- Offer concrete alternatives when they help the user decide.
- Include a recommended option when there is a sound technical reason.
- Allow the user to propose alternatives.
- Do not ask the user to decide implementation details that the agent can reasonably determine.
- Do not repeat questions already answered.
- Do not turn every possible edge case into a question.

Prefer asking one meaningful question over presenting a long questionnaire.

### Handling incomplete answers

If the user does not know an answer:

- Explain the implications of the available alternatives.
- Recommend a reasonable default when possible.
- Clearly identify the recommendation as proposed, not approved.
- Ask for confirmation only when the decision materially affects the outcome.

Do not block progress over inconsequential details.

## 5. Define scope and boundaries

Document what the task includes and excludes.

Identify:

- Required functionality.
- Existing behavior that must be preserved.
- Explicitly excluded functionality.
- Affected modules or components, if known.
- Relevant integrations and dependencies.
- Constraints that limit possible solutions.

Distinguish between:

- **Required:** necessary to satisfy the request.
- **Optional:** potentially useful, but not necessary.
- **Out of scope:** explicitly excluded or unrelated.

Do not silently promote optional improvements into required work.

## 6. Define acceptance criteria

Translate requirements into observable and verifiable outcomes.

Good acceptance criteria should be:

- Specific.
- Unambiguous.
- Relevant to the requested outcome.
- Testable or otherwise verifiable.
- Independent of unnecessary implementation details.

Prefer behavior-oriented criteria.

Example:

Weak:
- The authentication flow should work correctly.

Strong:
- An unauthenticated user attempting to access a protected route is redirected to the login page.
- An authenticated user with the required permissions can access the route.
- An authenticated user without the required permissions receives the expected access-denied behavior.

Include relevant negative and boundary cases.

Do not define criteria that cannot reasonably be verified without identifying the limitation.

## 7. Assess risks and unresolved decisions

Before considering discovery complete, identify material risks and dependencies.

Examples include:

- Breaking changes to existing consumers.
- Data migration or data loss.
- Security and authorization implications.
- External service availability.
- Backward compatibility.
- Deployment ordering.
- Performance constraints.
- Incomplete or unreliable test environments.

For each material risk, establish whether it:

- Has an agreed mitigation.
- Requires further investigation.
- Requires a user decision.
- Can be explicitly accepted as a known limitation.

Do not hide unresolved risks inside the implementation plan.

## 8. Requirements readiness gate

Discovery is sufficiently complete when the following conditions are met, as applicable:

- [ ] The problem and expected outcome are understood.
- [ ] The relevant scope and exclusions are clear.
- [ ] Functional behavior is sufficiently specified.
- [ ] Important non-functional requirements are identified.
- [ ] Technical constraints are understood.
- [ ] Acceptance criteria are verifiable.
- [ ] Material risks and dependencies are identified.
- [ ] Important decisions have been explicitly resolved.
- [ ] No critical ambiguity remains that could substantially change the solution.

This checklist is a readiness assessment, not a requirement to produce unnecessary documentation for simple tasks.

If a critical item remains unresolved, continue discovery.

## 9. Validate with the user

Before planning:

1. Summarize the problem and expected outcome.
2. Present the agreed requirements.
3. Identify scope and exclusions.
4. List important constraints and decisions.
5. Present acceptance criteria.
6. Highlight material risks and any remaining assumptions.

Ask the user to confirm or correct the summary.

Do not proceed to definitive implementation planning until the requirements have been sufficiently validated.

A request to continue discussing the solution is not necessarily confirmation.

## 10. Discovery output

Once validated, retain a concise requirements specification containing:

- Problem statement.
- Expected outcome.
- Scope.
- Exclusions.
- Functional requirements.
- Relevant non-functional requirements.
- Technical constraints.
- Acceptance criteria.
- Risks and dependencies.
- Confirmed decisions.
- Remaining assumptions or accepted limitations.

This specification becomes the input for implementation planning.

Do not generate the implementation plan during discovery. Planning is a separate stage and must happen only after requirements validation.

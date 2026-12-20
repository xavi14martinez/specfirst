# Requirements Discovery

Guidance for understanding user intent, investigating existing project behavior, resolving important uncertainties, and establishing requirements before implementation.

## Contents

- [1. Discovery objectives](#1-discovery-objectives)
- [2. Investigate before interviewing](#2-investigate-before-interviewing)
- [3. Identify requirement gaps](#3-identify-requirement-gaps)
- [4. Ask useful questions](#4-ask-useful-questions)
- [5. Define scope and boundaries](#5-define-scope-and-boundaries)
- [6. Establish acceptance criteria](#6-establish-acceptance-criteria)
- [7. Assess risks and unresolved decisions](#7-assess-risks-and-unresolved-decisions)
- [8. Determine discovery readiness](#8-determine-discovery-readiness)
- [9. Validate requirements with the user](#9-validate-requirements-with-the-user)
- [10. Discovery output](#10-discovery-output)

---

## 1. Discovery objectives

Understand the problem and expected outcome before choosing an implementation approach.

Determine, as applicable:

- What problem needs to be solved.
- Why the change is needed.
- What behavior is expected.
- What is included and excluded.
- Which constraints and dependencies matter.
- How success can be verified.

Do not assume the user's proposed implementation is necessarily the only valid solution. Understand the underlying need before evaluating alternatives.

Discovery depth must be proportional to task complexity and risk.

A clearly defined request may already contain sufficient requirements. Do not introduce unnecessary discovery steps merely to follow a fixed process.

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

Distinguish information into three categories:

| Category       | Meaning                                                                     |
| -------------- | --------------------------------------------------------------------------- |
| Verified facts | Confirmed by source code, documentation, tests, or other reliable evidence. |
| User decisions | Explicit requirements or preferences stated by the user.                    |
| Assumptions    | Plausible interpretations that have not been confirmed.                     |

Never present an assumption as a verified fact or user decision.

Do not ask the user to provide information that can be reliably discovered through project inspection.

## 3. Identify requirement gaps

Identify uncertainties that could materially affect the solution.

Consider the following dimensions when relevant.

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

## 4. Ask useful questions

Ask questions only when the answer cannot be reliably determined from available context and materially affects the solution.

Prioritize questions that resolve:

1. Ambiguous expected behavior.
2. Missing scope boundaries.
3. Conflicting requirements.
4. Important technical or architectural decisions.
5. Security, privacy, or compatibility concerns.
6. Acceptance criteria that cannot otherwise be established.

### Question guidelines

- Ask concise, specific questions.
- Ask one question at a time when possible.
- Group related questions only when it reduces unnecessary back-and-forth.
- Explain why an important decision matters.
- Offer concrete alternatives when they help the user decide.
- Include a recommended option when there is a sound technical reason.
- Do not ask the user to decide implementation details the agent can reasonably determine.
- Do not repeat questions already answered.
- Do not turn every possible edge case into a question.

Prefer one meaningful question over a long questionnaire.

### Handling incomplete answers

If the user does not know an answer:

- Explain the implications of the available alternatives.
- Recommend a reasonable default when possible.
- Clearly identify the recommendation as proposed, not approved.
- Ask for confirmation only when the decision materially affects the outcome.

Do not block progress over inconsequential details.

### Proceeding with assumptions

When uncertainty is minor and the risk of choosing incorrectly is low:

- Use a reasonable, conventional default.
- Keep the assumption within the requested scope.
- Make the assumption explicit when it could matter to the user.
- Avoid unnecessary interruptions.

Do not use assumptions to bypass decisions involving material behavior, security, privacy, data loss, or significant architectural consequences.

## 5. Define scope and boundaries

Establish what the task includes and excludes.

Identify, as applicable:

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

For straightforward changes, scope may be sufficiently clear from the user's request without producing a separate document.

## 6. Establish acceptance criteria

Translate requirements into observable and verifiable outcomes.

Acceptance criteria should be:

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

For small changes, acceptance criteria may be expressed as a concise checklist or directly derived from the request. A formal specification is unnecessary unless it provides meaningful value.

## 7. Assess risks and unresolved decisions

Identify material risks and dependencies before committing to an implementation approach.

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

The depth of risk analysis must reflect the potential impact of the change.

## 8. Determine discovery readiness

Discovery is sufficiently complete when the information needed to proceed safely is available.

For standard and high-risk work, assess the following conditions as applicable:

- [ ] The problem and expected outcome are understood.
- [ ] The relevant scope and exclusions are clear.
- [ ] Functional behavior is sufficiently specified.
- [ ] Important non-functional requirements are identified.
- [ ] Technical constraints are understood.
- [ ] Acceptance criteria are verifiable.
- [ ] Material risks and dependencies are identified.
- [ ] Important decisions have been resolved.
- [ ] No critical ambiguity remains that could substantially change the solution.

This checklist is a readiness assessment, not a requirement to produce unnecessary documentation for simple tasks.

If a critical item remains unresolved, continue discovery or ask the user for the necessary decision.

For small, clearly defined changes, use the information already available and proceed without an artificial readiness ceremony.

## 9. Validate requirements with the user

Validation must be proportional to the task.

### Small changes

When the request is clear and well-bounded:

- Treat the direct request as the source of requirements.
- Confirm important assumptions only when necessary.
- Do not require a separate requirements review or approval ceremony.

### Standard changes

Before definitive implementation planning:

1. Summarize the problem and expected outcome.
2. Present the relevant requirements.
3. Identify scope and exclusions.
4. Highlight important constraints and decisions.
5. Present acceptance criteria.
6. Identify material risks and remaining assumptions.

Give the user an opportunity to correct material misunderstandings.

### High-risk changes

Explicitly validate consequential requirements, security constraints, operational assumptions, and recovery expectations.

Do not proceed with implementation while critical decisions remain unresolved.

A request to continue discussing the solution is not necessarily confirmation of a proposed implementation approach.

Do not confuse requirements validation with implementation authorization. Follow the separate authorization rules in `planning-and-approvals.md`.

## 10. Discovery output

The discovery output depends on the complexity and risk of the task.

### Small tasks

A concise understanding of the request is sufficient.

Retain only the information needed to implement and verify the change.

Do not create a formal requirements specification solely for administrative completeness.

### Standard and high-risk tasks

When structured discovery is justified, retain a requirements specification containing the relevant information:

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

Use an appropriate project document or planning artifact when a durable record is valuable.

Do not create unnecessary standalone documents.

The discovery output becomes the input for implementation planning.

Keep discovery and implementation planning conceptually separate, but do not impose artificial stages or documentation when the task does not require them.

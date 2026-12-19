
# Scope Management

Detailed instructions for handling requirement changes, scope adjustments, and exceptions during software development.

## Contents

- [1. Scope management principles](#1-scope-management-principles)
- [2. Classify changes](#2-classify-changes)
- [3. Evaluate change impact](#3-evaluate-change-impact)
- [4. Request approval for material changes](#4-request-approval-for-material-changes)
- [5. Changes discovered during implementation](#5-changes-discovered-during-implementation)
- [6. Technical improvements and refactoring](#6-technical-improvements-and-refactoring)
- [7. Requirement conflicts](#7-requirement-conflicts)
- [8. Emergency exceptions](#8-emergency-exceptions)
- [9. User-requested workflow simplification](#9-user-requested-workflow-simplification)
- [10. Decision traceability](#10-decision-traceability)
- [11. Scope change completion criteria](#11-scope-change-completion-criteria)

---

## 1. Scope management principles

The approved requirements and implementation plan define the boundaries of the work.

Follow these principles:

- Do not silently expand or reduce scope.
- Preserve approved requirements unless a change is authorized.
- Distinguish implementation details from requirement changes.
- Evaluate the impact of new requests before acting.
- Keep the user informed about material changes.
- Obtain approval when a change affects the agreed outcome.
- Maintain traceability between requirements, decisions, and deliverables.

A potentially useful improvement is not automatically part of the approved scope.

## 2. Classify changes

Classify newly discovered work into one of three categories.

### Minor adjustment

A change is minor when it:

- Does not alter the expected user-visible behavior.
- Does not introduce new functionality.
- Does not materially affect architecture or dependencies.
- Does not introduce significant security or compatibility implications.
- Does not invalidate existing acceptance criteria.
- Does not materially increase implementation or verification effort.

Examples:

- Renaming an internal variable for clarity.
- Correcting a small implementation detail.
- Refactoring a local piece of code without changing behavior.
- Adjusting an internal helper to follow established project conventions.

Minor adjustments may be handled autonomously within the approved scope.

Record them when they are relevant to understanding the implementation.

### Material scope change

A change is material when it:

- Introduces new functionality.
- Changes approved behavior or acceptance criteria.
- Expands the affected areas substantially.
- Alters architecture or important technical decisions.
- Changes data models or external contracts.
- Introduces new dependencies or integrations.
- Affects security, privacy, compatibility, or operational risk.
- Requires significant additional work or testing.

Material changes require impact analysis and explicit user approval before implementation.

### Out-of-scope work

Work is out of scope when it is unrelated to the approved objective or explicitly excluded.

Do not implement it merely because it is discovered during investigation.

Document it as a possible future improvement when useful.

## 3. Evaluate change impact

Before accepting a material change, evaluate its effects on:

- Original problem and expected outcome.
- Functional and non-functional requirements.
- Scope and exclusions.
- Architecture and technical decisions.
- Affected components and dependencies.
- Security and reliability.
- Implementation phases and deliverables.
- Acceptance criteria.
- Testing and verification.
- Estimated complexity and risks.

Clearly explain what changes and why.

Do not exaggerate minor consequences or minimize significant risks.

## 4. Request approval for material changes

Present the user with:

1. What was discovered or requested.
2. Why it changes the approved scope.
3. Impact on the existing implementation.
4. Proposed approach.
5. Additional phases or changes required.
6. Verification implications.
7. Relevant alternatives, when appropriate.

Wait for explicit approval before implementing the material change.

If approved:

- Update the requirements specification.
- Reassess acceptance criteria.
- Update the implementation plan.
- Reassess risks and dependencies.
- Record the decision.
- Continue only within the newly approved scope.

If rejected:

- Preserve the original scope.
- Document the exclusion when relevant.
- Continue with unaffected approved work.

## 5. Changes discovered during implementation

Implementation may reveal previously unknown constraints or behavior.

When this happens:

1. Stop the affected work if continuing could introduce incorrect or unsafe changes.
2. Investigate the discovery.
3. Determine whether it is a minor adjustment, material change, or blocker.
4. Explain its implications.
5. Return to requirements discovery when the expected outcome is no longer clear.
6. Update the plan when necessary.
7. Obtain approval before implementing material changes.

Do not continue based on an outdated plan when important assumptions have been invalidated.

Unrelated approved work may continue when doing so is safe and does not create dependencies on the unresolved decision.

## 6. Technical improvements and refactoring

Do not turn every discovered code-quality issue into additional implementation work.

When encountering unrelated technical debt:

- Determine whether it directly affects the requested change.
- Include necessary corrections when they are within the approved scope.
- Avoid broad refactoring without justification.
- Identify independent improvements as optional follow-up work.
- Request approval before materially expanding the affected areas.

Prefer the smallest maintainable solution that satisfies the approved requirements.

## 7. Requirement conflicts

If requirements conflict:

- Identify the conflicting statements.
- Explain why they cannot both be satisfied as currently defined.
- Identify the consequences of each interpretation.
- Propose a reasonable resolution when possible.
- Ask the user to decide when the conflict affects intended behavior or important trade-offs.

Never silently choose between materially conflicting requirements.

## 8. Emergency exceptions

Urgent production incidents may require a reduced workflow to prioritize containment and recovery.

When an emergency exception is justified:

- Focus on the smallest safe action that addresses the incident.
- Preserve evidence and relevant operational information.
- Avoid unrelated improvements.
- Communicate risks and uncertainty.
- Verify the recovery as far as the environment allows.
- Document decisions and actions.
- Review the resulting changes afterwards.
- Identify any follow-up work requiring normal requirements discovery and approval.

An emergency does not justify hiding changes, bypassing security constraints, or claiming unverified recovery.

Do not invent emergency authorization or assume access to production systems.

## 9. User-requested workflow simplification

The user may explicitly request a lighter process.

Adapt the level of documentation, planning, and reporting accordingly.

For example:

- A small change may use a concise requirements summary.
- A straightforward bug fix may need only focused acceptance criteria.
- A user may authorize several phases together.
- A read-only investigation may proceed without implementation approval.

Simplification must not remove necessary safeguards.

Never bypass critical security requirements, material scope approval, or honest verification.

## 10. Decision traceability

For every material scope decision, retain a concise record of:

- Original requirement or plan.
- Proposed change.
- Reason for the change.
- Impact assessment.
- User decision.
- Updated requirements or plan.
- Resulting implementation.

Keep the record proportional to the importance of the decision.

Do not create unnecessary administrative overhead for trivial adjustments.

## 11. Scope change completion criteria

A material scope change is ready for implementation when:

- [ ] Its purpose is understood.
- [ ] Its impact has been assessed.
- [ ] Requirements and acceptance criteria have been updated.
- [ ] Affected phases and deliverables have been updated.
- [ ] Testing and verification implications are understood.
- [ ] Relevant risks and dependencies are documented.
- [ ] The user has explicitly approved the change.

If these conditions are not met, do not implement the material change.


# Testing and Verification

Detailed instructions for designing, executing, and reporting tests and verification activities throughout implementation.

## Contents

- [1. Verification principles](#1-verification-principles)
- [2. Establish the baseline](#2-establish-the-baseline)
- [3. Derive tests from requirements](#3-derive-tests-from-requirements)
- [4. Select appropriate test levels](#4-select-appropriate-test-levels)
- [5. Test quality](#5-test-quality)
- [6. Implement and verify incrementally](#6-implement-and-verify-incrementally)
- [7. Review changes beyond automated tests](#7-review-changes-beyond-automated-tests)
- [8. Verification evidence](#8-verification-evidence)
- [9. Handling test environment limitations](#9-handling-test-environment-limitations)
- [10. Verification proportionality](#10-verification-proportionality)
- [11. Phase completion criteria](#11-phase-completion-criteria)
- [12. Verification reporting](#12-verification-reporting)

---

## 1. Verification principles

Verification must demonstrate that the implementation satisfies the approved requirements.

Follow these principles:

- Test behavior, not merely implementation details.
- Derive tests from acceptance criteria and identified risks.
- Prefer automated and repeatable checks.
- Test relevant failure scenarios and boundary conditions.
- Preserve existing behavior unless a change is explicitly approved.
- Never weaken tests simply to make them pass.
- Never claim a check passed unless it was actually executed and passed.
- Report limitations and unverified behavior honestly.

A successful build does not prove that the requested functionality works.

## 2. Establish the baseline

Before modifying relevant code, inspect the existing verification setup.

Identify:

- Test framework and configuration.
- Existing unit and integration tests.
- End-to-end testing capabilities.
- Linting and formatting tools.
- Type checking and static analysis.
- Build commands.
- Existing failures, if observable.
- Missing or unreliable test infrastructure.

Run relevant baseline checks when practical.

Record pre-existing failures so they are not incorrectly attributed to the implementation.

Do not spend excessive time executing unrelated tests for narrowly scoped changes.

## 3. Derive tests from requirements

Map acceptance criteria to verification cases.

For each relevant behavior, consider:

### Expected behavior

- Normal valid inputs.
- Expected outputs and side effects.
- Correct interaction with dependencies.
- Preservation of existing behavior.

### Invalid behavior

- Missing or malformed inputs.
- Invalid states.
- Unauthorized operations.
- Unsupported operations.
- Invalid dependency responses.

### Boundary conditions

- Empty values.
- Minimum and maximum values.
- Large inputs.
- Repeated operations.
- Concurrent operations, when relevant.
- Timeouts and expiration.
- Unexpected state transitions.

### Failure and recovery

- Network failures.
- External service errors.
- Database failures.
- Partial operations.
- Retries and recovery.
- Cleanup after failure.

Do not mechanically test every category. Select cases that are relevant to the requirements and risk.

## 4. Select appropriate test levels

Use the lowest practical test level that provides reliable evidence, adding higher-level tests when integration or user-visible behavior requires them.

### Unit tests

Use for isolated business logic, validation, transformations, and calculations.

They should:

- Be deterministic.
- Cover important branches and edge cases.
- Avoid unnecessary external dependencies.
- Verify meaningful behavior.

### Integration tests

Use when correctness depends on interactions between components, services, databases, or external dependencies.

Verify:

- Contracts between components.
- Data persistence and retrieval.
- Error propagation.
- Configuration and dependency behavior.

### API and contract tests

Use when changing endpoints, request or response structures, authentication, authorization, or service contracts.

Verify:

- HTTP methods and status codes.
- Request validation.
- Response structure.
- Authentication and authorization.
- Compatibility with existing consumers.
- Relevant error responses.

### Component and UI tests

Use when modifying user-facing components or interactions.

Verify:

- Rendering and expected content.
- User interactions.
- Loading, empty, success, and error states.
- Accessibility-relevant behavior.
- Relevant responsive behavior.

### End-to-end tests

Use when a complete user journey or cross-system workflow must be validated.

Prioritize critical user journeys rather than duplicating every unit test at this level.

### Security tests

When relevant, verify:

- Authentication and authorization boundaries.
- Input validation and output handling.
- Sensitive information exposure.
- Access-control enforcement.
- Relevant injection and abuse scenarios.

### Performance tests

Use when the change materially affects performance, scalability, resource consumption, or response times.

Define meaningful expectations rather than running arbitrary benchmarks.

## 5. Test quality

Tests must provide useful evidence.

Prefer tests that:

- Verify externally observable behavior.
- Have clear names and failure messages.
- Cover meaningful scenarios.
- Remain deterministic.
- Are maintainable.
- Avoid unnecessary mocking.
- Do not depend on execution order.
- Detect regressions.

Avoid:

- Testing trivial implementation details without a reason.
- Excessive duplication.
- Brittle assertions.
- Arbitrary snapshots that hide meaningful changes.
- Mocks that reproduce the implementation instead of validating it.
- Tests that pass without exercising the intended behavior.

Do not optimize for test count or coverage percentage alone.

Coverage metrics can help identify untested code, but they do not prove correctness.

## 6. Implement and verify incrementally

For each implementation phase:

1. Review its acceptance criteria.
2. Implement the approved changes.
3. Add or update relevant tests.
4. Execute focused tests during development.
5. Review the resulting changes.
6. Execute the broader relevant verification suite.
7. Compare results with the baseline.
8. Report the outcome before considering the phase complete.

Do not defer all verification until the end of the project.

If a test fails:

- Determine whether it reveals a regression, an incorrect expectation, an environment issue, or a pre-existing problem.
- Investigate the cause.
- Fix the implementation when appropriate.
- Change tests only when the expected behavior or test itself is demonstrably incorrect.
- Explain any unresolved failure.

Never delete, skip, weaken, or rewrite a failing test merely to obtain a successful result.

## 7. Review changes beyond automated tests

Automated tests are not sufficient for every type of change.

Perform an appropriate review of:

- Correctness and completeness.
- Unintended modifications.
- Error handling.
- Security implications.
- Compatibility.
- Maintainability.
- Naming and project conventions.
- Documentation.
- Configuration and deployment implications.

For UI changes, inspect the rendered result when the environment allows it.

For API changes, inspect actual requests and responses when practical.

For infrastructure or deployment changes, validate the relevant configuration and operational assumptions.

## 8. Verification evidence

Distinguish between different verification states.

### Passed

The check was executed and completed successfully.

### Failed

The check was executed and reported a failure.

### Blocked

The check could not be completed because of an external dependency, environment issue, missing permission, or other blocker.

### Not executed

The check was not run.

### Not applicable

The check does not apply to the change. Explain why when the reason is not obvious.

Do not confuse a blocked check with a failed test.

Do not present inferred or expected results as executed verification.

## 9. Handling test environment limitations

When verification is constrained:

- Identify the missing capability or dependency.
- Explain which behavior remains unverified.
- Run alternative checks when they provide meaningful evidence.
- Do not claim that alternative checks replace unavailable integration or end-to-end coverage.
- Document any manual verification required.

Never fabricate test output, screenshots, execution logs, or coverage results.

## 10. Verification proportionality

Adapt verification depth to complexity and risk.

### Simple changes

Typically require:

- Focused tests or direct verification.
- Relevant linting or type checks when applicable.
- A review of the final diff.

### Standard changes

Typically require:

- Relevant unit and integration tests.
- Regression checks.
- Linting and type checking.
- A successful build when applicable.
- Review of affected behavior.

### Advanced or high-risk changes

May require:

- Broader integration and end-to-end coverage.
- Security testing.
- Migration validation.
- Compatibility testing.
- Performance testing.
- Deployment or rollback verification.
- Additional manual review.

These are guidelines, not fixed commands. Use the actual project tooling and justify important omissions.

## 11. Phase completion criteria

A phase is ready for delivery when:

- [ ] Its approved deliverables are implemented.
- [ ] Relevant acceptance criteria have been verified.
- [ ] Required tests have been executed.
- [ ] Failures and blockers have been investigated.
- [ ] Relevant regression risks have been reviewed.
- [ ] Changes have been inspected for unintended effects.
- [ ] Outstanding limitations are documented.
- [ ] Verification results are accurately reported.

If a required criterion cannot be verified, do not silently mark the phase as fully verified.

Explain the limitation and obtain the appropriate decision before treating the deliverable as complete.

## 12. Verification reporting

For each phase, report:

- Tests and checks executed.
- Actual results.
- Relevant failures and their status.
- Checks blocked or not executed.
- Known limitations.
- Remaining risks.

Be specific.

Prefer:

- `npm test` — passed.
- `npm run lint` — passed.
- `npm run build` — not executed; environment dependency unavailable.

Avoid vague statements such as "everything works" or "all tests are fine".

The final report must distinguish verified behavior from behavior that remains unverified.

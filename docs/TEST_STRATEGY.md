# Test Strategy

## Objective

Provide a focused regression slice across the Notes app UI and REST API, with special attention to authentication, note lifecycle behavior, validation, and API/UI integration.

## Scope

In scope:

- user registration and login,
- note creation and retrieval,
- note update,
- auth enforcement,
- category validation,
- API-to-UI integration.

Out of scope for this submission:

- password reset email flows,
- profile management,
- note deletion,
- search and filters,
- visual regression,
- multi-browser/mobile matrix.

## Risk-Based Prioritization

| Risk | Test Response |
| --- | --- |
| Users cannot create or view notes | UI happy path and API create/fetch coverage. |
| Auth token handling breaks | API fixture creates users and tokens for every authenticated test. |
| Protected endpoints become public | Negative API test without token. |
| Invalid categories enter the system | API validation test for unsupported category. |
| UI and API disagree on persisted data | Integration test seeds through API and verifies through UI. |

## Assertion Philosophy

Assertions validate the behavior that should matter to a product team:

- status code plus response body fields,
- note identity and persisted content,
- user-visible text for UI checks,
- absence of workspace controls for logged-out users.

The UI tests do not assert category text on note cards because the current UI does not render it. That is documented as a product risk instead of being forced into a brittle test.

## Flake Controls

- no hard waits,
- unique test data,
- Playwright web-first assertions,
- explicit timeouts,
- CI-only retry,
- trace/video/screenshot retention on failure.

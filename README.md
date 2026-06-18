# ReFocus AI QA Automation Take-Home

[![Playwright Tests](https://github.com/nadirali15/refocus-notes-qa/actions/workflows/playwright.yml/badge.svg)](https://github.com/nadirali15/refocus-notes-qa/actions/workflows/playwright.yml)

Production-minded Playwright/TypeScript automation framework for the ExpandTesting Notes app, built for the ReFocus AI QA Automation Engineer take-home exercise.

I approached this as a test-architecture slice rather than a volume exercise: clear ownership boundaries, deterministic setup through the API, UI coverage only where user behavior matters, and failure artifacts that let a teammate triage quickly.

## Table of Contents

- [What This Covers](#what-this-covers)
- [Quick Start](#quick-start)
- [Environment Configuration](#environment-configuration)
- [Commands](#commands)
- [Repository Structure](#repository-structure)
- [Framework Architecture](#framework-architecture)
- [Test Coverage](#test-coverage)
- [Reliability and Debugging](#reliability-and-debugging)
- [AI Assistance Disclosure](#ai-assistance-disclosure)
- [Known Product Risks](#known-product-risks)
- [What I Would Build Next](#what-i-would-build-next)
- [Supporting Docs](#supporting-docs)

## What This Covers

Target system:

- UI: `https://practice.expandtesting.com/notes/app/`
- API: `https://practice.expandtesting.com/notes/api`
- API docs: `https://practice.expandtesting.com/notes/api/api-docs/`

Implemented suite:

- 4 API tests covering create/read/update, authentication, and validation.
- 2 UI tests covering registration/login/note creation and logged-out behavior.
- 1 API-to-UI integration test where the API owns setup and the UI verifies user-visible state.
- GitHub Actions workflow for pull request and `main` branch validation.
- Environment-driven configuration with `.env` support.

## Quick Start

```bash
npm install
npx playwright install chromium
cp .env.example .env
npm test
```

On Windows PowerShell, if `cp` is unavailable:

```powershell
Copy-Item .env.example .env
```

## Environment Configuration

The framework loads `.env` through `dotenv` and falls back to safe defaults when variables are omitted.

| Variable | Default | Purpose |
| --- | --- | --- |
| `UI_BASE_URL` | `https://practice.expandtesting.com/notes/app/` | Base URL for browser tests. Keep the trailing slash so relative app routes resolve correctly. |
| `API_BASE_URL` | `https://practice.expandtesting.com/notes/api` | Base URL for REST API tests and setup helpers. |
| `TEST_TIMEOUT_MS` | `60000` | Maximum duration for one test. |
| `EXPECT_TIMEOUT_MS` | `10000` | Timeout for Playwright assertions. |
| `ACTION_TIMEOUT_MS` | `15000` | Timeout for UI actions like click/fill/select. |

No secrets are required. Tests generate disposable users at runtime and do not commit credentials.

## Commands

| Command | Use |
| --- | --- |
| `npm run typecheck` | Compile-time validation without emitting files. |
| `npm test` | Run the full API, UI, and integration suite. |
| `npm run test:api` | Run API tests only. |
| `npm run test:ui` | Run UI and integration tests only. |
| `npm run test:headed` | Run tests in a visible browser for local debugging. |
| `npm run test:debug` | Launch Playwright Inspector. |
| `npm run ci` | Local equivalent of CI: type check plus full suite. |
| `npm run report` | Open the Playwright HTML report after a run. |

## Repository Structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/playwright.yml
│   └── pull_request_template.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DECISIONS.md
│   ├── RUNBOOK.md
│   └── TEST_STRATEGY.md
├── src/
│   ├── api/          # API client and response-level assertions
│   ├── config/       # Environment and timeout configuration
│   ├── fixtures/     # Playwright fixtures for API client, user, token
│   ├── pages/        # UI page objects
│   └── utils/        # Test data builders
├── tests/
│   ├── api/
│   ├── integration/
│   └── ui/
├── .env.example
├── playwright.config.ts
└── README.md
```

## Framework Architecture

The suite uses three explicit layers:

- API layer: fast setup, authenticated note operations, and response validation.
- UI layer: page objects that express user workflows without duplicating selectors in tests.
- Fixture layer: fresh users and tokens per test to avoid shared state and order dependency.

The most important design choice is that the API owns setup whenever the UI is not the behavior under test. This keeps the suite faster, less brittle, and closer to how I would design release-gating smoke coverage for a product with both UI and API surfaces.

More detail: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## Test Coverage

| Area | Scenario | Why it matters |
| --- | --- | --- |
| API | Register/login, create note, fetch by ID | Proves auth token flow and note persistence. |
| API | Update note, verify with GET | Catches stale writes and incorrect update mapping. |
| API | Create note without token | Guards protected endpoint behavior. |
| API | Unsupported category | Guards server-side validation, not just happy paths. |
| UI | Register, login, create note | Covers the main user onboarding path. |
| UI | Logged-out app route | Verifies unauthorized users do not see the notes workspace. |
| Integration | API creates note, UI verifies it | Shows how setup and verification can be split across layers. |

I intentionally skipped password reset, profile editing, note deletion, search/filter coverage, and cross-browser/mobile projects. Those are valuable, but the highest-signal slice for this assignment is auth, note CRUD behavior, validation, and API/UI cooperation.

More detail: [docs/TEST_STRATEGY.md](docs/TEST_STRATEGY.md)

## Reliability and Debugging

- Generated user accounts avoid collisions between parallel test runs.
- No fixed sleeps are used; tests rely on Playwright locators and web-first assertions.
- CI retries once because the target is a public sandbox. Local runs do not retry by default.
- Traces, screenshots, videos, and HTML reports are retained on failure.
- Assertions validate meaningful response body fields, not status codes only.

Failure triage guide: [docs/RUNBOOK.md](docs/RUNBOOK.md)

## AI Assistance Disclosure

I used OpenAI Codex as an AI assistant to:

- translate the PDF into a focused framework/test plan,
- scaffold the Playwright/TypeScript project,
- draft and refine documentation,
- iterate after live failures from the target app.

I did not trust AI output for final selectors, API contracts, product behavior, or flakiness conclusions. Those were checked against the live app with Playwright runs. Final validation included:

```bash
npm run typecheck
npm test
```

## Known Product Risks

- The API documentation advertises form data. JSON clients may see validation failures unless examples are explicit.
- The public environment has no obvious account cleanup guarantee, so generated test data can accumulate.
- UI automation depends on `data-testid` stability.
- Category is stored by the API but is not visible on the note card, limiting what UI tests can assert without opening detail/edit views.
- The logged-out app route renders a public landing state instead of redirecting; this is acceptable behavior, but it should be documented as the expected auth UX.

## What I Would Build Next

With another full day, I would add:

- cleanup fixtures for generated notes/accounts if the API supports reliable teardown,
- schema validation for API responses,
- delete/search/filter tests,
- mobile Chromium coverage for the main UI flow,
- optional auth-state bootstrapping if the app exposes a stable local storage/session contract,
- Allure or blob-report publishing if the team wants longer-term trend visibility.

## Supporting Docs

- [Architecture](docs/ARCHITECTURE.md)
- [Test Strategy](docs/TEST_STRATEGY.md)
- [Runbook](docs/RUNBOOK.md)
- [Decision Log](docs/DECISIONS.md)
- [Contributing](CONTRIBUTING.md)

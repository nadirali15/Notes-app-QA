# Architecture

## Design Goal

This framework is intentionally small, but it is structured like a suite that could grow inside a QA organization. The goal is not to hide Playwright behind unnecessary abstraction. The goal is to keep responsibilities clear so future tests are easy to add, review, and debug.

## Layers

### API Client

`src/api/notesApi.ts` owns REST calls, auth headers, form-encoded payloads, and baseline response assertions. Tests call business-level methods such as `createNote` and `updateNote` instead of repeating request details.

This keeps API contract knowledge in one place and makes failures easier to interpret.

### Fixtures

`src/fixtures/test.ts` extends Playwright with:

- `notesApi`
- `testUser`
- `authToken`

Each test gets a generated user. That design avoids cross-test coupling and supports parallel execution.

### Page Objects

`src/pages` keeps UI workflow code out of spec files. The page objects are deliberately thin: they model actions and assertions, but they do not create a second testing language.

### Test Projects

`playwright.config.ts` defines separate API and Chromium projects. This lets the suite run both layers with one command while keeping project-level behavior clear.

## Auth Strategy

Authentication is handled through the API for setup and through the UI when login itself is under test. The integrated test uses API setup plus UI verification because that is the most reliable split for a release-gating smoke flow.

## Data Strategy

The suite generates unique users and notes using timestamp/random suffixes. This removes dependence on pre-existing accounts and avoids collisions during parallel execution.

## Reporting Strategy

The framework uses Playwright's native report, traces, screenshots, and videos. These are enough for this scale of project and avoid adding reporting dependencies before they are justified.

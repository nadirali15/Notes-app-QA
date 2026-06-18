# Contributing

## Adding Tests

Prefer the smallest layer that proves the behavior:

- API test for contract, validation, auth, and persistence behavior.
- UI test for user-visible workflows and page state.
- Integration test when the value is specifically in proving UI/API agreement.

## Naming

Use behavior-focused test names:

```ts
test('rejects creating a note without an auth token', async ({ notesApi }) => {
  // ...
});
```

Avoid implementation-only names such as `POST notes works`.

## Data

Use `makeUser` and `makeNote` from `src/utils/testData.ts` unless a test explicitly needs custom values.

## Assertions

Do not assert status code only. Validate the response body or user-visible result that would help diagnose a real regression.

## Before Opening a Pull Request

```bash
npm run typecheck
npm test
```

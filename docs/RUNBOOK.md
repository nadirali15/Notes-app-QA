# Runbook

## Local Validation

Run the same checks used before publishing:

```bash
npm run typecheck
npm test
```

For a narrower feedback loop:

```bash
npm run test:api
npm run test:ui
```

## Debugging a UI Failure

1. Open the HTML report:

   ```bash
   npm run report
   ```

2. Inspect the failed test trace from the report.
3. Check whether the failure is a selector issue, app response delay, or product behavior change.
4. Re-run headed if needed:

   ```bash
   npm run test:headed
   ```

## Debugging an API Failure

1. Read the assertion message first. API helper assertions include server messages where useful.
2. Confirm whether the failure happened during setup user creation, token retrieval, or the scenario under test.
3. If the public sandbox is unavailable, rerun once before changing code.
4. Avoid weakening assertions to make an unstable run pass.

## CI Failure Triage

GitHub Actions runs:

```bash
npm ci
npx playwright install --with-deps chromium
npm run typecheck
npm test
```

CI uploads the Playwright report as an artifact. Use that report before reproducing locally.

## Common Issues

| Symptom | Likely Cause | Action |
| --- | --- | --- |
| Browser tests navigate to the wrong path | Missing trailing slash in `UI_BASE_URL` | Keep `UI_BASE_URL` ending in `/notes/app/`. |
| 401 in authenticated tests | Login failed or token missing | Check user registration and login response in the trace/log. |
| Category not visible in UI | Product behavior | Assert category through API or an edit/detail view, not the card. |
| Public sandbox timeout | External service slowness | Re-run once, then inspect trace/network behavior. |

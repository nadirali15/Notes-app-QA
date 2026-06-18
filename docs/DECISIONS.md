# Decision Log

## ADR-001: Use Playwright for UI and API

Playwright gives one runner, one assertion model, native API testing, browser automation, and failure artifacts. That is enough for this exercise without adding extra framework weight.

## ADR-002: Keep Page Objects Thin

Page objects contain locators and workflows, but tests remain readable and close to product behavior. This avoids over-abstracting a small app.

## ADR-003: Use API Setup Where Possible

API setup is faster and less brittle than clicking through the UI for every precondition. UI tests still cover login and note creation where those actions are the actual behavior under test.

## ADR-004: Generate Users Per Test

Generated users reduce shared-state failures and make the suite parallel-friendly. The tradeoff is test data accumulation in the public sandbox, noted as a product/environment risk.

## ADR-005: Document Instead of Over-Cover

The assignment values decisions and communication. I chose a concise but meaningful test set and documented what I skipped instead of producing broad low-signal coverage.

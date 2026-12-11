# Design

## Overview
The goal of this change is to provide a reliable test‑coverage reporting pipeline for the project. The `test:coverage` script and the `@vitest/coverage-v8` provider have already been added, so the design focuses on CI integration, documentation, testing strategy, and handling unavoidable coverage gaps.

## CI Integration
- **GitHub Actions** (as implemented in `.github/workflows/test-coverage.yml`):
  ```yaml
  name: Test & Coverage
  on: [push, pull_request]
  jobs:
    test-coverage:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
        - uses: pnpm/action-setup@v4   # version comes from packageManager
        - uses: actions/setup-node@v4
          with:
            node-version: 24
            cache: pnpm
        - run: pnpm install --frozen-lockfile
        - run: pnpm test:coverage
        - name: Upload coverage report
          if: always()
          uses: actions/upload-artifact@v4
          with:
            name: coverage-report
            path: coverage/
  ```
- No separate threshold step: `vitest run --coverage` already exits non‑zero below `test.coverage.thresholds` in `vite.config.ts`, so the thresholds stay the single source of truth instead of being duplicated in CI.
- A `badges` branch receives `coverage.json` (Shields.io endpoint schema) on pushes to the default branch, which feeds the README badge.

## Documentation
- Add a **Coverage** section to `README.md` explaining:
  - How to run the coverage script locally (`pnpm test:coverage`).
  - Where to find the HTML report (`coverage/index.html`).
  - How to interpret the JSON summary (`coverage/coverage-summary.json`).
  - The coverage threshold policy and the list of excluded files/paths.
- Optionally generate a badge showing the current coverage percentage using a service like `codecov` or a custom script.

## Testing Strategy
- **Identify uncovered areas**: Run `pnpm test:coverage` and inspect the HTML report to locate files/branches with low coverage.
- **Add tests**:
  - Write unit tests for any uncovered utility functions or services.
  - Add integration tests for routes/components that are currently untested.
  - Prefer testing public APIs and observable behavior; avoid testing internal implementation details.
- **Threshold goal**: Aim for **≥ 95 %** overall coverage, with documented exclusions for code that cannot be reasonably exercised (e.g., generated Angular bootstrap code, third‑party libraries).

## Exclusions & Justifications
- **Generated Angular bootstrap (`main.ts`, `app.module.ts` bootstrap code)** – not manually testable; excluded via Vitest `coverage.exclude`.
- **Third‑party library code** – covered by their own tests; excluded.
- **Conditional code behind feature flags that are not enabled in CI** – document the flag and the reason for exclusion.

These exclusions will be listed in the Vitest `coverage.exclude` array in `vite.config.ts` and referenced in the README.

---
*Design completed. Next step: generate the `tasks.md` artifact based on this design.*
# Tasks

## 1. CI Integration

- [x] 1.1 Add GitHub Actions workflow (`.github/workflows/test-coverage.yml`) that checks out the repo, sets up pnpm, installs dependencies, runs `pnpm test:coverage`, uploads the `coverage/**` folder as an artifact, and fails if overall coverage falls below 95 %.
- [x] 1.2 (If using other CI systems) Mirror the above steps in GitLab CI (`.gitlab-ci.yml`) and/or CircleCI configuration.

// Not implemented as only GitHub Actions is in use. If you want a template for another CI, let me know.
- [x] 1.3 Verify CI job passes on a clean checkout after adding the workflow.

## 2. Documentation

- [x] 2.1 Add a **Coverage** section to `README.md` explaining how to run the coverage script locally, where to find the HTML and JSON reports, the coverage‑threshold policy, and the list of excluded files/paths.
- [x] 2.2 (Optional) Add a coverage badge to the README using a service like Codecov or a custom script that reads `coverage/coverage-summary.json`.

## 3. Testing Strategy

- [x] 3.1 Run `pnpm test:coverage` locally and inspect `coverage/index.html` to identify low‑coverage files/branches.
- [x] 3.2 Write unit tests for uncovered utility functions or services (`post-utils.ts`, `date.pipe.ts`).
- [x] 3.3 Add integration tests for Angular routes/components that currently have no tests (home, blog list, blog post, about, 404, app shell, server routes).
- [x] 3.4 Verify that overall coverage reaches ≥ 95 % after adding the new tests (statements reached 97.16 %).

## 4. Exclusions Configuration

- [x] 4.1 Update `vite.config.ts` (or `vitest.config.ts`) to add the following patterns to `coverage.exclude`:
  ```ts
  exclude: [
    'src/**/*.spec.ts',
    'src/**/*.test.ts',
    'src/test-setup.ts',
    'src/vite-env.d.ts',
    'src/**/*.module.ts'
  ]
  ```
  `main.ts` is deliberately **not** excluded: with `include: ['src/**/*.ts']` it is measured, so the report cannot hide an untested entry point.
- [x] 4.2 Document each exclusion in the README’s **Exclusions & Justifications** subsection.

## 5. Verification & Automation

- [x] 5.1 Add an npm script `test:coverage:check`: Vitest's own `coverage.thresholds` make `vitest run --coverage` exit non‑zero below the floor, so the script is that command and no separate node script is needed.
- [x] 5.2 Run the full suite (`pnpm test && pnpm test:coverage`) on a clean checkout to ensure the pipeline works end‑to‑end.

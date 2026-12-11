# AGENTS.md

This is an [AnalogJS](https://analogjs.org) app — an Angular meta-framework powered by Vite.

Framework conventions for AI assistants — file-based routing, server/API routes, data fetching, content routes, and 
modern Angular usage — ship with the framework and are installed alongside your dependencies. Read them here:

- `node_modules/@analogjs/platform/AGENTS.md`

Reading from `@analogjs/platform` keeps the guidance in sync with the installed version instead of drifting from a copy 
checked into the project.

Full documentation: https://analogjs.org/docs · LLM-friendly index: https://analogjs.org/llms.txt

## Testing gotchas

Test config lives in `vite.config.ts` under `test` — there is **no** `vitest.config.ts`. A standalone Vitest config 
fails the Angular specs (`SyntaxError` in `*.spec.ts`) because it misses the Analog/Angular plugin.

`injectContentFiles()` and `injectContent()` read `@analogjs/content` tokens that are not public API 
(`CONTENT_FILES_LIST_TOKEN` is not exported), and they resolve to an empty list under Vitest. Page specs therefore 
`vi.mock('@analogjs/content', ...)` and stub the injected function; the filter/sort logic itself is covered directly in
 `src/app/post-utils.spec.ts`.

`<analog-markdown>` needs a `ContentRenderer`. In specs, provide `provideContent({ provide: ContentRenderer, useClass: 
NoopContentRenderer })`.

Coverage must keep `include: ['src/**/*.ts']` in `test.coverage`. Without it, Vitest only measures files a test imports,
which reports a high percentage over a handful of statements. `test.coverage.thresholds` is the single enforcement point
 (CI runs `pnpm test:coverage`); do not duplicate the number in the workflow.


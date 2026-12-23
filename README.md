# QuoteBuilder

A responsive B2B quotation builder in development. The [engineering baseline](docs/governance/engineering-baseline.md) defines P0 and the [task index](docs/implementation/task-index.md) tracks delivery.

## Local setup

Use Node.js 26.15.1 (see `.nvmrc`) and pnpm 12.30.1. From the repository root run `pnpm install --frozen-lockfile`. Use synthetic data only. Keep secrets outside the repository and browser bundle.

## Scope and decisions

[Architecture](docs/architecture/application-architecture.md) separates domain logic, application ports, infrastructure and UI by feature. [Decisions](docs/decisions/README.md) explain the tradeoffs. [Documentation](docs/README.md) includes product requirements, verification and deployment plans. Consult [AGENTS.md](AGENTS.md) before contributing.

Product workflows, screenshots, CI and deployment are pending. No hosted backend is required for this foundation. Screenshots and release evidence belong to TASK-0137 and TASK-0150.

[MIT License](LICENSE) © 2026 dneprogall

## Application entry

Run `pnpm dev` for the minimal React entry in src/main.tsx. Use `pnpm typecheck` for strict TypeScript and `pnpm build` for a checked Vite build in dist. Run `pnpm preview` after building. The current entry displays only the project name.

## Local checks

Run `pnpm lint` and `pnpm format:check`. Installation runs Husky in this checkout. Verify `git config --local core.hooksPath` reports `.husky/_`. The pre-commit hook checks whitespace, ESLint and Prettier on staged content without rewriting files. Restage corrections and rerun checks.

Use `pnpm test:architecture` to check boundary fixtures and scan src. Expose feature APIs through index.ts. Review computed imports, design token usage and primitive reuse manually alongside the static checks.

Run `pnpm test` for unit and interaction tests. Use `pnpm test:coverage` for V8 reports and `pnpm test:coverage-controls` to verify the per-file shared utility threshold with disposable fixtures.

## Browser smoke

Install the matching test browser with `pnpm exec playwright install --only-shell chromium`. Run `pnpm test:e2e` to build and test the entry with a fresh local preview on 127.0.0.1:43896. Leave that port free. This checks startup only. The end-to-end quotation journey is pending.

## Local migration checks

Run `pnpm test:db-guard` without Docker. For the destructive synthetic replay on a fresh, explicitly authorized macOS VM, follow the [database instructions](tests/database/README.md). The test schema is separate from the application.

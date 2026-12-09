# Neowo monorepo bootstrap

This plan applies when the maintainer asks to initialize the monorepo. Use [PROJECT_SPEC.md](PROJECT_SPEC.md), [ARCHITECTURE.md](ARCHITECTURE.md), and [ENGINEERING.md](ENGINEERING.md) for the governing requirements.

## 1. Establish the workspace

- Inspect the current worktree and manifest. Reconcile the initial manifest version and license with the agreed version `0.1.0` and the project license in [LICENSE](LICENSE) during bootstrap. Remove the placeholder test script when a real test runner is wired in.
- Pin compatible toolchain versions, bring up pnpm Workspaces and Catalogs, and configure Turborepo with local-only caching. Establish the TypeScript, lint, format, and dependency-boundary configuration and the shared Git and editor settings.
- Obtain approval for the dependencies needed by the relevant phase. Add setup and diagnostics scripts and document one reproducible development path from a clean checkout.

## 2. Build a minimal end-to-end slice

- Create a runnable Electron Vite desktop app and a VitePress website and documentation app. Wire the six planned shared packages to real consumers as described in [ARCHITECTURE.md](ARCHITECTURE.md).
- Provide a local mock server and a working request example through the renderer, preload, validated main handler, and network adapter. Include real success and error states, with test fixtures and no external endpoint requirement.
- Set up English and the planned locale catalogs and a locale-switching smoke path. Create the Cargo workspace with a minimal real native example when in scope. Keep the default TypeScript development workflow usable before native features are enabled.

## 3. Add quality checks and contributor workflows

- Wire unit, integration, and desktop end-to-end checks. Add CI for supported operating systems, shared editor debugging, contributor instructions, security reporting, and the repository's license and community files.
- Add repeatable desktop packaging and documentation build jobs. Prepare release and documentation deployment configuration with scoped permissions. Leave release credentials and actual publication to the maintainer's release process.

## Command targets

Verify each command exists and does real work before treating it as available.

| Target | Expected behavior |
| --- | --- |
| `pnpm install --frozen-lockfile` | Install reproducibly from a clean checkout after the lockfile is created. |
| `pnpm setup`, `pnpm doctor` | Prepare the local development workflow and report toolchain problems. |
| `pnpm dev`, `pnpm dev:desktop`, `pnpm dev:docs` | Start the development apps together or individually. |
| `pnpm format`, `pnpm lint`, `pnpm typecheck`, `pnpm check` | Format sources and run repository quality checks, including a non-mutating format check and package boundary checks. |
| `pnpm test`, `pnpm test:e2e` | Run automated tests and the desktop end-to-end suite. |
| `pnpm build`, `pnpm build:native`, `pnpm package` | Build apps and packages, build the Rust workspace, and produce a desktop installer. |
| `pnpm clean` | Remove repository-generated build artifacts and caches. |

## Acceptance

- A clean checkout can follow the documented setup, install with the lockfile, and start both apps.
- The desktop example completes a real HTTP request against the local mock server and displays a result. Tests cover the privileged boundary and the example flow. The docs build renders the website and documented example.
- Shared packages have real consumers and pass their relevant checks. CI checks run for the supported operating systems. Record package smoke results for the targets actually tested.
- Check launch, tests, builds, and local packaging as applicable. Report missing runners, credentials, or native toolchains and the checks they prevented. Mark signing, notarization, and publication separately from local packaging.
- Keep the bootstrap scope separate from MVP features. The product DSL grammar, SQLite implementation, and experimental desktop targets can be decided in their applicable milestones.

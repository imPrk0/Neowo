# Neowo engineering standards

## Toolchain and workspace

- Use pnpm Workspaces and Catalogs, Turborepo with local caching and telemetry disabled, and Rust Stable with a Cargo workspace. Use the pnpm version declared by the root manifest. Select a current Node.js LTS and stable TypeScript at bootstrap and pin compatible versions in repository configuration and CI. Track the Electron runtime separately.
- Pin third-party dependency versions and commit the pnpm and Cargo lockfiles when their workspaces are in place. Declare internal dependencies as `workspace:*` under `@neowo/*`. Use ESM by default and CJS where compatibility requires it. Build internal TypeScript packages independently with declarations and explicit exports. Use `tsc` for ordinary packages and Vite for the Vue UI package.
- Keep internal packages private. Version apps and packages independently, starting at `0.1.0` when established by bootstrap. Keep tooling runnable without a proprietary IDE or a required remote build cache.
- Provide cross-platform setup and diagnostics through `pnpm setup` and `pnpm doctor`, using Node.js or TypeScript for repository scripts. Provide `.env.example`, validate environment configuration at startup, and ignore local overrides. Centralize development ports with per-machine overrides. Install Lefthook explicitly as part of setup.
- Support opening the root in WebStorm and VS Code, with shared debug and run configurations and RustRover support where useful. Commit shared settings only. Use repository-defined format, lint, and TypeScript settings in editors and CI. Support debugging Electron main, preload, renderer, and native code, and keep applicable watch tasks incremental.

## Code style and architecture decisions

- Use ESLint Flat Config with typescript-eslint, Prettier, dependency-cruiser, rustfmt, and Clippy. Configure Prettier for four spaces, single quotes, semicolons, no trailing commas, a print width of 120, and LF endings. Let rustfmt govern Rust formatting.
- Use kebab-case for files and directories, including Vue component filenames such as `request-editor.vue`. Use PascalCase for classes and types, camelCase for functions and variables, and UPPER_SNAKE_CASE for global constants. Use `import type` for type-only imports. Preserve the order of side-effectful imports.
- Enable strict TypeScript checks, including `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`. Share a base config and extend it by runtime. Use project references where they support incremental compilation. Avoid `any` except for a narrow and documented interoperability need.
- Use UnoCSS utilities and the UnoCSS icons preset with local Iconify collections in the desktop renderer. Author custom styles in SCSS and map workbench semantic tokens to UnoCSS. Keep Tailwind CSS and handwritten `.css` files out of `apps/desktop`.
- Use Vue Composition API with `<script setup lang="ts">`. Group business code by feature and layer within features. Prefer constructor or factory injection. Handle all promises and use typed domain errors at boundary crossings.
- Write English engineering documentation and comments, with the locale-specific exceptions in [AGENTS.md](AGENTS.md). Keep English as the documentation source language and translate key user documentation.
- Follow GitHub Flow with short-lived branches and Conventional Commits. Protect `main` through PRs and required passing checks. Use squash merges and prohibit force pushes to `main`. Record significant architecture decisions in `architecture/adr/`.

## Verification and CI

- Use Vitest for TypeScript and Vue Test Utils for Vue components. Use Playwright with Electron support for desktop smoke and end-to-end coverage. Use Cargo tests for Rust. Co-locate unit tests and isolate integration and end-to-end tests.
- Use local mock servers and fixtures for deterministic network tests. Run unit tests in parallel where safe. Isolate integration and end-to-end tests from live credentials, user state, and other runs.
- Use Vitest V8 coverage and cargo-llvm-cov. The planned minimum coverage is 80% overall and 95% for security-critical and key business modules. Define covered modules and measured metrics in CI configuration before enforcing these gates. Use Vitest Bench and Criterion when performance evidence is needed. Reserve fuzzing for relevant parsers and untrusted-input boundaries.
- Run format, lint, type, dependency-boundary, test, security, and build checks in GitHub Actions. Cover macOS, Windows, and Linux. Limit job permissions, pin third-party actions to full commit SHAs, and cancel superseded CI runs. Cache only reproducible, non-sensitive artifacts.

## Supply chain and release

- Review new dependencies, their licenses, and their install scripts before approval. Allowlist third-party build scripts individually. Plan Dependabot, pnpm audit, cargo-audit, cargo-deny, CodeQL, Gitleaks, and GitHub Secret Scanning. Provide a private vulnerability reporting channel documented in `SECURITY.md`.
- Plan CycloneDX SBOMs, SHA-256 checksums, and build provenance through GitHub Artifact Attestations where available. Keep signing credentials in protected release environments and enable signing and notarization when credentials are available. Report signing and notarization status accurately.
- Package with electron-builder. Build per platform and architecture. Target macOS ARM64, Windows x64 and ARM64, and Linux x64 and ARM64. Treat Linux RISC-V as experimental and outside the required release matrix. Plan DMG and ZIP for macOS, NSIS and portable EXE for Windows, and AppImage, DEB, RPM, and tar.gz for Linux. Default to per-user installation where supported. Keep debug symbols separate from installers.
- Trigger releases from explicit maintainer-created tags such as `desktop/v0.1.0`. Publish desktop artifacts through GitHub Releases, generate release notes with git-cliff, and deploy VitePress to GitHub Pages after relevant changes reach `main`.
- Plan Alpha, Beta, and Stable channels with electron-updater. Check and prompt for updates, require user consent for installation, and reject invalid integrity proofs or required platform signatures.

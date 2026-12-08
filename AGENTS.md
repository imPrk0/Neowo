# Neowo repository instructions

Follow these repository-wide instructions when working on Neowo. Read the relevant references before editing.

| Work | Reference |
| --- | --- |
| Product behavior, privacy commitments, or milestone scope | [PROJECT_SPEC.md](PROJECT_SPEC.md) |
| Package boundaries, Electron, persistence, networking, or AI integrations | [ARCHITECTURE.md](ARCHITECTURE.md) |
| Coding standards, tooling, dependencies, testing, CI, or releases | [ENGINEERING.md](ENGINEERING.md) |
| Initial monorepo setup and its acceptance criteria | [BOOTSTRAP.md](BOOTSTRAP.md) |

## Desktop stack

- Build `apps/desktop` with Electron, Vite, Vue 3, and TypeScript. Keep separate Electron main, sandboxed preload, and renderer entry points.
- Use Pinia for shared renderer state and Vue Router for feature navigation. Keep workbench components and semantic tokens consistent across the workbench, with Reka UI for accessible primitives.
- Use UnoCSS for utilities and its icons preset with locally bundled Iconify collections. Write custom styles in SCSS, including Vue `<style lang="scss">` blocks. Keep Tailwind CSS and handwritten `.css` files out of the desktop app.
- Give Neowo its own visual identity. Organize the workbench around collections, request tabs, and request and response panels. Keep execution behind the application boundary.

## Language and internationalization

- Write all code comments, documentation comments, configuration comments, and engineering documentation in English.
- Use the target language for translated UI messages, localized documentation, translation notes that require that language, and locale-specific examples or test data. Keep general implementation comments in English, including in i18n code.
- Route user-facing desktop text through the i18n catalogs. Use English as the source language and stable message keys. Update affected locale resources when changing source messages.
- Use English for developer-facing names, diagnostics, and commit messages.

## Changes and approvals

- Keep edits scoped to the task. Inspect existing implementations, conventions, and working-tree changes first. Reuse existing modules and preserve unrelated edits.
- Follow the package and process boundaries in [ARCHITECTURE.md](ARCHITECTURE.md). Use public package exports. Keep Electron, UI, and storage implementations out of the domain layer.
- Explain the need for each new third-party dependency and obtain maintainer approval before adding it. Authorization that explicitly covers a named dependency satisfies this requirement.
- Get maintainer approval before changing the architecture, weakening security controls, or changing the license. Record significant agreed architecture decisions in an ADR.
- Keep telemetry out of the product and the repository toolchain. Keep secrets out of Git, logs, examples, and test fixtures. Preserve authorization and redaction at data and execution boundaries.
- Preserve type checking and existing test coverage. Avoid unchecked casts, blanket suppressions, weakened assertions, and placeholder implementations presented as complete.

## Verification

- Check the manifests and CI configuration for the commands actually implemented. The command list in [BOOTSTRAP.md](BOOTSTRAP.md) describes the intended setup.
- Run the checks relevant to changed code, including format, lint, type checks, dependency boundaries, tests, and builds where applicable. Cover meaningful behavior changes and regressions with focused tests. Prefer local fixtures and mock endpoints to external services in automated tests.
- Report what passed, what failed, and what could not be run. Distinguish verified behavior from plans and examples.

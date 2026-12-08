# Desktop workbench stack

## Decision

Vite and `vite-plugin-electron/multi-env` build the Electron main process, sandboxed preload and Vue 3 renderer from separate TypeScript entry points. The build retains the existing `out/` package layout. Development launches Electron with its sandbox enabled and serves the renderer on loopback.

Use Pinia for workbench state and Vue Router with memory history so packaged pages can load from one local HTML document. Maintain workbench components in source and use Reka UI for keyboard-accessible primitives. Map semantic theme tokens to UnoCSS utilities and use SCSS for custom styling. Bundle Lucide icon data from Iconify through UnoCSS's icons preset. This keeps the desktop usable offline, including its icon assets. The renderer content policy permits image data URLs for the compiled icon masks and keeps renderer networking disabled in packaged builds.

Organize the workbench around collections, tabs, and request and response panels. Keep the execution engine behind the application boundary.

## Bootstrap dependencies

| Dependency             | Purpose                                                                 | License |
| ---------------------- | ----------------------------------------------------------------------- | ------- |
| `vite-plugin-electron` | Build and launch the Electron processes with Vite.                      | MIT     |
| `pinia`                | Manage in-session collections, request tabs and responses.              | MIT     |
| `vue-router`           | Navigate between desktop feature views under Electron's local renderer. | MIT     |
| `unocss`               | Generate utility and icon styles at build time.                         | MIT     |
| `@iconify-json/lucide` | Bundle the Iconify Lucide collection locally.                           | ISC     |
| `sass`                 | Compile authored SCSS through Vite.                                     | MIT     |
| `reka-ui`              | Supply accessible primitives for workbench components.                  | MIT     |

The selected direct dependencies have no install scripts. The optional Sass watcher uses platform prebuilds and its source build script stays disabled by the pnpm allowlist.

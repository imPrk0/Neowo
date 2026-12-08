# Contributing

Follow the setup in the [README](README.md). Install Rust Stable with rustfmt and Clippy for native work. Node and pnpm are sufficient to work on the desktop and docs.

| Command             | Purpose                                                            |
| ------------------- | ------------------------------------------------------------------ |
| `pnpm check`        | Check formatting, lint, types, and package boundaries              |
| `pnpm test`         | Run unit, Vue component, and local integration tests               |
| `pnpm test:e2e`     | Build the desktop app and run the Playwright Electron smoke test   |
| `pnpm build`        | Build both apps and the shared packages                            |
| `pnpm build:native` | Build the optional Rust example                                    |
| `pnpm package`      | Build installers for the current desktop platform and architecture |
| `pnpm clean`        | Remove generated workspace outputs and caches                      |

On Linux, run the Electron test under Xvfb when a display is unavailable. Desktop packaging on Linux also requires the distribution tools used by electron-builder, including rpm and dpkg. Set `NEOWO_LINUX_MAINTAINER` to the packaging contact in `Name <email>` format. For a checkout without a recognized Git remote, set `NEOWO_RELEASE_HOMEPAGE` to the project URL. The GitHub packaging workflow reads the maintainer from the repository variable of the same name. The release workflow records unsigned build artifacts for review. Verify signatures and notarization separately before publishing. Set `CSC_IDENTITY_AUTO_DISCOVERY=true` explicitly when using local macOS signing identities.

The native example reads a UTF-8 body from standard input and reports its byte count. Try `printf 'Neowo' | cargo +stable run --quiet --manifest-path native/Cargo.toml`.

Open the repository root in VS Code or WebStorm. Build the shared packages with `pnpm build` before starting a debugger directly in the desktop app. The shared VS Code launch profiles start the Electron main debugger and attach to the preload and renderer through a loopback-only Chromium debugging port. Select the Cargo configuration for native work in RustRover, or open `native/Cargo.toml` in your Rust tooling.

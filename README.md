<p align="center">
    <img src="./Neowo.svg" alt="Neowo" width="96" height="96" />
</p>

<h1 align="center">Neowo</h1>

Neowo is a local-first API engineering workspace. This repository contains the desktop app, website, documentation, and shared packages.

## Run locally

Install the Node.js version in `.node-version` and use the pnpm version in `package.json`. If you use Corepack, run `corepack enable pnpm` before installation.

```sh
pnpm install --frozen-lockfile
pnpm run setup
pnpm dev
```

Run `pnpm mock` in a second terminal to try the sample requests in the desktop window. Open [the local docs site](http://127.0.0.1:5174) or read the [local request guide](apps/docs/docs/local-request.md). The first desktop launch can download the pinned desktop runtime.

GitHub Pages builds link the download page to the current repository’s releases. For a local preview of those links, set `NEOWO_DOCS_REPOSITORY` to the GitHub repository name in `owner/repo` format.

Use `pnpm dev:desktop` or `pnpm dev:docs` to start one app. Copy `.env.example` to `.env` to override the loopback ports. Use `pnpm run doctor` to check the toolchain and port settings.

## Desktop workbench

- Create an HTTP request, edit its URL, query parameters, headers and text body, then inspect the response status, headers and body. The environment menu switches named base URLs and variables. The built-in environment supplies `{{baseUrl}}` for the included examples.
- Use **Import → Import cURL** to turn one HTTP command into an editable request. Use **Import collection files** for v2.0 or v2.1 JSON collections and `.bru` HTTP request files. This increment imports common request fields, flattens nested collection folders and skips unsupported authentication and body modes. Imported scripts are inert.
- Use **Design** to define response status, media type, and body examples. Use **Tests** to save status and body assertions as request cases and evaluate them against one new response. Use **Load test** for a bounded loopback run, with up to 40 requests and four concurrent workers.
- Use **API docs** to preview and save a standalone HTML reference from a collection. The file includes request names, methods, paths, descriptions, and designed responses. Query strings, resolved environment values, headers, and request bodies stay in the workbench.

Collections, environments, request edits, response designs, and cases live in the current session. See [the desktop stack decision](architecture/adr/0001-desktop-workbench-stack.md) for build and UI conventions.

## Repository

| Path                          | Contents                                                     |
| ----------------------------- | ------------------------------------------------------------ |
| `apps/desktop`                | Desktop main process, sandboxed preload, and renderer        |
| `apps/docs`                   | Website and documentation                                    |
| `packages`                    | Core, contracts, network, UI, locale messages, and utilities |
| `native`                      | Optional native workspace                                    |
| `scripts`, `tooling`, `tests` | Development commands, shared checks, and fixtures            |

See [Contributing](CONTRIBUTING.md), [Architecture](ARCHITECTURE.md), [Engineering standards](ENGINEERING.md), and the [GNU General Public License v3](LICENSE).

# Neowo architecture

## Planned repository layout

| Path | Responsibility |
| --- | --- |
| `apps/desktop` | Electron application built with Vite. Keep main, preload, and Vue 3 renderer entry points separate. Use Vite, TypeScript, Pinia, Vue Router, Reka UI, UnoCSS, Iconify, and SCSS. See [ADR 0001](architecture/adr/0001-desktop-workbench-stack.md). |
| `apps/docs` | VitePress website and documentation on the same site, with English source and localized content. |
| `packages/core` | Environment-independent domain model, use cases, and ports. |
| `packages/contracts` | Shared boundary schemas, inferred types, and IPC contracts. |
| `packages/network` | Node-side request execution and protocol adapters. |
| `packages/ui` | Shared Vue components without privileged APIs. |
| `packages/i18n` | Locale messages and locale resolution. |
| `packages/utils` | Small shared utilities with no app or domain dependencies. |
| `native/` | Rust Stable Cargo workspace. Performance-sensitive native code integrates through NAPI-RS where appropriate. |
| `tooling/`, `scripts/`, `tests/`, `architecture/adr/` | Shared configuration and local fixtures, cross-platform scripts, integration and end-to-end tests, and architecture decisions. |

Create additional packages only when they have consumers and a concrete reason to exist.

## Dependencies and runtimes

- Apps compose the domain, UI, and adapters. The domain defines ports and stays independent of Electron, Node, the DOM, the UI framework, and persistence. Keep contracts usable on both sides of IPC and avoid privileged imports there.
- Adapters depend on domain ports and shared contracts. Keep platform-specific details behind those adapters. Keep UI and locale packages usable without privileged services. Route renderer requests through preload, without direct imports of the Node network adapter, filesystem, or native modules.
- Import across package boundaries through declared `@neowo/*` names and explicit package exports. Resolve cycles at the ownership boundary. Enforce dependency and runtime restrictions with ESLint and dependency-cruiser.
- Use Zod at untrusted boundaries and infer shared TypeScript types from schemas. Use typed domain errors with stable codes and convert them to safe responses at the boundary.

## Electron and network execution

- Keep renderer sandboxing and context isolation enabled and Node integration disabled. Expose narrowly scoped, typed operations through `contextBridge`. Validate sender and payload in main before exercising privileges. Avoid broad IPC forwarding and enforce restrictive navigation, permission, and content policies.
- Keep privileged orchestration in main. Move expensive or long-running work into an appropriate worker or utility process when needed. Run untrusted scripts and plugins only with meaningful OS-backed isolation and explicit capability controls.
- Use Undici as the planned HTTP transport. Add specialized protocols via adapters. Make timeout, cancellation, connection reuse, and request-specific authentication explicit. Introduce proxy and certificate support with testable trust boundaries, without globally disabling TLS validation.
- Exercise network behavior against local mock endpoints. Where a native engine is warranted, isolate long-running work from Electron and keep the TypeScript development path usable without an enabled native feature.

## Storage and compatibility

- Keep project content in deterministic, Git-friendly text files. Define the custom DSL and its parser, formatter, version, and migrations before making it a persisted product format. Keep storage behind adapters and handle failed writes and interrupted migrations without losing the user's work.
- Use SQLite for local indexes and caches where needed. Keep derived data rebuildable from the applicable source of truth. The binding, schema, and migration mechanics remain open.
- Put secrets behind a dedicated secret-store abstraction backed by OS credential protection. Store references in project files when possible. Keep keys, credentials, and sensitive content out of shared files and redact structured local logs. Isolate development and production app data and credential namespaces.

## AI, MCP, and extensions

- Use a common provider interface and provider adapters. Support configurable hosted endpoints and local models. Keep provider SDKs outside the core.
- Make data disclosure explicit and apply minimization and default redaction before sending data. Treat model output and remote tool content as untrusted input. Enforce execution scope and sensitive-operation approval independently of model output.
- Plan for MCP client and server roles behind the same execution boundary. Keep extensions permission-scoped and isolated. Introduce these systems when a milestone has a real use case and enforceable boundaries.

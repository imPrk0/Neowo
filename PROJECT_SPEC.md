# Neowo product specification

## Product

Neowo is a local-first, privacy-first, security-first, AI-native API engineering platform. Its desktop application supports API design, debugging, testing, and documentation on macOS, Windows, and Linux. It serves individual developers, QA engineers, API designers, and engineering teams.

Give Neowo its own visual identity. Organize the workbench around collections and request tabs, and keep execution separate from the interface. Resolve tradeoffs in this order: safety and stability, correctness, performance, user experience, then feature breadth.

The open-source desktop core remains free. Optional paid cloud services may be introduced later. The project is licensed under GNU GPL v3. The product has no assigned slogan.

## Permanent commitments

- Keep core workflows that do not inherently need remote endpoints fully usable offline. Core desktop features require neither an account nor a cloud service.
- Give users control of their data, including import, export, backup, and deletion. Organize projects as Workspace → Project → Collection → Folder → Request.
- Keep project files Git-friendly. Use Git as the first team collaboration mechanism and plan built-in Git operations. Cloud sync and live collaboration remain optional.
- Collect no desktop app telemetry. The public website and documentation may use optional audience analytics after the visitor gives consent. Upload project data only with user authorization. Exclude advertising and dark patterns. Install updates only with user consent.
- Keep AI optional. Support user-provided credentials and local models without tying the product to a single provider. Disabling AI leaves core workflows available.
- Send only authorized, necessary data to a provider the user explicitly configured. Redact sensitive content by default. Scope agent execution to granted permissions and require approval for sensitive operations.
- Keep the open-source core open regardless of future monetization. Publish source without bytecode protection.

## Delivery scope

| Milestone | Expected outcome |
| --- | --- |
| Monorepo bootstrap | A runnable desktop app, a website and documentation site, working shared packages, a real local example, and engineering infrastructure. See [BOOTSTRAP.md](BOOTSTRAP.md). |
| First usable MVP increment | HTTP and HTTPS request debugging, project and collection management, environment variables, and basic authentication. |
| Full MVP scope | HTTP request debugging, API collection management, environment variables, authentication, request history, cookie management, request and response editors, file import and export, a custom project DSL, an OpenAPI editor, API documentation generation, an AI chat assistant, automated testing, basic load testing, a mock server, Git integration, and proxy and certificate management. |
| Stable | Ship incrementally. Promote to Stable once the release meets the applicable quality and platform gates in [ENGINEERING.md](ENGINEERING.md). |

Use adapters to import external collections, individual requests, HTTP commands, OpenAPI definitions, and HAR archives. Give the native project format its own version and migration path. Start with HTTP/HTTPS, including REST APIs. Plan other protocol support separately, including GraphQL, WebSocket, gRPC, and SSE.

Design the desktop workbench for multiple windows and tabs, an adjustable layout, platform-appropriate defaults and customizable shortcuts, and Light, Dark, and System themes. Custom themes can follow. Target applicable WCAG 2.2 AA criteria. Plan English, Traditional Chinese, Simplified Chinese, and Japanese for the interface and localized documentation.

## Longer-term roadmap

- CLI, headless test engine, and CI/CD integration.
- Plugin marketplace, optional cloud sync, and self-hosted collaboration.
- Expanded mock server capabilities, API monitoring, and defensive API security testing.
- Browser extension, web and mobile clients, API gateway integration, and hosted API documentation.
- AI-assisted API design, test and document generation, and response analysis through the provider boundary in [ARCHITECTURE.md](ARCHITECTURE.md). Record the permissions and approval model before extending execution capabilities.

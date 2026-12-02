# Relay Architecture Assessment and Development Roadmap

## Current project structure

Relay is currently an Electron Forge starter with a single static screen. The tracked project is only a handful of files:

- `src/main.ts` starts the Electron app, creates one window, and handles basic platform lifecycle events.
- `src/preload.ts` is empty apart from comments; it exposes no APIs to the renderer.
- `src/renderer.ts` loads the CSS and logs a message. It does not render data or handle user actions.
- `src/index.html` contains the dashboard markup, including the navigation, provider cards, and computer connection status.
- `src/index.css` styles that screen, including a small-screen layout.
- `forge.config.mts` and the webpack files configure Electron packaging and builds.
- `package.json` defines start, package, make, release, lint, and typecheck commands.

There are no tracked backend, database, API, connector, provider, or test modules. The `.webpack` directory contains generated build output, not additional application source.

## What already works

The Electron shell is wired to launch a window and load the bundled page. It has basic macOS window recreation and quit behavior, Windows installer startup handling, and packaging configuration for Windows, macOS, and Linux.

The screen is styled and presents a coherent overview concept: planned AI providers and an offline computer connector. The displayed statuses and navigation are static text, however; they do not reflect detected services or stored state.

## What is currently a visual prototype

The dashboard is entirely hardcoded. The navigation has no actions, provider cards cannot connect accounts, and the computer card cannot install, detect, or communicate with a connector. There is no AI provider integration, computer-control implementation, persistence, authentication, or application-level IPC.

The “Relay is running” indicator is also static. It only means something visually; the app does not currently check whether a Relay service or computer connector is running. The main process opens DevTools every time it creates a window, which is useful during development but should be treated as development behavior before a production release.

## Recommended architecture

Keep Electron as the desktop shell, but separate its responsibilities into clear layers:

1. **Renderer UI** — Build real Overview, Connections, Computer, and Settings screens around typed application state. UI actions should call a narrow API rather than access Electron or Node directly.
2. **Secure preload bridge** — Define a small, typed set of renderer operations and expose them through `contextBridge`. The main process should validate requests and responses. Keep Node integration out of the renderer and set the window’s security options explicitly.
3. **Main-process application services** — Put connection management, settings, connector lifecycle, and permission checks behind service modules. Main-process IPC handlers should delegate to those services rather than accumulate product logic in `main.ts`.
4. **Provider adapters** — Implement each AI provider behind a common interface for authentication, capabilities, requests, errors, and usage metadata. Keep credentials in OS-backed secure storage where available; do not put secrets in renderer state or plain settings files.
5. **Local computer connector** — Run computer access as a separate, least-privileged local service. Give it an explicit capability model (for example, screen capture or input control), user approval, and an auditable request path. The desktop app should report real health and connection state.
6. **Persistence and settings** — Add a versioned local store for preferences, connection metadata, and approved capabilities. Keep tokens in secure credential storage and define migrations before the settings format becomes a dependency.
7. **Testing and release readiness** — Add tests around provider adapters, IPC validation, permission decisions, and connector state; then cover packaging and update behavior. The current package has lint and typecheck scripts but no test script.

## Suggested development roadmap

1. **Define the product boundary:** Decide whether Relay connects external AI clients to a local computer, provides its own chat interface, or supports both. Specify the initial supported providers and computer capabilities.
2. **Make the shell stateful:** Implement navigation, settings, and connection state; replace hardcoded badges with data from application services.
3. **Add one end-to-end provider flow:** Choose one provider, implement secure account connection and a simple request flow, and establish the adapter interface from that working path.
4. **Build the local connector:** Start with one low-risk capability, connect it through the main process, and add explicit approval and status reporting.
5. **Expand providers and capabilities:** Add more adapters and computer actions behind the same interfaces, with permission prompts and operation history.
6. **Harden and ship:** Add automated coverage, remove development-only behavior such as unconditional DevTools, verify secure defaults, and exercise packaging and upgrade paths.

## Scope note

This assessment was based on the tracked project source and configuration. No files were modified and no tests or builds were run as part of the assessment.

# Rehnuma — رہنما

A voice-first, screen-aware AI companion for Pakistani citizens navigating BISP, NADRA, FBR portals. Works in four deterministic modes: Plan, Agent, Guide, Research.

## Run & Operate

- `pnpm --filter @workspace/rehnuma run dev` — run the frontend (port auto-assigned)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- Required env: `DATABASE_URL` — Postgres connection string
- Optional env: `VITE_LIVEKIT_URL` — LiveKit server URL (wss://...) for real sessions
- Optional env: `VITE_API_BASE_URL` — defaults to /api

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, wouter routing, Tailwind CSS, shadcn/ui
- LiveKit: `livekit-client`, `@livekit/components-react`, `@livekit/components-styles`
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Fonts: Inter (Latin), Noto Nastaliq Urdu (Urdu script)

## Where things live

- `artifacts/rehnuma/src/context/SessionContext.tsx` — global session state (mode, persona, cursor, messages, plan steps, PII, demo mode)
- `artifacts/rehnuma/src/pages/` — home, session, settings pages
- `artifacts/rehnuma/src/components/` — all UI components (ModeSelector, AgentBrowserPanel, CursorOverlay, ChatTranscript, PlanChecklist, PushToTalkButton, PIIConfirmModal, AudioVisualizerBars, PersonaSwitcher, ConnectDialog, StatusBar)
- `artifacts/rehnuma/src/index.css` — dark theme tokens, Urdu font utilities
- `lib/api-spec/openapi.yaml` — API contract source of truth
- `artifacts/api-server/src/routes/` — Express route handlers

## Architecture decisions

- **Frontend-only first build** — Backend is Python/LiveKit (separate team). Frontend wires up to backend endpoints but doesn't implement them.
- **Demo mode** — When `VITE_LIVEKIT_URL` is not set or token fetch fails, app auto-enters demo mode with simulated cursor movement, Urdu chat messages, and BISP form plan steps. Navigating directly to `/session` also auto-starts demo mode.
- **LiveKit data channel** — All real-time agent→frontend communication uses a `rehnuma-data` data channel. Message types: `POINT`, `MODE_CHANGE`, `PII_CONFIRM`, `PLAN_UPDATE`, `AGENT_SCREENSHOT`, `TRANSCRIPT`, `AGENT_STATUS`.
- **PII Vault** — Stored in localStorage as base64. Never shown in full anywhere in the UI. The backend's Python `PIIInterceptor` handles the actual PII protection.
- **Deterministic mode switching** — Four modes (plan/agent/guide/research) are switched via UI buttons or voice trigger phrases, never via NLP ambiguity.

## Product

- **Home page** — Landing with Urdu/English branding and four mode teaser cards. "Start Session" opens a connect dialog.
- **Session page** — Full AI companion workspace: agent browser panel with animated cursor overlay, bilingual chat transcript, plan step checklist, audio visualizer bars, push-to-talk button (hold spacebar).
- **Settings page** — Profile, PII vault management (masked values), persona preferences, session config.

## Backend Integration Guide

See the backend integration section below.

## User preferences

- Use Urdu text with Noto Nastaliq Urdu font (`.font-urdu` class) for cultural authenticity
- Dark theme as default (command center aesthetic)
- Demo mode should always be available for hackathon presentations

## Gotchas

- Always add Google Fonts `@import url(...)` as the VERY FIRST LINE in index.css before `@import "tailwindcss"` — PostCSS fails silently otherwise
- `useDataChannel` and `useRemoteParticipants` from `@livekit/components-react` MUST be called inside a `<LiveKitRoom>` component. In demo mode, skip LiveKitRoom entirely and simulate data in SessionContext.
- The session page auto-starts demo mode when navigating directly to `/session` without connecting
- Run `pnpm --filter @workspace/api-spec run codegen` after every OpenAPI spec change

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details

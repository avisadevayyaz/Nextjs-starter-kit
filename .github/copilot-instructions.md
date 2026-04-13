# 🧠 Copilot Instructions for still-blinking-admin

This file is meant for AI coding agents (Copilot/ChatGPT/etc.) to get productive quickly in this repository.  It does **not** replace human onboarding; it's a distilled view of architecture, conventions and common patterns that are readily discoverable in the code.

---

## 🏗️ High‑Level Architecture

- **Next.js 13 with App Router**. All routes live under `src/app` using `page.tsx`, `layout.tsx`, and nested folders.  Some routes are guarded by server middleware.
- **Feature‑based structure** under `src/features`.  Each feature (e.g. `auth`, `adminProfile`, `user`, `theme`) usually contains:
  - `api/` – wrappers around `src/lib/api-client` (e.g. `auth/api/api.ts`, `profile/api/api.ts`).
  - `components/containers` – logicful components that hook into stores, call APIs, show toasts.
  - `components/views` – dumb presentational counterparts, receiving props.
  - `types/` – request/response interfaces and common types.
  - `utils/` – zod schemas and helpers.
- **Shared code** in `src/components` (UI primitives, layout, common dialogs), `src/lib` (networking, error handling), `src/config` (branding, JWT helpers), `src/store` (Zustand state) and `src/i18n`.

## 🔄 State Management

- Uses **Zustand** with persistence (`persist` middleware).
- Stores live in `src/store/<feature>/*-store.ts` and selectors in `*-selectors.ts`.  Always use a selector hook in components; example:

  ```ts
  const login = selectAuthLogin(); // from src/store/auth/auth-selectors.ts
  const isLoading = selectAuthIsLoading();
  ```

- State keys use the `brandConfig.storagePrefix` via `getStorageKey` in `config/brand.ts`.

## 📡 Networking

- Central client in `src/lib/api-client.ts`.  Handles:
  - `BASE_URL` from `NEXT_PUBLIC_URL`.
  - Automatic access-token refresh (`/auth/refresh-token`) with retry; sets `isRefreshing` and dispatches `connect_socket_again` on success.
  - Throws `ApiError` objects from `src/lib/error-handler`.
  - Exposes `get`, `post`, `put`, `patch`, `delete` helpers.
- Feature APIs just call `apiClient` with typed endpoints and data.
- Types for responses are in feature `types` folders.

## 🔐 Auth & Middleware

- `src/middleware.ts` routes:
  - `AUTH_ROUTES` list (`/auth/login`, `/auth/forgot-password`, etc.).
  - `PROTECTED_ROUTES_PREFIXES` (`/dashboard`, `/user`, `/settings`).
  - Cookies use `getCookieKey(JWT_KEYS.ACCESS_TOKEN)` with prefix from brand config.
  - Redirect logic ensures unauthenticated users land on `/auth/login` and prevents logged‑in users visiting auth pages.
  - Additional flags for forgot‑password flow (`forgot_flow`, `otp_verified`).
- JWT helpers in `src/config/jwt.ts` read/write tokens to `localStorage` and cookies.

## 🌍 Internationalization

- Powered by `next-intl`.
- `src/i18n` contains:
  - `i18n-provider.tsx` wrapping `NextIntlClientProvider`; stores locale in localStorage/cookie and updates `document.documentElement.lang/dir`.
  - `get-messages.tsx` dynamically imports `src/i18n/messages/<locale>.json`.
  - Locale constants in `i18n-utils.ts`.
- To add a language: drop a new JSON file, add case in `getMessages`, update `i18n-utils` as needed.

## 🎨 Theming & UI

- Uses Tailwind CSS with [shadcn](https://github.com/shadcn/ui) components.
- Base UI components under `src/components/ui` (Button, Input, Card, SpinnerLoader, etc.).
- Layout/structural components under `src/components/layout` (headers, sidebars).
- `src/config/brand.ts` contains brand constants and helper functions.
- Toasts via `sonner` wrapped by `src/config/tosterUtils.ts`.
- Dark/light theme support uses `next-themes` (see `features/theme`).

## 📁 File-level Conventions

- Add `"use client"` at the top of any component that uses React hooks or browser APIs. Server components typically go in `app` routes; client‑side containers live under `features`.
- Container/view split:
  - Containers: state, hooks, async logic, toasts (`showErrorToast`, `showPrimarySuccessToast`, `getErrorMessage`).
  - Views: receive props, purely presentational, often import icons (lucide-react) and UI primitives.
- Form validation with **zod** schemas and `react-hook-form` resolvers (`@hookform/resolvers/zod`).
- When updating localStorage/cookies or interacting with `window`, guard with `typeof window !== "undefined"`.

## 🛠️ Common Developer Workflows

```bash
npm run dev            # start local Next.js server
npm run build          # production build
npm run start          # run built app
npm run lint           # run ESLint using config in eslint.config.mjs
```

- Environment variable `NEXT_PUBLIC_URL` must point to the backend API; the client uses it to build URLs.
- There currently are no automated tests; manual UI/feature testing is expected.

## 🔗 External Dependencies & Integration Points

- `next-intl` for i18n
- `next-themes` for theme switching
- `lucide-react` for icons
- `zustand` for state
- `zod` + `react-hook-form` for validation
- `sonner` for toast notifications
- `radix-ui` (via shadcn) for UI primitives
- `next`, `react`, `react-dom` (Next.js 13)

## 🧩 Adding a New Feature

1. Create `src/features/<name>` with subfolders as described above.
2. Define Zod schemas in `utils/schemas.ts` and types in `types/types.ts`.
3. Add API routes in `<feature>/api/routes.ts` and functions in `api.ts`.
4. Build containers/views for UI and wire them into an `app` route or a dashboard page.
5. If any global state is needed, add a store and selector under `src/store/<feature>`.
6. Follow prefix conventions for localStorage/cookie via `getStorageKey`/`getCookieKey`.

## ⚠️ Patterns to Watch

- All localStorage keys are namespaced with `brandConfig.storagePrefix` (see `config/brand.ts`).
- `api-client` dispatches `session-expired` on refresh failure; frontend listeners should handle that (not currently implemented).  Similarly, a `connect_socket_again` event signals refreshed tokens.
- Middleware runs for every request except `_next` static assets, images, and favicons; keep that matcher in sync if you add new public paths.
- Many components import `use client` even if they don't strictly need it; be conservative when migrating to server components.

---

> _If you notice missing or outdated instructions, please suggest edits or open a PR.  The goal is to keep this file a lightweight cheat sheet for generative agents working inside this repo._


Let me know if any section is unclear or if more examples should be added!
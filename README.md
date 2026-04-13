## Next.js Admin Starter Kit

A modern, production-ready **admin dashboard starter kit** built with the latest **Next.js App Router**, designed so you can start real projects fast without rewriting the same auth, layout, and theme logic every time.

---

### 🚀 Getting Started

#### 1. Clone the repo

```bash
git clone <your-repo-url> next-admin-starter
cd next-admin-starter
```

#### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

#### 3. Configure environment

Create `.env.local`:

```env
NEXT_PUBLIC_URL=https://your-backend-api.com
```

> This is the base URL used by the API client.

#### 4. Run the dev server

```bash
npm run dev
```

Then open `http://localhost:3000`.

---

### 💡 What this Starter Kit Gives You

- **Auth-ready admin panel** (login, forgot password, OTP, reset password)
- **Protected routes** using **Next.js middleware** + **JWT** (access/refresh) handling
- **Reusable API client** with automatic token refresh and error handling
- **Enterprise theme system** (light/dark, multiple color themes, SSR-safe)
- **Localization (i18n)** with multiple languages ready
- **Clean dashboard layout** (sidebar + header + footer + sample routes)
- **State management with Zustand** for auth and theme
- **Production UI** using shadcn/ui + Tailwind CSS

Use this as a **base admin** for any SaaS, dashboard, or internal tool.

---

### 🧱 Tech Stack & Key Packages

- **Framework**: Next.js (App Router, SSR + CSR)
- **Language**: TypeScript
- **UI**:
  - Tailwind CSS
  - shadcn/ui components
  - lucide-react icons
- **State Management**:
  - Zustand (auth store, theme store)
  - @tanstack/react-query (server data fetching)
- **Auth & Storage**:
  - JWT access/refresh token handling
  - Cookies + localStorage + secure storage
- **Localization**:
  - next-intl (translations, multiple locales)
- **Theming**:
  - next-themes (light/dark mode)
  - Custom theme system (OKLCH colors, presets, editor)
- **Forms & Validation**:
  - react-hook-form
  - zod
  - @hookform/resolvers
- **Notifications**:
  - sonner

---

### 📁 Folder Structure (High Level)

```txt
src/
├─ app/                    # Next.js App Router pages & layouts
│  ├─ (dashboard)/         # Auth-protected dashboard area
│  │  ├─ dashboard/        # Example dashboard page
│  │  ├─ user/             # Sample user pages (list, profile, etc.)
│  │  └─ layout.tsx        # Dashboard shell (sidebar + header + footer)
│  ├─ auth/                # Public auth pages (login, forgot password, etc.)
│  ├─ layout.tsx           # Root layout (themes, i18n, providers)
│  └─ page.tsx             # Public home (entry)
│
├─ components/
│  ├─ layout/              # Dashboard layout components (sidebar, header, footer)
│  ├─ ui/                  # shadcn/ui components
│  └─ common/              # Shared components (dialogs, language dropdown, etc.)
│
├─ config/                 # Brand & app config (brand, images, JWT helpers)
├─ features/
│  ├─ auth/                # Auth feature (API, forms, schemas, types)
│  ├─ adminProfile/        # Example feature module for profile
│  └─ theme/               # Full theme system (store, components, presets, utils)
│
├─ hooks/                  # Reusable React hooks
├─ i18n/                   # Localization setup + messages for multiple languages
├─ lib/                    # Core utilities (API client, error handler, etc.)
├─ providers/              # Global providers (React Query, theme sync)
├─ store/                  # Zustand stores (auth, dashboard, etc.)
└─ middleware.ts           # Route protection (auth middleware)
```

---

### 🔐 Auth, JWT & Protected Routes

- **JWT Management**
  - Access + refresh token stored using brand-aware keys.
  - Tokens are stored in both **localStorage** and **cookies**.
  - Centralized helpers in `config/jwt.ts` (save, clear, get tokens).

- **API Client**
  - All API calls go through a **single `apiClient`**.
  - Automatically:
    - Adds `Authorization: Bearer <token>` headers.
    - Refreshes access token on `401` using refresh token.
    - Retries the request after successful refresh.
    - Emits “session expired” event when refresh fails.

- **Protected Routes**
  - `middleware.ts` checks for auth cookie.
  - If user is not authenticated:
    - Redirects from protected paths (e.g. `/dashboard`, `/user`) to `/auth/login`.
  - If user is already authenticated:
    - Redirects from auth pages (e.g. `/auth/login`) to `/dashboard`.

---

### 🗣️ Localization (i18n)

- Built with **next-intl**.
- Supported locales are configured in `i18n` utilities.
- Messages (translations) live in `i18n/messages/*.json`.
- Current locale is stored in cookies and used on the server for SSR.
- Language switcher component is included in the header.

You can easily:
- Add new languages by adding a JSON file and updating the locale list.
- Use `useTranslations()` to translate strings in any component.

---

### 🎨 Theme System (SSR + CSR Safe)

- Dual layer theme system:
  - **Light/Dark mode** via `next-themes`.
  - **Color themes** via a custom Zustand store (presets + custom themes).
- Works perfectly with SSR:
  - Reads theme from cookies on the server.
  - Injects theme CSS variables **before** React renders to avoid FOUC.
- Persists:
  - Cookies (for SSR).
  - Secure storage (for client-side persistence).

Includes:
- Theme editor UI.
- Theme selector dropdown.
- Multiple built-in color presets.

Full details are documented in `THEME_README.md`.

---

### 🧠 State Management (Zustand + React Query)

- **Zustand**
  - Used for auth state, theme state, and other UI/global state.
  - `auth-store` handles:
    - Login/logout.
    - Forgot password / OTP / reset password.
    - Persisted selected fields via `zustand/middleware` (`persist`).

- **React Query (@tanstack/react-query)**
  - Global `QueryClient` provider already wired.
  - Configured sensible defaults (stale time, no refetch on window focus).
  - Ready for all server data fetching (lists, details, etc.).

---

### 💅 UI (shadcn + Tailwind)

- shadcn/ui components pre-configured (buttons, inputs, sidebar, dialogs, etc.).
- Tailwind CSS configured and used throughout.
- Dashboard layout (sidebar + header + footer) is already wired and responsive.
- Ready-made:
  - Sidebar navigation with nested menu.
  - Dashboard header with theme editor + language dropdown + notifications icon.
  - Basic user profile dropdown and logout flow.

---

### 🔭 Roadmap / Future Updates

This starter kit is **actively evolving**. Over time, it will be updated to include:

- More reusable feature modules (e.g. user management, settings).
- **Socket / realtime support** (e.g. for notifications, live data).
- **Social logins** (e.g. Google login).
- Better error pages, loading states, and skeletons.
- More pre-built dashboard widgets and charts.

You can always pull the latest changes or cherry-pick ideas into your own projects.

---

### ✅ How to Customize for Your Project

1. **Update Brand Info**  
   Edit `config/brand.ts` (name, company, storage prefix, logo paths, etc.).

2. **Connect Your Backend**  
   - Set `NEXT_PUBLIC_URL` in `.env.local`.
   - Adjust API routes in `features/*/api/routes.ts`.

3. **Adjust Routes & Layout**  
   - Update sidebar menu items in `components/layout/menu-items.ts`.
   - Customize dashboard pages under `app/(dashboard)`.

4. **Extend Features**  
   - Add new features under `src/features/<your-feature>`.
   - Use existing patterns (API, types, schemas, containers/views).

---

Enjoy building fast on top of this starter kit!  
This repository will be updated from time to time to improve and add more functionality (like sockets, Google login, and more). 💻🚀

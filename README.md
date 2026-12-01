# ProxyMock

> **The ultimate API mocking platform for frontend developers to create realistic mock endpoints, intercept traffic in real-time, and test edge cases - without writing backend code.**

ProxyMock is a full-stack, production-ready API mocking and testing platform. Designed with a clean **Separation of Concerns** architecture, it features a dynamic rule-matching proxy engine, real-time SSE-based traffic monitoring with a smart notification pill system, chaos engineering for frontend resilience testing, and a highly modular codebase built on modern React 19 and Express 5.

---

## ✨ Core Features

### 🔐 Authentication & Security
- **Local Auth with JWT:** Email/password registration and login with secure, signed JWT tokens. Includes automatic token expiry detection and forced logout via Axios interceptors.
- **Google OAuth Integration:** One-click sign-in/signup via `@react-oauth/google`, with automatic account creation for new Google users.
- **Project Ownership:** Every project is tied to its creator. Cross-user access is strictly blocked at the controller level.
- **Helmet + Dynamic CORS:** Secure HTTP response headers via Helmet. Per-project CORS origin lists allow frontend developers to whitelist only their domains.

### 🚀 Dynamic Mock Engine
- **Smart Path Matching:** Supports both static paths (`/api/users/123`) and dynamic parameterized paths (`/api/users/:id`) using the `path-to-regexp` library.
- **Priority-Based Resolution:** Static routes are always evaluated before dynamic ones. A custom `priority` field allows fine-grained control when multiple rules match.
- **Method-Specific Rules:** Each mock rule is bound to a specific HTTP method (GET, POST, PUT, PATCH, DELETE), ensuring precise request routing.
- **Full JSON Response Editor:** Integrated CodeMirror-based JSON editor with live validation, auto-formatting, and syntax highlighting for crafting response bodies.
- **Custom Response Headers:** Per-rule header injection (e.g., `Content-Type`, `X-Custom-Header`) for simulating real API behavior.
- **Simulated Latency:** Configurable 0–5000ms delay per endpoint to test loading spinners and skeleton UIs.
- **Arbitrary Status Codes:** Return any valid HTTP status (100–599) to test error boundaries and fallback UIs.

### 📡 Live Traffic Monitor
- **Real-Time SSE Stream:** Watch requests hit your mock server live via Server-Sent Events. Uses `fetch` + `ReadableStream` (instead of `EventSource`) to support custom `Authorization` headers.
- **Magic Notification Pill:** Incoming requests are NOT injected directly into the table. Instead, a floating pill displays the count of new requests, preventing table jank and preserving filter state.
- **Smart Merge on Click:** Clicking the pill invalidates the React Query cache, resets pagination to page 1, and triggers a fresh fetch — ensuring the table always respects active filters.
- **Pause/Resume Stream:** Toggle monitoring off to freeze the pill counter. Missed events during pause are permanently ignored (no stale data injection on resume).
- **URL-Synced State:** Search queries, method filters, and pagination are all reflected in the URL via `useSearchParams`, making views shareable and bookmarkable.
- **Auto-Expiring Logs:** MongoDB TTL index automatically purges logs older than 7 days, preventing unbounded database growth.

### 🧪 Chaos Engineering
- **Simulate Network Latency:** Globally injects a random 200–1000ms delay into every response to stress-test loading states.
- **Random 5xx Errors:** Forces 10% of all requests to fail with a 500 Internal Server Error, validating error boundaries and retry logic.
- **Force Empty State:** Replaces response bodies with `[]` or `{}` to verify "No results found" UI handling.
- **CORS Blocking:** Strips CORS headers from responses to trigger browser-level CORS errors, testing cross-origin failure paths.

### 🎨 Developer Experience
- **Dark/Light Theme:** System-aware theme toggle persisted via Zustand, with a fully customized Ant Design 6 theme (Indigo + Slate palette).
- **Infinite Scroll Projects:** Projects dashboard uses `useInfiniteQuery` + `ScrollObserver` for seamless pagination.
- **Global Error Handling:** Axios response interceptors catch 400, 401, 403, and 500 errors, displaying contextual toasts and auto-redirecting on session expiry.
- **Swagger API Docs:** Auto-generated OpenAPI documentation available at `/api-docs` for backend exploration.

---

## 🛠️ Tech Stack

**Core Frameworks**
- [React 19](https://react.dev/) (Frontend UI)
- [Express 5](https://expressjs.com/) (Backend HTTP framework)
- [Zustand 5](https://zustand-demo.pmnd.rs/) (Global State Management & Persistence)
- [TanStack React Query v5](https://tanstack.com/query) (Server State, Caching & Invalidation)

**Backend**
- **Node.js** (Runtime)
- **MongoDB + Mongoose 9** (Database & ODM with schema validation)
- **JWT + `google-auth-library`** (Authentication & OAuth)
- **Zod** (Request validation schemas)
- **`express-rate-limit`** (Brute-force & DDoS protection)
- **Helmet** (Secure HTTP headers)
- **`swagger-jsdoc` + `swagger-ui-express`** (API documentation)
- **Server-Sent Events (SSE)** (Real-time log streaming)
- **`path-to-regexp`** (Dynamic route matching)
- **`bcryptjs`** (Password hashing)

**Frontend**
- **Vite 8** (Build tool & dev server)
- **Ant Design (antd) 6** (Component Library)
- **Sass (SCSS)** (Modular Styling, CSS Variables)
- **Lucide React** (Iconography)
- **CodeMirror (`@uiw/react-codemirror`)** (JSON code editor)
- **React Router v7** (Client-side routing with lazy loading)
- **Axios** (HTTP client with request/response interceptors)
- **`@react-oauth/google`** (Google OAuth integration)
- **react-hot-toast** (Global notifications)

---

## 🏗️ Project Architecture

The project follows a clean **Separation of Concerns** pattern with domain-driven folder organization, ensuring high scalability, readability, and maintainability.

```text
ProxyMock/
├── backend/
│   ├── src/
│   │   ├── config/               # Database connection, Swagger setup
│   │   ├── controllers/          # Request handlers (Auth, Project, Rule, Log, Chaos, Proxy, Stats)
│   │   ├── docs/                 # Swagger JSDoc annotations
│   │   ├── middleware/           # Auth guard, Rate limiter, Zod validator
│   │   ├── routes/               # Express routers (index.js mounts all)
│   │   ├── schemas/              # Mongoose models with indexes and pre-hooks
│   │   ├── services/             # SSE connection manager (in-memory Map)
│   │   ├── utils/                # PathMatcher, reusable QueryBuilder
│   │   ├── validation/           # Zod schemas (auth, project, rule, chaos)
│   │   ├── app.js                # Express app configuration
│   │   └── server.js             # Entry point with graceful shutdown
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── api/                  # React Query hooks (domain-folders: auth, logs, rules, projects, chaos, overview)
    │   │   ├── auth/             # useLogin, useRegister, useGoogleAuth
    │   │   ├── chaos/            # useChaosConfig, useUpdateChaosConfig
    │   │   ├── logs/             # useLogs, useLog, useLogStream (SSE)
    │   │   ├── overview/         # useProjectStats, useRecentActivity
    │   │   ├── projects/         # useProjects (infinite), useProject, CRUD hooks
    │   │   └── rules/            # useRules, useRule, CRUD hooks
    │   ├── assets/               # Static files (icons, images)
    │   ├── components/
    │   │   ├── common/           # Reusable UI (CustomButton, CustomTable, SearchBar, ModuleHeader, etc.)
    │   │   └── layout/           # Navbar, Sidebar
    │   ├── hooks/                # Custom hooks (useDebounce, useWindowDimensions)
    │   ├── layouts/              # AuthLayout, ProtectedLayout, PublicLayout
    │   ├── lib/                  # Axios instance, React Query client, Ant Design themes
    │   ├── pages/
    │   │   ├── auth/             # Login, SignUp
    │   │   ├── protected/        # Overview, Rules, ManageRules, LiveLogs, Chaos, Settings, Projects
    │   │   └── public/           # Landing
    │   ├── providers/            # QueryProvider, ThemeProvider
    │   ├── routes/               # React Router config with lazy imports
    │   ├── store/                # Zustand stores (auth, theme)
    │   ├── styles/               # Global SCSS and CSS variables
    │   ├── utils/                # Helpers (formatDate, copyToClipboard, ruleValidation)
    │   ├── App.tsx
    │   └── main.tsx
    ├── .env.example
    └── package.json
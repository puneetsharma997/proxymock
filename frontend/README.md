# 🎨 ProxyMock Frontend

> **The modern, reactive UI dashboard for managing mock endpoints and monitoring traffic.**

The frontend is  built with React 19 and TypeScript. It provides a seamless experience for creating rules, watching live traffic via a smart notification pill, and toggling chaos modes, all backed by robust server-state management.

---

## ✨ Core Capabilities

- **Live Traffic Monitor:** Uses `fetch` + `ReadableStream` to maintain an authenticated SSE connection, displaying a "Magic Pill" for unmerged requests.
- **URL-Synced State:** Search, filters, and pagination are stored in the URL, making views shareable and bookmarkable.
- **Infinite Scroll Dashboard:** Projects list uses `useInfiniteQuery` and a `ScrollObserver` for smooth, on-demand loading.
- **Theme Persistence:** Dark/Light mode toggle persisted via Zustand and applied globally through Ant Design's `ConfigProvider`.
- **Global Error Handling:** Axios interceptors automatically handle 401 session expirations and display contextual toasts.

---

## 🛠️ Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **UI Library:** Ant Design 6 (Custom Indigo/Slate theme)
- **State Management:** Zustand (Client state), TanStack React Query v5 (Server state)
- **Routing:** React Router v7 (Lazy-loaded)
- **Styling:** Sass (SCSS) + CSS Variables
- **Editor:** CodeMirror (for JSON response bodies)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v20 or higher)

### Installation

1. **Navigate to the frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```
Edit `.env` and set your `VITE_API_URL` (pointing to the backend) and `VITE_GOOGLE_CLIENT_ID`.

4. **Start the development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Production Build

To build the app for production:
```bash
npm run build
```
This will generate an optimized `dist/` folder ready for deployment.

---

## 📁 Key Directories

- `src/api/` - Domain-specific React Query hooks (auth, logs, rules, projects).
- `src/components/common/` - Reusable UI primitives (CustomTable, SearchBar, ModuleHeader).
- `src/pages/` - Route-level components organized by feature.
- `src/lib/` - Axios instance, React Query client, and Ant Design theme configs.
- `src/store/` - Zustand stores for auth and theme persistence.
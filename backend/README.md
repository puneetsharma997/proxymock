# ⚙️ ProxyMock Backend

> **The core API engine, proxy server, and real-time streaming service.**

The backend powers the entire ProxyMock platform. It handles user authentication, manages mock rules, processes incoming proxy requests through a dynamic matching engine, and broadcasts live traffic data to connected clients via Server-Sent Events (SSE).

---

## ✨ Core Capabilities

- **Dynamic Proxy Engine:** Intercepts requests at `/mock/:projectId/*`, matches them against stored rules using `path-to-regexp`, and returns simulated responses.
- **Real-Time SSE Streaming:** Maintains persistent connections with frontend clients to push new logs instantly without polling.
- **Chaos Injection:** Modifies responses on the fly to simulate latency, 5xx errors, empty states, and CORS blocks.
- **Secure Authentication:** JWT-based local auth and Google OAuth, protected by strict rate limiting and Helmet security headers.
- **Auto-Generated Docs:** Fully documented REST API available via Swagger UI.

---

## 🛠️ Tech Stack

- **Runtime:** Node.js + Express 5
- **Database:** MongoDB + Mongoose 9 (with TTL indexes and soft-delete hooks)
- **Validation:** Zod
- **Security:** Helmet, `express-rate-limit`, `bcryptjs`
- **Real-time:** Custom SSE Manager (`services/sseManager.js`)
- **Docs:** `swagger-jsdoc` + `swagger-ui-express`

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v20 or higher)
- MongoDB (local instance or MongoDB Atlas URI)

### Installation

1. **Navigate to the backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```
Edit `.env` and add your `MONGO_URI`, `JWT_SECRET`, and `GOOGLE_CLIENT_ID`.

4. **Start the development server**
```bash
npm run dev
```

The server will start on `http://localhost:5000`.
- **Health Check:** [http://localhost:5000/api/health](http://localhost:5000/api/health)
- **Swagger Docs:** [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

---

## 📁 Key Directories

- `src/controllers/` - Request handlers and business logic.
- `src/schemas/` - Mongoose models with indexes and pre-hooks.
- `src/services/` - The SSE connection manager.
- `src/utils/` - Reusable `QueryBuilder` and `pathMatcher`.
- `src/validation/` - Zod schemas for request validation.
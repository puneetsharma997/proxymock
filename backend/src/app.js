const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const apiRoutes = require("./routes/index");
const proxyRoutes = require("./routes/proxyRoutes");

const app = express();

// Trust the first proxy (Nginx, Render, Railway, etc.)
app.set("trust proxy", 1);

// Middleware that automatically sets secure http response headers to protect the app
app.use(helmet());

app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
}));

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));

// Health route
app.get("/api/health", (req, res) => {
  res.status(200).json({ message: "ProxyMock Backend is running." });
});

// Swagger Route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Mount all API routes at once
app.use(apiRoutes);

// Mount all proxy routes (must be placed after apiRoutes but before error handlers)
app.use("/mock", proxyRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Middleware to catch errors
app.use((err, req, res, next) => {
  console.error("Global Error: ", err.stack);

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined
  });
});

module.exports = app;
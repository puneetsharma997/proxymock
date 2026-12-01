const rateLimit = require("express-rate-limit");

// Rate limiter
const authLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,   // 10 minutes
  max: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many authentication attempts. Please try again after 10 minutes.",
  },
});

// Rate limiter for Proxy Engine
const proxyLimiter = rateLimit({
  windowMs: 60 * 1000,    // 1 minute
  max: 500,              // 500 requests per minute per IP
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skip: (req) => req.method === "OPTIONS",
  message: {
    success: false,
    message: "Too many requests. Please slow down.",
  },
});

module.exports = { authLimiter, proxyLimiter };
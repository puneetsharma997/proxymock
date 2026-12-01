const express = require("express");
const { registerUser, loginUser, googleAuth } = require("../controllers/authController");
const validateRequest = require("../middleware/validate");
const { loginSchema, registerSchema, googleAuthSchema } = require("../validation/auth.validation");
const { authLimiter } = require("../middleware/rateLimiter");

const router = express.Router();

// Register route: First check rate limit, then validate data, then run controller
router.post("/register", authLimiter, validateRequest(registerSchema), registerUser);

// Login route: First check rate limit, then validate data, then run controller
router.post("/login", authLimiter, validateRequest(loginSchema), loginUser);

// Google auth route
router.post("/google", authLimiter, validateRequest(googleAuthSchema), googleAuth);

module.exports = router;
const express = require("express");
const { proxyLimiter } = require("../middleware/rateLimiter");
const { handleProxyRequest } = require("../controllers/proxyController");

const router = express.Router();

// apply rate limiting to all proxy requests
router.use(proxyLimiter);

// Catch-All Route - Matches any method and any path under /mock/:projectId
router.all("/:projectId/*path", handleProxyRequest);

module.exports = router;
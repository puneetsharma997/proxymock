const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { getLogById, getProjectLogs, streamLogs, getRecentLogs } = require("../controllers/logController");

const router = express.Router();

// protected routes, user must be logged in
router.use(protect);

// Specific routes MUST come before dynamic parameter routes

// SSE Stream for real-time logs
router.get("/:projectId/logs/stream", streamLogs);

// Recent logs for overview
router.get("/:projectId/logs/recent", getRecentLogs);

// Get single log details
router.get("/:projectId/logs/:logId", getLogById);

// Get paginated history of logs
router.get("/:projectId/logs", getProjectLogs);

module.exports = router;
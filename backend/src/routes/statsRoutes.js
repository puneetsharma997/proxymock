const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { getProjectStats } = require("../controllers/statsController");

const router = express.Router();

// protected routes, user must be logged in
router.use(protect);

// Get overview stats for a specific project
router.get("/:projectId/stats", getProjectStats);

module.exports = router;
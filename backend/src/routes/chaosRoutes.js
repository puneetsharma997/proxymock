const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validate");
const { updateChaosSchema } = require("../validation/chaos.validation");
const { getChaosConfig, updateChaosConfig } = require("../controllers/chaosController");

const router = express.Router();

// protected routes, user must be logged in
router.use(protect);

// Get current chaos settings for a project
router.get("/:projectId/chaos", getChaosConfig);

// Update chaos settings for a project
router.put("/:projectId/chaos", validateRequest(updateChaosSchema), updateChaosConfig);

module.exports = router;
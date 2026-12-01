const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validate");
const { createRuleSchema, updateRuleSchema } = require("../validation/rule.validation");
const {
  createRule,
  getProjectRules,
  getRuleById,
  updateRule,
  deleteRule
} = require("../controllers/ruleController");

const router = express.Router();

// protected routes, user must be logged in
router.use(protect);

// Create a new rule for a project
router.post("/:projectId/rules", validateRequest(createRuleSchema), createRule);

// Get all rules for a project
router.get("/:projectId/rules", getProjectRules);

// Get a single rule by ruleId
router.get("/:projectId/rules/:ruleId", getRuleById);

// Update a specific rule
router.put("/:projectId/rules/:ruleId", validateRequest(updateRuleSchema), updateRule);

// Soft delete a specific rule
router.delete("/:projectId/rules/:ruleId", deleteRule);

module.exports = router;
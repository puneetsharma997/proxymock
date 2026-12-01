const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validate");
const { createProjectSchema, updateCorsSchema, updateProjectSchema } = require("../validation/project.validation");
const {
  createProject,
  getUserProjects,
  getProjectById,
  updateProject,
  updateProjectCors,
  deleteProject,
} = require("../controllers/projectController");

const router = express.Router();

// protected routes, user must be logged in
router.use(protect);

// Create a new project
router.post("/", validateRequest(createProjectSchema), createProject);

// Get all projects for logged-in user
router.get("/", getUserProjects);


// IMPORTANT :- Specific routes MUST come before dynamic parameter routes (/:projectId)

// Update CORS origins
router.put("/:projectId/cors", validateRequest(updateCorsSchema), updateProjectCors);

// Get single project details
router.get("/:projectId", getProjectById);

// Update project details i.e name/description
router.put("/:projectId", validateRequest(updateProjectSchema), updateProject);

// Soft-delete a specific project
router.delete("/:projectId", deleteProject);

module.exports = router;
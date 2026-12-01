const { z } = require("zod");

// Schema for creating a new project
const createProjectSchema = z.object({
  body: z.object({
    name: z.string()
      .min(2, "Project name must be at least 2 characters long.")
      .max(100, "Project name must be less than 100 characters.")
      .trim(),
    description: z.string()
      .max(500, "Description must be less than 500 characters.")
      .optional(),
  })
});

// Schema for updating an existing project
const updateProjectSchema = z.object({
  body: z.object({
    name: z.string()
      .min(2, "Project name must be at least 2 characters long.")
      .max(100, "Project name must be less than 100 characters.")
      .trim()
      .optional(),
    description: z.string()
      .max(500, "Description must be less than 500 characters.")
      .optional(),
  }).refine(data => Object.keys(data).length > 0, {
    error: "At least one field (name or description) must be provided for update."
  })
});

// custom validation
const corsOriginValidation = z.string().refine(
  (val) => val === "*" || val === "localhost" || /^https?:\/\/.+$/.test(val),
  { error: "Each CORS origin must be '*', 'localhost', or a valid http/https URL." }
);

// Schema specifically for the dedicated CORS update endpoint
const updateCorsSchema = z.object({
  body: z.object({
    corsOrigins: z.array(corsOriginValidation).min(1, "At least one CORS origin must be provided.")
  })
});

module.exports = {
  createProjectSchema,
  updateProjectSchema,
  updateCorsSchema
}
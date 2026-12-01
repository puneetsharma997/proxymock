const { z } = require("zod");

// Schema for creating a new mock rule
const createRuleSchema = z.object({
  body: z.object({
    method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"]),
    path: z.string()
      .min(1, "Path cannot be empty.")
      .startsWith("/", "Path must start with a forward slash (/).")
      .trim(),
    statusCode: z.number()
      .min(100, "Status code must be at least 100.")
      .max(599, "Status code cannot exceed 599."),
    delay: z.number()
      .min(0, "Delay cannot be negative.")
      .max(5000, "Delay cannot exceed 5000ms.")
      .optional(),
    responseBody: z.any().optional(),
    customHeaders: z.any().optional(),
    priority: z.number().min(0).optional()
  })
});

// Schema for updating an existing mock rule (all fields optional, but at least one required)
const updateRuleSchema = z.object({
  body: z.object({
    method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"]).optional(),
    path: z.string()
      .min(1, "Path cannot be empty.")
      .startsWith("/", "Path must start with a forward slash (/).")
      .trim()
      .optional(),
    statusCode: z.number()
      .min(100, "Status code must be at least 100.")
      .max(599, "Status code cannot exceed 599.")
      .optional(),
    delay: z.number()
      .min(0, "Delay cannot be negative.")
      .max(5000, "Delay cannot exceed 5000ms.")
      .optional(),
    responseBody: z.any().optional(),
    customHeaders: z.any().optional(),
    priority: z.number().min(0).optional()
  }).refine(data => Object.keys(data).length > 0, {
    error: "At least one field must be provided for update."
  })
});

module.exports = { createRuleSchema, updateRuleSchema };
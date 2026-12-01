const { z } = require("zod");

// Schema for updating chaos settings (all fields optional, but must be boolean if provided)
const updateChaosSchema = z.object({
  body: z.object({
    latencyEnabled: z.boolean().optional(),
    errorRateEnabled: z.boolean().optional(),
    emptyStateEnabled: z.boolean().optional(),
    corsBlockingEnabled: z.boolean().optional(),
  }).refine(data => Object.keys(data).length > 0, {
    error: "At least one chaos setting must be provided for update."
  })
});

module.exports = { updateChaosSchema };
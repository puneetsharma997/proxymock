const { z } = require("zod");

// Zod schema for user registration validation
const registerSchema = z.object({
  body: z.object({
    name: z.string().
      min(2, "Name must be at least 2 characters long.")
      .max(100, "Name must be less than 100 characters.")
      .trim(),
    email: z.string()
      .email("Please provide a valid email address")
      .toLowerCase()
      .trim(),
    password: z.string()
      .min(8, "Password must be at least 8 characters long.")
  })
});

// Zod schema for user login validation
const loginSchema = z.object({
  body: z.object({
    email: z.string()
      .email("Please provide a valid email address.")
      .toLowerCase()
      .trim(),
    password: z.string()
      .min(1, "Password is required.")
  })
});

// Zod schema for Google OAuth validation
const googleAuthSchema = z.object({
  body: z.object({
    credential: z.string()
      .min(1, "Google credential token is required.")
  })
});

module.exports = { registerSchema, loginSchema, googleAuthSchema };
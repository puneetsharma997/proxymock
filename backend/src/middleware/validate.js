
// Middleware function to validate incoming request data against a zod schema
const validateRequest = (schema) => {
  return (req, res, next) => {
    try {
      const result = schema.parse({ body: req.body });
      req.body = result.body;
      next();
    }
    catch (error) {
      const issues = error.errors || error.issues || (Array.isArray(error) ? error : []);
      const errorMessage = issues[0]?.message || error.message || "Invalid request data";

      res.status(400).json({
        success: false,
        message: errorMessage,
      });
    }
  }
};

module.exports = validateRequest;
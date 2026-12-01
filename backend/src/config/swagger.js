const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "ProxyMock API Documentation",
      version: "1.0.0",
      description: "API documentation for ProxyMock Backend",
    },
    servers: [
      {
        url: process.env.SWAGGER_URL || `http://localhost:${process.env.PORT || 5000}`,
        description: process.env.NODE_ENV === "production" ? "Production Server" : "Development Server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  // it will scan routes and docs folder
  apis: [
    "./src/routes/*.js",
    "./src/docs/*.swagger.js"
  ],
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;
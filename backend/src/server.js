require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/database");

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
  });

  // handle uncaught exceptions
  process.on("uncaughtException", (err) => {
    console.error("Uncaught Exception: ", err.message);
    server.close(() => process.exit(1));
  });

  // handle unhandled rejections
  process.on("unhandledRejection", (err) => {
    console.error("Unhandled Rejection: ", err.message);
    server.close(() => process.exit(1));
  });

  // graceful shutdown for SIGTERM/SIGINT (Deployment platforms use this)
  const gracefulShutdown = (signal) => {
    console.log(`\n${signal} received. Closing server gracefully...`);
    server.close(() => {
      console.log("HTTP server closed.");
      mongoose.connection.close(false, () => {
        console.log("MongoDB connection closed.");
        process.exit(0);
      });
    });
  };

  process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
  process.on("SIGINT", () => gracefulShutdown("SIGINT")); // For Ctrl+C in local dev
});
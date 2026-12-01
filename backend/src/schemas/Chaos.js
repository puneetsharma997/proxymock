const mongoose = require("mongoose");

const chaosSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      unique: true,
    },
    latencyEnabled: {
      type: Boolean,
      default: false,
    },
    errorRateEnabled: {
      type: Boolean,
      default: false,
    },
    emptyStateEnabled: {
      type: Boolean,
      default: false,
    },
    corsBlockingEnabled: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Chaos", chaosSchema);
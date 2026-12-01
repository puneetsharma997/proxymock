const mongoose = require("mongoose");

const logSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    ruleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Rule",
      default: null,
    },
    method: {
      type: String,
      required: true,
      uppercase: true,
    },
    path: {
      type: String,
      required: true,
      trim: true,
    },
    statusCode: {
      type: Number,
      required: true,
    },
    requestHeaders: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    requestBody: {
      type: mongoose.Schema.Types.Mixed,
      default: null
    },
    responseBody: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    requestQuery: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    duration: {
      type: Number,
      default: 0,
      min: 0,
    },
    receivedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// automatically delete logs after 7 days to prevent database storage bloat
logSchema.index({ receivedAt: 1 }, { expireAfterSeconds: 604800 });

// compound index to fetch and sort logs by project extremely fast
logSchema.index({ projectId: 1, receivedAt: -1 });

module.exports = mongoose.model("Log", logSchema);
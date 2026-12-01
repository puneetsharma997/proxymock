const mongoose = require("mongoose");

const ruleSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    method: {
      type: String,
      enum: ["GET", "POST", "PUT", "PATCH", "DELETE"],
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
      default: 200,
      min: 100,
      max: 599,
    },
    delay: {
      type: Number,
      default: 0,
      min: 0,
      max: 5000,
    },
    responseBody: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    customHeaders: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    priority: {
      type: Number,
      default: 0,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    }
  },
  {
    timestamps: true,
  }
);

// create a compound index to make searching rules by project and path extremely fast
ruleSchema.index({ projectId: 1, path: 1 });

// automatically filter out soft deleted rules from all database find queries
ruleSchema.pre(/^find/, function() {
  this.where({ isDeleted: false });
});

module.exports = mongoose.model("Rule", ruleSchema);
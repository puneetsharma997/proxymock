const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: ""
    },
    projectId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    corsOrigins: {
      type: [String],
      default: ["*"]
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

// add index for owner to speed up user-specific queries
projectSchema.index({ owner: 1 });

// automatically filter out soft deleted projects from all database queries
projectSchema.pre(/^find/, function() {
  this.where({ isDeleted: false });
});

module.exports = mongoose.model("Project", projectSchema);
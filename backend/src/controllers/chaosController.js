const Chaos = require("../schemas/Chaos");
const Project = require("../schemas/Project");

// Controller to get chaos settings for a specific project
const getChaosConfig = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { _id: ownerId } = req.user;

    // check if project exists and belong to user
    const project = await Project.findOne({ projectId, owner: ownerId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    // fetch chaos settings (if doesn't exists, return false values)
    let chaosConfig = await Chaos.findOne({ projectId: project._id }).lean();

    if (!chaosConfig) {
      chaosConfig = {
        latencyEnabled: false,
        errorRateEnabled: false,
        emptyStateEnabled: false,
        corsBlockingEnabled: false
      };
    }

    return res.status(200).json({
      success: true,
      data: chaosConfig
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to update chaos settings for a specific project
const updateChaosConfig = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { _id: ownerId } = req.user;

    // check if project exists and belong to user
    const project = await Project.findOne({ projectId, owner: ownerId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    // build a dynamic update object with only provided fields
    const updateData = {};
    for (const [key, value] of Object.entries(req.body)) {
      if (value !== undefined) {
        updateData[key] = value;
      }
    }

    // update or create chaos config
    const updatedChaos = await Chaos.findOneAndUpdate(
      { projectId: project._id },
      { $set: updateData },
      { new: true, upsert: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "Chaos settings updated successfully.",
      data: updatedChaos
    });
  }
  catch (error) {
    next(error);
  }
};

module.exports = {
  getChaosConfig,
  updateChaosConfig
}
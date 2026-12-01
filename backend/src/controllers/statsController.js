const Project = require("../schemas/Project");
const Rule = require("../schemas/Rule");
const Log = require("../schemas/Log");

// Controller to get overview stats for a specific project
const getProjectStats = async (req, res, next) => {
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

    // calculate date for last 24 hours
    const twentyFoursHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // fetch active endpoints
    const [activeEndpoints, logStats] = await Promise.all([
      Rule.countDocuments({ projectId: project._id, isDeleted: false }),

      Log.aggregate([
        {
          $match: {
            projectId: project._id,
            receivedAt: { $gte: twentyFoursHoursAgo }
          }
        },
        {
          $group: {
            _id: null,
            requestsToday: { $sum: 1 },
            errorCount: {
              $sum: { $cond: [{ $gte: ["$statusCode", 400] }, 1, 0] }
            }
          }
        }
      ])
    ]);

    // case where no log exists yet
    const stats = logStats[0] || { requestsToday: 0, errorCount: 0 };

    // calculate error rate
    const errorRate = stats.requestsToday > 0
      ? parseFloat(((stats.errorCount / stats.requestsToday) * 100).toFixed(2))
      : 0

    return res.status(200).json({
      success: true,
      data: {
        requestsToday: stats.requestsToday,
        activeEndpoints,
        errorRate
      }
    })
  }
  catch (error) {
    next(error);
  }
};

module.exports = { getProjectStats };
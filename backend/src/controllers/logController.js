const Log = require("../schemas/Log");
const Project = require("../schemas/Project");
const QueryBuilder = require("../utils/QueryBuilder");
const sseManager = require("../services/sseManager");
const { isValidObjectId } = require("mongoose");

// Controller to get paginated history of logs
const getProjectLogs = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { query } = req;
    const { _id: ownerId } = req.user;

    // check if project exists and belong to user
    const project = await Project.findOne({ projectId, owner: ownerId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    // use query builder for search , filter and pagination
    const queryBuilder = new QueryBuilder(
      Log.find({ projectId: project._id }),
      query
    );

    // search in method and path fields, sort by newest first
    const logs = await queryBuilder.search(["path", "method"]).filter().sort("-receivedAt").paginate().execute();
    const totalLogs = await queryBuilder.count();

    return res.status(200).json({
      success: true,
      count: logs.length,
      total: totalLogs,
      data: logs
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to get a single log's full details
const getLogById = async (req, res, next) => {
  try {
    const { projectId, logId } = req.params;
    const { _id: ownerId } = req.user;

    if (!isValidObjectId(logId)) {
      return res.status(400).json({ success: false, message: "Invalid Log ID format." });
    }

    // check if project exists and belong to user
    const project = await Project.findOne({ projectId, owner: ownerId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    // find specific log
    const log = await Log.findOne({ _id: logId, projectId: project._id });
    if (!log) {
      return res.status(404).json({
        success: false,
        message: "Log not found."
      });
    }

    return res.status(200).json({
      success: true,
      data: log
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to establish SSE stream for real-time logs
const streamLogs = async (req, res, next) => {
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

    // set sse headers
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
      "Access-Control-Allow-Origin": "*", // allow frontend to connect
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    });

    // send initial connection success message
    res.write(`data: ${JSON.stringify({ type: "connected", message: "Live stream connected." })}\n\n`);

    // add client to sse manager
    sseManager.addClient(projectId, res);

    // heartbeat to prevent proxy/firewall timeouts (sends a comment every 15 seconds)
    const heartbeat = setInterval(() => {
      res.write(": heartbeat\n\n");
    }, 15000);

    // handle client disconnect (memory leak prevention)
    req.on("close", () => {
      clearInterval(heartbeat);
      sseManager.removeClient(projectId, res);
    });
  }
  catch (error) {
    next(error);
  }
};

// // Controller for Overview page: last 24 hours, top 10 logs
const getRecentLogs = async (req, res, next) => {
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

    // 24 hour rolling window
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

    // top 10 newest logs
    const logs = await Log.find({
      projectId: project._id,
      receivedAt: { $gte: since }
    }).sort("-receivedAt").limit(10).lean();

    return res.status(200).json({
      success: true,
      data: logs
    });
  }
  catch (error) {
    next(error);
  }
};

module.exports = {
  getProjectLogs,
  getLogById,
  streamLogs,
  getRecentLogs
};
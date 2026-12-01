const Project = require("../schemas/Project");
const User = require("../schemas/User");
const Rule = require("../schemas/Rule");
const Log = require("../schemas/Log");
const QueryBuilder = require("../utils/QueryBuilder");
const crypto = require("crypto");

// Controller to create a new project
const createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const { _id: ownerId } = req.user;

    // prevent duplicate project name for the same user
    const existingProject = await Project.findOne({ name, owner: ownerId });
    if (existingProject) {
      return res.status(400).json({
        success: false,
        message: "A project with this name already exists."
      });
    }

    // generate unique id
    const uniqueProjectId = `prj_${crypto.randomBytes(4).toString("hex")}`;

    // create project with authenticated user as the owner
    const project = await Project.create({
      name,
      description,
      projectId: uniqueProjectId,
      owner: ownerId,
      corsOrigins: ["*"],
    });

    // push this project id to user's projects array for quick access
    await User.findByIdAndUpdate(ownerId, { $push: { projects: project._id } });

    return res.status(201).json({
      success: true,
      message: "Project created successfully.",
      data: project
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to get all projects for authenticated user
const getUserProjects = async (req, res, next) => {
  try {
    const { query } = req;
    const { _id: ownerId } = req.user;

    // use query builder for search , filter and pagination
    const queryBuilder = new QueryBuilder(
      Project.find({ owner: ownerId }),
      query
    );

    const projects = await queryBuilder.search(["name", "description"]).sort().paginate().execute();
    const totalProjects = await Project.countDocuments({ owner: ownerId });

    // if project exists, add rules count and last requested at
    if (projects.length > 0) {
      const projectIds = projects.map(p => p._id);

      // get latest log for each project
      const logStats = await Log.aggregate([
        { $match: { projectId: { $in: projectIds } } },
        { $sort: { receivedAt: -1 } },
        {
          $group: {
            _id: "$projectId",
            lastRequestedAt: { $first: "$receivedAt" }
          }
        }
      ]);

      // get total rule counts for each project
      const ruleStats = await Rule.aggregate([
        {
          $match: {
            projectId: { $in: projectIds },
            isDeleted: false
          }
        },
        {
          $group: {
            _id: "$projectId",
            rulesCount: { $sum: 1 }
          }
        }
      ]);

      // create maps lookup and merge into projects
      const logMap = new Map(logStats.map(stat => [stat._id.toString(), stat.lastRequestedAt]));
      const ruleMap = new Map(ruleStats.map(stat => [stat._id.toString(), stat.rulesCount]));

      const updatedProjects = projects.map(project => {
        const projectIdStr = project._id.toString();
        return {
          ...project.toObject(),
          rulesCount: ruleMap.get(projectIdStr) || 0,
          lastRequestedAt: logMap.get(projectIdStr) || null,
        };
      });

      return res.status(200).json({
        success: true,
        count: updatedProjects.length,
        total: totalProjects,
        data: updatedProjects
      });
    }

    return res.status(200).json({
      success: true,
      count: 0,
      total: totalProjects,
      data: []
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to get a single project's detail by projectId
const getProjectById = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { _id: ownerId } = req.user;

    // find project by projectId
    const project = await Project.findOne({ projectId, owner: ownerId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    // get latest log for each project
    const logStats = await Log.aggregate([
      { $match: { projectId: project._id } },
      { $sort: { receivedAt: -1 } },
      {
        $group: {
          _id: "$projectId",
          lastRequestedAt: { $first: "$receivedAt" }
        }
      }
    ]);

    // get total rule counts for each project
    const ruleStats = await Rule.aggregate([
      {
        $match: {
          projectId: project._id,
          isDeleted: false
        }
      },
      {
        $group: {
          _id: "$projectId",
          rulesCount: { $sum: 1 }
        }
      }
    ]);

    const updatedProjects = {
      ...project.toObject(),
      rulesCount: ruleStats[0]?.rulesCount || 0,
      lastRequestedAt: logStats[0]?.lastRequestedAt || null,
    };

    return res.status(200).json({
      success: true,
      data: updatedProjects
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to update project's name and description
const updateProject = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { name, description } = req.body;
    const { _id: ownerId } = req.user;

    // find the project by projectId
    const project = await Project.findOne({ projectId, owner: ownerId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    // if name is being updated, check for duplicates (excluding the current project)
    if (name && name !== project.name) {
      const existingProject = await Project.findOne({ name, owner: ownerId });
      if (existingProject) {
        return res.status(400).json({
          success: false,
          message: "A project with this name already exists."
        });
      }
    }

    // update the project with new data
    const updatedProject = await Project.findOneAndUpdate(
      { projectId, owner: ownerId },
      { $set: { name, description } },
      { returnDocument: "after", runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "Project updated successfully.",
      data: updatedProject
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to update project cors origin
const updateProjectCors = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { corsOrigins } = req.body;
    const { _id: ownerId } = req.user;

    // find and update only cors origins
    const updatedProject = await Project.findOneAndUpdate(
      { projectId, owner: ownerId },
      { $set: { corsOrigins } },
      { returnDocument: "after", runValidators: true }
    );

    if (!updatedProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "CORS origins updated successfully.",
      data: updatedProject
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to soft delete a project
const deleteProject = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { _id: ownerId } = req.user;

    // find project by projectId
    const project = await Project.findOne({ projectId, owner: ownerId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    project.isDeleted = true;
    await project.save();

    // remove from user's project array to keep user document clean
    await User.findByIdAndUpdate(ownerId, { $pull: { projects: project._id } });

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully."
    });
  }
  catch (error) {
    next(error);
  }
};

module.exports = {
  createProject,
  getUserProjects,
  getProjectById,
  updateProject,
  updateProjectCors,
  deleteProject
}
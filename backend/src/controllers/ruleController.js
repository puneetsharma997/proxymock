const Rule = require("../schemas/Rule");
const Project = require("../schemas/Project");
const QueryBuilder = require("../utils/QueryBuilder");
const { isValidObjectId } = require("mongoose");

// Controller to create a new rule for a specific project
const createRule = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { method, path, statusCode, delay, responseBody, customHeaders, priority } = req.body;
    const { _id: ownerId } = req.user;

    // check if project exists and belong to user
    const project = await Project.findOne({ projectId, owner: ownerId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    // create the rule
    const rule = await Rule.create({
      projectId: project._id,
      method,
      path,
      statusCode,
      delay: delay || 0,
      responseBody: responseBody || {},
      customHeaders: customHeaders || {},
      priority: priority || 0
    });

    return res.status(201).json({
      success: true,
      message: "Rule created successfully.",
      data: rule
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to get all rules for a specific project
const getProjectRules = async (req, res, next) => {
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
      Rule.find({ projectId: project._id }),
      query
    );

    const rules = await queryBuilder.search(["path", "method"]).filter().sort().paginate().execute();
    const totalRules = await queryBuilder.count();

    return res.status(200).json({
      success: true,
      count: rules.length,
      total: totalRules,
      data: rules
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to get a single rule's detail by ruleId
const getRuleById = async (req, res, next) => {
  try {
    const { projectId, ruleId } = req.params;
    const { _id: ownerId } = req.user;

    if (!isValidObjectId(ruleId)) {
      return res.status(400).json({ success: false, message: "Invalid Rule ID format." });
    }

    // check if project exists and belong to user
    const project = await Project.findOne({ projectId, owner: ownerId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    // find a specific rule
    const rule = await Rule.findOne({ _id: ruleId, projectId: project._id });

    if (!rule) {
      return res.status(404).json({
        success: false,
        message: "Rule not found."
      });
    }

    return res.status(200).json({
      success: true,
      data: rule
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to update an existing rule
const updateRule = async (req, res, next) => {
  try {
    const { projectId, ruleId } = req.params;
    const { _id: ownerId } = req.user;

    // check if project exists and belong to user
    const project = await Project.findOne({ projectId, owner: ownerId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    // check if rule exists
    const rule = await Rule.findOne({ _id: ruleId, projectId: project._id });

    if (!rule) {
      return res.status(404).json({
        success: false,
        message: "Rule not found."
      });
    }

    // build a dynamic update object with only provided fields
    const updateData = {};
    for (const [key, value] of Object.entries(req.body)) {
      if (value !== undefined) {
        updateData[key] = value;
      }
    }

    // update the rule with new data
    const updatedRule = await Rule.findOneAndUpdate(
      { _id: ruleId, projectId: project._id },
      { $set: updateData },
      { returnDocument: "after", runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "Rule updated successfully.",
      data: updatedRule
    });
  }
  catch (error) {
    next(error);
  }
};

// Controller to soft delete a rule
const deleteRule = async (req, res, next) => {
  try {
    const { projectId, ruleId } = req.params;
    const { _id: ownerId } = req.user;

    // check if project exists and belong to user
    const project = await Project.findOne({ projectId, owner: ownerId });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    // check if rule exists
    const rule = await Rule.findOne({ _id: ruleId, projectId: project._id });

    if (!rule) {
      return res.status(404).json({
        success: false,
        message: "Rule not found."
      });
    }

    rule.isDeleted = true;
    await rule.save();

    return res.status(200).json({
      success: true,
      message: "Rule deleted successfully."
    })
  }
  catch (error) {
    next(error);
  }
};

module.exports = {
  createRule,
  getProjectRules,
  getRuleById,
  updateRule,
  deleteRule
}
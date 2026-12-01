const Project = require("../schemas/Project");
const Rule = require("../schemas/Rule");
const Log = require("../schemas/Log");
const Chaos = require("../schemas/Chaos");
const { getCleanPath, findMatchingRule } = require("../utils/pathMatcher");
const sseManager = require("../services/sseManager");

// Anything NOT in this list (Authorization, Cookie, etc.) is stripped
const SAFE_HEADER_KEYS = new Set([
  "content-type",
  "content-length",
  "accept",
  "accept-language",
  "accept-encoding",
  "user-agent",
  "referer",
  "origin",
  "connection",
  "host",
  "cache-control",
  "x-request-id",
]);

// filter headers to only safe keys
const sanitizeHeaders = (headers) => {
  const safe = {};
  for (const [key, value] of Object.entries(headers)) {
    if (SAFE_HEADER_KEYS.has(key.toLowerCase())) {
      safe[key] = value;
    }
  }
  return safe;
};

// Controller to handle all mock proxy requests
const handleProxyRequest = async (req, res) => {
  try {
    // destructure request data
    const { projectId } = req.params;
    const rawUrl = req.originalUrl || req.url;
    const method = req.method.toUpperCase();
    const requestHeaders = req.headers;
    const requestBody = req.body;

    // strip "/mock/:projectId" from url to get actual api path
    const apiPathWithQuery = rawUrl.replace(/^\/mock\/[^/]+/, "");

    // remove query strings
    const cleanPath = getCleanPath(apiPathWithQuery);

    // extract query params for logging purposes
    const queryString = apiPathWithQuery.includes("?") ? apiPathWithQuery.split('?')[1] : '';
    const requestQuery = queryString ? Object.fromEntries(new URLSearchParams(queryString)) : {};

    // record start time for accurate duration calculation
    const startTime = Date.now();

    // fetch project first to get its _id
    const project = await Project.findOne({ projectId }).select("corsOrigins").lean();
    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found."
      });
    }

    // fetch chaos settings and active rule in parallel
    const [chaosConfig, rules] = await Promise.all([
      Chaos.findOne({ projectId: project?._id }).lean(),
      Rule.find({ projectId: project?._id, method: method, isDeleted: false }).lean()
    ]);

    // find matching rule from rules array
    const matchedRule = findMatchingRule(cleanPath, method, rules);

    // add/inject chaos mode settings
    let statusCode = matchedRule ? matchedRule?.statusCode : 404;
    let responseBody = matchedRule ? matchedRule?.responseBody : { error: "No matching rule found." };
    let customHeaders = matchedRule ? matchedRule?.customHeaders : {};
    let delay = matchedRule ? matchedRule?.delay : 0;

    if (chaosConfig) {
      if (chaosConfig.latencyEnabled) {
        delay += Math.floor(Math.random() * 800) + 200;
      }
      if (chaosConfig.errorRateEnabled && Math.random() < 0.1) {
        statusCode = 500;
        responseBody = { error: "Chaos Mode: Internal Server Error." };
      }
      if (chaosConfig.emptyStateEnabled) {
        responseBody = Array.isArray(responseBody) ? [] : {};
      }
    }

    // cors handling (dynamic based on project settings)
    const origin = requestHeaders.origin || requestHeaders.referer || "";
    let corsHeaders = {};
    if (project.corsOrigins.includes("*") || project.corsOrigins.includes(origin)) {
      corsHeaders["Access-Control-Allow-Origin"] = origin || "*";
      corsHeaders["Access-Control-Allow-Methods"] = "GET, POST, PUT, PATCH, DELETE, OPTIONS";
      corsHeaders["Access-Control-Allow-Headers"] = "Content-Type, Authorization";
    }

    // simulate cors headers blocking if its enabled in chaos mode
    if (chaosConfig?.corsBlockingEnabled) {
      corsHeaders = {}
    }

    // handle OPTION (preflight) request
    if (method === "OPTIONS") {
      res.set(corsHeaders);
      return res.status(204).end();
    }

    // apply delay if specified
    if (delay > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
    }

    // calculate actual duration for the Log
    const duration = Date.now() - startTime;

    // sanitize headers before saving to DB
    const sanitizedRequestHeaders = sanitizeHeaders(requestHeaders);

    // Save Log data in db without using await to prevent blocking
    // then broadcast to sse
    Log.create({
      projectId: project?._id,
      ruleId: matchedRule?._id || null,
      method,
      path: cleanPath,
      requestQuery,
      statusCode,
      requestHeaders: sanitizedRequestHeaders,
      requestBody,
      responseBody,
      duration,
      receivedAt: new Date()
    })
      .then((savedLog) => {
        // push the freshly-saved log to all connected clients of this project
        sseManager.sendLog(projectId, savedLog);
      })
      .catch(err => console.error("Log Creation failed :-", err.message));


    // send final response
    res.set(corsHeaders);
    res.set(customHeaders);
    return res.status(statusCode).json(responseBody);
  }

  catch (error) {
    console.error("Proxy Engine Server Error:", error);
    return res.status(500).json({ success: false, message: "Proxy Engine Server Error." });
  }
};

module.exports = { handleProxyRequest };
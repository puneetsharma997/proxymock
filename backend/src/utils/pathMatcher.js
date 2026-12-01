const { match } = require("path-to-regexp");

// Removes query string from URL (e.g., "/api/users?id=1" -> "/api/users")
const getCleanPath = (url) => {
  return url.split("?")[0];
};

// Checks if request path matches the rule path (supports :param)
const isPathMatch = (reqPath, rulePath) => {
  try {
    // if it matches, it returns an object, otherwise it returns false.
    const isMatch = match(rulePath)(reqPath);
    return !!isMatch;
  }
  catch (error) {
    console.error("Path matching error for rule:", rulePath, error.message);
    return false;
  }
};

// finds the best matching rule path from an array of rules
// it prioritizes static paths over dynamic paths implicitly based on array order (e.g., /api/users/:id)
const findMatchingRule = (cleanPath, method, rulesArray) => {
  const upperMethod = method.toUpperCase();

  // filter rules by method first
  const methodFilteredRules = rulesArray.filter(rule => rule.method === upperMethod);

  // sort rules to ensure static paths (e.g., /api/users/1) are checked before dynamic ones
  const sortedRules = [...methodFilteredRules].sort((a, b) => {
    const aIsDynamic = a.path.includes(":");
    const bIsDynamic = b.path.includes(":");

    if (aIsDynamic && !bIsDynamic) return 1;
    if (!aIsDynamic && bIsDynamic) return -1;

    return (b.priority || 0) - (a.priority || 0);
  });

  // find the first path match
  for (const rule of sortedRules) {
    if (isPathMatch(cleanPath, rule.path)) {
      return rule;
    }
  }

  return null;
};

module.exports = {
  getCleanPath,
  isPathMatch,
  findMatchingRule
}
// Base rule object (matches backend Rule schema)
const baseRule = {
  _id: "64f1a2b3c4d5e6f7g8h9i0j1",
  projectId: "64f1a2b3c4d5e6f7g8h9i0j2", // MongoDB ObjectId of project
  method: "GET",
  path: "/api/users/:id",
  statusCode: 200,
  delay: 0,
  responseBody: { message: "User found" },
  customHeaders: {},
  priority: 0,
  isDeleted: false,
  createdAt: "2024-01-01T00:00:00.000Z",
  updatedAt: "2024-01-01T00:00:00.000Z"
};

// Create Rule Success (201)
export const mockCreateRuleSuccess = {
  success: true,
  message: "Rule created successfully.",
  data: {
    ...baseRule,
    _id: "64f1a2b3c4d5e6f7g8h9i0j3",
    method: "POST",
    path: "/api/users",
    statusCode: 201,
    responseBody: { id: "123", name: "Test User" }
  }
};

// Create Rule Error - Project Not Found (404)
export const mockCreateRuleProjectNotFound = {
  success: false,
  message: "Project not found."
};

// Get All Rules Success (200)
export const mockGetRulesSuccess = {
  success: true,
  count: 2,
  total: 2,
  data: [
    baseRule,
    {
      ...baseRule,
      _id: "64f1a2b3c4d5e6f7g8h9i0j4",
      method: "POST",
      path: "/api/users",
      statusCode: 201,
      responseBody: { id: "123" },
      delay: 150
    }
  ]
};

// Get Rules Empty (200)
export const mockGetRulesEmpty = {
  success: true,
  count: 0,
  total: 0,
  data: []
};

// Get Single Rule Success (200)
export const mockGetRuleByIdSuccess = {
  success: true,
  data: baseRule
};

// Get Rule Not Found (404)
export const mockRuleNotFound = {
  success: false,
  message: "Rule not found."
};

// Invalid Rule ID (400)
export const mockInvalidRuleId = {
  success: false,
  message: "Invalid Rule ID format."
};

// Update Rule Success (200)
export const mockUpdateRuleSuccess = {
  success: true,
  message: "Rule updated successfully.",
  data: {
    ...baseRule,
    statusCode: 201,
    delay: 200,
    responseBody: { message: "Updated response" }
  }
};

// Delete Rule Success (200)
export const mockDeleteRuleSuccess = {
  success: true,
  message: "Rule deleted successfully."
};
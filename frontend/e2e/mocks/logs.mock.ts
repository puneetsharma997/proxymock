
// Base log object (100% matches backend Log schema)
const baseLog = {
  _id: "64f1a2b3c4d5e6f7g8h9i0j1",
  projectId: "64f1a2b3c4d5e6f7g8h9i0j2", // MongoDB ObjectId
  ruleId: "64f1a2b3c4d5e6f7g8h9i0j3", // Can be null if no rule matched
  method: "GET",
  path: "/api/users",
  statusCode: 200,
  requestHeaders: { "Authorization": "Bearer fake-token", "Accept": "application/json" },
  requestBody: null,
  responseBody: { data: [{ id: 1, name: "Test User" }] },
  requestQuery: {},
  duration: 83, // in ms
  receivedAt: "2024-01-15T10:30:00.000Z",
  createdAt: "2024-01-15T10:30:00.000Z",
  updatedAt: "2024-01-15T10:30:00.000Z"
};

// Get Logs Success (Paginated History)
export const mockGetLogsSuccess = {
  success: true,
  count: 2,
  total: 2,
  data: [
    baseLog,
    {
      ...baseLog,
      _id: "64f1a2b3c4d5e6f7g8h9i0j4",
      method: "POST",
      path: "/api/users",
      statusCode: 201,
      duration: 120,
      receivedAt: "2024-01-15T10:25:00.000Z",
      requestBody: { name: "New User", email: "new@test.com" },
      responseBody: { id: 2, name: "New User" }
    }
  ]
};

export const mockGetRecentLogsEmpty = {
  success: true,
  data: []
};

// Get Logs Empty (No history yet)
export const mockGetLogsEmpty = {
  success: true,
  count: 0,
  total: 0,
  data: []
};

// Get Single Log Details (For Log Drawer/Modal)
export const mockGetLogByIdSuccess = {
  success: true,
  data: baseLog
};

// Get Recent Logs (For Overview Page - Last 24 hours)
export const mockGetRecentLogsSuccess = {
  success: true,
  data: [baseLog]
};

// SSE Events (For Live Traffic Real-time Stream)
// Note: SSE format is "data: <json>\n\n"
export const mockSSEConnectedEvent = `data: ${JSON.stringify({
  type: "connected",
  message: "Live stream connected."
})}\n\n`;

export const mockSSENewLogEvent = `data: ${JSON.stringify(baseLog)}\n\n`;

export const mockSSEHeartbeat = `: heartbeat\n\n`;

// Errors
export const mockLogNotFound = {
  success: false,
  message: "Log not found."
};

export const mockInvalidLogId = {
  success: false,
  message: "Invalid Log ID format."
};
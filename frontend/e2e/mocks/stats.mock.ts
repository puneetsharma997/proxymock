// Stats Success (200) - Normal scenario
export const mockStatsSuccess = {
  success: true,
  data: {
    requestsToday: 4289,
    activeEndpoints: 12,
    errorRate: 0.32
  }
};

// Stats Success - No activity yet (fresh project)
export const mockStatsNoActivity = {
  success: true,
  data: {
    requestsToday: 0,
    activeEndpoints: 0,
    errorRate: 0
  }
};

// Stats Success - High error rate scenario
export const mockStatsHighErrorRate = {
  success: true,
  data: {
    requestsToday: 1000,
    activeEndpoints: 5,
    errorRate: 45.50
  }
};

// Stats Not Found (404)
export const mockStatsNotFound = {
  success: false,
  message: "Project not found."
};
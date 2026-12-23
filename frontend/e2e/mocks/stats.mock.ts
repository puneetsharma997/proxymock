// Stats Success (200) - Normal scenario
export const mockStatsSuccess = {
  success: true,
  data: {
    requestsToday: 4289,
    activeEndpoints: 12,
    errorRate: 45.50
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
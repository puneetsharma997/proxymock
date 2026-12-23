// Default Chaos Config
export const mockChaosConfigDefault = {
  success: true,
  data: {
    latencyEnabled: false,
    errorRateEnabled: false,
    emptyStateEnabled: false,
    corsBlockingEnabled: false
  }
};

// Updated Chaos Config
export const mockChaosConfigUpdated = {
  success: true,
  message: "Chaos settings updated successfully.",
  data: {
    latencyEnabled: true,
    errorRateEnabled: true,
    emptyStateEnabled: false,
    corsBlockingEnabled: false
  }
};

// Error: Project Not Found (404)
export const mockChaosNotFound = {
  success: false,
  message: "Project not found."
};
import { useQuery } from "@tanstack/react-query";
import api from "../../lib/axios";

export interface ChaosConfig {
  latencyEnabled: boolean;
  errorRateEnabled: boolean;
  emptyStateEnabled: boolean;
  corsBlockingEnabled: boolean;
}

interface ChaosConfigResponse {
  success: boolean;
  data: ChaosConfig;
}

// Fetch Chaos configs for a specific project
export const useChaosConfig = (projectId: string | undefined) => {
  return useQuery({
    queryKey: ["chaos", projectId],

    queryFn: async () => {
      if (!projectId) throw new Error("Project ID is required");

      const response = await api.get<ChaosConfigResponse>(`/projects/${projectId}/chaos`);
      return response?.data.data;
    },

    // don't fetch if project id is not available
    enabled: !!projectId,

    // retry only on network/server errors
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    retry: (failureCount, error: any) => {
      if (error?.response?.status && error?.response?.status >= 400 && error.response.status < 500) {
        return false;
      }
      return failureCount < 2;
    },
  })
}
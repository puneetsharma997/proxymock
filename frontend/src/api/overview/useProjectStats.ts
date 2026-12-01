import { useQuery } from "@tanstack/react-query";
import api from "../../lib/axios";

interface ProjectStats {
  requestsToday: number;
  activeEndpoints: number;
  errorRate: number;
}

interface ProjectStatsResponse {
  success: boolean;
  data: ProjectStats;
}

// Fetch Project overview stats
export const useProjectStats = (projectId: string | undefined) => {
  return useQuery({
    queryKey: ["project-stats", projectId],

    queryFn: async () => {
      if (!projectId) throw new Error("Project ID is required");

      const response = await api.get<ProjectStatsResponse>(`/projects/${projectId}/stats`);
      return response?.data?.data;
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
  });
};
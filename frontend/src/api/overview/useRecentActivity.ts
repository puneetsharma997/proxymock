import { useQuery } from "@tanstack/react-query";
import api from "../../lib/axios";

interface LogData {
  _id: string;
  method: string;
  path: string;
  statusCode: number;
  duration: number;
  receivedAt: string;
}

interface LogsResponse {
  success: boolean;
  data: LogData[];
}

// Fetch Recent Activity Logs for a specific project
export const useRecentActivity = (projectId: string | undefined) => {
  return useQuery({
    queryKey: ["recent-activity", projectId],

    queryFn: async () => {
      if (!projectId) throw new Error("Project ID is required");

      const response = await api.get<LogsResponse>(`/projects/${projectId}/logs/recent`);
      return response?.data?.data;
    },

    enabled: !!projectId,

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    retry: (failureCount, error: any) => {
      if (error?.response?.status && error?.response?.status >= 400 && error.response.status < 500) {
        return false;
      }
      return failureCount < 2;
    },

  });
};
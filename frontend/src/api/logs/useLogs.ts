import { useQuery } from "@tanstack/react-query";
import api from "../../lib/axios";

export interface LogType {
  _id: string;
  method: string;
  path: string;
  statusCode: number;
  duration: number;
  receivedAt: string;
}

interface LogsResponse {
  success: boolean;
  count: number;
  total: number;
  data: LogType[];
}

interface UseLogsParams {
  projectId: string | undefined;
  search?: string;
  method?: string;
  page?: number;
  limit?: number;
}

// Fetch all Logs (with search and pagination and filters)
export const useLogs = ({ projectId, search, method, page = 1, limit = 10 }: UseLogsParams) => {
  return useQuery({
    queryKey: ["logs", projectId, search, method, page, limit],

    queryFn: async () => {
      if (!projectId) throw new Error("Project ID is required");

      const params: Record<string, string | number> = {
        page,
        limit
      }

      if (search) params.search = search
      if (method && method !== "ALL") params.method = method;

      const response = await api.get<LogsResponse>(`/projects/${projectId}/logs`, { params });
      return response?.data;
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
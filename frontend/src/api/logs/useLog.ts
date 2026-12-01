import { useQuery } from "@tanstack/react-query";
import api from "../../lib/axios";

export interface LogDetailType {
  _id: string;
  projectId: string;
  ruleId: string | null;
  method: string;
  path: string;
  statusCode: number;
  requestHeaders: Record<string, string>;
  requestBody: unknown;
  responseBody: unknown;
  requestQuery: Record<string, string>;
  duration: number;
  receivedAt: string;
}

interface LogResponse {
  success: boolean;
  data: LogDetailType;
}

// Fetch single Log by id for a specific project
export const useLog = (projectId: string | undefined, logId: string | undefined) => {
  return useQuery({
    queryKey: ["log", projectId, logId],

    queryFn: async () => {
      if (!projectId || !logId) throw new Error("Project ID and Log ID are required");

      const response = await api.get<LogResponse>(`/projects/${projectId}/logs/${logId}`);
      return response.data.data;
    },

    enabled: !!projectId && !!logId,

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    retry: (failureCount, error: any) => {
      if (error?.response?.status && error?.response?.status >= 400 && error.response.status < 500) {
        return false;
      }
      return failureCount < 2;
    },
  });
};
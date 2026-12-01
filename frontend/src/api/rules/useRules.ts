import { useQuery } from "@tanstack/react-query";
import api from "../../lib/axios";


export interface RuleType {
  _id: string;
  method: string;
  path: string;
  statusCode: number;
  delay: number;
  priority: number;
  createdAt: string;
  updatedAt: string;
  responseBody: unknown;
  customHeaders: unknown;
}

interface RulesResponse {
  success: boolean;
  count: number;
  total: number;
  data: RuleType[];
}

interface UseRulesParams {
  projectId: string | undefined;
  search?: string;
  method?: string;
  page?: number;
  limit?: number;
}

// Fetch all Rules (with search and pagination and filters)
export const useRules = ({ projectId, search, method, page = 1, limit = 10 }: UseRulesParams) => {
  return useQuery({
    queryKey: ["rules", projectId, search, method, page, limit],

    queryFn: async () => {
      if (!projectId) throw new Error("Project ID is required");

      const params: Record<string, string | number> = {
        page,
        limit
      }

      if (search) params.search = search
      if (method && method !== "ALL") params.method = method;

      const response = await api.get<RulesResponse>(`/projects/${projectId}/rules`, { params });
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
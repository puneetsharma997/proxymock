import { useQuery } from "@tanstack/react-query";
import api from "../../lib/axios";
import type { RuleType } from "./useRules";

interface RuleResponse {
  success: boolean;
  data: RuleType;
}

// Get single Rule by id for a specific project
export const useRule = (projectId: string | undefined, ruleId: string | undefined) => {
  return useQuery({
    queryKey: ["rule", projectId, ruleId],

    queryFn: async () => {
      if (!projectId || !ruleId) throw new Error("Project ID and Rule ID are required");

      const response = await api.get<RuleResponse>(`/projects/${projectId}/rules/${ruleId}`);
      return response?.data?.data;
    },

    enabled: !!projectId && !!ruleId,

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    retry: (failureCount, error: any) => {
      if (error?.response?.status && error?.response?.status >= 400 && error.response.status < 500) {
        return false;
      }
      return failureCount < 2;
    },
  });
};
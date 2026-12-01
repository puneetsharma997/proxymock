import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import toast from "react-hot-toast";
import type { RuleType } from "./useRules";

interface UpdateRulePayload {
  projectId: string;
  ruleId: string;
  method: string;
  path: string;
  statusCode: number;
  delay: number;
  responseBody: unknown;
  customHeaders: unknown;
  priority?: number;
}

interface UpdateRuleResponse {
  success: boolean;
  message: string;
  data: RuleType;
}

// Update a Rule by id for a specific project
export const useUpdateRule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, ruleId, ...payload }: UpdateRulePayload) => {
      const response = await api.put<UpdateRuleResponse>(`/projects/${projectId}/rules/${ruleId}`, payload);
      return response?.data;
    },

    onSuccess: (data, variables) => {
      toast.success(data.message || "Rule updated successfully.");

      // invalidate list and specific rule cache
      queryClient.invalidateQueries({ queryKey: ["rules", variables.projectId] });
      queryClient.invalidateQueries({ queryKey: ["rule", variables.projectId, variables.ruleId] });
    },
  });
};
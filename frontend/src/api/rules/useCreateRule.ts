import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import toast from "react-hot-toast";
import type { RuleType } from "./useRules";

interface CreateRulePayload {
  projectId: string;
  method: string;
  path: string;
  statusCode: number;
  delay: number;
  responseBody: unknown;
  customHeaders: unknown;
  priority?: number;
}

interface CreateRuleResponse {
  success: boolean;
  message: string;
  data: RuleType;
}

// Create a new Rule
export const useCreateRule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, ...payload }: CreateRulePayload) => {
      const response = await api.post<CreateRuleResponse>(`/projects/${projectId}/rules`, payload);
      return response.data;
    },

    onSuccess: (data, variables) => {
      toast.success(data.message || "Rule created successfully.");

      // invalidate the rules list to show the new rule immediately
      queryClient.invalidateQueries({ queryKey: ["rules", variables.projectId] });
    }
  });
};
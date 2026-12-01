import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import toast from "react-hot-toast";


interface DeleteRuleParams {
  projectId: string;
  ruleId: string;
}

interface DeleteRuleResponse {
  success: boolean;
  message: string;
}

// Delete a specific Rule
export const useDeleteRule = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, ruleId }: DeleteRuleParams) => {
      const response = await api.delete<DeleteRuleResponse>(`/projects/${projectId}/rules/${ruleId}`);
      return response?.data;
    },

    onSuccess: (data, variables) => {
      toast.success(data?.message || "Rule deleted successfully.");

      // invalidate the rules list for this project to trigger a refetch
      queryClient.invalidateQueries({ queryKey: ["rules", variables.projectId] });
    },
  })
}
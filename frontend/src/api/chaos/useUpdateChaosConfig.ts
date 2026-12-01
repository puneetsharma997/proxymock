import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import type { ChaosConfig } from "./useChaosConfig";
import toast from "react-hot-toast";

interface UpdateChaosPayload {
  projectId: string;
  payload: Partial<ChaosConfig>;
}

interface UpdateChaosResponse {
  success: boolean;
  message: string;
  data: ChaosConfig;
}

// Update Chaos config for a specific project
export const useUpdateChaosConfig = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, payload }: UpdateChaosPayload) => {
      const response = await api.put<UpdateChaosResponse>(`/projects/${projectId}/chaos`, payload);
      return response?.data;
    },

    onSuccess: (data, variables) => {
      toast.success(data.message || "Chaos settings updated successfully.");

      // invalidate specific project's chaos cache to reflect changes instantly
      queryClient.invalidateQueries({ queryKey: ["chaos", variables.projectId] });
    }
  });
};
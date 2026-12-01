import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import toast from "react-hot-toast";

interface DeleteProjectResponse {
  success: boolean;
  message: string;
}

// Delete a project
export const useDeleteProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (projectId: string) => {
      const response = await api.delete<DeleteProjectResponse>(`/projects/${projectId}`);
      return response?.data;
    },

    onSuccess: (data, variables) => {
      toast.success(data?.message || "Project deleted successfully.");

      // remove specific project from cache (so settings page doesn't try to refetch deleted item)
      queryClient.removeQueries({ queryKey: ["projects", variables] });

      // invalidate list and recent projects
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
};
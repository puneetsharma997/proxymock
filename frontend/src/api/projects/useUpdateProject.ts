import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import toast from "react-hot-toast";
import type { ProjectType } from "../../pages/protected/Projects/components/ProjectCard/ProjectCard";

interface UpdateProjectPayload {
  name: string;
  description?: string;
}

interface UpdateProjectResponse {
  success: boolean;
  message: string;
  data: ProjectType;
}

// Update a project name and description in project settings
export const useUpdateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, payload }: { projectId: string; payload: UpdateProjectPayload }) => {
      const response = await api.put<UpdateProjectResponse>(`/projects/${projectId}`, payload);
      return response?.data;
    },

    onSuccess: (data, variables) => {
      toast.success(data?.message || "Project updated successfully.");

      // invalidate both the list and the single project cache
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["projects", variables.projectId] });
    },
  });
};
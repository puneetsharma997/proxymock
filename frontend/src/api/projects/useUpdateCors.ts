import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import toast from "react-hot-toast";
import type { ProjectType } from "../../pages/protected/Projects/components/ProjectCard/ProjectCard";

interface UpdateCorsPayload {
  projectId: string;
  corsOrigins: string[];
}

interface UpdateCorsResponse {
  success: boolean;
  message: string;
  data: ProjectType;
}

// Update cors origin for project (in project settings)
export const useUpdateCors = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, corsOrigins }: UpdateCorsPayload) => {
      const response = await api.put<UpdateCorsResponse>(`/projects/${projectId}/cors`, { corsOrigins });
      return response?.data;
    },

    onSuccess: (data, variables) => {
      toast.success(data?.message || "CORS configuration updated successfully.");

      // invalidate specific project cache (so settings page updates instantly)
      queryClient.invalidateQueries({ queryKey: ["projects", variables.projectId] });

      // invalidate projects list cache (so dropdown/list stays fresh)
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  })
}
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../lib/axios";
import type { ProjectType } from "../../pages/protected/Projects/components/ProjectCard/ProjectCard";
import toast from "react-hot-toast";

interface CreateProjectPayload {
  name: string;
  description?: string;
}

interface CreateProjectResponse {
  success: boolean;
  message: string;
  data: ProjectType;
}

// Create new project
export const useCreateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateProjectPayload) => {
      const response = await api.post<CreateProjectResponse>("/projects", payload);
      return response.data;
    },

    onSuccess: (data) => {
      toast.success(data?.message || "Project created successfully.");

      // invalidate list and recent projects to reflect new data immediately
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
};
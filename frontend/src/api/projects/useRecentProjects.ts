import { useQuery } from "@tanstack/react-query";
import api from "../../lib/axios";
import type { ProjectType } from "../../pages/protected/Projects/components/ProjectCard/ProjectCard";


interface ProjectsResponse {
  success: boolean;
  count: number;
  total: number;
  data: ProjectType[];
}

// Fetch Recent projects
export const useRecentProjects = () => {
  return useQuery({
    queryKey: ["projects", "recent"],

    queryFn: async () => {
      const response = await api.get<ProjectsResponse>("/projects", {
        params: { limit: 5 }
      });
      return response?.data?.data;
    },

    // retry only on network/server errors
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    retry: (failureCount, error: any) => {
      if (error?.response?.status && error?.response?.status >= 400 && error.response.status < 500) {
        return false;
      }
      return failureCount < 2;
    },
  });
};
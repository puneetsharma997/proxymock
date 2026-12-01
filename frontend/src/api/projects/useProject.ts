import { useQuery } from "@tanstack/react-query";
import api from "../../lib/axios";
import type { ProjectType } from "../../pages/protected/Projects/components/ProjectCard/ProjectCard";


interface ProjectsResponse {
  success: boolean;
  data: ProjectType;
}

// Fetch single project by its custom projectId
export const useProject = (projectId: string | undefined, enabled: boolean = true) => {
  return useQuery({

    // key starts with "projects", so invalidateQueries({ queryKey: ["projects"] }) refreshes this too
    queryKey: ["projects", projectId],

    queryFn: async () => {
      const response = await api.get<ProjectsResponse>(`/projects/${projectId}`);
      return response?.data?.data;
    },

    // don't trigger if no ID is provided, or if explicitly disabled
    // if true, api call will run as soon as component mounts (by default true)
    enabled: enabled &&  !!projectId,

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
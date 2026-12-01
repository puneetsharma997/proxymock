import { useInfiniteQuery } from "@tanstack/react-query";
import api from "../../lib/axios";
import type { ProjectType } from "../../pages/protected/Projects/components/ProjectCard/ProjectCard";

interface ProjectsResponse {
  success: boolean;
  count: number;
  total: number;
  data: ProjectType[];
}

const LIMIT = 10;

// Fetch all projects (with search and pagination)
export const useProjects = (search?: string) => {
  return useInfiniteQuery({
    queryKey: ["projects", { search: search ?? "" }],   // unique key for caching

    // queryFn receives pageParam (default is 1)
    queryFn: async ({ pageParam = 1 }) => {
      const params: Record<string, string | number> = {
        page: pageParam,
        limit: LIMIT,
      };

      if (search) params.search = search;

      const response = await api.get<ProjectsResponse>("/projects", { params });
      return response?.data;
    },

    // determines the next page number or stops pagination
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage?.data || lastPage?.data?.length === 0) {
        return undefined;
      }

      // calculate total items fetched so far
      const totalFetchedItems = allPages.flatMap((page) => page?.data).length;

      // if fetched items are less than backend's total page, request next page
      if (totalFetchedItems < lastPage.total) {
        return allPages.length + 1;  // next page number
      }
      return undefined;  // no more pages available
    },

    // initial page number
    initialPageParam: 1,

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
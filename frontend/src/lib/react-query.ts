import { QueryClient } from "@tanstack/react-query";
import axios from "axios";

// Create global QueryClient instance to manage server state
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
      refetchOnMount: "always",

      // retry only on server/network errors, skip retry on 4xx client errors
      retry: (failureCount, error) => {
        if (axios.isAxiosError(error)) {
          const status = error?.response?.status;

          // don't retry on client errors (400-499)
          if (status && status >= 400 && status < 500) return false
        }

        // retry upto 2 times for server/network errors
        return failureCount < 2
      }
    },
  },
});
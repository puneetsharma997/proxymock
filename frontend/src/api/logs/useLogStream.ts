import { useEffect, useState, useCallback } from "react";
import { useAuthStore } from "../../store";

interface UseLogStreamOptions {
  projectId: string | undefined;
  isLive: boolean;
}

// Manages SSE connection for real time logs using fetch + Readable stream
export const useLogStream = ({ projectId, isLive }: UseLogStreamOptions) => {
  const token = useAuthStore((state) => state.token);
  const [pendingCount, setPendingCount] = useState(0);

  // reset count when project changes
  const [prevProjectId, setPrevProjectId] = useState(projectId);
  if (prevProjectId !== projectId) {
    setPrevProjectId(projectId);
    setPendingCount(0);
  }

  useEffect(() => {
    if (!isLive || !projectId || !token) return;

    const abortController = new AbortController();
    let isCancelled = false;

    const connectSSE = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/projects/${projectId}/logs/stream`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "text/event-stream",
            },
            signal: abortController.signal,
          }
        );

        if (!response.ok || !response.body) {
          throw new Error(`Stream connection failed with status ${response.status}`);
        }

        const reader = response?.body?.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (!isCancelled) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });

          // sse frames are separated by blank line (\n\n)
          const frames = buffer.split("\n\n");

          // last frame may be incomplete, keep it buffered for next chunk
          buffer = frames.pop() ?? "";

          for (const frame of frames) {
            // skip heartbeats (": heartbeat") and the initial "connected"
            if (!frame.startsWith("data: ")) continue;

            try {
              const payload = JSON.parse(frame.slice(6));
              // only count real log events (they carry _id from mongoose)
              if (payload && payload._id) {
                setPendingCount((prev) => prev + 1);
              }
            }
            catch {
              // malformed frame, skip silently, don't break the stream.
            }
          }
        }
      }
      catch (error) {
        if ((error as Error)?.name !== "AbortError") {
          console.error("SSE stream error:", error);
        }
      }
    };

    connectSSE();

    return () => {
      isCancelled = true;
      abortController.abort();
    }
  }, [isLive, projectId, token]);

  // called when user clicks the "N New Requests" pill
  const resetCount = useCallback(() => {
    setPendingCount(0);
  }, []);

  return { pendingCount, resetCount };
};
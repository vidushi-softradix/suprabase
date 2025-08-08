import { useQuery } from "@tanstack/react-query";
import { fetchProjectColumns } from "../api/projectColumns";

// This is equivalent to your projectColumnList async thunk
export const useProjectColumns = (payload = {}) => {
  return useQuery({
    queryKey: ["project", "columns", "list", payload], // Similar to your thunk name
    queryFn: () => fetchProjectColumns(payload),
    staleTime: 5 * 60 * 1000, // 5 minutes
    select: (response) => response.data, // Extract data from response
    enabled: !!payload, // Only run if payload exists (optional)
  });
};

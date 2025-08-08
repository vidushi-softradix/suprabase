import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "../api/posts";

// Hook to fetch all posts (similar to your async thunk pattern)
export const usePosts = (name, functionName, functionQuery = {}) => {
  return useQuery({
    queryKey: [`${name}`, functionQuery], // Include functionName and functionQuery in query key
    queryFn: () => functionName(functionQuery),
    staleTime: 5 * 60 * 1000, // 5 minutes
    select: (response) => response.data, // Extract data from response
  });
};

// Example of how you would create a mutation (for POST requests)
export const useCreatePost = () => {
  const { mutate, isLoading, error, data } = useMutation({
    mutationFn: (payload) => createPost(payload),
    onSuccess: (response) => {
      console.log("Post created:", response.data);
    },
    onError: (error) => {
      console.error("Failed to create post:", error);
    },
  });

  return {
    createPost: mutate,
    isLoading,
    error,
    data,
  };
};

import { QueryClient } from "@tanstack/react-query";

/**
 * QueryClient configuration optimized for performance
 * - Fine-tuned staleTime per query type
 * - Selective cache invalidation
 * - Prevents unnecessary refetches
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Anomalies list should be fresh but not refetch constantly
      staleTime: 1000 * 30, // 30 seconds
      gcTime: 1000 * 60 * 5, // 5 minutes (formerly cacheTime)
      retry: 1,
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
    },
  },
});


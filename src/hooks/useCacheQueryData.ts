import { QueryKey, useQueryClient } from "@tanstack/react-query";

// Custom hook to get cached data with dynamic typing
export const useCacheQueryData = <TData, TSelected = TData>(
  queryKey: QueryKey,
  select?: (data: TData) => TSelected
): TSelected | undefined => {
  const queryClient = useQueryClient();

  // Fetch cached data using queryKey
  const cachedData = queryClient.getQueryData<TData>(queryKey);

  // Apply select function if provided
  return select && cachedData
    ? select(cachedData)
    : (cachedData as unknown as TSelected);
};

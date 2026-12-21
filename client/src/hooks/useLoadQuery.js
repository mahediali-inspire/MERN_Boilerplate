// Loads a page's data with TanStack Query and returns { data, reload, firstLoading, error }.
import { useQuery } from "@tanstack/react-query";

export const useLoadQuery = ({ queryKey, load, initialData, errorMessage }) => {
  const query = useQuery({ queryKey, queryFn: load, retry: false, refetchOnWindowFocus: false });

  return {
    data: query.data ?? initialData,
    reload: query.refetch,
    firstLoading: query.isPending,
    error: query.error ? errorMessage(query.error) : null,
  };
};

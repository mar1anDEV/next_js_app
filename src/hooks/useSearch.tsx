import { useQuery } from "@tanstack/react-query"
import { searchMediaClient } from "@/services/tmdb"
import useDebounce from "./useDebounce"
function useSearch(query: string) {
  const debouncedQuery = useDebounce(query, 300)

  const { data, isLoading, isError,isFetching } = useQuery({
    queryKey: ['search', debouncedQuery],
    queryFn: () => searchMediaClient(debouncedQuery),
    enabled: debouncedQuery.length > 0,
    staleTime: 1000 * 60 * 2,
  })

  return { data, isLoading,isError }
}

export default useSearch
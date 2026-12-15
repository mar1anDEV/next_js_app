import { useQuery } from "@tanstack/react-query"
import useDebounce from "./useDebounce"

/**
 * Calls our own `/api/search` route (which holds the TMDB token). Throws if the request fails.
 */
async function fetchSearch(query: string) {
  const res = await fetch(`/api/search?query=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error(`Search failed: ${res.status}`)
  return res.json()
}

/**
 * Searches movies and shows as the user types.
 * Debounces the query by 300 ms and caches results with React Query for 2 minutes.
 * Does nothing while the query is empty.
 * @returns `{ data, isLoading, isError }`
 */
function useSearch(query: string) {
  const debouncedQuery = useDebounce(query, 300)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['search', debouncedQuery],
    queryFn: () => fetchSearch(debouncedQuery),
    enabled: debouncedQuery.length > 0,
    staleTime: 1000 * 60 * 2
  })

  return { data, isLoading, isError }
}

export default useSearch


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
 * @returns `data` and the `searchedQuery` it belongs to, `isError`, and `isSearching`, which is
 * also true during the debounce wait, so "No results" never shows before a search has run
 */
function useSearch(query: string) {
  const trimmedQuery = query.trim()
  const searchedQuery = useDebounce(trimmedQuery, 300)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['search', searchedQuery],
    queryFn: () => fetchSearch(searchedQuery),
    enabled: searchedQuery.length > 0,
    staleTime: 1000 * 60 * 2
  })

  return { data, isSearching: isLoading || trimmedQuery !== searchedQuery, isError, searchedQuery }
}

export default useSearch

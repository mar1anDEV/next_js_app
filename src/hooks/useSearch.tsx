import { useQuery } from "@tanstack/react-query"
import useDebounce from "./useDebounce"

async function fetchSearch(query: string) {
  const res = await fetch(`/api/search?query=${encodeURIComponent(query)}`)
  if (!res.ok) throw new Error(`Search failed: ${res.status}`)
  return res.json()
}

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


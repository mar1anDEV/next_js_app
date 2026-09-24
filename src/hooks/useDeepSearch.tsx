import { useQuery } from "@tanstack/react-query"
import useDebounce from "./useDebounce"


const TOKEN = process.env.NEXT_PUBLIC_TMDB_READ_TOKEN

const headers = {
        accept: 'application/json',
        Authorization: `Bearer ${TOKEN}`
    }


async function fetchSearch(query: string) {
    
    const deepSearch = await fetch(`https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(query)}`, {
        method : 'GET',
        headers
    })
    const data = await deepSearch.json()

    const dataRes = await Promise.all(
        data.results
            .filter((item: { media_type: string }) => item.media_type === "movie" || item.media_type === "tv")
            .map((item: { id: number; media_type: string }) => 
            fetch(`https://api.themoviedb.org/3/${item.media_type}/${item.id}`, {
                method: 'GET',
                headers
            })
            .then(res => res.json())
            .then(fullData => ({...fullData,media_type: item.media_type}))
        )
    )
    if(dataRes){
        return {results: dataRes}
    }
}
function useDeepSearch(query: string) {
  const debouncedQuery = useDebounce(query, 300)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['search', debouncedQuery],
    queryFn: () => fetchSearch(debouncedQuery),
    enabled: debouncedQuery.length > 0,
    staleTime: 1000 * 60 * 2
  })

  return { data, isLoading, isError }
}

export default useDeepSearch
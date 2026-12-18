"use client"
import { useMemo } from 'react'
import useSearch from '@/hooks/useSearch'
import { Check_belonging } from '@/utils/searchFilter/checkCollection'
import { set_integrity } from '@/utils/searchFilter/filterItem'
import type { Genre } from '@/types/tmdbItem'
import MediaCardSearchSkeleton from '@/components/media/MediaCardSearchSkeleton'
import MediaCardSearch from '@/components/media/MediaCardSearch'
import SearchFeedback from './SearchEmpty'

/** The fields of an `/api/search` result (full TMDB details) that the list uses. */
interface SearchResult {
  id: number
  media_type: 'movie' | 'tv'
  title?: string
  name?: string
  release_date?: string
  first_air_date?: string
  poster_path?: string
  overview?: string
  vote_average?: number
  genres?: Genre[]
}

interface SearchTableProps {
  searchQuery: string
  /** Called when a result is opened, so the modal can close */
  onSelect: () => void
}

/** Movie and tv ids can repeat, so a result is identified by both. */
const resultKey = (item: SearchResult) => `${item.media_type}-${item.id}`

/** With 2+ collection films they go first; then the list is cleaned by `set_integrity`. */
function arrangeResults(results: SearchResult[]): SearchResult[] {
  const collectionFilms: SearchResult[] = Check_belonging(results)
  if (collectionFilms.length < 2) return set_integrity(results)

  const unique = new Map([...collectionFilms, ...results].map((item) => [resultKey(item), item]))
  return set_integrity([...unique.values()])
}

/**
 * Search results list: skeletons while searching, then the results, an empty state or an error.
 */
function SearchTable({ searchQuery, onSelect }: SearchTableProps) {
  const { data, isSearching, isError, searchedQuery } = useSearch(searchQuery)

  // Calculated from `data`, not copied into state: it can never show results of another search
  const results = useMemo(() => arrangeResults(data?.results ?? []), [data])

  if (isError && !isSearching) {
    return (
      <p role="alert" className="px-4 py-10 text-center text-sm text-white/60">
        Search isn&apos;t working right now. Please try again in a moment.
      </p>
    )
  }

  if (results.length === 0) {
    return isSearching ? (
      <div role="status">
        <span className="sr-only">Searching...</span>
        {Array.from({ length: 3 }, (_, i) => <MediaCardSearchSkeleton key={i} />)}
      </div>
    ) : (
      <SearchFeedback query={searchedQuery} responseLength={0} />
    )
  }

  return (
    <>
      <SearchFeedback query={searchedQuery} responseLength={results.length} />
      <ul className="flex flex-col gap-1">
        {results.map((item, index) => (
          <li
            key={resultKey(item)}
            className="search-item-enter animate-[search-item-in_300ms_ease-out_both]"
            style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
          >
            <MediaCardSearch
              href={`/watch/${item.media_type}/${item.id}`}
              title={item.title || item.name}
              year={(item.release_date || item.first_air_date)?.slice(0, 4)}
              description={item.overview}
              imagePath={item.poster_path}
              rating={item.vote_average}
              mediaType={item.media_type}
              genres={item.genres?.map((g) => g.name)}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
    </>
  )
}

export default SearchTable

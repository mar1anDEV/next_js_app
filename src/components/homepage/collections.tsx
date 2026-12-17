import { Suspense } from 'react'
import { getMediaList } from '@/lib/tmdb'
import getCollections from '@/utils/getCollections'
import CollectionCard from './collectionCard'
import CollectionCardSkeleton from './collectionCardSkeleton'

/** The fields of a collection's film ("part") that the cards use. */
interface CollectionPart {
  release_date?: string
  poster_path?: string | null
}

/**
 * Earliest and latest release year of a collection's films.
 * Skips unreleased films (empty `release_date`). Returns `undefined` if none have a date.
 */
function yearRange(parts: { release_date?: string }[]) {
  const years = parts
    .map((part) => Number(part.release_date?.slice(0, 4)))
    .filter((year) => year > 0)
  if (years.length === 0) return undefined
  return { first: Math.min(...years), last: Math.max(...years) }
}

/**
 * The slow part: fetches popular movies, finds their collections, and renders up to 4 cards.
 */
async function CollectionsGrid() {


  const popularData = await getMediaList('movie','popular',1)

  const collections = await getCollections(popularData)


  return (
    <div className={gridClass}>
        {collections.slice(0, 4).map((collection, index)=>{
          // Films in release order (TMDB returns them unsorted); unreleased ones (no date) go last
          const parts: CollectionPart[] = [...collection.parts].sort((a: CollectionPart, b: CollectionPart) =>
            (a.release_date || '9999').localeCompare(b.release_date || '9999'))
          const years = yearRange(parts)
          return (
            <div key={collection.id} className={cardSlotClass}>
              <CollectionCard
                themeIndex={index}
                collectionId={collection.id}
                collectionTitle={collection.name}
                collectionLength={parts.length}
                fcollectionDate={years?.first}
                lcollectionDate={years?.last}
                collectionBackdropPath={collection.backdrop_path ? `https://image.tmdb.org/t/p/w780${collection.backdrop_path}` : null}
                // Only films that have a poster (TMDB can return null, which made ".../w185null" URLs)
                collectionBgImagePath={parts.filter((p) => p.poster_path).map((p) => `https://image.tmdb.org/t/p/w185${p.poster_path}`)}
              />
            </div>
          )
        })}
    </div>
  )
}

/**
 * Phones: one swipeable row (cards 80% wide, so the next one peeks in, snapping per card).
 * The row bleeds to the screen edges (-mx-4 px-4) so cards scroll from edge to edge.
 * sm: 2 columns · xl: 4 columns.
 */
const gridClass =
  'flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-1 [scrollbar-width:none] ' +
  'sm:grid sm:grid-cols-2 sm:overflow-visible sm:mx-0 sm:px-0 sm:pb-0 xl:grid-cols-4'

/** One card's slot: fixed width in the phone row, grid cell from sm up. */
const cardSlotClass = 'w-[80%] max-w-88 shrink-0 snap-start sm:w-auto sm:max-w-none'

/**
 * Four pulsing placeholder cards, shown while `CollectionsGrid` is still fetching.
 */
function CollectionsGridSkeleton() {
  return (
    <div className={gridClass}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={cardSlotClass}>
            <CollectionCardSkeleton />
          </div>
        ))}
    </div>
  )
}

/**
 * Homepage "Collections" section. The heading renders immediately; the grid streams in
 * behind `<Suspense>`, showing the skeleton until the data is ready.
 */
export default function Collections() {
  return (
    <section aria-labelledby='collections-heading' className='collections-sections w-full grid'>
        {/* Outside Suspense: renders immediately */}
        <div className='flex flex-row justify-between items-center py-6'>
            <h2 id='collections-heading' className='text-white text-2xl font-bold'>Collections</h2>
            <div className='text-[16px] font-semibold text-amber-400'>All collections</div>
        </div>
        {/* Inside Suspense: skeleton first, real cards once the data is ready */}
        <Suspense fallback={<CollectionsGridSkeleton />}>
          <CollectionsGrid />
        </Suspense>
    </section>
  )
}

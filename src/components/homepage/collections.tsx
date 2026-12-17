import { Suspense } from 'react'
import { getMediaList } from '@/lib/tmdb'
import getCollections from '@/utils/getCollections'
import CollectionCard from './collectionCard'
import CollectionCardSkeleton from './collectionCardSkeleton'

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
    <div className='grid grid-cols-4 gap-3.5'>
        {collections.slice(0, 4).map((collection, index)=>(
          <CollectionCard themeIndex={index} collectionBackdropPath={collection.backdrop_path ? `https://image.tmdb.org/t/p/w780${collection.backdrop_path}` : null} collectionBgImagePath={collection.parts.map((eachPart:any)=>`https://image.tmdb.org/t/p/w185${eachPart.poster_path}`)} fcollectionDate={yearRange(collection.parts)?.first} lcollectionDate={yearRange(collection.parts)?.last} collectionTitle={collection.name} collectionLength={collection.parts.length} collectionId={collection.id} key={collection.id}></CollectionCard>
        ))}
    </div>
  )
}

/**
 * Four pulsing placeholder cards, shown while `CollectionsGrid` is still fetching.
 */
function CollectionsGridSkeleton() {
  return (
    <div className='grid grid-cols-4 gap-3.5'>
        {[0, 1, 2, 3].map((i) => <CollectionCardSkeleton key={i} />)}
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

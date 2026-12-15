import { Suspense } from 'react'
import { getMediaList } from '@/lib/tmdb'
import getCollections from '@/utils/getCollections'
import CollectionCard from './collectionCard'
import CollectionCardSkeleton from './collectionCardSkeleton'

// The slow part: fetches from TMDB, then renders the real cards.
async function CollectionsGrid() {

  // TEMP: fake 3s delay so the loading skeleton is visible. Remove when done testing.
  await new Promise((resolve) => setTimeout(resolve, 3000))

  const popularData = await getMediaList('movie','popular',1)

  const collections = await getCollections(popularData)

  console.log(collections)

  return (
    <div className='grid grid-cols-4 gap-3.5'>
        {collections.slice(0, 4).map((collection, index)=>(
          <CollectionCard themeIndex={index} collectionTitle={collection.name} collectionLength={collection.parts.length} collectionId={collection.id} key={collection.id}></CollectionCard>
        ))}
    </div>
  )
}

// Shown instantly while CollectionsGrid is still fetching.
function CollectionsGridSkeleton() {
  return (
    <div className='grid grid-cols-4 gap-3.5'>
        {[0, 1, 2, 3].map((i) => <CollectionCardSkeleton key={i} />)}
    </div>
  )
}

export default function Collections() {
  return (
    <section className='collections-sections w-full grid'>
        {/* Outside Suspense: renders immediately */}
        <div className='flex flex-row justify-between items-center py-6'>
            <h1 className='text-white text-2xl font-bold'>Collections</h1>
            <div className='text-[16px] font-semibold text-amber-400'>All collections</div>
        </div>
        {/* Inside Suspense: skeleton first, real cards once the data is ready */}
        <Suspense fallback={<CollectionsGridSkeleton />}>
          <CollectionsGrid />
        </Suspense>
    </section>
  )
}

import React from 'react'
import CollectionCard from './collectionCard'

export default function collections() {
  return (
    <section className='collections-sections w-full grid'>
        <div className='flex flex-row justify-between items-center py-6'>
            <h1 className='text-white text-2xl font-bold'>Collections</h1>
            <div className='text-[16px] font-semibold text-amber-400'>All collections</div>
        </div>
        <div className='grid grid-cols-4 space-x-3.5'>
            <CollectionCard />
            <CollectionCard />
            <CollectionCard />
            <CollectionCard />
        </div>
    </section>
  )
}

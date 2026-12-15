import Link from 'next/link'
import React from 'react'

interface CollectionCardTypes {
    collectionId: number,
    collectionLength: number,
    collectionTitle: string,
    fcollectionDate : number,
    lcollectionDate : number,
    collectionBgImagePath: string,
    cardDescription: string
}




function collectionCard({collectionId,collectionLength,collectionTitle,fcollectionDate,lcollectionDate,collectionBgImagePath}: CollectionCardTypes) {
  return (
    <Link href={`/collections/${collectionId}`} className='collection-card block h-54 rounded-2xl relative overflow-hidden group border border-white/10'>
        <div className='bg-layer absolute inset-0 bg-[#141414]'></div>
        <div className='glow-layer absolute inset-0 bg-linear-135 from-[#4a3416] to-[#141414] to-75%'></div>
        <div className='content-layer relative h-full p-4'>
            <div className='flex flex-col h-full'>
                <div className='flex flex-row h-full'>
                    <div className='flex-1'>
                        <h3 className='text-[11px] font-bold uppercase tracking-[2px] text-amber-400'>COLLECTION</h3>
                    </div>
                    <div className='flex flex-2 items-start justify-center -space-x-21 pt-1'>
                    <div className='shrink-0 w-[110px] aspect-2/3 rounded-lg border border-white/15 bg-[#6a4a1e] -rotate-8 origin-bottom transition-transform group-hover:-rotate-12' />
                    <div className='shrink-0 w-[110px] aspect-2/3 rounded-lg border border-white/15 bg-[#3a2810] rotate-2 origin-bottom transition-transform group-hover:-rotate-5 shadow-[-6px_6px_16px_rgba(0,0,0,0.45)]' />
                    <div className='shrink-0 w-[110px] aspect-2/3 rounded-lg border border-white/15 bg-[#3a2810] rotate-12 origin-bottom transition-transform group-hover:rotate-16 shadow-[-6px_6px_16px_rgba(0,0,0,0.45)]' />
                    
                    </div>
                </div>
                <div className='card-footer flex flex-col'>
                    <h3 className='text-xl font-bold text-white line-clamp-2'>{collectionTitle}</h3>
                    <p className='flex items-center gap-2 text-sm text-white/60'>
                        {collectionLength}films<span className='size-1 rounded-full bg-white/45'></span> {fcollectionDate}-{lcollectionDate}
                    </p>
                </div>
            </div>
        </div>
    </Link>
  )
}

export default collectionCard
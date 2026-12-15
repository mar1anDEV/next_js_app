// Placeholder shown while collections are loading.
// Same padding and sizes as CollectionCard so nothing jumps when the real cards arrive.
export default function CollectionCardSkeleton() {
    return (
        <div aria-hidden className='h-full rounded-2xl border border-white/10 bg-[#141414] p-4 animate-pulse motion-reduce:animate-none'>
            <div className='flex flex-col h-full'>
                <div className='flex flex-row flex-1 min-h-0'>
                    <div className='flex-1'>
                        {/* "COLLECTION" label */}
                        <div className='h-3 w-20 rounded bg-white/10' />
                    </div>
                    {/* Poster stack */}
                    <div className='flex flex-2 items-start justify-center -space-x-16 pt-1'>
                        <div className='relative shrink-0 w-20 aspect-2/3 rounded-lg bg-[#1c1c1c] -rotate-8 origin-bottom' />
                        <div className='relative shrink-0 w-20 aspect-2/3 rounded-lg bg-[#242424] rotate-0 origin-bottom' />
                        <div className='relative shrink-0 w-20 aspect-2/3 rounded-lg bg-[#1c1c1c] rotate-8 origin-bottom' />
                    </div>
                </div>
                {/* Title + "x films • years" (same heights as text-xl and text-sm lines) */}
                <div className='flex flex-col shrink-0 pt-2'>
                    <div className='h-7 flex items-center'>
                        <div className='h-5 w-1/2 rounded bg-white/10' />
                    </div>
                    <div className='h-5 flex items-center'>
                        <div className='h-3 w-1/4 rounded bg-white/10' />
                    </div>
                </div>
            </div>
        </div>
    )
}

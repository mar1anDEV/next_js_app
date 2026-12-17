/**
 * Pulsing placeholder for one collection card, shown while collections are loading.
 * Uses the same sizes as `CollectionCard` so nothing jumps when the real cards arrive.
 */
export default function CollectionCardSkeleton() {
    return (
        <div aria-hidden className='@container relative h-full min-h-54 2xl:min-h-60 rounded-2xl border border-white/10 bg-[#141414] p-4 animate-pulse motion-reduce:animate-none'>
            <div className='flex flex-col h-full'>
                <div className='flex flex-row flex-1 min-h-0'>
                    <div className='flex-1'>
                        {/* "COLLECTION" label */}
                        <div className='h-3 w-20 rounded bg-white/10' />
                    </div>
                    {/* Poster stack: pinned right and centered vertically, like CollectionCard */}
                    <div className='absolute top-0 bottom-12 right-[8cqw] flex items-center justify-end [--pw:clamp(4.25rem,27cqw,6rem)] -space-x-[calc(var(--pw)*0.75)]'>
                        <div className='relative shrink-0 w-(--pw) aspect-2/3 rounded-lg bg-[#1c1c1c] -rotate-8 origin-bottom' />
                        <div className='relative shrink-0 w-(--pw) aspect-2/3 rounded-lg bg-[#242424] rotate-0 origin-bottom' />
                        <div className='relative shrink-0 w-(--pw) aspect-2/3 rounded-lg bg-[#1c1c1c] rotate-8 origin-bottom' />
                    </div>
                </div>
                {/* Title + "x films • years" (same heights as text-xl and text-sm lines) */}
                <div className='relative z-10 flex flex-col shrink-0 pt-2 max-w-[55%]'>
                    <div className='h-7 flex items-center'>
                        <div className='h-5 w-3/4 rounded bg-white/10' />
                    </div>
                    <div className='h-5 flex items-center'>
                        <div className='h-3 w-2/5 rounded bg-white/10' />
                    </div>
                </div>
            </div>
        </div>
    )
}

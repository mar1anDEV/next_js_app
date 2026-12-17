import CardSkeleton from './CardSkeleton'

interface CarouselSkeletonProps {
    header: string
    hasButtonGroup?: boolean
}

/**
 * Placeholder for a whole carousel: the real title, grey toggle/arrows, and a row of `CardSkeleton`s.
 * Swiper isn't running yet (it's client-side JS), so the row is a CSS grid whose column count
 * matches the Swiper breakpoints in CarouselClient (2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 11 → 12).
 * Extra cards wrap into zero-height rows and are clipped by overflow-hidden.
 */
export default function CarouselSkeleton({ header, hasButtonGroup = false }: CarouselSkeletonProps) {
    return (
        <div className='py-4 flex flex-col'>
            <div className='header w-full flex flex-row items-center justify-between gap-3'>
                <div className='header-content flex flex-row items-center min-w-0'>
                    {/* The title is known already, so show it for real */}
                    <h2 className='text-white text-2xl font-bold'>{header}</h2>
                    {hasButtonGroup ? (
                        <div className='ml-4 h-9 w-31 rounded-[10px] bg-[#1b1b1b] border border-white/6 animate-pulse motion-reduce:animate-none' />
                    ) : null}
                </div>
                {/* Arrows only from md, like the real carousel */}
                <div className='hidden md:flex gap-2'>
                    <div className='size-11 rounded-xl bg-[#1b1b1b] border border-white/20 opacity-40' />
                    <div className='size-11 rounded-xl bg-[#1b1b1b] border border-white/20 opacity-40' />
                </div>
            </div>
            <div className='mt-6 grid grid-cols-2 min-[480px]:grid-cols-3 sm:grid-cols-4 min-[820px]:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 min-[1800px]:grid-cols-9 min-[2048px]:grid-cols-10 min-[2300px]:grid-cols-11 min-[2560px]:grid-cols-12 gap-x-2.5 grid-rows-1 auto-rows-[0] overflow-hidden pb-8'>
                {Array.from({ length: 12 }, (_, i) => <CardSkeleton key={i} />)}
            </div>
        </div>
    )
}

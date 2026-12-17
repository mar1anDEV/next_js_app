import Image from 'next/image'
import Link from 'next/link'

export interface SpotlightBannerProps {
    id: number
    mediaType: 'movie' | 'tv'
    title: string
    overview: string
    /** Full TMDB image URL, or null when the title has no backdrop */
    backdrop: string | null
    year: string
    rating: number
}

/**
 * Homepage spotlight: one featured title with its backdrop, info and a link to watch it.
 * Bare structure only, ready to be designed. Plain server component (no state), so it can
 * stay server-rendered; add 'use client' only if you add interactivity.
 */
export default function SpotlightBanner({ id, mediaType, title, overview, backdrop, year, rating }: SpotlightBannerProps) {
    return (
        <section aria-labelledby='spotlight-heading' className='relative h-120 rounded-3xl overflow-hidden border border-white/7 flex flex-col justify-center px-16 py-14'>
            {/* 1. backdrop (only when TMDB has one; the glows below still give the banner colour without it) */}
            {backdrop && <Image src={backdrop} alt='' fill sizes='100vw' className='object-cover' />}

            {/* warm glow */}
            <div className='absolute inset-0 mix-blend-screen bg-[radial-gradient(ellipse_45%_80%_at_78%_50%,rgba(251,146,60,0.6)_0%,rgba(194,95,30,0.3)_35%,transparent_70%)]' />

            {/* 2. blue glow (optional, skip with a real image) */}
            <div className='absolute inset-0 bg-[radial-gradient(ellipse_30%_60%_at_95%_10%,rgba(40,90,120,0.45)_0%,rgba(40,90,120,0)_70%)]' />

            {/* 3. dark gradient for text */}
            <div className='absolute inset-0 bg-linear-90 from-[#0b0b0b]/95 via-[#0b0b0b]/65 via-42% to-[#0b0b0b]/0 to-75%' />

            {/* 4. content */}
            <div className='relative max-w-140 flex flex-col'>
                <p className='text-amber-400 text-sm font-bold uppercase tracking-[2.5px]'>Spotlight</p>

                <h2 id='spotlight-heading' className='mt-3 text-white text-4xl md:text-5xl font-black uppercase tracking-tight'>
                    {title}
                </h2>

                <p className='mt-3 flex items-center gap-2 text-sm text-white/60'>
                    {year && <time dateTime={year}>{year}</time>}
                    {year && rating > 0 && <span aria-hidden className='size-1 rounded-full bg-white/60' />}
                    {rating > 0 && <span><span aria-hidden className='text-amber-400'>★</span> {rating.toFixed(1)}</span>}
                </p>

                {overview && <p className='mt-4 text-white/75 leading-relaxed line-clamp-3'>{overview}</p>}

                <Link
                    href={`/watch/${mediaType}/${id}`}
                    className='mt-7 w-fit h-12 px-7 flex items-center rounded-xl bg-[#FFA500] font-bold text-black transition hover:bg-yellow-300'
                >
                    Watch now
                </Link>
            </div>
        </section>
    )
}

'use client'
import useMobile from '@/hooks/useMobile'
import HlsPlayer from '@/components/video/VideoPlayer'
import VolumeButton from '@/components/ui/VolumeButton'
import { useState } from 'react'
import type { Genre } from '@/types/tmdbItem'
import { useRouter } from 'next/navigation'
import { Play, Plus, Star } from 'lucide-react'
import Image from 'next/image'
import Pill from '@/components/ui/Pill'

interface HeroDesktopProps {
  contentID: number
  contentType: string
  contentTitle: string
  contentUnderTitle: string
  contentReleaseDate: string
  contentRaterProvider: string
  contentDuration: string
  contentDescription: string
  contentStaring: string
  contentGenre: Genre[]
  contentWriters: string
  contentDirector: string
  contentRating: number
  contentAge: string | number
  contentVideoSrc: string
  contentPosterPath: string
  contentBG: string
}

/**
 * Homepage hero banner: background video (or image on mobile), title, meta info, genres,
 * description, credits and the Play / Trailer / Watchlist / mute buttons.
 */
export default function HeroDesktop({
  contentID,
  contentType,
  contentTitle,
  contentReleaseDate,
  contentAge,
  contentRaterProvider,
  contentDuration,
  contentDescription,
  contentStaring,
  contentGenre,
  contentWriters,
  contentDirector,
  contentRating,
  contentVideoSrc,
  contentPosterPath,
  contentBG,
}: HeroDesktopProps) {
  const [isMuted, setIsMuted] = useState(true)
  const router = useRouter()
  const isMobile = useMobile({ pixels: 768 })

  return (
    <section className="relative" aria-label={`${contentTitle} Hero Banner`}>

       <div className='relative'>
        {/* Background media: hero starts at y:0, navbar floats fixed on top of it. Height follows the content column below, so it never clips. */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className='absolute inset-0 bg-[radial-gradient(ellipse_52%_75%_at_72%_40%,#6b3a22_0%,#3b2216_32%,#160e0a_62%,transparent_88%)]'></div>
          {isMobile ? (
            <Image src={contentBG} alt="" fill priority className="object-cover object-center" />
          ) : (
            <HlsPlayer muted={isMuted} autoPlay loop startTime={15} src={contentVideoSrc} backgroundImage={contentBG} />
          )}
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black md:via-black/60 to-black/10" />
        {/* Bottom fades into the page background (#0b0b0b) so there's no hard edge above the next section */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-transparent to-black/30" />

        {/* Content column: min-h sets a floor per breakpoint, but grows past it instead of clipping when wrapped text/pills push it taller */}
        <div className="relative z-20 flex items-center min-h-[560px] sm:min-h-[620px] md:min-h-[720px] xl:min-h-[820px] pt-(--nav-h)">
                  <div className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto">
                    <div className="w-full max-w-2xl py-6">

                    <div className="w-fit mb-4 rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                        <span className="text-[11px] font-bold uppercase tracking-[2px] text-amber-400">
                          Now Streaming
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h1 className="max-w-xl text-4xl font-black uppercase tracking-tight text-white sm:text-5xl md:text-7xl">
                      {contentTitle}
                    </h1>

                    {/* Meta */}
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <Pill>{contentReleaseDate}</Pill>
                      {/* Only plain ages get a "+" (16 → 16+); real ratings like TV-MA or PG-13 stay as they are */}
                      <Pill>{/^\d+$/.test(String(contentAge)) ? `${contentAge}+` : contentAge}</Pill>
                      <Pill>{contentDuration}</Pill>
                    </div>

                    {/* Rating */}
                    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                      <Star className="fill-yellow-400 text-yellow-400" size={18} />
                      <span className="text-white">{(contentRating / 2).toFixed(1)}</span>
                      <span className="rounded bg-gradient-to-r from-[#6daaba] to-[#01b4e4] px-2 py-1 text-xs font-black text-white">
                        {contentRaterProvider}
                      </span>
                    </div>

                    {/* Genres */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {contentGenre?.map((g) => (
                        <Pill key={g.id}>{g.name}</Pill>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="mt-5 max-w-lg leading-7 text-white/75 line-clamp-3">
                      {contentDescription}
                    </p>

                    {/* Crew */}
                    <div className="mt-4 flex flex-col gap-1.5 gap-y-2 text-sm md:flex">
                      <p>
                        <span className="font-bold text-amber-400">{contentType === 'tv' ? 'Created by: ' : 'Director: '}</span>
                        <span className="text-white/55">{contentDirector}</span>
                      </p>
                      <p>
                        <span className="font-bold text-amber-400">Cast: </span>
                        <span className="text-white/55">{contentStaring}</span>
                      </p>
                      <p>
                        <span className="font-bold text-amber-400">Writer: </span>
                        <span className="text-white/55">{contentWriters}</span>
                      </p>
                    </div>

                    {/* Buttons */}
                    <div className="mt-7 flex flex-col gap-y-4 items-center gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => router.push(`/watch/${contentType}/${contentID}`)}
                        className="flex whitespace-nowrap h-12 w-full md:w-fit items-center justify-center gap-2 rounded-xl bg-[#FFA500] px-7 font-bold text-black transition hover:bg-yellow-300 cursor-pointer"
                      >
                        <Play size={18} className="fill-black" />
                        Play Now
                      </button>

                      <button
                        type="button"
                        className="flex whitespace-nowrap h-12 w-full md:w-fit items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-7 font-semibold text-white transition hover:bg-white hover:text-black cursor-pointer"
                      >
                        <Play size={18} />
                        Watch Trailer
                      </button>

                      <button
                        type="button"
                        className="flex whitespace-nowrap h-12 w-full md:w-fit items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 font-semibold text-white transition hover:bg-white/10 cursor-pointer"
                      >
                        <Plus size={18}/>
                        Add to Watchlist
                      </button>

                      <div className="hidden md:block">
                        <VolumeButton
                          onVolumeState={isMuted}
                          onClick={() => setIsMuted(!isMuted)}
                        />
                      </div>
                    </div>
                  </div>
                  </div>
              </div>
       </div>

    </section>
  )
}
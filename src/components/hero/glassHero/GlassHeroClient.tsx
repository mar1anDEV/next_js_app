'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Play, Plus, Star, Volume2, VolumeX } from 'lucide-react'
import HeroVideo from './HeroVideo'
import useMediaQuery from '@/hooks/useMediaQuery'

/** Display-ready data for one hero slide (built on the server, so the client never gets the full TMDB payload). */
export interface HeroSlide {
  id: number
  type: 'movie' | 'tv'
  title: string
  overview: string
  year: string
  rating: number
  certification?: string
  /** "8 seasons" or "2h 43m" */
  length: string
  genres: string[]
  backdrop: string
  /** Small landscape backdrop for the switcher. */
  thumb: string
  poster?: string
  logo?: { src: string; ratio: number }
  video?: { src: string; start: number }
}

/** How long one slide stays before the hero moves on. */
const SLIDE_MS = 15000

/** The same glass surface the navbar uses: dark tint, blur, colour boost, thin light edge. */
const glass =
  'bg-black/25 backdrop-blur-xl backdrop-saturate-150 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'

/**
 * Homepage hero: sharp backdrop + trailer video, a glass info panel (bottom-left)
 * and a glass "poster deck" (bottom-right) that is both the slide switcher and the timer.
 */
export default function GlassHeroClient({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0)
  const [muted, setMuted] = useState(true)
  const [hovered, setHovered] = useState(false) // ← pointer over the panel or the deck
  const [playingId, setPlayingId] = useState<number | null>(null) // ← which slide's video has a frame on screen

  // Video only on desktop and only when the user hasn't asked for reduced motion
  const canPlayVideo = useMediaQuery('(min-width: 768px) and (prefers-reduced-motion: no-preference)')

  const slide = slides[active]
  const paused = hovered || !muted // ← reading/hovering or listening with sound = don't move on
  const next = () => setActive((i) => (i + 1) % slides.length)
  const videoVisible = canPlayVideo && !!slide.video && playingId === slide.id

  const pauseHandlers = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  }

  // Timer bar: fills over SLIDE_MS; when the animation ends we go to the next slide.
  // key={active} restarts it on every slide change, and pausing just freezes the animation.
  const progressBar = (
    <span
      key={active}
      aria-hidden
      onAnimationEnd={next}
      style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}
      className='absolute inset-0 origin-left bg-amber-400 animate-hero-progress motion-reduce:animate-none'
    />
  )

  return (
    <section aria-roledescription='carousel' aria-label='Featured titles' className='relative isolate h-[80vh] min-h-140 overflow-hidden'>

      {/* 1. Backdrops: all stacked, only the active one visible; slow zoom-out while it's on screen */}
      {slides.map((s, i) => (
        <Image
          key={s.id}
          src={s.backdrop}
          alt=''
          fill
          sizes='100vw'
          preload={i === 0}
          fetchPriority={i === 0 ? 'high' : 'auto'}
          className={`-z-30 object-cover object-top transition-[opacity,scale] duration-[1200ms,15000ms] ease-out motion-reduce:scale-100 ${
            i === active ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
          }`}
        />
      ))}

      {/* 2. Trailer: mounted only for the active slide, fades in once the first frame plays */}
      {canPlayVideo && slide.video && (
        <HeroVideo
          key={slide.id}
          src={slide.video.src}
          startTime={slide.video.start}
          muted={muted}
          onPlaying={() => setPlayingId(slide.id)}
          onEnded={next}
          className={`-z-20 transition-opacity duration-1000 ${videoVisible ? 'opacity-100' : 'opacity-0'}`}
        />
      )}

      {/* 3. Scrims: only where text sits (left), under the navbar (top) and into the page (bottom). The middle stays sharp */}
      <div aria-hidden className='absolute inset-0 -z-10 bg-linear-to-r from-[#0b0b0b]/80 via-[#0b0b0b]/25 via-40% to-transparent to-65%' />
      <div aria-hidden className='absolute inset-x-0 top-0 h-40 -z-10 bg-linear-to-b from-black/50 to-transparent' />
      <div aria-hidden className='absolute inset-x-0 bottom-0 h-1/2 -z-10 bg-linear-to-t from-[#0b0b0b] via-[#0b0b0b]/40 to-transparent' />

      {/* 4. Content: same width as the rest of the page, pinned to the bottom */}
      <div className='h-full w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto pt-(--nav-h) pb-6 md:pb-10 flex flex-col justify-end gap-5 xl:flex-row xl:items-end xl:justify-between'>

        {/* ── Glass info panel: poster floats out of its top edge, info + actions beside it ── */}
        <div {...pauseHandlers} className={`w-full max-w-2xl rounded-3xl p-5 md:p-7 ${glass}`}>
          {/* key = re-run the fade-up on every slide change */}
          <div key={slide.id} className='flex gap-6 animate-fade-up motion-reduce:animate-none'>

            {/* Poster (sm+). The column stretches to the info column's height (flex default),
                the card inside is absolute (inset-0): top = the eyebrow line, bottom = the Play row, always inside the panel.
                "Floating" comes from the shadow + ring, not from leaving the glass */}
            {slide.poster && (
              <div className='relative hidden sm:block w-40 xl:w-52 shrink-0'>
                <div className='absolute inset-0 overflow-hidden rounded-2xl ring-1 ring-white/20 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)]'>
                  <Image src={slide.poster} alt={`${slide.title} poster`} fill sizes='208px' className='object-cover' />
                  {/* Glare: light on the top-left corner, ties the poster into the glass look */}
                  <div aria-hidden className='absolute inset-0 bg-linear-to-br from-white/25 via-white/0 via-35% to-transparent' />
                </div>
              </div>
            )}

            <div className='min-w-0 flex-1'>

            {/* Eyebrow + slide counter */}
            <div className='flex items-center justify-between gap-4'>
              <p className='text-sm font-bold uppercase tracking-[2.5px] text-amber-400'>
                {slide.type === 'tv' ? 'Series' : 'Movie'}
                {slide.genres[0] && ` · ${slide.genres[0]}`} {/* ← one genre: at 14px two would wrap */}
              </p>
              <p className='shrink-0 whitespace-nowrap text-[11px] font-semibold tabular-nums tracking-[2px] text-white/40' aria-hidden>
                {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </p>
            </div>

            {/* Title: the official logo when TMDB has one (alt keeps the text for SEO + screen readers) */}
            <h1 className='mt-4'>
              {slide.logo ? (
                <Image
                  src={slide.logo.src}
                  alt={slide.title}
                  width={Math.round(200 * slide.logo.ratio)}
                  height={200}
                  sizes='420px'
                  className='h-auto w-auto max-h-16 md:max-h-20 max-w-full drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]'
                />
              ) : (
                <span className='block text-4xl md:text-6xl font-black uppercase tracking-tight text-white'>{slide.title}</span>
              )}
            </h1>

            {/* Meta: one quiet line */}
            <div className='mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-white/75'>
              <span className='flex items-center gap-1 font-semibold text-white'>
                <Star className='size-4 fill-amber-400 text-amber-400' aria-hidden />
                {slide.rating.toFixed(1)}
              </span>
              <span aria-hidden>·</span>
              <time dateTime={slide.year}>{slide.year}</time>
              {slide.certification && (
                <>
                  <span aria-hidden>·</span>
                  <span className='rounded-md border border-white/25 px-1.5 text-xs font-semibold text-white/90'>{slide.certification}</span>
                </>
              )}
              <span aria-hidden>·</span>
              <span>{slide.length}</span>
            </div>

            <p className='mt-4 text-sm md:text-base leading-relaxed text-white/75 line-clamp-2 md:line-clamp-3'>{slide.overview}</p>

            {/* Actions: one row; mute pushed to the far right */}
            <div className='mt-6 flex items-center gap-3'>
              <Link
                href={`/watch/${slide.type}/${slide.id}`}
                className='inline-flex h-12 items-center gap-2 rounded-xl bg-[#FFA500] px-7 font-bold text-black transition-colors hover:bg-amber-300 whitespace-nowrap'
              >
                <Play className='size-4 fill-black' aria-hidden />
                Play now
              </Link>
              <button
                type='button'
                aria-label={`Add ${slide.title} to watchlist`}
                className='grid size-12 shrink-0 place-items-center rounded-xl bg-white/10 border border-white/15 text-white transition-colors hover:bg-white/20 cursor-pointer'
              >
                <Plus className='size-5' aria-hidden />
              </button>
              {videoVisible && (
                <button
                  type='button'
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Unmute trailer' : 'Mute trailer'}
                  aria-pressed={!muted}
                  className='ml-auto grid size-12 shrink-0 place-items-center rounded-full bg-white/10 border border-white/15 text-white transition-colors hover:bg-white/20 cursor-pointer'
                >
                  {muted ? <VolumeX className='size-5' aria-hidden /> : <Volume2 className='size-5' aria-hidden />}
                </button>
              )}
            </div>
            </div>
          </div>
        </div>

        {/* ── Glass thumbnail strip (md+): switcher + timer ── */}
        <div {...pauseHandlers} className={`hidden md:flex gap-3 self-end rounded-3xl p-3 ${glass}`}>
          {slides.map((s, i) => {
            const isActive = i === active
            return (
              <button
                key={s.id}
                type='button'
                onClick={() => setActive(i)}
                aria-label={`Show ${s.title}`}
                aria-current={isActive}
                className='group flex w-32 xl:w-28 2xl:w-40 flex-col gap-2 text-left cursor-pointer' // ← xl is the tightest width with panel + strip side by side
              >
                <span
                  className={`relative block aspect-video overflow-hidden rounded-xl ring-2 transition ${
                    // inactive: desaturated, not darkened. Dimming made dark backdrops (Game of Thrones) read as empty boxes
                    isActive ? 'ring-amber-400' : 'ring-white/10 grayscale-70 opacity-85 group-hover:grayscale-0 group-hover:opacity-100'
                  }`}
                >
                  <Image src={s.thumb} alt='' fill sizes='160px' className='object-cover' />
                </span>
                <span className={`truncate text-sm font-semibold transition-colors ${isActive ? 'text-amber-400' : 'text-white/60 group-hover:text-white'}`}>
                  {s.title}
                </span>
                {/* Timer track; only the active one fills */}
                <span className='relative block h-0.75 overflow-hidden rounded-[1px] bg-white/15'>
                  {isActive && progressBar}
                </span>
              </button>
            )
          })}
        </div>

        {/* Mobile: thin bars, same style as the carousel pagination. Only one of the two timers is ever visible, so only one fires */}
        <div className='flex md:hidden gap-1.5'>
          {slides.map((s, i) => (
            <button
              key={s.id}
              type='button'
              onClick={() => setActive(i)}
              aria-label={`Show ${s.title}`}
              aria-current={i === active}
              className='py-3 cursor-pointer' // ← bigger tap area than the 3px bar itself
            >
              <span className={`relative block h-0.75 overflow-hidden rounded-[1px] bg-white/25 transition-all ${i === active ? 'w-8' : 'w-4'}`}>
                {i === active && progressBar}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

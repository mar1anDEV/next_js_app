import Image from 'next/image'
import { getMediaDetails } from '@/lib/tmdb'
import { tmdbImage } from '@/constants/site'

interface TestHeroBannerProps {
  type?: 'movie' | 'tv'
  id?: number
}

/**
 * Test hero banner for the new homepage design. Fetches one title from TMDB
 * (default: Game of Thrones, tv/1399) and renders an empty 80vh section to design on.
 */
export default async function TestHeroBanner({ type = 'tv', id = 1399 }: TestHeroBannerProps) {
  const data = await getMediaDetails(type, id) // ← full TMDB details (title, backdrop_path, images.logos, videos...)
  if (typeof data !== 'object' || !data) return null // ← tmdbFetch returns a status number on failure

  const backdrop = tmdbImage(data.backdrop_path, 'original') // ← full-size backdrop, undefined if TMDB has none

  return (
    <section aria-label='Hero banner' className='relative isolate h-[80vh] overflow-hidden'>
      {/* Background: fills the section; alt='' because it's decorative */}
      {backdrop && (
        <Image src={backdrop} alt='' fill preload fetchPriority='high' sizes='100vw' className='object-cover object-center -z-10' />
      )}

      {/* Glass area: no top padding, so the panel starts at the very top and slides under the fixed navbar */}
      <div className='h-full px-4 pb-4'>
        {/* Glass panel: only the bottom corners are rounded, the top is hidden under the navbar.
            pt-(--nav-h) keeps future content out from under the navbar */}
        <div className='h-full pt-(--nav-h) rounded-b-3xl bg-white/5 backdrop-blur-md border border-t-0 border-white/10'>
          {/* design here */}
        </div>
      </div>
    </section>
  )
}

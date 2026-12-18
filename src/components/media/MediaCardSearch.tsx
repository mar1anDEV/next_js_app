import Image from 'next/image'
import Link from 'next/link'
import { Star, ThumbsUp } from 'lucide-react'
import { formatRating } from '@/utils/formatRating'

const TOP_RATED_THRESHOLD = 7

interface MediaCardSearchProps {
  href: string
  title?: string
  year?: string
  description?: string
  imagePath?: string
  rating?: number
  mediaType: 'movie' | 'tv'
  /** Genre names; the first 3 are shown */
  genres?: string[]
  onSelect: () => void
}

/**
 * One search result: poster, title, rating (with a "top rated" badge from 7/10), year, genres
 * and, from sm up, the description. A real link, so keyboard and open-in-new-tab work natively.
 */
function MediaCardSearch({ href, title, year, description, imagePath, rating, mediaType, genres, onSelect }: MediaCardSearchProps) {
  const isTv = mediaType === 'tv'
  const isTopRated = typeof rating === 'number' && rating >= TOP_RATED_THRESHOLD

  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onSelect}
      className={`group flex gap-3 rounded-xl p-2 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400/60 sm:gap-4 ${isTv ? 'hover:bg-blue-400/8' : 'hover:bg-amber-400/8'}`}
    >
      {/* alt='': the title is right next to it, so a screen reader would say it twice */}
      <div className="relative aspect-2/3 w-20 shrink-0 self-start overflow-hidden rounded-lg bg-white/5 sm:w-28">
        {imagePath && (
          <Image src={`https://image.tmdb.org/t/p/w342${imagePath}`} alt="" fill sizes="(min-width: 640px) 112px, 80px" className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 py-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 min-w-0 font-semibold leading-snug text-white sm:text-lg">{title}</h3>
          <span className={`shrink-0 rounded-md border px-2 py-0.5 text-xs sm:text-sm ${isTv ? 'border-blue-300/30 bg-blue-400/5 text-blue-400' : 'border-amber-400/30 bg-amber-400/5 text-amber-400'}`}>
            {isTv ? 'Series' : 'Movie'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm">
          {rating ? (
            <span className="flex items-center gap-1 text-amber-400"><Star className="size-3 fill-amber-400" aria-hidden /> {formatRating(rating)}</span>
          ) : null}
          {year && <span className="text-white/60">{year}</span>}
          {isTopRated && (
            <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-1 text-emerald-300">
              <ThumbsUp className="size-3 fill-emerald-400/30" aria-hidden />
              <span className="sr-only">Top rated</span>
            </span>
          )}
        </div>

        {genres && genres.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {genres.slice(0, 3).map((genre) => (
              <li key={genre} className="rounded border border-white/10 px-1.5 py-0.5 text-xs text-white/60">{genre}</li>
            ))}
          </ul>
        )}

        {description && <p className="hidden text-sm text-white/60 sm:line-clamp-2">{description}</p>}
      </div>
    </Link>
  )
}

export default MediaCardSearch

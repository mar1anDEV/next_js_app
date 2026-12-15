import { formatRating } from '@/utils/formatRating'
import Image from 'next/image'
import { genreMap } from "@/utils/genreMap"
import useMobile from '@/hooks/useMobile'
import { ThumbsUp, Star } from 'lucide-react'
import type { KeyboardEvent } from 'react'

const TOP_RATED_THRESHOLD = 7
interface MediaCardSearchMainProps {
  id?: number
  title?: string
  year?: string
  description?: string
  imagePath?: string
  rating?: number
  mediaType?: 'movie' | 'tv'
  genres?: number[]
  onClickEvent: () => void
}

/**
 * One search result: poster, title, year, rating (with a "top rated" badge from 7/10), genres
 * and description. Clickable and keyboard accessible (Enter / Space).
 */
function MediaCardSearch({
  id,
  title,
  year,
  genres,
  description,
  imagePath,
  rating,
  mediaType,
  onClickEvent,
}: MediaCardSearchMainProps) {

 const isMobile = useMobile({pixels: 768})
 const isTopRated = typeof rating === 'number' && rating >= TOP_RATED_THRESHOLD

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onClickEvent()
    }
  }

  return (
      <div
        role="button"
        tabIndex={0}
        
        onClick={onClickEvent}
        onKeyDown={handleKeyDown}
        className={`group cursor-pointer rounded-lg transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 flex h-46 flex-row items-start justify-start gap-2 py-2 px-2 ${mediaType === 'tv' ? 'hover:bg-blue-400/8' : 'hover:bg-amber-400/8'}`}
      >
          <div className='w-35 h-full rounded-lg relative overflow-hidden shrink-0'>
            <div className={`absolute inset-0 ${imagePath ? '':'animate-pulse bg-gray-500'}`}>
              <Image
              src={`https://image.tmdb.org/t/p/w200${imagePath}`}
              alt={title ?? 'Media poster'}
              width={200}
              height={300}
              className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${imagePath ? 'scale-100':'scale-75'}`}
            />
            </div>
          </div>
          <div className='flex-1 min-w-0 h-full mr-2'>
            <div className='flex flex-col gap-y-2 items-start w-full'>
              <div className='flex flex-row justify-between items-start w-full gap-2'>
                <div className='title ml-1 mt-1 min-w-0 flex-1'>
                  <h3 className='text-white truncate'>{title}</h3>
                </div>
                <div className='type-media mt-1 shrink-0'>
                      <span className={`text-sm px-2 py-0.5 rounded-md border ${mediaType === 'tv'? 'border-blue-300/30 bg-blue-400/5 text-blue-400':'border-amber-400/30 bg-amber-400/5 text-amber-400' } `}>
                        {mediaType === 'tv' ? 'Series' : 'Movie'}
                      </span>
                </div>
              </div>
                <div className='flex'>
                    {rating ? (
                      <p className="text-yellow-400 text-sm flex items-center gap-1"><Star size={10} className="fill-yellow-400" /> {formatRating(rating)}</p>
                    ) : null}
                    {year && <p className="text-gray-400 text-xs ml-2 px-2 border border-white/10 text-center h-fit">{year}</p>}
                    {isTopRated && (
                      <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-emerald-300">
                        <ThumbsUp size={11} className="fill-emerald-400/30" />
                      </span>
                    )}
                </div>

                    <ul className='genres flex flex-wrap'>
                {genres?.map((g)=>(<li className='text-gray-400 text-xs p-1 my-2 mr-2 border border-white/10 text-center h-fit rounded' key={g}>
                    {genreMap[g]}
                </li>))}
            </ul>



              {description && (
              <p className={`${isMobile ? 'hidden':'text-gray-400 text-sm line-clamp-2'}`}>{description}</p>
            )}


            </div>
          </div>
      </div>
  )
}

export default MediaCardSearch

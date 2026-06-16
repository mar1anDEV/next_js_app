import React from 'react'
import formatRating from '@/utils/formatRating'
import Image from 'next/image'
import type { TMDBTypes } from '@/types/tmdb'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar } from '@fortawesome/free-solid-svg-icons'
import { genreMap } from "@/utils/genreMap"
interface MediaCardSearchMainProps {
  id?: number
  title?: string
  year?: string
  description?: string
  imagePath?: string
  rating?: number
  mediaType?: 'movie' | 'tv'
  genres: TMDBTypes['genres']
  onClickEvent: () => void
}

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

 
 

  
  
  return (
    <li onClick={onClickEvent} className="card mb-6 rounded cursor-pointer">
      <div className="card-wrapper">
        <div className="flex flex-row justify-start items-start gap-4">
          <div className="w-1/4 h-full">
            <Image
              src={`https://image.tmdb.org/t/p/w200${imagePath}`}
              alt={title ?? 'Media poster'}
              width={200}
              height={200}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-full md:w-5/7 flex flex-col gap-1 mr-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-white">{title}</h3>
              <span className={`text-sm px-2 py-0.5 rounded-sm border  mr-2 ${mediaType === 'tv'? 'border-blue-300/30 bg-blue-400/5 text-blue-400':'border-amber-400/30 bg-amber-400/5 text-amber-400' } `}>
                {mediaType === 'tv' ? 'Series' : 'Movie'}
              </span>
            </div>
            <div className='flex'>
                
            {rating && rating > 0 && (
              <p className="text-yellow-400 text-sm"><FontAwesomeIcon className='text-[10px]' icon={faStar}/> {formatRating(rating)}</p>
              
            )}
            {year && <p className="text-gray-400 text-xs ml-2 px-2 border border-white/10 text-center h-fit">{year}</p>}
            </div>

            <ul className='genres flex flex-wrap'>
                {genres?.map((g)=>(<li className='text-gray-400 text-xs p-1 my-2 mr-2 border border-white/10 text-center h-fit rounded' key={g}>
                    {genreMap[g]}
                </li>))}
            </ul>
            {description && (
              <p className="text-gray-400 text-sm line-clamp-2">{description}</p>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

export default MediaCardSearch
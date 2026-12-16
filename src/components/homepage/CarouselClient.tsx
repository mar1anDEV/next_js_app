'use client'
import { Swiper, SwiperSlide, useSwiperSlide } from 'swiper/react'
import 'swiper/css'
import { ChevronLeft,ChevronRight } from 'lucide-react'
import Card from './Card'
import { genreMap } from '@/utils/genreMap'
import { useState,useEffect } from 'react'
import type { Swiper as SwiperType } from 
     'swiper/types'

interface CarouselProps{
    items: any[],
    carouselHeaderTitle: string,
    hasButtonGroup: boolean,
    dayItems?: any[]
}

const SwiperConfig = {
        breakpoints: {            
            320: { slidesPerView: 2,slidesPerGroup: 2 ,spaceBetween: 10},   
            500: { slidesPerView: 3, slidesPerGroup: 3 ,spaceBetween: 10 },
            768: {slidesPerView: 5, slidesPerGroup:5,spaceBetween: 10},
            1024: {slidesPerView: 6, slidesPerGroup: 6, spaceBetween: 10},
            1280: {slidesPerView: 7, slidesPerGroup: 7, spaceBetween: 10},
            1440: {slidesPerView: 9, slidesPerGroup: 9, spaceBetween: 10},
            1600: {slidesPerView: 10, slidesPerGroup: 10, spaceBetween: 10},
            2560: {slidesPerView: 12, slidesPerGroup: 12, spaceBetween: 10}
        },
        speed : 500,
        watchOverflow: true,
        
    }


export default function CarouselClient({items,dayItems,carouselHeaderTitle,hasButtonGroup}:CarouselProps){

    // Which trending list is shown; same name TMDB and getCards use
    const [timeWindow, setTimeWindow] = useState<'week' | 'day'>('week')

    const[swiper, setSwiper] = useState<SwiperType | null>(null)

    const[canGoPrev,setCanGoPrev] = useState(false);
    
    const[canGoNext,setCanGoNext] = useState(true);

    const updateArrows = (s:SwiperType)=>{
        setCanGoPrev(!s.isBeginning)
        setCanGoNext(!s.isEnd)
    }

    return (
        <div className='py-4 flex flex-col items-center justify-around'>
            <div className='header w-full flex flex-row justify-between'>
                <div className='header-content flex flex-row'>
                    <h1 className='text-white text-2xl font-bold'>{carouselHeaderTitle}</h1>
                    
                        {hasButtonGroup ? (
                        <div className='btn-group ml-4 p-1 inline-flex rounded-[10px] bg-[#1b1b1b] border border-white/6 text-sm font-semibold'>
                            <button className='px-3 py-1 rounded-[7px] bg-amber-400/12 text-amber-400'>
                                Week
                            </button>
                            <button aria-pressed className='px-3 py-1 rounded-[7px] text-white/60 hover:text-white'>
                                Today
                            </button>
                        </div>
                    ) : null}
                    
                </div>
                <div className='btns flex gap-2'>
                    <button disabled={!canGoPrev} onClick={()=> swiper?.slidePrev()} className='cursor-pointer size-11 flex items-center justify-center rounded-xl bg-[#1b1b1b] border border-white/20 text-white hover:bg-white/10 disabled:opacity-40 disabled:cursor-default disabled:hover:bg-[#1b1b1b]'>
                        <ChevronLeft className='size-[18px]' strokeWidth={2.2} />
                    </button>
                    <button disabled={!canGoNext} onClick={()=> swiper?.slideNext()} className='cursor-pointer size-11 flex items-center justify-center rounded-xl bg-[#1b1b1b] border border-white/20 text-white hover:bg-white/10 disabled:opacity-40 disabled:cursor-default disabled:hover:bg-[#1b1b1b]'>
                        <ChevronRight className='size-[18px]' strokeWidth={2.2} />
                    </button>
                </div>
            </div>
            <div className='carousel-track w-full mt-6'>
                <Swiper {...SwiperConfig} onSlideChange={(s)=>updateArrows(s)} onBreakpoint={(s)=>updateArrows(s)} onResize={(s)=>updateArrows(s)} onSwiper={(swiper)=>{setSwiper(swiper); updateArrows(swiper);}}>
                {items.map((item,index)=>(
                    // movie and tv ids can repeat, so the key uses both
                    <SwiperSlide key={`${item.media_type}-${item.id}`}>
                        <Card
                            index={index+1}
                            id={item.id}
                            imagePath={item.poster_path}
                            rating={item.vote_average}
                            // movies use title / release_date, series use name / first_air_date
                            mediaTitle={item.title ?? item.name}
                            mediaDate={(item.release_date ?? item.first_air_date ?? '').slice(0, 4)}
                            mediaGenre={genreMap[item.genre_ids?.[0]] ?? ''}
                            mediaType={item.media_type}
                        />
                    </SwiperSlide>
                ))}
                </Swiper>
            </div>
        </div>
        
    )
}
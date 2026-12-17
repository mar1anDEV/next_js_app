'use client'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/a11y'
import { A11y, Keyboard, Mousewheel, Pagination } from 'swiper/modules'
import { ChevronLeft,ChevronRight } from 'lucide-react'
import Card from './Card'
import { genreMap } from '@/utils/genreMap'
import { useState } from 'react'
import type { Swiper as SwiperType } from 
     'swiper/types'

interface CarouselProps{
    items: any[],
    carouselHeaderTitle: string,
    hasButtonGroup: boolean,
    dayItems?: any[],
    /** id for the <h2>, so the parent <section aria-labelledby> is named by it */
    headingId?: string
}

const SwiperConfig = {
        // Tuned so a card stays ~140–200px wide at every screen width (it used to dip to 129px at 1440).
        // Comment = card width at the start of each range. KEEP IN SYNC with globals.css + CarouselSkeleton
        breakpoints: {
            320:  { slidesPerView: 2,  slidesPerGroup: 2,  spaceBetween: 10 }, // ~139px
            480:  { slidesPerView: 3,  slidesPerGroup: 3,  spaceBetween: 10 }, // ~143px
            640:  { slidesPerView: 4,  slidesPerGroup: 4,  spaceBetween: 10 }, // ~144px
            820:  { slidesPerView: 5,  slidesPerGroup: 5,  spaceBetween: 10 }, // ~150px
            1024: { slidesPerView: 6,  slidesPerGroup: 6,  spaceBetween: 10 }, // ~157px
            1280: { slidesPerView: 7,  slidesPerGroup: 7,  spaceBetween: 10 }, // ~147px (page gutters grow here)
            1536: { slidesPerView: 8,  slidesPerGroup: 8,  spaceBetween: 10 }, // ~159px
            1800: { slidesPerView: 9,  slidesPerGroup: 9,  spaceBetween: 10 }, // ~170px
            2048: { slidesPerView: 10, slidesPerGroup: 10, spaceBetween: 10 }, // ~177px
            2300: { slidesPerView: 11, slidesPerGroup: 11, spaceBetween: 10 }, // ~183px
            2560: { slidesPerView: 12, slidesPerGroup: 12, spaceBetween: 10 }, // ~188px
        },
        speed : 500,
        watchOverflow: true,
        // Nav dots: one per "page" (follows slidesPerGroup). dynamicBullets keeps only ~5 visible,
        // so phones (2 per page → ~28 pages) don't get a huge row of dots
        modules: [Pagination, Mousewheel, Keyboard, A11y],
        pagination: { clickable: true, dynamicBullets: true },
        // ✋ hand cursor over the cards, so desktop users see they can drag
        grabCursor: true,
        // Horizontal trackpad swipes move the carousel. forceToAxis = vertical wheel still scrolls the page
        mousewheel: { forceToAxis: true },
        // ← → keys move it, but only while it's on screen (so it doesn't hijack keys elsewhere)
        keyboard: { enabled: true, onlyInViewport: true },
        // Screen readers: roles, labels and "slide x of y" announcements.
        // A bullet is a page (slidesPerGroup), not a single slide
        a11y: {
            enabled: true,
            slideLabelMessage: '{{index}} of {{slidesLength}}',
            paginationBulletMessage: 'Go to page {{index}}',
        },
        
    }


export default function CarouselClient({items,dayItems,carouselHeaderTitle,hasButtonGroup,headingId}:CarouselProps){

    const[swiper, setSwiper] = useState<SwiperType | null>(null)

    const[canGoPrev,setCanGoPrev] = useState(false);
    
    const[canGoNext,setCanGoNext] = useState(true);

    const updateArrows = (s:SwiperType)=>{
        setCanGoPrev(!s.isBeginning)
        setCanGoNext(!s.isEnd)
    }

    const[windowState,setWindowState] = useState<'week' | 'day'>('week')


    const list= windowState === 'week' ? items : dayItems;
    return (
        <div className='py-4 flex flex-col items-center justify-around'>
            <div className='header w-full flex flex-row items-center justify-between gap-3'>
                <div className='header-content flex flex-row items-center min-w-0'>
                    <h2 id={headingId} className='text-white text-2xl font-bold'>{carouselHeaderTitle}</h2>
                    
                        {hasButtonGroup ? (
                        <div className='btn-group ml-4 p-1 inline-flex rounded-[10px] bg-[#1b1b1b] border border-white/6 text-sm font-semibold'>
                            <button
                                type='button'
                                onClick={()=>setWindowState('week')}
                                aria-pressed={windowState === 'week'}
                                className={`px-3 py-1 rounded-[7px] cursor-pointer transition-colors ${windowState === 'week'
                                    ? 'bg-amber-400/12 text-amber-400'
                                    : 'text-white/60 hover:text-white'}`}>
                                Week
                            </button>
                            <button
                                type='button'
                                onClick={()=>setWindowState('day')}
                                aria-pressed={windowState === 'day'}
                                className={`px-3 py-1 rounded-[7px] cursor-pointer transition-colors ${windowState === 'day'
                                    ? 'bg-amber-400/12 text-amber-400'
                                    : 'text-white/60 hover:text-white'}`}>
                                Today
                            </button>
                        </div>
                    ) : null}
                    
                </div>
                {/* Arrows only from md: phones swipe, and the row is too narrow for title + toggle + arrows */}
                <div className='btns hidden md:flex gap-2'>
                    <button type='button' aria-label='Previous' disabled={!canGoPrev} onClick={()=> swiper?.slidePrev()} className='cursor-pointer size-11 flex items-center justify-center rounded-xl bg-[#1b1b1b] border border-white/20 text-white hover:bg-white/10 disabled:opacity-40 disabled:cursor-default disabled:hover:bg-[#1b1b1b]'>
                        <ChevronLeft className='size-[18px]' strokeWidth={2.2} />
                    </button>
                    <button type='button' aria-label='Next' disabled={!canGoNext} onClick={()=> swiper?.slideNext()} className='cursor-pointer size-11 flex items-center justify-center rounded-xl bg-[#1b1b1b] border border-white/20 text-white hover:bg-white/10 disabled:opacity-40 disabled:cursor-default disabled:hover:bg-[#1b1b1b]'>
                        <ChevronRight className='size-[18px]' strokeWidth={2.2} />
                    </button>
                </div>
            </div>
            <div className='carousel-track w-full mt-6'>
                <Swiper {...SwiperConfig} onSlideChange={(s)=>updateArrows(s)} onBreakpoint={(s)=>updateArrows(s)} onResize={(s)=>updateArrows(s)} onSwiper={(swiper)=>{setSwiper(swiper); updateArrows(swiper);}}>
                {list?.map((item,index)=>(
                    // movie and tv ids can repeat, so the key uses both.
                    // windowState in the key = brand-new slides on Week/Today switch, so the fade-up replays
                    <SwiperSlide key={`${windowState}-${item.media_type}-${item.id}`}>
                        <div
                            className='animate-fade-up motion-reduce:animate-none'
                            // Stagger 40ms per card; capped at 12 so cards further along don't wait seconds
                            style={{ animationDelay: `${Math.min(index, 12) * 40}ms` }}
                        >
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
                        </div>
                    </SwiperSlide>
                ))}
                </Swiper>
            </div>
        </div>
        
    )
}
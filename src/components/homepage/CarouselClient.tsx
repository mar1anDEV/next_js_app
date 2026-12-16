'use client'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { ChevronLeft,ChevronRight } from 'lucide-react'
interface CarouselProps{
    items: any[],
    carouselHeaderTitle: string,
    hasButtonGroup: boolean
}

export default function CarouselClient({items,carouselHeaderTitle,hasButtonGroup}:CarouselProps){

    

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
                    <button className='size-11 flex items-center justify-center rounded-xl bg-[#1b1b1b] border border-white/20 text-white hover:bg-white/10'>
                        <ChevronLeft className='size-[18px]' strokeWidth={2.2} />
                    </button>
                    <button className='size-11 flex items-center justify-center rounded-xl bg-[#1b1b1b] border border-white/20 text-white hover:bg-white/10'>
                        <ChevronRight className='size-[18px]' strokeWidth={2.2} />
                    </button>
                </div>
            </div>
            <div className='swiper-wrapper'>
                <Swiper slidesPerView={5} spaceBetween={14}>
                {[1,2,3,4,5,6,7,8,9,10].map((item)=>(
                    <SwiperSlide>
                        <div className='w-xs h-32 mt-6 bg-amber-300'></div>
                    </SwiperSlide>
                ))}
                </Swiper>
            </div>
        </div>
        
    )
}
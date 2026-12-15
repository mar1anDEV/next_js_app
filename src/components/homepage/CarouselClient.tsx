'use client'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

interface CarouselProps{
    items: any[],
    carouselHeaderTitle: string
}

export default function CarouselClient({items,carouselHeaderTitle}:CarouselProps){

    

    return (
        <div className='p-4 bg-amber-300 flex flex-col items-center justify-around'>
            <div className='header flex flex-row'>
                <div className='header-content flex'>
                    <h1 className='text-white'>{carouselHeaderTitle}</h1>
                </div>
                <div className='btns grid-cols-2'>
                    <button></button>
                    <button></button>
                </div>
            </div>
            <div className='swiper-wrapper'>
                <Swiper slidesPerView={5} spaceBetween={14}>
                {items.map((item)=>(
                    <SwiperSlide></SwiperSlide>
                ))}
                </Swiper>
            </div>
        </div>
        
    )
}
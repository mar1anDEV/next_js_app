'use client'
import Image from 'next/image'
import useMobile from '@/hooks/useMobile'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectFade, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'


export default function BackdropSlider({ smImg, lgImg }: { smImg?: string[]; lgImg?: string[]}) {
  const isMobile = useMobile({pixels: 768})
  const preferred = isMobile ? smImg : lgImg
  const other = isMobile ? lgImg : smImg
  const images = preferred?.length ? preferred : (other ?? [])

  return (
    <Swiper
      key={isMobile ? 'sm' : 'lg'}
      modules={[EffectFade, Autoplay]}
      loop={images.length > 1}
      effect="fade"
      fadeEffect={{ crossFade: true }}
      normalizeSlideIndex={false}
      autoplay={{ delay: 5000, pauseOnMouseEnter: false, disableOnInteraction: false }}
      className="h-full w-full"
    >
      {images.map((src, i) => (
        <SwiperSlide key={src}>
          
            <Image src={src} alt="" fill priority={i === 0} className="object-cover" />
          
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
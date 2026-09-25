"use client"
import Hero from "@/components/hero/HeroReusable"
import Panel from "@/components/layout/DetailsPanel"
import MediaData from "@/utils/extractMediaData"
import ImageHolder from "@/components/layout/ImageHolder"
import WatchPlayer from "@/components/video/VideoWatch"
interface ClientProps {
  data: any
  type: 'movie' | 'tv'
}

function Client({ data, type }: ClientProps) {
  const dataItem = MediaData(data,'movie')
  

  return (
    <div className="between-contents flex flex-col transition-all duration-200">
      <div className="first-content relative flex min-h-[70dvh]">
      <ImageHolder fallBackImages={dataItem.bg_images.fallback_images} bgImages={dataItem?.bg_images?.images?.main_bg_image} postersImages={dataItem.bg_images.images.main_poster_image}/> 
        <div className="mt-(--nav-h) min-h-full w-full">
          <div className="flex flex-col items-center py-4 h-full pb-12">
              <Hero keywords={dataItem.keywords}
              description={dataItem.description} 
              media_type={type} 
              title={dataItem.title} 
              tagline={dataItem.tagline} 
              year={dataItem.release_date}
              genres={dataItem.genres}
              duration={dataItem.runtime}
              age_restriction={dataItem.age_restrictor}
              quality="1080p"
              rating={dataItem.rating}
              votes={dataItem.votes_count}
              />
          </div>
        </div>
      </div>
      <section className="video-player bg-[#0a0a0a]">
          <div className="h-full w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto py-12">
              <WatchPlayer release_date={dataItem.release_date ?? ""} title={dataItem.title ?? ""} runtime={dataItem.runtime} age_restrictor={dataItem.age_restrictor ?? ""} imageSrc={dataItem.bg_images.fallback_images.backdrop_path} tt_id={dataItem.tt_id} id={dataItem.id} ></WatchPlayer>
          </div>
      </section>
      <section className="details h-screen bg-[#0a0a0a]">
          <Panel/>
      </section>
    </div>
  )
}

export default Client

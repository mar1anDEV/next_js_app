"use client"
import Hero from "@/components/hero/HeroReusable"
import Panel from "@/components/layout/DetailsPanel"
import MediaData from "@/utils/extractMediaData"
import ImageHolder from "@/components/layout/ImageHolder"
import PlayerSectionDesktop from "@/components/layout/PlayerSectionDesktop"

interface ClientProps {
  data: any
  type: 'movie' | 'tv'
}

/**
 * Movie watch page UI: backdrop slider, hero info, trailer player and the details panel
 * (overview, cast, finances). Reshapes the raw TMDB data with `MediaData` first.
 */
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
      <PlayerSectionDesktop dataItem={dataItem}/>

      <Panel mediaType={type} release={dataItem.release_date} language={dataItem.language} staring={dataItem.actors?.filter((a)=>a).slice(0,4)} director={dataItem.directing?.filter((d)=> d)} writers={dataItem.writing?.filter((w)=> w)} profit={dataItem.finance.overall_profit.net_profit} revenue={dataItem.finance.revenue} budget={dataItem.finance.budget} runtime={dataItem.runtime} description={dataItem.description} genre={dataItem.genres.filter((g)=> g)}/>


    </div>
  )
}

export default Client

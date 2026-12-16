import Hero from "@/components/hero/heroHomepage/Hero"
import Collections from "@/components/homepage/collections"
import Carousel from "@/components/homepage/Carousel"
import { getCards } from "@/lib/tmdb"
/**
 * Page: / (homepage). Hero banner followed by the Collections row.
 */
export default async function HomePage() {

  
  const [trendingPage1,trendingPage2,trendingPage3] = await Promise.all([
    getCards('all','week'),
    getCards('all','week',2),
    getCards('all','week',3)
  ])
  
  // Trending shifts between requests, so a title can land on two pages: keep only its first appearance
  const seen = new Set<string>()
  const trending = [...trendingPage1.results, ...trendingPage2.results, ...trendingPage3.results].filter((item) => {
    const key = `${item.media_type}-${item.id}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  return (
    <div className="HOMEPAGE">
      <Hero/>
      <div className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto flex flex-col gap-8">
        <Collections />
        <Carousel items={trending} hasBtnGroup={true} header="Trending"/>
      </div>
    </div>
  )
}

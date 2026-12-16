import Hero from "@/components/hero/heroHomepage/Hero"
import Collections from "@/components/homepage/collections"
import Carousel from "@/components/homepage/Carousel"
import { getCards } from "@/lib/tmdb"
/**
 * Trending shifts between requests, so a title can land on two pages.
 * Keeps only each title's first appearance. Every call gets its own Set,
 * so separate lists (week / day) never affect each other.
 */
function dedupe(items: any[]) {
  const seen = new Set<string>()
  return items.filter((item) => {
    const key = `${item.media_type}-${item.id}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

/**
 * Page: / (homepage). Hero banner followed by the Collections row.
 */
export default async function HomePage() {

  
  const [trendingPage1,trendingPage2,trendingPage3] = await Promise.all([
    getCards('all','week'),
    getCards('all','week',2),
    getCards('all','week',3)
  ])

  const [trendingDayPage1,trendingDayPage2,trendingDayPage3] = await Promise.all([
    getCards('all','day'),
    getCards('all','day',2),
    getCards('all','day',3)
  ])
  
  const trending = dedupe([...trendingPage1.results, ...trendingPage2.results, ...trendingPage3.results])
  const day = dedupe([...trendingDayPage1.results, ...trendingDayPage2.results, ...trendingDayPage3.results])

  return (
    <div className="HOMEPAGE">
      <Hero/>
      <div className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto flex flex-col gap-8">
        <Collections />
        <Carousel items={trending} dayItems={day} hasBtnGroup={true} header="Trending"/>
      </div>
    </div>
  )
}

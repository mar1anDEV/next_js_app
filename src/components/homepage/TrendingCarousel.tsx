import { getCards } from '@/lib/tmdb'
import Carousel from './Carousel'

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
 * Fetches 3 pages of trending (week + day) and renders the Trending carousel.
 * Lives in its own async component so page.tsx can wrap it in <Suspense> and
 * show CarouselSkeleton while these requests are pending.
 */
export default async function TrendingCarousel() {
  const [trendingPage1, trendingPage2, trendingPage3] = await Promise.all([
    getCards('all', 'week'),
    getCards('all', 'week', 2),
    getCards('all', 'week', 3)
  ])

  const [trendingDayPage1, trendingDayPage2, trendingDayPage3] = await Promise.all([
    getCards('all', 'day'),
    getCards('all', 'day', 2),
    getCards('all', 'day', 3)
  ])

  const trending = dedupe([...trendingPage1.results, ...trendingPage2.results, ...trendingPage3.results])
  const day = dedupe([...trendingDayPage1.results, ...trendingDayPage2.results, ...trendingDayPage3.results])

  return <Carousel items={trending} dayItems={day} hasBtnGroup={true} header="Trending" />
}

import { Suspense } from "react"
import type { Metadata } from "next"
import Hero from "@/components/hero/heroHomepage/Hero"
import Collections from "@/components/homepage/collections"
import TrendingCarousel from "@/components/homepage/TrendingCarousel"
import CarouselSkeleton from "@/components/homepage/CarouselSkeleton"

/** Homepage canonical URL; title and description come from the defaults in layout.tsx. */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

/**
 * Page: / (homepage). Hero banner, the Collections row, then the Trending carousel.
 * Trending fetches inside its own component, so the page no longer waits for it:
 * the skeleton shows first and the real carousel streams in when the data is ready.
 */
export default async function HomePage() {
  return (
    <div className="HOMEPAGE">
      <Hero/>
      <div className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto flex flex-col gap-8">
        <Collections />
        <Suspense fallback={<CarouselSkeleton header="Trending" hasButtonGroup />}>
          <TrendingCarousel />
        </Suspense>
      </div>
    </div>
  )
}

import { Suspense } from "react"
import type { Metadata } from "next"
// import Hero from "@/components/hero/heroHomepage/Hero"
// import TestHeroBanner from "@/components/hero/TestHeroBanner"
import GlassHero from "@/components/hero/glassHero/GlassHero"
import Collections from "@/components/homepage/collections"
import TrendingCarousel from "@/components/homepage/TrendingCarousel"
import CarouselSkeleton from "@/components/homepage/CarouselSkeleton"
import Spotlight from "@/components/homepage/Spotlight"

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
      {/* <Hero /> */}
      {/* <TestHeroBanner /> */}
      <GlassHero />
      <div className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto flex flex-col gap-8">
        <Collections />
        <Suspense fallback={<CarouselSkeleton header="Trending" hasButtonGroup />}>
          <TrendingCarousel />
        </Suspense>
        {/* Featured title; streams in on its own so it never blocks the sections above */}
        <Suspense fallback={<div aria-hidden className="min-h-80 bg-white/5 animate-pulse motion-reduce:animate-none" />}>
          <Spotlight />
        </Suspense>
      </div>
    </div>
  )
}

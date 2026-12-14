import Hero from "@/components/hero/heroHomepage/Hero"
import Collections from "@/components/homepage/collections"

export default function HomePage() {
  return (
    <div className="HOMEPAGE">
      <Hero></Hero>
      <div className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto flex flex-col gap-8">
        <Collections />
      </div>
    </div>
  )
}

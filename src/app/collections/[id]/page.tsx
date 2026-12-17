import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getCollection } from '@/lib/tmdb'
import { tmdbImage } from '@/constants/site'

/** <head> tags for a collection: its name, overview, canonical URL and backdrop as link preview. */
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const data = await getCollection(Number(id))
  if (typeof data !== 'object' || !data?.name) return { title: 'Collection not found', robots: { index: false } }

  const count = data.parts?.length ?? 0
  const description = data.overview
    ? data.overview.length > 155 ? `${data.overview.slice(0, 152).trimEnd()}…` : data.overview
    : `All ${count} films of ${data.name}, in one place.`
  const image = tmdbImage(data.backdrop_path, 'w1280') ?? tmdbImage(data.poster_path, 'w780')
  const url = `/collections/${id}`

  return {
    title: data.name,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title: data.name, description, images: image ? [{ url: image, alt: `${data.name} backdrop` }] : undefined },
    twitter: { card: 'summary_large_image', title: data.name, description, images: image ? [image] : undefined },
  }
}

interface CollectionPart {
  id: number
  title?: string
  name?: string
  poster_path: string | null
  media_type?: 'movie' | 'tv'
}

/**
 * Page: /collections/[id]
 * Shows a collection's name, overview and a poster grid of its films, each linking to its watch page.
 */
export default async function CollectionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await getCollection(Number(id))

  if (typeof data !== 'object' || !data?.name) {
    return (
      <div className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto pt-(--nav-h) py-24 text-center text-white/60">
        Collection not found.
      </div>
    )
  }

  const parts: CollectionPart[] = data.parts ?? []

  return (
    <div className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto pt-(--nav-h) pb-10 mt-6">
      <h1 className="text-3xl font-bold text-white">{data.name}</h1>
      {data.overview && (
        <p className="mt-3 max-w-2xl text-white/60">{data.overview}</p>
      )}

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {parts.map((part) => (
          <Link
            key={part.id}
            href={`/watch/${part.media_type ?? 'movie'}/${part.id}`}
            className="block"
          >
            <div className="relative aspect-2/3 w-full overflow-hidden rounded-lg bg-white/5">
              {part.poster_path && (
                <Image
                  src={`https://image.tmdb.org/t/p/w342${part.poster_path}`}
                  alt={part.title ?? part.name ?? ''}
                  fill
                  sizes="(max-width: 768px) 40vw, 200px"
                  className="object-cover"
                />
              )}
            </div>
            <p className="mt-2 truncate text-sm text-white/80">{part.title ?? part.name}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

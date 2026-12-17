import Client from './client'
import { getMediaDetails } from '@/lib/tmdb'
import type { Metadata } from 'next'
import { tmdbImage } from '@/constants/site'

/**
 * <head> tags for this show: title, description, canonical URL and link-preview image.
 * Same request as the page below; Next dedupes identical fetches within one render, so TMDB is hit once.
 */
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const data = await getMediaDetails('tv', Number(id))
  if (typeof data !== 'object' || !data) return { title: 'TV series not found', robots: { index: false } }

  const title = data.name ?? data.original_name
  const year = (data.first_air_date ?? '').slice(0, 4)
  const fullTitle = year ? `${title} (${year})` : title
  // Search snippets get cut around 155–160 characters
  const description = data.overview
    ? data.overview.length > 155 ? `${data.overview.slice(0, 152).trimEnd()}…` : data.overview
    : `Watch ${title}: trailer, cast, ratings and details.`
  const image = tmdbImage(data.backdrop_path, 'w1280') ?? tmdbImage(data.poster_path, 'w780')
  const url = `/watch/tv/${id}`

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'video.tv_show',
      url,
      title: fullTitle,
      description,
      images: image ? [{ url: image, alt: `${title} backdrop` }] : undefined,
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: image ? [image] : undefined },
  }
}


/**
 * Page: /watch/tv/[id]. Fetches the show on the server and passes it to `Client`.
 */
async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await getMediaDetails('tv', Number(id))

  return (
    <section className='client-watch'><Client data={data} type='tv' /></section>
  )
}

export default page
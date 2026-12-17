import { getMediaDetails } from '@/lib/tmdb'
import { tmdbImage } from '@/constants/site'
import { getCertification } from '@/utils/getCertification'
import type { TMDBItemResponse } from '@/types/tmdbItem'
import GlassHeroClient, { type HeroSlide } from './GlassHeroClient'

const STREAM = 'https://customer-y4rf9cvqyukyhwk8.cloudflarestream.com'

/** The featured titles, in order. `start` skips the studio intro of each trailer. */
const PICKS: { type: 'movie' | 'tv'; id: number; video?: { src: string; start: number } }[] = [
  { type: 'tv', id: 1399, video: { src: `${STREAM}/4d3bb72d39a537dc9f85ac9881bfd0e2/manifest/video.m3u8`, start: 15 } }, // Game of Thrones
  { type: 'movie', id: 652, video: { src: `${STREAM}/a6162d7445bd0a191f3821a59f8c1005/manifest/video.m3u8`, start: 8 } }, // Troy
  { type: 'movie', id: 129, video: { src: `${STREAM}/4d45d45d1304b7ae105d5fc7a64b1ff7/manifest/video.m3u8`, start: 20 } }, // Spirited Away
]

/** 163 → "2h 43m" */
const formatRuntime = (min = 0) => (min < 60 ? `${min}m` : `${Math.floor(min / 60)}h ${min % 60}m`)

/** Turns a full TMDB details response into the small object the client needs. */
function toSlide(data: TMDBItemResponse, pick: (typeof PICKS)[number]): HeroSlide | null {
  const backdrop = tmdbImage(data.backdrop_path, 'original')
  if (!backdrop) return null // ← a hero without an image makes no sense, skip it

  const logo = data.images?.logos?.find((l) => l.iso_639_1 === 'en')
  const seasons = data.number_of_seasons ?? 0

  return {
    id: data.id,
    type: pick.type,
    title: data.title ?? data.name ?? '',
    overview: data.overview ?? '',
    year: (data.release_date ?? data.first_air_date ?? '').slice(0, 4),
    rating: data.vote_average ?? 0,
    certification: getCertification(data, pick.type),
    length: pick.type === 'tv' ? `${seasons} season${seasons === 1 ? '' : 's'}` : formatRuntime(data.runtime),
    genres: data.genres?.slice(0, 2).map((g) => g.name) ?? [],
    backdrop,
    thumb: tmdbImage(data.backdrop_path, 'w780')!,
    poster: tmdbImage(data.poster_path, 'w342'),
    logo: logo ? { src: tmdbImage(logo.file_path, 'w500')!, ratio: logo.aspect_ratio } : undefined,
    video: pick.video,
  }
}

/**
 * Homepage hero (server part): fetches the featured titles in parallel and hands
 * slim, display-ready slides to `GlassHeroClient`.
 */
export default async function GlassHero() {
  const results = await Promise.all(PICKS.map((p) => getMediaDetails(p.type, p.id)))

  const slides = results
    .map((data, i) => (typeof data === 'object' && data ? toSlide(data, PICKS[i]) : null)) // ← tmdbFetch returns a status number on failure
    .filter((s): s is HeroSlide => s !== null)

  if (slides.length === 0) return null
  return <GlassHeroClient slides={slides} />
}

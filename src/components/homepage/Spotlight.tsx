import { getMediaFiltered } from '@/lib/tmdb'
import { tmdbImage } from '@/constants/site'
import SpotlightBanner from './SpotlightBanner'

/**
 * Picks the featured title for the spotlight banner (server part).
 * For now: the highest-rated movie that has a backdrop. Change the pick here
 * without touching the banner's markup.
 */
export default async function Spotlight() {
    const data = await getMediaFiltered();
    // tmdbFetch returns the HTTP status number on failure: render nothing instead of crashing
    if (typeof data !== 'object' || !data?.results) return null

    const item = data.results.find((r: any) => r.backdrop_path)
    if (!item) return null

    return (
        <SpotlightBanner
            id={item.id}
            mediaType='movie'
            title={item.title ?? item.name}
            overview={item.overview ?? ''}
            backdrop={tmdbImage(item.backdrop_path, 'w1280') ?? null}
            year={(item.release_date ?? '').slice(0, 4)}
            rating={item.vote_average ?? 0}
        />
    )
}

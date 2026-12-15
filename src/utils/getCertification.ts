import { TMDBItemResponse } from "@/types/tmdbItem"

/**
 * Reads the age rating for one country, e.g. `PG-13` or `TV-MA`.
 * Movies use `release_dates`, shows use `content_ratings` (both must be in `append_to_response`).
 * @param country ISO country code, defaults to `US`
 * @returns The rating, or `undefined` if TMDB has none for that country
 */
export function getCertification(_object: TMDBItemResponse, media_type: string, country = 'US'): string | undefined {
  if (media_type === 'movie') {
    const countryReleases = _object.release_dates?.results.find((r) => r.iso_3166_1 === country)
    return countryReleases?.release_dates.find((rd) => rd.certification)?.certification || undefined
  }

  const countryRating = _object.content_ratings?.results.find((r) => r.iso_3166_1 === country)
  return countryRating?.rating || undefined
}

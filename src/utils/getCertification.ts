import { TMDBItemResponse } from "@/types/tmdbItem"

export function getCertification(_object: TMDBItemResponse, media_type: string, country = 'US'): string | undefined {
  if (media_type === 'movie') {
    const countryReleases = _object.release_dates?.results.find((r) => r.iso_3166_1 === country)
    return countryReleases?.release_dates.find((rd) => rd.certification)?.certification || undefined
  }

  const countryRating = _object.content_ratings?.results.find((r) => r.iso_3166_1 === country)
  return countryRating?.rating || undefined
}

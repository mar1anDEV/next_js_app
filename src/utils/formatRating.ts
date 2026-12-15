/**
 * Converts a TMDB rating (0–10) to a 5-point string, rounded down to one decimal, e.g. `7.84` → `3.9/5`.
 */
export function formatRating(rating: number) {
  const formattedRating = Math.floor((rating / 2) * 10) / 10
  return `${formattedRating.toFixed(1)}/5`
}

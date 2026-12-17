

const BASE_URL = 'https://api.themoviedb.org/3'
const TOKEN = process.env.TMDB_READ_TOKEN


const headers = {
  accept: 'application/json',
  Authorization: `Bearer ${TOKEN}`,
}


/**
 * Shared GET helper for every TMDB request.
 * Adds the auth header and caches the response with Next.js for `revalidate` seconds.
 * @param path TMDB path after `/3`, e.g. `/movie/popular?page=1`
 * @param revalidate How long (in seconds) Next.js may reuse the cached response
 * @returns The parsed JSON on success. On failure it returns the HTTP status number (e.g. `404`)
 *          instead of throwing, so callers should check `typeof result === 'object'`.
 */
async function tmdbFetch(path: string, revalidate: number) {

  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'GET',
    headers,
    next: { revalidate },
  })
  if (!res.ok){
    return res.status
  }else{
  return res.json()}
}

/**
 * Builds the TMDB auth headers. (Currently unused: `tmdbFetch` uses the `headers` constant.)
 */
function getHeaders(){
    return {
      accept: 'application/json',
      Authorization: `Bearer ${TOKEN}`,
    }
}


/**
 * Fetches a TMDB list endpoint, e.g. popular / top_rated / now_playing. Cached for 1 hour.
 * @param type `movie` or `tv`
 * @param endParam The list name, e.g. `popular`
 * @param page Page number (20 results per page)
 * @returns `{ page, results, total_pages, total_results }`: summaries only, no `belongs_to_collection`
 */
export function getMediaList(type: string, endParam: string, page = 1) {
  return tmdbFetch(`/${type}/${endParam}?page=${page}`, 3600)
}

/**
 * Highest-rated well-known movies (TMDB discover). `vote_count.gte=5000` filters out
 * obscure titles that sit at the top of "top rated" with only a handful of votes. Cached for 1 hour.
 * @returns `{ page, results, total_pages, total_results }`, or a status number on failure
 */
export function getMediaFiltered(){
  return tmdbFetch(`/discover/movie?sort_by=vote_average.desc&vote_count.gte=5000&include_adult=false&language=en-US&page=1`, 3600)
}



/**
 * Fetches trending movies or shows for the day or week. Cached for 1 hour.
 * @param type `movie`, `tv` or `all`
 * @param timeWindow `day` or `week`
 * @param page Page number
 */
export function getCards(type: string, timeWindow: 'day' | 'week', page = 1) {
  return tmdbFetch(`/trending/${type}/${timeWindow}?page=${page}`, 3600)
}

/**
 * Fetches upcoming releases. Cached for 1 hour.
 * @param type `movie` (TMDB has no upcoming endpoint for `tv`)
 * @param page Page number
 */
export function getUpcoming(type: string, page = 1) {
  return tmdbFetch(`/${type}/upcoming?page=${page}`, 3600)
}

/**
 * Fetches one collection (film series) with all its films. Cached for 24 hours.
 * @param id TMDB collection id
 * @returns `{ id, name, overview, poster_path, backdrop_path, parts[] }`, or a status number on failure
 */
export function getCollection(id: number) {
  return tmdbFetch(`/collection/${id}`, 86400)
}

/**
 * Fetches full details for one movie or show, plus credits, images, videos, reviews and more
 * (via `append_to_response`). Heavy: use it for detail pages, not for scanning many titles. Cached for 24 hours.
 * @param type `movie` or `tv`
 * @param id TMDB id
 */
export function getMediaDetails(type: string, id: number) {
  const isMovie = type === 'movie'

  // Endpoints available on BOTH /movie/{id} and /tv/{id}
  const common = [
    'credits',             // Full cast & crew
    'external_ids',        // IMDb, Facebook, Instagram, Twitter, Wikidata ids (+ TheTVDB id for TV)
    'images',               // All backdrops/posters (+ logos for TV) in every available language
    'keywords',             // Plot/theme keywords used for tagging and search
    'videos',                // Trailers, teasers, clips, featurettes (YouTube/Vimeo keys)
    'recommendations',       // TMDB's algorithmic "you might also like" suggestions
    'similar',                // Titles similar by genre/keywords (older, simpler algorithm than recommendations)
    'reviews',                 // User-submitted written reviews
    'translations',             // Localized title / overview / tagline per language
    'alternative_titles',        // Title as released in other countries/regions
    'watch/providers',            // Where to stream/rent/buy, grouped by country (JustWatch data)
  ]

  // Endpoints that only exist on /movie/{id}
  const movieOnly = [
    'release_dates', // Certifications per country (e.g. "PG-13"), with theatrical/digital/physical release dates
    'lists',          // Public, user-created TMDB lists that include this movie
  ]

  // Endpoints that only exist on /tv/{id}
  const tvOnly = [
    'content_ratings',       // Age ratings per country (e.g. "TV-MA")
    'aggregate_credits',      // Cast & crew merged across every season/episode (more accurate than `credits` for long-running shows)
    'episode_groups',          // Alternate episode orderings (e.g. production order, DVD order, thematic order)
    'screened_theatrically',    // Episodes/seasons that had a theatrical release (mostly used for anime)
  ]

  // Not included: `changes` (requires a date range and is mostly used for sync/webhook jobs, not display)
  // and `account_states` (needs a user session_id/guest_session_id, irrelevant for anonymous server-side fetches)

  const appendToResponse = [...common, ...(isMovie ? movieOnly : tvOnly)].join(',')

  return tmdbFetch(
    `/${type}/${id}?append_to_response=${appendToResponse}&include_image_language=en,null`,
    86400
  )
}



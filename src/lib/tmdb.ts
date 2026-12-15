

const BASE_URL = 'https://api.themoviedb.org/3'
const TOKEN = process.env.TMDB_READ_TOKEN


const headers = {
  accept: 'application/json',
  Authorization: `Bearer ${TOKEN}`,
}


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

function getHeaders(){
    return {
      accept: 'application/json',
      Authorization: `Bearer ${TOKEN}`,
    }
}


export function getMediaList(type: string, endParam: string, page = 1) {
  return tmdbFetch(`/${type}/${endParam}?page=${page}`, 3600)
}

export function getCards(type: string, timeWindow: 'day' | 'week', page = 1) {
  return tmdbFetch(`/trending/${type}/${timeWindow}?page=${page}`, 3600)
}

export function getUpcoming(type: string, page = 1) {
  return tmdbFetch(`/${type}/upcoming?page=${page}`, 3600)
}

export function getCollection(id: number) {
  return tmdbFetch(`/collection/${id}`, 86400)
}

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



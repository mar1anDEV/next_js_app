
import { getMediaDetails,getCollection} from "@/lib/tmdb"

interface ObjResponse{
    results: any[]
}

/**
 * Finds collections to feature on the homepage, starting from a list of popular movies.
 * 1. Fetches each movie's details and reads `belongs_to_collection`.
 * 2. Removes duplicate collection ids.
 * 3. Fetches each collection and keeps the ones with 2–4 films.
 * Takes a TMDB list response; only its `results` array is used.
 * @returns Full collection objects (`name`, `parts`, `poster_path`, ...)
 */
export default async function getCollections({results}:ObjResponse){

    // All movie details in parallel (was one request after another: 20 round trips in a row)
    const movies = await Promise.all(results.map((result) => getMediaDetails('movie', result.id)))

    const ids = movies
        .map((movie) => (typeof movie === 'object' ? movie.belongs_to_collection?.id : undefined))
        .filter((id): id is number => typeof id === 'number')

    const uniqueIds = [...new Set(ids)]

    // All collections in parallel too; keep the order of the popular list
    const fetched = await Promise.all(uniqueIds.map((id) => getCollection(id)))

    return fetched.filter(
        (collection) => typeof collection === 'object' && collection.parts.length >= 2 && collection.parts.length <= 4,
    )
}

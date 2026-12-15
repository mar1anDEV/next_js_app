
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

    const ids = []

    for(const result of results){
        const movie = await getMediaDetails('movie',result.id);

        if(movie.belongs_to_collection){
            ids.push(movie.belongs_to_collection.id)
        }
    }

    const uniqueIds = [...new Set(ids)]
    const collections = []

    for(const id of uniqueIds){
        const collection = await getCollection(id)

        if(typeof collection === 'object' && collection.parts.length >= 2 && collection.parts.length <= 4){
            collections.push(collection)
        }
    }

    return collections
}

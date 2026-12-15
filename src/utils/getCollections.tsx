
import { getMediaDetails,getCollection} from "@/lib/tmdb"

interface ObjResponse{
    results: any[]
}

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

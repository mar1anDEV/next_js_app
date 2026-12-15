import { TMDBItemResponse } from "@/types/tmdbItem";
import { formaTime } from "./formaTime";
import { getCertification } from "./getCertification";
import { formatMoney,getNetProfit} from "./formatFinancialValue";

/**
 * Picks the best YouTube trailer: official first, then highest resolution, then newest.
 * @returns An array with at most one trailer, or an empty array
 */
function pickBestTrailer(videos: TMDBItemResponse['videos']){
    const trailers = videos?.results.filter((v)=> v.site === 'YouTube' && v.type === 'Trailer') ?? []

    const best = [...trailers].sort((a,b)=>{
        if(a.official !== b.official) return a.official ? -1 : 1
        if(b.size !== a.size) return b.size - a.size
        return new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
    })[0]

    return best ? [{id: best.id, key: best.key, name: best.name, type: best.type}] : []
}

/**
 * Turns a raw TMDB details response into the flat shape the watch pages use
 * (title, year, runtime, rating out of 5, cast, director, finances, images, trailer, keywords...).
 * @param _object Response from `getMediaDetails`
 * @param media_type `movie` or `tv` (movies and shows store some fields under different names)
 */
export default function MediaData(_object:TMDBItemResponse,media_type:string){

    const isMovie = media_type === 'movie'

    
    

    const rawData = {'id': _object.id,
                    "tt_id": _object.imdb_id,
                    "finance": {
                        "budget": isMovie ? `$${formatMoney(_object.budget).withSuffix}` : 'N/A',
                        "revenue": isMovie ? `$${formatMoney(_object.revenue).withSuffix}` : 'N/A',
                        "overall_profit":{
                            'net_profit': isMovie ? `$${getNetProfit(_object.revenue,_object.budget)}` : 'N/A',
                            'net_margin': ``,
                            'status' : "",
                        }
                    },
                    'media_type' : media_type,
                    'bg_images': {
                    'fallback_images': {
                        'backdrop_path': _object.backdrop_path ? `https://image.tmdb.org/t/p/original${_object.backdrop_path}` : undefined,
                        'poster_path' : _object.poster_path ? `https://image.tmdb.org/t/p/original${_object.poster_path}` : undefined
                    },
                    'images': {
                        'main_bg_image' : _object.images.backdrops.filter((img)=> img.height > 1080),
                        'main_poster_image': _object.images.posters.filter((img) => img)
                    }
                    },
                    'title': isMovie ? _object.title || _object.name : _object.name || _object.original_name,
                    'age_restrictor': getCertification(_object, media_type),
                    'release_date': isMovie ? _object.release_date?.slice(0,4) : _object.first_air_date?.slice(0,4),
                    'rating': (Math.round(_object.vote_average)/2).toFixed(1),
                    'description':_object.overview,
                    'runtime': isMovie ? formaTime(_object.runtime ?? 0,'movie') : formaTime(_object.last_episode_to_air?.runtime ?? _object.episode_run_time?.[0] ?? 0,'tv'),
                    'actors': _object.credits ? _object.credits.cast.filter((f)=> f.known_for_department === 'Acting').slice(0,7).map((a)=> ({id: a.id, name: a.name})) : null,
                    'writing' : _object.credits ? _object.credits.crew.filter((f)=> f.job === 'Screenplay' && f.known_for_department === 'Writing').slice(0,2).map((w)=>({id: w.id, name: w.name})) : null,
                    'directing': isMovie
                        ? (_object.credits ? _object.credits.crew.filter((f)=>f.job === 'Director' && f.known_for_department === 'Directing').slice(0,2).map((d)=>({id: d.id,name: d.name})) : [])
                        : (_object.created_by?.slice(0,2).map((c)=>({id: c.id, name: c.name})) ?? []),
                    'genres': _object.genres.slice(0,2),
                    'tagline' : _object.tagline,
                    'language': _object.original_language,
                    'trailers': pickBestTrailer(_object.videos),
                    'data_provider': 'TMDB',
                    'votes_count' : _object.vote_count,
                    'keywords': (isMovie ? _object.keywords?.keywords : _object.keywords?.results)?.map((k)=> ({id: k.id, name: k.name})).slice(0,3) ?? []
                }

    return rawData
}


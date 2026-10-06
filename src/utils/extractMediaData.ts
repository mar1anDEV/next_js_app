import { TMDBItemResponse } from "@/types/tmdbItem";
import { formaTime } from "./formaTime";
import { getCertification } from "./getCertification";
import { formatFinancialValue,getNetMargin,getNetProfit } from "./formatFinancialValue";



export default function MediaData(_object:TMDBItemResponse,media_type:string){

    const isMovie = media_type === 'movie'

    
    

    const rawData = {'id': _object.id,
                    "tt_id": _object.imdb_id,
                    "finance": {
                        "budget": `$${formatFinancialValue(_object.budget)}M`,
                        "revenue": `$${formatFinancialValue(_object.revenue)}M`,
                        "overall_profit":{
                            'net_profit': formatFinancialValue(_object.revenue) - (formatFinancialValue(_object.budget) * 2.5),
                            'net_margin': ((formatFinancialValue(_object.revenue) - (formatFinancialValue(_object.budget) * 2.5)) / formatFinancialValue(_object.budget)) * 100,
                            'status' : Math.sign(Math.floor(getNetProfit(_object.revenue) / formatFinancialValue(_object.budget)) * 100),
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
                    'title': isMovie ? _object.title || _object.name : _object.original_title || _object.original_name,
                    'age_restrictor': getCertification(_object, media_type),
                    'release_date': isMovie ? _object.release_date?.slice(0,4) : _object.first_air_date?.slice(0,4),
                    'rating': (Math.round(_object.vote_average)/2).toFixed(1),
                    'description':_object.overview,
                    'runtime': isMovie ? formaTime(_object.runtime ?? 0,'movie') : formaTime(_object.episode_run_time ?? 0,'tv') || formaTime(_object.last_episode_to_air?.runtime ?? 0,'tv'),
                    'actors': _object.credits ? _object.credits.cast.filter((f)=> f.known_for_department === 'Acting').slice(0,7).map((a)=> ({id: a.id, name: a.name})) : null,
                    'writing' : _object.credits ? _object.credits.crew.filter((f)=> f.job === 'Screenplay' && f.known_for_department === 'Writing').slice(0,2).map((w)=>({id: w.id, name: w.name})) : null,
                    'directing': _object.credits ? _object.credits.crew.filter((f)=>f.job === 'Director' && f.known_for_department === 'Directing').slice(0,2).map((d)=>({id: d.id,name: d.name})) : null,
                    'genres': _object.genres.slice(0,2),
                    'tagline' : _object.tagline,
                    'data_provider': 'TMDB',
                    'votes_count' : _object.vote_count,
                    'keywords': media_type === 'movie' ? _object.keywords?.keywords.map((k)=> ({id: k.id, name: k.name})).slice(0,3) : _object.keywords?.results.map((k)=> ({id: k.id, name: k.name})).slice(0,3)
                }
                console.log(rawData.finance)
    return rawData
}


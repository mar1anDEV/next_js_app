interface VideoSourceProps{
    tmdb_id: number,
    media_type:string
}


export function VideoSource({tmdb_id,media_type}:VideoSourceProps){
    
    const type = (type:string) => type === 'movie' ? 'movie' : 'tv'
    
    const data = [
        {'name': 'VidNest','source':`https://vidnest.fun/${type(media_type)}/${tmdb_id}`},
        {'name': 'VidBolt','source':`https://vidbolt.xyz/${type(media_type)}/${tmdb_id}`},
        {'name': 'VidCore','source':`https://vidcore.io/${type(media_type)}/${tmdb_id}`},
        {'name': 'VidFast','source':`https://vidfast.vc/${type(media_type)}/${tmdb_id}`},
        {'name': 'FileSun','source':`https://filesun.sbs/embed/${type(media_type)}/${tmdb_id}`},
        {'name': 'ZXCSTREAM','source':`https://zxcstream.xyz/player/${type(media_type)}/${tmdb_id}`},
    ]
    if(tmdb_id && media_type){
        return data
    }else return false
}

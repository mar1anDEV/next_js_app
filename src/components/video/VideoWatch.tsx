

export default function WatchPlayer({ id_tmdb }: { id_tmdb: number }){
  
    return (
        <iframe 
            src={`https://vidnest.fun/movie/${id_tmdb}`} 
            width="100%" 
            height="100%" 
            frameBorder={0}
            allowFullScreen="True"
            allow="encrypted-media"
            ></iframe>
    )
}

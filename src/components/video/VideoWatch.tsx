

export default function WatchPlayer({source}:{source:string }){
  
    return (
        <iframe 
            src={`${source}`} 
            width="100%" 
            height="100%" 
            frameBorder={0}
            allowFullScreen="True"
            allow="encrypted-media"
            ></iframe>
    )
}

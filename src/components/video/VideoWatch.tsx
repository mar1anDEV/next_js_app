

/**
 * Embeds a video player page (e.g. a YouTube embed URL) in a full-size iframe.
 */
export default function WatchPlayer({source}:{source:string }){
  
    return (
        <iframe 
            src={`${source}`} 
            width="100%" 
            height="100%" 
            frameBorder={0}
            allowFullScreen
            allow="encrypted-media"
            ></iframe>
    )
}

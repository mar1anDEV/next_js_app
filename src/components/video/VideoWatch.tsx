

/**
 * Embeds a video player page (e.g. a YouTube embed URL) in a full-size iframe.
 */
export default function WatchPlayer({source, title = 'Video player'}:{source:string, title?: string }){
  
    return (
        <iframe 
            src={`${source}`} 
            title={title}
            width="100%" 
            height="100%" 
            frameBorder={0}
            allowFullScreen
            allow="encrypted-media"
            ></iframe>
    )
}

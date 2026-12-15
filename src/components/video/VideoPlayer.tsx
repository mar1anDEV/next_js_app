'use client'
import Image from 'next/image'
import { useRef, useEffect,useState } from 'react'
import Hls from 'hls.js'

interface VideoPlayerProps {
  src: string
  muted?: boolean
  autoPlay?: boolean
  loop?: boolean,
  backgroundImage?: string
  /** Second to start (and loop back to) from, e.g. to skip a studio intro. */
  startTime?: number
}

/**
 * Background HLS (.m3u8) video player using hls.js, locked to the highest quality.
 * Can start at `startTime` and loops back there instead of to 0.
 * Falls back to native HLS on Safari, and to `backgroundImage` if the video element is missing.
 */
export default function VideoPlayer({ src, muted = false, autoPlay = true, loop = true, backgroundImage, startTime = 0 }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [imageBackup, setImageBackup] = useState(false)
  useEffect(() => {
    const video = videoRef.current
    if(videoRef.current === null){
      setImageBackup(true)
    }
    if (!video) return

    // Jump to startTime once the video knows its length (works for hls.js and native HLS)
    const seekToStart = () => {
      if (startTime > 0) video.currentTime = startTime
    }
    // Native `loop` always restarts at 0, so when skipping an intro we loop by hand instead
    const loopFromStart = () => {
      video.currentTime = startTime
      video.play().catch(console.error)
    }
    video.addEventListener('loadedmetadata', seekToStart)
    if (loop && startTime > 0) video.addEventListener('ended', loopFromStart)

    let hls: Hls | undefined
    if (Hls.isSupported()) {
      hls = new Hls({ startPosition: startTime })
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        // Always the highest quality: locks the level, so it never adapts down on slow connections
        hls!.currentLevel = hls!.levels.length - 1
        if (autoPlay) video.play().catch(console.error)
      })
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src
    }

    return () => {
      video.removeEventListener('loadedmetadata', seekToStart)
      video.removeEventListener('ended', loopFromStart)
      hls?.destroy()
    }
  }, [src, autoPlay, loop, startTime])

  return (
    <div>
      <video
      ref={videoRef}
      className="absolute w-full h-full inset-0 object-cover object-center"
      muted={muted}
      loop={loop && startTime === 0}
      aria-hidden="true"
      playsInline
    
    />
    {imageBackup && (
      <div className="absolute inset-0">
        <Image src={backgroundImage ?? ''} alt="Background" fill className="object-cover object-center" priority loading='eager' />
      </div>
    )}
    </div>
    
  )
}
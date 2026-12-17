'use client'

import Hls from 'hls.js'
import { useEffect, useRef } from 'react'

interface HeroVideoProps {
  src: string
  muted: boolean
  /** Second to start from, e.g. to skip a studio intro. */
  startTime?: number
  /** Fires on the first frame that actually plays, so the parent can fade the video in over the backdrop. */
  onPlaying: () => void
  onEnded?: () => void
  className?: string
}

/**
 * Background HLS (.m3u8) trailer for the hero. Mount one per slide (with a `key`):
 * it loads, autoplays muted, and cleans up its hls.js instance on unmount.
 */
export default function HeroVideo({ src, muted, startTime = 0, onPlaying, onEnded, className = '' }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Chrome / Firefox / Edge: hls.js feeds the stream into the <video>
    if (Hls.isSupported()) {
      const hls = new Hls({ startPosition: startTime })
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        hls.startLevel = hls.levels.length - 1 // ← start at the best quality (a full-width hero looks soft at 480p); can still drop if the connection is slow
        video.play().catch(() => {}) // ← autoplay can be refused; the backdrop image simply stays visible
      })
      return () => hls.destroy()
    }

    // Safari plays HLS natively; #t= is the start offset
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = `${src}#t=${startTime}`
      video.play().catch(() => {})
    }
  }, [src, startTime])

  return (
    <video
      ref={videoRef}
      muted={muted}
      playsInline
      aria-hidden
      tabIndex={-1}
      onPlaying={onPlaying}
      onEnded={onEnded}
      className={`absolute inset-0 size-full object-cover ${className}`}
    />
  )
}

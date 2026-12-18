/**
 * Pulsing placeholder for one search result. Same sizes as `MediaCardSearch`, so nothing jumps.
 */
function MediaCardSearchSkeleton() {
  return (
    <div aria-hidden className="flex animate-pulse gap-3 p-2 motion-reduce:animate-none sm:gap-4">
      <div className="aspect-2/3 w-20 shrink-0 rounded-lg bg-white/10 sm:w-28" />
      <div className="flex min-w-0 flex-1 flex-col gap-3 py-2">
        <div className="flex justify-between gap-4">
          <div className="h-4 w-1/2 rounded-full bg-white/10" />
          <div className="h-4 w-12 rounded-full bg-white/10" />
        </div>
        <div className="h-3 w-24 rounded-full bg-white/10" />
        <div className="h-3 w-32 rounded-full bg-white/10" />
        <div className="hidden h-3 w-full rounded-full bg-white/10 sm:block" />
        <div className="hidden h-3 w-3/4 rounded-full bg-white/10 sm:block" />
      </div>
    </div>
  )
}

export default MediaCardSearchSkeleton

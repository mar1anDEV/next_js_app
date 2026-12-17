/**
 * Pulsing placeholder for one carousel `Card`.
 * Same outer sizes as `Card` (max-w-45, 2:3 poster, title + meta lines) so nothing jumps when real cards arrive.
 */
export default function CardSkeleton() {
    return (
        <div aria-hidden className="flex flex-col max-w-45 animate-pulse motion-reduce:animate-none">
            {/* Poster: same aspect ratio, radius and border as Card */}
            <div className="w-full aspect-2/3 rounded-[14px] border border-white/8 bg-white/5" />
            {/* Footer: same mt-2 / ml-1 as Card */}
            <div className="mt-2 ml-1 flex flex-col">
                {/* Title line (text-sm → 20px tall) */}
                <div className="h-5 flex items-center">
                    <div className="h-3.5 w-3/4 rounded bg-white/10" />
                </div>
                {/* Meta line: "year • genre" (text-[11px], mt-1) */}
                <div className="mt-1 h-4 flex items-center">
                    <div className="h-2.5 w-1/2 rounded bg-white/10" />
                </div>
            </div>
        </div>
    )
}

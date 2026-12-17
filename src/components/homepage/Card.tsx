import Image from "next/image"
import Link from "next/link"
import { Clapperboard, Play, Tv } from "lucide-react"
interface CardProps{
    index: number,
    id: number,
    imagePath : string,
    rating: number,
    mediaTitle : string,
    mediaDate : string,
    mediaGenre: string,
    mediaType: string
}

export default function Card({index,id,imagePath,rating,mediaTitle,mediaDate,mediaGenre,mediaType}: CardProps){
    return (
        // w-full: fills its slide at every width (a fixed max-w-45 left growing gaps on wide screens)
        <Link className="group flex flex-col w-full" href={`/watch/${mediaType}/${id}`}>
        <div className="rounded-[14px] border border-white/8 w-full aspect-2/3">
            <div className="w-full h-full relative rounded-[14px] overflow-hidden">
                <div className="img-holder absolute inset-0">
                    <Image loading="lazy" src={`https://image.tmdb.org/t/p/w342${imagePath}`} alt={`${mediaTitle} ${mediaType === 'tv' ? 'series' : 'movie'} poster`}  fill sizes="(min-width: 640px) 200px, (min-width: 480px) 33vw, 50vw" className="object-cover rounded-[14px] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"/>
                </div>
                {/* Darkens a bit on hover so the play button reads on bright posters */}
                <div className="absolute inset-0 rounded-[14px] bg-black/10 group-hover:bg-black/35 group-focus-visible:bg-black/35 transition-colors duration-300 motion-reduce:transition-none pointer-events-none">
                    <div className="w-full h-full rounded-[14px] relative">
                        {/* Play button: glass circle that spins in (-90° → 0°) and grows on hover / keyboard focus.
                            Purely visual: the whole card is already the link */}
                        <div aria-hidden className="absolute inset-0 flex items-center justify-center">
                            <div className="size-12 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/25 shadow-[0_8px_24px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.25)] opacity-0 scale-75 -rotate-90 group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-0 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-focus-visible:rotate-0 transition duration-300 ease-out motion-reduce:transition-none">
                                {/* ml-0.5: a triangle looks off-center when centered mathematically */}
                                <Play className="size-5 ml-0.5 text-white fill-white" strokeWidth={1.5} />
                            </div>
                        </div>
                        {/* Shared: position + shape. Only the colors change for #1 */}
                        <div className={`absolute left-3 top-3 px-2 py-0.5 rounded-md text-sm font-bold ${index === 1 ? 'bg-[#fbbf24] text-[#1a1200] border border-transparent' : 'bg-black/60 backdrop-blur-sm border border-amber-400/40 text-[#fbbf24]'}`}>
                            <span>#{index}</span>
                        </div>
                        {/* Media type: same colors as the search results (series = blue, movie = amber) */}
                        <div className={`absolute right-3 top-3 h-6.5 px-1.5 flex items-center gap-1 rounded-md bg-black/60 backdrop-blur-sm border text-[10px] font-bold uppercase tracking-wide ${mediaType === 'tv' ? 'border-blue-300/30 text-blue-300' : 'border-amber-400/30 text-amber-400'}`}>
                            {mediaType === 'tv' ? <Tv className="size-3" strokeWidth={2.4} aria-hidden /> : <Clapperboard className="size-3" strokeWidth={2.4} aria-hidden />}
                            <span>{mediaType === 'tv' ? 'Series' : 'Movie'}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="mt-2 card-footer flex flex-col">
            <h3 className="text-white truncate font-semibold text-sm ml-1 group-hover:text-amber-400">{mediaTitle}</h3>
            <p className="meta-line text-[11px] text-white/60 flex flex-row items-center gap-1 mt-1 ml-1 truncate mr-2">
                {mediaDate && <time dateTime={mediaDate}>{mediaDate}</time>} <span aria-hidden className="size-1 bg-white/60 rounded-full"></span> {mediaGenre}
            </p>
        </div>
    </Link>
    )
}
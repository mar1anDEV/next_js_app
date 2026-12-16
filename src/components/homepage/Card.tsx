import Image from "next/image"
import Link from "next/link"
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
        <Link className="group flex flex-col max-w-45" href={`/watch/${mediaType}/${id}`}>
        <div className="rounded-[14px] border border-white/8 w-full aspect-2/3">
            <div className="w-full h-full relative rounded-[14px] overflow-hidden">
                <div className="img-holder absolute inset-0">
                    <Image loading="lazy" src={`https://image.tmdb.org/t/p/w342${imagePath}`} alt={`${mediaTitle}-TMDB Image`}  fill sizes="(min-width: 1024px) 180px, 45vw" className="object-cover rounded-[14px] transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none"/>
                </div>
                <div className="absolute inset-0 rounded-[14px] bg-black/10 pointer-events-none">
                    <div className="w-full h-full rounded-[14px] relative">
                        {/* Shared: position + shape. Only the colors change for #1 */}
                        <div className={`absolute left-3 top-3 px-2 py-0.5 rounded-md text-sm font-bold ${index === 1 ? 'bg-[#fbbf24] text-[#1a1200] border border-transparent' : 'bg-black/60 backdrop-blur-sm border border-amber-400/40 text-[#fbbf24]'}`}>
                            <span>#{index}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="mt-2 card-footer flex flex-col">
            <h3 className="text-white truncate font-semibold text-sm ml-1">{mediaTitle}</h3>
            <p className="meta-line text-[11px] text-white/60 flex flex-row items-center gap-1 mt-1 ml-1 truncate mr-2">
                {mediaDate} <span className="size-1 bg-white/60 rounded-full"></span> {mediaGenre}
            </p>
        </div>
    </Link>
    )
}
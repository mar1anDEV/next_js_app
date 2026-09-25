import { Play } from "lucide-react"
import Image from "next/image"
export default function WatchPlayer({id,title,runtime,age_restrictor,imageSrc,release_date}:{id:number,title:string,runtime:string,imageSrc:string | undefined,age_restrictor:string,release_date:string}){
    return (
        <div className="aspect-video xl:aspect-auto xl:h-[70dvh] relative md:rounded-2xl">
           <div className="absolute inset-0 rounded-2xl ">
                <Image alt={title} sizes="100vw" className="object-cover object-center rounded-2xl" fill src={imageSrc ?? ""}/>
                <div className="absolute inset-0 bg-black/65 rounded-2xl">
                    <div className="header h-auto rounded-2xl">
                        <div className="flex flex-row h-full w-full bg-linear-to-b from-black via-black/80 to-transparent">
                            <div className="xl:flex-1 w-full h-full">
                                <div className="flex flex-col my-6 ml-4">
                                    <h1 className="text-white xl:text-2xl font-bold">{title}</h1>
                                    <div className="flex flex-row flex-no-wrap items-center gap-1">
                                        <span className="text-white/55 text-xs lg:text-sm">{release_date}</span>
                                        <span className="h-1 w-1 rounded-full bg-white/55"></span>
                                        <span className="text-white/55 text-xs lg:text-sm">{runtime}</span>
                                        <span className="h-1 w-1 rounded-full bg-white/55"></span>
                                        <span className="text-white/55 text-xs lg:text-sm">{age_restrictor}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-2"></div>
                        </div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="p-8 lg:p-12 rounded-full relative cursor-pointer">
                            <div className="absolute inset-0 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center">
                                <Play height={100} width={30} color="orange"/>
                            </div>
                        </div>
                    </div>
                </div>
           </div>
        </div>
    )
}
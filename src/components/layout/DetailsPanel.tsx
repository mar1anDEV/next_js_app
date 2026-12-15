"use client"
import { useState } from "react"
import Pill from "../ui/Pill"
import { Info } from "lucide-react"
import type { Genre } from "@/types/tmdbItem"
const localPanelBtn = [
    {showDisplay: 'Overview',trigger: 'overview'},
    {showDisplay: 'Cast',trigger:'cast'},
    {showDisplay: 'Reviews',trigger:'reviews'},
    {showDisplay: 'More like this',trigger: 'collection'},
    {showDisplay: 'Statistics',trigger: 'deep-stats'},
]

/**
 * Tabbed details panel under the player (Overview, Cast, Reviews, More like this, Statistics):
 * genres, runtime, credits, release, language and budget / revenue / profit.
 */
export default function Panel({description,genre,runtime,budget,revenue,profit,director,writers,staring,release,language,mediaType}:

    {description:string,genre:Genre[],director:any,staring:any,writers:any,runtime:string,budget:string,revenue:string,profit:string,release?:string,language:string,mediaType?: 'movie' | 'tv'}){

    const directorLabel = mediaType === 'tv' ? 'Creator' : 'Director'

    const [activeTab,setActiveTab] = useState("overview")
    const [isInfoActive,setInfoActive] = useState(false)
    return(
        <div className="h-full w-full flex flex-col bg-[#0a0a0a]">
            <div className="row btns w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto flex flex-row gap-4 mt-6">
                {
                    localPanelBtn.map((each_btn)=> (
                        <button onClick={()=>setActiveTab(each_btn.trigger)} key={each_btn.trigger}
                         className={`mr-4 text-[18px] font-semibold text-white py-4 cursor-pointer transition-opacity duration-300 ${
                            each_btn.trigger === activeTab ? 'opacity-100 border-b border-b-amber-400' : 'opacity-50'
                         }`} type="button">
                            <span>{each_btn.showDisplay}</span>
                        </button>
                    ))
                }
            </div>
            <div className="panel border-t border-t-white/10">
                <div className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto h-full mt-6">
                    {activeTab === 'overview' && 
                    <div className="h-full">
                        <div className="flex flex-col md:flex-row h-full gap-4">
                            <div className="flex-2">
                                <div className="column flex flex-col gap-2 ">
                                    <h1 className="text-white text-2xl font-bold">Storyline</h1>
                                    <p className="text-white/55 text-[16px] mt-2">
                                        {description}
                                    </p>
                                    <div className="pills flex gap-2 mt-4">
                                        <span className="text-amber-400 font-bold">Genres:</span>
                                        {
                                            genre.map((g)=> (
                                                <Pill key={g.name}>{g.name}</Pill>
                                            ))
                                        }
                                    </div>
                                    <div className="big-pills grid grid-cols-2 md:flex md:flex-row items-center justify-between gap-2 mt-4 w-full">
                                        <div className="border border-white/10 p-4 bg-white/5 rounded-xl flex flex-col flex-1 gap-2">
                                            <span className="text-white/55 text-sm mt-2">Runtime</span>
                                            <span className="text-white font-bold text-2xl">{runtime}</span>
                                        </div>
                                        {budget !== 'N/A' && (
                                        <div className="border border-white/10 p-4 bg-white/5 rounded-xl flex flex-col flex-2 md:flex-1 gap-2">
                                            <span className="text-white/55 text-sm mt-2">Budget</span>
                                            <span className="text-white font-bold text-2xl">{budget}</span>
                                        </div>
                                        )}
                                        {revenue !== 'N/A' && (
                                        <div className="border border-white/10 p-4 bg-white/5 rounded-xl flex flex-col flex-2 md:flex-1 gap-2">
                                            <div className="flex flex-row gap-0.5 w-full">
                                                <span className="text-white/55 text-sm mt-2">Box office</span>
                                                <div className="relative">
                                                    <Info onMouseLeave={()=> setInfoActive(false)} onMouseEnter={()=> setInfoActive(true)} className="text-white/55 cursor-pointer relative" size={14}></Info>
                                                    <div className={`absolute bg-[#0a0a0a] top-[calc(-100%-1rem)] z-50 min-w-fit ${isInfoActive ? "block":"hidden"}`}>
                                                        <div className="text-nowrap text-sm bg-white/5 p-2 text-white/55 border border-amber-300">z.B Bad/Good bussines, range(1,100%)negative/positive profit</div>
                                                    </div>
                                                </div>

                                            </div>
                                            <div className="flex items-center">
                                                <span className="text-green-400 font-bold text-2xl">{revenue}</span>
                                                <span className="text-white hidden font-bold text-2xl ml-2">{profit}</span>
                                            </div>
                                        </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                               <div className="flex-1">
                                <div className="h-full w-full rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-6 px-4 py-6 justify-center">
                                        <div className="flex flex-col gap-2">
                                            <h1 className="text-amber-400 font-bold text-md">{directorLabel}</h1>
                                            {director.map((d:any)=>(
                                                <span key={d.id} className="text-white/85 text-sm">{d.name}</span>
                                            ))}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <h1 className="text-amber-400 font-bold text-md ">Writers</h1>
                                            {writers.length === 0 ? director.map((d:any)=>(
                                                <span key={d.id} className="text-white/85 text-sm">{d.name}</span>
                                            )) : writers.map((w:any)=>(
                                                <span key={w.id} className="text-white/85 text-sm">{w.name}</span>
                                            ))}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <h1 className="text-amber-400 font-bold text-md">Starring</h1>
                                            <div className="">
                                                {staring.map((s:any, i:number)=>(
                                               <span key={s.id} className="text-white/85 text-sm">{s.name}{i < staring.length - 1 ? ', ' : ''}</span>
                                            ))}
                                            </div>
                                        </div>

                                        <div className="flex w-full gap-12">
                                            <div className="flex flex-col gap-2">
                                                <h1 className="text-amber-400 font-bold text-md">Release</h1>
                                                <span className="text-white/85 text-sm">{release}</span>
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <h1 className="text-amber-400 font-bold text-md">Language</h1>
                                                <span className="text-white/85 text-sm">{language}</span>
                                            </div>
                                        </div>
                                </div>
                            </div> 
                        </div>    
                    </div>}
                    {activeTab === 'cast' && <div className="bg-blue-500 h-40"></div>}
                    {activeTab === 'reviews' && <div className="bg-blue-500 h-40"></div>}
                    {activeTab === 'collection' && <div className="bg-red-500 h-40"></div>}
                    {activeTab === 'deep-stats' && <div className="bg-amber-400 h-40"></div>}
                </div>
            </div>
        </div>
    )
}

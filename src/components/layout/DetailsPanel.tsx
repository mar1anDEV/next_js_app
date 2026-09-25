"use client"
import { useState } from "react"

const localPanelBtn = [
    {showDisplay: 'Overview',trigger: 'overview'},
    {showDisplay: 'Trailers',trigger:'trailer'},
    {showDisplay: 'Cast',trigger:'cast'},
    {showDisplay: 'More like this',trigger: 'collection'},
]

export default function Panel({description,genre}:{description:string,genre:object}){

    const [activeTab,setActiveTab] = useState("overview")

    return(
        <div className="h-full w-full flex flex-col">
            <div className="row btns flex flex-row gap-4 w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto">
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
            <div className="panel h-screen border-t border-t-white/10">
                <div className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto h-full mt-16">
                    {activeTab === 'overview' && 
                    <div className="h-full">
                        <div className="flex md:flex-row h-full">
                            <div className="flex-2">
                                <div className="column flex flex-col">
                                    <h1 className="text-white text-3xl font-bold">Storyline</h1>
                                    <p className="text-white/55 text-xl">
                                        {description}
                                    </p>
                                    <div className="pills flex">
                                        
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1">
                                
                            </div>    
                        </div>    
                    </div>}
                    {activeTab === 'trailer' && <div className="bg-amber-600 h-full"></div>}
                    {activeTab === 'cast' && <div className="bg-blue-500 h-full"></div>}
                    {activeTab === 'collection' && <div className="bg-red-500 h-full"></div>}
                </div>
            </div>
        </div>
    )
}

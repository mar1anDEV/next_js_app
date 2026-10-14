import Pill from "../ui/Pill"
import { Plus, Share2,ArrowRight } from "lucide-react"
import WatchPlayer from "../video/VideoWatch"
interface PlayerSectionProps {
  dataItem: {
    title: string
    release_date?: string
    runtime?: string | number
    age_restrictor?: string
    id: number
  }
}




export default function PlayerSectionDesktop({ dataItem }: PlayerSectionProps) {
  return (
    <div className="bg-[#0a0a0a]">
      <div className="flex flex-col gap-4 md:flex-row w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto transition-all duration-200 mt-8">
        <div className="md:flex-1/3 xl:flex-2 --bg-blue-500">
          {/* player + info */}
          
            <div className="player bg-amber-300 rounded-2xl aspect-square md:h-[70vh] md:w-full">


              {/* <WatchPlayer id_tmdb={dataItem.id}></WatchPlayer> */}
              <div className="w-full h-full flex justify-center items-center uppercase"><span className="h-2.5">video player</span></div>

            </div>
              <div className="flex flex-col py-2 --bg-white mt-4">
                <div className="flex --bg-amber-950 h-full">
                  <div className="flex-2 --bg-red-300">
                      <div className="flex flex-col">
                        <h1 className="text-white text-xl md:text-2xl font-bold">{dataItem.title}</h1>
                        <div className="flex items-center gap-1 text-white/55 text-sm mt-2">
                          <span>{dataItem.release_date}</span>
                          <span className="h-1 w-1 rounded-full bg-white/55"></span>
                          <span>{dataItem.runtime}</span>
                          <span className="h-1 w-1 rounded-full bg-white/55"></span>
                          <span>{dataItem.age_restrictor}</span>
                        </div>
                      </div>
                  </div>
                  <div className="hidden md:block md:flex-1">
                      <div className="flex gap-2 justify-end">

                        
                          <label className="relative text-nowrap outline-0 text-sm rounded-md flex items-center justify-center p-2 md:px-4 bg-white/5 font-bold text-white border border-white/20 transition hover:bg-white/15 cursor-pointer">
                            Select
                            <select name="" id="" className="">

                            </select>
                          
                          </label>
                        
                        
                        
                        <button className="text-nowrap text-sm rounded-md flex items-center justify-center p-2 md:px-4 bg-white/5 font-bold text-white border border-white/20 transition hover:bg-white/15 cursor-pointer">
                          <Plus size={16} className="mr-2"/>
                          Watch later
                        </button>
                        <button className="text-nowrap text-sm rounded-md w-fit flex flex-nowrap items-center justify-center p-2 bg-white/5 font-bold text-white border border-white/20 transition hover:bg-white/15 cursor-pointer">
                          <Share2 size={18} className="mr-2"/>
                          Share
                        </button>
                      </div>
                  </div>
                </div>
                <div className="border-t border-t-white/10 w-full mt-4">
                  <div className="hidden md:flex mt-4 gap-2">
                    
                  </div>
                </div>
              </div>
          
          
        </div>
        <div className="md:flex-1 xl:flex-1 --bg-red-600 w-full min-h-full">
<<<<<<< HEAD
          <div className="--bg-black flex flex-col h-full">
            <div className="wrapper bg-white/5 border border-white/10 rounded-2xl h-[20vh] md:h-full">

            </div>
=======
          <div className="--bg-black flex flex-col bg-white/5 border border-white/10 rounded-2xl h-[20vh] md:h-full p-4">
              <h1 className="text-white text-xl">z.B Trailers</h1>
              <div className="relative h-full bg-amber-400 mt-4">
                <ul className="absolute inset-0 overflow-y-scroll">
                    <li className="p-1 h-20 flex flex-row gap-2 w-full bg-red-400 mt-4">
                      <div className="flex-1 bg-blue-400 rounded-2xl"></div>
                      <div className="flex-2 bg-amber-900"></div>
                    </li>

                    <li className="p-1 h-20 flex flex-row gap-2 w-full bg-red-400 mt-4">
                      <div className="flex-1 bg-blue-400 rounded-2xl"></div>
                      <div className="flex-2 bg-amber-900"></div>
                    </li>

                    <li className="p-1 h-20 flex flex-row gap-2 w-full bg-red-400 mt-4">
                      <div className="flex-1 bg-blue-400 rounded-2xl"></div>
                      <div className="flex-2 bg-amber-900"></div>
                    </li>

                    <li className="p-1 h-20 flex flex-row gap-2 w-full bg-red-400 mt-4">
                      <div className="flex-1 bg-blue-400 rounded-2xl"></div>
                      <div className="flex-2 bg-amber-900"></div>
                    </li>

                    <li className="p-1 h-20 flex flex-row gap-2 w-full bg-red-400 mt-4">
                      <div className="flex-1 bg-blue-400 rounded-2xl"></div>
                      <div className="flex-2 bg-amber-900"></div>
                    </li>

                    <li className="p-1 h-20 flex flex-row gap-2 w-full bg-red-400 mt-4">
                      <div className="flex-1 bg-blue-400 rounded-2xl"></div>
                      <div className="flex-2 bg-amber-900"></div>
                    </li>

                    <li className="p-1 h-20 flex flex-row gap-2 w-full bg-red-400 mt-4">
                      <div className="flex-1 bg-blue-400 rounded-2xl"></div>
                      <div className="flex-2 bg-amber-900"></div>
                    </li>

                    <li className="p-1 h-20 flex flex-row gap-2 w-full bg-red-400 mt-4">
                      <div className="flex-1 bg-blue-400 rounded-2xl"></div>
                      <div className="flex-2 bg-amber-900"></div>
                    </li>

                    <li className="p-1 h-20 flex flex-row gap-2 w-full bg-red-400 mt-4">
                      <div className="flex-1 bg-blue-400 rounded-2xl"></div>
                      <div className="flex-2 bg-amber-900"></div>
                    </li>

                    <li className="p-1 h-20 flex flex-row gap-2 w-full bg-red-400 mt-4">
                      <div className="flex-1 bg-blue-400 rounded-2xl"></div>
                      <div className="flex-2 bg-amber-900"></div>
                    </li>
                    
                </ul>
              </div>
>>>>>>> 8fb57eb76344c5dd5bbb0800c59697b9669ce210
          </div>
        </div>
      </div>
    </div>
  )
}
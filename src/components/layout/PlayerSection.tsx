import { Play, Plus, Star,Film,Share2 } from "lucide-react";
import Pill from "@/components/ui/Pill";
import WatchPlayer from "../video/VideoWatch";
interface PlayerSectionProps {
  dataItem: {
    title: string
    release_date?: string
    runtime?: string | number
    age_restrictor?: string
    id:number
  }
}

export default function PlayerSection({ dataItem }: PlayerSectionProps) {
  console.log(dataItem.id)
  return (
    <div className="bg-[#0a0a0a]">
    <div className="flex w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto mt-4">
      <div className="flex-2 --bg-blue-500">
        <div className="w-full h-full">
          <div className="w-full h-full --bg-black p-2">
            <div className="h-[60vh] w-full bg-amber-500 rounded-xl relative">
              
            </div>
            <div className="flex flex-col mt-4">
              <div className="flex flex-row justify-between items-center">
                <div className="flex flex-col gap-y-2">
                <h1 className="text-white text-2xl font-bold">{dataItem.title}</h1>
                <div className="flex items-center gap-1 text-white/55">
                  <span>{dataItem.release_date}</span>
                  <span className="h-1 w-1 rounded-full bg-white/55"></span>
                  <span>{dataItem.runtime}</span>
                  <span className="h-1 w-1 rounded-full bg-white/55"></span>
                  <span>{dataItem.age_restrictor}</span>
                </div>
              </div>
                <div className="flex flex-nowrap gap-2 w-fit">
                    <button className="text-nowrap text-sm rounded-md flex items-center justify-center p-2 px-4 bg-white/5 font-bold text-white border border-white/20 transition hover:bg-white/15 cursor-pointer">
                      <Plus size={16} className="mr-2"/>
                      Watch later
                    </button>
                    <button className="text-nowrap text-sm rounded-md w-fit flex flex-nowrap items-center justify-center p-2 bg-white/5 font-bold text-white border border-white/20 transition hover:bg-white/15 cursor-pointer">
                      <Share2 size={18} className="mr-2"/>
                      Share
                    </button>
                </div>
              </div>
              <div className="border-t border-t-white/10 w-full mt-4">
                  <div className="flex mt-4 gap-2">
                    <Pill active>Source 1 · 1080p</Pill>
                    <Pill>Source 2 · 720p</Pill>
                    <Pill>Audio: English</Pill>
                    <Pill>Subtitles: Off</Pill>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </div>  
      <div className="flex-1 --bg-red-600 rounded-2xl p-2 border-white/10">
        <div className="w-full h-full rounded-2xl ">
          <div className="w-full h-full bg-white/5 --bg-red-400 p-2 rounded-2xl ">
            <div className="recommand-list px-4 h-full">
              <div className="flex flex-col h-full w-full">
                <div className="flex flex-nowrap w-full justify-between items-center">
                <h1 className="text-white text-[18px] font-bold">
                  Videos
                </h1>
              </div>
              <div className="relative h-full w-full --bg-red-400">
                <div className="absolute inset-0 overflow-y-auto">
                    
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}
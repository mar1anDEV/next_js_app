import { useState,useEffect } from "react"

const localPanelBtn = [
    {showDisplay: 'Overview',trigger: 'overview'},
    {showDisplay: 'Trailers',trigger:'trailer'},
    {showDisplay: 'Cast',trigger:'cast'},
    {showDisplay: 'More like this',trigger: 'collection'},
]

export default function Panel(){

    const[isActiveBtn,setActiveBtn] = useState(0)
    const execute_click = (index:number)=>{
        setActiveBtn(index)
    }

    return(
        <div className="h-full w-full flex flex-col">
            <div className="row btns flex flex-row gap-4 w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto">
                {
                    localPanelBtn.map((each_btn,_index)=> (
                        <button onClick={()=>execute_click(_index)} key={_index}
                         className={`mr-4 text-[18px] font-semibold text-white py-4 cursor-pointer transition-opacity duration-300 opacity-50
                            ${_index === isActiveBtn ? 'border-b-amber-400 border-b opacity-100':''}
                         `} type="button">
                            <span>{each_btn.showDisplay}</span>
                        </button>
                    ))
                }
            </div>
            <div className="panel h-screen border-t border-t-white/10">
                <div className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] mx-auto h-full mt-4">
                    
                    {isActiveBtn === 0 && <div className="bg-amber-400 h-full"></div>}
                    {isActiveBtn === 1 && <div className="bg-amber-600 h-full"></div>}
                    {isActiveBtn === 2 && <div className="bg-blue-500 h-full"></div>}
                    {isActiveBtn === 3 && <div className="bg-red-500 h-full"></div>}
                </div>
            </div>
        </div>
    )
}
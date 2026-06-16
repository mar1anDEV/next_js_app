"use client"
import SearchTabel from '../ui/searchTabel'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClose } from '@fortawesome/free-solid-svg-icons'
import { useEffect, useState } from 'react'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}


function SearchModal({ isOpen, onClose }: SearchModalProps) {

  const [searchQuery, setSearchQuery] = useState('')


  const [isSearchTabelOpen, setSearchTabelOpen] = useState(false)



  useEffect(()=>{
      if(searchQuery.length > 0){
        setSearchTabelOpen(true)
      }
      else if(searchQuery.length == 0){
        setSearchTabelOpen(false)
      }
  
    },[searchQuery])
  
  
    useEffect(()=> {
      if(!isOpen){
        setSearchQuery('')
      }
      
    },[isOpen])
  
    
  
    useEffect(()=>{
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }, [isOpen])


  return (
    <section className={`search-modal absolute top-full left-0 -z-10 right-0 min-h-screen transition-all duration-300 ${isOpen ? 'pointer-events-auto visible bg-black/80' : 'pointer-events-none invisible'}`}>
              <div className="search-container w-[90%] lg:w-[60%] xl:w-[30%] mx-auto mt-4 relative">
                    <div className={`wrapper-search-input relative backdrop-blur-2xl rounded-full bg-white/5 border border-white/10 transition-all duration-300 ${isOpen? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
                      <input
                        value={searchQuery}
                        onChange={(e)=> setSearchQuery(e.target.value)}
                        type="text"
                        placeholder="What are you looking for?"
                        className="w-full p-[0.65rem] ml-4 rounded-full bg-transparent outline-0 text-white placeholder-white/80"
                      >
                      </input>
                      <FontAwesomeIcon onClick={()=> onClose()} icon={faClose} className="text-white/40 cursor-pointer absolute right-4 top-1/2 transform -translate-y-1/2 text-md" />
                    
                    </div>
                    <div className={`absolute left-0 right-0 top-1/3 -z-10 flex flex-col rounded-xl backdrop-blur-2xl  transition-all duration-300 ${isSearchTabelOpen ? 'opacity-100 translate-y-0 border border-white/10 bg-white/5 ' : 'opacity-0 -translate-y-2'}`}>
                      {isSearchTabelOpen && <SearchTabel searchQuery={searchQuery} setTableState={onClose}/>}
                    </div>
                </div>
          </section>
  )
}

export default SearchModal
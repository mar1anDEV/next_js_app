"use client"
import SearchTable from './SearchTable'
import { X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

/**
 * Search overlay under the navbar: input box plus the results table.
 * Clears the query when closed, closes on Escape, and locks page scroll while open.
 */
function SearchModal({ isOpen, onClose }: SearchModalProps) {

  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchTableOpen, setSearchTableOpen] = useState(false)

  useEffect(()=>{
    setSearchTableOpen(searchQuery.length > 0)
  },[searchQuery])

  useEffect(()=> {
    if(!isOpen){
      setSearchQuery('')
    }
  },[isOpen])

  useEffect(()=>{
    const handleKeydown = (e: KeyboardEvent)=>{
      if(e.key === 'Escape'){
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeydown)
    return ()=> document.removeEventListener('keydown', handleKeydown)
  }, [onClose])

  useEffect(()=>{
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return ()=> { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <section className={`search-modal absolute top-full left-0 -z-10 right-0 min-h-screen transition-all duration-300 ${isOpen ? 'pointer-events-auto visible bg-black/80' : 'pointer-events-none invisible'}`}>
      <div className="search-container w-[90%] sm:w-[80%] lg:w-[60%] xl:w-[40%] mx-auto mt-4 relative transition-all duration-300">
        <div className={`wrapper-search-input relative backdrop-blur-2xl rounded-full bg-white/5 border border-white/10 transition-all duration-300 ${isOpen? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
          <input
            value={searchQuery}
            onChange={(e)=> setSearchQuery(e.target.value)}
            type="text"
            aria-label="Search movies and series"
            placeholder="What are you looking for?"
            className="w-full p-[0.65rem] ml-4 rounded-full bg-transparent outline-0 text-white placeholder-white/80"
          />
          <button type="button" aria-label="Close search" onClick={()=> onClose()} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-white/40 hover:text-white/70">
            <X size={18} aria-hidden />
          </button>
        </div>
        <div className={`absolute left-0 right-0 top-1/3 -z-10 rounded-xl backdrop-blur-2xl overflow-hidden transition-all duration-700 ${isSearchTableOpen ? 'opacity-100 translate-y-0 border border-white/10 bg-white/5' : 'opacity-0 -translate-y-2 pointer-events-none'}`} style={{ display: 'grid', gridTemplateRows: isSearchTableOpen ? '1fr' : '0fr' }}>
          <div style={{ overflow: 'hidden' }} className="transition-all duration-700">
            <SearchTable searchQuery={searchQuery} setTableState={onClose}/>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SearchModal
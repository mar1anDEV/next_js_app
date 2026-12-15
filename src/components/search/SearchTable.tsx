"use client"
import { useRouter } from 'next/navigation'
import useSearch from '@/hooks/useSearch'
import { Check_belonging } from '@/utils/searchFilter/checkCollection'
import MediaCardSearchSkeleton from "../media/MediaCardSearchSkeleton"
import MediaCardSearch from "@/components/media/MediaCardSearch"
import {useEffect, useRef, useState } from "react"
import SearchFeedback from "./SearchEmpty"
import { set_integrity } from '@/utils/searchFilter/filterItem'


interface SearchTableProps {
  searchQuery: string,
  setTableState: ()=>void,
}

/**
 * Search results list. Fetches with `useSearch`, puts films from the same collection first,
 * cleans the list with `set_integrity`, and shows skeletons / results / an empty state.
 * Clicking a result opens its watch page and closes the search.
 */
function SearchTable({ searchQuery, setTableState }: SearchTableProps) {
  const { data, isLoading } = useSearch(searchQuery)
  
  const router = useRouter()
  
  
  const contentRef = useRef<HTMLDivElement>(null)

  const [contentHeight, setContentHeight] = useState(0)
  
  const [isCollectionBool,setIsCollectionBool] = useState(false)

  const [isCollection,setCollection] = useState <any[]>([])
  
  const [finalObject, setFinalObject] = useState<any[]>([])

  const dt = data?.results ?? []

    useEffect(()=>{
        const checkBelongingArray = Check_belonging(data?.results ?? [])
        if(checkBelongingArray && checkBelongingArray.length > 1){
          setIsCollectionBool(true)
          setCollection(checkBelongingArray)
        }
        else if(checkBelongingArray && checkBelongingArray.length < 2){
          setIsCollectionBool(false)
          setFinalObject(dt)
        }
        else{
          setIsCollectionBool(false)
          setFinalObject(dt)
        }

    },[data])

    useEffect(()=>{
      if(isCollectionBool && isCollection && isCollection.length > 0){
        const multipleArraysFilter= [...isCollection,...dt]
        setFinalObject(multipleArraysFilter.filter(
          (item,index,self) => self.findIndex(x => x.id === item.id) === index
        ))
      }
    },[isCollectionBool])


  const filteredResults = set_integrity(finalObject ?? [])

    const handleCardClick = (mediaType: string,id: number) => {
    router.push(`/watch/${mediaType}/${id}`)
    setTableState()
  }
  const emptyArray = Array.apply(null,Array(3))

  const showSkeletons = isLoading && filteredResults.length === 0
  const showResults = filteredResults.length >= 1
  const showEmpty = !isLoading && filteredResults.length === 0 && searchQuery.length > 0

  useEffect(() => {
    const el = contentRef.current
    if (!el) return

    const observer = new ResizeObserver(([entry]) => {
      setContentHeight(entry.target.scrollHeight)
    })
    observer.observe(el)

    return () => observer.disconnect()
  }, [])




  return (
      <div className='z-50 flex flex-col transition-all duration-300'>
  <div className="h-[5vh]"></div>
    <div className='transition-all duration-300 p-3'>
        <div
          className="relative flex flex-col overflow-y-auto transition-[height] duration-300 ease-out"
          style={{ height: `min(${contentHeight}px, 60vh)` }}
        >
          <div ref={contentRef}>
              {showResults && (
                <SearchFeedback query={searchQuery} responseLength={filteredResults.length} />
              )}

              <ul className='flex flex-col gap-1 mr-2'>
                {showSkeletons && (
                  emptyArray.map((_, index) => (
                    <li
                      key={index}
                      className="search-item-enter animate-[search-item-in_300ms_ease-out_both]"
                      style={{ animationDelay: `${index * 40}ms` }}
                    >
                      <MediaCardSearchSkeleton/>
                    </li>
                  ))
                )}

                {showResults && (
                  filteredResults.map((item: any, index: number) => (
                    <li
                      key={item.id}
                      className="search-item-enter animate-[search-item-in_300ms_ease-out_both]"
                      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
                    >
                      <MediaCardSearch
                        id={item.id}
                        imagePath={item.poster_path}
                        genres={item.genre_ids}
                        rating={item.vote_average}
                        mediaType={item.media_type}
                        year={item.release_date?.slice(0,4) || item.first_air_date?.slice(0,4)}
                        description={item.overview}
                        title={item.title || item.name}
                        onClickEvent={() => handleCardClick(item.media_type, item.id)}
                      />
                    </li>
                  ))
                )}
              </ul>

              {showEmpty && (
                <SearchFeedback query={searchQuery} responseLength={filteredResults.length} />
              )}
          </div>
        </div>
    </div>
</div>
  )
}

export default SearchTable

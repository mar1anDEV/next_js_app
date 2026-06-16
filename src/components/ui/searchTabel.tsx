"use client"
import Image from "next/image"
import { useRouter } from 'next/navigation'
import useSearch from "@/hooks/useSearch"
import LoaderMediaList from "../ui/loadingMediaList"

import MediaCardSearch from "../media/mediaCards/MediaCardSearch"
interface SearchTabelProps {
  searchQuery: string,
  setTableState: ()=>void,
}

function SearchTabel({ searchQuery, setTableState }: SearchTabelProps) {
  const { data, isLoading, isError } = useSearch(searchQuery)
  const router = useRouter()

  const filteredResults = data?.results.filter((item:any)=> item.poster_path && (item.title || item.name)&& (item.first_air_date || item.release_date) && item.genre_ids.length > 0 && item.overview &&(item.media_type === 'movie' || item.media_type === 'tv'))

  const handleCardClick = (id: number) => {
    router.push(`/watch/${id}`)
    setTableState()
  }
 
  console.log(filteredResults)

  return (
    <div className='z-50 flex flex-col'>
        <div className="h-[5vh]"></div>
      <div className="wrapper p-4 grow">
        <h2 className="text-white text-lg mb-6">{filteredResults?.length == 0 ? `No results for ${searchQuery}`:`Search results for: ${searchQuery}`}</h2>
        
        {isError && <p className="text-white">Error: {isError}</p>}
        <div className={`relative ${filteredResults?.length == 0 ? 'h-0':'h-[50vh] overflow-y-scroll'}`}>
        {isLoading ? <div className="absolute inset-0 flex items-center justify-center">

                <div className="mb-8">
                    <LoaderMediaList/>
                </div>

            </div>: null}
            <ul className="">
          {filteredResults?.map((item) => (

            <MediaCardSearch id={item.id} key={item.id} imagePath={item.poster_path} genres={item.genre_ids} rating={item.vote_average} mediaType={item.media_type} year={item.release_date?.slice(0,4) || item.first_air_date?.slice(0,4)} description={item.overview} title={item.title || item.name} onClickEvent={() => handleCardClick(item.id,)}/>
             
          ))}
        </ul>
        </div>
      </div>
    </div>
  )
}

export default SearchTabel

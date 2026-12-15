import React from 'react'

/**
 * Pulsing placeholder for one search result while results load.
 */
function MediaCardSearchSkeleton() {
  return (
    
        
            <div role="status" className="space-y-8 animate-pulse md:space-y-0 space-x-4 rtl:space-x-reverse flex md:items-center mb-4 h-48">
                <div className="flex items-center justify-center h-48 rounded-base w-[180px] border-2 rounded-md border-white/10 bg-white/5">
                    <svg className="w-11 h-11 text-fg-disabled" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"/></svg>
                </div>
                <div className="w-full flex flex-col py-2">
                    <div className='flex w-full justify-between'>
                        <div className="h-2.5 bg-gray-300 rounded-full w-28 mb-4"></div>
                        <div className='h-2.5 bg-gray-300 rounded-full w-9 mb-4 ml-2'></div>
                    </div>
                    <div className="flex gap-2">
                        <div className='mb-4 h-2.5 bg-gray-300 rounded-full w-9'></div>
                        <div className='mb-4 h-2.5 bg-gray-300 rounded-full w-9'></div>
                    </div>
                    <div className='flex h-2.5 gap-x-2 mb-4'>
                        <div className='w-9 rounded-full bg-gray-300'></div>
                        <div className='w-9 rounded-full bg-gray-300'></div>
                        <div className='w-9 rounded-full bg-gray-300'></div>
                    </div>
                    <div className="h-2 bg-gray-300 rounded-full max-w-full mb-2.5"></div>
                    <div className="h-2 bg-gray-300 rounded-full mb-2.5 max-w-3/4"></div>
                    <div className="h-2 bg-gray-300 rounded-full mb-2.5 max-w-2/4"></div>
                </div>
                <span className="sr-only">Loading...</span>
            </div>
        


  )
}

export default MediaCardSearchSkeleton
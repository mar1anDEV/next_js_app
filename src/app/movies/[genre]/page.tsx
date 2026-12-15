"use client"
import React from 'react'
import { usePathname } from 'next/navigation'
/**
 * Page: /movies/[genre]. Placeholder that shows the genre from the URL.
 */
function MoviesPage() {
  const pathname = usePathname().split("/")[2]
  return (
    <div className='min-h-screen flex justify-center items-center text-white'>{pathname}</div>
  )
}

export default MoviesPage
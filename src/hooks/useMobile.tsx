'use client'

import { useState, useEffect } from 'react'

interface breakPointProp {
  pixels: number
}

/**
 * Tracks whether the window is narrower than `pixels`, updating on resize.
 * Always `false` on the server and the first client render, then corrected in an effect.
 * @param pixels Breakpoint width, e.g. `768`
 */
function useMobile({ pixels }: breakPointProp) {


  const [isMobile, setIsMobile] = useState(false) 

  useEffect(() => {
    
    setIsMobile(window.innerWidth < pixels)
    
    const handleResize = () => {
      setIsMobile(window.innerWidth < pixels)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [pixels])

  return isMobile
}

export default useMobile
import React from 'react'
import type { Metadata } from 'next'

// Personal list: never useful in search results
export const metadata: Metadata = { title: 'Watch later', robots: { index: false, follow: false } }

/**
 * Page: /favorite/[id]. Placeholder, not built yet.
 */
function PageFavorite() {
  return (
    <div>PageFavorite</div>
  )
}

export default PageFavorite
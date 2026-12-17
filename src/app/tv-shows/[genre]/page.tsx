import React from 'react'
import type { Metadata } from 'next'

// Placeholder page: noindex until it has real content (empty pages hurt the site in search)
export const metadata: Metadata = { title: 'TV series', robots: { index: false, follow: true } }

/**
 * Page: /tv-shows/[genre]. Placeholder, not built yet.
 */
function PageSeries() {
  return (
    <div>PageSeries</div>
  )
}

export default PageSeries
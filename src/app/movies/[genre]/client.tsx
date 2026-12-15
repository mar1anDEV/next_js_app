"use client"
import React from 'react'
import { usePathname } from 'next/navigation'
/**
 * Placeholder that prints the current URL path.
 */
function client() {
    const pathname = usePathname()
  return (
    <div>{pathname}</div>
  )
}

export default client
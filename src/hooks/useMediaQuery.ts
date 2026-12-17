'use client'

import { useCallback, useSyncExternalStore } from 'react'

/**
 * Live result of a CSS media query, e.g. `useMediaQuery('(min-width: 768px)')`.
 * Uses `useSyncExternalStore`, so there is no extra render and no setState in an effect.
 * Always `false` on the server, so server and first client render match.
 */
export default function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange) // ← React re-reads the snapshot when the query flips
      return () => mql.removeEventListener('change', onChange)
    },
    [query],
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches, // ← client value
    () => false, // ← server value
  )
}

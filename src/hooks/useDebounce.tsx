import { useState,useEffect } from "react"

/**
 * Returns `value`, but only after it has stopped changing for `delay` ms.
 * Used so search doesn't fire a request on every keystroke.
 * @param value The fast-changing value (e.g. the search input)
 * @param delay Wait time in milliseconds
 */
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

export default useDebounce
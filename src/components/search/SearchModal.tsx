"use client"
import SearchTable from './SearchTable'
import { Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface SearchModalProps {
  onClose: () => void
}

// The blur is on the overlay, not here: the fade-up wrapper would stop it from reaching the page behind
const glass = 'border border-white/10 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'

/**
 * Search overlay that fills the screen below the navbar: input box plus the results panel.
 * The navbars only mount it while search is open, so the query resets by itself on close.
 * Closes on Escape, on a click outside, or when a result is opened.
 */
function SearchModal({ onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const sectionRef = useRef<HTMLElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const hasQuery = searchQuery.trim().length > 0

  // Focus the input on open, give focus back to the search button on close, lock page scroll in between
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null
    inputRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      trigger?.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    // Rotating a phone can cross the md breakpoint, which hides this navbar (and this modal with it).
    // Close then, otherwise the page would stay scroll-locked by something invisible
    const handleResize = () => {
      if (sectionRef.current?.getClientRects().length === 0) onClose()
    }
    document.addEventListener('keydown', handleKeydown)
    window.addEventListener('resize', handleResize)
    return () => {
      document.removeEventListener('keydown', handleKeydown)
      window.removeEventListener('resize', handleResize)
    }
  }, [onClose])

  return (
    <section ref={sectionRef} role="search" onClick={onClose} className="search-modal fixed inset-x-0 top-(--nav-h) bottom-0 bg-black/70 backdrop-blur-2xl backdrop-saturate-150">
      {/* Full-height column: the input keeps its size, the panel takes what's left and scrolls inside.
          pointer-events-none lets clicks beside the panel reach the section, which closes */}
      <div className="pointer-events-none mx-auto flex h-full w-full max-w-3xl flex-col gap-3 p-3 sm:p-6 animate-fade-up motion-reduce:animate-none">
        <div
          onClick={(e) => e.stopPropagation()}
          className={`pointer-events-auto flex shrink-0 items-center rounded-full pl-4 pr-1 transition-colors focus-within:border-amber-400/50 ${glass}`}
        >
          <Search className="size-4.5 shrink-0 text-white/50" aria-hidden />
          {/* text-base: iOS zooms the page when an input is under 16px */}
          <input
            ref={inputRef}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            type="text"
            enterKeyHint="search"
            autoComplete="off"
            aria-label="Search movies and series"
            placeholder="What are you looking for?"
            className="h-12 min-w-0 flex-1 bg-transparent px-3 text-base text-white outline-none placeholder:text-white/50"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-white/60 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-amber-400"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        {hasQuery && (
          <div
            onClick={(e) => e.stopPropagation()}
            className={`pointer-events-auto min-h-0 overflow-y-auto overscroll-contain rounded-2xl p-2 sm:p-3 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent] ${glass}`}
          >
            <SearchTable searchQuery={searchQuery} onSelect={onClose} />
          </div>
        )}
      </div>
    </section>
  )
}

export default SearchModal

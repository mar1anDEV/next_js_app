import { SearchX } from "lucide-react"

interface SearchFeedbackProps {
  query: string
  responseLength: number
}

/**
 * Search status line: a "No results" message when there are none, otherwise "N results for ...".
 */
function SearchFeedback({ query, responseLength }: SearchFeedbackProps) {
  if (responseLength === 0) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center justify-center gap-4 px-4 py-10 text-center sm:py-16"
      >
        <div className="grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-white/5">
          <SearchX size={36} className="text-white/30" />
        </div>
        <h2 className="max-w-full text-lg font-bold text-white wrap-anywhere sm:text-xl">
          No results for <span className="text-amber-400">&ldquo;{query}&rdquo;</span>
        </h2>
        <p className="max-w-sm text-sm text-white/60 leading-relaxed">
          Check the spelling or try a more general title, actor, or show name.
        </p>
      </div>
    )
  }

  return (
    <div role="status" aria-live="polite" className="px-2 py-2 text-sm text-white/60 wrap-anywhere">
      {responseLength} {responseLength === 1 ? 'result' : 'results'} for{' '}
      <span className="text-amber-400">&ldquo;{query}&rdquo;</span>
    </div>
  )
}

export default SearchFeedback

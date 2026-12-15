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
        className="flex flex-col items-center justify-center gap-4 py-16 text-center"
      >
        <div className="grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-white/5">
          <SearchX size={36} className="text-white/30" />
        </div>
        <h2 className="text-xl font-bold text-white">
          No results for <span className="text-yellow-400">&ldquo;{query}&rdquo;</span>
        </h2>
        <p className="max-w-sm text-sm text-white/45 leading-relaxed">
          Check the spelling or try a more general title, actor, or show name.
        </p>
      </div>
    )
  }

  return (
    <div role="status" aria-live="polite" className="px-1 pb-3 text-sm text-white/50">
      {responseLength} {responseLength === 1 ? 'result' : 'results'} for{' '}
      <span className="text-yellow-400">&ldquo;{query}&rdquo;</span>
    </div>
  )
}

export default SearchFeedback

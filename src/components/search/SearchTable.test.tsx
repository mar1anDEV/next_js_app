import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SearchTable from './SearchTable'
import useSearch from '@/hooks/useSearch'

vi.mock('@/hooks/useSearch', () => ({ default: vi.fn() }))

const film = (id: number, title: string) => ({
    id, title, media_type: 'movie', poster_path: '/p.jpg', release_date: '2021-01-01', overview: 'Text',
    vote_average: 8, budget: 1, genres: [{ id: 878, name: 'Science Fiction' }], belongs_to_collection: { id: 1 },
})

const mockSearch = (searchedQuery: string, results?: unknown[], rest = {}) =>
    vi.mocked(useSearch).mockReturnValue({ data: results && { results }, searchedQuery, isSearching: false, isError: false, ...rest })

describe('SearchTable', () => {
    beforeEach(() => vi.clearAllMocks())

    // Regression: switching between two cached searches that both contain a collection kept the old list
    it('replaces the results when the search changes', () => {
        mockSearch('dune', [film(1, 'Dune'), film(2, 'Dune: Part Two')])
        const { rerender } = render(<SearchTable searchQuery="dune" onSelect={() => {}} />)
        expect(screen.getByText('Dune: Part Two')).toBeInTheDocument()

        mockSearch('spider', [film(3, 'Spider-Man'), film(4, 'Spider-Man 2')])
        rerender(<SearchTable searchQuery="spider" onSelect={() => {}} />)
        expect(screen.getByText('Spider-Man 2')).toBeInTheDocument()
        expect(screen.queryByText('Dune: Part Two')).not.toBeInTheDocument()
    })

    it('shows genres and links to the watch page', () => {
        mockSearch('dune', [film(1, 'Dune')])
        render(<SearchTable searchQuery="dune" onSelect={() => {}} />)
        expect(screen.getByText('Science Fiction')).toBeInTheDocument()
        expect(screen.getByRole('link')).toHaveAttribute('href', '/watch/movie/1')
    })

    it('does not say "No results" while still searching', () => {
        mockSearch('', undefined, { isSearching: true })
        render(<SearchTable searchQuery="d" onSelect={() => {}} />)
        expect(screen.queryByText(/No results/)).not.toBeInTheDocument()
    })

    it('shows an error instead of "No results" when the request fails', () => {
        mockSearch('dune', undefined, { isError: true })
        render(<SearchTable searchQuery="dune" onSelect={() => {}} />)
        expect(screen.getByRole('alert')).toBeInTheDocument()
    })
})

import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CarouselClient from './CarouselClient'

// Minimal TMDB-like items: only the fields the carousel reads
const weekItems = [
    { id: 1, media_type: 'movie', title: 'Week Movie', release_date: '2026-01-01', genre_ids: [] },
    { id: 2, media_type: 'tv', name: 'Week Show', first_air_date: '2025-05-05', genre_ids: [] },
]
const dayItems = [
    { id: 3, media_type: 'movie', title: 'Today Movie', release_date: '2026-02-02', genre_ids: [] },
]

const renderCarousel = () =>
    render(
        <CarouselClient
            items={weekItems}
            dayItems={dayItems}
            carouselHeaderTitle="Trending"
            hasButtonGroup
            headingId="trending-heading"
        />
    )

describe('CarouselClient', () => {
    test('renders the title as an h2 with the given id', () => {
        renderCarousel()
        const heading = screen.getByRole('heading', { level: 2, name: 'Trending' })
        expect(heading).toHaveAttribute('id', 'trending-heading')
    })

    test('shows the week list first, with Week pressed', () => {
        renderCarousel()
        expect(screen.getByText('Week Movie')).toBeInTheDocument()
        expect(screen.getByText('Week Show')).toBeInTheDocument()
        expect(screen.queryByText('Today Movie')).not.toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Week' })).toHaveAttribute('aria-pressed', 'true')
        expect(screen.getByRole('button', { name: 'Today' })).toHaveAttribute('aria-pressed', 'false')
    })

    test('clicking Today switches to the day list and back', async () => {
        const user = userEvent.setup()
        renderCarousel()

        await user.click(screen.getByRole('button', { name: 'Today' }))
        expect(screen.getByText('Today Movie')).toBeInTheDocument()
        expect(screen.queryByText('Week Movie')).not.toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Today' })).toHaveAttribute('aria-pressed', 'true')

        await user.click(screen.getByRole('button', { name: 'Week' }))
        expect(screen.getByText('Week Movie')).toBeInTheDocument()
    })

    test('hides the Week/Today toggle when hasButtonGroup is false', () => {
        render(<CarouselClient items={weekItems} carouselHeaderTitle="Popular" hasButtonGroup={false} />)
        expect(screen.queryByRole('button', { name: 'Week' })).not.toBeInTheDocument()
    })

    test('arrow buttons are labelled for screen readers', () => {
        renderCarousel()
        expect(screen.getByRole('button', { name: 'Previous' })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Next' })).toBeInTheDocument()
    })
})

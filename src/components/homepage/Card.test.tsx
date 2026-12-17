import { describe, expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import Card from './Card'

// Default props for one card; each test overrides only what it cares about
const baseProps = {
    index: 3,
    id: 693134,
    imagePath: '/poster.jpg',
    rating: 8.1,
    mediaTitle: 'Dune: Part Two',
    mediaDate: '2024',
    mediaGenre: 'Science Fiction',
    mediaType: 'movie',
}

describe('Card', () => {
    test('links to the watch page for its media type and id', () => {
        render(<Card {...baseProps} />)
        expect(screen.getByRole('link')).toHaveAttribute('href', '/watch/movie/693134')
    })

    test('shows title, rank, year and genre', () => {
        render(<Card {...baseProps} />)
        expect(screen.getByRole('heading', { name: 'Dune: Part Two' })).toBeInTheDocument()
        expect(screen.getByText('#3')).toBeInTheDocument()
        expect(screen.getByText('2024')).toHaveAttribute('dateTime', '2024')
        expect(screen.getByText(/Science Fiction/)).toBeInTheDocument()
    })

    test('poster has a descriptive alt text', () => {
        render(<Card {...baseProps} />)
        expect(screen.getByRole('img')).toHaveAttribute('alt', 'Dune: Part Two movie poster')
    })

    test('badge says Movie for movies', () => {
        render(<Card {...baseProps} />)
        expect(screen.getByText('Movie')).toBeInTheDocument()
        expect(screen.queryByText('Series')).not.toBeInTheDocument()
    })

    test('badge says Series and links to /watch/tv for shows', () => {
        render(<Card {...baseProps} mediaType="tv" mediaTitle="Game of Thrones" id={1399} />)
        expect(screen.getByText('Series')).toBeInTheDocument()
        expect(screen.getByRole('link')).toHaveAttribute('href', '/watch/tv/1399')
        expect(screen.getByRole('img')).toHaveAttribute('alt', 'Game of Thrones series poster')
    })
})

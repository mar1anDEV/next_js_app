import { NextRequest } from "next/server"

const BASE_URL = "https://api.themoviedb.org/3"
const TOKEN = process.env.TMDB_READ_TOKEN

const headers = {
    accept: "application/json",
    Authorization: `Bearer ${TOKEN}`,
}

interface MultiSearchResult {
    id: number
    media_type: string
}

/**
 * GET /api/search?query=...
 * Searches TMDB (movies + shows), then fetches full details for each result so the
 * search UI has genres, budget and `belongs_to_collection`. Runs on the server to keep the token private.
 */
export async function GET(req: NextRequest) {
    const query = req.nextUrl.searchParams.get("query") ?? ""

    if (!TOKEN) {
        return Response.json({ error: "Missing TMDB_READ_TOKEN" }, { status: 500 })
    }
    if (!query) {
        return Response.json({ results: [] })
    }

    const searchRes = await fetch(`${BASE_URL}/search/multi?query=${encodeURIComponent(query)}`, {
        headers,
    })

    if (!searchRes.ok) {
        return Response.json({ error: "Failed to search TMDB" }, { status: searchRes.status })
    }

    const searchData = await searchRes.json()

    const results = await Promise.all(
        (searchData.results as MultiSearchResult[] ?? [])
            .filter((item) => item.media_type === "movie" || item.media_type === "tv")
            .map((item) =>
                fetch(`${BASE_URL}/${item.media_type}/${item.id}`, { headers })
                    .then((res) => res.json())
                    .then((fullData) => ({ ...fullData, media_type: item.media_type }))
            )
    )

    return Response.json({ results })
}

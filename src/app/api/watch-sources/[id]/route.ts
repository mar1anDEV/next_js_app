import { NextRequest } from "next/server"

const BASE_URL = "https://api.watchmode.com/v1"
const API_KEY = process.env.WATCHMODE_API_KEY

/**
 * GET /api/watch-sources/[id]
 * Returns where a title can be streamed, rented or bought (Watchmode API). Cached for 1 hour.
 * Needs `WATCHMODE_API_KEY` in `.env.local`.
 */
export async function GET(_req: NextRequest, ctx: RouteContext<"/api/watch-sources/[id]">) {
    const { id } = await ctx.params

    if (!API_KEY) {
        return Response.json({ error: "Missing WATCHMODE_API_KEY" }, { status: 500 })
    }
    if (!id) {
        return Response.json({ error: "Missing title id" }, { status: 400 })
    }

    const res = await fetch(`${BASE_URL}/title/${id}/sources/?apiKey=${API_KEY}`, {
        next: { revalidate: 3600 },
    })

    if (!res.ok) {
        return Response.json({ error: "Failed to fetch watch sources" }, { status: res.status })
    }

    const data = await res.json()
    return Response.json(data)
}

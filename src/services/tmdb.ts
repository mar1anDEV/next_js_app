const BASE_URL = 'https://api.themoviedb.org/3'

const TOKEN = process.env.NEXT_PUBLIC_TMDB_READ_TOKEN

export async function searchMediaClient (query: string){
    const response = await fetch(`${BASE_URL}/search/multi?query=${encodeURIComponent(query)}&include_adult=false`, {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${TOKEN}`
        },
        next: { revalidate: 3600 }
    })
    if (!response.ok) throw new Error(`Failed to fetch: ${response.status}`)

        
    return response.json()
}
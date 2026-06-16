import {NextRequest, NextResponse} from "next/server";



export async function GET(request: NextRequest){
    const query = request.nextUrl.searchParams.get('query')

    if(!query) return NextResponse.json({results: []})


    const response  = await fetch(`https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(query)}&include_adult=false`, {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${process.env.TMDB_READ_TOKEN}`
        },
        next: { revalidate: 0 }
    })
    if (!response.ok) return NextResponse.json({results: []})
    const data = await response.json()
    return NextResponse.json({results: data.results})
}
interface KeyItem{
    id: number,
    name:string
}


interface KeyWordsParrent{
    keywords?: KeyItem[],
    results?: KeyItem[]
}


export interface Genre{
    id: number,
    name: string
}
interface CastMember{
    id: number,
    name: string,
    known_for_department: string,
}
interface Crew{
    id: number
    name: string,
    job: string,
    department?: string,
    known_for_department: string
}
interface Credits{
    cast: CastMember[],
    crew: Crew[]
}

interface AggregateCrew {
    id: number,
    name: string,
    department: string,
    total_episode_count: number
}
interface AggregateCredits {
    crew: AggregateCrew[]
}

interface Director {
    id: number,
    name: string,
    job: string,
    known_for_department: string
}

interface VideoResult {
    id: string,
    key: string,
    name: string,
    site: string,
    type: string,
    official: boolean,
    size: number,
    published_at: string
}

interface Videos {
    results: VideoResult[]
}
interface EPRuntime {
    runtime: number
}

interface ReleaseDateEntry {
    certification: string
}
interface ReleaseDatesResult {
    iso_3166_1: string,
    release_dates: ReleaseDateEntry[]
}
interface ReleaseDates {
    results: ReleaseDatesResult[]
}

interface ContentRatingsResult {
    iso_3166_1: string,
    rating: string
}
interface ContentRatings {
    results: ContentRatingsResult[]
}

interface BackDrop{
    file_path: string,
    aspect_ratio: number,
    height: number
}
interface PosterIMAGE{
    file_path: string,
    aspect_ratio : number,
    height: number
}
/** Transparent title artwork (PNG). `iso_639_1` is the language of the text in the logo, null = no text. */
interface LogoImage{
    file_path: string,
    aspect_ratio: number,
    iso_639_1: string | null
}
interface BackDrops{
    backdrops: BackDrop[],
    posters: PosterIMAGE[],
    logos?: LogoImage[]

}
export interface TMDBItemResponse {
    imdb_id: string,
    id: number,
    budget:number,
    revenue: number,
    age_restiction?: string
    media_type?: string,
    title?: string,
    original_title?: string,
    original_name:string,
    name?: string,
    tagline: string,
    overview: string,
    poster_path: string,
    backdrop_path: string,
    images: BackDrops,
    release_date?: string,
    first_air_date?: string,
    runtime?: number,
    episode_run_time?: number[],
    /** TV only. */
    number_of_seasons?: number,
    last_episode_to_air?: EPRuntime,
    vote_count: number,
    vote_average: number,
    genres: Genre[],
    credits: Credits,
    /** TV only: cast & crew across every season (requested via `append_to_response`). */
    aggregate_credits?: AggregateCredits,
    created_by?: Director[],
    original_language: string,
    videos?: Videos,
    keywords: KeyWordsParrent,
    release_dates?: ReleaseDates,
    content_ratings?: ContentRatings
}
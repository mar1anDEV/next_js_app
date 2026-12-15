/**
 * Cleans search results: keeps movies/shows that have a poster, title, date, overview, genres,
 * a rating above 3 and a non-zero budget. Sorts by rating unless 2+ results belong to a collection
 * (then the original order is kept so collection films stay together).
 */
export function set_integrity(array:any[]){
    const Items = array.filter((item: any) =>
    item.poster_path &&
    (item.title || item.name) &&
    (item.first_air_date || item.release_date) &&
    item.vote_average > 3 && item.budget !== 0 &&
    item.genres.length > 0 &&
    item.overview &&
    (item.media_type === 'movie'
        || item.media_type === 'tv'
    )
  )

  const hasCollection = array.filter((item:any) => item && item.belongs_to_collection)
    
    if(!hasCollection || hasCollection.length < 2){
        Items.sort((a: any, b: any) => b.vote_average - a.vote_average)
    }

    return Items
}
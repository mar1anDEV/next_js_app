import { movieGenres, seriesGenres } from '@/constants/navigation'



/**
 * Returns the genre links for a navigation menu id.
 * @param prop `mn-mov-01` → movie genres, `mn-tv-01` → series genres, anything else → `[]`
 */
export function fetchLinks (prop: string){
        if(prop === 'mn-mov-01'){
            return movieGenres
        }
        else if (prop === 'mn-tv-01'){
            return seriesGenres
        }
        else {
            return []
        }
}
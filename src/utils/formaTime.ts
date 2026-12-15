/**
 * Formats a runtime in minutes for display.
 * Movies: `148` → `2h 28min`. Shows: `57` → `57min per episode`. A runtime of `0` returns `'0'`.
 * @param runtime Minutes
 * @param media_type `movie` or `tv`
 */
export function formaTime(runtime: number,media_type:string): any {
     if(media_type === 'tv' && runtime !== 0){
        const h = Math.floor(runtime / 60)
        const mins = runtime % 60
        return h > 0 ? `${h}h ${mins}min per episode` : `${mins}min per episode`
     }
     else if (media_type === 'movie' && runtime !== 0){
      const hours = Math.floor(runtime / 60)
      const mins = runtime % 60;
      return runtime === 60 ? `${hours}h`:`${hours}h ${mins}min`
     }
     else return '0'                                                                                                                                                           
  }
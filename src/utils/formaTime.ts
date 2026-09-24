export function formaTime(runtime: number,media_type:string): any {
     if(media_type === 'tv' && runtime !== 0){
        if(runtime > 59){
          const h = Math.floor(runtime / 60)
          const mins = runtime % 60
          return runtime === 60 ? `${h} per episode` : `${h}h ${mins}min per episode`
        }
     }
     else if (media_type === 'movie' && runtime !== 0){
      const hours = Math.floor(runtime / 60)
      const mins = runtime % 60;
      return runtime === 60 ? `${hours}h`:`${hours}h ${mins}min`
     }
     else return '0'                                                                                                                                                           
  }
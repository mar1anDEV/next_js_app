import Client from './client'
import { getMediaDetails } from '@/lib/tmdb'

/**
 * Page: /watch/movie/[id]. Fetches the movie on the server and passes it to `Client`.
 */
async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await getMediaDetails('movie', Number(id))

  return (
    <section className='client-watch'><Client data={data} type='movie' /></section>
  )
}

export default page

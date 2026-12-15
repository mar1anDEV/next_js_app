import Client from './client'
import { getMediaDetails } from '@/lib/tmdb'

/**
 * Page: /watch/tv/[id]. Fetches the show on the server and passes it to `Client`.
 */
async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await getMediaDetails('tv', Number(id))

  return (
    <section className='client-watch'><Client data={data} type='tv' /></section>
  )
}

export default page
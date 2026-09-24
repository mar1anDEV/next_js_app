import Client from './client'
import { getMediaDetails } from '@/lib/tmdb'

async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const data = await getMediaDetails('tv', Number(id))

  return (
    <section className='client-watch'><Client data={data} type='tv' /></section>
  )
}

export default page
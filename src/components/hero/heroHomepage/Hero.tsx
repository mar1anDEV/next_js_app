import { getMediaDetails } from '@/lib/tmdb'
import localContent from '@/data/localContent'
import HeroClient from './HeroClient'

const contentData = localContent[0]

/**
 * Homepage hero (server part): fetches TMDB details for the first title in `localContent`
 * and passes them to `HeroClient`.
 */
export default async function Hero() {
  const data = await getMediaDetails(contentData.type, contentData.tmdbID)

  return (
    <HeroClient
      data={data}
      contentID={contentData.tmdbID}
      contentType={contentData.type}
      contentData={contentData}
    />
  )
}

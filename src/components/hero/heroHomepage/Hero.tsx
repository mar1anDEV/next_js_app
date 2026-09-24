import { getMediaDetails } from '@/lib/tmdb'
import localContent from '@/data/localContent'
import HeroClient from './HeroClient'

const contentData = localContent[0]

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

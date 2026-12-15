'use client'

import HeroDesktop from './HeroDesktop'
import type { TMDBItemResponse } from '@/types/tmdbItem'
import { getCertification } from '@/utils/getCertification'

interface HeroClientProps {
  data: TMDBItemResponse,
  contentID: number,
  contentType: string,
  contentData: {
    type: string
    episodeDuration?: number
    videoID: string
    posterPath?: string
  }
}

/**
 * Turns TMDB details into display-ready strings (title, year, age rating, duration, cast,
 * writers, director...) and renders `HeroDesktop` with them.
 */
export default function HeroClient({ data, contentData }: HeroClientProps) {

  const timeShortContent = (contentData.episodeDuration ?? 0) + ' minutes'
  
  const formatDuration = (fetchedTime: number) => {
    if (fetchedTime <= 60) return `${fetchedTime} minutes`
    const hours = Math.floor(fetchedTime / 60)
    const mins = fetchedTime % 60
    return `${hours}h ${mins}min`
  }

  const sharedProps = {
    contentID: data.id,
    contentPosterPath: `https://image.tmdb.org/t/p/w780${data.poster_path ?? ''}`,
    contentTitle: (contentData.type === 'tv' ? data?.name : data?.title) ?? '',
    contentAge: getCertification(data, contentData.type) ?? '16',
    contentReleaseDate: (contentData.type === 'tv' ? data?.first_air_date?.slice(0, 4) : data?.release_date?.slice(0, 4)) ?? '',
    contentDescription: data?.overview ?? '',
    contentRating: Math.round(data?.vote_average ?? 0),
    contentDuration: contentData.type === 'tv' ? timeShortContent : formatDuration(data?.runtime ?? 0),
    contentStaring: data?.credits?.cast?.map((a) => a.name).slice(0, 3).join(', ') ?? '',
    // TV: `credits` only covers the latest season, so use `aggregate_credits` (whole run),
    // ranked by how many episodes each writer worked on.
    contentWriters:
      (contentData.type === 'tv'
        ? data?.aggregate_credits?.crew
            ?.filter((w) => w.department === 'Writing')
            .sort((a, b) => b.total_episode_count - a.total_episode_count)
            .map((w) => w.name).slice(0, 2).join(', ')
        : '') ||
      data?.credits?.crew?.filter((w) => ['Writer', 'Screenplay', 'Story'].includes(w.job)).map((w) => w.name).slice(0, 2).join(', ') ||
      data?.credits?.crew?.filter((w) => w.department === 'Writing').map((w) => w.name).slice(0, 2).join(', ') ||
      '',
    contentRaterProvider: 'TMDB',
    contentUnderTitle: data?.tagline || (data?.overview?.slice(0, 80) + '....') || '',
    contentDirector:
      contentData.type === 'tv'
        ? data?.created_by?.map((d) => d.name).join(', ') ?? ''
        : data?.credits?.crew?.filter((d) => d.job === 'Director').map((d) => d.name).join(', ') ?? '',
  }

  return <>
     <HeroDesktop {...sharedProps} contentGenre={data?.genres ?? []} contentVideoSrc={contentData.videoID} contentType={contentData.type} contentBG={`https://image.tmdb.org/t/p/original${data.backdrop_path}`} />
  </>
    
  
}
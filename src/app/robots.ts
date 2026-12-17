import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/constants/site'

/**
 * Serves /robots.txt: lets search engines crawl everything except personal pages.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/favorite/'] },
    host: SITE_URL,
  }
}

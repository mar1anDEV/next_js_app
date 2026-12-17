import { appName } from './navigation'

/**
 * Site-wide SEO values used by the metadata in app/layout.tsx and the pages.
 * The name comes from `appName`, so renaming the app there updates titles too.
 */
export const SITE_NAME = appName

/** Default description for pages that don't set their own (search results snippet, link previews). */
export const SITE_DESCRIPTION =
    'Discover trending movies and TV series, browse film collections, and watch trailers. Ratings, cast and details powered by TMDB.'

/**
 * Public URL of the site, used to turn relative image/canonical paths into absolute ones
 * (link previews and canonical URLs need absolute URLs). Set NEXT_PUBLIC_SITE_URL when deployed.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

/** TMDB image URL helper for metadata (Open Graph images). */
export const tmdbImage = (path: string | null | undefined, size = 'w780') =>
    path ? `https://image.tmdb.org/t/p/${size}${path}` : undefined

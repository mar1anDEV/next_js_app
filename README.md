# MovieApp

A movie & TV discovery app built with the Next.js App Router and the [TMDB API](https://www.themoviedb.org/).
Browse trending / top‑rated titles, search across movies and shows, and open a detail/watch view.

> **Status: work in progress.** The home page, search, and the movie/TV watch routes work.
> Genre browsing and the watch‑later list are scaffolded but not yet implemented — see [Roadmap](#roadmap).
>
> For the architecture modernization plan (Next 16, drop styled‑components, RSC‑first, testing/CI),
> see [`MIGRATION.md`](./MIGRATION.md).

---

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 15 (App Router, React Server Components) |
| UI runtime | React 19 + React Compiler (`babel-plugin-react-compiler`) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4, with styled‑components for a few widgets and a small global stylesheet |
| Data fetching | Server: `fetch` in `lib/tmdb.ts` · Client: TanStack Query (`@tanstack/react-query`) |
| Carousels | `swiper` |
| Video | `hls.js` (HLS playback in the hero / watch view) |
| Icons | `lucide-react` and `@fortawesome/*` |
| Data source | TMDB REST API v3 |

---

## Getting started

### Prerequisites

- **Node.js 18.18+** (20 LTS or newer recommended)
- A **TMDB API Read Access Token** — create a free account, then
  **Settings → API → API Read Access Token** (the long `eyJ...` bearer token, *not* the v3 API key).

### Setup

```bash
git clone https://github.com/mar1anDEV/movie-app-nextJS.git
cd movie-app-nextJS
npm install
cp .env.example .env        # then paste your token into .env
npm run dev                  # http://localhost:3000
```

### Environment variables

| Variable | Required | Notes |
|---|---|---|
| `TMDB_READ_TOKEN` | yes | TMDB API Read Access Token. **Server‑only** — never prefix with `NEXT_PUBLIC_`; all TMDB calls go through server code or the `/api/search` route. |

`.env` is git‑ignored. `.env.example` documents the required keys without values and **is** committed.

> ⚠️ An earlier version of this repo committed a token in source. If you forked/cloned before that
> was cleaned up, **rotate your TMDB token** — old commits still contain the leaked value.

---

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server (hot reload) |
| `npm run build` | Production build (`tsc` type‑check runs; ESLint is skipped here — run it separately) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint over the project |

---

## Project structure

```
src/
  app/                      # routes (App Router)
    page.tsx                #   /                     home + hero
    movies/[genre]/         #   /movies/:genre        (scaffold)
    tv-shows/[genre]/       #   /tv-shows/:genre      (scaffold)
    favorite/[id]/          #   /favorite/:id         (scaffold)
    watch/movie/[id]/       #   /watch/movie/:id      page.tsx + client.tsx
    watch/tv/[id]/          #   /watch/tv/:id         page.tsx + client.tsx
    api/search/route.ts     #   GET /api/search?query=…  server proxy to TMDB
    layout.tsx  not-found.tsx
  components/
    layout/                 # ClientLayout, Navbar, NavbarDesktop, NavbarMobile, Footer
    hero/                   # Hero, HeroClient, HeroDesktop, HeroReusable, Banner …
    carousel/               # MediaCarousel(Top) + MediaCarousel(Top)Row
    media/                  # MediaCard, MediaCardTop, MediaCardSearch, skeletons
    search/                 # SearchModal, SearchTable, SearchEmpty
    video/                  # VideoPlayer (hls.js)
    ui/                     # Pill, Hamburger, VolumeButton, Loader, StarRating …
  hooks/                    # useSearch, useDebounce, useMobile
  lib/                      # tmdb.ts (server fetchers), registry.tsx (styled-components SSR)
  providers/                # Providers.tsx (React Query)
  data/                     # localContent.ts (hero content config)
  constants/                # navigation.ts (nav + genre link data)
  types/                    # tmdb.ts
  utils/                    # formatRating, formatTime, formatVote, genreMap, fetchLinks
  styles/                   # globals.css, card.css, carousel.css, scroll.css, fonts.css
```

### Conventions

- **Files:** components `PascalCase.tsx` (filename = component name); hooks `useThing.ts`;
  utils/lib/data `camelCase.ts`. Next.js special files stay lowercase (`page`, `layout`, `route`).
- **Imports:** use the `@/…` alias for anything outside the current folder; `./x` only for siblings.
- **Data:** server components call `lib/tmdb.ts` directly; client code uses `useSearch` (React Query)
  which hits `/api/search` so the token never reaches the browser.

---

## Architecture notes

- **TMDB access is server‑only.** `lib/tmdb.ts` reads `TMDB_READ_TOKEN` and is imported only by
  server components and the `/api/search` route handler. The search box calls `/api/search`, not TMDB.
- **Home page** is statically generated with a 1‑day revalidate; its hero title is configured in
  `data/localContent.ts`.
- **Hero** renders an HLS video background on desktop and a poster image on mobile
  (`useMobile` — note the hydration caveat in [Known limitations](#known-limitations)).
- **Styling** is Tailwind‑first. `styled-components` is used only by `Hamburger`, `VolumeButton`,
  and `Loader`; `lib/registry.tsx` handles its SSR.

---

## Roadmap

### Needed for a complete app

- [ ] **Genre browsing** — implement `/movies/[genre]` and `/tv-shows/[genre]`: slug → genre id →
      `/discover/{movie|tv}?with_genres=…`, with pagination or infinite scroll.
- [ ] **Watch‑later list** — a `useWatchlist` hook backed by `localStorage` (store `{id, media_type}`
      only, re‑fetch details on render); wire up `/favorite`.
- [ ] **Real TMDB types** — replace the partial `types/tmdb.ts`; list vs. detail endpoints differ
      (`genre_ids: number[]` vs `genres: {id,name}[]`).
- [ ] **`lib/tmdb.ts` hardening** — request timeout, one retry on 429/5xx, typed responses (drop `any`).
- [ ] **Route UX files** — `loading.tsx` (wire the existing skeletons via Suspense), `error.tsx` per
      segment, `global-error.tsx`.
- [ ] **Dynamic metadata** — `generateMetadata` on detail/watch pages (title, description, OG image
      from the backdrop). Add `app/sitemap.ts` and `app/robots.ts`.
- [ ] **Rate‑limit `/api/search`** — it's an open proxy to TMDB (in‑memory limiter or `@upstash/ratelimit`).
- [ ] **Param validation** — `Number(id)` can be `NaN`; unknown genre slugs should `notFound()`.
- [ ] **`.env.example`** committed; host env vars configured (Vercel etc.).
- [ ] Decide what `/watch/*` actually plays (own clips, YouTube trailer via `TrailerModal`, or drop it).

### Quality / infra

- [ ] **README** ✅ (this file) · fill in screenshots
- [ ] **Prettier** config for consistent formatting
- [ ] **Tests** — unit for `utils/*`; React Testing Library for a few components;
      one Playwright e2e (search → result → watch)
- [ ] **CI** — GitHub Actions: `tsc`, `lint`, `build`, tests on every PR
- [ ] **husky + lint-staged** pre‑commit hook
- [ ] Meaningful commit messages

### Nice to have

- [ ] **Detail pages** separate from watch pages (`/movie/[id]`, `/tv/[id]`) with cast, similar titles,
      season/episode list for TV
- [ ] **Filters & sort** on genre pages (year, rating, popularity, language)
- [ ] **Person pages** (`/person/[id]`) — filmography via `/person/{id}/combined_credits`
- [ ] **Trailers** surfaced on cards / detail views (you already have `TrailerModal`)
- [ ] **Recently viewed** and **recent searches** (localStorage)
- [ ] **Command‑palette search** (⌘K) with keyboard nav
- [ ] **Skeleton‑everywhere** loading with `next/image` blur placeholders (`blurDataURL`)
- [ ] **PWA** — installable, offline shell, cached poster images
- [ ] **i18n** — TMDB supports `language=` and `region=` params
- [ ] **Theming** — light/dark toggle (currently dark‑only)
- [ ] **Optional accounts** — Auth.js + a database (Supabase/Postgres) for cross‑device watchlists;
      only add a *TMDB* session if you want saves to sync to users' themoviedb.org accounts
- [ ] **Analytics** — Vercel Analytics or Plausible
- [ ] **Accessibility pass** — focus trap + focus return on the search modal, `prefers-reduced-motion`,
      keyboard access for carousels, contrast audit
- [ ] **Perf** — `sizes` on every `next/image` `fill`; consolidate to one icon library
      (`lucide-react` **and** FontAwesome **and** swiper is a lot of JS)
- [ ] **Error tracking** — Sentry

---

## Known limitations

- `npm run build` skips ESLint (`eslint.ignoreDuringBuilds`); run `npm run lint` — there are
  pre‑existing warnings (`setState` in effects, some `any`, unescaped entities, `<img>` vs `<Image>`).
- `useMobile` returns `false` on first render then updates after mount → possible hydration flash;
  prefer a CSS‑only responsive approach where you can.
- `ClientLayout` renders `<body>` keyed by pathname, which remounts the tree on navigation.
- A few components under `components/hero` and `components/ui` (`BannerCustom`, `HeroTest`,
  `ScrollToTop`) are unfinished experiments, excluded from type‑checking in `tsconfig.json`.

---

## Attribution

This product uses the TMDB API but is **not endorsed or certified by TMDB**.
Data and images © [The Movie Database (TMDB)](https://www.themoviedb.org/).

## License

No license specified yet — add one (`MIT` is a common choice) before sharing or accepting contributions.

# Modernization plan — bringing MovieApp to 2026 standards

## Verdict

**No ground-up rebuild.** The foundation is already current: Next.js App Router, React 19,
React Server Components, Tailwind v4, the React Compiler. Starting over would only throw away
the working TMDB integration, hero, search, and carousels.

**A major refactor is needed** — "rebuild the skeleton, keep the features." The issues are
outdated *patterns* and missing *infrastructure*, not an outdated stack.

> This document was written against knowledge current to **early 2026**. Verify exact Next.js 16
> feature status (PPR, `use cache`, typed routes), tooling versions, and API signatures against the
> live docs before implementing.

---

## Current state (baseline)

- Next.js `^15.1.0` (running 15.5) — **but** `eslint-config-next@16.2.6` is installed (mismatch).
- React 19.2 + `babel-plugin-react-compiler@1.0.0`.
- Tailwind v4 **plus** styled-components v6 **plus** 6 hand-written CSS files.
- Data: `lib/tmdb.ts` (server `fetch`) + TanStack Query on the client via `/api/search`.
- `tsc --noEmit` is clean; `next build` passes (ESLint skipped during build).
- `useMobile`, `ClientLayout`, and 3 excluded experiment files are known problem spots.

---

## Already fine — leave alone

- Next.js App Router + RSC model
- React 19 + React Compiler
- Tailwind v4 with `@theme`
- TanStack Query for client-side data
- TMDB as the data source; Next.js as the framework (no reason to move to Remix / TanStack Start / Astro)

---

## ⚠ MAJOR changes

### M1 — Rebuild the layout / routing shell

**Problem:** `components/layout/ClientLayout.tsx` renders `<body>` inside a client component
keyed by `pathname` (`<body key={pathname}>`), remounting the entire tree on every navigation.

**Target:**
- `<html>` / `<body>` live in the **server** `app/layout.tsx`.
- A thin client `Providers` wrapper (React Query, styled-components registry *if still needed*)
  around `{children}` only — no `<body>`, no pathname key.
- Navbar / Footer rendered in the server layout; only their interactive bits are client islands.

**Files:** `app/layout.tsx`, `components/layout/ClientLayout.tsx` (delete or gut),
`providers/Providers.tsx`, `components/layout/Navbar*.tsx`, `components/layout/Footer.tsx`.

**Effort:** ~half a day.

---

### M2 — Rebuild the data layer

**Problem:** two fetching styles, `any` everywhere, `types/tmdb.ts` doesn't match the API
(list endpoints return `genre_ids: number[]`, detail endpoints return `genres: {id,name}[]`),
ad-hoc `next: { revalidate }` per call, no error/timeout/retry.

**Target:**
- One typed module. Generate TMDB types from their OpenAPI spec **or** hand-write the ~10 shapes
  actually used. Delete every `any` in `lib/`, `hooks/`, `app/**`.
- `tmdbFetch` gains: `AbortSignal` timeout, one retry on 429/5xx, typed generics.
- Adopt Next caching directives (`"use cache"`, `cacheLife`, `cacheTag`) instead of scattered
  `revalidate` numbers — once confirmed stable in your Next version.
- Mutations (watchlist add/remove) use **React 19 Actions** (`useActionState` / form actions),
  not bespoke click handlers.

**Files:** `lib/tmdb.ts`, `types/tmdb.ts`, `hooks/useSearch.tsx`, `app/api/search/route.ts`,
all server components that call `lib/tmdb`.

**Effort:** ~1 day.

---

### M3 — Collapse to Tailwind-only styling

**Problem:** Tailwind v4 + styled-components + `styles/{globals,card,carousel,scroll,fonts,index}.css`,
with rules duplicated across files. styled-components v6 fights RSC / React 19 / the React Compiler,
forces `'use client'`, and needs the `lib/registry.tsx` SSR hack.

**Target:**
- Convert `components/ui/{Hamburger,VolumeButton,Loader}.tsx` (the only styled-components users)
  to Tailwind.
- Delete `lib/registry.tsx`, remove `styled-components` + `@types` from `package.json`.
- Merge the CSS files into **one** `styles/globals.css` (keep `@theme`, the `.brand`/`.nav-text`
  helpers, the spinner keyframes). Delete `card.css`, `carousel.css`, `index.css`, `scroll.css`,
  `fonts.css` — fold anything still used into `globals.css` or Tailwind utilities.
- Drop the Google Fonts `@import` (you already load fonts via `next/font` in `layout.tsx`).

**Files:** the 3 UI components, `lib/registry.tsx`, `src/styles/*`, `package.json`,
`components/layout/Navbar*.tsx` (they import `fonts.css`).

**Effort:** ~half a day.

---

### M4 — Server Components by default; shrink client islands

**Problem:** the hero chain, both navbars, carousels, etc. are `'use client'` top to bottom,
shipping unnecessary JS.

**Target:** RSC-first. Client islands only where there's real interactivity:
- search input + results (`SearchModal`, `SearchTable`)
- mobile menu toggle (`NavbarMobile` — split the toggle out)
- hero volume toggle (`VolumeButton`)
- the HLS `VideoPlayer`
Everything else (layout markup, static hero content, card markup, footer) becomes server.

**Files:** `components/hero/*`, `components/layout/*`, `components/carousel/*`, `components/media/*`.

**Effort:** ~1 day (overlaps with M1/M3).

---

### M5 — Replace `useMobile` with CSS

**Problem:** `hooks/useMobile.tsx` returns `false` on first render then flips after mount →
hydration flash (hero swaps poster ↔ video after paint).

**Target:** decide video-vs-poster in CSS — Tailwind responsive utilities or container queries
(native in Tailwind v4). Render both, toggle visibility with `md:hidden` / `hidden md:block`.
Delete `useMobile` (also used by `HeroDesktop`, `HeroClient`, `MediaCardSearch`).

**Effort:** ~2 hours.

---

### M6 — Next.js 15 → 16

**Problem:** `next@^15.1.0` vs `eslint-config-next@16.2.6`. You already hit the async
`params` / `searchParams` requirement.

**Target:** upgrade the `next` line deliberately, run `npx @next/codemod@latest`, re-check
`next.config.ts` (image config, `allowedDevOrigins`), re-run the full verification.

**Effort:** ~half a day incl. fixing fallout.

---

## Standard additions (not rebuilds — just missing)

- [ ] **Route boundaries:** `loading.tsx` per segment (Suspense + existing skeletons),
      `error.tsx` per segment, `app/global-error.tsx`
- [ ] **Metadata:** `generateMetadata` on detail/watch pages (OG image from the backdrop),
      `app/sitemap.ts`, `app/robots.ts`
- [ ] **Genre pages:** implement `/movies/[genre]` + `/tv-shows/[genre]` with `/discover` +
      pagination or infinite scroll (they're stubs today)
- [ ] **Watch-later list:** `useWatchlist` over `localStorage` (store `{id, media_type}` only),
      wire `/favorite`
- [ ] **Param validation:** guard `Number(id)` → `NaN`; unknown genre slug → `notFound()`
- [ ] **Rate-limit `/api/search`** (open TMDB proxy) — in-memory or `@upstash/ratelimit`
- [ ] **Testing:** Vitest (unit — start with `utils/*`) + Playwright (one e2e: search → result → watch)
- [ ] **CI:** GitHub Actions — typecheck + lint + build + tests on every PR
- [ ] **Formatting:** Prettier, or **Biome** (lint + format in one, fast)
- [ ] **Pre-commit:** husky + lint-staged
- [ ] **Security headers / CSP** in `next.config.ts`
- [ ] **Observability:** Sentry (or similar) + Web Vitals (track INP, not FID)
- [ ] **`.env.example`** ✅ committed · set host env vars (Vercel etc.)
- [ ] Meaningful commit messages (history is currently `m`, `commit`)

---

## 2026 flourishes (nice to have)

- [ ] **Partial Prerendering (PPR)** — static shell + streamed dynamic content
- [ ] **View Transitions** — Netflix-style cross-fade on navigation (React `<ViewTransition>` /
      CSS view transitions)
- [ ] **`next/image` `blurDataURL`** placeholders; `sizes` on every `fill` image
- [ ] **Typed routes** (stable in Next 16)
- [ ] **Detail pages** distinct from watch pages (`/movie/[id]`, `/tv/[id]`) — cast, similar titles,
      season/episode list
- [ ] **Filters & sort** on genre pages (year, rating, popularity, language)
- [ ] **Person pages** (`/person/[id]`) via `/person/{id}/combined_credits`
- [ ] **Command-palette search** (⌘K) with keyboard nav
- [ ] **Recently viewed** + **recent searches** (localStorage)
- [ ] **PWA** — installable, offline shell, cached posters
- [ ] **i18n** — TMDB `language=` / `region=` params
- [ ] **Light/dark toggle** (currently dark-only)
- [ ] **Optional accounts** — Auth.js + a database (Supabase/Postgres) for cross-device watchlists;
      add a *TMDB* session only if saves should sync to users' themoviedb.org accounts
- [ ] **One icon library** — currently ships `lucide-react` **and** FontAwesome **and** swiper
- [ ] **Accessibility pass** — focus trap + focus return on the search modal,
      `prefers-reduced-motion`, keyboard access for carousels, contrast audit

---

## Sequencing

| Phase | Work | Why first |
|---|---|---|
| **1** | M6 (Next 16) → M3 (styling collapse) → M5 (drop `useMobile`) | Clears the deck; removes styled-components before touching components |
| **2** | M1 (layout shell) → M2 (data layer) → M4 (RSC-ify) | The architecture core — do these together |
| **3** | Route boundaries + metadata + genre pages + watchlist | Feature completeness |
| **4** | Vitest / Playwright + CI + Biome/Prettier + husky | Lock it in so it can't regress |
| **5** | Flourishes as time allows | — |

Phases 1–2 are the real work — a few focused days. Everything after is incremental and shippable
one PR at a time.

---

## Verification (run after every phase)

```bash
npx tsc --noEmit          # must be clean
npm run lint              # no new errors
npm run build             # must pass
npm run dev               # smoke: / , /movies/<genre> , /watch/movie/<id> ,
                          #        /watch/tv/<id> , /api/search?query=matrix , 404
```

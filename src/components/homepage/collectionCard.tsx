import Link from 'next/link'
import type { CSSProperties } from 'react'
import Image from 'next/image'
interface CardTheme {
    tint: string    // gradient start, fades to #141414 at 75%
    back: string    // back poster
    middle: string  // middle poster
    between: string // extra poster for 4-card stacks (between middle and front)
    front: string   // front poster
}

// One theme per grid position: 1st card, 2nd card, 3rd card, 4th card.
const CARD_THEMES: CardTheme[] = [
    { tint: '#4a3416', back: '#6a4a1e', middle: '#4c3516', between: '#3e2b12', front: '#30210e' }, // amber
    { tint: '#24301c', back: '#3a4a2a', middle: '#2c3820', between: '#25301b', front: '#1e2816' }, // green
    { tint: '#3a2a20', back: '#4a3628', middle: '#2e2620', between: '#28201b', front: '#221a16' }, // brown
    { tint: '#4a2a14', back: '#6a3a18', middle: '#4a2a12', between: '#3c220f', front: '#2e1a0c' }, // rust
]

/**
 * Picks the theme colors for a stack of 2, 3 or 4 posters (back poster first).
 */
function posterColors(theme: CardTheme, size: number) {
    if (size === 2) return [theme.back, theme.front]
    if (size === 3) return [theme.back, theme.middle, theme.front]
    return [theme.back, theme.middle, theme.between, theme.front]
}

interface CollectionCardTypes {
    themeIndex: number,
    collectionId: number,
    collectionLength: number,
    collectionTitle: string,
    fcollectionDate?: number,   // year of the first film
    lcollectionDate?: number,   // year of the latest film
    collectionBgImagePath: string[],
    collectionBackdropPath?: string | null, // TEST: collection's own backdrop behind the card
    cardDescription?: string
}

// One layout per stack size (back card first, front card last).
// Class names are written out in full so Tailwind can find them.
// Colors come from the card's theme (inline style), not from these classes.
const STACK_LAYOUTS: Record<number, string[]> = {
    2: [
        '-rotate-6 group-hover:-rotate-10 group-hover:-translate-x-2',
        'rotate-6 group-hover:rotate-10 group-hover:translate-x-2',
    ],
    3: [
        '-rotate-8 group-hover:-rotate-12 group-hover:-translate-x-2',
        'rotate-0 group-hover:-translate-y-1.5',
        'rotate-8 group-hover:rotate-12 group-hover:translate-x-2',
    ],
    4: [
        '-rotate-12 group-hover:-rotate-16 group-hover:-translate-x-3',
        '-rotate-4 group-hover:-rotate-6 group-hover:-translate-x-1 group-hover:-translate-y-1',
        'rotate-4 group-hover:rotate-6 group-hover:translate-x-1 group-hover:-translate-y-1',
        'rotate-12 group-hover:rotate-16 group-hover:translate-x-3',
    ],
}



const MIN_STACK = 2
const MAX_STACK = 4


/**
 * One collection card: themed gradient, optional backdrop, a fanned stack of 2–4 film posters
 * (pinned right) and the title + film count. Links to /collections/[id].
 * Trailing "Collection", "Prequel" and "(...)" are stripped from the displayed title.
 */
function collectionCard({themeIndex,collectionId,collectionLength,collectionTitle,collectionBgImagePath,collectionBackdropPath,fcollectionDate,lcollectionDate}: CollectionCardTypes) {
    // Clamp to 2–4 cards so we always land on a layout that exists.
    const stackSize = Math.min(Math.max(collectionLength, MIN_STACK), MAX_STACK)
    const stack = STACK_LAYOUTS[stackSize]

    // % wraps around, so a 5th card would reuse the 1st theme instead of crashing.
    const theme = CARD_THEMES[themeIndex % CARD_THEMES.length]
    const colors = posterColors(theme, stackSize)
    return (
    // @container: the stack and title size themselves from the CARD's width (cqw), not the screen's,
    // so the card looks right in a 4-col grid, a 2-col grid and the phone row alike
    <Link href={`/collections/${collectionId}`} className='collection-card @container block h-full min-h-54 2xl:min-h-60 rounded-2xl relative overflow-hidden group border border-white/10 focus-visible:outline-2 focus-visible:outline-amber-400'>
        <div className='bg-layer absolute inset-0 bg-[#141414]'></div>
        <div
            className='glow-layer absolute inset-0 bg-linear-135 from-(--tint) to-[#141414] to-75%'
            style={{ '--tint': theme.tint } as CSSProperties}
        ></div>
        {/* TEST: collection backdrop, faded so the tint and text stay readable */}
        {collectionBackdropPath && (
            <Image
                src={collectionBackdropPath}
                alt=''
                fill
                unoptimized // TEST: Next's optimizer timed out (504) on these backdrops; load straight from TMDB
                className='object-cover opacity-25'
            />
        )}
        {/* Frosted glass: blurs everything behind it (tint + backdrop), with a faint white wash and a top highlight */}
        <div className='glass-layer absolute inset-0 backdrop-blur-[3px] scale-110 bg-white/2 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'></div>
        <div className='content-layer relative h-full p-4'>
            <div className='flex flex-col h-full'>
                <div className='flex flex-row flex-1 min-h-0'>
                    <div className='flex-1'>
                        {/* A label, not a heading: the title below is the card's heading */}
                        <p className='text-xs font-bold uppercase tracking-[2px] text-amber-400'>Collection</p>
                    </div>
                    {/* Stack is pinned to the right edge and centered vertically in the area ABOVE the title
                        (bottom-12), so a wide 4-poster fan never dips into the title line.
                        --pw = poster width: 27% of the card, between 68px and 96px. The overlap (75% of a poster)
                        and the right offset follow it, so the whole stack scales as one piece */}
                    <div aria-hidden className='absolute top-0 bottom-12 right-[8cqw] flex items-center justify-end [--pw:clamp(4.25rem,27cqw,6rem)] -space-x-[calc(var(--pw)*0.75)]'>
                        {stack.map((layout, i) => (
                            <div key={i}
                                style={{ backgroundColor: colors[i] }}
                                className={`relative shrink-0 w-(--pw) aspect-2/3 rounded-lg origin-bottom shadow-[-6px_6px_16px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out motion-reduce:transition-none ${layout}`}>
                                {/* No poster from TMDB: the themed colour block stays as a placeholder */}
                                {collectionBgImagePath[i] && (
                                    <Image
                                        src={collectionBgImagePath[i]}
                                        alt=''
                                        fill
                                        sizes='96px'
                                        loading='lazy'
                                        className='object-cover rounded-lg border-0 outline-none'
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
                <div className='card-footer relative z-10 flex flex-col shrink-0 pt-2 max-w-[55%]'>
                    <h3 title={collectionTitle} className='text-lg @[20rem]:text-xl font-bold text-white line-clamp-2 leading-tight'>{collectionTitle.replace(/(\s+(Collections?|Prequels?|\([^)]*\)))+$/i, '')}</h3>
                    <p className='flex items-center gap-1 text-sm text-white/60'>
                        {collectionLength} <span className=''>films</span>
                        {fcollectionDate && (
                            <>
                                <span className='size-1 rounded-full bg-white/45'></span>
                                {/* One year if both are the same, otherwise "2021–2024" (en dash) */}
                                {fcollectionDate === lcollectionDate ? fcollectionDate : `${fcollectionDate}–${lcollectionDate}`}
                            </>
                        )}
                    </p>
                </div>
            </div>
        </div>
    </Link>
  )
}

export default collectionCard
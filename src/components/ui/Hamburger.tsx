type HamburgerProps = {
  isOpen: boolean
  /** id of the menu this button opens (for aria-controls). */
  controls: string
  onClick: () => void
}

/** One bar of the icon; position/rotation classes are added per bar. */
const bar = 'absolute left-0 h-0.5 w-full rounded-full bg-amber-400 transition-all duration-300 ease-out'

/**
 * Animated menu button: three thin bars that morph into an X when open.
 * A real <button> with aria-expanded, so screen readers announce "menu, expanded/collapsed".
 */
export default function Hamburger({ isOpen, controls, onClick }: HamburgerProps) {
  return (
    <button
      type='button'
      onClick={onClick}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      aria-controls={controls}
      className='grid size-11 place-items-center rounded-full transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-amber-400 cursor-pointer'
    >
      <span aria-hidden className='relative block h-3.5 w-5.5'>
        {/* top bar: slides to the middle and turns 45° */}
        <span className={`${bar} ${isOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'}`} />
        {/* middle bar: shrinks away */}
        <span className={`${bar} top-1/2 -translate-y-1/2 ${isOpen ? 'scale-x-0 opacity-0' : ''}`} />
        {/* bottom bar: slides to the middle and turns -45° */}
        <span className={`${bar} ${isOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'top-full -translate-y-full'}`} />
      </span>
    </button>
  )
}

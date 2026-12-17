"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import {
  Bookmark, ChevronLeft, ChevronRight, Clapperboard, Flame, House, Search, Star, Tv, type LucideIcon,
} from "lucide-react"
import SearchModal from "@/components/search/SearchModal"
import { menuLinks, appName } from "@/constants/navigation"
import { fetchLinks } from "@/utils/fetchLinks"
import Hamburger from "@/components/ui/Hamburger"
import "@/styles/fonts.css"

/** Icon per main menu path. */
const ICONS: Record<string, LucideIcon> = {
  "/": House,
  "/movies/trending": Flame,
  "/movies/top-rated": Star,
  "/movies/popular": Clapperboard,
  "/tv-shows/top-rated": Tv,
  "/favorite": Bookmark,
}

/** Same glass surface as the desktop navbar and the hero panels. */
const glass = "bg-black/55 backdrop-blur-2xl backdrop-saturate-150"

const row = "flex h-12 w-full items-center gap-3 rounded-xl px-3 text-base font-medium transition-colors cursor-pointer"
const rowState = (active: boolean) =>
  active ? "bg-amber-400/12 text-amber-400" : "text-white/85 hover:bg-white/5 active:bg-white/10"

/**
 * Mobile navbar: glass header bar (logo, search, menu button) and a glass drawer that slides in
 * from the left. The drawer holds two panels side by side (main menu, genre submenu) and slides
 * between them. Only the header bar is on screen when the menu is closed, so the page stays tappable.
 */
function NavbarMobile() {
  const pathname = usePathname()

  const [isOpen, setIsOpen] = useState(false)
  const [subOpen, setSubOpen] = useState(false) // ← submenu panel slid in
  const [subRef, setSubRef] = useState("") // ← which submenu to render (kept while sliding back, so it doesn't vanish mid-animation)
  const [isSearchModalOpen, setSearchModalOpen] = useState(false)

  // Close everything when the route changes. Adjusting state during render (instead of in an effect)
  // is React's recommended pattern: no extra render with stale UI.
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setIsOpen(false)
    setSubOpen(false)
    setSearchModalOpen(false)
  }

  const year = new Date().getFullYear()
  const subLinks = fetchLinks(subRef)
  const subTitle = menuLinks.find((l) => l.ref === subRef)?.name ?? ""

  const closeMenu = () => {
    setIsOpen(false)
    setSubOpen(false)
  }

  const toggleMenu = () => {
    setSearchModalOpen(false)
    if (isOpen) closeMenu()
    else setIsOpen(true)
  }

  const toggleSearch = () => {
    closeMenu()
    setSearchModalOpen((prev) => !prev)
  }

  const openSubmenu = (ref: string) => {
    setSubRef(ref)
    setSubOpen(true)
  }

  // Lock page scroll while the drawer is open (no jump to the top)
  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.removeProperty("overflow")
    }
  }, [isOpen])

  // Escape closes the drawer and the search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setIsOpen(false)
      setSubOpen(false)
      setSearchModalOpen(false)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  return (
    <nav aria-label="Mobile navigation" className="md:hidden">

      {/* ── Header bar: the only part on screen when the menu is closed ── */}
      <div className="fixed inset-x-0 top-0 z-100 h-(--nav-h)">
        <div className={`relative flex h-full items-center justify-between px-4 border-b border-white/10 ${glass}`}>
          <Link href="/" aria-label={`${appName} home`} onClick={closeMenu}>
            <span className="brand">{appName}</span>
          </Link>

          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Open search"
              onClick={toggleSearch}
              className="grid size-11 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 cursor-pointer"
            >
              <Search className="size-5" aria-hidden />
            </button>
            <Hamburger isOpen={isOpen} controls="mobile-menu" onClick={toggleMenu} />
          </div>
        </div>

        {isSearchModalOpen && <SearchModal isOpen={isSearchModalOpen} onClose={() => setSearchModalOpen(false)} />}
      </div>

      {/* ── Backdrop: dims the page, tap to close ── */}
      <div
        aria-hidden
        onClick={closeMenu}
        className={`fixed inset-x-0 bottom-0 top-(--nav-h) z-98 bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* ── Drawer ── inert when closed: nothing inside can be tapped or tabbed to */}
      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`fixed bottom-0 left-0 top-(--nav-h) z-99 w-[min(20rem,85vw)] overflow-hidden border-r border-white/10 transition-transform duration-300 ease-out ${glass} ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Two panels side by side; -translate-x-1/2 slides to the submenu */}
        <div className={`flex h-full w-[200%] transition-transform duration-300 ease-out ${subOpen ? "-translate-x-1/2" : ""}`}>

          {/* Panel 1: main menu */}
          <div inert={subOpen} className="flex h-full w-1/2 flex-col p-3">
            {/* key: the list re-mounts on every open, so the stagger plays again */}
            <ul key={String(isOpen)} className="flex flex-col gap-1">
              {menuLinks.map((link, i) => {
                const Icon = ICONS[link.path] ?? Clapperboard
                const hasSubmenu = link.ref !== ""
                const active = hasSubmenu
                  ? fetchLinks(link.ref).some((s) => s.path === pathname) // ← "Movies" is active on any movie genre page
                  : pathname === link.path

                const content = (
                  <>
                    <Icon className={`size-5 shrink-0 ${active ? "text-amber-400" : "text-white/50"}`} aria-hidden />
                    <span className="flex-1 text-left">{link.name}</span>
                    {hasSubmenu && <ChevronRight className="size-4 text-white/40" aria-hidden />}
                  </>
                )

                return (
                  <li
                    key={link.path}
                    className="animate-fade-up motion-reduce:animate-none"
                    style={{ animationDelay: `${i * 35}ms` }}
                  >
                    {hasSubmenu ? (
                      <button type="button" onClick={() => openSubmenu(link.ref)} className={`${row} ${rowState(active)}`}>
                        {content}
                      </button>
                    ) : (
                      <Link
                        href={link.path}
                        onClick={closeMenu} // ← also closes when tapping the page you're already on
                        aria-current={active ? "page" : undefined}
                        className={`${row} ${rowState(active)}`}
                      >
                        {content}
                      </Link>
                    )}
                  </li>
                )
              })}
            </ul>

            <p className="mt-auto border-t border-white/10 px-3 pt-4 pb-1 text-xs text-white/40">
              &copy; {year} {appName}. All rights reserved.
            </p>
          </div>

          {/* Panel 2: genre submenu */}
          <div inert={!subOpen} className="flex h-full w-1/2 flex-col">
            <div className="flex items-center gap-3 border-b border-white/10 p-3">
              <button
                type="button"
                onClick={() => setSubOpen(false)}
                aria-label="Back to main menu"
                className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 cursor-pointer"
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <p className="text-lg font-semibold text-white">{subTitle}</p>
            </div>

            <div className="flex-1 overflow-y-auto p-3 [scrollbar-width:thin]">
              {/* "All Movies" / "All TV-Shows": the main entry, full width */}
              {subLinks[0] && (
                <Link
                  href={subLinks[0].path}
                  onClick={closeMenu}
                  aria-current={pathname === subLinks[0].path ? "page" : undefined}
                  className={`${row} justify-between ${rowState(pathname === subLinks[0].path)}`}
                >
                  {subLinks[0].name}
                  <ChevronRight className="size-4 opacity-60" aria-hidden />
                </Link>
              )}

              <p className="mt-4 mb-2 px-1 text-xs font-bold uppercase tracking-[2px] text-white/40">Genres</p>

              {/* Genres as a 2-column grid of chips: 19 items fit without endless scrolling */}
              <ul className="grid grid-cols-2 gap-2">
                {subLinks.slice(1).map((s) => {
                  const active = pathname === s.path
                  return (
                    <li key={s.path}>
                      <Link
                        href={s.path}
                        onClick={closeMenu}
                        aria-current={active ? "page" : undefined}
                        className={`flex h-10 items-center rounded-lg border px-3 text-sm font-medium transition-colors ${
                          active
                            ? "border-amber-400/40 bg-amber-400/12 text-amber-400"
                            : "border-white/10 bg-white/5 text-white/80 hover:bg-white/10"
                        }`}
                      >
                        <span className="truncate">{s.name}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default NavbarMobile

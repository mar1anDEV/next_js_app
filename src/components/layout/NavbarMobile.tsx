"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, Search } from "lucide-react"
import SearchModal from '@/components/search/SearchModal'
import { menuLinks, appName } from "@/constants/navigation"
import { fetchLinks } from "@/utils/fetchLinks"
import Hamburger from "@/components/ui/Hamburger"
import "@/styles/fonts.css"

/**
 * Mobile navbar with a hamburger menu (with genre dropdowns) and search.
 * Locks page scroll while the menu is open, closes on Escape and on route change.
 */
function NavbarMobile() {
  const router = useRouter()
  const pathname = usePathname()

  const [getRef, setGetRef] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [dropDownSM, setDropDownSm] = useState(false)
  const [isSearchModalOpen, setSearchModalOpen] = useState(false)

  const date = new Date().getFullYear()

  const closeMenu = () => {
    setIsOpen(false)
    setDropDownSm(false)
  }

  const toggleMenu = () => {
    setSearchModalOpen(false)

    setIsOpen((prev) => {
      if (prev) setDropDownSm(false)
      return !prev
    })
  }

  const toggleSearch = () => {
    closeMenu()
    setSearchModalOpen((prev) => !prev)
  }

  const goTo = (path: string) => {
    closeMenu()
    router.push(path)
  }

  useEffect(() => {
    if (isOpen) {
      window.scrollTo(0, 0)
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.removeProperty("overflow")
    }

    return () => {
      document.body.style.removeProperty("overflow")
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu()
        setSearchModalOpen(false)
      }
    }

    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("keydown", handleEscape)
    }
  }, [])

  useEffect(() => {
    closeMenu()
    setSearchModalOpen(false)
  }, [pathname])

  return (
    <nav
      className="z-[100] navSm-content block md:hidden fixed h-screen top-0 bottom-0 left-0 right-0"
      aria-label="Mobile navigation"
    >
      <div className="flex flex-col h-full gap-0 m-0 p-0">
        <div className="header-navSM backdrop-blur-[40px] w-full relative">
          {isSearchModalOpen && <SearchModal isOpen={isSearchModalOpen} onClose={() => setSearchModalOpen(false)} />}
          <div
            className={`header-wrapper-navSM bg-black/40 backdrop-saturate-150 border-b border-white/10 h-(--nav-h) px-5 flex items-center justify-between w-full m-0 relative ${
              !isSearchModalOpen ? "overflow-hidden" : ""
            }`}
          >
            <div className="navbar-brand w-fit">
              <Link href="/" className="cursor-pointer" aria-label={`${appName} home`}>
                <span className="brand">{appName}</span>
              </Link>
            </div>

            <div className="flex gap-1 my-auto">
              <button
                type="button"
                aria-label="Open search"
                className="h-fit my-auto p-3 cursor-pointer transition-colors duration-300 rounded-full hover:bg-white/10 active:bg-white/90"
                onClick={toggleSearch}
              >
                <Search className="text-white/80" size={18} />
              </button>

              <div className="hamburger p-2 my-auto w-fit h-fit">
                <Hamburger
                  ariaExpanded={isOpen}
                  ariaControls="navSM"
                  isChecked={isOpen}
                  onClick={toggleMenu}
                />
              </div>
            </div>
          </div>
        </div>

        <div className={`slide-container h-full relative ${isSearchModalOpen ? "-z-20" : ""}`}>
          <div className="slide-animate-container absolute top-0 right-0 left-0 bottom-0">
            <div
              aria-hidden={!isOpen}
              className={`slide-wrapper backdrop-blur-[40px] h-full w-2/3 transform transition-transform duration-300 ease-in-out ${
                dropDownSM ? "hidden" : "block"
              } ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
              <div className="bg-black/70 h-full relative z-50">
                <ul
                  id="navSM"
                  className="nav-links absolute inset-0 flex flex-col gap-[1rem] mx-2 mt-6"
                >
                  {menuLinks.map((link) => {
                    const hasSubmenu = link.ref !== ""

                    if (!hasSubmenu) {
                      return (
                        <li
                          onClick={() => goTo(link.path)}
                          className={`w-full! py-3 px-4! relative! ${
                            pathname === link.path
                              ? "bg-amber-400/20 rounded-xl flex justify-between items-center"
                              : ""
                          }`}
                          key={link.path}
                        >
                          <Link
                            href={link.path}
                            aria-label={link.name}
                            aria-current={pathname === link.path ? "page" : undefined}
                            tabIndex={isOpen ? 0 : -1}
                            className={`linkSM nav-text text-xl! ${
                              pathname === link.path ? "text-amber-400!" : ""
                            }`}
                          >
                            {link.name}
                          </Link>

                          {pathname === link.path && (
                            <ChevronRight className="text-amber-400" size={20} />
                          )}
                        </li>
                      )
                    }

                    return (
                      <li key={link.path}>
                        <button
                          tabIndex={isOpen ? 0 : -1}
                          aria-label={link.name}
                          aria-current={pathname === link.path ? "page" : undefined}
                          aria-haspopup="menu"
                          onClick={() => {
                            setDropDownSm(true)
                            setGetRef(link.ref)
                          }}
                          aria-expanded={dropDownSM}
                          aria-controls="ul-sm-child-btn-component"
                          type="button"
                          className="w-full nav-text p-2 px-4 text-xl! flex justify-between"
                        >
                          <span>{link.name}</span>
                          <ChevronRight className="my-auto" size={20} />
                        </button>
                      </li>
                    )
                  })}

                  <li>
                    <div className="mt-4">
                      <p className="text-sm text-gray-400">
                        &#169; {date} {appName}. All rights reserved.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div
              aria-hidden={!dropDownSM}
              className={`slide-wrapper-nav-child flex flex-col absolute inset-0 backdrop-blur-[40px] z-50 bg-black/70 h-full w-2/3 transform transition-transform duration-300 ease-in-out ${
                dropDownSM ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <div className="btn-back block px-2 w-full">
                <div className="m-2 my-4">
                  <button
                    type="button"
                    aria-label="Back to main menu"
                    onClick={() => setDropDownSm(false)}
                    className="btn-back-text bg-amber-400/40! w-full p-2 text-start rounded-xl"
                  >
                    <ChevronLeft className="text-amber-400/80" size={20} />
                    <span className="nav-text">Main Menu</span>
                  </button>
                </div>
              </div>

              <div className="subnav-container h-full relative">
                <ul
                  id="ul-sm-child-btn-component"
                  className="nav-links overflow-y-scroll absolute! inset-0 flex flex-col gap-[1rem] mx-2!"
                >
                  {fetchLinks(getRef).map((subLink) => (
                    <li
                      onClick={() => goTo(subLink.path)}
                      className={`w-full! py-3 px-4! relative! ${
                        pathname === subLink.path
                          ? "bg-amber-400/20 rounded-xl flex justify-between items-center"
                          : ""
                      }`}
                      key={subLink.path}
                    >
                      <Link
                        href={subLink.path}
                        tabIndex={isOpen ? 0 : -1}
                        aria-label={subLink.name}
                        aria-current={pathname === subLink.path ? "page" : undefined}
                        className={`linkSM nav-text text-xl! block w-full ${
                          pathname === subLink.path ? "text-amber-400!" : ""
                        }`}
                      >
                        {subLink.name}
                      </Link>

                      {pathname === subLink.path && (
                        <ChevronRight className="text-amber-400" size={20} />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default NavbarMobile

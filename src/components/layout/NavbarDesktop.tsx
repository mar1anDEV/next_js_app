"use client"

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import '@/styles/fonts.css';
import { menuLinks, appName } from '@/constants/navigation';

import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import SearchModal from '@/components/search/SearchModal';

function DesktopNavbar() {
  const location = usePathname();
  const [isSearchModalOpen, setSearchModalOpen] = useState(false)

  const toggleSearch = () => {
    setSearchModalOpen(true)
  }

  return (
    <header className={`header-navbar-holder hidden md:block fixed top-0 left-0 right-0 h-(--nav-h) z-50 w-full ${!isSearchModalOpen ? 'overflow-hidden' : ''}`}>
      <div className="wrapper relative h-full">
        <div className="nav-container relative backdrop-blur-[40px] bg-black/50 h-full w-full flex items-center">
          <nav aria-label="Primary" className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] hidden sm:flex justify-between mx-auto">
            <div className="navbar-brand w-fit">
              <Link href="/" className="cursor-pointer" aria-label={`${appName} home`}>
                <span className="brand">{appName}</span>
              </Link>
            </div>
            <div className="ul-list flex mr-0 xl:mr-6">
              <ul className="nav-links-desktop hidden md:flex items-center h-fit my-auto">
                <li className="list-none">
                  <button type="button" aria-label="Open search" className='h-fit m-auto p-3 cursor-pointer transition-colors duration-300 rounded-full hover:bg-white/10 active:bg-white/90' onClick={toggleSearch}> <FontAwesomeIcon icon={faMagnifyingGlass} className="text-white/80 text-xl" /> </button>
                </li>
                {menuLinks.map((link) => {
                  return (
                    <li
                      key={link.path}
                      className="nav-link text-xs lg:text-md xl:text-[16px] nav-text-1 group mx-4 relative inline-block cursor-pointer"
                    >
                      <Link href={link.path} aria-current={location === link.path ? 'page' : undefined}>
                        <span className="nav-text group-hover:!text-amber-500">
                          {link.name}
                        </span>
                      </Link>
                    </li>
                  );
                })}

                


              </ul>
            </div>
          </nav>
        </div>

          {isSearchModalOpen && <SearchModal isOpen={isSearchModalOpen} onClose={() => setSearchModalOpen(false)} />}

      </div>
    </header>
  );
}

export default DesktopNavbar;
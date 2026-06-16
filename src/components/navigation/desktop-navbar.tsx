"use client"

import Link from 'next/link';
import { useState,useEffect } from 'react';
import { usePathname } from 'next/navigation';
import '../../fonts/fonts.css';
import { menuLinks } from '../../constants/navigationData';

import { faMagnifyingGlass,faClose } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import SearchModal from '../modals/searchModal';

function DesktopNavbar() {
  
  const location = usePathname();



 
  const [isSearchModalOpen, setSearchModalOpen] = useState(false)


  
  


  

  const toggleSearch = () => {
    setSearchModalOpen(true)
  }






  


  return (
    <header className={`header-navbar-holder hidden md:block absolute left-0 right-0 z-50 w-full transition-all duration-300 ${!isSearchModalOpen ? 'overflow-hidden' : ''}`}>
      <div className="wrapper relative">
        <div className="nav-container relative backdrop-blur-[40px] bg-black/50 py-2 xl:py-6 w-full transition-all duration-300">
          <nav className="w-[calc(100%-2rem)] xl:w-[calc(100%-12rem)] hidden sm:flex justify-between mx-auto transition-all duration-300">
            <div className="navbar-brand w-fit">
              <Link href="/" className="cursor-pointer" aria-label="logo">
                <h1 className="brand">{"Logo"}</h1>
              </Link>
            </div>
            <div className="ul-list flex mr-0 xl:mr-6">

            


              <ul className="nav-links-desktop hidden md:block h-fit my-auto">
                <button className='h-fit m-auto p-3 cursor-pointer transition-all duration-300 rounded-full hover:bg-white/10 active:bg-white/90' onClick={toggleSearch}> <FontAwesomeIcon icon={faMagnifyingGlass} className="text-white/80 text-xl" /> </button>
                {menuLinks.map((link) => {
                  return (
                    <li
                      key={link.path}
                      className="nav-link text-xs lg:text-md xl:text-[16px] nav-text-1 group mx-4 relative inline-block cursor-pointer"
                    >
                      <Link href={link.path} aria-current={location.pathname === link.path ? 'page' : undefined}>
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
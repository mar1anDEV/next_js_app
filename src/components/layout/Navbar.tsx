"use client"
import NavbarDesktop from './NavbarDesktop';
import NavbarMobile from './NavbarMobile';

/**
 * Renders both navbars; CSS shows the desktop one from `md` up and the mobile one below.
 */
function Navbar() {
  return (
    <>
      <NavbarDesktop/>
      <NavbarMobile />
    </>
  );
}

export default Navbar;

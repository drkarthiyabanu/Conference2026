// Navbar.tsx
"use client";

import React from "react";
import NavbarDesktop from "./NavbarDesktop";
import NavbarMobile from "./NavbarMobile";

export type NavLink = { label: string; href: string };


const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Companies", href: "/companies" },
  { label: "Services", href: "/services" },
  { label: "Conference 2026", href: "/conference" },
  { label: "Ignite 2026", href: "/ignite" },
  { label: "Summit 2027", href: "/summit" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  return (
    // fixed across the top, center the nav element (md screens)
    <div className="pointer-events-auto">
      {/* pointer-events-none on outer container prevents accidental blocking; inner nav will have pointer-events-auto */}
      <div className="hidden xl:flex fixed inset-x-0 top-3 justify-center z-[100] pointer-events-auto">
        <NavbarDesktop links={NAV_LINKS} />
      </div>

      {/* mobile nav: not fixed to keep natural flow, or change to fixed if you need it */}
      <div className="xl:hidden fixed inset-x-0 top-0 justify-center z-[100] pointer-events-auto">
        <NavbarMobile links={NAV_LINKS} />
      </div>
    </div>
  );
};

export default Navbar;

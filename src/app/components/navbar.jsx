"use client";

import React, {useState} from 'react';
import Link from 'next/link';
import NavLink from './NavLink';
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navLinks = [
  {
        title: 'Home',
        href: '/#home'
    },
    {
        title: 'About',
        href: '/#about'
    },
    {
        title: 'Projects',
        href: '/#projects'
    },
    {
        title: 'Contact',
        href: '/#contact'
    }
]

export default function Navbar(){
    const [navbarOpen, setNavbarOpen] = useState(false);
     return(
      <nav className="fixed top-0 left-0 right-0 z-90 bg-[#121212] bg-opacity-200 ">
        <div className="flex flex-wrap items-center justify-between mx-auto p-4 px-4 py-4">
          <Link href="/" className="text-lg text-2xl text-white md:text-3xl font-semibold">
          Sheetal
          </Link>
         <div className="mobile-menu block md:hidden">
           {navbarOpen ? (
                <button
                  type="button"
                  onClick={() => setNavbarOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex items-center px-3 py-2 border rounded border-slate-200 text-white hover:text-white hover:border-white"
                >
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </button>
            ) : (
                <button
                  type="button"
                  onClick={() => setNavbarOpen(true)}
                  aria-label="Open navigation menu"
                  className="flex items-center px-3 py-2 border rounded border-slate-200 text-white hover:text-white hover:border-white"
                >
                  <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                </button>
            )}
         </div>
          <div className="menu hidden md:block md:w-auto " id="navbar">
            <ul className=" flex p-4 md:p-0 md:flex-row md:space-x-8 mt-7 md:mt-0 md:text-sm md:font-medium">
                {navLinks.map((link, index) => (
                    <li key={index} className="mr-10">
                        <NavLink href={link.href} title={link.title} />
                    </li>
                ))}
            </ul>
          </div>
      </div>
      {navbarOpen && (
        <div className="mobile-menu md:hidden">
          <ul className="flex flex-col p-4 mt-4 border border-gray-100 rounded-lg bg-[#121212] bg-opacity-30">
            {navLinks.map((link, index) => (
              <li key={index} className="mb-4">
                <NavLink href={link.href} title={link.title} />
              </li>
            ))}
          </ul>
        </div>
      )}
      </nav>
     );
};
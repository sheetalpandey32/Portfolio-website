import React from 'react';
import Link from 'next/link';
import NavLink from './NavLink';

const navLinks = [
    {
        title: 'About',
        href: '/about'
    },
    {
        title: 'Projects',
        href: '/projects'
    },
    {
        title: 'Contact',
        href: '/contact'
    }
]

export default function Navbar(){
     return(
      <nav className="fixed top-0 left-0 right-0 z-10 bg-[#121212] bg-opacity-90 ">
        <div className="flex flex-wrap items-center justify-between mx-auto p-4 px-4">
          <Link href="/" className="text-lg text-2xl text-white md:text-4xl font-semibold">
          Sheetal
          </Link>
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
      </nav>
     );
};
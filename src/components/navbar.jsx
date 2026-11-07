"use client";

import React, { useState } from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import ThemeToggle from "./themeToggle";

const gradientText =
    "bg-gradient-to-r from-blue-500 to-cyan-700 dark:from-blue-300 dark:to-cyan-600 bg-clip-text text-transparent";

const navLinks = [
    { title: "Home", href: "/#home" },
    { title: "About", href: "/#about" },
    { title: "Projects", href: "/#projects" },
    { title: "Contact", href: "/#contact" },
];

const menuButton =
    "flex items-center rounded border border-neutral-300 px-3 py-2 text-neutral-900 transition-colors hover:border-neutral-900 dark:border-neutral-600 dark:text-white dark:hover:border-white";

export default function Navbar() {
    const [navbarOpen, setNavbarOpen] = useState(false);

    return (
        <nav className="fixed left-0 right-0 top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-md transition-colors dark:border-neutral-700 dark:bg-[#121212]/80">
            <div className="mx-auto flex flex-wrap items-center justify-between p-4">
                <Link
                    href="/"
                    className="text-2xl font-semibold md:text-3xl"
                >
                    <span className={gradientText}>Sheetal</span>
                </Link>

                {/* Mobile: theme toggle + menu button */}
                <div className="flex items-center gap-3 md:hidden">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setNavbarOpen((open) => !open)}
                        aria-label={
                            navbarOpen ? "Close navigation menu" : "Open navigation menu"
                        }
                        aria-expanded={navbarOpen}
                        className={menuButton}
                    >
                        {navbarOpen ? (
                            <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                        ) : (
                            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                        )}
                    </button>
                </div>

                {/* Desktop menu */}
                <div
                    className="menu hidden md:flex md:w-auto md:items-center md:gap-6"
                    id="navbar"
                >
                    <ul className="mt-7 flex p-4 md:mt-0 md:flex-row md:space-x-8 md:p-0 md:text-sm md:font-medium">
                        {navLinks.map((link) => (
                            <li key={link.title} className="mr-10">
                                <NavLink href={link.href} title={link.title} />
                            </li>
                        ))}
                    </ul>
                    <ThemeToggle />
                </div>
            </div>

            {/* Mobile dropdown */}
            {navbarOpen && (
                <div className="mobile-menu md:hidden">
                    <ul className="mt-4 flex flex-col rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-[#121212]">
                        {navLinks.map((link) => (
                            <li key={link.title} className="mb-4 last:mb-0">
                                <NavLink href={link.href} title={link.title} />
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
}
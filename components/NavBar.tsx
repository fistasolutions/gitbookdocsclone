"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

type NavItem = {
    label: string;
    href: string;
    dropdown?: boolean;
    icon?: React.ReactNode;
};

const navItems: NavItem[] = [
    {
        label: "Documentation",
        href: "#",
        icon: (
            <Image
                src="/assets/icons/documentation.svg"
                alt="Documentation Icon"
                width={16}
                height={16}
                className="h-4 w-4"
            />
        )
    },
    {
        label: "Product",
        href: "#",
        dropdown: true,
        icon: (
            <Image
                src="/assets/icons/product.svg"
                alt="Documentation Icon"
                width={16}
                height={16}
                className="h-4 w-4"
            />
        )
    },
    {
        label: "Showcase",
        href: "#",
        icon: (
            <Image
                src="/assets/icons/showcase.svg"
                alt="Documentation Icon"
                width={16}
                height={16}
                className="h-4 w-4"
            />
        )
    },
    {
        label: "Resources",
        href: "#",
        dropdown: true,
        icon: (
            <Image
                src="/assets/icons/resource.svg"
                alt="Documentation Icon"
                width={16}
                height={16}
                className="h-4 w-4"
            />
        )
    },
    {
        label: "Pricing",
        href: "#",
        icon: (
            <Image
                src="/assets/icons/pricing.svg"
                alt="Documentation Icon"
                width={16}
                height={16}
                className="h-4 w-4"
            />
        )
    },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40">
            <div className="">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex h-16 items-center justify-between">
                        {/* Brand */}
                        <Link href="/" className="flex items-center gap-2">
                            <Image
                                src="/Gitbook.png"
                                alt="GitBook Logo"
                                width={32}
                                height={32}
                                className="h-8 w-auto"
                            />
                            {/* <span className="text-[15px] font-semibold tracking-wide">
                                GITBOOK
                            </span> */}
                            {/* <div className="flex items-center space-x-2">
                                <img src="/gitbook-icon.webp" alt="GitBook Logo" className="w-8 h-8" />
                                <span className="text-black font-bold text-xl">GITBOOK</span>
                            </div> */}
                        </Link>

                        {/* Desktop nav */}
                        <nav className="hidden md:flex items-center gap-6">
                            {navItems.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className="group flex items-center gap-2 text-[15px] font-medium text-slate-200 hover:text-white"
                                >
                                    {item.icon}
                                    {item.label}
                                    {item.dropdown && (
                                        <svg
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                            className="h-4 w-4 opacity-60 group-hover:opacity-100 transition"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.94l3.71-3.71a.75.75 0 1 1 1.06 1.06l-4.24 4.24a.75.75 0 0 1-1.06 0L5.21 8.29a.75.75 0 0 1 .02-1.08z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    )}
                                </Link>
                            ))}
                        </nav>

                        {/* Right actions */}
                        <div className="hidden sm:flex items-center gap-3">
                            <Link
                                href="#"
                                className="text-[15px] font-medium text-slate-200 hover:text-white"
                            >
                                Login
                            </Link>

                            <Link
                                href="#"
                                className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-[15px] text-black"
                            >
                                {/* Cursor/screen icon */}
                                <Image
                                    src="/assets/icons/demo.svg"
                                    alt="Documentation Icon"
                                    width={16}
                                    height={16}
                                    className="h-4 w-4"
                                />
                                Get a demo
                            </Link>

                            <Link
                                href="#"
                                className="inline-flex items-center gap-2 rounded-md bg-[#286a7f] px-4 py-2 text-[15px] font-semibold text-white"
                            >
                                Start for free
                                <svg
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    className="h-4 w-4"
                                >
                                    <path d="M10.293 3.293a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 1 1-1.414-1.414L14.586 11H3a1 1 0 1 1 0-2h11.586l-4.293-4.293a1 1 0 0 1 0-1.414z" />
                                </svg>
                            </Link>
                        </div>

                        {/* Mobile toggle */}
                        <button
                            type="button"
                            onClick={() => setOpen((s) => !s)}
                            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-200 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                            aria-label="Toggle menu"
                        >
                            {open ? (
                                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                                    <path d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                                    <path d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>

                    {/* Mobile menu panel */}
                    {open && (
                        <div className="md:hidden border-t border-white/10 py-3">
                            <nav className="grid gap-1">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className="flex items-center gap-2 rounded-md px-2 py-2 text-[15px] font-medium text-slate-200 hover:bg-white/10 hover:text-white"
                                        onClick={() => setOpen(false)}
                                    >
                                        {item.icon}
                                        {item.label}
                                    </Link>
                                ))}
                                <div className="mt-2 grid grid-cols-2 gap-2">
                                    <Link
                                        href="#"
                                        className="rounded-md bg-white/10 px-3 py-2 text-center text-[15px] font-semibold text-white ring-1 ring-inset ring-white/15 hover:bg-white/15"
                                        onClick={() => setOpen(false)}
                                    >
                                        Get a demo
                                    </Link>
                                    <Link
                                        href="#"
                                        className="rounded-md bg-sky-600 px-3 py-2 text-center text-[15px] font-semibold text-white hover:bg-sky-500"
                                        onClick={() => setOpen(false)}
                                    >
                                        Start for free
                                    </Link>
                                </div>
                                <Link
                                    href="#"
                                    className="mt-1 text-center text-[15px] font-medium text-slate-200 hover:text-white"
                                    onClick={() => setOpen(false)}
                                >
                                    Login
                                </Link>
                            </nav>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
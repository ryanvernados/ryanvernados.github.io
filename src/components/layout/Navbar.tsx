"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal, Sun, Search } from "lucide-react";

import { navItems } from "@/src/data/navigation";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <header className="w-full border-b border-border">
            <nav className="flex h-14 items-center gap-6 px-6 md:px-16">

                {/* Terminal Logo */}
                <Link
                    href="/"
                    aria-label="Home"
                    className="shrink-0 text-primary transition-opacity hover:opacity-75"
                >
                    <Terminal size={26} strokeWidth={2.5} />
                </Link>

                {/* Navigation Links */}
                <div className="flex items-center gap-2 overflow-x-auto">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-current={isActive ? "page" : undefined}
                            className={`
                            shrink-0 px-3 py-2 text-sm
                            transition-colors duration-200
                            ${
                                isActive
                                ? "bg-primary/10 text-primary"
                                : "text-muted hover:bg-primary/10 hover:text-primary"
                            }
                            `}
                        >
                            {item.label}
                        </Link>
                    );
                })}
                </div>

                {/* Action Buttons */}
                <div className="ml-auto flex shrink-0 items-center gap-6">

                {/* Theme Toggle */}
                <button
                    type="button"
                    aria-label="Toggle theme"
                    disabled
                    className="text-primary"
                >
                    <Sun size={18} />
                </button>

                {/* Search */}
                <button
                    type="button"
                    aria-label="Search"
                    disabled
                    className="flex items-center gap-2 text-sm text-primary"
                >
                    <Search
                    size={20}
                    className="text-foreground"
                    />

                    <span className="hidden lg:inline">
                    Search
                    </span>
                </button>
                </div>
            </nav>
        </header>
    )
}
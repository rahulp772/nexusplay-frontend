"use client";

import Link from "next/link";

export default function GameDetailsNavbar() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#111318]/90 backdrop-blur-md border-b border-border-dark">
            <div className="max-w-[1440px] mx-auto px-4 lg:px-10 py-3 flex items-center justify-between whitespace-nowrap">
                <div className="flex items-center gap-8">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-4 text-white">
                        <div className="size-8 text-primary">
                            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z" fill="currentColor"></path>
                            </svg>
                        </div>
                        <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">GameStore</h2>
                    </Link>

                    {/* Nav Links */}
                    <nav className="hidden md:flex items-center gap-9">
                        <Link href="/games" className="text-white text-sm font-bold hover:text-primary transition-colors">
                            Store
                        </Link>
                        <Link href="#" className="text-[#9ca6ba] text-sm font-medium hover:text-white transition-colors">
                            Library
                        </Link>
                        <Link href="#" className="text-[#9ca6ba] text-sm font-medium hover:text-white transition-colors">
                            Community
                        </Link>
                        <Link href="#" className="text-[#9ca6ba] text-sm font-medium hover:text-white transition-colors">
                            Support
                        </Link>
                    </nav>
                </div>

                <div className="flex items-center gap-6">
                    {/* Search */}
                    <div className="hidden lg:flex w-64 items-center bg-[#282e39] rounded-lg h-10 px-3 gap-2">
                        <span className="material-symbols-outlined text-[#9ca6ba] text-[20px]">search</span>
                        <input
                            className="bg-transparent border-none focus:ring-0 focus:outline-none text-sm text-white placeholder-[#9ca6ba] w-full p-0"
                            placeholder="Search games..."
                        />
                    </div>

                    {/* User Actions */}
                    <div className="flex items-center gap-4">
                        <span className="material-symbols-outlined text-white cursor-pointer hover:text-primary">notifications</span>
                        <div
                            className="size-9 rounded-full bg-cover bg-center border-2 border-border-dark"
                            style={{
                                backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBtqgcaxH_SC6bcQVbQM4EJdgEhY330Df8LwpQQajHqgU76K3T--Ttg6pJ_40NIAds3KOIgl5IS5nWd3gcvd0epe1aYTG5l7jQ0nJfR3O9sUvd3qp0rHlo6kFu7eMhwWi6qFlHqV5PqTLSTmzclbVEVh7VKyfN5P01ToZsKS92cqxZAhd3x257rYStDL6GfksljMsm7a2iKujLSCn85EW6mafVQt8FzSnuWITSEKmzIqiIlOXRoSLWVQQ_61LZWR2K5tM4IGmkvnO4d")`
                            }}
                        />
                    </div>
                </div>
            </div>
        </header>
    );
}

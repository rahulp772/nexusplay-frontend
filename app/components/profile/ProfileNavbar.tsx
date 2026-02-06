"use client";

import Link from "next/link";

export default function ProfileNavbar() {
    return (
        <nav className="sticky top-0 z-50 border-b border-border-dark bg-background-dark/90 backdrop-blur-md">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo & Nav */}
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-3 text-white">
                            <div className="size-8 text-primary">
                                <span className="material-symbols-outlined text-4xl">sports_esports</span>
                            </div>
                            <h2 className="text-white text-xl font-bold tracking-tight">Nexus Gaming</h2>
                        </Link>

                        {/* Nav Links */}
                        <div className="hidden md:flex items-center gap-6">
                            <Link href="/games" className="text-white text-sm font-medium hover:text-primary transition-colors">Store</Link>
                            <Link href="#" className="text-white text-sm font-medium hover:text-primary transition-colors">Library</Link>
                            <Link href="#" className="text-white text-sm font-medium hover:text-primary transition-colors">Community</Link>
                            <Link href="#" className="text-white text-sm font-medium hover:text-primary transition-colors">Support</Link>
                        </div>
                    </div>

                    {/* Search & Profile */}
                    <div className="flex items-center gap-6">
                        <div className="hidden sm:flex items-center bg-[#282e39] rounded-full px-3 py-1.5 w-64 border border-transparent focus-within:border-primary transition-colors">
                            <span className="material-symbols-outlined text-[#9ca6ba] text-xl">search</span>
                            <input
                                className="bg-transparent border-none text-white placeholder-[#9ca6ba] text-sm w-full focus:ring-0 focus:outline-none ml-2"
                                placeholder="Search games..."
                                type="text"
                            />
                        </div>
                        <div className="flex items-center gap-3 pl-4 border-l border-border-dark">
                            <span className="material-symbols-outlined text-[#9ca6ba] hover:text-white cursor-pointer">notifications</span>
                            <div
                                className="h-10 w-10 rounded-full bg-cover bg-center border-2 border-border-dark cursor-pointer"
                                style={{
                                    backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJwRXXVLHHSl3__nmdyR79iUnViRJRSaMRrqxJglb0PDg2X8A-XKHrH20YERFrwnO3bydeYJkIXIAMLQ97jyOEZenbB_2ozAvEMPpROPzWj7OXpKdSVifvNEqfn3WzDHYN-ZfZFQlkJKPO96IiFblpCeUDH7nyokOxyCFQH-ZpP6V4HJLj-9odXzqlcStTYEbwx62VmwdNQXscdCd2q0YLX7U_-LWDszoJynzZRlTp2K-iDipXhadUehzmN3Ow5OcIMHEiKa5oVMRE')`
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}

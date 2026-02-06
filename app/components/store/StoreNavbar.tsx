"use client";

import Link from "next/link";

export default function StoreNavbar() {
    return (
        <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border-dark bg-[#111318]/90 backdrop-blur-md px-6 py-3 lg:px-10">
            <div className="flex items-center gap-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-4 text-white hover:opacity-80 transition-opacity">
                    <div className="size-8 flex items-center justify-center bg-primary rounded-lg text-white">
                        <span className="material-symbols-outlined">stadia_controller</span>
                    </div>
                    <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em]">Nexus Gaming</h2>
                </Link>

                {/* Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    <Link href="/games" className="text-white text-sm font-medium leading-normal hover:text-primary transition-colors">
                        Store
                    </Link>
                    <Link href="#" className="text-[#9ca6ba] text-sm font-medium leading-normal hover:text-white transition-colors">
                        Library
                    </Link>
                    <Link href="#" className="text-[#9ca6ba] text-sm font-medium leading-normal hover:text-white transition-colors">
                        Community
                    </Link>
                    <Link href="#" className="text-[#9ca6ba] text-sm font-medium leading-normal hover:text-white transition-colors">
                        Support
                    </Link>
                </nav>
            </div>

            <div className="flex items-center gap-4 lg:gap-6">
                {/* Search Bar */}
                <div className="hidden md:flex items-center justify-end">
                    <label className="flex items-center bg-[#282e39] rounded-xl px-3 h-10 w-64 focus-within:ring-2 focus-within:ring-primary transition-all">
                        <span className="material-symbols-outlined text-[#9ca6ba]">search</span>
                        <input
                            className="w-full bg-transparent border-none text-white placeholder-[#9ca6ba] focus:ring-0 focus:outline-none text-sm ml-2"
                            placeholder="Search"
                        />
                    </label>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    <button className="relative text-[#9ca6ba] hover:text-white transition-colors p-1">
                        <span className="material-symbols-outlined">notifications</span>
                        <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary border-2 border-[#111318]"></span>
                    </button>
                    <button className="flex items-center justify-center rounded-xl bg-primary px-4 h-9 text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                        Sign In
                    </button>
                    <div
                        className="hidden sm:block h-9 w-9 rounded-full bg-gray-700 bg-cover bg-center border border-border-dark"
                        style={{
                            backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBT7tpB9SQ5cJ9ELbp8rqGqpAb0NvcCJe5RSXTX7FbWREoYkN2r7xvEQEpLnGLGmrrKPw9jaziJPDodTCV94jCf1rjHv1L10m8d5XkAlhGMWq7xoSdVk_jNM_Y5pBfydI-Qy8y3Bi2Pf-9I8KgIroDDtLFQtySBJzX-yVv4SkH4frHWIriADeLxR1Zn0R6iFumd8zPP5AOE5V2SkgpTEUqoMM2wb4i30HI3YPqaZH5TOwwQlhvDMh3YIrOTbPe47csLOAm-BGtF2ys8")`
                        }}
                    />
                </div>
            </div>
        </header>
    );
}

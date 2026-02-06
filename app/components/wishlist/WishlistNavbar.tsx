"use client";

import Link from "next/link";

export default function WishlistNavbar() {
    return (
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-border-dark bg-background-dark/90 backdrop-blur-md px-6 py-3 lg:px-10">
            <div className="flex items-center gap-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-4 text-white cursor-pointer">
                    <div className="size-8 text-primary">
                        <span className="material-symbols-outlined text-3xl">sports_esports</span>
                    </div>
                    <h2 className="text-xl font-bold leading-tight tracking-tight hidden md:block">Nexus Gaming</h2>
                </Link>

                {/* Nav Links */}
                <nav className="hidden md:flex items-center gap-9">
                    <Link href="/games" className="text-[#9ca6ba] hover:text-white transition-colors text-sm font-medium">Store</Link>
                    <Link href="/wishlist" className="text-white text-sm font-medium">Library</Link>
                    <Link href="#" className="text-[#9ca6ba] hover:text-white transition-colors text-sm font-medium">Community</Link>
                    <Link href="#" className="text-[#9ca6ba] hover:text-white transition-colors text-sm font-medium">Support</Link>
                </nav>
            </div>

            <div className="flex flex-1 justify-end gap-4 md:gap-6 items-center">
                {/* Search */}
                <label className="hidden lg:flex flex-col min-w-40 h-10 w-64 group">
                    <div className="flex w-full flex-1 items-stretch rounded-xl h-full bg-[#282e39] group-focus-within:ring-2 group-focus-within:ring-primary/50 transition-all">
                        <div className="text-[#9ca6ba] flex border-none items-center justify-center pl-4">
                            <span className="material-symbols-outlined text-[20px]">search</span>
                        </div>
                        <input
                            className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-white focus:outline-none border-none bg-transparent h-full placeholder:text-[#9ca6ba] px-3 text-sm font-normal"
                            placeholder="Search store..."
                        />
                    </div>
                </label>

                {/* Action Buttons */}
                <div className="flex gap-2">
                    <button className="flex size-10 cursor-pointer items-center justify-center rounded-xl bg-[#282e39] text-white hover:bg-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">shopping_cart</span>
                    </button>
                    <button className="flex size-10 cursor-pointer items-center justify-center rounded-xl bg-[#282e39] text-white hover:bg-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">notifications</span>
                    </button>
                </div>

                {/* Avatar */}
                <Link
                    href="/profile"
                    className="bg-center bg-no-repeat bg-cover rounded-full size-10 ring-2 ring-transparent hover:ring-primary transition-all cursor-pointer"
                    style={{
                        backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDBVWNck8ouCadyiqs3ah8U0alnPZ9nRg3M5hTGmLH-Fzpd13C9ty92ko_vV2mfgcmzMMwmfwX6qjRdk9pQFA4-EIjla3HgcX5g8sGi9TEfvfnO26Viabh-JeSc2TP9Yi-8Azhu5VV3Luruh4aVVVyWZU8g9gqhHeQdIC4VhfT1C-NEZsqBqL5XcuylodVSz4sLA_hMpX4YwDwyDKPV3jAOI0ZuL_v_0c5mwDxR2jUvgY0lxzTX9KAOJOmYpnpGXdxkSAPf-SOdK-oA")`
                    }}
                />
            </div>
        </header>
    );
}

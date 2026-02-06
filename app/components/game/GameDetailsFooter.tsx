"use client";

import Link from "next/link";

export default function GameDetailsFooter() {
    return (
        <footer className="bg-[#0b0e14] border-t border-border-dark py-12">
            <div className="max-w-[1440px] mx-auto px-4 lg:px-10 flex flex-col md:flex-row justify-between gap-10">
                {/* Brand */}
                <div className="flex flex-col gap-4 max-w-sm">
                    <div className="flex items-center gap-2 text-white">
                        <div className="size-6 text-primary">
                            <svg className="w-full h-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z" fill="currentColor"></path>
                            </svg>
                        </div>
                        <h2 className="text-lg font-bold">GameStore</h2>
                    </div>
                    <p className="text-[#9ca6ba] text-sm">
                        The ultimate destination for gaming. Discover, play, and connect with millions of players worldwide.
                    </p>
                    <div className="flex gap-4 mt-2">
                        <Link href="#" className="text-[#9ca6ba] hover:text-white transition-colors">
                            <span className="material-symbols-outlined">public</span>
                        </Link>
                        <Link href="#" className="text-[#9ca6ba] hover:text-white transition-colors">
                            <span className="material-symbols-outlined">chat_bubble</span>
                        </Link>
                        <Link href="#" className="text-[#9ca6ba] hover:text-white transition-colors">
                            <span className="material-symbols-outlined">rss_feed</span>
                        </Link>
                    </div>
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-12 lg:gap-24">
                    <div className="flex flex-col gap-4">
                        <h5 className="text-white font-bold uppercase text-sm tracking-wider">Store</h5>
                        <Link href="/games" className="text-[#9ca6ba] hover:text-primary text-sm">Browse</Link>
                        <Link href="#" className="text-[#9ca6ba] hover:text-primary text-sm">New Releases</Link>
                        <Link href="#" className="text-[#9ca6ba] hover:text-primary text-sm">Top Sellers</Link>
                        <Link href="#" className="text-[#9ca6ba] hover:text-primary text-sm">Discounts</Link>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h5 className="text-white font-bold uppercase text-sm tracking-wider">Support</h5>
                        <Link href="#" className="text-[#9ca6ba] hover:text-primary text-sm">Help Center</Link>
                        <Link href="#" className="text-[#9ca6ba] hover:text-primary text-sm">Refund Policy</Link>
                        <Link href="#" className="text-[#9ca6ba] hover:text-primary text-sm">Report a Bug</Link>
                        <Link href="#" className="text-[#9ca6ba] hover:text-primary text-sm">Contact Us</Link>
                    </div>
                    <div className="flex flex-col gap-4">
                        <h5 className="text-white font-bold uppercase text-sm tracking-wider">Legal</h5>
                        <Link href="#" className="text-[#9ca6ba] hover:text-primary text-sm">Terms of Service</Link>
                        <Link href="#" className="text-[#9ca6ba] hover:text-primary text-sm">Privacy Policy</Link>
                        <Link href="#" className="text-[#9ca6ba] hover:text-primary text-sm">Cookie Policy</Link>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="max-w-[1440px] mx-auto px-4 lg:px-10 mt-12 pt-8 border-t border-card-dark text-center md:text-left">
                <p className="text-[#586174] text-xs">
                    © 2024 GameStore Inc. All rights reserved. All trademarks are property of their respective owners.
                </p>
            </div>
        </footer>
    );
}

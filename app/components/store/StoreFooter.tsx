"use client";

import Link from "next/link";

export default function StoreFooter() {
    return (
        <footer className="border-t border-border-dark bg-[#111318] py-8 px-6">
            <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">stadia_controller</span>
                    <span className="text-white font-bold text-lg">Nexus Gaming</span>
                </div>

                {/* Links */}
                <div className="flex gap-8 text-[#9ca6ba] text-sm">
                    <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                    <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
                </div>

                {/* Copyright */}
                <div className="text-[#9ca6ba] text-sm">
                    © 2024 Nexus Gaming. All rights reserved.
                </div>
            </div>
        </footer>
    );
}

"use client";

import Link from "next/link";

export default function ProfileFooter() {
    return (
        <footer className="border-t border-border-dark mt-12 py-8 bg-background-dark">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-[#9ca6ba] text-sm">© 2024 Nexus Gaming. All rights reserved.</p>
                <div className="flex gap-6">
                    <Link href="#" className="text-[#9ca6ba] hover:text-white text-sm">Privacy Policy</Link>
                    <Link href="#" className="text-[#9ca6ba] hover:text-white text-sm">Terms of Service</Link>
                    <Link href="#" className="text-[#9ca6ba] hover:text-white text-sm">Cookie Settings</Link>
                </div>
            </div>
        </footer>
    );
}

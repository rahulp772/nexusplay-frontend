"use client";

import Link from "next/link";

export default function WishlistFooter() {
    return (
        <footer className="border-t border-border-dark bg-background-dark py-8 px-6 lg:px-40 mt-10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-[#9ca6ba] text-sm">© 2024 Nexus Gaming. All rights reserved.</p>
                <div className="flex gap-6">
                    <Link href="#" className="text-[#9ca6ba] hover:text-primary transition-colors text-sm">Privacy Policy</Link>
                    <Link href="#" className="text-[#9ca6ba] hover:text-primary transition-colors text-sm">Terms of Service</Link>
                    <Link href="#" className="text-[#9ca6ba] hover:text-primary transition-colors text-sm">Cookie Settings</Link>
                </div>
            </div>
        </footer>
    );
}

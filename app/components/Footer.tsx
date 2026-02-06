"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer
            className="pt-16 pb-8 border-t animate-fadeIn transition-colors duration-300"
            style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
            }}
        >
            <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5 mb-12">
                    {/* Brand Column */}
                    <div className="col-span-2 lg:col-span-2 pr-8">
                        <div className="flex items-center gap-2 mb-6 group" style={{ color: "var(--text-primary)" }}>
                            <div className="size-6 text-primary transition-transform duration-500 group-hover:rotate-180">
                                <svg className="h-full w-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        clipRule="evenodd"
                                        d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z"
                                        fill="currentColor"
                                        fillRule="evenodd"
                                    />
                                </svg>
                            </div>
                            <h2 className="text-xl font-bold tracking-tight">NexusPlay</h2>
                        </div>
                        <p className="text-sm leading-relaxed mb-6 max-w-sm" style={{ color: "var(--text-muted)" }}>
                            NexusPlay is the premier destination for gamers. Discover, play, and connect with a global community of players. The future of gaming starts here.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-4">
                            <Link
                                href="#"
                                className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-primary hover:text-white transition-all duration-300 social-glow"
                                style={{ backgroundColor: "var(--bg-card)", color: "var(--text-muted)" }}
                            >
                                <span className="font-bold">X</span>
                            </Link>
                            <Link
                                href="#"
                                className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-primary hover:text-white transition-all duration-300 social-glow"
                                style={{ backgroundColor: "var(--bg-card)", color: "var(--text-muted)" }}
                            >
                                <span className="font-bold">fb</span>
                            </Link>
                            <Link
                                href="#"
                                className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-primary hover:text-white transition-all duration-300 social-glow"
                                style={{ backgroundColor: "var(--bg-card)", color: "var(--text-muted)" }}
                            >
                                <span className="font-bold">in</span>
                            </Link>
                            <Link
                                href="#"
                                className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-primary hover:text-white transition-all duration-300 social-glow"
                                style={{ backgroundColor: "var(--bg-card)", color: "var(--text-muted)" }}
                            >
                                <span className="font-bold">yt</span>
                            </Link>
                        </div>
                    </div>

                    {/* Platform Column */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold uppercase tracking-wider text-sm" style={{ color: "var(--text-primary)" }}>Platform</h4>
                        <Link href="/store" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>Store</Link>
                        <Link href="/community" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>Community</Link>
                        <Link href="/download" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>Download App</Link>
                        <Link href="/ultimate-pass" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>Ultimate Pass</Link>
                    </div>

                    {/* Support Column */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold uppercase tracking-wider text-sm" style={{ color: "var(--text-primary)" }}>Support</h4>
                        <Link href="/support" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>Help Center</Link>
                        <Link href="/system-status" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>System Status</Link>
                        <Link href="/refund-policy" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>Refund Policy</Link>
                        <Link href="/contact" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>Contact Us</Link>
                    </div>

                    {/* Company Column */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-bold uppercase tracking-wider text-sm" style={{ color: "var(--text-primary)" }}>Company</h4>
                        <Link href="/about" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>About</Link>
                        <Link href="/careers" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>Careers</Link>
                        <Link href="/press" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>Press</Link>
                        <Link href="/legal" className="hover:text-primary text-sm transition-all duration-300 hover:translate-x-1" style={{ color: "var(--text-muted)" }}>Legal</Link>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderColor: "var(--border-color)" }}>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                        © 2024 Nexus Gaming Inc. All rights reserved. All trademarks are property of their respective owners.
                    </p>
                    <div className="flex gap-6">
                        <Link href="/privacy-policy" className="text-xs transition-all duration-300 hover-underline hover:text-primary" style={{ color: "var(--text-muted)" }}>Privacy Policy</Link>
                        <Link href="/terms-of-service" className="text-xs transition-all duration-300 hover-underline hover:text-primary" style={{ color: "var(--text-muted)" }}>Terms of Service</Link>
                        <Link href="/cookie-settings" className="text-xs transition-all duration-300 hover-underline hover:text-primary" style={{ color: "var(--text-muted)" }}>Cookie Settings</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}


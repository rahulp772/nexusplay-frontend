"use client";

import { useState } from "react";

interface StoreHeroProps {
    title: string;
    description: string;
    price: number;
    backgroundImage: string;
    genre?: string;
    developer?: string;
    releaseDate?: string;
    rating?: number;
    platforms?: string[];
}

export default function StoreHero({
    title,
    description,
    price,
    backgroundImage,
    genre = "Action RPG",
    developer = "CD Projekt Red",
    releaseDate = "Dec 2023",
    rating = 4.8,
    platforms = ["windows", "playstation", "xbox"]
}: StoreHeroProps) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePosition({ x, y });
    };

    // Platform icons mapping
    const platformIcons: { [key: string]: string } = {
        windows: "computer",
        playstation: "sports_esports",
        xbox: "videogame_asset",
        mac: "laptop_mac",
        switch: "stadia_controller"
    };

    return (
        <div
            className="w-full relative group/hero overflow-hidden"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Background Image with Parallax - Full Width */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700 ease-out"
                style={{
                    backgroundImage: `url("${backgroundImage}")`,
                    transform: isHovered
                        ? `scale(1.05) translate(${(mousePosition.x - 0.5) * -20}px, ${(mousePosition.y - 0.5) * -20}px)`
                        : 'scale(1)',
                }}
            />

            {/* Multi-layer Gradient Overlay - Full Width */}
            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#101622] via-[#101622]/70 to-transparent" />
            <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#101622]/80 via-transparent to-transparent" />

            {/* Animated Light Sweep */}
            <div
                className="absolute inset-0 z-[2] pointer-events-none opacity-30 transition-opacity duration-500"
                style={{
                    background: isHovered
                        ? `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(13, 89, 242, 0.3) 0%, transparent 50%)`
                        : 'none'
                }}
            />

            {/* Scanline Effect */}
            <div className="absolute inset-0 z-[3] pointer-events-none opacity-[0.03] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.3)_2px,rgba(0,0,0,0.3)_4px)]" />

            {/* Content Container - Aligned with Navbar */}
            <div className="relative z-10 min-h-[550px] lg:min-h-[650px] w-full max-w-[1440px] mx-auto flex items-end px-6 lg:px-10 py-12 lg:py-16">
                {/* Left Content */}
                <div className="flex-1 flex flex-col gap-5">
                    {/* Top Row: Badge + Meta Info */}
                    <div className="flex flex-wrap items-center gap-4">
                        {/* Featured Badge with Glow */}
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/30 border border-primary/50 backdrop-blur-md shadow-[0_0_20px_rgba(13,89,242,0.3)] animate-pulse-slow">
                            <span className="h-2.5 w-2.5 rounded-full bg-primary animate-ping-slow" />
                            <span className="text-xs font-bold text-primary tracking-wider uppercase">Featured This Week</span>
                        </span>

                        {/* Genre Tag */}
                        <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-xs font-semibold text-white/80">
                            {genre}
                        </span>

                        {/* Rating */}
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30">
                            <span className="material-symbols-outlined text-yellow-400 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            <span className="text-xs font-bold text-yellow-400">{rating}</span>
                        </div>

                        {/* Platforms */}
                        <div className="hidden sm:flex items-center gap-2">
                            {platforms.map((platform) => (
                                <span
                                    key={platform}
                                    className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
                                    title={platform}
                                >
                                    <span className="material-symbols-outlined text-white/70 text-lg">
                                        {platformIcons[platform] || "devices"}
                                    </span>
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Title with Text Shadow */}
                    <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-[-0.04em] drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
                        {title}
                    </h1>

                    {/* Developer & Release */}
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-base text-primary">code</span>
                            {developer}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-gray-600" />
                        <span className="flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-base text-primary">calendar_today</span>
                            {releaseDate}
                        </span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 text-lg md:text-xl font-normal max-w-2xl leading-relaxed drop-shadow-md">
                        {description}
                    </p>

                    {/* Buttons with Enhanced Hover */}
                    <div className="flex flex-wrap gap-4 mt-2">
                        <button className="group/btn relative flex items-center justify-center gap-3 rounded-2xl h-14 px-10 bg-primary text-white text-base font-bold overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(13,89,242,0.7)]">
                            {/* Button Shine Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
                            <span className="relative z-10 flex items-center gap-2">
                                <span className="material-symbols-outlined">shopping_cart</span>
                                Buy Now
                            </span>
                            <span className="relative z-10 bg-white/20 px-2.5 py-1 rounded-lg text-sm font-bold">${price.toFixed(2)}</span>
                        </button>

                        <button className="group/btn relative flex items-center justify-center gap-2 rounded-2xl h-14 px-8 bg-white/10 backdrop-blur-md border border-white/20 text-white text-base font-bold overflow-hidden transition-all duration-300 hover:bg-white/20 hover:-translate-y-1 hover:border-white/40">
                            <span className="material-symbols-outlined text-2xl group-hover/btn:scale-110 transition-transform">play_circle</span>
                            <span>Watch Trailer</span>
                        </button>

                        <button className="group/btn flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white transition-all duration-300 hover:bg-red-500/20 hover:border-red-500/50 hover:-translate-y-1">
                            <span className="material-symbols-outlined text-2xl group-hover/btn:text-red-500 transition-colors">favorite</span>
                        </button>
                    </div>
                </div>

                {/* Right Side - Floating Stats Cards */}
                <div className="hidden lg:flex flex-col gap-4">
                    {[
                        { icon: "download", label: "Downloads", value: "2.5M+" },
                        { icon: "schedule", label: "Play Time", value: "100+ hrs" },
                        { icon: "update", label: "Last Update", value: "Jan 2026" },
                    ].map((stat, index) => (
                        <div
                            key={stat.label}
                            className="glass-panel rounded-xl p-4 min-w-[140px] text-center animate-fadeInRight opacity-0 hover:scale-105 transition-transform cursor-default"
                            style={{ animationDelay: `${index * 150 + 300}ms`, animationFillMode: "forwards" }}
                        >
                            <span className="material-symbols-outlined text-2xl text-primary mb-1">{stat.icon}</span>
                            <p className="text-lg font-bold text-white">{stat.value}</p>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Edge Glow */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent z-20" />
        </div>
    );
}

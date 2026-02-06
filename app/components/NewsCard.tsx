"use client";

import { useState } from "react";
import Link from "next/link";

export interface NewsItem {
    id: string;
    title: string;
    excerpt: string;
    image: string;
    category: string;
    categoryColor: string;
    date: string;
}

interface NewsCardProps {
    news: NewsItem;
    variant?: "featured" | "compact";
    index?: number;
}

export default function NewsCard({ news, variant = "compact", index = 0 }: NewsCardProps) {
    const animationDelay = `${index * 150}ms`;
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xc = rect.width / 2;
        const yc = rect.height / 2;
        setTilt({
            x: (y - yc) / yc * 5,
            y: -(x - xc) / xc * 5
        });
    };

    if (variant === "featured") {
        return (
            <Link href="/news">
                <div
                    onMouseMove={handleMouseMove}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => { setIsHovering(false); setTilt({ x: 0, y: 0 }); }}
                    className="group perspective-1000 relative overflow-hidden rounded-xl bg-card-dark col-span-1 lg:row-span-2 h-full min-h-[300px] flex flex-col cursor-pointer animate-fadeInUp opacity-0 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
                    style={{
                        animationDelay,
                        animationFillMode: "forwards",
                        transform: isHovering ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.02, 1.02, 1.02)` : 'none',
                        transition: isHovering ? 'none' : 'all 0.5s ease'
                    }}
                >
                    {/* Glossy Overlay */}
                    {isHovering && (
                        <div
                            className="absolute inset-0 z-30 pointer-events-none"
                            style={{
                                background: `radial-gradient(circle at ${(tilt.y + 5) * 10}% ${(tilt.x + 5) * 10}%, rgba(255,255,255,0.08) 0%, transparent 70%)`
                            }}
                        />
                    )}
                    {/* Image */}
                    <div className="relative h-full w-full overflow-hidden flex-1">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                            style={{ backgroundImage: `url("${news.image}")` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent"></div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 flex flex-col justify-end p-6 bg-card-dark">
                        <div className="mb-2 flex items-center gap-3">
                            <span
                                className="rounded px-2 py-0.5 text-xs font-bold uppercase transition-transform duration-300 group-hover:scale-105"
                                style={{ backgroundColor: `${news.categoryColor}20`, color: news.categoryColor }}
                            >
                                {news.category}
                            </span>
                            <span className="text-xs text-gray-500">{news.date}</span>
                        </div>
                        <h3 className="mb-2 text-2xl font-bold text-white group-hover:text-primary transition-colors duration-300">
                            {news.title}
                        </h3>
                        <p className="text-sm text-gray-400 line-clamp-2">{news.excerpt}</p>
                    </div>

                    {/* Hover Border Glow */}
                    <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary/30 transition-colors duration-300 pointer-events-none"></div>
                </div>
            </Link>
        );
    }

    // Compact variant
    return (
        <Link href="/news">
            <div
                className="group flex gap-4 overflow-hidden rounded-xl bg-card-dark p-4 hover:bg-[#1e2a40] transition-all duration-300 cursor-pointer animate-fadeInRight opacity-0 hover:translate-x-1"
                style={{ animationDelay, animationFillMode: "forwards" }}
            >
                {/* Thumbnail */}
                <div className="aspect-video w-40 shrink-0 overflow-hidden rounded-lg">
                    <div
                        className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url("${news.image}")` }}
                    />
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center">
                    <div className="mb-1 flex items-center gap-2">
                        <span className="text-xs font-bold uppercase transition-all duration-300 group-hover:tracking-wider" style={{ color: news.categoryColor }}>
                            {news.category}
                        </span>
                        <span className="text-[10px] text-gray-500">{news.date}</span>
                    </div>
                    <h3 className="mb-1 text-lg font-bold leading-tight text-white group-hover:text-primary transition-colors duration-300">
                        {news.title}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-2">{news.excerpt}</p>
                </div>
            </div>
        </Link>
    );
}


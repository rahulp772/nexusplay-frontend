"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { GameData } from "../data/games";

interface HeroProps {
    games: GameData[];
}

export default function Hero({ games }: HeroProps) {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [isTransitioning, setIsTransitioning] = useState(false);

    // Filter games to ensure we have valid data and limit to reasonable hero count
    const heroGames = games.slice(0, 5);

    const goToSlide = useCallback((index: number) => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentSlide(index);
        setTimeout(() => setIsTransitioning(false), 700);
    }, [isTransitioning]);

    const nextSlide = useCallback(() => {
        goToSlide((currentSlide + 1) % heroGames.length);
    }, [currentSlide, goToSlide, heroGames.length]);

    const prevSlide = useCallback(() => {
        goToSlide((currentSlide - 1 + heroGames.length) % heroGames.length);
    }, [currentSlide, goToSlide, heroGames.length]);

    // Auto-play functionality
    useEffect(() => {
        if (!isAutoPlaying || heroGames.length <= 1) return;
        const interval = setInterval(nextSlide, 5000);
        return () => clearInterval(interval);
    }, [isAutoPlaying, nextSlide, heroGames.length]);

    // Pause auto-play on hover
    const handleMouseEnter = () => setIsAutoPlaying(false);
    const handleMouseLeave = () => setIsAutoPlaying(true);

    if (!heroGames.length) return null;

    const game = heroGames[currentSlide];

    // Map game data to hero display fields
    const displayData = {
        badge: game.badge === "new" || game.isNew ? "New Release" : "Featured",
        badgeColor: game.badge === "new" || game.isNew ? "bg-emerald-500" : "bg-primary",
        title: game.title.includes(" ") ? game.title.split(" ")[0] : game.title,
        titleHighlight: game.subtitle || (game.title.includes(" ") ? game.title.split(" ").slice(1).join(" ") : ""),
        description: game.description || "",
        primaryBtn: game.isFree || game.price === 0 ? "Play Now" : "Buy Now",
        highlightGradient: [
            "from-primary to-cyan-400",
            "from-amber-400 to-red-500",
            "from-purple-400 to-pink-500",
            "from-emerald-400 to-teal-500",
            "from-blue-400 to-indigo-500"
        ][currentSlide % 5]
    };

    return (
        <header
            className="relative h-[85vh] min-h-[600px] w-full overflow-hidden group scanline"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Background Images */}
            {heroGames.map((g, index) => (
                <div
                    key={g.id}
                    className={`absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out ${index === currentSlide
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105"
                        }`}
                    style={{
                        backgroundImage: `url("${g.backgroundImage || g.image}")`,
                    }}
                />
            ))}

            {/* Gradient Overlays */}
            <div className="hero-gradient absolute inset-0"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-background-dark via-background-dark/50 to-transparent opacity-80"></div>

            {/* Navigation Arrows */}
            {heroGames.length > 1 && (
                <>
                    <button
                        onClick={prevSlide}
                        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/20 hover:scale-110"
                        aria-label="Previous slide"
                    >
                        <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/20 hover:scale-110"
                        aria-label="Next slide"
                    >
                        <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                </>
            )}

            {/* Content */}
            <div className="relative z-10 flex h-full max-w-[1440px] mx-auto flex-col justify-end px-6 pb-20 lg:px-10 lg:pb-24">
                <div className="max-w-3xl">
                    {/* Badge */}
                    <div
                        className={`mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm border border-white/20 transition-all duration-500 ${isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                            }`}
                        style={{ transitionDelay: "100ms" }}
                    >
                        <span className={`inline-block h-2 w-2 rounded-full ${displayData.badgeColor} animate-pulse`}></span>
                        {displayData.badge}
                    </div>

                    {/* Title */}
                    <h1
                        className={`mb-4 text-5xl font-black uppercase leading-none tracking-tighter text-white sm:text-7xl lg:text-8xl transition-all duration-500 ${isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                            }`}
                        style={{ transitionDelay: "200ms" }}
                    >
                        {displayData.title} <br />
                        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${displayData.highlightGradient}`}>
                            {displayData.titleHighlight}
                        </span>
                    </h1>

                    {/* Description */}
                    <p
                        className={`mb-8 max-w-xl text-lg text-gray-300 sm:text-xl leading-relaxed transition-all duration-500 ${isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                            }`}
                        style={{ transitionDelay: "300ms" }}
                    >
                        {displayData.description}
                    </p>

                    {/* CTA Buttons */}
                    <div
                        className={`flex flex-wrap gap-4 transition-all duration-500 ${isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                            }`}
                        style={{ transitionDelay: "400ms" }}
                    >
                        <Link
                            href={`/games/${game.id}`}
                            className="flex h-14 min-w-[180px] items-center justify-center gap-2 rounded-lg bg-primary px-8 text-base font-bold uppercase tracking-wider text-white transition-all hover:bg-blue-600 hover:scale-105 shadow-[0_0_20px_rgba(13,89,242,0.4)]"
                        >
                            <span className="material-symbols-outlined">play_arrow</span>
                            {displayData.primaryBtn}
                        </Link>
                        <Link
                            href={`/games/${game.id}`}
                            className="flex h-14 min-w-[180px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-8 text-base font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:border-white"
                        >
                            <span className="material-symbols-outlined">videocam</span>
                            Watch Trailer
                        </Link>
                    </div>
                </div>

                {/* Slide Indicators */}
                {heroGames.length > 1 && (
                    <div className="absolute bottom-8 right-10 flex items-center gap-3">
                        {/* Progress Indicators */}
                        <div className="flex gap-2">
                            {heroGames.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${index === currentSlide
                                        ? "w-10 bg-primary"
                                        : "w-8 bg-white/20 hover:bg-white/40"
                                        }`}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>

                        {/* Slide Counter */}
                        <div className="ml-4 flex items-center gap-1 text-sm text-white/60 font-medium">
                            <span className="text-white font-bold">{String(currentSlide + 1).padStart(2, "0")}</span>
                            <span>/</span>
                            <span>{String(heroGames.length).padStart(2, "0")}</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Progress Bar */}
            {heroGames.length > 1 && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
                    <div
                        className="h-full bg-gradient-to-r from-primary to-blue-400 transition-all duration-300"
                        style={{ width: `${((currentSlide + 1) / heroGames.length) * 100}%` }}
                    />
                </div>
            )}
        </header>
    );
}

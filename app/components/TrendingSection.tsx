"use client";

import { useRef, useEffect, useState } from "react";
import GameCard, { Game } from "./GameCard";
import Link from "next/link";

interface TrendingSectionProps {
    games: Game[];
}

export default function TrendingSection({ games }: TrendingSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef}>
            {/* Header */}
            <div className={`mb-8 flex items-end justify-between transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl" style={{ color: "var(--text-primary)" }}>
                    Trending Now
                </h2>
                <Link
                    href="/games"
                    className="hidden text-sm font-bold uppercase tracking-wider text-primary hover:opacity-80 transition-colors sm:flex items-center gap-1 group"
                >
                    View All
                    <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
                </Link>
            </div>

            {/* Games Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {games.map((game, index) => (
                    <div
                        key={game.id}
                        className={`transition-all duration-700`}
                        style={{
                            transitionDelay: `${index * 150}ms`,
                            transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                            opacity: isVisible ? 1 : 0
                        }}
                    >
                        <GameCard game={game} index={0} />
                    </div>
                ))}
            </div>
        </section>
    );
}


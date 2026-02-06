"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";

interface RelatedGame {
    id: string;
    title: string;
    image: string;
    price: number;
    discount?: number;
    isFree?: boolean;
}

interface RelatedGamesProps {
    games: RelatedGame[];
}

export default function RelatedGames({ games }: RelatedGamesProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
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
        <div ref={sectionRef} className="mt-24 mb-10">
            <div className={`flex items-center justify-between mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                <h3 className="text-2xl font-bold uppercase tracking-tight border-l-4 border-primary pl-4">
                    You May Also Like
                </h3>
                <div className="flex gap-2">
                    <button className="size-10 rounded-full border border-[#3b4354] flex items-center justify-center hover:bg-[#282e39] text-white transition-colors">
                        <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button className="size-10 rounded-full border border-[#3b4354] flex items-center justify-center hover:bg-[#282e39] text-white transition-colors">
                        <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {games.map((game, index) => (
                    <Link
                        key={game.id}
                        href={`/games/${game.id}`}
                        className={`group cursor-pointer transition-all duration-500 ${index === 4 ? "hidden lg:block" : ""}`}
                        style={{
                            transitionDelay: `${index * 100}ms`,
                            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                            opacity: isVisible ? 1 : 0
                        }}
                    >
                        <div className="aspect-[3/4] rounded-lg overflow-hidden relative mb-3">
                            <img
                                src={game.image}
                                alt={game.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {game.discount && (
                                <div className="absolute top-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-bold text-[#0bda5e]">
                                    -{game.discount}%
                                </div>
                            )}
                            {game.isFree && (
                                <div className="absolute top-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-bold text-white">
                                    Free
                                </div>
                            )}
                        </div>
                        <h4 className="font-bold text-white truncate group-hover:text-primary transition-colors">
                            {game.title}
                        </h4>
                        <p className="text-sm text-[#9ca6ba]">
                            {game.isFree ? "Free to Play" : `$${game.price.toFixed(2)}`}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
}

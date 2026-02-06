"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";

interface Game {
    id: string;
    title: string;
    image: string;
    hoursPlayed: number;
}

interface RecentlyPlayedProps {
    games: Game[];
}

export default function RecentlyPlayed({ games }: RecentlyPlayedProps) {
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
            <div className={`flex items-center justify-between mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">history</span>
                    Recently Played
                </h3>
                <Link href="#" className="text-sm text-[#9ca6ba] hover:text-primary transition-colors font-medium">
                    View All Games
                </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {games.map((game, index) => (
                    <div
                        key={game.id}
                        className="group relative bg-card-dark rounded-xl overflow-hidden hover:scale-[1.02] transition-all duration-500 shadow-lg"
                        style={{
                            transitionDelay: `${index * 100}ms`,
                            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                            opacity: isVisible ? 1 : 0
                        }}
                    >
                        <div
                            className="aspect-[3/4] bg-cover bg-center"
                            style={{ backgroundImage: `url('${game.image}')` }}
                        >
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                                <button className="bg-primary text-white p-3 rounded-full hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined text-3xl">play_arrow</span>
                                </button>
                            </div>
                        </div>
                        <div className="p-3">
                            <h4 className="text-white font-bold truncate">{game.title}</h4>
                            <p className="text-[#9ca6ba] text-xs">{game.hoursPlayed} hrs played</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

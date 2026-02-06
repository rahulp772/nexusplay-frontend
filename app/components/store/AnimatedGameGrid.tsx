"use client";

import { useRef, useEffect, useState } from "react";
import StoreGameCard, { StoreGame } from "./StoreGameCard";

interface AnimatedGameGridProps {
    games: StoreGame[];
}

export default function AnimatedGameGrid({ games }: AnimatedGameGridProps) {
    const gridRef = useRef<HTMLDivElement>(null);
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

        if (gridRef.current) {
            observer.observe(gridRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={gridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
            {games.map((game, index) => (
                <div
                    key={game.id}
                    className="transition-all duration-700"
                    style={{
                        transitionDelay: `${index * 80}ms`,
                        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                        opacity: isVisible ? 1 : 0
                    }}
                >
                    <StoreGameCard game={game} />
                </div>
            ))}
        </div>
    );
}

"use client";

import { useRef, useEffect, useState } from "react";
import WishlistCard, { WishlistGame } from "./WishlistCard";

type ViewMode = "grid" | "list";

interface AnimatedWishlistGridProps {
    games: WishlistGame[];
    viewMode: ViewMode;
    onRemove?: (id: string) => void;
}

export default function AnimatedWishlistGrid({ games, viewMode, onRemove }: AnimatedWishlistGridProps) {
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

    // Grid view
    if (viewMode === "grid") {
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
                        <WishlistCard game={game} onRemove={onRemove} />
                    </div>
                ))}
            </div>
        );
    }

    // List view
    return (
        <div ref={gridRef} className="flex flex-col gap-3">
            {games.map((game, index) => (
                <div
                    key={game.id}
                    className="flex gap-4 p-4 rounded-xl border transition-all duration-500 hover:border-primary/50 group"
                    style={{
                        backgroundColor: "var(--bg-card)",
                        borderColor: "var(--border-color)",
                        transitionDelay: `${index * 50}ms`,
                        transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                        opacity: isVisible ? 1 : 0
                    }}
                >
                    {/* Image */}
                    <div
                        className="w-32 h-20 rounded-lg bg-cover bg-center flex-shrink-0"
                        style={{ backgroundImage: `url("${game.image}")` }}
                    />

                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-center min-w-0">
                        <h3 className="font-bold truncate group-hover:text-primary transition-colors" style={{ color: "var(--text-primary)" }}>
                            {game.title}
                        </h3>
                        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                            {game.genre} {game.releaseInfo && `• ${game.releaseInfo}`}
                        </p>
                    </div>

                    {/* Price & Actions */}
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            {game.discount && (
                                <span className="text-xs px-2 py-0.5 rounded bg-green-500/20 text-green-400 font-medium mr-2">
                                    -{game.discount}%
                                </span>
                            )}
                            {game.isFree ? (
                                <span className="font-bold text-green-400">Free</span>
                            ) : game.price ? (
                                <div>
                                    {game.originalPrice && (
                                        <span className="text-sm line-through mr-2" style={{ color: "var(--text-muted)" }}>
                                            ${game.originalPrice.toFixed(2)}
                                        </span>
                                    )}
                                    <span className="font-bold" style={{ color: "var(--text-primary)" }}>
                                        ${game.price.toFixed(2)}
                                    </span>
                                </div>
                            ) : null}
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={() => onRemove?.(game.id)}
                                className="flex size-10 items-center justify-center rounded-lg transition-colors"
                                style={{ backgroundColor: "var(--bg-surface)", color: "var(--text-secondary)" }}
                            >
                                <span className="material-symbols-outlined text-xl">delete</span>
                            </button>
                            <button
                                className="px-4 h-10 bg-primary hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors text-sm"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

export interface Game {
    id: string;
    title: string;
    image: string;
    genres: string[];
    price: number;
    originalPrice?: number;
    discount?: number;
    isNew?: boolean;
}

interface GameCardProps {
    game: Game;
    index?: number;
}

export default function GameCard({ game, index = 0 }: GameCardProps) {
    const { isInWishlist, toggleItem } = useWishlist();
    const { requireAuth } = useAuth();
    const isWishlisted = isInWishlist(game.id);
    const animationDelay = `${index * 100}ms`;
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const handleWishlistToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        if (!requireAuth()) return;
        toggleItem({
            id: game.id,
            title: game.title,
            image: game.image,
            genres: game.genres,
            price: game.price,
            originalPrice: game.originalPrice,
            discount: game.discount,
        });
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const xc = rect.width / 2;
        const yc = rect.height / 2;

        const dx = x - xc;
        const dy = y - yc;

        setTilt({
            x: dy / yc * 10, // Max 10 degrees tilt
            y: -dx / xc * 10
        });
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        setTilt({ x: 0, y: 0 });
    };

    return (
        <Link
            href={`/games/${game.id}`}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={handleMouseLeave}
            className="group perspective-1000 relative flex flex-col overflow-hidden rounded-xl bg-card-dark transition-all duration-300 cursor-pointer animate-fadeInUp opacity-0"
            style={{
                animationDelay,
                animationFillMode: "forwards",
                transform: isHovering ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.05, 1.05, 1.05)` : 'none',
                transition: isHovering ? 'none' : 'all 0.5s ease'
            }}
        >
            {/* Glossy Overlay */}
            {isHovering && (
                <div
                    className="absolute inset-0 z-30 pointer-events-none"
                    style={{
                        background: `radial-gradient(circle at ${(tilt.y + 10) * 5}% ${(tilt.x + 10) * 5}%, rgba(255,255,255,0.1) 0%, transparent 80%)`
                    }}
                />
            )}
            {/* Discount Badge */}
            {game.discount && (
                <div className="absolute top-3 left-3 z-10 rounded bg-primary px-2 py-1 text-xs font-bold text-white shadow-lg animate-float">
                    -{game.discount}%
                </div>
            )}

            {/* New Badge */}
            {game.isNew && !game.discount && (
                <div className="absolute top-3 left-3 z-10 rounded bg-[#FFC107] text-black px-2 py-1 text-xs font-bold shadow-lg animate-float">
                    NEW
                </div>
            )}

            {/* Image Container */}
            <div className="relative aspect-[3/4] w-full overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url("${game.image}")` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent opacity-60"></div>

                {/* Glass Effect Overlay */}
                <div className="absolute inset-0 opacity-0 transition-all duration-300 group-hover:opacity-100 pointer-events-none"
                    style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
                        borderTop: '1px solid rgba(255,255,255,0.2)',
                        borderLeft: '1px solid rgba(255,255,255,0.1)',
                    }}
                />
            </div>

            {/* Card Content */}
            <div className="flex flex-col gap-2 p-5">
                <h3 className="text-lg font-bold group-hover:text-primary transition-colors duration-300" style={{ color: "var(--text-primary)" }}>
                    {game.title}
                </h3>

                {/* Genre Tags */}
                <div className="flex items-center gap-2 text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                    {game.genres.map((genre, i) => (
                        <span
                            key={genre}
                            className="rounded bg-border-dark px-1.5 py-0.5 transition-all duration-300 group-hover:bg-primary/20 group-hover:text-primary"
                            style={{ transitionDelay: `${i * 50}ms` }}
                        >
                            {genre}
                        </span>
                    ))}
                </div>

                {/* Price & Wishlist */}
                <div className="mt-2 flex items-center justify-between">
                    <div className="flex flex-col">
                        {game.originalPrice && (
                            <span className="text-xs text-gray-500 line-through">
                                ${game.originalPrice.toFixed(2)}
                            </span>
                        )}
                        <span className="text-lg font-bold group-hover:text-primary transition-colors duration-300" style={{ color: "var(--text-primary)" }}>
                            ${game.price.toFixed(2)}
                        </span>
                    </div>
                    <button
                        onClick={handleWishlistToggle}
                        className={`transition-all duration-300 hover:scale-125 active:scale-95 ${isWishlisted ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
                    >
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
                    </button>
                </div>
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: "0 0 30px -10px rgba(13, 89, 242, 0.4)" }}></div>
        </Link>
    );
}


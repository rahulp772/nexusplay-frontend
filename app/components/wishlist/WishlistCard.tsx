"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../../context/CartContext";

export interface WishlistGame {
    id: string;
    title: string;
    image: string;
    genre?: string;
    releaseInfo: string;
    price: number;
    originalPrice?: number;
    discount?: number;
    isFree?: boolean;
    type?: "game" | "bundle";
    bundleGames?: { title: string; image: string }[];
}

interface WishlistCardProps {
    game: WishlistGame;
    onRemove?: (id: string) => void;
}

export default function WishlistCard({ game, onRemove }: WishlistCardProps) {
    const { addItem } = useCart();
    const hasDiscount = game.discount && game.discount > 0;
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [showGames, setShowGames] = useState(false);
    const isBundle = game.type === "bundle";

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xc = rect.width / 2;
        const yc = rect.height / 2;
        setTilt({
            x: (y - yc) / yc * 6,
            y: -(x - xc) / xc * 6
        });
    };

    const handleMouseLeave = () => {
        setIsHovering(false);
        setTilt({ x: 0, y: 0 });
    };

    const handleAddToCart = () => {
        addItem({
            id: game.id,
            title: game.title,
            image: game.image,
            price: game.price,
            originalPrice: game.originalPrice,
            type: game.type,
            bundleGames: game.bundleGames,
        });
    };

    // Get the correct link for game vs bundle
    const itemLink = isBundle
        ? `/store/bundle/${game.id.replace('bundle-', '')}`
        : `/games/${game.id}`;

    return (
        <div
            className="group perspective-1000 relative flex flex-col gap-3 rounded-2xl p-3 transition-all duration-300"
            style={{ backgroundColor: "var(--bg-card)" }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={handleMouseLeave}
        >
            {/* Glossy Overlay */}
            {isHovering && (
                <div
                    className="absolute inset-0 z-30 pointer-events-none rounded-2xl"
                    style={{
                        background: `radial-gradient(circle at ${(tilt.y + 6) * 8}% ${(tilt.x + 6) * 8}%, rgba(255,255,255,0.08) 0%, transparent 60%)`
                    }}
                />
            )}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl">
                {/* Bundle Badge */}
                {isBundle && (
                    <div className="absolute top-3 left-3 z-10 flex gap-2">
                        <span className="bg-gradient-to-r from-purple-600 to-purple-500 text-white text-xs font-bold px-2.5 py-1 rounded-md flex items-center gap-1 shadow-lg">
                            <span className="material-symbols-outlined text-sm">inventory_2</span>
                            BUNDLE
                        </span>
                    </div>
                )}

                {/* Genre Badge (for games only) */}
                {!isBundle && game.genre && !hasDiscount && (
                    <div className="absolute top-3 left-3 z-10 flex gap-2">
                        <span className="bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded-md border border-white/10">
                            {game.genre}
                        </span>
                    </div>
                )}

                {/* Discount Badge */}
                {hasDiscount && (
                    <div className="absolute top-3 right-3 z-10">
                        <span className={`text-white text-xs font-black px-2 py-1 rounded shadow-lg ${isBundle ? 'bg-green-500 shadow-green-500/40' : 'bg-primary shadow-primary/40'}`}>
                            -{game.discount}%
                        </span>
                    </div>
                )}

                {/* Image */}
                <Link href={itemLink}>
                    <div
                        className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url("${game.image}")` }}
                    />
                </Link>

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>

            <div className="flex flex-col gap-1 px-1">
                <Link href={itemLink}>
                    <h3 className="text-lg font-bold leading-tight line-clamp-1 group-hover:text-primary transition-colors" style={{ color: "var(--text-primary)" }}>
                        {game.title}
                    </h3>
                </Link>

                {/* Bundle Games Count */}
                {isBundle && game.bundleGames && (
                    <button
                        onClick={() => setShowGames(!showGames)}
                        className="text-left text-xs text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1"
                    >
                        <span className="material-symbols-outlined text-sm">
                            {showGames ? "expand_less" : "expand_more"}
                        </span>
                        {game.bundleGames.length} games included
                    </button>
                )}

                <div className="flex items-center justify-between mt-1">
                    <div className="flex flex-col">
                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>{game.releaseInfo}</span>
                        {hasDiscount ? (
                            <div className="flex items-center gap-2">
                                <span className="text-xs line-through" style={{ color: "var(--text-muted)" }}>${game.originalPrice?.toFixed(2)}</span>
                                <span className={`text-lg font-bold ${isBundle ? 'text-green-400' : 'text-primary'}`}>${game.price.toFixed(2)}</span>
                            </div>
                        ) : (
                            <span className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                                {game.isFree ? "Free to Play" : `$${game.price.toFixed(2)}`}
                            </span>
                        )}
                    </div>

                    {game.isFree ? (
                        <button className="h-10 px-4 rounded-full bg-[#282e39] hover:bg-primary hover:text-white transition-colors text-white gap-2 font-bold text-sm flex items-center">
                            <span className="material-symbols-outlined text-[18px]">download</span>
                            Install
                        </button>
                    ) : (
                        <button
                            onClick={handleAddToCart}
                            aria-label="Add to cart"
                            className={`size-10 rounded-full flex items-center justify-center transition-colors ${isBundle
                                    ? "bg-purple-500 text-white hover:bg-purple-400 shadow-lg shadow-purple-500/20"
                                    : hasDiscount
                                        ? "bg-primary text-white hover:bg-primary/80 shadow-lg shadow-primary/20"
                                        : "bg-[#282e39] text-white hover:bg-primary"
                                }`}
                        >
                            <span className="material-symbols-outlined text-[20px]">shopping_cart_checkout</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Bundle Games List (Expandable) */}
            {isBundle && game.bundleGames && showGames && (
                <div className="px-1 pb-1">
                    <div className="p-3 rounded-xl border border-purple-500/20 bg-purple-500/5 space-y-2">
                        {game.bundleGames.map((bundleGame, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <div
                                    className="w-8 h-10 rounded bg-cover bg-center flex-shrink-0"
                                    style={{ backgroundImage: `url('${bundleGame.image}')` }}
                                />
                                <span className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>{bundleGame.title}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Hover Actions */}
            <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0 duration-300 z-20">
                <button
                    onClick={() => onRemove?.(game.id)}
                    className="size-8 rounded-lg bg-black/50 backdrop-blur-md text-white hover:bg-red-500 flex items-center justify-center transition-colors"
                    title="Remove"
                >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
                <button
                    className="size-8 rounded-lg bg-black/50 backdrop-blur-md text-white hover:bg-primary flex items-center justify-center transition-colors"
                    title="Notify me"
                >
                    <span className="material-symbols-outlined text-[18px]">notifications</span>
                </button>
            </div>
        </div>
    );
}

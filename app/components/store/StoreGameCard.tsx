"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";

export interface StoreGame {
    id: string;
    title: string;
    image: string;
    genre: string;
    price: number;
    originalPrice?: number;
    discount?: number;
    rating: number;
    badge?: "new" | "early-access";
    platforms: ("pc" | "console" | "mobile")[];
    isFree?: boolean;
}

interface StoreGameCardProps {
    game: StoreGame;
}

export default function StoreGameCard({ game }: StoreGameCardProps) {
    const { addItem } = useCart();
    const { isInWishlist, toggleItem } = useWishlist();
    const { requireAuth } = useAuth();
    const isWishlisted = isInWishlist(game.id);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [showDownloadPrompt, setShowDownloadPrompt] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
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

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        if (!requireAuth()) return;

        // Free games show download prompt instead of adding to cart
        if (game.isFree) {
            setShowDownloadPrompt(true);
            return;
        }

        addItem({
            id: game.id,
            title: game.title,
            image: game.image,
            price: game.price,
            originalPrice: game.originalPrice,
        });
    };

    const handleWishlistToggle = (e: React.MouseEvent) => {
        e.preventDefault();
        if (!requireAuth()) return;
        toggleItem({
            id: game.id,
            title: game.title,
            image: game.image,
            genre: game.genre,
            price: game.price,
            originalPrice: game.originalPrice,
            discount: game.discount,
            isFree: game.isFree,
        });
    };

    return (
        <>
            <Link
                href={`/games/${game.id}`}
                className="group perspective-1000 flex flex-col cursor-pointer"
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={handleMouseLeave}
                style={{
                    transform: isHovering ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.02, 1.02, 1.02)` : 'none',
                    transition: isHovering ? 'none' : 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)'
                }}
            >
                {/* Card Container */}
                <div className="relative rounded-2xl">
                    {/* Animated border glow - only visible on hover */}
                    {isHovering && (
                        <div
                            className="absolute -inset-[1px] rounded-2xl pointer-events-none"
                            style={{
                                background: "linear-gradient(135deg, #0d59f2, #a855f7, #ec4899, #06b6d4, #0d59f2)",
                                backgroundSize: "300% 300%",
                                animation: "gradientShift 3s ease infinite",
                                filter: "blur(0px)",
                                zIndex: 0
                            }}
                        />
                    )}

                    {/* Inner Card */}
                    <div
                        className="relative rounded-2xl overflow-hidden transition-all duration-300"
                        style={{
                            backgroundColor: "var(--bg-card)",
                            border: isHovering ? "none" : "1px solid var(--border-color)",
                            boxShadow: isHovering
                                ? `0 0 20px 2px rgba(13, 89, 242, 0.4),
                               0 0 40px 4px rgba(168, 85, 247, 0.3),
                               0 0 60px 6px rgba(236, 72, 153, 0.2)`
                                : "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                            zIndex: 1
                        }}
                    >
                        {/* Image Container */}
                        <div className="relative w-full aspect-[3/4] overflow-hidden">
                            {/* Background Image */}
                            <img
                                alt={game.title}
                                src={game.image}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Gradient Overlays */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Light Sweep Effect */}
                            {isHovering && (
                                <div
                                    className="absolute inset-0 z-10 pointer-events-none"
                                    style={{
                                        background: `radial-gradient(circle at ${(tilt.y + 6) * 8}% ${(tilt.x + 6) * 8}%, rgba(255,255,255,0.15) 0%, transparent 50%)`
                                    }}
                                />
                            )}

                            {/* Top Badges Row */}
                            <div className="absolute top-3 left-3 right-3 z-20 flex justify-between items-start">
                                {/* Left: Status Badge */}
                                <div className="flex flex-col gap-2">
                                    {game.badge && (
                                        <span className={`inline-flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider backdrop-blur-md shadow-lg ${game.badge === "new"
                                            ? "bg-primary/90 text-white"
                                            : "bg-amber-500/90 text-black"
                                            }`}>
                                            <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>
                                                {game.badge === "new" ? "new_releases" : "construction"}
                                            </span>
                                            {game.badge === "new" ? "New" : "Early Access"}
                                        </span>
                                    )}
                                    {game.discount && game.discount > 0 && (
                                        <span className="inline-flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-lg uppercase bg-green-500 text-white shadow-lg">
                                            <span className="material-symbols-outlined text-xs">sell</span>
                                            -{game.discount}%
                                        </span>
                                    )}
                                </div>

                                {/* Right: Wishlist Button */}
                                <button
                                    onClick={handleWishlistToggle}
                                    className={`h-9 w-9 rounded-xl backdrop-blur-md flex items-center justify-center transition-all shadow-lg ${isWishlisted
                                        ? 'bg-pink-500 text-white scale-110'
                                        : 'bg-black/40 text-white hover:bg-pink-500 hover:scale-110'
                                        }`}
                                >
                                    <span
                                        className="material-symbols-outlined text-lg"
                                        style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}
                                    >
                                        favorite
                                    </span>
                                </button>
                            </div>

                            {/* Bottom Info Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 z-20 p-4">
                                {/* Rating & Platforms */}
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1.5 rounded-lg">
                                        <span className="material-symbols-outlined text-yellow-400 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                        <span className="text-white text-xs font-bold">{game.rating.toFixed(1)}</span>
                                    </div>
                                    <div className="flex gap-1.5">
                                        {game.platforms.includes("pc") && (
                                            <span className="w-7 h-7 rounded-lg bg-black/60 backdrop-blur-md flex items-center justify-center">
                                                <span className="material-symbols-outlined text-white/80 text-sm">desktop_windows</span>
                                            </span>
                                        )}
                                        {game.platforms.includes("console") && (
                                            <span className="w-7 h-7 rounded-lg bg-black/60 backdrop-blur-md flex items-center justify-center">
                                                <span className="material-symbols-outlined text-white/80 text-sm">stadia_controller</span>
                                            </span>
                                        )}
                                        {game.platforms.includes("mobile") && (
                                            <span className="w-7 h-7 rounded-lg bg-black/60 backdrop-blur-md flex items-center justify-center">
                                                <span className="material-symbols-outlined text-white/80 text-sm">phone_iphone</span>
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Title & Genre */}
                                <h3 className="text-white text-lg font-bold truncate group-hover:text-primary transition-colors mb-1">
                                    {game.title}
                                </h3>
                                <p className="text-gray-400 text-xs truncate">{game.genre}</p>
                            </div>
                        </div>

                        {/* Card Footer - Price & Action */}
                        <div className="p-4 flex items-center justify-between" style={{ backgroundColor: "var(--bg-surface)" }}>
                            {/* Price */}
                            <div className="flex flex-col">
                                {game.originalPrice && game.originalPrice !== game.price && (
                                    <span className="text-gray-500 line-through text-xs">
                                        ${game.originalPrice.toFixed(2)}
                                    </span>
                                )}
                                <span className={`font-bold text-lg ${game.isFree ? "text-green-400" : ""}`} style={{ color: game.isFree ? undefined : "var(--text-primary)" }}>
                                    {game.isFree ? "Free" : `$${game.price.toFixed(2)}`}
                                </span>
                            </div>

                            {/* Add to Cart Button */}
                            <button
                                onClick={handleAddToCart}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all hover:scale-105"
                                style={{
                                    backgroundColor: game.isFree ? "#22c55e" : "var(--primary)",
                                    color: "white"
                                }}
                            >
                                <span className="material-symbols-outlined text-lg">
                                    {game.isFree ? "play_arrow" : "shopping_cart"}
                                </span>
                                {game.isFree ? "Play" : "Add"}
                            </button>
                        </div>
                    </div>
                </div>
            </Link>

            {/* Download Client Prompt Modal */}
            {
                showDownloadPrompt && (
                    <div
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                        onClick={() => setShowDownloadPrompt(false)}
                    >
                        {/* Backdrop */}
                        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

                        {/* Modal */}
                        <div
                            className="relative z-10 w-full max-w-md rounded-2xl p-6 border"
                            style={{
                                backgroundColor: "var(--bg-card)",
                                borderColor: "var(--border-color)"
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Icon */}
                            <div className="flex justify-center mb-4">
                                <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                                    style={{ backgroundColor: "rgba(34, 197, 94, 0.15)" }}
                                >
                                    <span className="material-symbols-outlined text-4xl text-green-400">download</span>
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-center mb-2" style={{ color: "var(--text-primary)" }}>
                                Download NexusPlay Client
                            </h3>
                            <p className="text-center text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
                                To play <strong className="text-green-400">{game.title}</strong>, you need to download and install the NexusPlay desktop client.
                            </p>

                            {/* Buttons */}
                            <div className="flex flex-col gap-3">
                                <button
                                    className="w-full py-3 px-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                                    style={{ backgroundColor: "#22c55e" }}
                                    onClick={() => {
                                        // In real app, this would download the client
                                        alert("Download starting... (This is a demo)");
                                        setShowDownloadPrompt(false);
                                    }}
                                >
                                    <span className="material-symbols-outlined">download</span>
                                    Download for Windows
                                </button>
                                <button
                                    className="w-full py-3 px-4 rounded-xl font-medium transition-colors hover:bg-white/10"
                                    style={{
                                        color: "var(--text-secondary)",
                                        border: "1px solid var(--border-color)"
                                    }}
                                    onClick={() => setShowDownloadPrompt(false)}
                                >
                                    Maybe Later
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }
        </>
    );
}



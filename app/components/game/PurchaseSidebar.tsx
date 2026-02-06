"use client";

import { useState } from "react";
import { useWishlist } from "../../context/WishlistContext";
import { useAuth } from "../../context/AuthContext";

interface Edition {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    description: string;
    isRecommended?: boolean;
}

interface GameInfo {
    developer: string;
    publisher: string;
    platforms: ("pc" | "console")[];
    tags: string[];
}

interface GameData {
    id: string;
    title: string;
    image: string;
    price: number;
    originalPrice?: number;
    discount?: number;
    releaseInfo?: string;
}

interface PurchaseSidebarProps {
    editions: Edition[];
    gameInfo: GameInfo;
    gameData?: GameData;
    accentColor?: string;
}

export default function PurchaseSidebar({ editions, gameInfo, gameData, accentColor = "#3b82f6" }: PurchaseSidebarProps) {
    const { isInWishlist, toggleItem } = useWishlist();
    const { requireAuth } = useAuth();
    const isWishlisted = gameData ? isInWishlist(gameData.id) : false;
    const [selectedEdition, setSelectedEdition] = useState(
        editions.find((e) => e.isRecommended)?.id || editions[0]?.id
    );

    const handlePurchase = () => {
        if (!requireAuth()) return;
        // TODO: Implement purchase flow
        alert('Purchase flow would start here');
    };

    const handleWishlistToggle = () => {
        if (!requireAuth()) return;
        if (gameData) {
            toggleItem({
                id: gameData.id,
                title: gameData.title,
                image: gameData.image,
                price: gameData.price,
                originalPrice: gameData.originalPrice,
                discount: gameData.discount,
                releaseInfo: gameData.releaseInfo,
            });
        }
    };

    return (
        <div className="sticky top-24 flex flex-col gap-4">
            {/* Purchase Module */}
            <div className="bg-card-dark border border-border-dark rounded-xl p-6 shadow-2xl flex flex-col gap-6">
                <div className="flex items-center justify-between pb-4 border-b border-border-dark">
                    <h2 className="text-xl font-bold">Select Edition</h2>
                    <a className="text-xs text-[#9ca6ba] underline cursor-pointer" href="#">
                        Compare
                    </a>
                </div>

                {/* Edition Selector */}
                <div className="flex flex-col gap-3">
                    {editions.map((edition) => (
                        <label key={edition.id} className="cursor-pointer relative group">
                            <input
                                type="radio"
                                name="edition"
                                value={edition.id}
                                checked={selectedEdition === edition.id}
                                onChange={() => setSelectedEdition(edition.id)}
                                className="peer sr-only"
                            />
                            <div
                                className={`p-4 rounded-lg border-2 transition-all relative overflow-hidden ${selectedEdition === edition.id
                                    ? "bg-opacity-10"
                                    : "border-border-dark bg-background-dark hover:border-gray-500"
                                    }`}
                                style={{
                                    borderColor: selectedEdition === edition.id ? accentColor : undefined,
                                    backgroundColor: selectedEdition === edition.id
                                        ? `${accentColor}15`
                                        : undefined,
                                    boxShadow: selectedEdition === edition.id && edition.isRecommended
                                        ? `0 0 20px ${accentColor}25`
                                        : undefined,
                                }}
                            >
                                {edition.isRecommended && (
                                    <div
                                        className="absolute top-0 right-0 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl"
                                        style={{ backgroundColor: accentColor }}
                                    >
                                        RECOMMENDED
                                    </div>
                                )}
                                <div className="flex justify-between items-center mb-1">
                                    <span
                                        className="font-bold"
                                        style={{
                                            color: selectedEdition === edition.id && edition.isRecommended
                                                ? accentColor
                                                : "white"
                                        }}
                                    >
                                        {edition.name}
                                    </span>
                                    <div className="flex flex-col items-end">
                                        {edition.originalPrice && (
                                            <span className="text-xs text-[#9ca6ba] line-through">
                                                ${edition.originalPrice.toFixed(2)}
                                            </span>
                                        )}
                                        <span className="font-bold text-lg text-white">${edition.price.toFixed(2)}</span>
                                    </div>
                                </div>
                                <p className={`text-xs ${edition.isRecommended && selectedEdition === edition.id ? "text-gray-300" : "text-[#9ca6ba]"}`}>
                                    {edition.description}
                                </p>
                            </div>
                        </label>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3 mt-2">
                    <button
                        onClick={handlePurchase}
                        className="w-full h-14 text-white font-bold text-lg rounded-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                        style={{
                            backgroundColor: accentColor,
                            boxShadow: `0 8px 25px ${accentColor}40`,
                        }}
                    >
                        <span>Purchase Now</span>
                        <span className="material-symbols-outlined">shopping_cart</span>
                    </button>
                    <button
                        onClick={handleWishlistToggle}
                        className={`w-full h-12 font-bold text-sm rounded-lg transition-all flex items-center justify-center gap-2 ${isWishlisted ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-[#282e39] hover:bg-[#3b4354] text-white'}`}
                    >
                        <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
                        <span>{isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>
                    </button>
                </div>

                {/* Guarantee */}
                <div className="flex items-center justify-center gap-2 text-[#9ca6ba] text-xs">
                    <span className="material-symbols-outlined text-[16px]">verified_user</span>
                    <span>14-day money back guarantee</span>
                </div>
            </div>

            {/* Game Info Card */}
            <div className="bg-card-dark border border-border-dark rounded-xl p-6 flex flex-col gap-4 text-sm">
                <div className="flex justify-between items-center border-b border-border-dark pb-3">
                    <span className="text-[#9ca6ba]">Developer</span>
                    <span className="text-white font-medium hover:cursor-pointer transition-colors" style={{ color: "white" }}>
                        {gameInfo.developer}
                    </span>
                </div>
                <div className="flex justify-between items-center border-b border-border-dark pb-3">
                    <span className="text-[#9ca6ba]">Publisher</span>
                    <span className="text-white font-medium hover:cursor-pointer transition-colors">
                        {gameInfo.publisher}
                    </span>
                </div>
                <div className="flex justify-between items-center pb-1">
                    <span className="text-[#9ca6ba]">Platform</span>
                    <div className="flex gap-2 text-white">
                        {gameInfo.platforms.includes("pc") && (
                            <span className="material-symbols-outlined text-[18px]" title="Windows">desktop_windows</span>
                        )}
                        {gameInfo.platforms.includes("console") && (
                            <span className="material-symbols-outlined text-[18px]" title="Console">gamepad</span>
                        )}
                    </div>
                </div>
                <div className="mt-2 pt-4 border-t border-border-dark">
                    <p className="text-xs text-[#9ca6ba] mb-2">Tags:</p>
                    <div className="flex flex-wrap gap-2">
                        {gameInfo.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2 py-1 rounded text-xs text-white cursor-pointer transition-all hover:scale-105"
                                style={{
                                    backgroundColor: `${accentColor}25`,
                                    border: `1px solid ${accentColor}40`,
                                }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

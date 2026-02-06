"use client";

import { useState, useMemo } from "react";
import { useWishlist, WishlistItem } from "../context/WishlistContext";
import Navbar from "../components/Navbar";
import WishlistHeader from "../components/wishlist/WishlistHeader";
import WishlistFilters, { SortOption, FilterOption, ViewMode } from "../components/wishlist/WishlistFilters";
import AnimatedWishlistGrid from "../components/wishlist/AnimatedWishlistGrid";
import { WishlistGame } from "../components/wishlist/WishlistCard";
import RecentlyViewedList from "../components/wishlist/RecentlyViewedList";
import WishlistFooter from "../components/wishlist/WishlistFooter";

// Realistic recently viewed games data
const recentlyViewed = [
    {
        id: "rv-hollow-knight",
        title: "Hollow Knight",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400",
        genre: "Metroidvania",
        year: 2017,
        price: 14.99,
    },
    {
        id: "rv-hades",
        title: "Hades",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400",
        genre: "Roguelike",
        year: 2020,
        price: 24.99,
    },
    {
        id: "rv-celeste",
        title: "Celeste",
        image: "https://images.unsplash.com/photo-1493711662062-fa541f7f39d3?w=400",
        genre: "Platformer",
        year: 2018,
        price: 19.99,
    },
    {
        id: "rv-ori",
        title: "Ori and the Will of the Wisps",
        image: "https://images.unsplash.com/photo-1504309092620-4d0ec726efa4?w=400",
        genre: "Platformer",
        year: 2020,
        price: 29.99,
    },
];

// Convert WishlistItem to WishlistGame format
function convertToWishlistGame(item: WishlistItem): WishlistGame {
    return {
        id: item.id,
        title: item.title,
        image: item.image,
        genre: item.genre || (item.genres ? item.genres[0] : undefined),
        releaseInfo: item.releaseInfo || (item.type === "bundle" ? "Bundle Deal" : "Available Now"),
        price: item.price,
        originalPrice: item.originalPrice,
        discount: item.discount,
        isFree: item.isFree,
        type: item.type,
        bundleGames: item.bundleGames,
    };
}

export default function WishlistPage() {
    const { items, itemCount, removeItem } = useWishlist();

    // Filter and sort state
    const [sortBy, setSortBy] = useState<SortOption>("date");
    const [filterBy, setFilterBy] = useState<FilterOption>("all");
    const [viewMode, setViewMode] = useState<ViewMode>("grid");

    // Convert wishlist items to WishlistGame format
    const wishlistGames: WishlistGame[] = items.map(convertToWishlistGame);
    const onSaleCount = wishlistGames.filter((g) => g.discount).length;

    // Apply filters and sorting
    const filteredAndSortedGames = useMemo(() => {
        let result = [...wishlistGames];

        // Apply filters
        if (filterBy === "on-sale") {
            result = result.filter((game) => game.discount && game.discount > 0);
        } else if (filterBy === "under-20") {
            result = result.filter((game) => game.price && game.price < 20);
        }

        // Apply sorting
        switch (sortBy) {
            case "name":
                result.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case "price":
                result.sort((a, b) => (a.price || 0) - (b.price || 0));
                break;
            case "discount":
                result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
                break;
            case "date":
            default:
                // Keep original order (newest first)
                break;
        }

        return result;
    }, [wishlistGames, filterBy, sortBy]);

    const handleRemove = (id: string) => {
        removeItem(id);
    };

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col">
            <Navbar />

            <main className="flex-1 flex justify-center py-8 px-4 md:px-8 lg:px-20 xl:px-40">
                <div className="layout-content-container flex flex-col max-w-[1280px] w-full gap-8">
                    <WishlistHeader itemCount={itemCount} walletBalance={142.5} />
                    <WishlistFilters
                        onSaleCount={onSaleCount}
                        sortBy={sortBy}
                        filterBy={filterBy}
                        viewMode={viewMode}
                        onSortChange={setSortBy}
                        onFilterChange={setFilterBy}
                        onViewModeChange={setViewMode}
                    />

                    {/* Empty State */}
                    {wishlistGames.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <span className="material-symbols-outlined text-[80px] text-gray-600 mb-4">favorite_border</span>
                            <h3 className="text-2xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>Your Wishlist is Empty</h3>
                            <p className="mb-6 max-w-md" style={{ color: "var(--text-secondary)" }}>
                                Start adding games to your wishlist by clicking the heart icon on any game you're interested in.
                            </p>
                            <a
                                href="/games"
                                className="px-6 py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-colors"
                            >
                                Browse Games
                            </a>
                        </div>
                    ) : filteredAndSortedGames.length === 0 ? (
                        // No results after filtering
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <span className="material-symbols-outlined text-[60px] text-gray-600 mb-4">filter_list_off</span>
                            <h3 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>No Games Match Your Filters</h3>
                            <p className="mb-4" style={{ color: "var(--text-secondary)" }}>
                                Try adjusting your filter settings.
                            </p>
                            <button
                                onClick={() => setFilterBy("all")}
                                className="px-4 py-2 border border-primary text-primary hover:bg-primary hover:text-white rounded-lg transition-colors"
                            >
                                Clear Filters
                            </button>
                        </div>
                    ) : (
                        <AnimatedWishlistGrid
                            games={filteredAndSortedGames}
                            viewMode={viewMode}
                            onRemove={handleRemove}
                        />
                    )}

                    <RecentlyViewedList games={recentlyViewed} />
                </div>
            </main>

            <WishlistFooter />
        </div>
    );
}

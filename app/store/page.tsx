"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PromoBannerCarousel from "../components/store/PromoBannerCarousel";
import FlashSaleTimer from "../components/store/FlashSaleTimer";
import BundleCard from "../components/store/BundleCard";
import SaleCategoryCard from "../components/store/SaleCategoryCard";
import QuickDealCard from "../components/store/QuickDealCard";
import GameCard from "../components/GameCard";
import {
    flashDeals,
    topSellers,
    bundles,
    saleCategories,
    storeStats,
} from "../data/store";
import { gamesData } from "../data/games";

export default function StorePage() {
    // Get featured games for display
    const featuredGames = gamesData.filter(g => g.isFeatured).slice(0, 4);
    const newReleases = gamesData.filter(g => g.isNew).slice(0, 4);

    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Hero Section */}
                <div className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background-dark to-background-dark py-12">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        {/* Stats Bar */}
                        <div className="flex flex-wrap justify-center gap-8 mb-8">
                            <div className="text-center">
                                <p className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>{storeStats.totalGames}</p>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Games</p>
                            </div>
                            <div className="w-px bg-border-dark" />
                            <div className="text-center">
                                <p className="text-2xl font-bold text-green-400">{storeStats.activeDeals}</p>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Active Deals</p>
                            </div>
                            <div className="w-px bg-border-dark" />
                            <div className="text-center">
                                <p className="text-2xl font-bold text-primary">{storeStats.happyGamers}</p>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Happy Gamers</p>
                            </div>
                        </div>

                        {/* Promo Banners */}
                        <PromoBannerCarousel />
                    </div>

                    {/* Decorative */}
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
                </div>

                {/* Flash Deals Section */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-3xl text-orange-500">bolt</span>
                            <div>
                                <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Flash Deals</h2>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Limited time offers - don&apos;t miss out!</p>
                            </div>
                        </div>
                        <FlashSaleTimer />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {flashDeals.map((game, index) => (
                            <QuickDealCard key={game.id} game={game} index={index} />
                        ))}
                    </div>
                </div>

                {/* Sale Categories */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12 bg-background-dark/50">
                    <h2 className="text-2xl font-bold mb-8" style={{ color: "var(--text-primary)" }}>Browse by Category</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {saleCategories.map((category, index) => (
                            <SaleCategoryCard key={category.id} category={category} index={index} />
                        ))}
                    </div>
                </div>

                {/* Bundles Section */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-3xl text-purple-400">inventory_2</span>
                            <div>
                                <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Game Bundles</h2>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Save big with curated game collections</p>
                            </div>
                        </div>
                        <Link
                            href="/store/bundles"
                            className="hidden sm:flex items-center gap-2 text-primary font-semibold hover:text-blue-400 transition-colors"
                        >
                            View All
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {bundles.map((bundle, index) => (
                            <BundleCard key={bundle.id} bundle={bundle} index={index} />
                        ))}
                    </div>
                </div>

                {/* Top Sellers */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-3xl text-yellow-400">emoji_events</span>
                            <div>
                                <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Top Sellers</h2>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Most popular games right now</p>
                            </div>
                        </div>
                        <Link
                            href="/games"
                            className="hidden sm:flex items-center gap-2 text-primary font-semibold hover:text-blue-400 transition-colors"
                        >
                            Browse All Games
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {topSellers.map((game, index) => (
                            <GameCard
                                key={game.id}
                                game={game}
                                variant="compact"
                            />
                        ))}
                    </div>
                </div>

                {/* Featured Games */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-3xl text-primary">star</span>
                            <div>
                                <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Featured Games</h2>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Hand-picked by our editors</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredGames.map((game, index) => (
                            <GameCard
                                key={game.id}
                                game={game}
                                variant="large"
                            />
                        ))}
                    </div>
                </div>

                {/* New Releases */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-3xl text-green-400">new_releases</span>
                            <div>
                                <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>New Releases</h2>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Fresh off the press</p>
                            </div>
                        </div>
                        <Link
                            href="/games?filter=new"
                            className="hidden sm:flex items-center gap-2 text-primary font-semibold hover:text-blue-400 transition-colors"
                        >
                            See All New
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {newReleases.map((game, index) => (
                            <GameCard
                                key={game.id}
                                game={game}
                                variant="large"
                            />
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 pb-16">
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/30 via-purple-600/20 to-blue-600/30 border border-primary/20 p-8 lg:p-12">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')] opacity-30" />

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                            <div>
                                <h3 className="text-2xl lg:text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                                    Can&apos;t find what you&apos;re looking for?
                                </h3>
                                <p className="text-gray-300">
                                    Browse our complete catalog of over 50,000 games.
                                </p>
                            </div>
                            <Link
                                href="/games"
                                className="px-8 py-4 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                            >
                                <span className="material-symbols-outlined">sports_esports</span>
                                Browse All Games
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

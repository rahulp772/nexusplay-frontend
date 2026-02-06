"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import GameCard from "../../../components/GameCard";
import { saleCategories, getGamesByIds } from "../../../data/store";

export default function CategoryPage() {
    const params = useParams();
    const categoryId = params.id as string;

    const category = saleCategories.find(c => c.id === categoryId);

    if (!category) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen py-20" style={{ backgroundColor: "var(--bg-primary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10 text-center">
                        <span className="material-symbols-outlined text-6xl text-gray-500 mb-4">category</span>
                        <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            Category Not Found
                        </h1>
                        <p className="mb-8" style={{ color: "var(--text-secondary)" }}>
                            The category you&apos;re looking for doesn&apos;t exist.
                        </p>
                        <Link
                            href="/store"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-colors"
                        >
                            <span className="material-symbols-outlined">arrow_back</span>
                            Back to Store
                        </Link>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    const games = getGamesByIds(category.gameIds);

    // Get all games for this category type for variety
    const allCategoryGames = games;

    return (
        <>
            <Navbar />
            <main className="min-h-screen" style={{ backgroundColor: "var(--bg-primary)" }}>
                {/* Hero Banner */}
                <div className="relative h-[350px] lg:h-[450px] overflow-hidden">
                    {/* Background Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center scale-105"
                        style={{
                            backgroundImage: `url('${category.bannerImage || "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1600"}')`,
                            filter: "blur(2px)"
                        }}
                    />

                    {/* Gradient Overlays */}
                    <div
                        className="absolute inset-0"
                        style={{
                            background: `linear-gradient(135deg, ${category.color}40 0%, transparent 50%, ${category.color}20 100%)`
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/60 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-primary)]/80 via-transparent to-[var(--bg-primary)]/40" />

                    {/* Content */}
                    <div className="relative h-full flex flex-col justify-end pb-12 pt-24 mx-auto max-w-[1440px] px-6 lg:px-10">
                        {/* Category Icon & Title */}
                        <div className="flex items-center gap-6">
                            <div
                                className="w-20 h-20 lg:w-24 lg:h-24 rounded-3xl flex items-center justify-center shadow-2xl"
                                style={{
                                    background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}cc 100%)`,
                                    boxShadow: `0 25px 50px -12px ${category.color}60`
                                }}
                            >
                                <span className="material-symbols-outlined text-white text-4xl lg:text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                                    {category.icon}
                                </span>
                            </div>
                            <div>
                                <h1 className="text-4xl lg:text-6xl font-black text-white mb-2 drop-shadow-lg">
                                    {category.title}
                                </h1>
                                <p className="text-xl text-white/80 font-medium">
                                    {category.subtitle}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12">
                    {/* Description Card */}
                    {category.description && (
                        <div
                            className="p-6 lg:p-8 rounded-2xl mb-12 border"
                            style={{
                                backgroundColor: `${category.color}10`,
                                borderColor: `${category.color}30`
                            }}
                        >
                            <div className="flex items-start gap-4">
                                <span
                                    className="material-symbols-outlined text-2xl mt-1"
                                    style={{ color: category.color }}
                                >
                                    info
                                </span>
                                <p className="text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                                    {category.description}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Stats Bar */}
                    <div className="flex flex-wrap items-center gap-6 mb-8">
                        <div className="flex items-center gap-2">
                            <span
                                className="material-symbols-outlined text-xl"
                                style={{ color: category.color }}
                            >
                                sports_esports
                            </span>
                            <span style={{ color: "var(--text-primary)" }}>
                                <strong>{allCategoryGames.length}</strong> games
                            </span>
                        </div>
                        <div className="w-px h-6 bg-gray-700" />
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-xl text-green-500">
                                sell
                            </span>
                            <span style={{ color: "var(--text-primary)" }}>
                                <strong>{allCategoryGames.filter(g => g.discount).length}</strong> on sale
                            </span>
                        </div>
                    </div>

                    {/* Sort/Filter Bar */}
                    <div
                        className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl mb-8"
                        style={{ backgroundColor: "var(--bg-card)" }}
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
                                Sort by:
                            </span>
                            <button
                                className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                                style={{ backgroundColor: category.color, color: "white" }}
                            >
                                Relevance
                            </button>
                            <button
                                className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-white/10"
                                style={{ color: "var(--text-secondary)" }}
                            >
                                Price: Low to High
                            </button>
                            <button
                                className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-white/10"
                                style={{ color: "var(--text-secondary)" }}
                            >
                                Price: High to Low
                            </button>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-2 rounded-lg hover:bg-white/10 transition-colors" style={{ color: "var(--text-secondary)" }}>
                                <span className="material-symbols-outlined">grid_view</span>
                            </button>
                            <button className="p-2 rounded-lg hover:bg-white/10 transition-colors" style={{ color: "var(--text-secondary)" }}>
                                <span className="material-symbols-outlined">view_list</span>
                            </button>
                        </div>
                    </div>

                    {/* Games Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {allCategoryGames.map((game, index) => (
                            <div
                                key={game.id}
                                className="animate-fadeInUp opacity-0"
                                style={{ animationDelay: `${index * 50}ms`, animationFillMode: "forwards" }}
                            >
                                <GameCard game={game} />
                            </div>
                        ))}
                    </div>

                    {/* Empty State */}
                    {allCategoryGames.length === 0 && (
                        <div className="text-center py-20">
                            <span className="material-symbols-outlined text-6xl text-gray-500 mb-4">inventory_2</span>
                            <h3 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                                No games found
                            </h3>
                            <p style={{ color: "var(--text-secondary)" }}>
                                Check back later for games in this category.
                            </p>
                        </div>
                    )}

                    {/* Browse More CTA */}
                    <div className="mt-16 text-center">
                        <div
                            className="inline-block p-8 rounded-3xl border"
                            style={{
                                backgroundColor: "var(--bg-card)",
                                borderColor: "var(--border-color)"
                            }}
                        >
                            <h3 className="text-2xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                                Looking for more?
                            </h3>
                            <p className="mb-6" style={{ color: "var(--text-secondary)" }}>
                                Explore our full catalog of over 50,000 games
                            </p>
                            <Link
                                href="/games"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold transition-all hover:scale-105"
                                style={{
                                    background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}cc 100%)`,
                                    boxShadow: `0 10px 30px -10px ${category.color}60`
                                }}
                            >
                                <span className="material-symbols-outlined">explore</span>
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

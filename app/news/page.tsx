"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NewsHero from "../components/news/NewsHero";
import NewsCategoryFilter from "../components/news/NewsCategoryFilter";
import NewsGrid from "../components/news/NewsGrid";
import { newsData, getNewsByCategory, NewsCategory } from "../data/news";

export default function NewsPage() {
    const [activeCategory, setActiveCategory] = useState<NewsCategory>("All");
    const [showCount, setShowCount] = useState(6);

    // Get featured article for hero
    const featuredArticle = newsData.find(article => article.isFeatured) || newsData[0];

    // Get filtered articles (excluding featured from main grid)
    const filteredArticles = getNewsByCategory(activeCategory)
        .filter(article => article.id !== featuredArticle.id);

    const displayedArticles = filteredArticles.slice(0, showCount);
    const hasMore = showCount < filteredArticles.length;

    const handleLoadMore = () => {
        setShowCount(prev => prev + 6);
    };

    const handleCategoryChange = (category: NewsCategory) => {
        setActiveCategory(category);
        setShowCount(6); // Reset count when changing category
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Page Header */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 pt-8 pb-6">
                    <div className="flex flex-col gap-2 mb-8">
                        <h1 className="text-4xl lg:text-5xl font-bold" style={{ color: "var(--text-primary)" }}>
                            News & Updates
                        </h1>
                        <p className="text-lg max-w-2xl" style={{ color: "var(--text-secondary)" }}>
                            Stay up to date with the latest gaming news, patch notes, esports coverage, and community highlights.
                        </p>
                    </div>

                    {/* Hero Section */}
                    <NewsHero article={featuredArticle} />
                </div>

                {/* News Content */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12">
                    {/* Category Filter */}
                    <NewsCategoryFilter
                        activeCategory={activeCategory}
                        onCategoryChange={handleCategoryChange}
                    />

                    {/* News Grid */}
                    <NewsGrid articles={displayedArticles} />

                    {/* Load More Button */}
                    {hasMore && (
                        <div className="flex justify-center mt-12">
                            <button
                                onClick={handleLoadMore}
                                className="px-8 py-4 font-bold rounded-lg transition-all hover:scale-105 flex items-center gap-2 border" style={{ backgroundColor: "var(--card-background)", color: "var(--text-primary)", borderColor: "var(--border-color)" }}
                            >
                                Load More Articles
                                <span className="material-symbols-outlined">expand_more</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* Newsletter Section */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 pb-16">
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/20 to-blue-600/20 border border-primary/30 p-8 lg:p-12">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')] opacity-30" />

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                            <div>
                                <h3 className="text-2xl lg:text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                                    Never Miss an Update
                                </h3>
                                <p className="text-gray-300">
                                    Subscribe to our newsletter for weekly gaming news and exclusive content.
                                </p>
                            </div>
                            <div className="flex w-full lg:w-auto gap-3">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 lg:w-80 px-5 py-3 bg-background-dark/80 border border-border-dark rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                                />
                                <button className="px-6 py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-all hover:scale-105 whitespace-nowrap">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

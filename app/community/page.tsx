"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CommunityHero from "../components/community/CommunityHero";
import CategoryFilter from "../components/community/CategoryFilter";
import DiscussionCard from "../components/community/DiscussionCard";
import TrendingTopics from "../components/community/TrendingTopics";
import CommunityStats from "../components/community/CommunityStats";
import { getDiscussionsByCategory, DiscussionCategory } from "../data/community";

export default function CommunityPage() {
    const [activeCategory, setActiveCategory] = useState<DiscussionCategory>("All");
    const [showCount, setShowCount] = useState(6);

    const filteredPosts = getDiscussionsByCategory(activeCategory);
    const displayedPosts = filteredPosts.slice(0, showCount);
    const hasMore = showCount < filteredPosts.length;

    const handleLoadMore = () => {
        setShowCount(prev => prev + 6);
    };

    const handleCategoryChange = (category: DiscussionCategory) => {
        setActiveCategory(category);
        setShowCount(6);
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Page Header */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 pt-8 pb-6">
                    <div className="flex flex-col gap-2 mb-8">
                        <h1 className="text-4xl lg:text-5xl font-bold" style={{ color: "var(--text-primary)" }}>
                            Community
                        </h1>
                        <p className="text-lg max-w-2xl" style={{ color: "var(--text-secondary)" }}>
                            Join the conversation with millions of gamers. Share tips, find teammates, showcase your achievements, and connect with the community.
                        </p>
                    </div>

                    {/* Hero Section */}
                    <CommunityHero />
                </div>

                {/* Main Content */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Column - Discussions */}
                        <div className="lg:col-span-8">
                            {/* Category Filter */}
                            <CategoryFilter
                                activeCategory={activeCategory}
                                onCategoryChange={handleCategoryChange}
                            />

                            {/* Discussions Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {displayedPosts.map((post, index) => (
                                    <DiscussionCard
                                        key={post.id}
                                        post={post}
                                        index={index}
                                    />
                                ))}
                            </div>

                            {/* Empty State */}
                            {displayedPosts.length === 0 && (
                                <div className="text-center py-16">
                                    <span className="material-symbols-outlined text-6xl text-gray-600 mb-4">forum</span>
                                    <p className="text-lg" style={{ color: "var(--text-secondary)" }}>No discussions in this category yet.</p>
                                    <p className="text-gray-500 text-sm">Be the first to start a conversation!</p>
                                </div>
                            )}

                            {/* Load More Button */}
                            {hasMore && (
                                <div className="flex justify-center mt-12">
                                    <button
                                        onClick={handleLoadMore}
                                        className="px-8 py-4 font-bold rounded-lg transition-all hover:scale-105 flex items-center gap-2 border" style={{ backgroundColor: "var(--card-background)", color: "var(--text-primary)", borderColor: "var(--border-color)" }}
                                    >
                                        Load More Discussions
                                        <span className="material-symbols-outlined">expand_more</span>
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 space-y-6">
                            <TrendingTopics />
                            <CommunityStats />

                            {/* Community Guidelines Card */}
                            <div className="bg-card-dark rounded-xl border border-border-dark p-5">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="material-symbols-outlined text-primary">gavel</span>
                                    <h3 className="font-bold" style={{ color: "var(--text-primary)" }}>Community Guidelines</h3>
                                </div>
                                <ul className="space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                                    <li className="flex items-start gap-2">
                                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                                        Be respectful to other members
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                                        No spam or self-promotion
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                                        Keep discussions on-topic
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="material-symbols-outlined text-green-500 text-sm mt-0.5">check_circle</span>
                                        Report inappropriate content
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Join CTA Section */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 pb-16">
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-500/20 to-emerald-600/20 border border-green-500/30 p-8 lg:p-12">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')] opacity-30" />

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
                            <div>
                                <h3 className="text-2xl lg:text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                                    Ready to Join the Conversation?
                                </h3>
                                <p className="text-gray-300">
                                    Create your account and become part of the largest gaming community.
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <button className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-all hover:scale-105">
                                    Sign Up Free
                                </button>
                                <button className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg transition-all border border-white/20">
                                    Learn More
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

"use client";

import Link from "next/link";
import { bundles } from "../data/store";

export default function FeaturedBundlesSection() {
    const featuredBundles = bundles.filter(b => b.featured).slice(0, 2);

    return (
        <section>
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                        <span className="material-symbols-outlined text-white text-2xl">inventory_2</span>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                            Featured Bundles
                        </h2>
                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                            Save big with curated game collections
                        </p>
                    </div>
                </div>
                <Link
                    href="/store"
                    className="hidden md:flex items-center gap-2 text-purple-400 font-semibold hover:text-purple-300 transition-colors"
                >
                    View All
                    <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
            </div>

            {/* Bundles Grid */}
            <div className="grid md:grid-cols-2 gap-6">
                {featuredBundles.map((bundle) => (
                    <Link
                        key={bundle.id}
                        href={`/store/bundle/${bundle.id}`}
                        className="group relative rounded-3xl overflow-hidden transition-all hover:scale-[1.01] hover:shadow-2xl"
                        style={{ backgroundColor: "var(--bg-card)" }}
                    >
                        {/* Background Image */}
                        <div className="absolute inset-0">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url('${bundle.bannerImage || bundle.image}')` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
                        </div>

                        {/* Content */}
                        <div className="relative p-6 lg:p-8 flex flex-col h-full min-h-[280px]">
                            {/* Tags */}
                            <div className="flex gap-2 mb-auto">
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30">
                                    BUNDLE
                                </span>
                                {bundle.tags?.slice(0, 1).map(tag => (
                                    <span key={tag} className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Bundle Info */}
                            <div className="mt-auto">
                                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                                    {bundle.title}
                                </h3>
                                <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                                    {bundle.description}
                                </p>

                                {/* Games Preview */}
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="flex -space-x-2">
                                        {bundle.gameIds.slice(0, 4).map((_, i) => (
                                            <div
                                                key={i}
                                                className="w-8 h-8 rounded-lg bg-gray-700 border-2 border-gray-800"
                                            />
                                        ))}
                                    </div>
                                    <span className="text-sm text-gray-400">
                                        {bundle.games.length} games included
                                    </span>
                                </div>

                                {/* Pricing */}
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2">
                                        <span className="text-gray-400 line-through text-sm">
                                            ${bundle.originalPrice.toFixed(2)}
                                        </span>
                                        <span className="text-2xl font-bold text-white">
                                            ${bundle.bundlePrice.toFixed(2)}
                                        </span>
                                    </div>
                                    <span className="px-3 py-1 rounded-lg bg-green-500 text-white text-sm font-bold">
                                        Save {bundle.discount}%
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

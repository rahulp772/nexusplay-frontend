"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { searchAll, SearchResult, SearchResults } from "../data/search";

type CategoryFilter = "all" | "games" | "news" | "community";

function SearchResultsContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get("q") || "";
    const [results, setResults] = useState<SearchResults>({ games: [], news: [], community: [], totalCount: 0 });
    const [filter, setFilter] = useState<CategoryFilter>("all");
    const [searchQuery, setSearchQuery] = useState(query);

    useEffect(() => {
        setSearchQuery(query);
        if (query) {
            const searchResults = searchAll(query);
            setResults(searchResults);
        }
    }, [query]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
        }
    };

    const getFilteredResults = (): SearchResult[] => {
        switch (filter) {
            case "games":
                return results.games;
            case "news":
                return results.news;
            case "community":
                return results.community;
            default:
                return [...results.games, ...results.news, ...results.community];
        }
    };

    const filteredResults = getFilteredResults();

    const filterTabs: { id: CategoryFilter; label: string; count: number; icon: string }[] = [
        { id: "all", label: "All", count: results.totalCount, icon: "search" },
        { id: "games", label: "Games", count: results.games.length, icon: "sports_esports" },
        { id: "news", label: "News", count: results.news.length, icon: "newspaper" },
        { id: "community", label: "Community", count: results.community.length, icon: "forum" },
    ];

    return (
        <main
            className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-10"
            style={{ backgroundColor: "var(--bg-primary)" }}
        >
            <div className="max-w-5xl mx-auto">
                {/* Search Header */}
                <div className="mb-8">
                    <form onSubmit={handleSearch} className="relative">
                        <span
                            className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-xl"
                            style={{ color: "var(--text-muted)" }}
                        >
                            search
                        </span>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search games, news, community..."
                            className="w-full pl-12 pr-4 py-4 rounded-2xl text-lg outline-none transition-all focus:ring-2 focus:ring-primary"
                            style={{
                                backgroundColor: "var(--bg-card)",
                                color: "var(--text-primary)",
                                border: "1px solid var(--border-color)",
                            }}
                        />
                    </form>
                </div>

                {/* Results Info */}
                {query && (
                    <div className="mb-6">
                        <h1
                            className="text-2xl font-bold mb-2"
                            style={{ color: "var(--text-primary)" }}
                        >
                            Search results for &quot;{query}&quot;
                        </h1>
                        <p style={{ color: "var(--text-muted)" }}>
                            Found {results.totalCount} result{results.totalCount !== 1 ? "s" : ""}
                        </p>
                    </div>
                )}

                {/* Filter Tabs */}
                <div
                    className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide"
                    style={{ scrollbarWidth: "none" }}
                >
                    {filterTabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setFilter(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm whitespace-nowrap transition-all ${filter === tab.id
                                    ? "bg-primary text-white"
                                    : "hover:bg-[var(--bg-surface)]"
                                }`}
                            style={{
                                backgroundColor: filter === tab.id ? undefined : "var(--bg-card)",
                                color: filter === tab.id ? undefined : "var(--text-secondary)",
                                border: "1px solid var(--border-color)",
                            }}
                        >
                            <span className="material-symbols-outlined text-lg">{tab.icon}</span>
                            {tab.label}
                            <span
                                className={`px-2 py-0.5 rounded-full text-xs ${filter === tab.id ? "bg-white/20" : ""
                                    }`}
                                style={{
                                    backgroundColor: filter === tab.id ? undefined : "var(--bg-surface)",
                                }}
                            >
                                {tab.count}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Results Grid */}
                {filteredResults.length > 0 ? (
                    <div className="grid gap-4">
                        {filteredResults.map((result, index) => (
                            <Link
                                key={`${result.type}-${result.id}`}
                                href={result.url}
                                className="flex items-center gap-4 p-4 rounded-xl transition-all hover:scale-[1.01] card-hover animate-fadeInUp"
                                style={{
                                    backgroundColor: "var(--bg-card)",
                                    border: "1px solid var(--border-color)",
                                    animationDelay: `${index * 50}ms`,
                                    opacity: 0,
                                    animationFillMode: "forwards",
                                }}
                            >
                                {/* Thumbnail */}
                                <div
                                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-cover bg-center flex-shrink-0 ${result.type === "community" ? "rounded-full" : ""
                                        }`}
                                    style={{
                                        backgroundImage: `url("${result.image}")`,
                                        backgroundColor: "var(--bg-surface)",
                                    }}
                                />

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span
                                            className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${result.type === "game"
                                                    ? "bg-purple-500/20 text-purple-400"
                                                    : result.type === "news"
                                                        ? "bg-blue-500/20 text-blue-400"
                                                        : "bg-green-500/20 text-green-400"
                                                }`}
                                        >
                                            {result.type}
                                        </span>
                                    </div>
                                    <h3
                                        className="font-semibold text-lg truncate"
                                        style={{ color: "var(--text-primary)" }}
                                    >
                                        {result.title}
                                    </h3>
                                    <p
                                        className="text-sm truncate"
                                        style={{ color: "var(--text-muted)" }}
                                    >
                                        {result.subtitle}
                                    </p>
                                </div>

                                {/* Metadata */}
                                {result.metadata && (
                                    <span
                                        className="hidden sm:block text-sm font-semibold flex-shrink-0"
                                        style={{
                                            color: result.type === "game" ? "#4ade80" : "var(--text-muted)",
                                        }}
                                    >
                                        {result.metadata}
                                    </span>
                                )}

                                {/* Arrow */}
                                <span
                                    className="material-symbols-outlined text-xl flex-shrink-0"
                                    style={{ color: "var(--text-muted)" }}
                                >
                                    arrow_forward
                                </span>
                            </Link>
                        ))}
                    </div>
                ) : query ? (
                    <div
                        className="flex flex-col items-center justify-center py-16 text-center rounded-2xl"
                        style={{
                            backgroundColor: "var(--bg-card)",
                            border: "1px solid var(--border-color)",
                        }}
                    >
                        <span
                            className="material-symbols-outlined text-6xl mb-4"
                            style={{ color: "var(--text-muted)" }}
                        >
                            search_off
                        </span>
                        <h2
                            className="text-xl font-bold mb-2"
                            style={{ color: "var(--text-primary)" }}
                        >
                            No results found
                        </h2>
                        <p style={{ color: "var(--text-muted)" }}>
                            Try different keywords or check your spelling
                        </p>
                    </div>
                ) : (
                    <div
                        className="flex flex-col items-center justify-center py-16 text-center rounded-2xl"
                        style={{
                            backgroundColor: "var(--bg-card)",
                            border: "1px solid var(--border-color)",
                        }}
                    >
                        <span
                            className="material-symbols-outlined text-6xl mb-4"
                            style={{ color: "var(--text-muted)" }}
                        >
                            travel_explore
                        </span>
                        <h2
                            className="text-xl font-bold mb-2"
                            style={{ color: "var(--text-primary)" }}
                        >
                            Start your search
                        </h2>
                        <p style={{ color: "var(--text-muted)" }}>
                            Search for games, news articles, or community posts
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={
            <main
                className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-10 flex items-center justify-center"
                style={{ backgroundColor: "var(--bg-primary)" }}
            >
                <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </main>
        }>
            <SearchResultsContent />
        </Suspense>
    );
}

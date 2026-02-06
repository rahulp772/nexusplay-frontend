"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { searchAll, SearchResult, SearchResults, getSearchSuggestions } from "../data/search";

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResults>({ games: [], news: [], community: [], totalCount: 0 });
    const [isLoading, setIsLoading] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const inputRef = useRef<HTMLInputElement>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    // Debounced search
    useEffect(() => {
        if (!query.trim()) {
            setResults({ games: [], news: [], community: [], totalCount: 0 });
            setSelectedIndex(-1);
            return;
        }

        setIsLoading(true);
        const timeoutId = setTimeout(() => {
            const searchResults = searchAll(query, 4);
            setResults(searchResults);
            setIsLoading(false);
            setSelectedIndex(-1);
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [query]);

    // Focus input when modal opens
    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
            setQuery("");
            setResults({ games: [], news: [], community: [], totalCount: 0 });
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    // Get all results as flat array for keyboard navigation
    const getAllResults = useCallback((): SearchResult[] => {
        return [...results.games, ...results.news, ...results.community];
    }, [results]);

    // Handle keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
        const allResults = getAllResults();

        if (e.key === "Escape") {
            onClose();
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIndex(prev => Math.min(prev + 1, allResults.length - 1));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIndex(prev => Math.max(prev - 1, -1));
        } else if (e.key === "Enter") {
            if (selectedIndex >= 0 && selectedIndex < allResults.length) {
                router.push(allResults[selectedIndex].url);
                onClose();
            } else if (query.trim()) {
                router.push(`/search?q=${encodeURIComponent(query)}`);
                onClose();
            }
        }
    };

    // Handle click outside
    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    // Navigate to result
    const handleResultClick = (url: string) => {
        router.push(url);
        onClose();
    };

    // View all results
    const handleViewAll = () => {
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query)}`);
            onClose();
        }
    };

    if (!isOpen) return null;

    const suggestions = getSearchSuggestions();
    const hasResults = results.totalCount > 0;
    const showSuggestions = !query.trim() && !hasResults;

    // Calculate if a result is selected
    let currentIndex = 0;
    const getIndexForResult = (categoryIndex: number, itemIndex: number): number => {
        if (categoryIndex === 0) return itemIndex;
        if (categoryIndex === 1) return results.games.length + itemIndex;
        return results.games.length + results.news.length + itemIndex;
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] bg-black/60 backdrop-blur-sm animate-fadeIn"
            onClick={handleBackdropClick}
        >
            <div
                ref={modalRef}
                className="w-full max-w-2xl mx-4 rounded-2xl overflow-hidden shadow-2xl animate-scaleIn search-modal"
                style={{
                    backgroundColor: "var(--bg-card)",
                    border: "1px solid var(--border-color)",
                }}
                onKeyDown={handleKeyDown}
            >
                {/* Search Input */}
                <div
                    className="flex items-center gap-4 px-5 py-4 border-b"
                    style={{ borderColor: "var(--border-color)" }}
                >
                    <span className="material-symbols-outlined text-2xl" style={{ color: "var(--text-muted)" }}>
                        search
                    </span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search games, news, community..."
                        className="flex-1 bg-transparent text-lg outline-none placeholder:text-[var(--text-muted)]"
                        style={{ color: "var(--text-primary)" }}
                    />
                    {query && (
                        <button
                            onClick={() => setQuery("")}
                            className="p-1 rounded-full hover:bg-[var(--border-color)] transition-colors"
                        >
                            <span className="material-symbols-outlined text-lg" style={{ color: "var(--text-muted)" }}>
                                close
                            </span>
                        </button>
                    )}
                    <kbd
                        className="hidden sm:flex items-center gap-1 px-2 py-1 text-xs rounded-md"
                        style={{
                            backgroundColor: "var(--bg-surface)",
                            color: "var(--text-muted)",
                        }}
                    >
                        ESC
                    </kbd>
                </div>

                {/* Content Area */}
                <div className="max-h-[60vh] overflow-y-auto">
                    {/* Loading State */}
                    {isLoading && (
                        <div className="flex items-center justify-center py-12">
                            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        </div>
                    )}

                    {/* Suggestions (when no query) */}
                    {showSuggestions && !isLoading && (
                        <div className="p-5">
                            <h3 className="text-sm font-semibold uppercase tracking-wide mb-3" style={{ color: "var(--text-muted)" }}>
                                Popular Searches
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {suggestions.map((suggestion) => (
                                    <button
                                        key={suggestion}
                                        onClick={() => setQuery(suggestion)}
                                        className="px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105"
                                        style={{
                                            backgroundColor: "var(--bg-surface)",
                                            color: "var(--text-secondary)",
                                        }}
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* No Results */}
                    {!isLoading && query.trim() && !hasResults && (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <span className="material-symbols-outlined text-5xl mb-3" style={{ color: "var(--text-muted)" }}>
                                search_off
                            </span>
                            <p className="text-lg font-medium" style={{ color: "var(--text-primary)" }}>
                                No results found
                            </p>
                            <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                                Try different keywords or check spelling
                            </p>
                        </div>
                    )}

                    {/* Search Results */}
                    {!isLoading && hasResults && (
                        <div className="divide-y" style={{ borderColor: "var(--border-color)" }}>
                            {/* Games */}
                            {results.games.length > 0 && (
                                <ResultSection
                                    title="Games"
                                    icon="sports_esports"
                                    results={results.games}
                                    selectedIndex={selectedIndex}
                                    getIndex={(i) => getIndexForResult(0, i)}
                                    onResultClick={handleResultClick}
                                />
                            )}

                            {/* News */}
                            {results.news.length > 0 && (
                                <ResultSection
                                    title="News"
                                    icon="newspaper"
                                    results={results.news}
                                    selectedIndex={selectedIndex}
                                    getIndex={(i) => getIndexForResult(1, i)}
                                    onResultClick={handleResultClick}
                                />
                            )}

                            {/* Community */}
                            {results.community.length > 0 && (
                                <ResultSection
                                    title="Community"
                                    icon="forum"
                                    results={results.community}
                                    selectedIndex={selectedIndex}
                                    getIndex={(i) => getIndexForResult(2, i)}
                                    onResultClick={handleResultClick}
                                />
                            )}
                        </div>
                    )}
                </div>

                {/* Footer with View All */}
                {hasResults && (
                    <div
                        className="flex items-center justify-between px-5 py-3 border-t"
                        style={{
                            borderColor: "var(--border-color)",
                            backgroundColor: "var(--bg-surface)",
                        }}
                    >
                        <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                            {results.totalCount} result{results.totalCount !== 1 ? "s" : ""} found
                        </span>
                        <button
                            onClick={handleViewAll}
                            className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                        >
                            View all results
                            <span className="material-symbols-outlined text-lg">arrow_forward</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

// Result Section Component
interface ResultSectionProps {
    title: string;
    icon: string;
    results: SearchResult[];
    selectedIndex: number;
    getIndex: (i: number) => number;
    onResultClick: (url: string) => void;
}

function ResultSection({ title, icon, results, selectedIndex, getIndex, onResultClick }: ResultSectionProps) {
    return (
        <div className="py-3">
            <div className="flex items-center gap-2 px-5 mb-2">
                <span className="material-symbols-outlined text-lg text-primary">{icon}</span>
                <h3 className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-muted)" }}>
                    {title}
                </h3>
            </div>
            <div>
                {results.map((result, i) => {
                    const isSelected = selectedIndex === getIndex(i);
                    return (
                        <button
                            key={`${result.type}-${result.id}`}
                            onClick={() => onResultClick(result.url)}
                            className={`w-full flex items-center gap-4 px-5 py-3 transition-colors text-left ${isSelected ? "bg-primary/10" : "hover:bg-[var(--bg-surface)]"
                                }`}
                        >
                            {/* Thumbnail */}
                            <div
                                className={`w-12 h-12 rounded-lg bg-cover bg-center flex-shrink-0 ${result.type === "community" ? "rounded-full" : ""
                                    }`}
                                style={{
                                    backgroundImage: `url("${result.image}")`,
                                    backgroundColor: "var(--bg-surface)",
                                }}
                            />

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <p
                                    className="font-medium truncate"
                                    style={{ color: "var(--text-primary)" }}
                                >
                                    {result.title}
                                </p>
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
                                    className="text-sm font-medium flex-shrink-0"
                                    style={{ color: result.type === "game" ? "#4ade80" : "var(--text-muted)" }}
                                >
                                    {result.metadata}
                                </span>
                            )}

                            {/* Arrow */}
                            <span className="material-symbols-outlined text-lg" style={{ color: "var(--text-muted)" }}>
                                chevron_right
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

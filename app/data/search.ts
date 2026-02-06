// Search utilities for NexusPlay
import { gamesData, GameData } from "./games";
import { newsData, NewsArticle } from "./news";
import { discussionPosts, DiscussionPost } from "./community";

export interface SearchResult {
    type: "game" | "news" | "community";
    id: string;
    title: string;
    subtitle: string;
    image: string;
    url: string;
    metadata?: string;
}

export interface SearchResults {
    games: SearchResult[];
    news: SearchResult[];
    community: SearchResult[];
    totalCount: number;
}

// Search games by title, genre, developer, or tags
function searchGames(query: string, limit?: number): SearchResult[] {
    const lowerQuery = query.toLowerCase();

    const results = gamesData.filter((game) => {
        return (
            game.title.toLowerCase().includes(lowerQuery) ||
            game.genre?.toLowerCase().includes(lowerQuery) ||
            game.genres.some(g => g.toLowerCase().includes(lowerQuery)) ||
            game.developer?.toLowerCase().includes(lowerQuery) ||
            game.publisher?.toLowerCase().includes(lowerQuery) ||
            game.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))
        );
    });

    const mapped = results.map((game): SearchResult => ({
        type: "game",
        id: game.id,
        title: game.title,
        subtitle: game.genres.join(", "),
        image: game.image,
        url: `/games/${game.id}`,
        metadata: game.price === 0 ? "Free" : `$${game.price.toFixed(2)}`,
    }));

    return limit ? mapped.slice(0, limit) : mapped;
}

// Search news by title, excerpt, or category
function searchNews(query: string, limit?: number): SearchResult[] {
    const lowerQuery = query.toLowerCase();

    const results = newsData.filter((article) => {
        return (
            article.title.toLowerCase().includes(lowerQuery) ||
            article.excerpt.toLowerCase().includes(lowerQuery) ||
            article.category.toLowerCase().includes(lowerQuery) ||
            article.author?.toLowerCase().includes(lowerQuery)
        );
    });

    const mapped = results.map((article): SearchResult => ({
        type: "news",
        id: article.id,
        title: article.title,
        subtitle: article.category,
        image: article.image,
        url: `/news/${article.id}`,
        metadata: article.date,
    }));

    return limit ? mapped.slice(0, limit) : mapped;
}

// Search community posts by title, excerpt, or author
function searchCommunity(query: string, limit?: number): SearchResult[] {
    const lowerQuery = query.toLowerCase();

    const results = discussionPosts.filter((post) => {
        return (
            post.title.toLowerCase().includes(lowerQuery) ||
            post.excerpt.toLowerCase().includes(lowerQuery) ||
            post.author.name.toLowerCase().includes(lowerQuery) ||
            post.category.toLowerCase().includes(lowerQuery)
        );
    });

    const mapped = results.map((post): SearchResult => ({
        type: "community",
        id: post.id,
        title: post.title,
        subtitle: post.author.name,
        image: post.author.avatar,
        url: `/community/${post.id}`,
        metadata: post.timeAgo,
    }));

    return limit ? mapped.slice(0, limit) : mapped;
}

// Search all content types with optional limit per category
export function searchAll(query: string, limitPerCategory?: number): SearchResults {
    if (!query.trim()) {
        return { games: [], news: [], community: [], totalCount: 0 };
    }

    const games = searchGames(query, limitPerCategory);
    const news = searchNews(query, limitPerCategory);
    const community = searchCommunity(query, limitPerCategory);

    return {
        games,
        news,
        community,
        totalCount: games.length + news.length + community.length,
    };
}

// Get recent/popular search suggestions (placeholder for now)
export function getSearchSuggestions(): string[] {
    return [
        "Elden Ring",
        "Cyberpunk",
        "Esports",
        "Looking for Group",
        "Patch Notes",
        "Free Games",
    ];
}

// Centralized news data for NexusPlay

export interface NewsArticle {
    id: string;
    title: string;
    excerpt: string;
    content?: string;
    image: string;
    category: NewsCategory;
    categoryColor: string;
    date: string;
    author?: string;
    readTime?: string;
    isFeatured?: boolean;
}

export type NewsCategory = "All" | "Esports" | "Patch Notes" | "Hardware" | "Community" | "Announcements";

export const categoryColors: Record<NewsCategory, string> = {
    "All": "#9ca6ba",
    "Esports": "#0d59f2",
    "Patch Notes": "#FFC107",
    "Hardware": "#60a5fa",
    "Community": "#4ade80",
    "Announcements": "#f472b6",
};

export const newsData: NewsArticle[] = [
    {
        id: "1",
        title: "Global Championship Finals: Everything You Need to Know",
        excerpt: "The top teams from around the world are gathering in Seoul for the ultimate showdown. Check out the schedule, teams, and drops available.",
        content: "The Global Championship Finals is the most anticipated esports event of the year. Over 32 teams from 6 regions will compete for the $5 million prize pool. Watch live on our platform for exclusive drops and rewards.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDiKDA5pzwA_wsrFz0EG-elCkBFC659xCLuelpu4RXSkFRSwgj_g1hLsr6uq4kPLMpQJIbnbot-En3BFTw-2lwR9oV3-3rxLJEgBK0RpFGbuWET9M3XUMjqFtiGWhw2FQ4WTZkWDTt_57bS0xBAQpwV6h8IW2SYVhFUXb6rBFOyteT8Meiu0-STgewKGYcllNDBrGDPRFdbuEUYbqZJKTThBvNk9PJaJh7w9MXSBEes62piyywyWRbDcbHSO-5dr2FYjfpqLGCclShb",
        category: "Esports",
        categoryColor: categoryColors["Esports"],
        date: "2 hours ago",
        author: "Sarah Chen",
        readTime: "5 min read",
        isFeatured: true,
    },
    {
        id: "2",
        title: "Update 2.1: Performance Boosts & New Maps",
        excerpt: "Detailed breakdown of the latest stability improvements and the new desert arena map added to rotation.",
        content: "Version 2.1 brings significant performance improvements across all platforms. We've optimized shader compilation, reduced memory usage by 15%, and added the highly requested Desert Arena map.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTlN9Dca7tDfPdJ08pQ6OZKesjlozbpyPlhbKme2uMvIxUyiHj9EPdwciVL5J8w2ledJKvWjBtUhUJG1PFBnlRD6ETQ5bSoXgnTA2SiTfu4HAhfIBy29sR_YyrLUBxtrWMbkC3LEUHb7PXzKa72sMfbaUeyO93U7Casmh2khD4UzHD1pUJKHYT_Wui5ZPnOqY8y6ef8PRiev-0LxAclxeEC5TdnssGTDGRPBSI5LtUR5ZUwtibLN0rDy9uaMzm7oW90EYiDNwgsMf_",
        category: "Patch Notes",
        categoryColor: categoryColors["Patch Notes"],
        date: "Oct 24, 2023",
        author: "Dev Team",
        readTime: "8 min read",
    },
    {
        id: "3",
        title: "Next-Gen VR Support Coming Soon",
        excerpt: "Experience immersion like never before with full support for the latest VR headsets launching this holiday season.",
        content: "We're excited to announce full support for the latest generation of VR headsets. This includes native integration with hand tracking, eye tracking, and haptic feedback systems.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOphCuVcii78o1CFPS6EinlnmmudUor9ppTdBB1UzXCTyOrwYYEwpUD8kweSF-e72Rt0YqWNnvwZRO-k5clIfcqoQxT0FSdR2IYAatFaNCTT55mHAwArHOuySPkSbl5oyKrJ3OYBolFkaOC1bcJCmJk_OPdGWq01TqoD08VHUbV3BB9XMmuljunLYMuEERLHy851llQi_8NHD_wHLi3wDmIjbgiarZj8U2S91IwIBtow2RtpDFOQDrvA5z5nFVejni8Mn9jyNXQ43-",
        category: "Hardware",
        categoryColor: categoryColors["Hardware"],
        date: "Oct 22, 2023",
        author: "Alex Rivera",
        readTime: "4 min read",
    },
    {
        id: "4",
        title: "Community Spotlight: Best Mod of the Month",
        excerpt: "Highlighting the incredible work of our community modders who have completely transformed the gameplay experience.",
        content: "This month's winning mod adds an entirely new faction with unique units, buildings, and a complete campaign. Created by modder 'PixelMaster', this mod has been downloaded over 100,000 times.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdsZ6brJd6p0JRbxK3oBLuEB9hIJAEm80Lznndl293j1etwc91gWcVMBNett6NoSsiI9K1FJLqRInTLqeFxip-4CXeDakU8ccix5El4nqkfdqeCYGeNpzIck2v_yEhCkbz7EwytJwzdgHUpcDjJvn6gZFcyp1GQTMmLaKyEf2yAEE3hmljXmv9MDMPwXRu3-D6aZuOCSRChH9e2vl-69lj6KJdJmav4w9QAebBI2EbAhBHdRsgr3j_ZIyjBhvPjlWefcrGGo-wk4I8",
        category: "Community",
        categoryColor: categoryColors["Community"],
        date: "Oct 20, 2023",
        author: "Community Team",
        readTime: "3 min read",
    },
    {
        id: "5",
        title: "Winter Sale 2023: Up to 80% Off on Top Titles",
        excerpt: "Get ready for our biggest sale of the year! Thousands of games at incredible discounts plus exclusive bundles.",
        content: "The Winter Sale kicks off December 20th and runs through January 3rd. We'll have daily flash deals, exclusive bundles, and bonus rewards for NexusPlay members.",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=60",
        category: "Announcements",
        categoryColor: categoryColors["Announcements"],
        date: "Oct 18, 2023",
        author: "NexusPlay Team",
        readTime: "2 min read",
        isFeatured: true,
    },
    {
        id: "6",
        title: "Pro League Season 4 Registration Now Open",
        excerpt: "Think you have what it takes? Register your team for the upcoming Pro League season with a $2M prize pool.",
        content: "Season 4 of the Pro League features an expanded format with 48 teams competing across three stages. Registration closes November 15th.",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=60",
        category: "Esports",
        categoryColor: categoryColors["Esports"],
        date: "Oct 15, 2023",
        author: "Esports Division",
        readTime: "4 min read",
    },
    {
        id: "7",
        title: "Balance Update: Weapon Tuning & Meta Shifts",
        excerpt: "Major balance changes coming to shake up the competitive meta. Here's what you need to know.",
        content: "After analyzing millions of matches, we're making targeted adjustments to 15 weapons and 8 abilities. These changes aim to increase build diversity and reduce frustration.",
        image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&auto=format&fit=crop&q=60",
        category: "Patch Notes",
        categoryColor: categoryColors["Patch Notes"],
        date: "Oct 12, 2023",
        author: "Balance Team",
        readTime: "10 min read",
    },
    {
        id: "8",
        title: "New Controller Support: DualSense Features",
        excerpt: "Experience enhanced haptic feedback and adaptive triggers with full DualSense controller support.",
        content: "We've implemented full DualSense support including weapon-specific adaptive trigger profiles and contextual haptic feedback for different terrain types.",
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&auto=format&fit=crop&q=60",
        category: "Hardware",
        categoryColor: categoryColors["Hardware"],
        date: "Oct 10, 2023",
        author: "Platform Team",
        readTime: "3 min read",
    },
    {
        id: "9",
        title: "Fan Art Friday: October's Best Creations",
        excerpt: "Celebrating the incredible artistic talent of our community with this month's top fan art submissions.",
        content: "From digital paintings to 3D renders, our community never fails to amaze us. Check out the top 20 fan art submissions from October.",
        image: "https://images.unsplash.com/photo-1493711662062-fa541f7f689d?w=800&auto=format&fit=crop&q=60",
        category: "Community",
        categoryColor: categoryColors["Community"],
        date: "Oct 8, 2023",
        author: "Community Team",
        readTime: "5 min read",
    },
    {
        id: "10",
        title: "New Game Mode: Extraction Royale",
        excerpt: "A brand new hybrid game mode combining battle royale with objective-based extraction gameplay.",
        content: "Extraction Royale drops 60 players into a shrinking map with valuable objectives to secure. Extract with your loot before the zone closes!",
        image: "https://images.unsplash.com/photo-1552820728-8b83bb6b2b0b?w=800&auto=format&fit=crop&q=60",
        category: "Announcements",
        categoryColor: categoryColors["Announcements"],
        date: "Oct 5, 2023",
        author: "Game Design Team",
        readTime: "6 min read",
    },
];

// Helper functions
export function getNewsById(id: string): NewsArticle | undefined {
    return newsData.find(article => article.id === id);
}

export function getNewsByCategory(category: NewsCategory): NewsArticle[] {
    if (category === "All") return newsData;
    return newsData.filter(article => article.category === category);
}

export function getFeaturedNews(): NewsArticle[] {
    return newsData.filter(article => article.isFeatured);
}

export function getLatestNews(limit: number = 4): NewsArticle[] {
    return newsData.slice(0, limit);
}

export const categories: NewsCategory[] = ["All", "Esports", "Patch Notes", "Hardware", "Community", "Announcements"];

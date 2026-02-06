// Store page data for NexusPlay

import { gamesData } from "./games";

export interface SaleCategory {
    id: string;
    title: string;
    subtitle: string;
    description?: string;
    icon: string;
    color: string;
    bannerImage?: string;
    gameIds: string[];
}

export interface Bundle {
    id: string;
    title: string;
    description: string;
    longDescription?: string;
    image: string;
    bannerImage?: string;
    originalPrice: number;
    bundlePrice: number;
    discount: number;
    games: string[];
    gameIds: string[];
    endDate: string;
    featured?: boolean;
    tags?: string[];
    includes?: string[];
}

export interface PromoBanner {
    id: string;
    title: string;
    subtitle: string;
    cta: string;
    ctaLink: string;
    image: string;
    gradientFrom: string;
    gradientTo: string;
}

// Flash deals - games with biggest discounts
export const flashDeals = gamesData
    .filter(g => g.discount && g.discount >= 40)
    .slice(0, 4);

// New releases
export const newReleases = gamesData
    .filter(g => g.isNew)
    .slice(0, 4);

// Under $15
export const budgetGames = gamesData
    .filter(g => g.price < 15 && !g.isFree)
    .slice(0, 4);

// Free to Play
export const freeGames = gamesData
    .filter(g => g.isFree)
    .slice(0, 4);

// Top sellers (by some metric - using id for demo)
export const topSellers = gamesData.slice(0, 6);

// Pre-orders (games coming soon)
// Pre-orders - placeholder for now
export const preOrders = gamesData.filter(g => g.isNew).slice(0, 2);

export const saleCategories: SaleCategory[] = [
    {
        id: "flash-deals",
        title: "Flash Deals",
        subtitle: "Up to 70% off for limited time",
        description: "Grab these amazing deals before time runs out! Our Flash Deals feature the biggest discounts on top-tier games. These offers are time-limited, so act fast to add these incredible titles to your collection at unbeatable prices.",
        icon: "bolt",
        color: "#f97316",
        bannerImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1600",
        gameIds: flashDeals.map(g => g.id),
    },
    {
        id: "new-releases",
        title: "New Releases",
        subtitle: "The latest games",
        description: "Be among the first to play the hottest new titles! Our New Releases section features freshly launched games that are making waves in the gaming community. From highly anticipated sequels to innovative new IPs, discover what's new and exciting.",
        icon: "new_releases",
        color: "#22c55e",
        bannerImage: "https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=1600",
        gameIds: newReleases.map(g => g.id),
    },
    {
        id: "under-15",
        title: "Under $15",
        subtitle: "Great games, small price",
        description: "Amazing gaming experiences don't have to break the bank! Browse our curated selection of quality games all priced under $15. From indie gems to discounted AAA classics, find your next favorite game without spending a fortune.",
        icon: "savings",
        color: "#0d59f2",
        bannerImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1600",
        gameIds: budgetGames.map(g => g.id),
    },
    {
        id: "free-to-play",
        title: "Free to Play",
        subtitle: "Jump in for free",
        description: "Start your gaming adventure without spending a dime! Our Free to Play collection features some of the most popular games in the world. From competitive shooters to immersive RPGs, these games offer endless entertainment at zero cost.",
        icon: "redeem",
        color: "#a855f7",
        bannerImage: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1600",
        gameIds: freeGames.map(g => g.id),
    },
];

export const bundles: Bundle[] = [
    {
        id: "rpg-master",
        title: "RPG Master Collection",
        description: "The ultimate RPG experience with 5 critically acclaimed titles",
        longDescription: "Embark on the greatest adventures gaming has to offer. This collection brings together five of the most celebrated RPGs of the decade, featuring hundreds of hours of immersive storytelling, breathtaking worlds, and unforgettable characters. From the dark fantasy of the Lands Between to the neon-lit streets of Night City, experience the pinnacle of role-playing games.",
        image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800",
        bannerImage: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1600",
        originalPrice: 269.95,
        bundlePrice: 89.99,
        discount: 67,
        games: ["Elden Ring", "Cyberpunk 2077", "Baldur's Gate 3", "The Witcher 3", "Hogwarts Legacy"],
        gameIds: ["1", "2", "3", "11", "6"],
        endDate: "2026-02-15",
        featured: true,
        tags: ["Best Seller", "Editor's Choice"],
        includes: ["All DLC included", "Exclusive wallpapers", "Digital artbooks", "Soundtracks"]
    },
    {
        id: "action-heroes",
        title: "Action Heroes Bundle",
        description: "Non-stop action with the best superhero and adventure games",
        longDescription: "Become the hero you were meant to be. This explosive collection delivers heart-pounding action from start to finish. Swing through New York as Spider-Man, battle gods as Kratos, and survive the Wild West as Arthur Morgan. Each title offers AAA production values and unforgettable set pieces.",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
        bannerImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1600",
        originalPrice: 179.97,
        bundlePrice: 59.99,
        discount: 67,
        games: ["Spider-Man 2", "God of War Ragnarök", "Red Dead Redemption 2"],
        gameIds: ["8", "5", "4"],
        endDate: "2026-01-31",
        featured: true,
        tags: ["Popular"],
        includes: ["All story DLC", "Bonus cosmetics", "Digital strategy guides"]
    },
    {
        id: "competitive-fps",
        title: "Competitive FPS Starter Pack",
        description: "Jump into the world of competitive shooters with premium content",
        longDescription: "Ready to compete? This bundle gives you everything you need to dominate in the most popular competitive shooters. Includes premium battle passes, exclusive skins, and in-game currency to give you a head start in Valorant, Apex Legends, and Fortnite.",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
        bannerImage: "https://images.unsplash.com/photo-1493711662062-fa541f7f076a?w=1600",
        originalPrice: 149.97,
        bundlePrice: 39.99,
        discount: 73,
        games: ["Valorant Premium Pack", "Apex Legends Season Pass", "Fortnite Crew Bundle"],
        gameIds: ["9", "12", "10"],
        endDate: "2026-02-28",
        tags: ["Free to Play Boosters"],
        includes: ["Battle passes included", "10,000 V-Bucks", "5,000 Valorant Points", "Apex Coins Pack"]
    },
    {
        id: "space-explorer",
        title: "Space Explorer Collection",
        description: "Explore the cosmos in these epic sci-fi adventures",
        longDescription: "The final frontier awaits. Journey across galaxies, discover alien worlds, and shape the future of humanity. This collection features the most ambitious space exploration games ever created, offering over 500 hours of interstellar adventure.",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800",
        bannerImage: "https://images.unsplash.com/photo-1462332420958-a05d1e002413?w=1600",
        originalPrice: 129.98,
        bundlePrice: 49.99,
        discount: 62,
        games: ["Starfield", "Cyberpunk 2077"],
        gameIds: ["7", "2"],
        endDate: "2026-03-15",
        tags: ["Sci-Fi Favorites"],
        includes: ["Expansion passes", "Exclusive ship skins", "Collector's items"]
    }
];

export const promoBanners: PromoBanner[] = [
    {
        id: "1",
        title: "Winter Sale",
        subtitle: "Save up to 80% on thousands of games",
        cta: "Shop Now",
        ctaLink: "/store",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200",
        gradientFrom: "#0d59f2",
        gradientTo: "#7c3aed",
    },
    {
        id: "2",
        title: "VR Gaming Week",
        subtitle: "Experience the future of gaming",
        cta: "Explore VR",
        ctaLink: "/store",
        image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=1200",
        gradientFrom: "#059669",
        gradientTo: "#0891b2",
    },
];

export const storeStats = {
    totalGames: "50,000+",
    activeDeals: "2,500+",
    happyGamers: "10M+",
};

// Deal countdown (for flash sales)
export const flashSaleEndTime = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now

// Helper functions
export function getGamesByIds(ids: string[]) {
    return gamesData.filter(g => ids.includes(g.id));
}

export function formatCountdown(endTime: Date): string {
    const now = new Date();
    const diff = endTime.getTime() - now.getTime();

    if (diff <= 0) return "Ended";

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    return `${hours}h ${minutes}m remaining`;
}

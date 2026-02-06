import Navbar from "../components/Navbar";
import StoreHero from "../components/store/StoreHero";
import GenreQuickLinks from "../components/store/GenreQuickLinks";
import QuickDealsBar from "../components/store/QuickDealsBar";
import GamesStats from "../components/store/GamesStats";
import FilterSidebar from "../components/store/FilterSidebar";
import FilterChips from "../components/store/FilterChips";
import AnimatedGameGrid from "../components/store/AnimatedGameGrid";
import { StoreGame } from "../components/store/StoreGameCard";
import StoreFooter from "../components/store/StoreFooter";
import { gamesData } from "../data/games";

// Transform centralized data for store cards
const games: StoreGame[] = gamesData.map(game => ({
    id: game.id,
    title: game.title,
    image: game.image,
    genre: game.genre || game.genres.join(" • "),
    price: game.price,
    originalPrice: game.originalPrice,
    discount: game.discount,
    rating: game.rating || 4.5,
    badge: game.badge,
    platforms: game.platforms,
    isFree: game.isFree,
}));

// Get featured game for hero
const featuredGame = gamesData.find(g => g.id === "2"); // Cyberpunk 2077

// Get quick deals (games with discounts)
const quickDeals = gamesData
    .filter(g => g.discount && g.discount >= 30)
    .slice(0, 6)
    .map(g => ({
        id: g.id,
        title: g.title,
        image: g.image,
        price: g.price,
        originalPrice: g.originalPrice || g.price,
        discount: g.discount || 0,
    }));

// Calculate stats
const totalGames = gamesData.length;
const onSaleGames = gamesData.filter(g => g.discount).length;
const freeGames = gamesData.filter(g => g.isFree).length;
const newReleases = gamesData.filter(g => g.isNew).length;

export default function GamesPage() {
    return (
        <div className="relative flex min-h-screen w-full flex-col">
            <Navbar />

            <main className="flex-1 flex flex-col">
                {/* Hero Section */}
                <StoreHero
                    title={featuredGame?.title || "Cyberpunk 2077"}
                    description={featuredGame?.description || "Dive into the sprawling metropolis of Night City in this definitive expansion. New weapons, new cyberware, and a story that changes everything."}
                    price={featuredGame?.price || 29.99}
                    backgroundImage={featuredGame?.backgroundImage || featuredGame?.image || ""}
                />

                {/* Genre Quick Links */}
                <GenreQuickLinks />

                {/* Quick Deals Bar */}
                <QuickDealsBar deals={quickDeals} />

                {/* Content Area: Sidebar + Grid */}
                <div className="flex flex-1 w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-8 gap-8">
                    {/* Sidebar */}
                    <FilterSidebar />

                    {/* Games Listing */}
                    <div className="flex flex-col flex-1 gap-6 min-w-0">
                        {/* Stats Row */}
                        <GamesStats
                            totalGames={totalGames}
                            onSaleGames={onSaleGames}
                            freeGames={freeGames}
                            newReleases={newReleases}
                        />

                        {/* Filter Chips */}
                        <FilterChips />

                        {/* Games Grid with Scroll Reveals */}
                        <AnimatedGameGrid games={games} />

                        {/* Load More */}
                        <div className="flex justify-center mt-12 mb-8">
                            <button className="group flex items-center gap-3 px-10 py-4 rounded-2xl font-bold transition-all border hover:scale-105 hover:shadow-lg" style={{ backgroundColor: "var(--card-background)", color: "var(--text-primary)", borderColor: "var(--border-color)" }}>
                                <span className="material-symbols-outlined transition-transform group-hover:rotate-180" style={{ fontSize: "20px" }}>refresh</span>
                                Load More Games
                                <span className="text-sm px-2 py-1 rounded-lg" style={{ backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }}>
                                    {games.length} shown
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <StoreFooter />
        </div>
    );
}


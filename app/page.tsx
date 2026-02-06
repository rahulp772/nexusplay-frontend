import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrendingSection from "./components/TrendingSection";
import FlashDealsSection from "./components/FlashDealsSection";
import FeaturedBundlesSection from "./components/FeaturedBundlesSection";
import FreeToPlaySection from "./components/FreeToPlaySection";
import PromoBanner from "./components/PromoBanner";
import PlatformStatsSection from "./components/PlatformStatsSection";
import LatestUpdates from "./components/LatestUpdates";
import Footer from "./components/Footer";
import { getTrendingGames, gamesData } from "./data/games";
import { getLatestNews } from "./data/news";

// Get games for the hero section (showcasing new/featured titles)
const heroGames = gamesData.slice(0, 5);

// Get trending games from centralized data
const trendingGames = getTrendingGames(4).map(game => ({
  id: game.id,
  title: game.title,
  image: game.image,
  genres: game.genres,
  price: game.price,
  originalPrice: game.originalPrice,
  discount: game.discount,
  isNew: game.isNew,
}));

// Get latest news from centralized data (same source as news page)
const latestNews = getLatestNews(4).map(article => ({
  id: article.id,
  title: article.title,
  excerpt: article.excerpt,
  image: article.image,
  category: article.category,
  categoryColor: article.categoryColor,
  date: article.date,
}));

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero games={heroGames} />

      {/* Main Content Container */}
      <div className="mx-auto flex max-w-[1440px] flex-col px-6 py-12 lg:px-10 gap-16">
        {/* Flash Deals - Limited Time Offers */}
        <FlashDealsSection />

        {/* Trending Games */}
        <TrendingSection games={trendingGames} />

        {/* Featured Bundles */}
        <FeaturedBundlesSection />

        {/* Promo Banner */}
        <PromoBanner />

        {/* Free to Play Games */}
        <FreeToPlaySection />

        {/* Platform Stats */}
        <PlatformStatsSection />

        {/* Latest News & Updates */}
        <LatestUpdates news={latestNews} />
      </div>

      <Footer />
    </>
  );
}


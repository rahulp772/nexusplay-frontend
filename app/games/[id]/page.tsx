"use client";

import { useParams } from "next/navigation";
import Navbar from "../../components/Navbar";
import GameHero from "../../components/game/GameHero";
import MediaGallery from "../../components/game/MediaGallery";
import GameAbout from "../../components/game/GameAbout";
import SystemRequirements from "../../components/game/SystemRequirements";
import ReviewsSection from "../../components/game/ReviewsSection";
import PurchaseSidebar from "../../components/game/PurchaseSidebar";
import RelatedGames from "../../components/game/RelatedGames";
import GameDetailsFooter from "../../components/game/GameDetailsFooter";
import { getGameById, gamesData } from "../../data/games";

// Default system requirements
const defaultSystemRequirements = {
    windows: {
        minimum: [
            { label: "OS", value: "Windows 10 64-bit" },
            { label: "Processor", value: "Intel Core i5-8400" },
            { label: "Memory", value: "12 GB RAM" },
            { label: "Graphics", value: "NVIDIA GTX 1060 6GB" },
            { label: "Storage", value: "70 GB available space" },
        ],
        recommended: [
            { label: "OS", value: "Windows 11 64-bit" },
            { label: "Processor", value: "Intel Core i7-12700K" },
            { label: "Memory", value: "32 GB RAM" },
            { label: "Graphics", value: "NVIDIA RTX 4070" },
            { label: "Storage", value: "70 GB SSD" },
        ],
    },
};

// Sample reviews
const reviews = [
    {
        id: "1",
        username: "GamerPro99",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCndKTKuyAEpE4GYQBBVk5MybcSrfg69vwiB_1mXbTTlNHkGLl6Y1-1V06pPL15xS6JdLsQtsbErxBeMijtkYablMz5NbAxwtgJWkCAvdvgPNJvA9ubwPo6LoYcjZcZcDaJrVdFS4i8I9In6EbpylSnGPPcGO5X71S2qBpUXStHwRzsWaqLKyE8rh3KnpBxUrJHCHogo3p7VU4sMInqdAq7_96EjBHAz2NrOPWic6CGzNzemeN6nKxcR5I_XQdpFcB7QBbrV2yqImhF",
        hoursPlayed: 145,
        isPositive: true,
        text: "Absolutely stunning visuals and the gameplay feels incredibly polished. The story hooks you from the start. One of the best games I've played this year!",
    },
    {
        id: "2",
        username: "RPGMaster",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvNbX1hnokcWwON1dV-ErvQjAqEBYvHn6qSP176_7wi0birCGo0yLEMwaJOnA7fmvUHYPHEE4SSyMR256VdiacgLM7SqOnGxJKBZVn7llX2eYlzCe-mzDZCXxLzxe6zdIdWYCsJFyUPMSQwWNEzUzPUtLZFCir1zoJS7i-TFY_6qWMHQbU-GRuSdJwtfaixmb2kg96Ao3dUftcEzM1pE889WJdnwwcGexc_rTjieD-DcdHLqgERzioDJ0aowrwqCElKaQfMx1Apt-k",
        hoursPlayed: 280,
        isPositive: true,
        text: "Best open world experience in years. The attention to detail is incredible. Just wish there was more end-game content.",
    },
];

export default function GameDetailsPage() {
    const params = useParams();
    const gameId = params.id as string;

    // Get game data from centralized store
    const game = getGameById(gameId);

    // Fallback for unknown games
    if (!game) {
        return (
            <div className="min-h-screen bg-background-dark flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Game Not Found</h1>
                    <p className="text-gray-400">The game you're looking for doesn't exist.</p>
                </div>
            </div>
        );
    }

    // Prepare game data for components
    const gameHeroData = {
        title: game.title,
        subtitle: game.subtitle,
        highlightText: "",
        description: game.description || "",
        genres: game.genres,
        rating: game.rating || 4.5,
        reviewCount: game.reviewCount || "10k+",
        releaseDate: game.releaseDate || "2024",
        platforms: game.platforms.filter(p => p !== "mobile") as ("pc" | "console")[],
        backgroundImage: game.backgroundImage || game.image,
    };

    const mediaData = {
        mainImage: game.image,
        thumbnails: game.backgroundImage ? [game.image, game.backgroundImage, game.image, game.backgroundImage] : [game.image, game.image, game.image, game.image],
    };

    const aboutData = {
        description: [
            game.description || `${game.title} is an incredible gaming experience that will keep you entertained for hours.`,
            `Developed by ${game.developer || "a talented studio"} and published by ${game.publisher || "a major publisher"}.`,
        ],
        features: game.features || [
            { icon: "public", title: "Open World", description: "Explore vast environments." },
            { icon: "groups", title: "Multiplayer", description: "Play with friends online." },
            { icon: "auto_awesome", title: "Stunning Graphics", description: "Next-gen visuals." },
            { icon: "swords", title: "Combat", description: "Engaging gameplay mechanics." },
        ],
    };

    const editions = [
        {
            id: "standard",
            name: "Standard Edition",
            price: game.price,
            originalPrice: game.originalPrice,
            discount: game.discount,
            description: "Base Game"
        },
        {
            id: "deluxe",
            name: "Deluxe Edition",
            price: game.price > 0 ? game.price + 10 : 19.99,
            originalPrice: game.price > 0 ? (game.originalPrice || game.price) + 30 : 29.99,
            description: "Base Game + Season Pass",
            isRecommended: true
        },
        {
            id: "ultimate",
            name: "Ultimate Edition",
            price: game.price > 0 ? game.price + 40 : 39.99,
            description: "Everything + Exclusive Content"
        },
    ];

    const gameInfo = {
        developer: game.developer || "Developer Studio",
        publisher: game.publisher || "Publisher Inc.",
        platforms: game.platforms.filter(p => p !== "mobile") as ("pc" | "console")[],
        tags: game.tags || game.genres,
    };

    // Get related games (exclude current game)
    const relatedGames = gamesData
        .filter(g => g.id !== gameId)
        .slice(0, 5)
        .map(g => ({
            id: g.id,
            title: g.title,
            image: g.image,
            price: g.price,
            originalPrice: g.originalPrice,
            discount: g.discount,
            isFree: g.isFree,
        }));

    return (
        <div className="relative min-h-screen">
            {/* Fixed Background Image */}
            <div
                className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url("${game.backgroundImage || game.image}")` }}
            />
            {/* Gradient Overlay */}
            <div className="fixed inset-0 z-0 bg-gradient-to-b from-background-dark/70 via-background-dark/90 to-background-dark" />

            {/* Content */}
            <div className="relative z-10">
                <Navbar />
                <GameHero {...gameHeroData} />

                <main className="relative z-30 -mt-20 pb-20">
                    <div className="max-w-[1440px] mx-auto px-4 lg:px-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            {/* Left Column (Content) */}
                            <div className="lg:col-span-8 flex flex-col gap-10">
                                <MediaGallery {...mediaData} />
                                <GameAbout {...aboutData} />
                                <SystemRequirements windows={(game.systemRequirements?.windows || defaultSystemRequirements.windows)} />
                                <ReviewsSection reviews={reviews} />
                            </div>

                            {/* Right Column (Sticky Purchase Sidebar) */}
                            <div className="lg:col-span-4 relative">
                                <PurchaseSidebar
                                    editions={editions}
                                    gameInfo={gameInfo}
                                    gameData={{
                                        id: game.id,
                                        title: game.title,
                                        image: game.image,
                                        price: game.price,
                                        originalPrice: game.originalPrice,
                                        discount: game.discount,
                                        releaseInfo: game.releaseDate,
                                    }}
                                />
                            </div>
                        </div>

                        <RelatedGames games={relatedGames} />
                    </div>
                </main>

                <GameDetailsFooter />
            </div>
        </div>
    );
}

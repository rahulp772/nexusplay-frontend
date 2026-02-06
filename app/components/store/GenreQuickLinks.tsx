"use client";

import Link from "next/link";

const genres = [
    { id: "action", name: "Action", icon: "explosion", color: "#ef4444" },
    { id: "rpg", name: "RPG", icon: "auto_awesome", color: "#8b5cf6" },
    { id: "shooter", name: "Shooter", icon: "gps_fixed", color: "#f97316" },
    { id: "adventure", name: "Adventure", icon: "explore", color: "#22c55e" },
    { id: "strategy", name: "Strategy", icon: "psychology", color: "#3b82f6" },
    { id: "sports", name: "Sports", icon: "sports_soccer", color: "#10b981" },
    { id: "racing", name: "Racing", icon: "directions_car", color: "#ec4899" },
    { id: "horror", name: "Horror", icon: "skull", color: "#6b7280" },
    { id: "simulation", name: "Simulation", icon: "architecture", color: "#0ea5e9" },
    { id: "indie", name: "Indie", icon: "favorite", color: "#f43f5e" },
];

export default function GenreQuickLinks() {
    return (
        <div className="w-full overflow-hidden py-6" style={{ backgroundColor: "var(--bg-card)" }}>
            <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
                <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide pb-2">
                    <span className="text-sm font-semibold whitespace-nowrap" style={{ color: "var(--text-muted)" }}>
                        Browse by Genre:
                    </span>
                    <div className="flex gap-3">
                        {genres.map((genre) => (
                            <Link
                                key={genre.id}
                                href={`/games?genre=${genre.id}`}
                                className="group flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all hover:scale-105"
                                style={{
                                    backgroundColor: `${genre.color}15`,
                                    border: `1px solid ${genre.color}30`
                                }}
                            >
                                <span
                                    className="material-symbols-outlined text-lg transition-transform group-hover:scale-110"
                                    style={{ color: genre.color }}
                                >
                                    {genre.icon}
                                </span>
                                <span
                                    className="text-sm font-semibold"
                                    style={{ color: genre.color }}
                                >
                                    {genre.name}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

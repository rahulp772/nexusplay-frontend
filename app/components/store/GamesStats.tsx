"use client";

interface GamesStatsProps {
    totalGames: number;
    onSaleGames: number;
    freeGames: number;
    newReleases: number;
}

export default function GamesStats({ totalGames, onSaleGames, freeGames, newReleases }: GamesStatsProps) {
    const stats = [
        { label: "Total Games", value: totalGames.toLocaleString(), icon: "sports_esports", color: "#3b82f6" },
        { label: "On Sale", value: onSaleGames.toLocaleString(), icon: "sell", color: "#22c55e" },
        { label: "Free to Play", value: freeGames.toLocaleString(), icon: "redeem", color: "#a855f7" },
        { label: "New Releases", value: newReleases.toLocaleString(), icon: "new_releases", color: "#f97316" },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
                <div
                    key={stat.label}
                    className="p-4 rounded-xl border transition-all hover:scale-[1.02]"
                    style={{
                        backgroundColor: "var(--bg-card)",
                        borderColor: "var(--border-color)"
                    }}
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: `${stat.color}20` }}
                        >
                            <span
                                className="material-symbols-outlined text-xl"
                                style={{ color: stat.color }}
                            >
                                {stat.icon}
                            </span>
                        </div>
                        <div>
                            <p className="text-2xl font-bold" style={{ color: stat.color }}>
                                {stat.value}
                            </p>
                            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                                {stat.label}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

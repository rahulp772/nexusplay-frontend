"use client";

import Link from "next/link";
import { freeGames } from "../data/store";

export default function FreeToPlaySection() {
    return (
        <section className="relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-600/10 via-emerald-500/5 to-transparent rounded-3xl" />

            <div className="relative p-8 rounded-3xl border border-green-500/20" style={{ backgroundColor: "var(--bg-card)" }}>
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-green-500/30">
                            <span className="material-symbols-outlined text-white text-2xl">redeem</span>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                                Free to Play
                            </h2>
                            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                                Jump into these amazing games for free!
                            </p>
                        </div>
                    </div>
                    <Link
                        href="/games?filter=free"
                        className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/10 text-green-400 font-semibold hover:bg-green-500/20 transition-colors"
                    >
                        See All Free Games
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </Link>
                </div>

                {/* Games Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {freeGames.slice(0, 4).map((game) => (
                        <Link
                            key={game.id}
                            href={`/games/${game.id}`}
                            className="group relative rounded-2xl overflow-hidden transition-all hover:scale-[1.03]"
                        >
                            {/* Image */}
                            <div className="aspect-square relative overflow-hidden rounded-2xl">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                    style={{ backgroundImage: `url('${game.image}')` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                {/* Free Badge */}
                                <div className="absolute top-3 left-3">
                                    <span className="px-2.5 py-1 rounded-lg bg-green-500 text-white text-xs font-bold shadow-lg">
                                        FREE
                                    </span>
                                </div>

                                {/* Play Button Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-16 h-16 rounded-full bg-green-500/90 flex items-center justify-center backdrop-blur-sm shadow-xl">
                                        <span className="material-symbols-outlined text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                                            play_arrow
                                        </span>
                                    </div>
                                </div>

                                {/* Game Info at Bottom */}
                                <div className="absolute bottom-0 left-0 right-0 p-4">
                                    <h3 className="font-bold text-white truncate group-hover:text-green-300 transition-colors">
                                        {game.title}
                                    </h3>
                                    <p className="text-xs text-gray-300 mt-1">
                                        {game.genres[0]}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

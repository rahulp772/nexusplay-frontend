"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { flashDeals, flashSaleEndTime } from "../data/store";

export default function FlashDealsSection() {
    const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date();
            const diff = flashSaleEndTime.getTime() - now.getTime();

            if (diff <= 0) {
                return { hours: 0, minutes: 0, seconds: 0 };
            }

            return {
                hours: Math.floor(diff / (1000 * 60 * 60)),
                minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((diff % (1000 * 60)) / 1000)
            };
        };

        setTimeLeft(calculateTimeLeft());
        const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatNumber = (num: number) => num.toString().padStart(2, '0');

    return (
        <section className="relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 via-red-500/10 to-transparent rounded-3xl" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl" />

            <div className="relative p-8 rounded-3xl border border-orange-500/20" style={{ backgroundColor: "var(--bg-card)" }}>
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
                            <span className="material-symbols-outlined text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                        </div>
                        <div>
                            <h2 className="text-2xl lg:text-3xl font-bold" style={{ color: "var(--text-primary)" }}>
                                Flash Deals
                            </h2>
                            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                                Limited time offers - grab them before they&apos;re gone!
                            </p>
                        </div>
                    </div>

                    {/* Countdown Timer */}
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>Ends in:</span>
                        <div className="flex gap-1">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-b from-orange-500 to-red-500 flex items-center justify-center">
                                <span className="text-white font-bold text-lg">{formatNumber(timeLeft.hours)}</span>
                            </div>
                            <span className="text-orange-400 text-2xl font-bold self-center">:</span>
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-b from-orange-500 to-red-500 flex items-center justify-center">
                                <span className="text-white font-bold text-lg">{formatNumber(timeLeft.minutes)}</span>
                            </div>
                            <span className="text-orange-400 text-2xl font-bold self-center">:</span>
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-b from-orange-500 to-red-500 flex items-center justify-center">
                                <span className="text-white font-bold text-lg">{formatNumber(timeLeft.seconds)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Deals Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {flashDeals.slice(0, 4).map((game, index) => (
                        <Link
                            key={game.id}
                            href={`/games/${game.id}`}
                            className="group relative rounded-2xl overflow-hidden transition-all hover:scale-[1.02] hover:shadow-xl"
                            style={{ backgroundColor: "var(--bg-surface)" }}
                        >
                            {/* Image */}
                            <div className="aspect-[3/4] relative overflow-hidden">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                    style={{ backgroundImage: `url('${game.image}')` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                {/* Discount Badge */}
                                <div className="absolute top-3 right-3">
                                    <span className="px-2 py-1 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-black shadow-lg">
                                        -{game.discount}%
                                    </span>
                                </div>

                                {/* Hot Badge for first item */}
                                {index === 0 && (
                                    <div className="absolute top-3 left-3">
                                        <span className="px-2.5 py-1 rounded-lg bg-yellow-500 text-black text-xs font-bold flex items-center gap-1">
                                            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                                            HOT
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Info */}
                            <div className="p-4">
                                <h3 className="font-bold truncate group-hover:text-primary transition-colors" style={{ color: "var(--text-primary)" }}>
                                    {game.title}
                                </h3>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-sm line-through" style={{ color: "var(--text-muted)" }}>
                                        ${game.originalPrice?.toFixed(2)}
                                    </span>
                                    <span className="text-lg font-bold text-orange-400">
                                        ${game.price.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All Link */}
                <div className="mt-6 text-center">
                    <Link
                        href="/store"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold hover:shadow-lg hover:shadow-orange-500/30 transition-all hover:scale-105"
                    >
                        View All Deals
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}

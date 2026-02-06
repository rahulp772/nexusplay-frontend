"use client";

import { useEffect, useState } from "react";

const stats = [
    {
        label: "Games Available",
        value: 50000,
        suffix: "+",
        icon: "sports_esports",
        color: "from-blue-500 to-cyan-500"
    },
    {
        label: "Active Players",
        value: 10,
        suffix: "M+",
        icon: "group",
        color: "from-purple-500 to-pink-500"
    },
    {
        label: "Games on Sale",
        value: 2500,
        suffix: "+",
        icon: "sell",
        color: "from-orange-500 to-red-500"
    },
    {
        label: "Countries",
        value: 190,
        suffix: "+",
        icon: "public",
        color: "from-green-500 to-emerald-500"
    },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [target]);

    const formatNumber = (num: number) => {
        if (num >= 1000000) return (num / 1000000).toFixed(0);
        if (num >= 1000) return num.toLocaleString();
        return num.toString();
    };

    return (
        <span>
            {formatNumber(count)}{suffix}
        </span>
    );
}

export default function PlatformStatsSection() {
    return (
        <section className="relative overflow-hidden rounded-3xl" style={{ backgroundColor: "var(--bg-card)" }}>
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
            </div>

            <div className="relative p-8 lg:p-12">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl lg:text-4xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                        The Home of Gaming
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
                        Join millions of gamers around the world on the fastest growing gaming platform
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className="relative group"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="p-6 rounded-2xl border border-white/5 text-center transition-all hover:border-white/10 hover:bg-white/5">
                                {/* Icon */}
                                <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                                    <span className="material-symbols-outlined text-white text-2xl">
                                        {stat.icon}
                                    </span>
                                </div>

                                {/* Number */}
                                <div className={`text-4xl lg:text-5xl font-black mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                                </div>

                                {/* Label */}
                                <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>
                                    {stat.label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-12">
                    <a
                        href="/games"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-lg hover:shadow-xl hover:shadow-blue-500/20 transition-all hover:scale-105"
                    >
                        <span className="material-symbols-outlined text-2xl">rocket_launch</span>
                        Start Gaming Now
                    </a>
                </div>
            </div>
        </section>
    );
}

"use client";

import { supportStats } from "../../data/support";

export default function SupportHero() {
    const stats = [
        { label: "Avg Response", value: supportStats.avgResponseTime, icon: "schedule" },
        { label: "Satisfaction", value: supportStats.satisfactionRate, icon: "thumb_up" },
        { label: "Tickets Resolved", value: supportStats.ticketsResolved, icon: "check_circle" },
        { label: "Available", value: supportStats.availableHours, icon: "support_agent" },
    ];

    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-primary/30 border border-primary/20">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMykiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')]" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 lg:p-12">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                    {/* Left Side - Text */}
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="material-symbols-outlined text-4xl text-primary">support_agent</span>
                            <h2 className="text-3xl lg:text-4xl font-bold" style={{ color: "var(--text-primary)" }}>
                                How Can We Help?
                            </h2>
                        </div>
                        <p className="text-lg max-w-xl" style={{ color: "var(--text-secondary)" }}>
                            Our support team is here 24/7 to assist you with any questions, technical issues, or account problems.
                        </p>
                    </div>

                    {/* Right Side - Stats */}
                    <div className="grid grid-cols-2 gap-4 lg:gap-6">
                        {stats.map((stat, index) => (
                            <div
                                key={stat.label}
                                className="glass-panel rounded-xl p-4 text-center min-w-[120px] animate-fadeInUp opacity-0"
                                style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
                            >
                                <span className="material-symbols-outlined text-2xl text-primary mb-2">
                                    {stat.icon}
                                </span>
                                <p className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>{stat.value}</p>
                                <p className="text-xs uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Decorative Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        </div>
    );
}

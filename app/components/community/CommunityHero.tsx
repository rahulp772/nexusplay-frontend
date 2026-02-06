"use client";

import { communityStats } from "../../data/community";

export default function CommunityHero() {
    const stats = [
        { label: "Total Members", value: communityStats.totalMembers, icon: "group" },
        { label: "Active Today", value: communityStats.activeToday, icon: "trending_up" },
        { label: "Total Posts", value: communityStats.totalPosts, icon: "forum" },
        { label: "Online Now", value: communityStats.onlineNow, icon: "circle", iconClass: "text-green-500" },
    ];

    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/30 via-purple-600/20 to-blue-600/30 border border-primary/20">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMykiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')]" />
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 lg:p-12">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                    {/* Left Side - Text */}
                    <div className="flex-1">
                        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
                            Welcome to the Community
                        </h2>
                        <p className="text-gray-300 text-lg max-w-xl mb-6">
                            Connect with millions of gamers, share your experiences, find teammates, and be part of something epic.
                        </p>
                        <button className="px-6 py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-all hover:scale-105 flex items-center gap-2">
                            <span className="material-symbols-outlined">add</span>
                            Start a Discussion
                        </button>
                    </div>

                    {/* Right Side - Stats */}
                    <div className="grid grid-cols-2 gap-4 lg:gap-6">
                        {stats.map((stat, index) => (
                            <div
                                key={stat.label}
                                className="glass-panel rounded-xl p-4 text-center min-w-[130px] animate-fadeInUp opacity-0"
                                style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
                            >
                                <span className={`material-symbols-outlined text-2xl mb-2 ${stat.iconClass || 'text-primary'}`}>
                                    {stat.icon}
                                </span>
                                <p className="text-2xl font-bold text-white">{stat.value}</p>
                                <p className="text-xs text-gray-400 uppercase tracking-wide">{stat.label}</p>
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

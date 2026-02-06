"use client";

import { communityStats } from "../../data/community";

export default function CommunityStats() {
    const stats = [
        { label: "Members", value: communityStats.totalMembers, icon: "group", color: "text-blue-400" },
        { label: "Posts", value: communityStats.totalPosts, icon: "forum", color: "text-purple-400" },
        { label: "Online", value: communityStats.onlineNow, icon: "circle", color: "text-green-400" },
    ];

    return (
        <div className="bg-card-dark rounded-xl border border-border-dark p-5">
            <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">analytics</span>
                <h3 className="font-bold text-white">Community Stats</h3>
            </div>

            <div className="space-y-4">
                {stats.map((stat) => (
                    <div key={stat.label} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className={`material-symbols-outlined ${stat.color}`}>
                                {stat.icon}
                            </span>
                            <span className="text-gray-400 text-sm">{stat.label}</span>
                        </div>
                        <span className="font-bold text-white">{stat.value}</span>
                    </div>
                ))}
            </div>

            {/* Join CTA */}
            <div className="mt-6 pt-4 border-t border-border-dark">
                <button className="w-full py-3 bg-primary/10 hover:bg-primary/20 text-primary font-semibold rounded-lg transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">person_add</span>
                    Invite Friends
                </button>
            </div>
        </div>
    );
}

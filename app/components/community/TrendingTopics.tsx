"use client";

import { trendingTopics } from "../../data/community";

export default function TrendingTopics() {
    return (
        <div className="bg-card-dark rounded-xl border border-border-dark p-5">
            <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">local_fire_department</span>
                <h3 className="font-bold text-white">Trending Topics</h3>
            </div>

            <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                    <button
                        key={topic.id}
                        className="w-full flex items-center justify-between p-3 rounded-lg bg-background-dark hover:bg-[#1e2a40] transition-all duration-300 group"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-gray-500 text-sm font-mono w-4">
                                {index + 1}
                            </span>
                            <span className="text-primary font-semibold group-hover:text-white transition-colors">
                                {topic.tag}
                            </span>
                        </div>
                        <span className="text-xs text-gray-500">
                            {topic.posts.toLocaleString()} posts
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}

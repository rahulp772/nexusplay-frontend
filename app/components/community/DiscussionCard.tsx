"use client";

import Link from "next/link";
import { DiscussionPost } from "../../data/community";

interface DiscussionCardProps {
    post: DiscussionPost;
    index?: number;
}

export default function DiscussionCard({ post, index = 0 }: DiscussionCardProps) {
    const animationDelay = `${index * 100}ms`;

    return (
        <Link href={`/community/${post.id}`}>
            <article
                className="group relative overflow-hidden rounded-xl bg-card-dark border border-border-dark hover:border-primary/30 transition-all duration-300 cursor-pointer animate-fadeInUp opacity-0 h-full"
                style={{ animationDelay, animationFillMode: "forwards" }}
            >
                {/* Glass Effect Overlay on Hover */}
                <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
                    style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 50%, transparent 100%)',
                    }}
                />

                {/* Pinned Badge */}
                {post.isPinned && (
                    <div className="absolute top-3 right-3 z-10">
                        <span className="flex items-center gap-1 px-2 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full">
                            <span className="material-symbols-outlined text-sm">push_pin</span>
                            Pinned
                        </span>
                    </div>
                )}

                <div className="p-5">
                    {/* Author Info */}
                    <div className="flex items-center gap-3 mb-4">
                        <div
                            className="w-10 h-10 rounded-full bg-cover bg-center border-2 border-border-dark group-hover:border-primary/50 transition-colors"
                            style={{ backgroundImage: `url("${post.author.avatar}")` }}
                        />
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-white text-sm truncate">
                                    {post.author.name}
                                </span>
                                {post.author.badge && (
                                    <span className="px-1.5 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase">
                                        {post.author.badge}
                                    </span>
                                )}
                            </div>
                            <span className="text-xs text-gray-500">{post.timeAgo}</span>
                        </div>
                    </div>

                    {/* Category Tag */}
                    <div className="mb-3">
                        <span
                            className="inline-block px-2 py-0.5 text-xs font-bold rounded uppercase"
                            style={{ backgroundColor: `${post.categoryColor}20`, color: post.categoryColor }}
                        >
                            {post.category}
                        </span>
                    </div>

                    {/* Post Content */}
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                        {post.title}
                    </h3>
                    <p className="text-sm text-gray-400 line-clamp-2 mb-4">
                        {post.excerpt}
                    </p>

                    {/* Engagement Stats */}
                    <div className="flex items-center gap-4 text-gray-500 text-sm">
                        <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-lg">favorite</span>
                            <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined text-lg">chat_bubble</span>
                            <span>{post.comments}</span>
                        </button>
                        <button className="flex items-center gap-1.5 hover:text-primary transition-colors ml-auto">
                            <span className="material-symbols-outlined text-lg">share</span>
                        </button>
                    </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: "0 0 30px -10px rgba(13, 89, 242, 0.3)" }} />
            </article>
        </Link>
    );
}

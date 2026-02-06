"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import CommentSection from "../../components/community/CommentSection";
import TrendingTopics from "../../components/community/TrendingTopics";
import { getDiscussionById, getCommentsForPost, discussionPosts } from "../../data/community";

export default function PostPage() {
    const params = useParams();
    const postId = params.id as string;

    const post = getDiscussionById(postId);
    const comments = getCommentsForPost(postId);

    // Get related posts (same category, excluding current)
    const relatedPosts = discussionPosts
        .filter(p => p.category === post?.category && p.id !== postId)
        .slice(0, 3);

    if (!post) {
        notFound();
    }

    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Breadcrumb */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 pt-6">
                    <nav className="flex items-center gap-2 text-sm text-gray-400">
                        <Link href="/community" className="hover:text-primary transition-colors">
                            Community
                        </Link>
                        <span className="material-symbols-outlined text-sm">chevron_right</span>
                        <span
                            className="font-medium"
                            style={{ color: post.categoryColor }}
                        >
                            {post.category}
                        </span>
                    </nav>
                </div>

                {/* Main Content */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Main Column */}
                        <div className="lg:col-span-8 space-y-8">
                            {/* Post Content */}
                            <article className="bg-card-dark rounded-xl border border-border-dark overflow-hidden">
                                {/* Header */}
                                <div className="p-6 border-b border-border-dark">
                                    {/* Category & Pinned */}
                                    <div className="flex items-center gap-3 mb-4">
                                        <span
                                            className="px-2 py-0.5 text-xs font-bold rounded uppercase"
                                            style={{ backgroundColor: `${post.categoryColor}20`, color: post.categoryColor }}
                                        >
                                            {post.category}
                                        </span>
                                        {post.isPinned && (
                                            <span className="flex items-center gap-1 px-2 py-0.5 bg-primary/20 text-primary text-xs font-bold rounded-full">
                                                <span className="material-symbols-outlined text-xs">push_pin</span>
                                                Pinned
                                            </span>
                                        )}
                                    </div>

                                    {/* Title */}
                                    <h1 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                                        {post.title}
                                    </h1>

                                    {/* Author Info */}
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="w-12 h-12 rounded-full bg-cover bg-center border-2 border-border-dark"
                                            style={{ backgroundImage: `url("${post.author.avatar}")` }}
                                        />
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-white">
                                                    {post.author.name}
                                                </span>
                                                {post.author.badge && (
                                                    <span className="px-1.5 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase">
                                                        {post.author.badge}
                                                    </span>
                                                )}
                                            </div>
                                            <span className="text-sm text-gray-500">{post.timeAgo}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Body */}
                                <div className="p-6">
                                    <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed whitespace-pre-line">
                                        {post.fullContent || post.excerpt}
                                    </div>
                                </div>

                                {/* Footer Actions */}
                                <div className="px-6 py-4 border-t border-border-dark bg-background-dark/50 flex items-center justify-between">
                                    <div className="flex items-center gap-6">
                                        <button className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined">favorite</span>
                                            <span className="font-semibold">{post.likes}</span>
                                        </button>
                                        <button className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined">chat_bubble</span>
                                            <span className="font-semibold">{post.comments}</span>
                                        </button>
                                        <button className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined">bookmark</span>
                                            <span>Save</span>
                                        </button>
                                    </div>
                                    <button className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors">
                                        <span className="material-symbols-outlined">share</span>
                                        <span>Share</span>
                                    </button>
                                </div>
                            </article>

                            {/* Comments Section */}
                            <CommentSection comments={comments} postId={postId} />
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 space-y-6">
                            {/* Author Card */}
                            <div className="bg-card-dark rounded-xl border border-border-dark p-5">
                                <h3 className="font-bold text-white mb-4">About the Author</h3>
                                <div className="flex items-center gap-3 mb-4">
                                    <div
                                        className="w-14 h-14 rounded-full bg-cover bg-center border-2 border-border-dark"
                                        style={{ backgroundImage: `url("${post.author.avatar}")` }}
                                    />
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold text-white">
                                                {post.author.name}
                                            </span>
                                            {post.author.badge && (
                                                <span className="px-1.5 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase">
                                                    {post.author.badge}
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-xs text-gray-500">Member since 2023</span>
                                    </div>
                                </div>
                                <button className="w-full py-2 bg-primary/10 hover:bg-primary/20 text-primary font-semibold text-sm rounded-lg transition-all">
                                    View Profile
                                </button>
                            </div>

                            {/* Related Posts */}
                            {relatedPosts.length > 0 && (
                                <div className="bg-card-dark rounded-xl border border-border-dark p-5">
                                    <h3 className="font-bold text-white mb-4">Related Posts</h3>
                                    <div className="space-y-4">
                                        {relatedPosts.map((relatedPost) => (
                                            <Link
                                                key={relatedPost.id}
                                                href={`/community/${relatedPost.id}`}
                                                className="block group"
                                            >
                                                <h4 className="text-sm font-medium text-gray-300 group-hover:text-primary transition-colors line-clamp-2 mb-1">
                                                    {relatedPost.title}
                                                </h4>
                                                <div className="flex items-center gap-2 text-xs text-gray-500">
                                                    <span>{relatedPost.author.name}</span>
                                                    <span>•</span>
                                                    <span>{relatedPost.timeAgo}</span>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Trending Topics */}
                            <TrendingTopics />
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

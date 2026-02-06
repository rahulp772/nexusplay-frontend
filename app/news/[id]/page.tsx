"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getNewsById, getNewsByCategory, NewsArticle } from "../../data/news";

export default function NewsDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [article, setArticle] = useState<NewsArticle | null>(null);
    const [relatedArticles, setRelatedArticles] = useState<NewsArticle[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const id = params.id as string;
        const foundArticle = getNewsById(id);

        if (foundArticle) {
            setArticle(foundArticle);
            // Get related articles from same category
            const related = getNewsByCategory(foundArticle.category)
                .filter(a => a.id !== id)
                .slice(0, 3);
            setRelatedArticles(related);
        }

        setTimeout(() => setIsLoaded(true), 100);
    }, [params.id]);

    if (!article) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                        <span className="material-symbols-outlined text-[80px] text-gray-600 mb-4">article</span>
                        <h2 className="text-2xl font-bold text-white mb-2">Article Not Found</h2>
                        <p className="text-gray-400 mb-6">The article you're looking for doesn't exist.</p>
                        <Link
                            href="/news"
                            className="px-6 py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-all"
                        >
                            Back to News
                        </Link>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Hero Banner */}
                <div className={`relative h-[400px] lg:h-[500px] w-full overflow-hidden transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url("${article.image}")` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/70 to-background-dark/30" />

                    {/* Back Button */}
                    <div className="absolute top-8 left-8 z-20">
                        <button
                            onClick={() => router.back()}
                            className="flex items-center gap-2 px-4 py-2 bg-background-dark/80 backdrop-blur-sm text-white rounded-lg hover:bg-primary transition-all"
                        >
                            <span className="material-symbols-outlined">arrow_back</span>
                            Back
                        </button>
                    </div>
                </div>

                {/* Article Content */}
                <div className="mx-auto max-w-4xl px-6 lg:px-10 -mt-32 relative z-10">
                    <article className={`bg-card-dark rounded-2xl p-8 lg:p-12 shadow-2xl transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-4 mb-6">
                            <span
                                className="px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider"
                                style={{ backgroundColor: `${article.categoryColor}20`, color: article.categoryColor }}
                            >
                                {article.category}
                            </span>
                            <span className="text-gray-500">{article.date}</span>
                            {article.readTime && (
                                <>
                                    <span className="text-gray-600">•</span>
                                    <span className="text-gray-500">{article.readTime}</span>
                                </>
                            )}
                        </div>

                        {/* Title */}
                        <h1 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                            {article.title}
                        </h1>

                        {/* Author */}
                        {article.author && (
                            <div className="flex items-center gap-4 pb-8 mb-8 border-b border-border-dark">
                                <div
                                    className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-bold"
                                    style={{ backgroundColor: article.categoryColor }}
                                >
                                    {article.author.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-white font-semibold">{article.author}</p>
                                    <p className="text-gray-500 text-sm">Staff Writer</p>
                                </div>
                            </div>
                        )}

                        {/* Article Body */}
                        <div className="prose prose-invert prose-lg max-w-none">
                            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                                {article.excerpt}
                            </p>

                            <p className="text-gray-400 leading-relaxed mb-6">
                                {article.content}
                            </p>

                            {/* Placeholder expanded content */}
                            <p className="text-gray-400 leading-relaxed mb-6">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>

                            <p className="text-gray-400 leading-relaxed mb-6">
                                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                            </p>

                            <blockquote className="border-l-4 border-primary pl-6 my-8 italic text-gray-300">
                                "This is a transformative moment for the gaming community. We're excited to see what comes next."
                            </blockquote>

                            <p className="text-gray-400 leading-relaxed">
                                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                            </p>
                        </div>

                        {/* Share Section */}
                        <div className="mt-12 pt-8 border-t border-border-dark">
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                <p className="text-gray-400 font-medium">Share this article</p>
                                <div className="flex gap-3">
                                    <button className="w-10 h-10 rounded-full bg-[#1DA1F2]/20 hover:bg-[#1DA1F2]/40 flex items-center justify-center text-[#1DA1F2] transition-colors">
                                        𝕏
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-[#4267B2]/20 hover:bg-[#4267B2]/40 flex items-center justify-center text-[#4267B2] transition-colors">
                                        f
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-[#0077B5]/20 hover:bg-[#0077B5]/40 flex items-center justify-center text-[#0077B5] transition-colors">
                                        in
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-gray-600/20 hover:bg-gray-600/40 flex items-center justify-center text-gray-400 transition-colors">
                                        <span className="material-symbols-outlined text-lg">link</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </article>

                    {/* Related Articles */}
                    {relatedArticles.length > 0 && (
                        <div className={`mt-16 transition-all duration-700 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <h2 className="text-2xl font-bold text-white mb-8">Related Articles</h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {relatedArticles.map((related, index) => (
                                    <Link
                                        key={related.id}
                                        href={`/news/${related.id}`}
                                        className="group bg-card-dark rounded-xl overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all hover:-translate-y-1"
                                        style={{ transitionDelay: `${index * 100}ms` }}
                                    >
                                        <div className="aspect-video relative overflow-hidden">
                                            <div
                                                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                                style={{ backgroundImage: `url("${related.image}")` }}
                                            />
                                        </div>
                                        <div className="p-4">
                                            <span
                                                className="text-xs font-bold uppercase"
                                                style={{ color: related.categoryColor }}
                                            >
                                                {related.category}
                                            </span>
                                            <h3 className="text-white font-semibold mt-2 line-clamp-2 group-hover:text-primary transition-colors">
                                                {related.title}
                                            </h3>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Back to News */}
                    <div className="flex justify-center mt-12 pb-16">
                        <Link
                            href="/news"
                            className="px-8 py-4 bg-card-dark hover:bg-[#1e2a40] text-white font-bold rounded-lg transition-all hover:scale-105 flex items-center gap-2 border border-border-dark"
                        >
                            <span className="material-symbols-outlined">arrow_back</span>
                            Back to All News
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

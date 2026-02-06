"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { NewsArticle } from "../../data/news";

interface NewsGridProps {
    articles: NewsArticle[];
}

export default function NewsGrid({ articles }: NewsGridProps) {
    const gridRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );

        if (gridRef.current) {
            observer.observe(gridRef.current);
        }

        return () => observer.disconnect();
    }, []);

    if (articles.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <span className="material-symbols-outlined text-[80px] text-gray-600 mb-4">article</span>
                <h3 className="text-2xl font-bold text-white mb-2">No Articles Found</h3>
                <p className="text-gray-400">There are no articles in this category yet.</p>
            </div>
        );
    }

    return (
        <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
            {articles.map((article, index) => (
                <Link
                    key={article.id}
                    href={`/news/${article.id}`}
                    className="group flex flex-col overflow-hidden rounded-xl bg-card-dark transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
                    style={{
                        transitionDelay: `${index * 80}ms`,
                        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                        opacity: isVisible ? 1 : 0
                    }}
                >
                    {/* Image */}
                    <div className="relative aspect-video w-full overflow-hidden">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            style={{ backgroundImage: `url("${article.image}")` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent" />

                        {/* Category Badge */}
                        <div className="absolute top-3 left-3 z-10">
                            <span
                                className="px-2 py-1 rounded text-xs font-bold uppercase tracking-wider"
                                style={{ backgroundColor: `${article.categoryColor}20`, color: article.categoryColor }}
                            >
                                {article.category}
                            </span>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col flex-1 p-5">
                        {/* Meta */}
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                            <span>{article.date}</span>
                            {article.readTime && (
                                <>
                                    <span>•</span>
                                    <span>{article.readTime}</span>
                                </>
                            )}
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                            {article.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-sm text-gray-400 line-clamp-2 flex-1">
                            {article.excerpt}
                        </p>

                        {/* Author */}
                        {article.author && (
                            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border-dark">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                                    style={{ backgroundColor: article.categoryColor }}
                                >
                                    {article.author.charAt(0)}
                                </div>
                                <span className="text-sm text-gray-400">{article.author}</span>
                            </div>
                        )}
                    </div>

                    {/* Hover Border */}
                    <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary/30 transition-colors pointer-events-none" />
                </Link>
            ))}
        </div>
    );
}

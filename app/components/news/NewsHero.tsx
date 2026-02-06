"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { NewsArticle } from "../../data/news";

interface NewsHeroProps {
    article: NewsArticle;
}

export default function NewsHero({ article }: NewsHeroProps) {
    const heroRef = useRef<HTMLDivElement>(null);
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

        if (heroRef.current) {
            observer.observe(heroRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={heroRef}
            className={`relative h-[500px] lg:h-[600px] w-full overflow-hidden rounded-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                style={{ backgroundImage: `url("${article.image}")` }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 via-transparent to-transparent" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12">
                <div className="max-w-2xl">
                    {/* Category & Meta */}
                    <div className="flex items-center gap-4 mb-4">
                        <span
                            className="px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider"
                            style={{ backgroundColor: `${article.categoryColor}20`, color: article.categoryColor }}
                        >
                            {article.category}
                        </span>
                        <span className="text-gray-400 text-sm">{article.date}</span>
                        {article.readTime && (
                            <>
                                <span className="text-gray-600">•</span>
                                <span className="text-gray-400 text-sm">{article.readTime}</span>
                            </>
                        )}
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                        {article.title}
                    </h1>

                    {/* Excerpt */}
                    <p className="text-lg text-gray-300 mb-6 line-clamp-2">
                        {article.excerpt}
                    </p>

                    {/* Author & CTA */}
                    <div className="flex items-center justify-between">
                        {article.author && (
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center text-white font-bold">
                                    {article.author.charAt(0)}
                                </div>
                                <span className="text-white font-medium">{article.author}</span>
                            </div>
                        )}
                        <Link
                            href={`/news/${article.id}`}
                            className="px-6 py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                        >
                            Read Article
                            <span className="material-symbols-outlined text-lg">arrow_forward</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
        </div>
    );
}

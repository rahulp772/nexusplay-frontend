"use client";

import { useRef, useEffect, useState } from "react";
import NewsCard, { NewsItem } from "./NewsCard";
import Link from "next/link";

interface LatestUpdatesProps {
    news: NewsItem[];
}

export default function LatestUpdates({ news }: LatestUpdatesProps) {
    const [featured, ...rest] = news;
    const sectionRef = useRef<HTMLElement>(null);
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

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef}>
            {/* Header */}
            <div className={`mb-8 flex items-end justify-between transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
                    Latest Updates
                </h2>
                <Link
                    href="/news"
                    className="hidden text-sm font-bold uppercase tracking-wider text-primary hover:text-white transition-colors sm:flex items-center gap-1 group"
                >
                    View All News
                    <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
                </Link>
            </div>

            {/* News Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Featured News Item */}
                <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '100ms' }}>
                    {featured && <NewsCard news={featured} variant="featured" index={0} />}
                </div>

                {/* Compact News Items */}
                <div className="flex flex-col gap-6">
                    {rest.map((item, index) => (
                        <div
                            key={item.id}
                            className={`transition-all duration-700`}
                            style={{
                                transitionDelay: `${(index + 2) * 150}ms`,
                                transform: isVisible ? 'translateX(0)' : 'translateX(20px)',
                                opacity: isVisible ? 1 : 0
                            }}
                        >
                            <NewsCard news={item} variant="compact" index={0} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}


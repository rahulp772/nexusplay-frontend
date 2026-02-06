"use client";

import { NewsCategory, categories, categoryColors, getNewsByCategory } from "../../data/news";

interface NewsCategoryFilterProps {
    activeCategory: NewsCategory;
    onCategoryChange: (category: NewsCategory) => void;
}

export default function NewsCategoryFilter({ activeCategory, onCategoryChange }: NewsCategoryFilterProps) {
    return (
        <div className="flex flex-wrap gap-3 mb-8">
            {categories.map((category) => {
                const isActive = activeCategory === category;
                const count = getNewsByCategory(category).length;
                const color = categoryColors[category];

                return (
                    <button
                        key={category}
                        onClick={() => onCategoryChange(category)}
                        className={`group relative px-5 py-2.5 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 ${isActive
                                ? "text-white shadow-lg"
                                : "text-gray-400 hover:text-white bg-card-dark hover:bg-[#1e2a40]"
                            }`}
                        style={{
                            backgroundColor: isActive ? color : undefined,
                            boxShadow: isActive ? `0 4px 20px ${color}40` : undefined,
                        }}
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            {category}
                            <span
                                className={`text-xs px-2 py-0.5 rounded-full ${isActive ? "bg-white/20" : "bg-border-dark"
                                    }`}
                            >
                                {count}
                            </span>
                        </span>

                        {/* Hover glow effect */}
                        {!isActive && (
                            <div
                                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                style={{
                                    background: `radial-gradient(circle at center, ${color}10 0%, transparent 70%)`,
                                }}
                            />
                        )}
                    </button>
                );
            })}
        </div>
    );
}

"use client";

import { DiscussionCategory, categories, categoryColors } from "../../data/community";

interface CategoryFilterProps {
    activeCategory: DiscussionCategory;
    onCategoryChange: (category: DiscussionCategory) => void;
}

export default function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
    return (
        <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => {
                const isActive = activeCategory === category;
                const color = categoryColors[category];

                return (
                    <button
                        key={category}
                        onClick={() => onCategoryChange(category)}
                        className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${isActive
                                ? 'text-white scale-105'
                                : 'bg-card-dark text-gray-400 hover:text-white hover:bg-[#1e2a40]'
                            }`}
                        style={{
                            backgroundColor: isActive ? color : undefined,
                            boxShadow: isActive ? `0 0 20px ${color}40` : undefined,
                        }}
                    >
                        {category}
                    </button>
                );
            })}
        </div>
    );
}

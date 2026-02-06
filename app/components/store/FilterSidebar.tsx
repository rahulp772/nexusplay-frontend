"use client";

import { useState } from "react";

interface Category {
    name: string;
    count?: number;
}

const categories: Category[] = [
    { name: "All Games", count: 124 },
    { name: "Action" },
    { name: "RPG" },
    { name: "Strategy" },
    { name: "Simulation" },
    { name: "Sports" },
];

const platforms = ["Windows PC", "Mac OS", "PlayStation"];
const priceFilters = ["Free to Play", "Under $20", "Special Offers"];

export default function FilterSidebar() {
    const [selectedCategory, setSelectedCategory] = useState("All Games");
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["Windows PC"]);
    const [selectedPrices, setSelectedPrices] = useState<string[]>(["Special Offers"]);

    const togglePlatform = (platform: string) => {
        setSelectedPlatforms(prev =>
            prev.includes(platform)
                ? prev.filter(p => p !== platform)
                : [...prev, platform]
        );
    };

    const togglePrice = (price: string) => {
        setSelectedPrices(prev =>
            prev.includes(price)
                ? prev.filter(p => p !== price)
                : [...prev, price]
        );
    };

    return (
        <aside className="hidden lg:flex w-64 flex-col gap-8 shrink-0">
            {/* Categories */}
            <div className="flex flex-col gap-4">
                <h3 className="font-bold text-lg flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                    <span className="material-symbols-outlined text-primary">filter_list</span> Filters
                </h3>
                <div className="flex flex-col gap-1">
                    {categories.map((category) => (
                        <button
                            key={category.name}
                            onClick={() => setSelectedCategory(category.name)}
                            className={`flex items-center justify-between px-3 py-2 rounded-xl transition-colors text-left ${selectedCategory === category.name
                                ? "bg-[#282e39] text-white font-medium"
                                : "text-[#9ca6ba] hover:bg-[#282e39]/50 hover:text-white"
                                }`}
                        >
                            <span>{category.name}</span>
                            {category.count && (
                                <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full">{category.count}</span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Platform */}
            <div className="flex flex-col gap-4">
                <h3 className="font-bold text-base" style={{ color: "var(--text-primary)" }}>Platform</h3>
                <div className="flex flex-col gap-2">
                    {platforms.map((platform) => (
                        <label key={platform} className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={selectedPlatforms.includes(platform)}
                                onChange={() => togglePlatform(platform)}
                                className="form-checkbox rounded border-gray-600 bg-[#282e39] text-primary focus:ring-primary focus:ring-offset-background-dark h-5 w-5"
                            />
                            <span className="text-[#9ca6ba] group-hover:text-white transition-colors">{platform}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Price */}
            <div className="flex flex-col gap-4">
                <h3 className="font-bold text-base" style={{ color: "var(--text-primary)" }}>Price</h3>
                <div className="flex flex-col gap-2">
                    {priceFilters.map((price) => (
                        <label key={price} className="flex items-center gap-3 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={selectedPrices.includes(price)}
                                onChange={() => togglePrice(price)}
                                className="form-checkbox rounded border-gray-600 bg-[#282e39] text-primary focus:ring-primary focus:ring-offset-background-dark h-5 w-5"
                            />
                            <span className="text-[#9ca6ba] group-hover:text-white transition-colors">{price}</span>
                        </label>
                    ))}
                </div>
            </div>
        </aside>
    );
}

"use client";

import { useState } from "react";

interface FilterChip {
    id: string;
    label: string;
    icon: string;
}

const chips: FilterChip[] = [
    { id: "trending", label: "New & Trending", icon: "auto_awesome" },
    { id: "top-rated", label: "Top Rated", icon: "star" },
    { id: "coming-soon", label: "Coming Soon", icon: "schedule" },
    { id: "on-sale", label: "On Sale", icon: "local_offer" },
];

export default function FilterChips() {
    const [activeChip, setActiveChip] = useState("trending");

    return (
        <div className="flex flex-col gap-4">
            {/* Mobile Search */}
            <div className="lg:hidden w-full">
                <label className="flex items-center bg-[#282e39] rounded-xl px-4 h-12 w-full">
                    <span className="material-symbols-outlined text-[#9ca6ba]">search</span>
                    <input
                        className="w-full bg-transparent border-none text-white placeholder-[#9ca6ba] focus:ring-0 focus:outline-none ml-2"
                        placeholder="Search for games..."
                    />
                </label>
            </div>

            {/* Chips Row */}
            <div className="flex flex-wrap items-center gap-3 pb-2">
                {chips.map((chip) => (
                    <button
                        key={chip.id}
                        onClick={() => setActiveChip(chip.id)}
                        className={`flex items-center gap-2 h-9 px-4 rounded-xl text-sm font-medium transition-all ${activeChip === chip.id
                                ? "bg-primary text-white shadow-lg shadow-primary/20"
                                : "bg-[#282e39] text-[#9ca6ba] hover:bg-[#343b48] hover:text-white border border-transparent hover:border-white/10"
                            }`}
                    >
                        <span className="material-symbols-outlined text-[18px]">{chip.icon}</span>
                        {chip.label}
                    </button>
                ))}

                {/* Spacer */}
                <div className="flex-1"></div>

                {/* Sort Dropdown */}
                <button className="flex items-center gap-2 text-[#9ca6ba] hover:text-white text-sm font-medium">
                    Sort by: <span className="text-white">Popularity</span>
                    <span className="material-symbols-outlined text-[18px]">expand_more</span>
                </button>
            </div>
        </div>
    );
}

"use client";

import { useState } from "react";

type SortOption = "date" | "name" | "price" | "discount";
type FilterOption = "all" | "on-sale" | "under-20";
type ViewMode = "grid" | "list";

interface WishlistFiltersProps {
    onSaleCount: number;
    sortBy: SortOption;
    filterBy: FilterOption;
    viewMode: ViewMode;
    onSortChange: (sort: SortOption) => void;
    onFilterChange: (filter: FilterOption) => void;
    onViewModeChange: (mode: ViewMode) => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
    { value: "date", label: "Date Added" },
    { value: "name", label: "Name" },
    { value: "price", label: "Price" },
    { value: "discount", label: "Discount" },
];

export default function WishlistFilters({
    onSaleCount,
    sortBy,
    filterBy,
    viewMode,
    onSortChange,
    onFilterChange,
    onViewModeChange,
}: WishlistFiltersProps) {
    const [showSortDropdown, setShowSortDropdown] = useState(false);

    const currentSortLabel = sortOptions.find((o) => o.value === sortBy)?.label || "Date Added";

    return (
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center p-2 rounded-2xl" style={{ backgroundColor: "var(--bg-card)" }}>
            <div className="flex gap-2 overflow-x-auto w-full md:w-auto p-1 scrollbar-hide">
                {/* Sort Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setShowSortDropdown(!showSortDropdown)}
                        className="flex h-10 items-center gap-x-2 rounded-lg px-4 transition-colors whitespace-nowrap"
                        style={{ backgroundColor: "var(--bg-surface)", color: "var(--text-primary)" }}
                    >
                        <span className="material-symbols-outlined text-[18px]">sort</span>
                        <span className="text-sm font-bold">Sort by: {currentSortLabel}</span>
                        <span className="material-symbols-outlined text-[18px]">expand_more</span>
                    </button>

                    {showSortDropdown && (
                        <div
                            className="absolute top-12 left-0 z-50 min-w-[180px] rounded-lg border shadow-lg py-1"
                            style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
                        >
                            {sortOptions.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => {
                                        onSortChange(option.value);
                                        setShowSortDropdown(false);
                                    }}
                                    className={`w-full text-left px-4 py-2 text-sm transition-colors ${sortBy === option.value ? "text-primary font-medium" : ""
                                        }`}
                                    style={{ color: sortBy === option.value ? undefined : "var(--text-secondary)" }}
                                >
                                    {option.label}
                                    {sortBy === option.value && (
                                        <span className="material-symbols-outlined text-sm float-right">check</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Filter Chips */}
                <button
                    onClick={() => onFilterChange(filterBy === "on-sale" ? "all" : "on-sale")}
                    className={`flex h-10 items-center gap-x-2 rounded-lg border px-4 transition-all whitespace-nowrap ${filterBy === "on-sale" ? "border-primary bg-primary/20" : ""
                        }`}
                    style={{
                        borderColor: filterBy === "on-sale" ? undefined : "var(--border-color)",
                        color: "var(--text-primary)",
                    }}
                >
                    <span className="material-symbols-outlined text-[18px] text-primary">local_offer</span>
                    <span className="text-sm font-medium">On Sale ({onSaleCount})</span>
                </button>
                <button
                    onClick={() => onFilterChange(filterBy === "under-20" ? "all" : "under-20")}
                    className={`flex h-10 items-center gap-x-2 rounded-lg border px-4 transition-all whitespace-nowrap ${filterBy === "under-20" ? "border-emerald-500 bg-emerald-500/20" : ""
                        }`}
                    style={{
                        borderColor: filterBy === "under-20" ? undefined : "var(--border-color)",
                        color: "var(--text-primary)",
                    }}
                >
                    <span className="material-symbols-outlined text-[18px] text-emerald-500">attach_money</span>
                    <span className="text-sm font-medium">Under $20</span>
                </button>
            </div>

            {/* View Toggle */}
            <div className="flex items-center rounded-lg p-1 gap-1" style={{ backgroundColor: "var(--bg-primary)" }}>
                <button
                    onClick={() => onViewModeChange("grid")}
                    className={`size-9 flex items-center justify-center rounded transition-all ${viewMode === "grid" ? "shadow-sm text-primary" : "text-gray-400 hover:text-white"
                        }`}
                    style={{ backgroundColor: viewMode === "grid" ? "var(--bg-surface)" : undefined }}
                >
                    <span className="material-symbols-outlined">grid_view</span>
                </button>
                <button
                    onClick={() => onViewModeChange("list")}
                    className={`size-9 flex items-center justify-center rounded transition-all ${viewMode === "list" ? "shadow-sm text-primary" : "text-gray-400 hover:text-white"
                        }`}
                    style={{ backgroundColor: viewMode === "list" ? "var(--bg-surface)" : undefined }}
                >
                    <span className="material-symbols-outlined">view_list</span>
                </button>
            </div>
        </div>
    );
}

export type { SortOption, FilterOption, ViewMode };

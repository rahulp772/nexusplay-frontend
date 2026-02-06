"use client";

import Link from "next/link";

interface QuickDeal {
    id: string;
    title: string;
    image: string;
    price: number;
    originalPrice: number;
    discount: number;
}

interface QuickDealsBarProps {
    deals: QuickDeal[];
}

export default function QuickDealsBar({ deals }: QuickDealsBarProps) {
    if (deals.length === 0) return null;

    return (
        <div className="w-full py-4 border-y" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-color)" }}>
            <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
                <div className="flex items-center gap-6">
                    {/* Label */}
                    <div className="flex items-center gap-2 shrink-0">
                        <span className="material-symbols-outlined text-orange-500" style={{ fontVariationSettings: "'FILL' 1" }}>
                            local_fire_department
                        </span>
                        <span className="text-sm font-bold text-orange-500 uppercase tracking-wide">
                            Hot Deals
                        </span>
                    </div>

                    {/* Scrolling Container */}
                    <div className="flex-1 overflow-x-auto scrollbar-hide">
                        <div className="flex gap-4">
                            {deals.map((deal) => (
                                <Link
                                    key={deal.id}
                                    href={`/games/${deal.id}`}
                                    className="group flex items-center gap-3 px-3 py-2 rounded-xl transition-all hover:bg-white/5 shrink-0"
                                >
                                    {/* Thumbnail */}
                                    <div
                                        className="w-10 h-12 rounded-lg bg-cover bg-center shrink-0"
                                        style={{ backgroundImage: `url('${deal.image}')` }}
                                    />
                                    {/* Info */}
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-sm font-semibold truncate max-w-[120px] group-hover:text-primary transition-colors" style={{ color: "var(--text-primary)" }}>
                                            {deal.title}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs line-through" style={{ color: "var(--text-muted)" }}>
                                                ${deal.originalPrice.toFixed(2)}
                                            </span>
                                            <span className="text-sm font-bold text-green-500">
                                                ${deal.price.toFixed(2)}
                                            </span>
                                            <span className="text-xs font-bold text-orange-500 bg-orange-500/20 px-1.5 py-0.5 rounded">
                                                -{deal.discount}%
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* View All Link */}
                    <Link
                        href="/store"
                        className="hidden md:flex items-center gap-1 text-sm font-semibold text-orange-500 hover:text-orange-400 transition-colors shrink-0"
                    >
                        View All
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}

"use client";

import Link from "next/link";
import { SaleCategory, getGamesByIds } from "../../data/store";

interface SaleCategoryCardProps {
    category: SaleCategory;
    index?: number;
}

export default function SaleCategoryCard({ category, index = 0 }: SaleCategoryCardProps) {
    const games = getGamesByIds(category.gameIds);
    const previewGames = games.slice(0, 3);

    return (
        <Link
            href={`/store/category/${category.id}`}
            className="group relative overflow-hidden rounded-2xl bg-card-dark border border-border-dark hover:border-primary/30 p-6 transition-all duration-300 animate-fadeInUp opacity-0"
            style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
        >
            {/* Header */}
            <div className="flex items-center gap-4 mb-4">
                <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${category.color}20` }}
                >
                    <span
                        className="material-symbols-outlined text-2xl"
                        style={{ color: category.color }}
                    >
                        {category.icon}
                    </span>
                </div>
                <div>
                    <h3 className="font-bold text-white group-hover:text-primary transition-colors">
                        {category.title}
                    </h3>
                    <p className="text-xs text-gray-500">{category.subtitle}</p>
                </div>
            </div>

            {/* Game Previews */}
            <div className="flex gap-2 mb-4">
                {previewGames.map((game, i) => (
                    <div
                        key={game.id}
                        className="w-16 h-20 rounded-lg bg-cover bg-center border border-border-dark"
                        style={{
                            backgroundImage: `url('${game.image}')`,
                            animationDelay: `${(index * 100) + (i * 50)}ms`,
                        }}
                    />
                ))}
                {games.length > 3 && (
                    <div className="w-16 h-20 rounded-lg bg-background-dark border border-border-dark flex items-center justify-center">
                        <span className="text-gray-400 text-sm font-semibold">
                            +{games.length - 3}
                        </span>
                    </div>
                )}
            </div>

            {/* View All */}
            <div className="flex items-center gap-1 text-sm font-semibold" style={{ color: category.color }}>
                View All
                <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                    arrow_forward
                </span>
            </div>

            {/* Hover Glow */}
            <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ boxShadow: `0 0 40px -15px ${category.color}60` }}
            />
        </Link>
    );
}

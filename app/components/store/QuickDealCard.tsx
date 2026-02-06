"use client";

import Link from "next/link";
import { Game } from "../../data/games";

interface QuickDealCardProps {
    game: Game;
    index?: number;
}

export default function QuickDealCard({ game, index = 0 }: QuickDealCardProps) {
    return (
        <Link
            href={`/games/${game.id}`}
            className="group relative flex gap-4 bg-card-dark rounded-xl border border-border-dark p-4 hover:border-primary/30 transition-all duration-300 animate-fadeInUp opacity-0"
            style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
        >
            {/* Game Image */}
            <div
                className="w-20 h-24 shrink-0 rounded-lg bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundImage: `url('${game.image}')` }}
            />

            {/* Content */}
            <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                    <h4 className="font-semibold text-white text-sm mb-1 group-hover:text-primary transition-colors truncate">
                        {game.title}
                    </h4>
                    <p className="text-xs text-gray-500 truncate">{game.genre || game.genres?.join(" • ")}</p>
                </div>

                {/* Pricing */}
                <div className="flex items-center gap-2">
                    {game.discount && (
                        <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-0.5 rounded">
                            -{game.discount}%
                        </span>
                    )}
                    <div className="flex items-center gap-2">
                        {game.originalPrice && (
                            <span className="text-xs text-gray-500 line-through">
                                ${game.originalPrice}
                            </span>
                        )}
                        <span className="font-bold text-white">
                            {game.isFree ? "Free" : `$${game.price}`}
                        </span>
                    </div>
                </div>
            </div>

            {/* Hover Indicator */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-primary">arrow_forward</span>
            </div>
        </Link>
    );
}

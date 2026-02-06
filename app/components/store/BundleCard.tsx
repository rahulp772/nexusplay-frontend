"use client";

import Link from "next/link";
import { Bundle } from "../../data/store";

interface BundleCardProps {
    bundle: Bundle;
    index?: number;
}

export default function BundleCard({ bundle, index = 0 }: BundleCardProps) {
    return (
        <Link
            href={`/store/bundle/${bundle.id}`}
            className="group relative overflow-hidden rounded-2xl bg-card-dark border border-border-dark hover:border-primary/30 transition-all duration-300 animate-fadeInUp opacity-0"
            style={{ animationDelay: `${index * 150}ms`, animationFillMode: "forwards" }}
        >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url('${bundle.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent" />

                {/* Discount Badge */}
                <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold px-3 py-1 rounded-lg text-sm shadow-lg">
                    -{bundle.discount}%
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {bundle.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                    {bundle.description}
                </p>

                {/* Games List */}
                <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-2">INCLUDES:</p>
                    <div className="flex flex-wrap gap-1">
                        {bundle.games.slice(0, 3).map((game, i) => (
                            <span
                                key={i}
                                className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded"
                            >
                                {game}
                            </span>
                        ))}
                        {bundle.games.length > 3 && (
                            <span className="text-xs text-gray-500">
                                +{bundle.games.length - 3} more
                            </span>
                        )}
                    </div>
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-green-400">
                            ${bundle.bundlePrice}
                        </span>
                        <span className="text-sm text-gray-500 line-through">
                            ${bundle.originalPrice}
                        </span>
                    </div>
                    <button className="px-4 py-2 bg-primary hover:bg-blue-600 text-white font-semibold text-sm rounded-lg transition-all">
                        View Bundle
                    </button>
                </div>
            </div>

            {/* Hover Glow */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: "0 0 40px -10px rgba(13, 89, 242, 0.4)" }} />
        </Link>
    );
}

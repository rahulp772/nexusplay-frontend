"use client";

import Link from "next/link";
import { ContactOption } from "../../data/support";

interface ContactOptionsProps {
    options: ContactOption[];
}

export default function ContactOptions({ options }: ContactOptionsProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {options.map((option, index) => (
                <Link
                    key={option.id}
                    href={option.action}
                    className="group relative bg-card-dark rounded-xl border border-border-dark p-6 hover:border-primary/30 transition-all duration-300 animate-fadeInUp opacity-0"
                    style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
                >
                    {/* Icon */}
                    <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${option.color}20` }}
                    >
                        <span
                            className="material-symbols-outlined text-2xl"
                            style={{ color: option.color }}
                        >
                            {option.icon}
                        </span>
                    </div>

                    {/* Content */}
                    <h3 className="font-bold text-white mb-1 group-hover:text-primary transition-colors">
                        {option.title}
                    </h3>
                    <p className="text-sm text-gray-400 mb-4">{option.description}</p>

                    {/* Action */}
                    <span
                        className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
                        style={{ color: option.color }}
                    >
                        {option.actionLabel}
                        <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">
                            arrow_forward
                        </span>
                    </span>

                    {/* Hover Glow */}
                    <div
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{ boxShadow: `0 0 30px -10px ${option.color}40` }}
                    />
                </Link>
            ))}
        </div>
    );
}

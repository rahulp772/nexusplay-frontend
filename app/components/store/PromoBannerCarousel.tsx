"use client";

import Link from "next/link";
import { promoBanners } from "../../data/store";

export default function PromoBannerCarousel() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {promoBanners.map((banner, index) => (
                <Link
                    key={banner.id}
                    href={banner.ctaLink}
                    className="group relative overflow-hidden rounded-2xl h-[200px] animate-fadeInUp opacity-0"
                    style={{ animationDelay: `${index * 150}ms`, animationFillMode: "forwards" }}
                >
                    {/* Background Image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url('${banner.image}')` }}
                    />

                    {/* Gradient Overlay */}
                    <div
                        className="absolute inset-0 opacity-85"
                        style={{
                            background: `linear-gradient(135deg, ${banner.gradientFrom}dd 0%, ${banner.gradientTo}aa 100%)`,
                        }}
                    />

                    {/* Content */}
                    <div className="relative z-10 h-full flex flex-col justify-center p-8">
                        <h3 className="text-3xl font-bold text-white mb-2">{banner.title}</h3>
                        <p className="text-white/80 text-lg mb-4">{banner.subtitle}</p>
                        <span className="inline-flex items-center gap-2 text-white font-bold w-fit px-4 py-2 bg-white/20 rounded-lg group-hover:bg-white/30 transition-all">
                            {banner.cta}
                            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                                arrow_forward
                            </span>
                        </span>
                    </div>
                </Link>
            ))}
        </div>
    );
}

"use client";

import { useRef, useEffect, useState } from "react";

export default function PromoBanner() {
    const bannerRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );

        if (bannerRef.current) {
            observer.observe(bannerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={bannerRef}
            className={`relative overflow-hidden rounded-2xl bg-primary transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0 shadow-[0_20px_50px_rgba(13,89,242,0.3)]' : 'opacity-0 translate-y-20'}`}
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay animate-pulseScale"
                style={{
                    backgroundImage: `url("https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop")`,
                }}
            />

            {/* Animated Particles/Glow Layer */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-radial from-white/10 to-transparent rounded-full animate-float" style={{ animationDelay: "0s" }}></div>
                <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-radial from-white/5 to-transparent rounded-full animate-float" style={{ animationDelay: "1.5s" }}></div>
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>

            {/* Content */}
            <div className={`relative z-10 flex flex-col items-start justify-between gap-8 p-8 md:flex-row md:items-center md:p-12 lg:p-16 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                <div className="max-w-2xl">
                    <h2 className="mb-4 text-3xl font-black uppercase italic tracking-tighter text-white md:text-5xl">
                        Ultimate Pass
                    </h2>
                    <p className="text-lg font-medium text-blue-100 md:text-xl">
                        Unlock over 100+ premium titles. Day one access to new releases. Cancel anytime.
                    </p>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-3 sm:flex-row">
                    <button className="btn-glow whitespace-nowrap rounded-lg bg-white px-8 py-4 text-base font-bold uppercase tracking-wider text-primary hover:bg-gray-100 transition-all duration-300 shadow-xl hover:scale-105 hover:shadow-2xl">
                        Subscribe for $9.99
                    </button>
                    <button className="whitespace-nowrap rounded-lg border-2 border-white px-8 py-4 text-base font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-all duration-300 hover:scale-105">
                        Learn More
                    </button>
                </div>
            </div>
        </section>
    );
}


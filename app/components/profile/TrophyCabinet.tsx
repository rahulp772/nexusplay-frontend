"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";

interface Achievement {
    id: string;
    name: string;
    icon: string;
    iconColor: string;
    subtitle: string;
    isRare?: boolean;
}

interface TrophyCabinetProps {
    achievements: Achievement[];
}

export default function TrophyCabinet({ achievements }: TrophyCabinetProps) {
    const sectionRef = useRef<HTMLElement>(null);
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

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef}>
            <div className={`flex items-center justify-between mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-yellow-500">emoji_events</span>
                    Trophy Cabinet
                </h3>
                <Link href="#" className="text-sm text-[#9ca6ba] hover:text-primary transition-colors font-medium">
                    View All Achievements
                </Link>
            </div>

            <div className={`bg-card-dark rounded-xl p-6 border border-border-dark transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '100ms' }}>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {achievements.map((achievement, index) => (
                        <div
                            key={achievement.id}
                            className="flex flex-col items-center text-center gap-2 group cursor-pointer transition-all duration-500"
                            style={{
                                transitionDelay: `${(index + 2) * 80}ms`,
                                transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.9)',
                                opacity: isVisible ? 1 : 0
                            }}
                        >
                            <div
                                className={`h-20 w-20 rounded-xl flex items-center justify-center transition-all ${achievement.isRare
                                    ? "bg-gradient-to-br from-yellow-600/20 to-yellow-900/20 border-2 border-yellow-600/50 group-hover:border-yellow-500 group-hover:shadow-[0_0_15px_rgba(234,179,8,0.3)]"
                                    : "bg-[#282e39] border-2 border-transparent group-hover:border-primary group-hover:bg-[#2f3642]"
                                    }`}
                            >
                                <span className={`material-symbols-outlined text-4xl ${achievement.iconColor}`}>
                                    {achievement.icon}
                                </span>
                            </div>
                            <div>
                                <p className="text-white font-bold text-sm leading-tight">{achievement.name}</p>
                                <p className="text-[#9ca6ba] text-[10px] uppercase tracking-wide mt-1">
                                    {achievement.subtitle}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

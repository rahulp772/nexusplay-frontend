"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

interface BokehCircle {
    id: number;
    size: number;
    left: string;
    duration: number;
    delay: number;
    color: string;
}

export default function BackgroundEffects() {
    const [circles, setCircles] = useState<BokehCircle[]>([]);
    const { theme } = useTheme();

    useEffect(() => {
        // Colors based on theme
        const darkColors = [
            "rgba(13, 89, 242, 0.7)", // Vibrant Blue
            "rgba(168, 85, 247, 0.7)",  // Vibrant Purple
            "rgba(236, 72, 153, 0.7)",  // Vibrant Pink/Magenta
            "rgba(6, 182, 212, 0.7)",   // Vibrant Cyan
        ];

        const lightColors = [
            "rgba(13, 89, 242, 0.15)", // Soft Blue
            "rgba(168, 85, 247, 0.12)",  // Soft Purple
            "rgba(236, 72, 153, 0.12)",  // Soft Pink
            "rgba(6, 182, 212, 0.12)",   // Soft Cyan
        ];

        const colors = theme === "dark" ? darkColors : lightColors;

        const newCircles = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            size: Math.random() * 300 + 100, // 100px to 400px
            left: `${Math.random() * 100}%`,
            duration: Math.random() * 20 + 20, // 20s to 40s
            delay: Math.random() * -40, // Random start positions
            color: colors[Math.floor(Math.random() * colors.length)],
        }));

        setCircles(newCircles);
    }, [theme]);

    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
            {/* Drifting Background Glow - hidden in light mode */}
            {theme === "dark" && <div className="bg-glow" />}

            {/* Bokeh Effect */}
            <div className="bokeh-container">
                {circles.map((circle) => (
                    <div
                        key={circle.id}
                        className="bokeh-circle"
                        style={{
                            width: circle.size,
                            height: circle.size,
                            left: circle.left,
                            backgroundColor: circle.color,
                            animationDuration: `${circle.duration}s`,
                            animationDelay: `${circle.delay}s`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

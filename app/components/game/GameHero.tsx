"use client";

interface GameHeroProps {
    title: string;
    subtitle?: string;
    highlightText?: string;
    description: string;
    genres: string[];
    rating: number;
    reviewCount: string;
    releaseDate: string;
    platforms: ("pc" | "console")[];
    backgroundImage: string;
    accentColor?: string;
}

export default function GameHero({
    title,
    subtitle,
    highlightText,
    description,
    genres,
    rating,
    reviewCount,
    releaseDate,
    platforms,
    accentColor = "#3b82f6",
}: GameHeroProps) {
    return (
        <div className="relative w-full h-[70vh] min-h-[500px] scanline">
            {/* Hero Content */}
            <div className="relative z-20 h-full max-w-[1440px] mx-auto px-4 lg:px-10 flex flex-col justify-center pb-12">
                <div className="max-w-3xl flex flex-col gap-4">
                    {/* Genre Tags */}
                    <div className="flex items-center gap-3">
                        {genres.map((genre) => (
                            <span
                                key={genre}
                                className="px-3 py-1.5 rounded-full backdrop-blur text-xs font-bold uppercase tracking-wider transition-all"
                                style={{
                                    backgroundColor: `${accentColor}30`,
                                    borderColor: `${accentColor}60`,
                                    border: `1px solid ${accentColor}60`,
                                    color: "white",
                                }}
                            >
                                {genre}
                            </span>
                        ))}
                    </div>

                    {/* Title */}
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter uppercase leading-[0.9]">
                        {title}
                        {subtitle && <br />}
                        {subtitle && (
                            <>
                                {subtitle} {highlightText && <span style={{ color: accentColor }}>{highlightText}</span>}
                            </>
                        )}
                    </h1>

                    {/* Description */}
                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl font-light leading-relaxed mt-2">
                        {description}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center gap-6 mt-4 text-[#9ca6ba] text-sm font-medium">
                        <div className="flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-[20px]" style={{ color: accentColor }}>star</span>
                            <span className="text-white font-bold">{rating.toFixed(1)}</span>
                            <span>({reviewCount} Reviews)</span>
                        </div>
                        <div className="w-1 h-1 rounded-full" style={{ backgroundColor: accentColor }}></div>
                        <span>Release: {releaseDate}</span>
                        <div className="w-1 h-1 rounded-full" style={{ backgroundColor: accentColor }}></div>
                        <div className="flex gap-2">
                            {platforms.includes("pc") && (
                                <span className="material-symbols-outlined text-[18px]">desktop_windows</span>
                            )}
                            {platforms.includes("console") && (
                                <span className="material-symbols-outlined text-[18px]">gamepad</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
